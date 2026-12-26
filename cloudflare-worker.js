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
 * 6. Automated Telegram Bot Integration: Trade Screenshot (`sendPhoto`) & Message Broadcasting,
 *    Single-Use Revocable Subscriber Invite Links (`creates_join_request` + `/telegram/webhook`),
 *    and Auto-Removal (`banChatMember`) on Subscription Expiry (via Admin & Cron `scheduled` handler).
 *
 * Cloudflare Dashboard Setup (Bindings / Variables):
 * - Variables & Secrets (encrypted):
 *     UPSTOX_ACCESS_TOKEN     = your 1-year Upstox Analytics Access Token (fallback if KV is empty)
 *     ADMIN_UPDATE_KEY        = any private passphrase chosen by you (for Admin updates)
 *     TELEGRAM_BOT_TOKEN      = (optional Secret fallback) @BotFather Bot Token
 *     TELEGRAM_CHANNEL_ID     = (optional Var) Premium Channel ID (e.g. -100xxxxxxxxxx)
 *     TELEGRAM_PUBLIC_CHANNEL_ID = (optional Var) Public/Free Teaser Channel ID
 *     TELEGRAM_WEBHOOK_SECRET = (optional Secret) Webhook validation token
 * - KV Namespace Binding (Required for Auth, Payments, Subscriptions & Telegram Config/Invites):
 *     Variable name: UPSTOX_KV (or legacy DHAN_KV — both are automatically supported)
 * - Cron Triggers (Optional for daily auto-kick on expiry):
 *     e.g. `5 18 * * *` (23:35 IST daily) -> calls `scheduled()` to remove expired channel members.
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
    telegramInviteLink: entry.telegramInviteLink !== undefined ? String(entry.telegramInviteLink || "") : (prev.telegramInviteLink || ""),
    telegramInviteStatus: entry.telegramInviteStatus !== undefined ? String(entry.telegramInviteStatus || "") : (prev.telegramInviteStatus || ""),
    telegramUserId: entry.telegramUserId !== undefined ? String(entry.telegramUserId || "") : (prev.telegramUserId || ""),
    telegramUsername: entry.telegramUsername !== undefined ? String(entry.telegramUsername || "") : (prev.telegramUsername || ""),
    telegramJoinedAt: entry.telegramJoinedAt !== undefined ? String(entry.telegramJoinedAt || "") : (prev.telegramJoinedAt || ""),
    telegramAlertsEnabled: entry.telegramAlertsEnabled !== undefined ? Boolean(entry.telegramAlertsEnabled) : Boolean(prev.telegramAlertsEnabled),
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

// ========================================================
// TELEGRAM BOT & CHANNEL AUTOMATION HELPERS
// ========================================================
function maskSecretToken(tok) {
  const s = String(tok || "").trim();
  if (!s) return "";
  if (s.length <= 10) return "••••••••";
  return `${s.slice(0, 6)}••••••${s.slice(-4)}`;
}

async function resolveTelegramConfig(env, kv) {
  let kvCfg = null;
  if (kv) {
    try {
      kvCfg = await kv.get("telegram_config", { type: "json" });
    } catch (_) {}
  }
  const c = (kvCfg && typeof kvCfg === "object") ? kvCfg : {};
  const botToken = String(c.botToken || env.TELEGRAM_BOT_TOKEN || "").trim();
  const premiumChannelId = String(c.premiumChannelId || env.TELEGRAM_CHANNEL_ID || "").trim();
  const publicChannelId = String(c.publicChannelId || env.TELEGRAM_PUBLIC_CHANNEL_ID || "").trim();
  const adminChatId = String(c.adminChatId || env.TELEGRAM_ADMIN_CHAT_ID || "").trim();
  const webhookSecret = String(c.webhookSecret || env.TELEGRAM_WEBHOOK_SECRET || "").trim();
  return {
    botToken,
    botTokenSource: c.botToken ? "kv" : (env.TELEGRAM_BOT_TOKEN ? "env" : "none"),
    premiumChannelId,
    publicChannelId,
    adminChatId,
    webhookSecret,
    autoNotifyTrades: c.autoNotifyTrades !== undefined ? Boolean(c.autoNotifyTrades) : true,
    autoNotifyPublicTeaser: c.autoNotifyPublicTeaser !== undefined ? Boolean(c.autoNotifyPublicTeaser) : Boolean(publicChannelId),
    autoInviteOnApprove: c.autoInviteOnApprove !== undefined ? Boolean(c.autoInviteOnApprove) : true,
    autoRemoveOnExpiry: c.autoRemoveOnExpiry !== undefined ? Boolean(c.autoRemoveOnExpiry) : true,
    autoNotifyExpiryReminders: c.autoNotifyExpiryReminders !== undefined ? Boolean(c.autoNotifyExpiryReminders) : true,
    cardMode: c.cardMode === "compact" ? "compact" : "full",
    botUsername: String(c.botUsername || "").trim(),
    premiumTitle: String(c.premiumTitle || "").trim(),
    publicTitle: String(c.publicTitle || "").trim(),
    webhookUrl: String(c.webhookUrl || "").trim(),
    webhookSet: Boolean(c.webhookSet),
    updatedAt: c.updatedAt || null
  };
}

async function appendTelegramLog(kv, entry) {
  if (!kv || !entry) return;
  try {
    const prev = (await kv.get("telegram_logs", { type: "json" })) || [];
    const list = Array.isArray(prev) ? prev : [];
    list.unshift({
      at: new Date().toISOString(),
      type: String(entry.type || "info"),
      status: String(entry.status || "ok"),
      summary: String(entry.summary || "").slice(0, 180),
      detail: String(entry.detail || "").slice(0, 260)
    });
    await kv.put("telegram_logs", JSON.stringify(list.slice(0, 30)));
  } catch (_) {}
}

async function telegramJsonCall(botToken, method, payload) {
  if (!botToken) return { ok: false, description: "Telegram Bot Token not configured." };
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload || {})
    });
    const json = await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }));
    return { ...json, httpStatus: res.status };
  } catch (err) {
    return { ok: false, description: (err && err.message) || "Telegram API fetch error." };
  }
}

async function telegramMultipartCall(botToken, method, formData) {
  if (!botToken) return { ok: false, description: "Telegram Bot Token not configured." };
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
      method: "POST",
      body: formData
    });
    const json = await res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }));
    return { ...json, httpStatus: res.status };
  } catch (err) {
    return { ok: false, description: (err && err.message) || "Telegram multipart fetch error." };
  }
}

function sanitizeTelegramCaption(text, limit = 1024) {
  const clean = String(text || "").trim();
  if (clean.length <= limit) return clean;
  return clean.slice(0, Math.max(0, limit - 3)) + "...";
}

async function registerTelegramInviteInIndex(kv, inviteLink, email) {
  if (!kv || !inviteLink || !email) return;
  try {
    const raw = (await kv.get("tg_invite_index", { type: "json" })) || {};
    const indexObj = (raw && typeof raw === "object" && !Array.isArray(raw)) ? raw : {};
    indexObj[inviteLink] = { email: String(email).trim().toLowerCase(), createdAt: Date.now() };
    const entries = Object.entries(indexObj)
      .sort((a, b) => Number((b[1] && b[1].createdAt) || 0) - Number((a[1] && a[1].createdAt) || 0))
      .slice(0, 800);
    await kv.put("tg_invite_index", JSON.stringify(Object.fromEntries(entries)));
  } catch (_) {}
}

