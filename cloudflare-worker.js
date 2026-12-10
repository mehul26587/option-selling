/**
 * LiveIPO Strictly Read-Only Upstox Analytics Option Chain Cloudflare Worker (cloudflare-worker.js)
 *
 * Features:
 * 1. Serves real-time Upstox NSE/BSE Option Chain + Live Spot Quotes to BOTH Admin & Public Frontend (`index.html`)
 *    WITHOUT ever exposing your Upstox Analytics Access Token to browsers or GitHub.
 * 2. 4-Second Hybrid Cache (Isolate In-Memory + Request Coalescing + Optional Edge Cache)
 *    so hundreds of concurrent visitors share 1 Upstox API call every 4 seconds.
 * 3. Secure Admin Token Updater (`POST /live/admin-token`) backed by Cloudflare KV (`UPSTOX_KV` or `DHAN_KV`).
 * 4. Strictly Read-Only: uses Upstox Analytics read-only market-data & option-chain APIs ONLY (zero order placement).
 * 5. Multi-Provider Cloud Auth (`/auth/register`, `/auth/login`, `/auth/oauth`) backed by Worker KV.
 *
 * Cloudflare Dashboard Setup (Bindings / Variables):
 * - Variables & Secrets (encrypted):
 *     UPSTOX_ACCESS_TOKEN = your 1-year Upstox Analytics Access Token (fallback if KV is empty)
 *     ADMIN_UPDATE_KEY    = any private passphrase chosen by you (for Admin token updates)
 * - KV Namespace Binding (Optional, recommended for 1-click Admin token updates + Cloud Auth):
 *     Variable name: UPSTOX_KV (or legacy DHAN_KV — both are automatically supported)
 */

const INDEX_CATALOG = {
  NIFTY:      { key: "NSE_INDEX|Nifty 50",         quoteKey: "NSE_INDEX:Nifty 50" },
  BANKNIFTY:  { key: "NSE_INDEX|Nifty Bank",       quoteKey: "NSE_INDEX:Nifty Bank" },
  FINNIFTY:   { key: "NSE_INDEX|Nifty Fin Service",quoteKey: "NSE_INDEX:Nifty Fin Service" },
  MIDCPNIFTY: { key: "NSE_INDEX|NIFTY MID SELECT", quoteKey: "NSE_INDEX:NIFTY MID SELECT" },
  SENSEX:     { key: "BSE_INDEX|SENSEX",           quoteKey: "BSE_INDEX:SENSEX" }
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-admin-key, Authorization"
};
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  "Pragma": "no-cache"
};

const OC_CACHE_TTL_MS = 4000;       // 4-second cache across isolate users
const EXPIRY_CACHE_TTL_MS = 300000; // 5-minute expiry calendar cache
const QUOTE_CACHE_TTL_MS = 4000;    // 4-second spot quote cache
const CREDS_MEM_TTL_MS = 30000;     // 30-second KV read cache
const UPSTOX_COOLDOWN_MS = 10000;   // 10s backoff only if rate-limited (429)

const _ocCache = new Map();       // `${symbol}|${expiry}` -> { ts, payload }
const _ocInFlight = new Map();    // `${symbol}|${expiry}` -> Promise
const _expiryCache = new Map();   // symbol -> { ts, expiries }
const _quoteCache = new Map();    // symbol -> { ts, quote }
let _credsMem = null;             // { ts, value }
let _upstoxCooldownUntil = 0;

function getKvBinding(env) {
  return env.UPSTOX_KV || env.DHAN_KV || null;
}

function jsonResponse(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders
    }
  });
}

function decodeJwtMeta(jwt) {
  if (!jwt || typeof jwt !== "string" || jwt.split(".").length < 2) {
    return { valid: false, exp: null, expiresAt: null, userId: "", reason: "Invalid JWT format" };
  }
  try {
    const b64 = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded));
    const nowSec = Math.floor(Date.now() / 1000);
    const expSec = typeof payload.exp === "number" ? payload.exp : null;
    const valid = expSec ? expSec > nowSec : true;
    return {
      valid,
      exp: expSec,
      expiresAt: expSec ? new Date(expSec * 1000).toISOString() : null,
      userId: payload.sub ? String(payload.sub) : "",
      isExtended: Boolean(payload.isExtended),
      reason: valid ? "Analytics Token Active" : "Token Expired"
    };
  } catch (err) {
    return { valid: false, exp: null, expiresAt: null, userId: "", reason: "Unable to parse JWT" };
  }
}

function maskId(id) {
  const s = String(id || "").trim();
  if (!s) return "";
  if (s.length <= 3) return "***";
  return `${s.slice(0, 2)}***${s.slice(-1)}`;
}

async function resolveUpstoxCreds(env, forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && _credsMem && now - _credsMem.ts < CREDS_MEM_TTL_MS) {
    return _credsMem.value;
  }

  let kvData = null;
  const kv = getKvBinding(env);
  if (kv) {
    try {
      kvData = await kv.get("upstox_creds", { type: "json" });
    } catch (_) {}
  }

  const accessToken = String((kvData && kvData.accessToken) || env.UPSTOX_ACCESS_TOKEN || "").trim();
  const meta = accessToken ? decodeJwtMeta(accessToken) : { userId: "" };
  const userId = String((kvData && kvData.userId) || meta.userId || "").trim();
  const storage = (kvData && kvData.accessToken)
    ? "kv"
    : (env.UPSTOX_ACCESS_TOKEN ? "env" : "none");

  const resolved = {
    accessToken,
    userId,
    storage,
    updatedAt: (kvData && kvData.updatedAt) || null
  };
  _credsMem = { ts: now, value: resolved };
  return resolved;
}

function constantTimeEqual(a, b) {
  const strA = String(a || "");
  const strB = String(b || "");
  if (!strA || strA.length !== strB.length) return false;
  let diff = 0;
  for (let i = 0; i < strA.length; i++) {
    diff |= strA.charCodeAt(i) ^ strB.charCodeAt(i);
  }
  return diff === 0;
}

async function listKvEmailsByPrefix(kv, prefix) {
  if (!kv || typeof kv.list !== "function") return [];
  const emails = [];
  let cursor = undefined;
  for (let page = 0; page < 4; page++) {
    const res = await kv.list({ prefix, cursor });
    if (res && Array.isArray(res.keys)) {
      res.keys.forEach(k => {
        const name = String((k && k.name) || "");
        if (name.startsWith(prefix)) {
          const email = name.slice(prefix.length).trim().toLowerCase();
          if (email && email.includes("@")) emails.push(email);
        }
      });
    }
    if (!res || res.list_complete || !res.cursor) break;
    cursor = res.cursor;
  }
  return emails;
}