async function ensureUserTelegramInviteLink(kv, cfg, subRecord, options = {}) {
  if (!kv || !cfg || !cfg.botToken || !cfg.premiumChannelId || !subRecord || !subRecord.email) {
    return { created: false, reason: "telegram_not_configured" };
  }
  const email = String(subRecord.email).trim().toLowerCase();
  const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
  const isLifetime = String(subRecord.planId || "").toLowerCase() === "lifetime" || String(subRecord.expiryDate || "").toLowerCase() === "lifetime";
  const isExpired = !isLifetime && (!subRecord.expiryDate || istToday > subRecord.expiryDate);
  if (!subRecord.subscriptionVerified || isExpired) {
    return { created: false, reason: "subscription_inactive" };
  }
  if (!options.forceNew && subRecord.telegramInviteLink && subRecord.telegramInviteStatus === "PENDING_JOIN") {
    return { created: false, reused: true, inviteLink: subRecord.telegramInviteLink, status: "PENDING_JOIN" };
  }

  // If user previously left/removed and now renewed or re-issued, unban first (with only_if_banned=true)
  if (subRecord.telegramUserId && (subRecord.telegramInviteStatus === "REMOVED" || options.forceNew)) {
    await telegramJsonCall(cfg.botToken, "unbanChatMember", {
      chat_id: cfg.premiumChannelId,
      user_id: Number(subRecord.telegramUserId),
      only_if_banned: true
    });
  }

  // Revoke previous unused invite link before issuing a new one
  if (subRecord.telegramInviteLink && subRecord.telegramInviteStatus === "PENDING_JOIN") {
    await telegramJsonCall(cfg.botToken, "revokeChatInviteLink", {
      chat_id: cfg.premiumChannelId,
      invite_link: subRecord.telegramInviteLink
    });
  }

  const label = `Sub ${email}`.slice(0, 32);
  const useJoinReq = cfg.webhookSet !== false;
  const params = {
    chat_id: cfg.premiumChannelId,
    name: label
  };
  if (useJoinReq) {
    params.creates_join_request = true;
  } else {
    params.member_limit = 1;
  }

  const res = await telegramJsonCall(cfg.botToken, "createChatInviteLink", params);
  if (!res || !res.ok || !res.result || !res.result.invite_link) {
    await appendTelegramLog(kv, {
      type: "invite",
      status: "error",
      summary: `Invite failed for ${email}`,
      detail: (res && res.description) || "createChatInviteLink error"
    });
    return { created: false, reason: (res && res.description) || "telegram_api_error" };
  }

  const inviteLink = res.result.invite_link;
  subRecord.telegramInviteLink = inviteLink;
  subRecord.telegramInviteStatus = "PENDING_JOIN";
  subRecord.telegramInviteUpdatedAt = new Date().toISOString();
  await kv.put(`sub_user:${email}`, JSON.stringify(subRecord));
  await registerTelegramInviteInIndex(kv, inviteLink, email);
  await upsertCloudUserDirectoryEntry(kv, {
    email,
    telegramInviteLink: inviteLink,
    telegramInviteStatus: "PENDING_JOIN"
  });
  await appendTelegramLog(kv, {
    type: "invite",
    status: "ok",
    summary: `Invite issued for ${email}`,
    detail: useJoinReq ? "Join-Request 1-time link" : "1-member limit link"
  });
  return { created: true, inviteLink, status: "PENDING_JOIN" };
}

async function revokeOrRemoveUserTelegram(kv, cfg, emailInput, removeFromChannel = true) {
  const email = String(emailInput || "").trim().toLowerCase();
  if (!kv || !email) return { ok: false, error: "Invalid email" };
  const sub = (await kv.get(`sub_user:${email}`, { type: "json" })) || { email };
  const errors = [];

  if (cfg && cfg.botToken && cfg.premiumChannelId) {
    if (sub.telegramInviteLink) {
      const r1 = await telegramJsonCall(cfg.botToken, "revokeChatInviteLink", {
        chat_id: cfg.premiumChannelId,
        invite_link: sub.telegramInviteLink
      });
      if (!r1.ok && r1.description && !r1.description.toLowerCase().includes("revoked")) {
        errors.push(r1.description);
      }
    }
    if (removeFromChannel && sub.telegramUserId) {
      const r2 = await telegramJsonCall(cfg.botToken, "banChatMember", {
        chat_id: cfg.premiumChannelId,
        user_id: Number(sub.telegramUserId)
      });
      if (!r2.ok) errors.push(r2.description || "banChatMember failed");
    }
  }

  const nextStatus = removeFromChannel && sub.telegramUserId ? "REMOVED" : "REVOKED";
  sub.telegramInviteLink = "";
  sub.telegramInviteStatus = nextStatus;
  sub.telegramInviteUpdatedAt = new Date().toISOString();
  await kv.put(`sub_user:${email}`, JSON.stringify(sub));
  await upsertCloudUserDirectoryEntry(kv, {
    email,
    telegramInviteLink: "",
    telegramInviteStatus: nextStatus
  });
  await appendTelegramLog(kv, {
    type: "revoke",
    status: errors.length ? "warn" : "ok",
    summary: `${nextStatus}: ${email}`,
    detail: errors.length ? errors.join("; ") : (removeFromChannel ? "Link revoked & member removed" : "Invite link revoked")
  });
  return { ok: true, status: nextStatus, warnings: errors };
}

const PORTAL_HOME_URL = "https://mehul26587.github.io/option-selling/";
const PORTAL_PRICING_URL = "https://mehul26587.github.io/option-selling/#pricing";

function calcIstDaysRemaining(expiryDateStr, istTodayStr) {
  const exp = String(expiryDateStr || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(exp)) return null;
  const msDiff = Date.parse(`${exp}T00:00:00Z`) - Date.parse(`${istTodayStr}T00:00:00Z`);
  return Math.round(msDiff / 86400000);
}

function decodeStartEmailParam(raw) {
  const m = String(raw || "").trim().match(/^em_([A-Za-z0-9_-]+)$/);
  if (!m) return "";
  try {
    let b64 = m[1].replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const decoded = atob(b64).trim().toLowerCase();
    return decoded.includes("@") && decoded.length <= 160 ? decoded : "";
  } catch (_) {
    return "";
  }
}

async function collectSubscribedEmails(kv) {
  const dir = (await kv.get("users_directory", { type: "json" })) || [];
  const kvSubEmails = await listKvEmailsByPrefix(kv, "sub_user:");
  const emailSet = new Set(kvSubEmails);
  if (Array.isArray(dir)) {
    dir.forEach(item => {
      const em = String((item && item.email) || "").trim().toLowerCase();
      if (em && em.includes("@")) emailSet.add(em);
    });
  }
  return Array.from(emailSet);
}

async function findSubRecordByTelegramUser(kv, tgUserIdStr) {
  const target = String(tgUserIdStr || "").trim();
  if (!kv || !target) return null;
  const emails = await collectSubscribedEmails(kv);
  for (const email of emails.slice(0, 250)) {
    const sub = await kv.get(`sub_user:${email}`, { type: "json" });
    if (sub && String(sub.telegramUserId || "").trim() === target) {
      return { email, sub };
    }
  }
  return null;
}

async function activateUserBotAlerts(kv, email, sub, chatIdStr, tgFromOpt) {
  if (!kv || !email || !sub || !chatIdStr) return sub;
  const username = tgFromOpt && tgFromOpt.username
    ? `@${tgFromOpt.username}`
    : (sub.telegramUsername || (tgFromOpt && tgFromOpt.first_name) || "");
  sub.telegramUserId = sub.telegramUserId || (tgFromOpt && tgFromOpt.id ? String(tgFromOpt.id) : String(chatIdStr));
  sub.telegramBotChatId = String(chatIdStr);
  sub.telegramAlertsEnabled = true;
  if (username) sub.telegramUsername = username;
  await kv.put(`sub_user:${email}`, JSON.stringify(sub));
  await upsertCloudUserDirectoryEntry(kv, {
    email,
    telegramUserId: sub.telegramUserId,
    telegramUsername: sub.telegramUsername || "",
    telegramAlertsEnabled: true
  });
  return sub;
}