async function upsertCloudUserDirectoryEntry(kv, entry) {
  if (!kv || !entry || !entry.email) return;
  const email = String(entry.email).trim().toLowerCase();
  if (!email.includes("@")) return;
  const dir = (await kv.get("users_directory", { type: "json" })) || [];
  const list = Array.isArray(dir) ? dir : [];
  const idx = list.findIndex(u => u && String(u.email || "").toLowerCase() === email);
  const prev = idx >= 0 ? list[idx] : {};
  const nextRec = {
    ...prev,
    email,
    name: String(entry.name || prev.name || email.split("@")[0]).trim(),
    provider: String(entry.provider || prev.provider || "Email").trim(),
    plan: entry.plan !== undefined ? String(entry.plan) : (prev.plan || undefined),
    planId: entry.planId !== undefined ? String(entry.planId) : (prev.planId || undefined),
    startDate: entry.startDate !== undefined ? String(entry.startDate) : (prev.startDate || undefined),
    expiryDate: entry.expiryDate !== undefined ? String(entry.expiryDate) : (prev.expiryDate || undefined),
    subscriptionVerified: entry.subscriptionVerified !== undefined ? Boolean(entry.subscriptionVerified) : prev.subscriptionVerified,
    status: entry.status !== undefined ? String(entry.status) : (prev.status || undefined),
    updatedAt: new Date().toISOString()
  };
  if (idx >= 0) list[idx] = nextRec;
  else list.unshift(nextRec);
  await kv.put("users_directory", JSON.stringify(list.slice(0, 300)));
}

function verifyAdminAuth(request, env) {
  const expected = String(env.ADMIN_UPDATE_KEY || "").trim();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: "ADMIN_UPDATE_KEY variable is not configured in Cloudflare Worker Settings."
    };
  }
  const provided = request.headers.get("x-admin-key") || "";
  if (!constantTimeEqual(provided, expected)) {
    return { ok: false, status: 401, error: "Invalid Admin Key." };
  }
  return { ok: true };
}

async function fetchUpstoxExpiryList(idx, creds, symbol) {
  const cached = _expiryCache.get(symbol);
  if (cached && Date.now() - cached.ts < EXPIRY_CACHE_TTL_MS) {
    return cached.expiries;
  }

  const res = await fetch(`https://api.upstox.com/v2/option/contract?instrument_key=${encodeURIComponent(idx.key)}`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Authorization": `Bearer ${creds.accessToken}`
    }
  });

  if (!res.ok) return [];
  const json = await res.json();
  if (json && json.status === "success" && Array.isArray(json.data) && json.data.length > 0) {
    const expiries = [...new Set(json.data.map(item => item && item.expiry).filter(Boolean))].sort();
    if (expiries.length > 0) {
      _expiryCache.set(symbol, { ts: Date.now(), expiries });
      return expiries;
    }
  }
  return [];
}

async function fetchUpstoxSpotQuote(idx, creds, symbol) {
  const cached = _quoteCache.get(symbol);
  if (cached && Date.now() - cached.ts < QUOTE_CACHE_TTL_MS) {
    return cached.quote;
  }
  try {
    const res = await fetch(`https://api.upstox.com/v2/market-quote/quotes?instrument_key=${encodeURIComponent(idx.key)}`, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "Authorization": `Bearer ${creds.accessToken}`
      }
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.status === "success" && json.data) {
      const node = json.data[idx.quoteKey] || Object.values(json.data)[0];
      if (node && typeof node.last_price === "number") {
        const netChg = typeof node.net_change === "number" ? node.net_change : 0;
        const prevClose = +(node.last_price - netChg).toFixed(2);
        const quote = {
          lastPrice: node.last_price,
          netChange: netChg,
          prevClose: prevClose > 0 ? prevClose : node.last_price
        };
        _quoteCache.set(symbol, { ts: Date.now(), quote });
        return quote;
      }
    }
  } catch (_) {}
  return null;
}

function normalizeUpstoxChain(rows, quoteInfo) {
  const oc = {};
  let spotPrice = quoteInfo && typeof quoteInfo.lastPrice === "number" ? quoteInfo.lastPrice : null;
  let spotPrevClose = quoteInfo && typeof quoteInfo.prevClose === "number" ? quoteInfo.prevClose : null;

  rows.forEach(row => {
    if (!row || typeof row.strike_price !== "number") return;
    if (!spotPrice && typeof row.underlying_spot_price === "number" && row.underlying_spot_price > 0) {
      spotPrice = row.underlying_spot_price;
    }

    const callMd = (row.call_options && row.call_options.market_data) || {};
    const callGk = (row.call_options && row.call_options.option_greeks) || {};
    const putMd = (row.put_options && row.put_options.market_data) || {};
    const putGk = (row.put_options && row.put_options.option_greeks) || {};

    oc[String(row.strike_price)] = {
      ce: {
        last_price: typeof callMd.ltp === "number" ? callMd.ltp : 0,
        previous_close_price: typeof callMd.close_price === "number" ? callMd.close_price : 0,
        oi: typeof callMd.oi === "number" ? callMd.oi : 0,
        previous_oi: typeof callMd.prev_oi === "number" ? callMd.prev_oi : 0,
        volume: typeof callMd.volume === "number" ? callMd.volume : 0,
        bid_price: typeof callMd.bid_price === "number" ? callMd.bid_price : 0,
        ask_price: typeof callMd.ask_price === "number" ? callMd.ask_price : 0,
        implied_volatility: typeof callGk.iv === "number" ? callGk.iv : 0,
        greeks: {
          delta: typeof callGk.delta === "number" ? callGk.delta : 0,
          gamma: typeof callGk.gamma === "number" ? callGk.gamma : 0,
          theta: typeof callGk.theta === "number" ? callGk.theta : 0,
          vega: typeof callGk.vega === "number" ? callGk.vega : 0
        }
      },
      pe: {
        last_price: typeof putMd.ltp === "number" ? putMd.ltp : 0,
        previous_close_price: typeof putMd.close_price === "number" ? putMd.close_price : 0,
        oi: typeof putMd.oi === "number" ? putMd.oi : 0,
        previous_oi: typeof putMd.prev_oi === "number" ? putMd.prev_oi : 0,
        volume: typeof putMd.volume === "number" ? putMd.volume : 0,
        bid_price: typeof putMd.bid_price === "number" ? putMd.bid_price : 0,
        ask_price: typeof putMd.ask_price === "number" ? putMd.ask_price : 0,
        implied_volatility: typeof putGk.iv === "number" ? putGk.iv : 0,
        greeks: {
          delta: typeof putGk.delta === "number" ? putGk.delta : 0,
          gamma: typeof putGk.gamma === "number" ? putGk.gamma : 0,
          theta: typeof putGk.theta === "number" ? putGk.theta : 0,
          vega: typeof putGk.vega === "number" ? putGk.vega : 0
        }
      }
    };
  });

  return {
    last_price: spotPrice,
    spotPrevClose,
    spotNetChange: quoteInfo ? quoteInfo.netChange : null,
    oc
  };
}