async function dispatchStageExpiryReminder(kv, cfg, email, sub, stageCfg, adminDigest) {
  const dmField = stageCfg.stage === "1d" ? "telegramDmNotice1dFor" : "telegramDmNotice7dFor";
  const adminField = stageCfg.stage === "1d" ? "telegramAdminNotice1dFor" : "telegramAdminNotice7dFor";
  let dmSent = false;
  let adminQueued = false;
  let modified = false;

  if (sub.telegramBotChatId && sub[dmField] !== sub.expiryDate) {
    const dmRes = await telegramJsonCall(cfg.botToken, "sendMessage", {
      chat_id: sub.telegramBotChatId,
      text: stageCfg.dmText,
      reply_markup: {
        inline_keyboard: [[{ text: "🔄 Renew Subscription Now", url: PORTAL_PRICING_URL }]]
      }
    });
    if (dmRes && dmRes.ok) {
      sub[dmField] = sub.expiryDate;
      dmSent = true;
      modified = true;
      await appendTelegramLog(kv, {
        type: stageCfg.stage === "1d" ? "expiry_1d_dm" : "expiry_7d_dm",
        status: "ok",
        summary: `${stageCfg.label} DM -> ${email}`,
        detail: `Expires ${sub.expiryDate} (${stageCfg.daysLeft}d left)`
      });
    }
  }

  if (sub[adminField] !== sub.expiryDate) {
    sub[adminField] = sub.expiryDate;
    adminQueued = true;
    modified = true;
    adminDigest.push({
      email,
      plan: sub.plan || "Subscribed Plan",
      expiryDate: sub.expiryDate,
      daysLeft: stageCfg.daysLeft,
      username: sub.telegramUsername || "",
      dmDelivered: Boolean(sub[dmField] === sub.expiryDate)
    });
  }

  if (modified) {
    await kv.put(`sub_user:${email}`, JSON.stringify(sub));
  }
  return { dmSent, adminQueued };
}

async function cleanupExpiredTelegramSubscribers(env, kv) {
  if (!kv) return { ok: false, reason: "KV_NOT_BOUND", removed: 0, reminders7d: 0, reminders1d: 0, dmSentCount: 0 };
  const cfg = await resolveTelegramConfig(env, kv);
  if (!cfg.botToken || !cfg.premiumChannelId) {
    return { ok: false, reason: "TELEGRAM_NOT_CONFIGURED", removed: 0, reminders7d: 0, reminders1d: 0, dmSentCount: 0 };
  }
  const emailList = await collectSubscribedEmails(kv);
  const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
  const LIFETIME_OWNERS = new Set(["mehul26587@gmail.com"]);

  let checked = 0;
  let removedCount = 0;
  let reminders7d = 0;
  let reminders1d = 0;
  let dmSentCount = 0;
  const removedEmails = [];
  const reminderEmails = [];
  const due7dDigest = [];
  const due1dDigest = [];

  for (const email of emailList.slice(0, 250)) {
    if (!email || LIFETIME_OWNERS.has(email)) continue;
    const sub = await kv.get(`sub_user:${email}`, { type: "json" });
    if (!sub || !sub.expiryDate) continue;
    if (String(sub.expiryDate).toLowerCase() === "lifetime") continue;
    const daysLeft = calcIstDaysRemaining(sub.expiryDate, istToday);
    if (daysLeft === null) continue;

    // Case 1: Expired -> remove from channel & revoke pending link
    if (daysLeft < 0) {
      if (cfg.autoRemoveOnExpiry !== false && !(sub.telegramInviteStatus === "REMOVED" && !sub.telegramInviteLink) && (sub.telegramInviteLink || sub.telegramUserId)) {
        checked += 1;
        await revokeOrRemoveUserTelegram(kv, cfg, email, Boolean(sub.telegramUserId));
        removedCount += 1;
        removedEmails.push(email);
      }
      if (sub.telegramBotChatId && sub.telegramRemovedNotifiedExpiry !== sub.expiryDate) {
        const freshSub = (await kv.get(`sub_user:${email}`, { type: "json" })) || sub;
        const rmRes = await telegramJsonCall(cfg.botToken, "sendMessage", {
          chat_id: sub.telegramBotChatId,
          text: `⚠️ તમારો ${sub.plan || "Premium"} પ્લાન (${sub.expiryDate}) પૂરો થવાથી LiveIPO Premium Telegram ચેનલની ઍક્સેસ બંધ થઈ ગઈ છે.\n\nફરી જોઈન થવા પોર્ટલ પરથી પ્લાન રિન્યુ કરો:`,
          reply_markup: { inline_keyboard: [[{ text: "🔄 Renew Plan Now", url: PORTAL_PRICING_URL }]] }
        });
        if (rmRes && rmRes.ok) {
          dmSentCount += 1;
          freshSub.telegramRemovedNotifiedExpiry = sub.expiryDate;
          await kv.put(`sub_user:${email}`, JSON.stringify(freshSub));
        }
      }
      continue;
    }

    // Case 2: Active & Pre-Expiry Reminder Window (D-7 and D-1/D-0)
    if (!sub.subscriptionVerified || cfg.autoNotifyExpiryReminders === false) continue;

    if (daysLeft <= 1) {
      checked += 1;
      const urgencyLine = daysLeft === 0
        ? `🚨 આજે છેલ્લો દિવસ! તમારો ${sub.plan || "Premium"} પ્લાન આજે (${sub.expiryDate}) સમાપ્ત થાય છે.`
        : `⏰ અંતિમ રિમાઇન્ડર! તમારો ${sub.plan || "Premium"} પ્લાન આવતીકાલે (${sub.expiryDate}) સમાપ્ત થશે.`;
      const dmText = `${urgencyLine}\n\nલાઇવ ટ્રેડ અલર્ટ અને Premium Telegram ચેનલ ચાલુ રાખવા સમયસર રિન્યુ કરો:`;
      const out = await dispatchStageExpiryReminder(kv, cfg, email, sub, { stage: "1d", label: "1d Expiry Alert", daysLeft, dmText }, due1dDigest);
      if (out.dmSent) dmSentCount += 1;
      if (out.dmSent || out.adminQueued) {
        reminders1d += 1;
        reminderEmails.push(email);
      }
    } else if (daysLeft >= 2 && daysLeft <= 7) {
      checked += 1;
      const dmText = `⏳ સબ્સ્ક્રિપ્શન રિમાઇન્ડર (${daysLeft} દિવસ બાકી)\n\nતમારો ${sub.plan || "Premium"} પ્લાન ${sub.expiryDate} ના રોજ પૂરો થવાનો છે.\nલાઇવ ઓપ્શન સેલિંગ ટ્રેડ્સ અને Premium Telegram ચેનલ ચાલુ રાખવા માટે અગાઉથી રિન્યુ કરો:`;
      const out = await dispatchStageExpiryReminder(kv, cfg, email, sub, { stage: "7d", label: "7d Pre-Expiry Alert", daysLeft, dmText }, due7dDigest);
      if (out.dmSent) dmSentCount += 1;
      if (out.dmSent || out.adminQueued) {
        reminders7d += 1;
        reminderEmails.push(email);
      }
    }
  }

  let adminNotified = false;
  if (cfg.adminChatId && (due7dDigest.length > 0 || due1dDigest.length > 0 || removedEmails.length > 0)) {
    const lines = ["🔔 LiveIPO Subscription Lifecycle Digest"];
    if (due1dDigest.length > 0) {
      lines.push(`\n🚨 Expiring Today / Tomorrow (${due1dDigest.length}):`);
      due1dDigest.forEach(u => lines.push(`• ${u.email} (${u.plan}) — ${u.expiryDate} [${u.daysLeft}d] • ${u.dmDelivered ? "User DM ✓" : "Portal Banner Only"}`));
    }
    if (due7dDigest.length > 0) {
      lines.push(`\n⏳ Expiring Within 7 Days (${due7dDigest.length}):`);
      due7dDigest.forEach(u => lines.push(`• ${u.email} (${u.plan}) — ${u.expiryDate} [${u.daysLeft}d] • ${u.dmDelivered ? "User DM ✓" : "Portal Banner Only"}`));
    }
    if (removedEmails.length > 0) {
      lines.push(`\n🚫 Expired & Removed (${removedEmails.length}): ${removedEmails.join(", ")}`);
    }
    const adminRes = await telegramJsonCall(cfg.botToken, "sendMessage", {
      chat_id: cfg.adminChatId,
      text: sanitizeTelegramCaption(lines.join("\n"), 4000)
    });
    adminNotified = Boolean(adminRes && adminRes.ok);
    if (!adminNotified) {
      await appendTelegramLog(kv, {
        type: "admin_alert",
        status: "warn",
        summary: `Admin DM blocked (${cfg.adminChatId})`,
        detail: (adminRes && adminRes.description) || "Open Bot and tap /start once to enable Admin DMs."
      });
    } else {
      await appendTelegramLog(kv, {
        type: "admin_alert",
        status: "ok",
        summary: `Admin Digest Sent (${due7dDigest.length} 7d, ${due1dDigest.length} 1d, ${removedEmails.length} removed)`,
        detail: `User DMs delivered: ${dmSentCount}`
      });
    }
  }

  return {
    ok: true,
    checked,
    removed: removedCount,
    emails: removedEmails,
    reminders7d,
    reminders1d,
    reminderEmails,
    dmSentCount,
    adminNotified
  };
}

async function handleTelegramWebhookUpdate(request, env, kv) {
  const cfg = await resolveTelegramConfig(env, kv);
  if (!cfg.botToken || !cfg.premiumChannelId) {
    return jsonResponse({ ok: true, ignored: "not_configured" });
  }
  if (cfg.webhookSecret) {
    const hdr = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
    if (!constantTimeEqual(hdr, cfg.webhookSecret)) {
      return jsonResponse({ ok: false, error: "Unauthorized webhook secret" }, 401);
    }
  }
  let update;
  try {
    update = await request.json();
  } catch (_) {
    return jsonResponse({ ok: true, ignored: "bad_json" });
  }

  // Handle single-use join request approvals strictly verified against KV subscriptions
  const req = update && update.chat_join_request;
  if (req && req.chat && req.from) {
    const chatIdStr = String(req.chat.id || "");
    const userId = Number(req.from.id);
    const introChatId = req.user_chat_id ? Number(req.user_chat_id) : userId;
    const username = req.from.username ? `@${req.from.username}` : (req.from.first_name || String(userId));
    const inviteUrl = String((req.invite_link && req.invite_link.invite_link) || "");

    const indexObj = (await kv.get("tg_invite_index", { type: "json" })) || {};
    const entry = inviteUrl && indexObj ? indexObj[inviteUrl] : null;
    const email = entry && entry.email ? String(entry.email).trim().toLowerCase() : "";

    let shouldApprove = false;
    let reason = "Unknown or expired invite link";
    let sub = email ? await kv.get(`sub_user:${email}`, { type: "json" }) : null;

    if (email && sub && sub.subscriptionVerified) {
      const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
      const isLife = String(sub.planId || "").toLowerCase() === "lifetime" || String(sub.expiryDate || "").toLowerCase() === "lifetime";
      const isActive = isLife || (sub.expiryDate && istToday <= sub.expiryDate);
      const linkMatches = sub.telegramInviteLink === inviteUrl && sub.telegramInviteStatus === "PENDING_JOIN";
      const notBoundToAnother = !sub.telegramUserId || String(sub.telegramUserId) === String(userId);
      if (isActive && linkMatches && notBoundToAnother) {
        shouldApprove = true;
      } else {
        reason = !isActive ? "Plan expired" : (!linkMatches ? "Invite already used/revoked" : "Invite bound to another account");
      }
    }

    if (shouldApprove) {
      // Send 1 introductory DM using user_chat_id BEFORE approving join request (Telegram Bot API window)
      if (introChatId) {
        await telegramJsonCall(cfg.botToken, "sendMessage", {
          chat_id: introChatId,
          text: `👋 સ્વાગત છે ${sub.plan || "LiveIPO Premium"} માં!\n\n✅ તમારું સબ્સ્ક્રિપ્શન વેરિફાય થઈ ગયું છે (Valid Till: ${sub.expiryDate}).\n\n🔔 પ્લાન પૂરો થવાના 7 દિવસ અને 1 દિવસ પહેલાં તમને આ જ ચેટમાં ઓટોમેટિક Renewal રિમાઇન્ડર મળે તે માટે નીચેનું બટન દબાવો:`,
          reply_markup: {
            inline_keyboard: [
              [{ text: "🔔 Activate Expiry Alerts (1-Click)", callback_data: "activate_alerts" }],
              [{ text: "🌐 Open LiveIPO Portal", url: PORTAL_HOME_URL }]
            ]
          }
        });
      }

      const appRes = await telegramJsonCall(cfg.botToken, "approveChatJoinRequest", {
        chat_id: chatIdStr,
        user_id: userId
      });
      if (inviteUrl) {
        await telegramJsonCall(cfg.botToken, "revokeChatInviteLink", {
          chat_id: chatIdStr,
          invite_link: inviteUrl
        });
      }
      if (appRes && appRes.ok) {
        const joinedAt = new Date().toISOString();
        sub.telegramInviteLink = "";
        sub.telegramLastInviteLink = inviteUrl;
        sub.telegramInviteStatus = "JOINED";
        sub.telegramUserId = String(userId);
        sub.telegramUsername = username;
        sub.telegramJoinedAt = joinedAt;
        await kv.put(`sub_user:${email}`, JSON.stringify(sub));
        await upsertCloudUserDirectoryEntry(kv, {
          email,
          telegramInviteLink: "",
          telegramInviteStatus: "JOINED",
          telegramUserId: String(userId),
          telegramUsername: username,
          telegramJoinedAt: joinedAt
        });
        await appendTelegramLog(kv, {
          type: "join_approved",
          status: "ok",
          summary: `Joined: ${email} (${username})`,
          detail: `Approved & 1-time link auto-revoked`
        });
      }
    } else {
      await telegramJsonCall(cfg.botToken, "declineChatJoinRequest", {
        chat_id: chatIdStr,
        user_id: userId
      });
      if (inviteUrl) {
        await telegramJsonCall(cfg.botToken, "revokeChatInviteLink", {
          chat_id: chatIdStr,
          invite_link: inviteUrl
        });
      }
      await appendTelegramLog(kv, {
        type: "join_declined",
        status: "warn",
        summary: `Declined join for ${username}`,
        detail: reason
      });
    }
    return jsonResponse({ ok: true, handled: "chat_join_request", approved: shouldApprove });
  }

  // Handle inline button callback ("activate_alerts") -> unlocks ongoing Bot DM chat permanently
  const cq = update && update.callback_query;
  if (cq && cq.from && cq.data === "activate_alerts") {
    await telegramJsonCall(cfg.botToken, "answerCallbackQuery", {
      callback_query_id: cq.id,
      text: "✅ 7-Day & 1-Day Expiry Alerts ચાલુ થઈ ગયા છે!"
    });
    const found = await findSubRecordByTelegramUser(kv, String(cq.from.id));
    const chatIdStr = String((cq.message && cq.message.chat && cq.message.chat.id) || cq.from.id);
    if (found && found.sub) {
      await activateUserBotAlerts(kv, found.email, found.sub, chatIdStr, cq.from);
      await appendTelegramLog(kv, {
        type: "alerts_enabled",
        status: "ok",
        summary: `Bot Alerts ON: ${found.email}`,
        detail: `Via 1-Click Welcome Button (${found.sub.telegramUsername || cq.from.id})`
      });
    }
    await telegramJsonCall(cfg.botToken, "sendMessage", {
      chat_id: chatIdStr,
      text: "✅ આભાર! તમારા Personal Expiry Alerts ચાલુ થઈ ગયા છે.\n\nતમારો પ્લાન પૂરો થવાના 7 દિવસ પહેલાં અને 1 દિવસ પહેલાં તમને આ જ ચેટમાં ઓટોમેટિક રિમાઇન્ડર મળી જશે."
    });
    return jsonResponse({ ok: true, handled: "callback_activate_alerts" });
  }

  // Handle private Bot /start (<token>) or reply to intro welcome DM
  const msg = update && update.message;
  if (msg && msg.chat && msg.chat.type === "private" && msg.from) {
    const rawText = typeof msg.text === "string" ? msg.text.trim() : "";
    const chatIdStr = String(msg.chat.id);
    const tgUserIdStr = String(msg.from.id);

    if (rawText.startsWith("/start")) {
      const arg = rawText.split(/\s+/)[1] || "";
      const tokenEmail = decodeStartEmailParam(arg);
      let linked = null;
      if (tokenEmail) {
        const subRec = await kv.get(`sub_user:${tokenEmail}`, { type: "json" });
        if (subRec) linked = { email: tokenEmail, sub: subRec };
      }
      if (!linked) {
        linked = await findSubRecordByTelegramUser(kv, tgUserIdStr);
      }

      if (cfg.adminChatId && chatIdStr === String(cfg.adminChatId)) {
        await telegramJsonCall(cfg.botToken, "sendMessage", {
          chat_id: chatIdStr,
          text: "✅ Admin Expiry Digest Alerts એક્ટિવ છે!\n\nજ્યારે કોઈપણ સબસ્ક્રાઇબરનો પ્લાન પૂરો થવામાં 7 દિવસ કે 1 દિવસ બાકી હશે અથવા એક્સપાયર થશે, ત્યારે તમને અહીં ઓટોમેટિક અલર્ટ મળી જશે."
        });
        if (!linked) return jsonResponse({ ok: true, handled: "start_admin" });
      }

      if (linked && linked.sub) {
        const updated = await activateUserBotAlerts(kv, linked.email, linked.sub, chatIdStr, msg.from);
        const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
        const daysLeft = calcIstDaysRemaining(updated.expiryDate, istToday);
        const buttons = [];
        if (updated.telegramInviteStatus === "PENDING_JOIN" && updated.telegramInviteLink) {
          buttons.push([{ text: "📲 Join Premium Telegram Channel", url: updated.telegramInviteLink }]);
        }
        buttons.push([{ text: "🌐 Open LiveIPO Portal", url: PORTAL_HOME_URL }]);
        const statusMsg = daysLeft === null
          ? `Plan: ${updated.plan || "Active"}`
          : (daysLeft < 0
            ? `⚠️ પ્લાન (${updated.expiryDate}) એક્સપાયર થઈ ગયો છે.`
            : `✅ Active Plan: ${updated.plan}\n📅 Valid Till: ${updated.expiryDate} (${daysLeft} દિવસ બાકી)`);
        await telegramJsonCall(cfg.botToken, "sendMessage", {
          chat_id: chatIdStr,
          text: `👋 સ્વાગત છે LiveIPO Bot પર (${linked.email})!\n\n${statusMsg}\n\n🔔 તમારા 7-દિવસ અને 1-દિવસ પહેલાંના Personal Expiry Alerts અહીં ચાલુ થઈ ગયા છે.`,
          reply_markup: { inline_keyboard: buttons }
        });
        await appendTelegramLog(kv, {
          type: "alerts_enabled",
          status: "ok",
          summary: `Bot Started: ${linked.email}`,
          detail: `Expiry Alerts ON (chat ${chatIdStr})`
        });
        return jsonResponse({ ok: true, handled: "start_subscriber" });
      }

      await telegramJsonCall(cfg.botToken, "sendMessage", {
        chat_id: chatIdStr,
        text: `👋 Welcome to LiveIPO Option Selling Bot!\n\nTo access our Premium Telegram Channel or activate 7-day expiry alerts, log in on ${PORTAL_HOME_URL} -> My Subscription.`
      });
      return jsonResponse({ ok: true, handled: "start_command" });
    }

    // Any plain reply from a joined subscriber also unlocks Personal Bot DM alerts
    const matchedSub = await findSubRecordByTelegramUser(kv, tgUserIdStr);
    if (matchedSub && matchedSub.sub && !matchedSub.sub.telegramBotChatId) {
      await activateUserBotAlerts(kv, matchedSub.email, matchedSub.sub, chatIdStr, msg.from);
      await telegramJsonCall(cfg.botToken, "sendMessage", {
        chat_id: chatIdStr,
        text: "🔔 આભાર! તમારા 7-દિવસ અને 1-દિવસના Personal Expiry Alerts અહીં ચાલુ થઈ ગયા છે."
      });
      return jsonResponse({ ok: true, handled: "reply_activate_alerts" });
    }
  }

  return jsonResponse({ ok: true });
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
      const tgCfg = await resolveTelegramConfig(env, kv);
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
        telegramConfigured: Boolean(tgCfg.botToken && tgCfg.premiumChannelId),
        telegramWebhookEnabled: Boolean(tgCfg.webhookSet),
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
      let inviteResult = null;
      if (newStatus === "PAID" && approvedTarget && approvedTarget.userEmail) {
        const buyerEmail = String(approvedTarget.userEmail).trim().toLowerCase();
        const istToday = new Date(Date.now() + 5.5 * 3600000).toISOString().split("T")[0];
        const prevSub = (await kv.get(`sub_user:${buyerEmail}`, { type: "json" })) || {};
        const subRecord = {
          ...prevSub,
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
        const tgCfg = await resolveTelegramConfig(env, kv);
        if (tgCfg.autoInviteOnApprove && tgCfg.botToken && tgCfg.premiumChannelId) {
          const forceFresh = subRecord.telegramInviteStatus === "REMOVED" || subRecord.telegramInviteStatus === "REVOKED";
          inviteResult = await ensureUserTelegramInviteLink(kv, tgCfg, subRecord, { forceNew: forceFresh });
        }
      }

      return jsonResponse({
        status: "ok",
        invoiceId,
        updatedStatus: newStatus,
        telegramInviteLink: (inviteResult && inviteResult.inviteLink) || "",
        telegramInviteStatus: (inviteResult && inviteResult.status) || ""
      });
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
      const tgCfg = await resolveTelegramConfig(env, kv);
      if (!isExpired && sub.subscriptionVerified && tgCfg.botToken && tgCfg.premiumChannelId && tgCfg.autoInviteOnApprove) {
        const neverIssued = !sub.telegramInviteLink && (!sub.telegramInviteStatus || sub.telegramInviteStatus === "NOT_ISSUED");
        if (neverIssued) {
          await ensureUserTelegramInviteLink(kv, tgCfg, sub, { forceNew: false });
        }
      }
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
          status: isExpired ? "EXPIRED" : "ACTIVE",
          telegramInviteLink: !isExpired && sub.telegramInviteStatus === "PENDING_JOIN" ? (sub.telegramInviteLink || "") : "",
          telegramInviteStatus: sub.telegramInviteStatus || "NOT_ISSUED",
          telegramUsername: sub.telegramUsername || "",
          telegramJoinedAt: sub.telegramJoinedAt || "",
          telegramBotUsername: tgCfg.botUsername || "",
          telegramAlertsEnabled: Boolean(sub.telegramBotChatId || sub.telegramAlertsEnabled)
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
        ...existing,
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
      const tgCfg = await resolveTelegramConfig(env, kv);
      if (record.status === "ACTIVE" && record.subscriptionVerified && tgCfg.botToken && tgCfg.premiumChannelId && tgCfg.autoInviteOnApprove) {
        const shouldIssue = !record.telegramInviteLink && record.telegramInviteStatus !== "JOINED";
        if (shouldIssue || record.telegramInviteStatus === "REMOVED") {
          await ensureUserTelegramInviteLink(kv, tgCfg, record, { forceNew: record.telegramInviteStatus === "REMOVED" });
        }
      } else if (record.status === "EXPIRED" && tgCfg.autoRemoveOnExpiry && (record.telegramUserId || record.telegramInviteLink)) {
        await revokeOrRemoveUserTelegram(kv, tgCfg, email, Boolean(record.telegramUserId));
      }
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
          telegramInviteLink: (subInfo && subInfo.telegramInviteLink) || dirInfo.telegramInviteLink || "",
          telegramInviteStatus: (subInfo && subInfo.telegramInviteStatus) || dirInfo.telegramInviteStatus || "NOT_ISSUED",
          telegramUserId: (subInfo && subInfo.telegramUserId) || dirInfo.telegramUserId || "",
          telegramUsername: (subInfo && subInfo.telegramUsername) || dirInfo.telegramUsername || "",
          telegramJoinedAt: (subInfo && subInfo.telegramJoinedAt) || dirInfo.telegramJoinedAt || "",
          telegramAlertsEnabled: Boolean((subInfo && (subInfo.telegramBotChatId || subInfo.telegramAlertsEnabled)) || dirInfo.telegramAlertsEnabled),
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
      const [tradesRaw, tradesTsRaw, plansStored, upiStored, wsStored, legalStored] = await Promise.all([
        kv.get("published_trades", { type: "json" }),
        kv.get("published_trades_updated_at", { type: "json" }),
        kv.get("plans_config", { type: "json" }),
        kv.get("upi_config", { type: "json" }),
        kv.get("strategy_workspace", { type: "json" }),
        kv.get("legal_pages_config", { type: "json" })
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
        strategiesUpdatedAt: Number((wsStored && wsStored.updatedAt) || 0),
        legalPages: (legalStored && legalStored.pages && typeof legalStored.pages === "object") ? legalStored.pages : null,
        legalUpdatedAt: Number((legalStored && legalStored.updatedAt) || 0)
      }, 200, NO_STORE_HEADERS);
    }

    // 10B. Legal Pages Content Sync (Terms, Privacy Policy, Disclaimer)
    if (request.method === "GET" && path === "/legal/get") {
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const legalStored = await kv.get("legal_pages_config", { type: "json" });
      return jsonResponse({
        status: "ok",
        pages: (legalStored && legalStored.pages && typeof legalStored.pages === "object") ? legalStored.pages : null,
        updatedAt: Number((legalStored && legalStored.updatedAt) || 0)
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/legal/sync") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const rawPages = body && body.pages && typeof body.pages === "object" ? body.pages : null;
      if (!rawPages) {
        return jsonResponse({ status: "error", error: "pages object is required." }, 400);
      }
      const prev = (await kv.get("legal_pages_config", { type: "json" })) || {};
      const prevPages = (prev && prev.pages && typeof prev.pages === "object") ? prev.pages : {};
      const allowedKeys = ["terms", "privacy", "disclaimer"];
      const sanitized = { ...prevPages };
      allowedKeys.forEach(k => {
        const p = rawPages[k];
        if (!p || typeof p !== "object") return;
        sanitized[k] = {
          title: String(p.title || "").trim().slice(0, 120),
          subtitle: String(p.subtitle || "").trim().slice(0, 220),
          effectiveDate: String(p.effectiveDate || "").trim().slice(0, 80),
          contactEmail: String(p.contactEmail || "").trim().slice(0, 160),
          content: String(p.content || "").replace(/\r\n/g, "\n").slice(0, 40000)
        };
      });
      const updatedAt = Date.now();
      await kv.put("legal_pages_config", JSON.stringify({ pages: sanitized, updatedAt }));
      return jsonResponse({ status: "ok", updatedAt, pages: sanitized });
    }

    // 10C. Terms & Conditions Electronic Consent Audit Trail (Tamper-Evident Supporting Proof)
    if (request.method === "POST" && path === "/terms/consent") {
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const email = String((body && body.email) || "").trim().toLowerCase();
      const version = String((body && body.version) || "").trim().slice(0, 80);
      if (!email || !email.includes("@") || email === "guest") {
        return jsonResponse({ status: "error", error: "Verified user email is required." }, 400);
      }
      if (!version) {
        return jsonResponse({ status: "error", error: "Policy version is required." }, 400);
      }
      const name = String((body && body.name) || "").trim().slice(0, 120) || email.split("@")[0];
      const provider = String((body && body.provider) || "Email").trim().slice(0, 40);
      const consentStatement = String((body && body.consentStatement) || "").trim().slice(0, 2000);
      const pageUrl = String((body && body.pageUrl) || "").trim().slice(0, 300);

      const nowMs = Date.now();
      const acceptedAt = new Date(nowMs).toISOString();
      const istDate = new Date(nowMs + 5.5 * 3600000);
      const pad2 = n => String(n).padStart(2, "0");
      const acceptedAtIst = `${pad2(istDate.getUTCDate())}-${pad2(istDate.getUTCMonth() + 1)}-${istDate.getUTCFullYear()} ${pad2(istDate.getUTCHours())}:${pad2(istDate.getUTCMinutes())}:${pad2(istDate.getUTCSeconds())} IST`;
      const ymd = `${istDate.getUTCFullYear()}${pad2(istDate.getUTCMonth() + 1)}${pad2(istDate.getUTCDate())}`;

      const ipRaw = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
      const ip = String(ipRaw).split(",")[0].trim().slice(0, 80);
      const country = String((request.cf && request.cf.country) || "").trim().slice(0, 10);
      const userAgent = String(request.headers.get("User-Agent") || "").trim().slice(0, 300);

      const hashInput = JSON.stringify({ email, version, acceptedAt, ip, consentStatement });
      const digestBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(hashInput));
      const documentHash = Array.from(new Uint8Array(digestBuf))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
      const consentId = `CONSENT-${ymd}-${documentHash.slice(0, 10).toUpperCase()}`;

      const record = {
        consentId,
        email,
        name,
        provider,
        version,
        acceptedAt,
        acceptedAtMs: nowMs,
        acceptedAtIst,
        ip,
        country,
        userAgent,
        pageUrl,
        consentStatement,
        documentHash
      };

      const prevUserRec = (await kv.get(`terms_consent:${email}`, { type: "json" })) || {};
      const prevHistory = Array.isArray(prevUserRec.history) ? prevUserRec.history : [];
      const nextHistory = [record, ...prevHistory].slice(0, 10);
      await kv.put(`terms_consent:${email}`, JSON.stringify({ latest: record, history: nextHistory }));

      const idxRaw = (await kv.get("terms_consent_index", { type: "json" })) || {};
      const safeIdx = (idxRaw && typeof idxRaw === "object" && !Array.isArray(idxRaw)) ? idxRaw : {};
      safeIdx[email] = { ...record, count: nextHistory.length };
      await kv.put("terms_consent_index", JSON.stringify(safeIdx));

      return jsonResponse({
        status: "ok",
        consent: {
          consentId,
          email,
          version,
          acceptedAt,
          acceptedAtIst,
          documentHash
        }
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "GET" && path === "/terms/consent") {
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const email = String(url.searchParams.get("email") || "").trim().toLowerCase();
      const version = String(url.searchParams.get("version") || "").trim();
      if (!email || !email.includes("@")) {
        return jsonResponse({ status: "error", error: "Valid email query param required." }, 400);
      }
      const stored = await kv.get(`terms_consent:${email}`, { type: "json" });
      const latest = stored && stored.latest && typeof stored.latest === "object" ? stored.latest : null;
      const accepted = Boolean(latest && (!version || latest.version === version));
      return jsonResponse({
        status: "ok",
        email,
        accepted,
        record: latest ? {
          consentId: latest.consentId,
          version: latest.version,
          acceptedAt: latest.acceptedAt,
          acceptedAtIst: latest.acceptedAtIst,
          documentHash: latest.documentHash
        } : null
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "GET" && path === "/terms/consents") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status, NO_STORE_HEADERS);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const filterEmail = String(url.searchParams.get("email") || "").trim().toLowerCase();
      if (filterEmail && filterEmail.includes("@")) {
        const stored = await kv.get(`terms_consent:${filterEmail}`, { type: "json" });
        return jsonResponse({
          status: "ok",
          email: filterEmail,
          latest: (stored && stored.latest) || null,
          history: (stored && Array.isArray(stored.history)) ? stored.history : []
        }, 200, NO_STORE_HEADERS);
      }
      const idxRaw = (await kv.get("terms_consent_index", { type: "json" })) || {};
      const safeIdx = (idxRaw && typeof idxRaw === "object" && !Array.isArray(idxRaw)) ? idxRaw : {};
      const list = Object.values(safeIdx)
        .filter(item => item && item.email)
        .sort((a, b) => Number(b.acceptedAtMs || 0) - Number(a.acceptedAtMs || 0));
      return jsonResponse({ status: "ok", count: list.length, consents: list }, 200, NO_STORE_HEADERS);
    }

    // 11. Telegram Bot Automation: Config, Photo/Text Alerts, Broadcast, Invite Links & Webhook
    if (request.method === "GET" && path === "/telegram/config") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status, NO_STORE_HEADERS);
      const cfg = await resolveTelegramConfig(env, kv);
      let webhookInfo = null;
      let permissions = null;
      if (cfg.botToken && url.searchParams.get("check") === "1") {
        const wh = await telegramJsonCall(cfg.botToken, "getWebhookInfo", {});
        if (wh && wh.ok) webhookInfo = wh.result;
        if (cfg.premiumChannelId && cfg.botUsername) {
          const me = await telegramJsonCall(cfg.botToken, "getMe", {});
          if (me && me.ok && me.result && me.result.id) {
            const member = await telegramJsonCall(cfg.botToken, "getChatMember", {
              chat_id: cfg.premiumChannelId,
              user_id: me.result.id
            });
            if (member && member.ok && member.result) {
              permissions = {
                status: member.result.status,
                canPostMessages: Boolean(member.result.can_post_messages),
                canInviteUsers: Boolean(member.result.can_invite_users),
                canRestrictMembers: Boolean(member.result.can_restrict_members)
              };
            }
          }
        }
      }
      const logs = kv ? ((await kv.get("telegram_logs", { type: "json" })) || []) : [];
      return jsonResponse({
        status: "ok",
        config: {
          hasBotToken: Boolean(cfg.botToken),
          botTokenMasked: maskSecretToken(cfg.botToken),
          botTokenSource: cfg.botTokenSource,
          premiumChannelId: cfg.premiumChannelId,
          publicChannelId: cfg.publicChannelId,
          adminChatId: cfg.adminChatId,
          autoNotifyTrades: cfg.autoNotifyTrades,
          autoNotifyPublicTeaser: cfg.autoNotifyPublicTeaser,
          autoInviteOnApprove: cfg.autoInviteOnApprove,
          autoRemoveOnExpiry: cfg.autoRemoveOnExpiry,
          autoNotifyExpiryReminders: cfg.autoNotifyExpiryReminders,
          cardMode: cfg.cardMode,
          botUsername: cfg.botUsername,
          premiumTitle: cfg.premiumTitle,
          publicTitle: cfg.publicTitle,
          webhookUrl: cfg.webhookUrl,
          webhookSet: cfg.webhookSet,
          updatedAt: cfg.updatedAt
        },
        webhookInfo,
        permissions,
        logs: Array.isArray(logs) ? logs : []
      }, 200, NO_STORE_HEADERS);
    }

    if (request.method === "POST" && path === "/telegram/config") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      let body;
      try {
        body = await request.json();
      } catch (_) {
        return jsonResponse({ status: "error", error: "Invalid JSON body." }, 400);
      }
      const prev = await resolveTelegramConfig(env, kv);
      const botToken = String(body.botToken || "").trim() || prev.botToken;
      const premiumChannelId = String(body.premiumChannelId !== undefined ? body.premiumChannelId : prev.premiumChannelId).trim();
      const publicChannelId = String(body.publicChannelId !== undefined ? body.publicChannelId : prev.publicChannelId).trim();
      const adminChatId = String(body.adminChatId !== undefined ? body.adminChatId : prev.adminChatId).trim();
      if (!botToken) {
        return jsonResponse({ status: "error", error: "Telegram Bot Token is required." }, 400);
      }
      if (!premiumChannelId) {
        return jsonResponse({ status: "error", error: "Premium Channel ID is required (e.g. -100xxxxxxxxxx)." }, 400);
      }

      const me = await telegramJsonCall(botToken, "getMe", {});
      if (!me || !me.ok || !me.result) {
        return jsonResponse({ status: "error", error: `Bot Token invalid: ${(me && me.description) || "getMe failed"}` }, 400);
      }
      const chatRes = await telegramJsonCall(botToken, "getChat", { chat_id: premiumChannelId });
      if (!chatRes || !chatRes.ok || !chatRes.result) {
        return jsonResponse({
          status: "error",
          error: `Channel unreachable (${premiumChannelId}): ${(chatRes && chatRes.description) || "Add the bot as Admin in your channel first."}`
        }, 400);
      }
      const memberRes = await telegramJsonCall(botToken, "getChatMember", {
        chat_id: premiumChannelId,
        user_id: me.result.id
      });
      const memberInfo = memberRes && memberRes.ok ? memberRes.result : {};
      const isChannelAdmin = memberInfo.status === "administrator" || memberInfo.status === "creator";
      const permissions = {
        isAdmin: isChannelAdmin,
        canPostMessages: Boolean(memberInfo.can_post_messages || memberInfo.status === "creator"),
        canInviteUsers: Boolean(memberInfo.can_invite_users || memberInfo.status === "creator"),
        canRestrictMembers: Boolean(memberInfo.can_restrict_members || memberInfo.status === "creator")
      };

      let publicTitle = "";
      if (publicChannelId) {
        const pubChat = await telegramJsonCall(botToken, "getChat", { chat_id: publicChannelId });
        if (pubChat && pubChat.ok && pubChat.result) publicTitle = pubChat.result.title || "";
      }

      const webhookSecret = prev.webhookSecret || crypto.randomUUID().replace(/-/g, "");
      const webhookUrl = `${url.origin}/telegram/webhook`;
      const whRes = await telegramJsonCall(botToken, "setWebhook", {
        url: webhookUrl,
        allowed_updates: ["chat_join_request", "chat_member", "message", "callback_query"],
        secret_token: webhookSecret
      });

      const saved = {
        botToken,
        premiumChannelId,
        publicChannelId,
        adminChatId,
        webhookSecret,
        webhookUrl,
        webhookSet: Boolean(whRes && whRes.ok),
        autoNotifyTrades: body.autoNotifyTrades !== undefined ? Boolean(body.autoNotifyTrades) : prev.autoNotifyTrades,
        autoNotifyPublicTeaser: body.autoNotifyPublicTeaser !== undefined ? Boolean(body.autoNotifyPublicTeaser) : prev.autoNotifyPublicTeaser,
        autoInviteOnApprove: body.autoInviteOnApprove !== undefined ? Boolean(body.autoInviteOnApprove) : prev.autoInviteOnApprove,
        autoRemoveOnExpiry: body.autoRemoveOnExpiry !== undefined ? Boolean(body.autoRemoveOnExpiry) : prev.autoRemoveOnExpiry,
        autoNotifyExpiryReminders: body.autoNotifyExpiryReminders !== undefined ? Boolean(body.autoNotifyExpiryReminders) : prev.autoNotifyExpiryReminders,
        cardMode: body.cardMode === "compact" ? "compact" : "full",
        botUsername: me.result.username ? `@${me.result.username}` : "",
        premiumTitle: chatRes.result.title || premiumChannelId,
        publicTitle,
        updatedAt: new Date().toISOString()
      };
      await kv.put("telegram_config", JSON.stringify(saved));
      await appendTelegramLog(kv, {
        type: "config",
        status: saved.webhookSet && isChannelAdmin ? "ok" : "warn",
        summary: `Bot ${saved.botUsername} connected to ${saved.premiumTitle}`,
        detail: `Webhook: ${saved.webhookSet ? "Active" : "Pending"} | Admin: ${isChannelAdmin}`
      });

      return jsonResponse({
        status: "ok",
        botUsername: saved.botUsername,
        premiumTitle: saved.premiumTitle,
        publicTitle: saved.publicTitle,
        webhookSet: saved.webhookSet,
        webhookError: (whRes && !whRes.ok) ? whRes.description : "",
        permissions
      });
    }

    if (request.method === "POST" && (path === "/telegram/notify-trade" || path === "/telegram/broadcast")) {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const cfg = await resolveTelegramConfig(env, kv);
      if (!cfg.botToken || !cfg.premiumChannelId) {
        return jsonResponse({ status: "error", error: "Telegram Bot Token & Channel ID must be configured first." }, 400);
      }

      const contentType = request.headers.get("content-type") || "";
      let target = "premium";
      let caption = "";
      let publicCaption = "";
      let photoBlob = null;
      let publicPhotoBlob = null;
      let tradeIdTag = "";

      if (contentType.includes("multipart/form-data")) {
        const form = await request.formData();
        target = String(form.get("target") || "premium");
        caption = String(form.get("caption") || "").trim();
        publicCaption = String(form.get("publicCaption") || caption).trim();
        tradeIdTag = String(form.get("tradeId") || "").trim();
        const p1 = form.get("photo");
        const p2 = form.get("publicPhoto");
        if (p1 && typeof p1 === "object" && p1.size > 0) photoBlob = p1;
        if (p2 && typeof p2 === "object" && p2.size > 0) publicPhotoBlob = p2;
      } else {
        const body = await request.json().catch(() => ({}));
        target = String(body.target || "premium");
        caption = String(body.message || body.caption || "").trim();
        publicCaption = String(body.publicCaption || caption).trim();
        tradeIdTag = String(body.tradeId || "").trim();
      }

      if (!caption && !photoBlob) {
        return jsonResponse({ status: "error", error: "Message or photo is required." }, 400);
      }

      const sendToChat = async (chatId, blob, textStr) => {
        if (blob) {
          const fd = new FormData();
          fd.append("chat_id", chatId);
          fd.append("photo", blob, tradeIdTag ? `${tradeIdTag}.png` : "LiveIPO-Alert.png");
          if (textStr) fd.append("caption", sanitizeTelegramCaption(textStr, 1024));
          return await telegramMultipartCall(cfg.botToken, "sendPhoto", fd);
        }
        return await telegramJsonCall(cfg.botToken, "sendMessage", {
          chat_id: chatId,
          text: sanitizeTelegramCaption(textStr, 4096),
          disable_web_page_preview: false
        });
      };

      const deliveries = [];
      if (target === "premium" || target === "both") {
        const r = await sendToChat(cfg.premiumChannelId, photoBlob, caption);
        deliveries.push({ channel: "premium", ok: Boolean(r && r.ok), error: (r && !r.ok) ? r.description : "" });
      }
      if ((target === "public" || target === "both") && cfg.publicChannelId) {
        const r = await sendToChat(cfg.publicChannelId, publicPhotoBlob || photoBlob, publicCaption);
        deliveries.push({ channel: "public", ok: Boolean(r && r.ok), error: (r && !r.ok) ? r.description : "" });
      }

      const allOk = deliveries.length > 0 && deliveries.every(d => d.ok);
      await appendTelegramLog(kv, {
        type: path.includes("broadcast") ? "broadcast" : "trade_alert",
        status: allOk ? "ok" : "error",
        summary: tradeIdTag ? `${tradeIdTag} -> ${target}` : `Broadcast -> ${target}`,
        detail: allOk ? `${photoBlob ? "PNG + Caption" : "Text"} delivered` : deliveries.map(d => d.error).filter(Boolean).join("; ")
      });

      if (!allOk) {
        return jsonResponse({ status: "error", deliveries, error: deliveries.map(d => d.error).filter(Boolean).join("; ") || "Telegram send failed." }, 502);
      }
      return jsonResponse({ status: "ok", deliveries });
    }

    if (request.method === "POST" && path === "/telegram/invite/create") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const body = await request.json().catch(() => ({}));
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) return jsonResponse({ status: "error", error: "Valid email required." }, 400);
      const cfg = await resolveTelegramConfig(env, kv);
      let sub = (await kv.get(`sub_user:${email}`, { type: "json" })) || null;
      if (!sub) return jsonResponse({ status: "error", error: "No subscription record found for this user." }, 404);
      const res = await ensureUserTelegramInviteLink(kv, cfg, sub, { forceNew: Boolean(body.forceNew) });
      if (!res || !res.inviteLink) {
        return jsonResponse({ status: "error", error: (res && res.reason) || "Could not create invite link." }, 400);
      }
      return jsonResponse({ status: "ok", email, inviteLink: res.inviteLink, inviteStatus: res.status });
    }

    if (request.method === "POST" && path === "/telegram/invite/revoke") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      if (!kv) return jsonResponse({ status: "error", error: "KV is not bound." }, 501);
      const body = await request.json().catch(() => ({}));
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) return jsonResponse({ status: "error", error: "Valid email required." }, 400);
      const cfg = await resolveTelegramConfig(env, kv);
      const out = await revokeOrRemoveUserTelegram(kv, cfg, email, body.removeFromChannel !== false);
      return jsonResponse({ status: "ok", ok: Boolean(out && out.ok), telegramStatus: (out && out.status) || "REVOKED", warnings: (out && out.warnings) || [] });
    }

    if (request.method === "POST" && path === "/telegram/cleanup-expired") {
      const auth = verifyAdminAuth(request, env);
      if (!auth.ok) return jsonResponse({ status: "error", error: auth.error }, auth.status);
      const out = await cleanupExpiredTelegramSubscribers(env, kv);
      return jsonResponse({ status: "ok", ...out });
    }

    if (request.method === "POST" && path === "/telegram/webhook") {
      return await handleTelegramWebhookUpdate(request, env, kv);
    }

    // Block all other paths cleanly
    return jsonResponse({
      status: "blocked",
      error: "Read-Only Proxy: Only Upstox Analytics optionchain/marketdata and auth endpoints are allowed."
    }, 403);
    } catch (err) {
      console.error(JSON.stringify({ event: "worker_unhandled_error", method: request.method, url: request.url, message: (err && err.message) || "unexpected_error" }));
      return jsonResponse({
        status: "error",
        error: (err && err.message) || "Worker unexpected error."
      }, 500, NO_STORE_HEADERS);
    }
  },
  async scheduled(event, env, ctx) {
    const kv = getKvBinding(env);
    if (!kv) return;
    ctx.waitUntil((async () => {
      const res = await cleanupExpiredTelegramSubscribers(env, kv);
      console.log(JSON.stringify({
        event: "cron_telegram_cleanup",
        ok: Boolean(res && res.ok),
        checked: (res && res.checked) || 0,
        removed: (res && res.removed) || 0,
        reminders7d: (res && res.reminders7d) || 0,
        reminders1d: (res && res.reminders1d) || 0,
        dmSentCount: (res && res.dmSentCount) || 0
      }));
      return res;
    })());
  }
};