async function fetchLiveOptionChainCached(symbol, expiry, creds, ctx) {
  const idx = INDEX_CATALOG[symbol];
  if (!idx) {
    return { status: 400, body: { status: "error", error: `Unsupported symbol: ${symbol}` } };
  }

  let resolvedExpiry = (expiry || "").trim();
  const expList = await fetchUpstoxExpiryList(idx, creds, symbol);
  if (!resolvedExpiry || (expList.length > 0 && !expList.includes(resolvedExpiry))) {
    if (expList.length > 0) {
      resolvedExpiry = expList[0];
    } else if (!resolvedExpiry) {
      return {
        status: 400,
        body: { status: "error", error: "Missing expiry parameter and unable to load expiries from Upstox." }
      };
    }
  }

  const cacheKey = `${symbol}|${resolvedExpiry}`;
  const now = Date.now();
  const cached = _ocCache.get(cacheKey);
  if (cached && now - cached.ts < OC_CACHE_TTL_MS) {
    return {
      status: 200,
      cacheHit: true,
      body: { ...cached.payload, cached: true, cacheAgeMs: now - cached.ts }
    };
  }

  const edgeCacheUrl = new Request(`https://liveipo-oc-cache.internal/upstox/v2/${symbol}/${resolvedExpiry}`);
  if (typeof caches !== "undefined" && caches.default) {
    try {
      const edgeHit = await caches.default.match(edgeCacheUrl);
      if (edgeHit) {
        const edgeJson = await edgeHit.json();
        _ocCache.set(cacheKey, { ts: now, payload: edgeJson });
        return { status: 200, cacheHit: true, body: { ...edgeJson, cached: true } };
      }
    } catch (_) {}
  }

  if (_ocInFlight.has(cacheKey)) {
    return await _ocInFlight.get(cacheKey);
  }

  if (now < _upstoxCooldownUntil) {
    if (cached && cached.payload) {
      return { status: 200, cacheHit: true, body: { ...cached.payload, cached: true, staleFallback: true } };
    }
    const waitSec = Math.max(1, Math.ceil((_upstoxCooldownUntil - now) / 1000));
    return {
      status: 429,
      cacheHit: false,
      body: {
        status: "error",
        reason: "RATE_LIMIT_COOLDOWN",
        retryAfterSec: waitSec,
        detail: `Upstox rate-limit cooldown active (${waitSec}s remaining).`
      }
    };
  }

  const upstreamPromise = (async () => {
    try {
      const chainUrl = `https://api.upstox.com/v2/option/chain?instrument_key=${encodeURIComponent(idx.key)}&expiry_date=${encodeURIComponent(resolvedExpiry)}`;
      const [res, quoteInfo] = await Promise.all([
        fetch(chainUrl, {
          method: "GET",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${creds.accessToken}`
          }
        }),
        fetchUpstoxSpotQuote(idx, creds, symbol)
      ]);

      const upstoxJson = await res.json();
      if (res.ok && upstoxJson && upstoxJson.status === "success" && Array.isArray(upstoxJson.data)) {
        const normalized = normalizeUpstoxChain(upstoxJson.data, quoteInfo);
        const payload = {
          status: "success",
          source: "upstox-cloudflare-worker",
          broker: "Upstox",
          symbol,
          expiry: resolvedExpiry,
          availableExpiries: expList,
          fetchedAt: new Date().toISOString(),
          data: normalized
        };
        _ocCache.set(cacheKey, { ts: Date.now(), payload });

        if (typeof caches !== "undefined" && caches.default && ctx && typeof ctx.waitUntil === "function") {
          const toCache = new Response(JSON.stringify(payload), {
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "public, max-age=4, s-maxage=4"
            }
          });
          ctx.waitUntil(caches.default.put(edgeCacheUrl, toCache));
        }

        return { status: 200, cacheHit: false, body: { ...payload, cached: false } };
      }

      const errCode = (upstoxJson && upstoxJson.errors && upstoxJson.errors[0] && upstoxJson.errors[0].errorCode) || "";
      const isAuthErr = res.status === 401 || errCode === "UDAPI100050";
      const isRateLimited = res.status === 429;
      if (isRateLimited) {
        _upstoxCooldownUntil = Date.now() + UPSTOX_COOLDOWN_MS;
      } else if (isAuthErr) {
        _upstoxCooldownUntil = Date.now() + 30000;
      }

      if (cached && cached.payload) {
        return { status: 200, cacheHit: true, body: { ...cached.payload, cached: true, staleFallback: true } };
      }

      return {
        status: isRateLimited ? 429 : (res.status || 502),
        cacheHit: false,
        body: {
          status: "error",
          reason: isAuthErr ? "TOKEN_EXPIRED" : (isRateLimited ? "RATE_LIMIT_COOLDOWN" : "UPSTOX_API_ERROR"),
          retryAfterSec: isRateLimited ? Math.ceil(UPSTOX_COOLDOWN_MS / 1000) : undefined,
          detail: (upstoxJson && upstoxJson.errors && upstoxJson.errors[0] && upstoxJson.errors[0].message) || `HTTP ${res.status}`
        }
      };
    } catch (err) {
      if (cached && cached.payload) {
        return { status: 200, cacheHit: true, body: { ...cached.payload, cached: true, staleFallback: true } };
      }
      return {
        status: 502,
        cacheHit: false,
        body: { status: "error", reason: "UPSTREAM_FETCH_ERROR", detail: err.message }
      };
    } finally {
      _ocInFlight.delete(cacheKey);
    }
  })();

  _ocInFlight.set(cacheKey, upstreamPromise);
  return await upstreamPromise;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    try {

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const kv = getKvBinding(env);

    // 1. Public Read-Only Status Check (safe metadata only, never exposes token)
    if (request.method === "GET" && (path === "/" || path === "/live/status")) {
      const creds = await resolveUpstoxCreds(env);
      const hasCreds = Boolean(creds.accessToken);
      const jwtMeta = hasCreds ? decodeJwtMeta(creds.accessToken) : { valid: false, reason: "Not configured" };
      return jsonResponse({
        ok: true,
        broker: "Upstox",
        service: "LiveIPO Strictly Read-Only Upstox Option Chain Worker",
        storage: creds.storage,
        kvBound: Boolean(kv),
        authEnabled: Boolean(kv),
        paymentSyncEnabled: Boolean(kv),
        subscriptionSyncEnabled: Boolean(kv),
        tradesSyncEnabled: Boolean(kv),
        plansSyncEnabled: Boolean(kv),
        userTradesSyncEnabled: Boolean(kv),
        usersDirectorySyncEnabled: Boolean(kv),
        statePullEnabled: Boolean(kv),
        strategySyncEnabled: Boolean(kv),
        adminKeyConfigured: Boolean(env.ADMIN_UPDATE_KEY),
        hasCredentials: hasCreds,
        userIdMasked: maskId(creds.userId),
        tokenValid: jwtMeta.valid,
        tokenExpiresAt: jwtMeta.expiresAt,
        tokenStatus: jwtMeta.reason,
        updatedAt: creds.updatedAt
      }, 200, NO_STORE_HEADERS);
    }

    // 2. Public Read-Only Live Option Chain (Upstox)
    if (request.method === "GET" && path === "/live/optionchain") {
      const symbol = (url.searchParams.get("symbol") || "NIFTY").toUpperCase();
      const expiry = url.searchParams.get("expiry") || "";
      const creds = await resolveUpstoxCreds(env);

      if (!creds.accessToken) {
        return jsonResponse({
          status: "error",
          reason: "MISSING_CREDS",
          detail: "Configure UPSTOX_ACCESS_TOKEN in Cloudflare Worker (KV or Secrets)."
        }, 503, NO_STORE_HEADERS);
      }

      const jwtMeta = decodeJwtMeta(creds.accessToken);
      if (!jwtMeta.valid) {
        return jsonResponse({
          status: "error",
          reason: "TOKEN_EXPIRED",
          expiresAt: jwtMeta.expiresAt,
          detail: jwtMeta.reason
        }, 401, NO_STORE_HEADERS);
      }

      const result = await fetchLiveOptionChainCached(symbol, expiry, creds, ctx);
      return jsonResponse(result.body, result.status, {
        "Cache-Control": result.status === 200 ? "public, max-age=2, s-maxage=4" : "no-store"
      });
    }

    // 3. Public Read-Only Expiry Calendar from Upstox Option Contracts
    if (request.method === "GET" && path === "/live/expiries") {
      const symbol = (url.searchParams.get("symbol") || "NIFTY").toUpperCase();
      const idx = INDEX_CATALOG[symbol];
      if (!idx) {
        return jsonResponse({ status: "error", error: `Unsupported symbol: ${symbol}` }, 400);
      }
      const creds = await resolveUpstoxCreds(env);
      if (!creds.accessToken) {
        return jsonResponse({ status: "error", reason: "MISSING_CREDS" }, 503);
      }
      const expiries = await fetchUpstoxExpiryList(idx, creds, symbol);
      return jsonResponse({ status: "success", broker: "Upstox", symbol, expiries }, 200, {
        "Cache-Control": "public, max-age=60, s-maxage=300"
      });
    }

    // 4. Admin-Authenticated Upstox Token Updater (stores 1-year Analytics Token in Cloudflare KV)
    if (request.method === "POST" && path === "/live/admin-token") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) {
        return jsonResponse({ status: "error", error: auth.error }, auth.status);
      }
      if (!kv) {
        return jsonResponse({
          status: "error",
          reason: "KV_NOT_BOUND",
          error: "Bind a KV Namespace named UPSTOX_KV (or DHAN_KV) in Cloudflare Worker Settings -> Bindings."
        }, 501);
      }

      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body" }, 400);
      }

      const accessToken = String(body.accessToken || "").trim();
      if (!accessToken) {
        return jsonResponse({ status: "error", error: "Upstox accessToken is required." }, 400);
      }

      const jwtMeta = decodeJwtMeta(accessToken);
      if (!jwtMeta.valid) {
        return jsonResponse({
          status: "error",
          reason: "TOKEN_EXPIRED",
          error: `Provided Upstox JWT token is invalid or expired (${jwtMeta.reason}).`
        }, 400);
      }

      const record = {
        accessToken,
        userId: jwtMeta.userId || String(body.userId || "").trim(),
        expiresAt: jwtMeta.expiresAt,
        updatedAt: new Date().toISOString()
      };
      await kv.put("upstox_creds", JSON.stringify(record));
      _credsMem = { ts: Date.now(), value: { ...record, storage: "kv" } };
      _ocCache.clear();
      _expiryCache.clear();
      _quoteCache.clear();

      return jsonResponse({
        status: "success",
        saved: true,
        broker: "Upstox",
        expiresAt: jwtMeta.expiresAt,
        userIdMasked: maskId(record.userId)
      });
    }

    // 5. Multi-Provider Cloud Auth (Google, Apple ID / @icloud.com, Email) backed by Worker KV
    if (request.method === "POST" && path === "/auth/register") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Cloud auth storage (KV) is not bound." }, 501);
      }
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String(body.email || "").trim().toLowerCase();
      const name = String(body.name || email.split("@")[0] || "Trader").trim();
      const provider = String(body.provider || "Email").trim();
      const passwordHash = String(body.passwordHash || "").trim();
      if (!email || !email.includes("@") || !passwordHash) {
        return jsonResponse({ status: "error", error: "Valid email and password hash are required." }, 400);
      }

      const kvKey = `auth_user:${email}`;
      const existing = await kv.get(kvKey, { type: "json" });
      if (existing) {
        return jsonResponse({ status: "error", error: "Account already exists for this email. Please log in." }, 409);
      }

      const userRecord = {
        id: `usr_${email}`,
        email,
        name,
        provider,
        passwordHash,
        createdAt: new Date().toISOString()
      };
      await kv.put(kvKey, JSON.stringify(userRecord));
      await upsertCloudUserDirectoryEntry(kv, userRecord);
      return jsonResponse({
        status: "ok",
        user: { id: userRecord.id, email: userRecord.email, name: userRecord.name, provider: userRecord.provider }
      });
    }

    if (request.method === "POST" && path === "/auth/login") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Cloud auth storage (KV) is not bound." }, 501);
      }
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String(body.email || "").trim().toLowerCase();
      const passwordHash = String(body.passwordHash || "").trim();
      if (!email || !passwordHash) {
        return jsonResponse({ status: "error", error: "Email and password are required." }, 400);
      }

      const existing = await kv.get(`auth_user:${email}`, { type: "json" });
      if (!existing) {
        return jsonResponse({ status: "error", error: "No account found for this email. Please Create Account first." }, 404);
      }
      if (!constantTimeEqual(existing.passwordHash || "", passwordHash)) {
        return jsonResponse({ status: "error", error: "Incorrect password. Please try again." }, 401);
      }
      await upsertCloudUserDirectoryEntry(kv, existing);

      return jsonResponse({
        status: "ok",
        user: { id: existing.id, email: existing.email, name: existing.name, provider: existing.provider }
      });
    }

    if (request.method === "POST" && path === "/auth/oauth") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Cloud auth storage (KV) is not bound." }, 501);
      }
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return jsonResponse({ status: "error", error: "Valid email is required." }, 400);
      }
      const kvKey = `auth_user:${email}`;
      const existing = await kv.get(kvKey, { type: "json" });
      const record = {
        id: (existing && existing.id) || String(body.id || `usr_${email}`),
        email,
        name: String(body.name || (existing && existing.name) || email.split("@")[0]).trim(),
        provider: String(body.provider || (existing && existing.provider) || "Google").trim(),
        passwordHash: (existing && existing.passwordHash) || "",
        updatedAt: new Date().toISOString()
      };
      await kv.put(kvKey, JSON.stringify(record));
      await upsertCloudUserDirectoryEntry(kv, record);
      return jsonResponse({
        status: "ok",
        user: { id: record.id, email: record.email, name: record.name, provider: record.provider }
      });
    }

    // 6. Payment Proof (UTR + Screenshot) & Approval Sync backed by Worker KV
    if (request.method === "POST" && path === "/payments/submit") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Payment storage (KV) is not bound." }, 501);
      }
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      if (!body || !body.invoiceId || !body.userEmail) {
        return jsonResponse({ status: "error", error: "invoiceId and userEmail are required." }, 400);
      }
      const list = (await kv.get("payments_list", { type: "json" })) || [];
      const item = {
        invoiceId: String(body.invoiceId),
        userEmail: String(body.userEmail).trim().toLowerCase(),
        userName: String(body.userName || "Member"),
        planId: String(body.planId || "basic"),
        planName: String(body.planName || "Plan"),
        amount: Number(body.amount || 0),
        date: String(body.date || new Date().toISOString().split("T")[0]),
        method: String(body.method || "UPI QR"),
        utr: String(body.utr || ""),
        screenshot: typeof body.screenshot === "string" && body.screenshot.startsWith("data:image/") ? body.screenshot : "",
        hasScreenshot: Boolean(body.hasScreenshot || body.screenshot),
        status: "PENDING_VERIFICATION",
        confirmationMessage: ""
      };
      const filtered = list.filter(x => x && x.invoiceId !== item.invoiceId);
      filtered.unshift(item);
      await kv.put("payments_list", JSON.stringify(filtered.slice(0, 100)));
      return jsonResponse({ status: "ok", invoiceId: item.invoiceId });
    }

    if (request.method === "GET" && path === "/payments/my") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Payment storage (KV) is not bound." }, 501);
      }
      const email = String(url.searchParams.get("email") || "").trim().toLowerCase();
      if (!email) {
        return jsonResponse({ status: "error", error: "email query param required." }, 400);
      }
      const list = (await kv.get("payments_list", { type: "json" })) || [];
      const mine = list
        .filter(p => p && String(p.userEmail || "").toLowerCase() === email)
        .map(({ screenshot, ...rest }) => rest);
      return jsonResponse({ status: "ok", payments: mine }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "GET" && path === "/payments/list") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const list = (await kv.get("payments_list", { type: "json" })) || [];
      return jsonResponse({ status: "ok", payments: list }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && (path === "/payments/approve" || path === "/payments/reject")) {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);

      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const invoiceId = String((body && body.invoiceId) || "");
      const newStatus = path === "/payments/approve" ? "PAID" : "REJECTED";
      const list = (await kv.get("payments_list", { type: "json" })) || [];
      let approvedTarget = null;
      const next = list.map(p => {
        if (!p || p.invoiceId !== invoiceId) return p;
        const updated = {
          ...p,
          status: newStatus,
          confirmationMessage: body.confirmationMessage || p.confirmationMessage || "",
          newExpiryDate: body.newExpiryDate || p.newExpiryDate || "",
          confirmedAt: new Date().toISOString()
        };
        if (newStatus === "PAID") approvedTarget = updated;
        return updated;
      });
      await kv.put("payments_list", JSON.stringify(next));

      // Bind verified subscription strictly to the buyer's Email ID
      if (newStatus === "PAID" && approvedTarget && approvedTarget.userEmail) {
        const buyerEmail = String(approvedTarget.userEmail).trim().toLowerCase();
        const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
        const prevSub = (await kv.get(`sub_user:${buyerEmail}`, { type: "json" })) || {};
        const subRecord = {
          email: buyerEmail,
          plan: approvedTarget.planName || prevSub.plan || "Basic Starter",
          planId: approvedTarget.planId || prevSub.planId || "basic",
          startDate: prevSub.startDate && prevSub.subscriptionVerified ? prevSub.startDate : istToday,
          expiryDate: approvedTarget.newExpiryDate || body.newExpiryDate || prevSub.expiryDate || istToday,
          subscriptionVerified: true,
          verifiedInvoiceId: invoiceId,
          verifiedAmount: Number(approvedTarget.amount || 0),
          paymentMethod: approvedTarget.method || "UPI Verification",
          status: "ACTIVE",
          updatedAt: new Date().toISOString()
        };
        await kv.put(`sub_user:${buyerEmail}`, JSON.stringify(subRecord));
        await upsertCloudUserDirectoryEntry(kv, {
          email: buyerEmail,
          name: approvedTarget.userName,
          plan: subRecord.plan,
          planId: subRecord.planId,
          startDate: subRecord.startDate,
          expiryDate: subRecord.expiryDate,
          subscriptionVerified: true,
          status: subRecord.status
        });
      }

      return jsonResponse({ status: "ok", invoiceId, updatedStatus: newStatus });
    }

    // 6B. Email-Bound Subscription Status Verification & Admin Extension
    if (request.method === "GET" && path === "/subscription/status") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Subscription storage (KV) is not bound." }, 501);
      }
      const email = String(url.searchParams.get("email") || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return jsonResponse({ status: "error", error: "Valid email query param required." }, 400);
      }

      const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
      const LIFETIME_OWNER_EMAILS = new Set(["mehul26587@gmail.com"]);
      if (LIFETIME_OWNER_EMAILS.has(email)) {
        return jsonResponse({
          status: "ok",
          email,
          subscription: {
            mode: "ACTIVE_SUBSCRIBER",
            isPremium: true,
            isLifetime: true,
            isOwner: true,
            plan: "Lifetime Owner Access",
            planId: "lifetime",
            startDate: istToday,
            expiryDate: "Lifetime",
            subscriptionVerified: true,
            verifiedInvoiceId: "OWNER-LIFETIME",
            verifiedAmount: 0,
            paymentMethod: "Owner Lifetime Access",
            status: "LIFETIME"
          }
        }, 200, NO_STORE_HEADERS);
      }
      let sub = await kv.get(`sub_user:${email}`, { type: "json" });
      if (!sub) {
        const list = (await kv.get("payments_list", { type: "json" })) || [];
        const latestPaid = list.find(p => p && String(p.userEmail || "").toLowerCase() === email && String(p.status || "").toUpperCase() === "PAID");
        if (latestPaid && latestPaid.newExpiryDate) {
          sub = {
            email,
            plan: latestPaid.planName || "Subscribed Plan",
            planId: latestPaid.planId || "basic",
            startDate: latestPaid.date || istToday,
            expiryDate: latestPaid.newExpiryDate,
            subscriptionVerified: true,
            verifiedInvoiceId: latestPaid.invoiceId,
            verifiedAmount: Number(latestPaid.amount || 0),
            paymentMethod: latestPaid.method || "Verified Payment",
            status: "ACTIVE"
          };
          await kv.put(`sub_user:${email}`, JSON.stringify(sub));
        }
      }

      if (!sub || !sub.subscriptionVerified || !sub.expiryDate) {
        return jsonResponse({
          status: "ok",
          email,
          subscription: {
            mode: "FREE_USER",
            isPremium: false,
            plan: "Free Plan",
            planId: "free",
            startDate: "",
            expiryDate: "",
            subscriptionVerified: false,
            status: "FREE"
          }
        }, 200, NO_STORE_HEADERS);
      }

      const isExpired = istToday > sub.expiryDate;
      return jsonResponse({
        status: "ok",
        email,
        subscription: {
          mode: isExpired ? "EXPIRED_SUBSCRIBER" : "ACTIVE_SUBSCRIBER",
          isPremium: !isExpired,
          plan: sub.plan,
          planId: sub.planId || "basic",
          startDate: sub.startDate || "",
          expiryDate: sub.expiryDate,
          subscriptionVerified: true,
          verifiedInvoiceId: sub.verifiedInvoiceId || "",
          verifiedAmount: sub.verifiedAmount || 0,
          paymentMethod: sub.paymentMethod || "",
          status: isExpired ? "EXPIRED" : "ACTIVE"
        }
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/subscription/extend") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String((body && body.email) || "").trim().toLowerCase();
      const expiryDate = String((body && body.expiryDate) || "").trim();
      if (!email || !expiryDate) {
        return jsonResponse({ status: "error", error: "email and expiryDate are required." }, 400);
      }
      const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
      const existing = (await kv.get(`sub_user:${email}`, { type: "json" })) || {};
      const record = {
        email,
        plan: String((body && body.plan) || existing.plan || "Basic Starter"),
        planId: String((body && body.planId) || existing.planId || "basic"),
        startDate: String((body && body.startDate) || existing.startDate || istToday),
        expiryDate,
        subscriptionVerified: body.subscriptionVerified !== false,
        verifiedInvoiceId: existing.verifiedInvoiceId || "ADMIN-EXTENDED",
        paymentMethod: existing.paymentMethod || "Admin Verified",
        status: istToday > expiryDate ? "EXPIRED" : "ACTIVE",
        updatedAt: new Date().toISOString()
      };
      await kv.put(`sub_user:${email}`, JSON.stringify(record));
      await upsertCloudUserDirectoryEntry(kv, {
        email,
        plan: record.plan,
        planId: record.planId,
        startDate: record.startDate,
        expiryDate: record.expiryDate,
        subscriptionVerified: record.subscriptionVerified,
        status: record.status
      });
      return jsonResponse({ status: "ok", email, subscription: record });
    }

    // 7. Published Multi-Strike Trades Sync (Admin Publish / Exit -> Live Frontend Trade History & PNL)
    if (request.method === "GET" && path === "/trades/list") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Trades storage (KV) is not bound." }, 501);
      }
      const [list, ts] = await Promise.all([
        kv.get("published_trades", { type: "json" }),
        kv.get("published_trades_updated_at", { type: "json" })
      ]);
      return jsonResponse({
        status: "ok",
        trades: Array.isArray(list) ? list : [],
        updatedAt: Number(ts || 0),
        initialized: list !== null
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/trades/sync") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const trades = Array.isArray(body && body.trades) ? body.trades.slice(0, 100) : [];
      const updatedAt = Date.now();
      await Promise.all([
        kv.put("published_trades", JSON.stringify(trades)),
        kv.put("published_trades_updated_at", JSON.stringify(updatedAt))
      ]);
      return jsonResponse({ status: "ok", count: trades.length, updatedAt });
    }

    // 8. Subscription Plans, Content & UPI QR Config Sync (Admin -> Live Frontend Plan & Pricing)
    if (request.method === "GET" && path === "/plans/list") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "Plans storage (KV) is not bound." }, 501);
      }
      const [stored, upiStored] = await Promise.all([
        kv.get("plans_config", { type: "json" }),
        kv.get("upi_config", { type: "json" })
      ]);
      const plans = stored && stored.plans && typeof stored.plans === "object"
        ? stored.plans
        : (stored && typeof stored === "object" && !("plans" in stored) ? stored : null);
      const updatedAt = stored && typeof stored.updatedAt === "number" ? stored.updatedAt : 0;
      const upiConfig = upiStored && upiStored.upiId ? { upiId: upiStored.upiId, payeeName: upiStored.payeeName || "LiveIPO Option Selling" } : null;
      const upiUpdatedAt = upiStored && typeof upiStored.updatedAt === "number" ? upiStored.updatedAt : 0;
      return jsonResponse({ status: "ok", plans, upiConfig, updatedAt, upiUpdatedAt }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/plans/sync") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const rawPlans = body && body.plans;
      const rawUpi = body && body.upiConfig;
      const hasPlans = rawPlans && typeof rawPlans === "object" && !Array.isArray(rawPlans);
      const hasUpi = rawUpi && typeof rawUpi === "object" && typeof rawUpi.upiId === "string" && rawUpi.upiId.includes("@");
      if (!hasPlans && !hasUpi) {
        return jsonResponse({ status: "error", error: "plans object or upiConfig is required." }, 400);
      }
      const updatedAt = Date.now();
      let planCount = 0;
      if (hasPlans) {
        const sanitizedPlans = {};
        Object.keys(rawPlans).slice(0, 12).forEach(key => {
          const cleanKey = String(key || "").trim().toLowerCase();
          const item = rawPlans[key];
          if (!cleanKey || !item || typeof item !== "object") return;
          const featuresList = Array.isArray(item.features)
            ? item.features.map(f => String(f || "").trim()).filter(Boolean).slice(0, 20)
            : String(item.features || "").split(/\r?\n/).map(f => f.trim()).filter(Boolean).slice(0, 20);
          sanitizedPlans[cleanKey] = {
            id: cleanKey,
            name: String(item.name || cleanKey).trim().slice(0, 80),
            description: typeof item.description === "string" ? item.description.trim().slice(0, 280) : "",
            price: Number(item.price) > 0 ? Math.round(Number(item.price) * 100) / 100 : 1,
            durationDays: Number(item.durationDays) > 0 ? Math.round(Number(item.durationDays)) : 30,
            features: featuresList,
            badge: typeof item.badge === "string" ? item.badge.trim().slice(0, 40) : "",
            buttonText: typeof item.buttonText === "string" ? item.buttonText.trim().slice(0, 60) : ""
          };
        });
        planCount = Object.keys(sanitizedPlans).length;
        if (planCount === 0) {
          return jsonResponse({ status: "error", error: "At least one valid plan is required." }, 400);
        }
        await kv.put("plans_config", JSON.stringify({ plans: sanitizedPlans, updatedAt }));
      }
      if (hasUpi) {
        const cleanUpi = {
          upiId: String(rawUpi.upiId).trim().slice(0, 100),
          payeeName: String(rawUpi.payeeName || "LiveIPO Option Selling").trim().slice(0, 100),
          updatedAt
        };
        await kv.put("upi_config", JSON.stringify(cleanUpi));
      }
      return jsonResponse({ status: "ok", updatedAt, count: planCount, upiUpdated: hasUpi });
    }

    // 9. Per-User Executed / Taken Trades Sync (Isolates User Personal P&L vs Common Overall P&L)
    if (request.method === "GET" && path === "/user/trades") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "User trades storage (KV) is not bound." }, 501);
      }
      const email = String(url.searchParams.get("email") || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return jsonResponse({ status: "error", error: "Valid email query param required." }, 400);
      }
      const rec = await kv.get(`user_trades:${email}`, { type: "json" });
      return jsonResponse({
        status: "ok",
        email,
        executedTrades: (rec && rec.executedTrades && typeof rec.executedTrades === "object") ? rec.executedTrades : {},
        updatedAt: (rec && typeof rec.updatedAt === "number") ? rec.updatedAt : 0
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "GET" && path === "/user/trades/all") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);

      const emailSet = new Set(["mehul26587@gmail.com"]);
      const extraEmailsRaw = String(url.searchParams.get("emails") || "").trim();
      if (extraEmailsRaw) {
        extraEmailsRaw.split(",").forEach(e => {
          const clean = String(e || "").trim().toLowerCase();
          if (clean && clean.includes("@")) emailSet.add(clean);
        });
      }

      const dirList = (await kv.get("users_directory", { type: "json" })) || [];
      const dirMap = {};
      if (Array.isArray(dirList)) {
        dirList.forEach(item => {
          if (!item || !item.email) return;
          const clean = String(item.email).trim().toLowerCase();
          if (!clean.includes("@")) return;
          emailSet.add(clean);
          dirMap[clean] = item;
        });
      }

      const tradesIndex = (await kv.get("user_trades_index", { type: "json" })) || {};
      const safeIndex = (tradesIndex && typeof tradesIndex === "object" && !Array.isArray(tradesIndex)) ? tradesIndex : {};
      Object.keys(safeIndex).forEach(k => {
        const clean = String(k || "").trim().toLowerCase();
        if (clean.includes("@")) emailSet.add(clean);
      });

      const discoveredKvEmails = [
        ...(await listKvEmailsByPrefix(kv, "user_trades:")),
        ...(await listKvEmailsByPrefix(kv, "auth_user:")),
        ...(await listKvEmailsByPrefix(kv, "sub_user:"))
      ];
      discoveredKvEmails.forEach(e => emailSet.add(e));

      const targetEmails = Array.from(emailSet).slice(0, 60);
      const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
      const LIFETIME_OWNERS = new Set(["mehul26587@gmail.com"]);
      let indexChanged = false;

      const usersOut = [];
      let subFetchBudget = 20;
      for (const email of targetEmails) {
        const dirInfo = dirMap[email] || {};
        let tEntry = safeIndex[email];
        if (!tEntry && subFetchBudget > 0) {
          subFetchBudget -= 1;
          const rec = await kv.get(`user_trades:${email}`, { type: "json" });
          if (rec && rec.executedTrades) {
            tEntry = { executedTrades: rec.executedTrades, updatedAt: Number(rec.updatedAt || 0) };
            safeIndex[email] = tEntry;
            indexChanged = true;
          }
        }
        let subInfo = null;
        if (!LIFETIME_OWNERS.has(email) && !dirInfo.expiryDate && subFetchBudget > 0) {
          subFetchBudget -= 1;
          subInfo = await kv.get(`sub_user:${email}`, { type: "json" });
        }
        const isLifetime = LIFETIME_OWNERS.has(email);
        const expiryDate = isLifetime ? "Lifetime" : String((subInfo && subInfo.expiryDate) || dirInfo.expiryDate || "");
        const plan = isLifetime ? "Lifetime Owner Access" : String((subInfo && subInfo.plan) || dirInfo.plan || "Free Plan");
        const planId = isLifetime ? "lifetime" : String((subInfo && subInfo.planId) || dirInfo.planId || "free");
        const subscriptionVerified = isLifetime || Boolean((subInfo && subInfo.subscriptionVerified) || dirInfo.subscriptionVerified);
        let status = isLifetime ? "LIFETIME" : String((subInfo && subInfo.status) || dirInfo.status || "FREE");
        if (!isLifetime && subscriptionVerified && expiryDate) {
          status = istToday > expiryDate ? "EXPIRED" : "ACTIVE";
        }
        usersOut.push({
          email,
          name: dirInfo.name || email.split("@")[0],
          provider: dirInfo.provider || "Email",
          plan,
          planId,
          startDate: (subInfo && subInfo.startDate) || dirInfo.startDate || (isLifetime ? istToday : ""),
          expiryDate,
          subscriptionVerified,
          status,
          executedTrades: (tEntry && tEntry.executedTrades && typeof tEntry.executedTrades === "object") ? tEntry.executedTrades : {},
          tradesUpdatedAt: (tEntry && typeof tEntry.updatedAt === "number") ? tEntry.updatedAt : 0,
          updatedAt: dirInfo.updatedAt || ""
        });
      }

      if (indexChanged) {
        await kv.put("user_trades_index", JSON.stringify(safeIndex));
      }

      return jsonResponse({ status: "ok", users: usersOut }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/user/trades/update") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      }
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String((body && body.email) || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return jsonResponse({ status: "error", error: "Valid email is required." }, 400);
      }
      const existing = (await kv.get(`user_trades:${email}`, { type: "json" })) || {};
      let nextMap = {};
      if (body && body.executedTrades && typeof body.executedTrades === "object" && !Array.isArray(body.executedTrades)) {
        Object.keys(body.executedTrades).slice(0, 500).forEach(k => {
          const cleanKey = String(k || "").trim().slice(0, 40);
          if (cleanKey && body.executedTrades[k] === true) {
            nextMap[cleanKey] = true;
          }
        });
      } else if (body && ((body.tradeId !== undefined && body.tradeId !== null) || (body.tradeNo !== undefined && body.tradeNo !== null))) {
        if (existing.executedTrades && typeof existing.executedTrades === "object") {
          Object.keys(existing.executedTrades).slice(0, 500).forEach(k => {
            if (existing.executedTrades[k] === true) nextMap[String(k)] = true;
          });
        }
        const rawPrimary = (body.tradeId !== undefined && body.tradeId !== null && String(body.tradeId).trim() !== "")
          ? body.tradeId
          : body.tradeNo;
        const primaryKey = String(rawPrimary || "").trim().slice(0, 40);
        const aliasKey = body.aliasKey
          ? String(body.aliasKey).trim().slice(0, 40)
          : (body.tradeNo !== undefined && body.tradeNo !== null ? String(body.tradeNo).trim().slice(0, 40) : "");
        if (primaryKey) {
          if (body.taken === true) {
            nextMap[primaryKey] = true;
          } else {
            delete nextMap[primaryKey];
            if (aliasKey && aliasKey !== primaryKey) delete nextMap[aliasKey];
          }
        }
      } else {
        return jsonResponse({ status: "error", error: "tradeId, tradeNo or executedTrades map is required." }, 400);
      }
      const updatedAt = Date.now();
      await kv.put(`user_trades:${email}`, JSON.stringify({ email, executedTrades: nextMap, updatedAt }));
      const tradesIndex = (await kv.get("user_trades_index", { type: "json" })) || {};
      const nextIndex = (tradesIndex && typeof tradesIndex === "object" && !Array.isArray(tradesIndex)) ? tradesIndex : {};
      nextIndex[email] = { executedTrades: nextMap, updatedAt };
      await kv.put("user_trades_index", JSON.stringify(nextIndex));
      await upsertCloudUserDirectoryEntry(kv, {
        email,
        name: body && body.userName ? String(body.userName) : undefined,
        provider: body && body.provider ? String(body.provider) : undefined
      });
      return jsonResponse({ status: "ok", email, executedTrades: nextMap, updatedAt });
    }

    // 10. Multi-PC Cloud State Bundle, Strategy Catalog & Admin Key Verification
    if (request.method === "GET" && path === "/admin/verify") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", valid: false, error: auth.error }, auth.status, NO_STORE_HEADERS);
      return jsonResponse({ status: "ok", valid: true, kvBound: Boolean(kv) }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "GET" && path === "/strategy/get") {
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const ws = (await kv.get("strategy_workspace", { type: "json" })) || {};
      return jsonResponse({
        status: "ok",
        strategies: Array.isArray(ws.strategies) ? ws.strategies : null,
        sharedTrades: Array.isArray(ws.sharedTrades) ? ws.sharedTrades : null,
        updatedAt: Number(ws.updatedAt || 0)
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/strategy/sync") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const prev = (await kv.get("strategy_workspace", { type: "json" })) || {};
      const updatedAt = Date.now();
      const next = {
        strategies: Array.isArray(body && body.strategies) ? body.strategies.slice(0, 20) : (prev.strategies || null),
        sharedTrades: Array.isArray(body && body.sharedTrades) ? body.sharedTrades.slice(0, 100) : (prev.sharedTrades || null),
        updatedAt
      };
      await kv.put("strategy_workspace", JSON.stringify(next));
      return jsonResponse({ status: "ok", updatedAt });
    }

    if (request.method === "GET" && path === "/state/pull") {
      if (!kv) {
        return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      }
      const [tradesRaw, tradesTsRaw, plansStored, upiStored, wsStored] = await Promise.all([
        kv.get("published_trades", { type: "json" }),
        kv.get("published_trades_updated_at", { type: "json" }),
        kv.get("plans_config", { type: "json" }),
        kv.get("upi_config", { type: "json" }),
        kv.get("strategy_workspace", { type: "json" })
      ]);
      const plans = plansStored && plansStored.plans && typeof plansStored.plans === "object"
        ? plansStored.plans
        : (plansStored && typeof plansStored === "object" && !("plans" in plansStored) ? plansStored : null);
      const upiConfig = upiStored && upiStored.upiId
        ? { upiId: upiStored.upiId, payeeName: upiStored.payeeName || "LiveIPO Option Selling" }
        : null;
      return jsonResponse({
        status: "ok",
        serverTime: Date.now(),
        trades: Array.isArray(tradesRaw) ? tradesRaw : [],
        tradesInitialized: tradesRaw !== null,
        tradesUpdatedAt: Number(tradesTsRaw || 0),
        plans,
        plansUpdatedAt: Number((plansStored && plansStored.updatedAt) || 0),
        upiConfig,
        upiUpdatedAt: Number((upiStored && upiStored.updatedAt) || 0),
        strategies: (wsStored && Array.isArray(wsStored.strategies)) ? wsStored.strategies : null,
        sharedTrades: (wsStored && Array.isArray(wsStored.sharedTrades)) ? wsStored.sharedTrades : null,
        strategiesUpdatedAt: Number((wsStored && wsStored.updatedAt) || 0)
      }, 200, NO_STORE_HEADERS);
    }

    // Block all other paths cleanly
    return jsonResponse({
      status: "blocked",
      error: "Read-Only Proxy: Only Upstox Analytics optionchain/marketdata and auth endpoints are allowed."
    }, 403);
    } catch (err) {
      return jsonResponse({
        status: "error",
        error: (err && err.message) || "Worker unexpected error."
      }, 500, NO_STORE_HEADERS);
    }
  }
};
