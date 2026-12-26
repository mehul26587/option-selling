
// ========================================================
// BASELINE OPTION CHAIN SNAPSHOT (FALLBACK UNTIL LIVE UPSTOX SYNC)
// ========================================================
var BASE_NIFTY_CHAIN_SNAPSHOT = window.BASE_NIFTY_CHAIN_SNAPSHOT || {
  spot: 25607.20,
  change: -277.30,
  changePct: "-1.07%",
  expiry: "01-Dec-2026",
  strikes: {
    25200: { ce: { ltp: 408.00, chgPct: -44.20, oi: 85000, oiChgPct: 8.50, volume: "15.20 L" }, pe: { ltp: 24.50, chgPct: 95.00, oi: 1820000, oiChgPct: 15.20, volume: "140.00 L" } },
    25250: { ce: { ltp: 365.00, chgPct: -47.69, oi: 143000, oiChgPct: 4.28, volume: "25.10 L" }, pe: { ltp: 32.50, chgPct: 105.05, oi: 2665000, oiChgPct: 11.58, volume: "280.00 L" } },
    25300: { ce: { ltp: 324.25, chgPct: -50.12, oi: 607000, oiChgPct: -20.03, volume: "45.20 L" }, pe: { ltp: 41.80, chgPct: 120.58, oi: 6162000, oiChgPct: -0.47, volume: "620.00 L" } },
    25350: { ce: { ltp: 287.55, chgPct: -52.23, oi: 230000, oiChgPct: 2.31, volume: "30.00 L" }, pe: { ltp: 54.70, chgPct: 134.26, oi: 2028000, oiChgPct: 24.71, volume: "410.00 L" } },
    25400: { ce: { ltp: 252.00, chgPct: -54.95, oi: 1355000, oiChgPct: -28.10, volume: "95.00 L" }, pe: { ltp: 68.90, chgPct: 143.89, oi: 6185000, oiChgPct: 14.06, volume: "980.00 L" } },
    25450: { ce: { ltp: 220.15, chgPct: -57.23, oi: 340000, oiChgPct: 36.85, volume: "60.00 L" }, pe: { ltp: 87.05, chgPct: 153.42, oi: 2611000, oiChgPct: 17.25, volume: "750.00 L" } },
    25500: { ce: { ltp: 189.80, chgPct: -59.86, oi: 3409000, oiChgPct: 34.34, volume: "320.00 L" }, pe: { ltp: 107.50, chgPct: 159.35, oi: 8106000, oiChgPct: 7.01, volume: "1850.00 L" } },
    25550: { ce: { ltp: 163.30, chgPct: -62.07, oi: 1076000, oiChgPct: 237.04, volume: "210.00 L" }, pe: { ltp: 131.55, chgPct: 162.84, oi: 2072000, oiChgPct: 24.03, volume: "940.00 L" } },
    25600: { ce: { ltp: 140.00, chgPct: -64.12, oi: 5549000, oiChgPct: 364.71, volume: "1450.00 L" }, pe: { ltp: 157.70, chgPct: 163.49, oi: 5713000, oiChgPct: -6.98, volume: "2150.00 L" } },
    25650: { ce: { ltp: 119.30, chgPct: -66.02, oi: 3310000, oiChgPct: 740.56, volume: "890.00 L" }, pe: { ltp: 187.75, chgPct: 162.22, oi: 2144000, oiChgPct: 5.20, volume: "1320.00 L" } },
    25700: { ce: { ltp: 100.90, chgPct: -67.91, oi: 8501000, oiChgPct: 387.23, volume: "1980.00 L" }, pe: { ltp: 219.85, chgPct: 155.79, oi: 4798000, oiChgPct: 1.77, volume: "1820.00 L" } },
    25750: { ce: { ltp: 85.90, chgPct: -69.47, oi: 5376000, oiChgPct: 427.51, volume: "1250.00 L" }, pe: { ltp: 254.25, chgPct: 148.90, oi: 1778000, oiChgPct: -33.15, volume: "790.00 L" } },
    25800: { ce: { ltp: 71.70, chgPct: -71.25, oi: 13948000, oiChgPct: 250.47, volume: "2450.00 L" }, pe: { ltp: 290.05, chgPct: 142.52, oi: 4879000, oiChgPct: -11.96, volume: "1280.00 L" } },
    25850: { ce: { ltp: 60.50, chgPct: -72.41, oi: 8498000, oiChgPct: 377.47, volume: "1480.00 L" }, pe: { ltp: 328.25, chgPct: 135.64, oi: 1509000, oiChgPct: -24.54, volume: "560.00 L" } },
    25900: { ce: { ltp: 50.60, chgPct: -73.70, oi: 12213000, oiChgPct: 99.45, volume: "2120.00 L" }, pe: { ltp: 368.70, chgPct: 129.29, oi: 2939000, oiChgPct: -40.33, volume: "840.00 L" } },
    25950: { ce: { ltp: 42.15, chgPct: -74.72, oi: 5493000, oiChgPct: 82.37, volume: "1050.00 L" }, pe: { ltp: 410.30, chgPct: 121.31, oi: 660000, oiChgPct: -51.30, volume: "260.00 L" } },
    26000: { ce: { ltp: 35.15, chgPct: -75.56, oi: 18985000, oiChgPct: 74.50, volume: "2980.00 L" }, pe: { ltp: 453.50, chgPct: 114.07, oi: 2637000, oiChgPct: -26.84, volume: "680.00 L" } },
    26050: { ce: { ltp: 29.00, chgPct: -76.15, oi: 3837000, oiChgPct: 131.51, volume: "820.00 L" }, pe: { ltp: 496.60, chgPct: 106.06, oi: 194000, oiChgPct: -26.83, volume: "110.00 L" } },
    26100: { ce: { ltp: 23.75, chgPct: -77.02, oi: 9187000, oiChgPct: 134.25, volume: "1420.00 L" }, pe: { ltp: 541.90, chgPct: 99.34, oi: 393000, oiChgPct: -19.94, volume: "180.00 L" } },
    26150: { ce: { ltp: 19.60, chgPct: -77.41, oi: 3966000, oiChgPct: 30.45, volume: "650.00 L" }, pe: { ltp: 588.50, chgPct: 92.79, oi: 99000, oiChgPct: -15.50, volume: "60.00 L" } }
  }
};



// ========================================================
// STRICT EMAIL-BOUND USER ACCESS & SUBSCRIPTION RESOLVER
// Modes: GUEST | FREE_USER | EXPIRED_SUBSCRIBER | ACTIVE_SUBSCRIBER
// ========================================================
const LIFETIME_OWNER_EMAILS = new Set(["mehul26587@gmail.com"]);

function isLifetimeOwnerEmail(email) {
  return LIFETIME_OWNER_EMAILS.has(String(email || "").trim().toLowerCase());
}

function getTodayIstIso() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  return ist.toISOString().split("T")[0];
}

function getUserAccessContext() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : currentUser;
  if (!user || !user.email) {
    return {
      mode: "GUEST",
      isLoggedIn: false,
      isPremium: false,
      email: "",
      name: "Guest User",
      plan: "Guest",
      planId: "free",
      startDate: "--",
      expiryDate: "--",
      daysLeft: 0,
      statusLabel: "Guest Mode",
      pendingPayment: null,
      latestPaidPayment: null,
      payments: []
    };
  }

  const email = String(user.email).trim().toLowerCase();
  const userData = getUserIsolatedData(email);
  const payments = Array.isArray(userData.payments) ? userData.payments : [];
  const paidPayments = payments.filter(p => String(p.status || "").toUpperCase() === "PAID");
  const pendingPayment = payments.find(p => String(p.status || "").toUpperCase() === "PENDING_VERIFICATION") || null;
  const todayIso = getTodayIstIso();

  if (isLifetimeOwnerEmail(email)) {
    return {
      mode: "ACTIVE_SUBSCRIBER",
      isLoggedIn: true,
      isPremium: true,
      isLifetime: true,
      isOwner: true,
      email,
      name: user.name || "Mehul",
      plan: "Lifetime Owner Access",
      planId: "lifetime",
      startDate: userData.startDate || todayIso,
      expiryDate: "Lifetime",
      daysLeft: 99999,
      statusLabel: "∞ Lifetime Access",
      pendingPayment,
      latestPaidPayment: paidPayments[0] || null,
      payments
    };
  }

  const hasVerifiedSub = Boolean(
    userData.subscriptionVerified === true ||
    (paidPayments.length > 0 && userData.expiryDate)
  );
  const expiryDate = String(userData.expiryDate || "").trim();

  if (!hasVerifiedSub || !expiryDate || userData.planId === "free") {
    return {
      mode: "FREE_USER",
      isLoggedIn: true,
      isPremium: false,
      email,
      name: user.name || email.split("@")[0],
      plan: "Free Plan",
      planId: "free",
      startDate: "--",
      expiryDate: "--",
      daysLeft: 0,
      statusLabel: pendingPayment ? "Verification Pending" : "Free User",
      pendingPayment,
      latestPaidPayment: paidPayments[0] || null,
      payments,
      telegramInviteLink: "",
      telegramInviteStatus: "NOT_ISSUED"
    };
  }

  const isExpired = todayIso > expiryDate;
  if (isExpired) {
    return {
      mode: "EXPIRED_SUBSCRIBER",
      isLoggedIn: true,
      isPremium: false,
      email,
      name: user.name || email.split("@")[0],
      plan: userData.plan || "Expired Plan",
      planId: userData.planId || "basic",
      startDate: userData.startDate || "--",
      expiryDate,
      daysLeft: 0,
      statusLabel: "Expired",
      pendingPayment,
      latestPaidPayment: paidPayments[0] || null,
      payments,
      telegramInviteLink: "",
      telegramInviteStatus: userData.telegramInviteStatus === "REMOVED" ? "REMOVED" : "EXPIRED",
      telegramUsername: userData.telegramUsername || ""
    };
  }

  const msDiff = new Date(`${expiryDate}T00:00:00`) - new Date(`${todayIso}T00:00:00`);
  const daysLeft = Math.max(0, Math.round(msDiff / 86400000));
  return {
    mode: "ACTIVE_SUBSCRIBER",
    isLoggedIn: true,
    isPremium: true,
    email,
    name: user.name || email.split("@")[0],
    plan: userData.plan || "Subscribed Plan",
    planId: userData.planId || "basic",
    startDate: userData.startDate || (paidPayments[0] && paidPayments[0].date) || todayIso,
    expiryDate,
    daysLeft,
    statusLabel: daysLeft === 0 ? "Expires Today" : `${daysLeft} Days Left`,
    pendingPayment,
    latestPaidPayment: paidPayments[0] || null,
    payments,
    telegramInviteLink: userData.telegramInviteLink || "",
    telegramInviteStatus: userData.telegramInviteStatus || "NOT_ISSUED",
    telegramUsername: userData.telegramUsername || "",
    telegramJoinedAt: userData.telegramJoinedAt || "",
    telegramBotUsername: userData.telegramBotUsername || "",
    telegramAlertsEnabled: Boolean(userData.telegramAlertsEnabled)
  };
}

function getSimulatedRole() {
  const ctx = getUserAccessContext();
  if (ctx.isPremium) return "subscriber";
  return ctx.isLoggedIn ? "unsubscribed" : "guest";
}

function openPremiumPromptModal() {
  const ctx = getUserAccessContext();
  if (ctx.isPremium) return;

  const overlay = document.getElementById("premiumPromptModalOverlay");
  const titleEl = document.getElementById("premiumPromptTitle");
  const msgEl = document.getElementById("premiumPromptMessage");
  const actionsEl = document.getElementById("premiumPromptActions");

  if (!overlay || !msgEl || !actionsEl) {
    if (ctx.mode === "GUEST") openAuthModal();
    else switchTab("pricing");
    return;
  }

  if (ctx.mode === "GUEST") {
    if (titleEl) titleEl.textContent = "Login & Subscription Required";
    msgEl.textContent = "To access premium features and exclusive content, please login and purchase a subscription.";
    actionsEl.innerHTML = `
      <button type="button" class="btn-select-plan" style="max-width: 190px; padding: 10px 16px;" onclick="closePremiumPromptModal(); openAuthModal();">🔐 Login / Sign Up</button>
      <button type="button" class="btn-export" style="padding: 10px 16px; font-weight: 600;" onclick="closePremiumPromptModal(); switchTab('pricing');">💳 View Plans</button>
    `;
  } else if (ctx.mode === "EXPIRED_SUBSCRIBER") {
    if (titleEl) titleEl.textContent = "Subscription Expired";
    msgEl.textContent = `Your ${ctx.plan} membership (${ctx.email}) expired on ${formatIsoDateToDmy(ctx.expiryDate)}. Free content remains active — renew to unlock premium features.`;
    actionsEl.innerHTML = `
      <button type="button" class="btn-select-plan" style="max-width: 220px; padding: 10px 18px;" onclick="closePremiumPromptModal(); switchTab('pricing');">🔄 Renew Subscription</button>
    `;
  } else {
    if (titleEl) titleEl.textContent = "Subscription Required";
    msgEl.textContent = ctx.pendingPayment
      ? `Your payment (${ctx.pendingPayment.invoiceId}) for ${ctx.email} is currently Pending Verification. Premium features will unlock automatically once verified.`
      : `You are signed in as ${ctx.email} (Free Account). Purchase a subscription plan to unlock Active Draft Positions & downloads.`;
    actionsEl.innerHTML = `
      <button type="button" class="btn-select-plan" style="max-width: 220px; padding: 10px 18px;" onclick="closePremiumPromptModal(); switchTab('pricing');">💳 Buy Subscription</button>
      <button type="button" class="btn-export" style="padding: 10px 16px; font-weight: 600;" onclick="closePremiumPromptModal(); switchTab('subscription');">👑 My Subscription</button>
    `;
  }

  overlay.classList.add("active");
}

function closePremiumPromptModal() {
  const overlay = document.getElementById("premiumPromptModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function handleLockedFeatureClick() {
  openPremiumPromptModal();
}

function handleProtectedCsvDownload() {
  const ctx = getUserAccessContext();
  if (!ctx.isPremium) {
    openPremiumPromptModal();
    return;
  }
  exportMultiStrikeTradesCSV();
}

/**
 * LiveIPO Option Selling Portal - Frontend Script (script.js)
 * Standalone client-side application with Sensibull-style Multi-Leg Option Strategies,
 * Day-by-Day analysis, interactive Payoff Graph, and Google Identity Services.
 */

// ==========================================
// 1. MULTI-PROVIDER AUTHENTICATION CONFIGURATION (GOOGLE, APPLE / iCLOUD, EMAIL)
// ==========================================
const GOOGLE_CLIENT_ID = "207372613533-2lvj2glt01tn79f5tnd38kcc6d74h2ch.apps.googleusercontent.com";
const APPLE_CLIENT_ID = ""; // Optional: Add Apple Developer Services ID (e.g. "in.liveipo.web") for 1-click Apple OAuth popup
const AUTH_WORKER_URL = "https://optionselling.mehul26587.workers.dev";
let currentAuthMode = "login";
let _workerAuthEnabled = true;
let _workerPaymentSyncEnabled = true;
let _workerSubscriptionSyncEnabled = true;
let _workerTradesSyncEnabled = true;
let _workerPlansSyncEnabled = true;
let _workerUserTradesSyncEnabled = true;
let _cloudTradesWriteLockUntil = 0;
let _cloudPlansWriteLockUntil = 0;
let _cloudStrategyWriteLockUntil = 0;
let _cloudUserTradesInFlight = 0;
let _cloudBundlePullInFlight = null;
let _lastCloudSyncLabel = "";
let _pnlScopePreference = "my"; // "my" (only trades marked Taken) or "overall" (all Admin common trades)
let _tradeHistoryScopePreference = "overall"; // "overall" (shows all + Taken button) or "my" (only Taken)
let uploadedPaymentScreenshotDataUrl = "";
window._pendingPlanAfterAuth = "";

// Default Plans (with full editable descriptions, features, badge & CTA)
const SHARED_DEFAULT_PLAN_FEATURES = [
  "Live 3-Strike Basket Signals",
  "Sensibull-Style Payoff Graph & Greeks",
  "Private Telegram Channel (Auto PNG Alerts & 1-Time Link)",
  "Day-by-Day Activity Log & CSV Reports",
  "Fixed Target, Stop-Loss & Hedging Study"
];

const PLANS = {
  basic: {
    id: "basic",
    name: "Basic",
    description: "Perfect for small accounts learning safe option selling.",
    price: 2999,
    durationDays: 30,
    trades: "All Live & Closed Trades",
    features: [...SHARED_DEFAULT_PLAN_FEATURES],
    badge: "",
    buttonText: "Choose Basic"
  },
  silver: {
    id: "silver",
    name: "Silver",
    description: "Ideal for consistent monthly returns on NIFTY & BANKNIFTY.",
    price: 7999,
    durationDays: 90,
    trades: "All Live & Closed Trades",
    features: [...SHARED_DEFAULT_PLAN_FEATURES],
    badge: "MOST POPULAR",
    buttonText: "Choose Silver"
  },
  gold: {
    id: "gold",
    name: "Gold",
    description: "For serious derivative traders seeking professional hedging.",
    price: 14999,
    durationDays: 180,
    trades: "All Live & Closed Trades",
    features: [...SHARED_DEFAULT_PLAN_FEATURES],
    badge: "",
    buttonText: "Choose Gold"
  },
  premium: {
    id: "premium",
    name: "Premium",
    description: "Full year institutional level option selling signals.",
    price: 24999,
    durationDays: 365,
    trades: "All Live & Closed Trades",
    features: [...SHARED_DEFAULT_PLAN_FEATURES],
    badge: "",
    buttonText: "Choose Premium"
  }
};

function escapePlanHtml(val) {
  return String(val === undefined || val === null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getUpiConfig() {
  try {
    const raw = localStorage.getItem("liveipo_upi_config");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.upiId) {
        return {
          upiId: parsed.upiId.trim(),
          payeeName: (parsed.payeeName || "LiveIPO Option Selling").trim()
        };
      }
    }
  } catch (e) {}
  return { upiId: "liveipo@icici", payeeName: "LiveIPO Option Selling" };
}

function getDynamicPlans() {
  const merged = {};
  Object.keys(PLANS).forEach(k => {
    merged[k] = {
      ...PLANS[k],
      features: Array.isArray(PLANS[k].features) ? [...PLANS[k].features] : []
    };
  });
  try {
    const raw = localStorage.getItem("liveipo_plans_config");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        Object.keys(merged).forEach(k => {
          const entry = parsed[k];
          if (!entry || typeof entry !== "object") return;
          const base = merged[k];
          if (typeof entry.name === "string" && entry.name.trim()) base.name = entry.name.trim();
          if (Number(entry.price) > 0) base.price = Number(entry.price);
          if (Number(entry.durationDays) > 0) base.durationDays = Number(entry.durationDays);
          if (typeof entry.description === "string") base.description = entry.description.trim();
          if (Array.isArray(entry.features)) {
            base.features = entry.features.map(f => String(f || "").trim()).filter(Boolean);
          } else if (typeof entry.features === "string") {
            base.features = entry.features.split(/\r?\n/).map(f => f.trim()).filter(Boolean);
          }
          if (typeof entry.badge === "string") base.badge = entry.badge.trim();
          if (typeof entry.buttonText === "string" && entry.buttonText.trim()) base.buttonText = entry.buttonText.trim();
        });
      }
    }
  } catch (e) {}
  return merged;
}

function buildUpiPayUri(upiCfg, plan) {
  const pa = encodeURIComponent(upiCfg.upiId || "liveipo@icici");
  const pn = encodeURIComponent(upiCfg.payeeName || "LiveIPO Option Selling");
  const am = Number(plan.price || 0);
  const tn = encodeURIComponent(`${plan.name} Subscription`);
  return `upi://pay?pa=${pa}&pn=${pn}&am=${am}&cu=INR&tn=${tn}`;
}

function calculatePlanDiscountVsBasic(plan, basicPlan) {
  const planPrice = Math.round(Number(plan && plan.price) || 0);
  const planDays = Math.round(Number(plan && plan.durationDays) || 0);
  const basicPrice = Number(basicPlan && basicPlan.price) || 0;
  const basicDays = Number(basicPlan && basicPlan.durationDays) || 0;
  const isBase = !plan || !basicPlan || plan.id === "basic" || basicPrice <= 0 || basicDays <= 0 || planDays <= 0;
  if (isBase) {
    return {
      isBase: true,
      hasDiscount: false,
      regularPrice: planPrice,
      savings: 0,
      discountPct: 0
    };
  }
  const regularPrice = Math.round(basicPrice * (planDays / basicDays));
  const savings = Math.max(0, regularPrice - planPrice);
  const discountPct = regularPrice > 0 && savings > 0 ? Math.round((savings / regularPrice) * 100) : 0;
  return {
    isBase: false,
    hasDiscount: savings > 0 && discountPct > 0,
    regularPrice,
    savings,
    discountPct
  };
}

function syncFrontendPlanCards() {
  if (typeof document === "undefined") return;
  const plans = getDynamicPlans();
  const basicPlan = plans.basic || Object.values(plans)[0];
  Object.keys(plans).forEach(key => {
    const card = document.querySelector(`[data-plan-key="${key}"]`);
    if (!card) return;
    const plan = plans[key];
    const nameEl = card.querySelector(".plan-name");
    const descEl = card.querySelector(".plan-desc");
    const priceBoxEl = card.querySelector(".plan-price-box");
    const amountEl = card.querySelector(".plan-amount");
    const durEl = card.querySelector(".plan-duration");
    const featuresEl = card.querySelector(".plan-features");
    const btnEl = card.querySelector(".btn-select-plan");
    let badgeEl = card.querySelector(".popular-badge");
    let discountEl = card.querySelector(".plan-discount-row");

    if (nameEl) nameEl.textContent = plan.name;
    if (descEl) {
      descEl.textContent = plan.description || "";
      if (descEl.style) descEl.style.display = plan.description ? "" : "none";
    }
    if (amountEl) amountEl.textContent = `₹${Number(plan.price || 0).toLocaleString("en-IN")}`;
    if (durEl) durEl.textContent = `/ ${plan.durationDays} Days`;

    const disc = calculatePlanDiscountVsBasic(plan, basicPlan);
    if (!discountEl && priceBoxEl && typeof document.createElement === "function" && typeof priceBoxEl.after === "function") {
      discountEl = document.createElement("div");
      discountEl.className = "plan-discount-row";
      priceBoxEl.after(discountEl);
    }
    if (discountEl) {
      if (disc.hasDiscount) {
        if (discountEl.classList && typeof discountEl.classList.remove === "function") discountEl.classList.remove("is-base");
        discountEl.innerHTML = `<span class="plan-mrp">₹${disc.regularPrice.toLocaleString("en-IN")}</span><span class="plan-save-pill">${disc.discountPct}% OFF</span><span class="plan-save-amt">Save ₹${disc.savings.toLocaleString("en-IN")}</span>`;
      } else {
        if (discountEl.classList && typeof discountEl.classList.add === "function") discountEl.classList.add("is-base");
        discountEl.innerHTML = `<span class="plan-base-note">${disc.isBase ? `Base Rate (${Number(plan.durationDays || 30)} Days)` : "Standard Plan Rate"}</span>`;
      }
    }

    if (plan.badge && plan.badge.trim()) {
      if (card.classList && typeof card.classList.add === "function") card.classList.add("popular");
      if (!badgeEl && typeof document.createElement === "function" && typeof card.prepend === "function") {
        badgeEl = document.createElement("div");
        badgeEl.className = "popular-badge";
        card.prepend(badgeEl);
      }
      if (badgeEl) badgeEl.textContent = plan.badge.trim();
    } else {
      if (card.classList && typeof card.classList.remove === "function") card.classList.remove("popular");
      if (badgeEl && typeof badgeEl.remove === "function") badgeEl.remove();
    }

    if (featuresEl) {
      const items = Array.isArray(plan.features) ? plan.features : [];
      featuresEl.innerHTML = items
        .map(f => `<li><span class="check-icon">✓</span> ${escapePlanHtml(f)}</li>`)
        .join("");
    }
    if (btnEl) {
      btnEl.textContent = plan.buttonText || `Choose ${plan.name}`;
    }
  });
}

if (typeof window !== "undefined") {
  window.getDynamicPlans = getDynamicPlans;
  window.calculatePlanDiscountVsBasic = calculatePlanDiscountVsBasic;
  window.syncFrontendPlanCards = syncFrontendPlanCards;
}

// ==========================================
// 2. MULTI-LEG OPTION STRATEGIES DATA (SENSIBULL STYLE)
// 3 Strikes combined into 1 Single Trade with Day-by-Day Analysis
// ==========================================
const DEFAULT_MULTILEG_STRATEGIES = [
  {
    id: "STRAT-23NOV-NIFTY",
    title: "NIFTY Multi-Strike Ratio Put Spread (3-Leg Basket)",
    index: "NIFTY",
    underlyingPrice: 25436.55,
    underlyingChange: "+0.83%",
    expiry: "23 Nov",
    strategyType: "Custom Ratio Put Spread",
    status: "OPEN",
    entryDate: "2026-11-19",
    expiryDate: "2026-11-23",
    totalBooked: 0,
    totalUnbooked: 9276,
    totalPnl: 9276,
    metrics: {
      profitLeft: 26091,
      profitLeftPct: "+2.4%",
      lossLeft: "Unlimited",
      maxProfit: 35484,
      maxProfitPct: "+3.3%",
      maxLoss: "Unlimited",
      breakeven: 24959,
      breakevenPct: "-1.9%",
      pop: "91%",
      rewardRisk: "1/x NA",
      timeValue: -9854,
      intrinsicValue: 16263,
      standaloneFunds: "10.88L",
      standaloneMargin: "10.68L",
      marginAvailable: "12,34,329"
    },
    legs: [
      {
        id: "leg-1",
        action: "BUY",
        actionBadge: "B",
        instrument: "23rd Nov 25600 PE",
        lots: 1,
        avgPrice: 236.85,
        ltp: 203.20,
        booked: 0,
        unbooked: -2187,
        pnl: -2187
      },
      {
        id: "leg-2",
        action: "SELL",
        actionBadge: "S",
        instrument: "23rd Nov 25350 PE",
        lots: 1,
        avgPrice: 120.75,
        ltp: 81.00,
        booked: 0,
        unbooked: 2584,
        pnl: 2584
      },
      {
        id: "leg-3",
        action: "SELL",
        actionBadge: "S",
        instrument: "23rd Nov 25000 PE",
        lots: 3,
        avgPrice: 46.35,
        ltp: 20.15,
        booked: 0,
        unbooked: 5109,
        pnl: 5109
      }
    ],
    dayByDayHistory: [
      {
        date: "19 Nov (Day 1)",
        niftySpot: 25400.00,
        leg1Ltp: 46.35,
        leg2Ltp: 120.75,
        leg3Ltp: 236.85,
        bookedPnl: 0,
        unbookedPnl: 2850,
        dayPnl: "+2,850",
        thetaCaptured: "12%",
        remark: "Strategy deployed at market open"
      },
      {
        date: "20 Nov (Day 2)",
        niftySpot: 25420.50,
        leg1Ltp: 34.50,
        leg2Ltp: 98.20,
        leg3Ltp: 218.40,
        bookedPnl: 0,
        unbookedPnl: 5600,
        dayPnl: "+2,750",
        thetaCaptured: "38%",
        remark: "Clean overnight theta decay"
      },
      {
        date: "21 Nov (Live Today)",
        niftySpot: 25436.55,
        leg1Ltp: 24.30,
        leg2Ltp: 81.00,
        leg3Ltp: 203.20,
        bookedPnl: 0,
        unbookedPnl: 9276,
        dayPnl: "+3,676",
        thetaCaptured: "62%",
        remark: "Current Live Market Analysis"
      },
      {
        date: "22 Nov (Projected)",
        niftySpot: 25450.00,
        leg1Ltp: 12.00,
        leg2Ltp: 45.00,
        leg3Ltp: 160.00,
        bookedPnl: 0,
        unbookedPnl: 18500,
        dayPnl: "+9,224",
        thetaCaptured: "80%",
        remark: "Pre-Expiry Weekend Decay"
      },
      {
        date: "23 Nov (Expiry Target)",
        niftySpot: 25450.00,
        leg1Ltp: 0.05,
        leg2Ltp: 0.05,
        leg3Ltp: 0.05,
        bookedPnl: 35484,
        unbookedPnl: 0,
        dayPnl: "+16,984",
        thetaCaptured: "100%",
        remark: "Max Potential Profit Achieved"
      }
    ],
    greeks: {
      delta: "+14.2 (Mild Bullish)",
      theta: "+₹3,676 / day (High Decay)",
      gamma: "-0.0018",
      vega: "-₹1,240 / 1% IV Drop"
    }
  }
];

// Seed Historical Individual Trades
const SEED_TRADES = [
  {
    id: "TRD-101",
    index: "NIFTY",
    strategy: "3-Leg Ratio Put Spread",
    strike: "25050 PE (S) / 25350 PE (S) / 25600 PE (B)",
    action: "SELL",
    entryPrice: 403.95,
    currentPrice: 308.50,
    targetPrice: 200.00,
    stopLoss: 550.00,
    lots: 10,
    pnl: 9276,
    status: "OPEN",
    date: "2026-11-21"
  },
  {
    id: "TRD-102",
    index: "BANKNIFTY",
    strategy: "Bull Put Spread",
    strike: "51800 PE Sell / 51500 PE Buy",
    action: "SELL",
    entryPrice: 165.00,
    currentPrice: 15.00,
    targetPrice: 15.00,
    stopLoss: 220.00,
    lots: 3,
    pnl: 13500,
    status: "TARGET HIT",
    date: "2026-11-19"
  },
  {
    id: "TRD-103",
    index: "FINNIFTY",
    strategy: "Bear Call Spread",
    strike: "23500 CE Sell / 23700 CE Buy",
    action: "SELL",
    entryPrice: 62.00,
    currentPrice: 8.50,
    targetPrice: 5.00,
    stopLoss: 95.00,
    lots: 5,
    pnl: 10700,
    status: "TARGET HIT",
    date: "2026-11-18"
  },
  {
    id: "TRD-104",
    index: "NIFTY",
    strategy: "Short Straddle",
    strike: "24500 CE & PE",
    action: "SELL",
    entryPrice: 210.00,
    currentPrice: 145.00,
    targetPrice: 90.00,
    stopLoss: 275.00,
    lots: 2,
    pnl: 6500,
    status: "OPEN",
    date: "2026-11-20"
  },
  {
    id: "TRD-105",
    index: "BANKNIFTY",
    strategy: "Short Strangle",
    strike: "52500 CE / 51200 PE",
    action: "SELL",
    entryPrice: 140.00,
    currentPrice: 28.00,
    targetPrice: 20.00,
    stopLoss: 190.00,
    lots: 4,
    pnl: 16800,
    status: "TARGET HIT",
    date: "2026-11-17"
  }
];

// Helper: Parse Google JWT token
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Error parsing JWT:", e);
    return null;
  }
}

// Global App State
let currentUser = null;
let currentTab = "dashboard";
let selectedPlanForPayment = null;
let activeSensibullTab = "payoff";
let currentSimulatedTargetNifty = 25607.20;
let currentSimulatedDaysToExpiry = 2;

// ==========================================
// 3. USER AUTHENTICATION & DATA ISOLATION
// ==========================================
function getCurrentUser() {
  const stored = localStorage.getItem("live_ipo_current_user");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return null;
    }
  }
  return null;
}

function getUserIsolatedData(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const key = `liveipo_user_${cleanEmail}`;
  let data = null;
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      data = JSON.parse(stored);
    } catch (e) {}
  }

  if (!data || typeof data !== "object") {
    data = {
      email: cleanEmail,
      plan: "Free Plan",
      planId: "free",
      startDate: "",
      expiryDate: "",
      status: "FREE",
      subscriptionVerified: false,
      verifiedInvoiceId: "",
      payments: [],
      executedTrades: {},
      customNotes: []
    };
  }

  if (!Array.isArray(data.payments)) data.payments = [];
  if (!data.executedTrades || typeof data.executedTrades !== "object" || Array.isArray(data.executedTrades)) {
    data.executedTrades = {};
  }

  // Reconcile verified payments from liveipo_payments_db for this exact Email ID
  try {
    const rawPay = localStorage.getItem("liveipo_payments_db");
    if (rawPay) {
      const allPayments = JSON.parse(rawPay);
      if (Array.isArray(allPayments)) {
        const myGlobalPayments = allPayments.filter(p => p && String(p.userEmail || "").trim().toLowerCase() === cleanEmail);
        myGlobalPayments.forEach(gp => {
          const idx = data.payments.findIndex(lp => lp.invoiceId === gp.invoiceId);
          if (idx >= 0) data.payments[idx] = { ...data.payments[idx], ...gp };
          else data.payments.unshift(gp);
        });
        const latestPaid = myGlobalPayments.find(p => String(p.status || "").toUpperCase() === "PAID");
        if (latestPaid && latestPaid.newExpiryDate) {
          if (!data.subscriptionVerified || !data.expiryDate || latestPaid.newExpiryDate >= data.expiryDate) {
            data.subscriptionVerified = true;
            data.verifiedInvoiceId = latestPaid.invoiceId;
            data.plan = latestPaid.planName || data.plan;
            data.planId = latestPaid.planId || (data.planId !== "free" ? data.planId : "basic");
            data.startDate = data.startDate || latestPaid.date || getTodayIstIso();
            data.expiryDate = latestPaid.newExpiryDate;
            data.status = getTodayIstIso() > data.expiryDate ? "EXPIRED" : "ACTIVE";
          }
        }
      }
    }
  } catch (e) {}

  // Reconcile Admin-managed subscription record for this exact Email ID from liveipo_users_db
  try {
    const rawUsers = localStorage.getItem("liveipo_users_db");
    if (rawUsers) {
      const allUsers = JSON.parse(rawUsers);
      const uRec = Array.isArray(allUsers)
        ? allUsers.find(u => u && String(u.email || "").trim().toLowerCase() === cleanEmail)
        : null;
      if (uRec && uRec.subscriptionVerified && uRec.expiryDate) {
        if (!data.expiryDate || uRec.expiryDate >= data.expiryDate) {
          data.subscriptionVerified = true;
          data.plan = uRec.plan || data.plan;
          data.planId = uRec.planId || (uRec.plan !== "Free Plan" ? "basic" : "free");
          data.startDate = uRec.startDate || data.startDate || getTodayIstIso();
          data.expiryDate = uRec.expiryDate;
          data.status = getTodayIstIso() > uRec.expiryDate ? "EXPIRED" : "ACTIVE";
        }
      }
    }
  } catch (e) {}

  // Strip unverified legacy "Free Trial" auto-unlocks so Free Accounts remain strictly FREE
  const hasAnyPaid = data.payments.some(p => String(p.status || "").toUpperCase() === "PAID");
  if (isLifetimeOwnerEmail(cleanEmail)) {
    data.plan = "Lifetime Owner Access";
    data.planId = "lifetime";
    data.startDate = data.startDate || getTodayIstIso();
    data.expiryDate = "Lifetime";
    data.status = "LIFETIME";
    data.subscriptionVerified = true;
  } else if ((data.plan === "Free Trial" || data.planId === "free") && !data.subscriptionVerified && !hasAnyPaid) {
    data.plan = "Free Plan";
    data.planId = "free";
    data.startDate = "";
    data.expiryDate = "";
    data.status = "FREE";
    data.subscriptionVerified = false;
  }

  localStorage.setItem(key, JSON.stringify(data));
  return data;
}

function saveUserIsolatedData(email, data) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  localStorage.setItem(`liveipo_user_${cleanEmail}`, JSON.stringify(data));
  syncUserToGlobalDB(cleanEmail, data);
}

function syncUserToGlobalDB(email, data) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  let db = [];
  try {
    const raw = localStorage.getItem("liveipo_users_db");
    if (raw) db = JSON.parse(raw);
  } catch (e) {}

  const idx = db.findIndex(u => String(u.email || "").trim().toLowerCase() === cleanEmail);
  const userInfo = {
    email: cleanEmail,
    name: currentUser ? currentUser.name : cleanEmail.split("@")[0],
    picture: currentUser ? currentUser.picture : "",
    provider: (currentUser && currentUser.provider) || detectAuthProvider(cleanEmail),
    plan: data.plan || "Free Plan",
    planId: data.planId || "free",
    startDate: data.startDate || "",
    expiryDate: data.expiryDate || "",
    subscriptionVerified: Boolean(data.subscriptionVerified),
    status: data.status || "FREE",
    lastActive: new Date().toISOString()
  };

  if (idx >= 0) {
    db[idx] = { ...db[idx], ...userInfo };
  } else {
    db.push(userInfo);
  }
  localStorage.setItem("liveipo_users_db", JSON.stringify(db));
}

function detectAuthProvider(email) {
  const e = String(email || "").toLowerCase();
  if (e.endsWith("@icloud.com") || e.endsWith("@me.com") || e.endsWith("@mac.com") || e.endsWith("@privaterelay.appleid.com")) {
    return "Apple / iCloud";
  }
  if (e.endsWith("@gmail.com") || e.endsWith("@googlemail.com")) {
    return "Google / Gmail";
  }
  return "Email";
}

function getLocalAuthAccounts() {
  try {
    const raw = localStorage.getItem("liveipo_auth_accounts_db");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {};
}

function saveLocalAuthAccounts(accountsObj) {
  localStorage.setItem("liveipo_auth_accounts_db", JSON.stringify(accountsObj));
}

async function hashAuthPassword(email, password) {
  const raw = `liveipo::v1::${String(email || "").trim().toLowerCase()}::${String(password || "")}`;
  if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
    try {
      const data = new TextEncoder().encode(raw);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {}
  }
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv_${(h >>> 0).toString(16)}`;
}

async function checkWorkerAuthSupport() {
  try {
    const res = await fetch(`${AUTH_WORKER_URL}/live/status`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.authEnabled === true) {
      _workerAuthEnabled = true;
    }
    if (data && data.paymentSyncEnabled === true) {
      _workerPaymentSyncEnabled = true;
      syncUserPaymentsFromCloud();
    }
    if (data && (data.subscriptionSyncEnabled === true || data.paymentSyncEnabled === true)) {
      _workerSubscriptionSyncEnabled = true;
      syncUserSubscriptionFromCloud();
    }
    if (data && data.tradesSyncEnabled === true) {
      _workerTradesSyncEnabled = true;
    }
    if (data && data.plansSyncEnabled === true) {
      _workerPlansSyncEnabled = true;
    }
    if (data && data.userTradesSyncEnabled === true) {
      _workerUserTradesSyncEnabled = true;
      syncUserExecutedTradesFromCloud();
    }
  } catch (e) {}
}

function getEffectivePnlScope() {
  const ctx = getUserAccessContext();
  if (!ctx.isLoggedIn) return "overall";
  return _pnlScopePreference === "overall" ? "overall" : "my";
}

function getEffectiveTradeHistoryScope() {
  const ctx = getUserAccessContext();
  if (!ctx.isLoggedIn) return "overall";
  return _tradeHistoryScopePreference === "my" ? "my" : "overall";
}

function styleScopePillButtons(myBtnId, overallBtnId, activeScope) {
  if (typeof document === "undefined") return;
  const myBtn = document.getElementById(myBtnId);
  const ovBtn = document.getElementById(overallBtnId);
  const applyStyle = (btn, isActive) => {
    if (!btn || !btn.style) return;
    btn.style.background = isActive ? "#2563eb" : "transparent";
    btn.style.color = isActive ? "#ffffff" : "#475569";
    btn.style.boxShadow = isActive ? "0 2px 6px rgba(37, 99, 235, 0.28)" : "none";
  };
  applyStyle(myBtn, activeScope === "my");
  applyStyle(ovBtn, activeScope === "overall");
}

function getCommonTradeId(trade) {
  if (!trade || typeof trade !== "object") return "";
  const rawId = String(trade.tradeId || "").trim().toUpperCase();
  if (rawId) return rawId;
  if (trade.tradeNo !== undefined && trade.tradeNo !== null && String(trade.tradeNo).trim() !== "") {
    const n = parseInt(trade.tradeNo, 10);
    if (Number.isFinite(n) && n > 0) return `TRD-${100 + n}`;
    return `TRD-${String(trade.tradeNo).trim().toUpperCase()}`;
  }
  return "TRD-101";
}

function deriveNumericNoFromTradeId(tradeId, fallbackNo) {
  const m = String(tradeId || "").trim().toUpperCase().match(/^TRD-(\d+)$/);
  if (m) {
    const num = parseInt(m[1], 10);
    return num > 100 ? (num - 100) : num;
  }
  const fb = parseInt(fallbackNo, 10);
  return Number.isFinite(fb) && fb > 0 ? fb : 1;
}

function getNextCommonTradeId(tradesList) {
  const list = Array.isArray(tradesList) ? tradesList : [];
  let maxNum = 100;
  list.forEach(t => {
    if (!t) return;
    const cid = getCommonTradeId(t);
    const m = cid.match(/(\d+)$/);
    if (m) {
      const val = parseInt(m[1], 10);
      if (val > maxNum) maxNum = val;
    }
    const tNo = parseInt(t.tradeNo, 10);
    if (Number.isFinite(tNo) && (100 + tNo) > maxNum) {
      maxNum = 100 + tNo;
    }
  });
  return `TRD-${maxNum + 1}`;
}

function findMultiStrikeTradeById(queryOrKey, tradesOpt) {
  const raw = String(queryOrKey === undefined || queryOrKey === null ? "" : queryOrKey).trim();
  if (!raw) return null;
  const list = Array.isArray(tradesOpt) ? tradesOpt : getMultiStrikeTrades();
  const upper = raw.toUpperCase();
  const strippedHash = raw.replace(/^#/, "").trim();
  let found = list.find(t => t && getCommonTradeId(t) === upper);
  if (!found) {
    found = list.find(t => t && t.tradeNo !== undefined && String(t.tradeNo) === strippedHash);
  }
  if (!found) {
    found = list.find(t => t && Array.isArray(t.legs) && t.legs.some(l => String(l.tradeId || "").trim().toUpperCase() === upper));
  }
  return found || null;
}

function isTradeExecutedInMap(map, tradeOrKey) {
  if (!map || typeof map !== "object") return false;
  if (tradeOrKey && typeof tradeOrKey === "object") {
    const cid = getCommonTradeId(tradeOrKey);
    const legNo = tradeOrKey.tradeNo !== undefined && tradeOrKey.tradeNo !== null ? String(tradeOrKey.tradeNo) : "";
    return Boolean((cid && map[cid] === true) || (legNo && map[legNo] === true));
  }
  const raw = String(tradeOrKey === undefined || tradeOrKey === null ? "" : tradeOrKey).trim();
  if (!raw) return false;
  const upper = raw.toUpperCase();
  if (map[raw] === true || map[upper] === true) return true;
  const matched = findMultiStrikeTradeById(raw);
  if (matched) {
    const cid = getCommonTradeId(matched);
    const legNo = matched.tradeNo !== undefined && matched.tradeNo !== null ? String(matched.tradeNo) : "";
    return Boolean((cid && map[cid] === true) || (legNo && map[legNo] === true));
  }
  return false;
}

function getUserExecutedTradesMap(emailOpt) {
  const user = emailOpt ? { email: emailOpt } : (typeof getCurrentUser === "function" ? getCurrentUser() : currentUser);
  if (!user || !user.email) return {};
  const data = getUserIsolatedData(user.email);
  return (data && data.executedTrades && typeof data.executedTrades === "object") ? data.executedTrades : {};
}

function isTradeExecutedByUser(tradeOrKey, emailOpt) {
  const map = getUserExecutedTradesMap(emailOpt);
  return isTradeExecutedInMap(map, tradeOrKey);
}

function setGlobalPnlScope(mode) {
  const ctx = getUserAccessContext();
  if (mode === "my" && !ctx.isLoggedIn) {
    showToast("🔐 Login કરીને તમારા Personal Executed P&L (લીધેલા ટ્રેડ્સ) જુઓ.");
    openAuthModal();
    return;
  }
  _pnlScopePreference = mode === "overall" ? "overall" : "my";
  loadDashboardData();
}

function setTradeHistoryScope(mode) {
  const ctx = getUserAccessContext();
  if (mode === "my" && !ctx.isLoggedIn) {
    showToast("🔐 Login કરીને તમારા Personal Taken Trades જુઓ.");
    openAuthModal();
    return;
  }
  _tradeHistoryScopePreference = mode === "my" ? "my" : "overall";
  renderFrontendTradeHistoryPage();
}

async function syncUserTradeExecutionToCloud(email, tradeKey, taken, fullMap, metaOpt) {
  if (!_workerUserTradesSyncEnabled || !email) return;
  _cloudUserTradesInFlight += 1;
  try {
    const cleanEmail = String(email).trim().toLowerCase();
    const aliasKey = metaOpt && metaOpt.aliasKey ? String(metaOpt.aliasKey) : "";
    const res = await fetch(`${AUTH_WORKER_URL}/user/trades/update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: cleanEmail,
        tradeId: String(tradeKey),
        tradeNo: aliasKey || String(tradeKey),
        aliasKey: aliasKey,
        taken: Boolean(taken),
        userName: (metaOpt && metaOpt.name) || "",
        provider: (metaOpt && metaOpt.provider) || "",
        executedTrades: fullMap
      })
    });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json.updatedAt === "number") {
        localStorage.setItem(`liveipo_user_${cleanEmail}_trades_updated_at`, String(json.updatedAt));
      }
    }
  } catch (e) {} finally {
    _cloudUserTradesInFlight = Math.max(0, _cloudUserTradesInFlight - 1);
  }
}

async function syncUserExecutedTradesFromCloud() {
  const user = getCurrentUser();
  if (!user || !user.email || !_workerUserTradesSyncEnabled || _cloudUserTradesInFlight > 0) return;
  try {
    const cleanEmail = String(user.email).trim().toLowerCase();
    const res = await fetch(`${AUTH_WORKER_URL}/user/trades?email=${encodeURIComponent(cleanEmail)}&_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok" || !json.executedTrades || typeof json.executedTrades !== "object") return;
    if (_cloudUserTradesInFlight > 0) return;

    const cloudTs = Number(json.updatedAt || 0);
    const localTsKey = `liveipo_user_${cleanEmail}_trades_updated_at`;
    const localTs = Number(localStorage.getItem(localTsKey) || 0);
    const cloudHasKeys = Object.keys(json.executedTrades).length > 0;
    if (cloudTs === 0 && !cloudHasKeys && localTs === 0) return;

    const userData = getUserIsolatedData(cleanEmail);
    const prevRaw = JSON.stringify(userData.executedTrades || {});
    const nextRaw = JSON.stringify(json.executedTrades);
    if (prevRaw !== nextRaw) {
      userData.executedTrades = json.executedTrades;
      saveUserIsolatedData(cleanEmail, userData);
      if (cloudTs > 0) localStorage.setItem(localTsKey, String(cloudTs));
      loadDashboardData();
    } else if (cloudTs > 0 && cloudTs !== localTs) {
      localStorage.setItem(localTsKey, String(cloudTs));
    }
  } catch (e) {}
}

function setUserTradeExecution(tradeKeyOrObj, executedFlag) {
  const user = getCurrentUser();
  if (!user || !user.email) {
    showToast("🔐 Login કરીને તમે કયા ટ્રેડ્સ એક્ઝિક્યુટ કર્યા છે તે Mark કરો!");
    openAuthModal();
    return;
  }
  const cleanEmail = String(user.email).trim().toLowerCase();
  const userData = getUserIsolatedData(cleanEmail);
  if (!userData.executedTrades || typeof userData.executedTrades !== "object") {
    userData.executedTrades = {};
  }
  const matched = findMultiStrikeTradeById(tradeKeyOrObj);
  const tKey = matched ? getCommonTradeId(matched) : String(tradeKeyOrObj || "").trim().toUpperCase();
  const legacyKey = matched && matched.tradeNo !== undefined && matched.tradeNo !== null ? String(matched.tradeNo) : "";
  const nextTaken = Boolean(executedFlag);
  if (nextTaken) {
    userData.executedTrades[tKey] = true;
  } else {
    delete userData.executedTrades[tKey];
    if (legacyKey) delete userData.executedTrades[legacyKey];
  }
  saveUserIsolatedData(cleanEmail, userData);
  syncUserTradeExecutionToCloud(cleanEmail, tKey, nextTaken, userData.executedTrades, {
    name: user.name || "",
    provider: user.provider || "",
    aliasKey: legacyKey
  });
  loadDashboardData();
  showToast(
    nextTaken
      ? `✓ ${tKey} → Executed Marked (હવે તમારા My Executed P&L અને Admin માં દેખાશે)`
      : `${tKey} → Not Executed Marked (હવે ફક્ત Overall Platform P&L માં રહેશે)`
  );
}

function toggleUserTradeExecution(tradeKeyOrObj) {
  const user = getCurrentUser();
  if (!user || !user.email) {
    setUserTradeExecution(tradeKeyOrObj, true);
    return;
  }
  const currentlyTaken = isTradeExecutedByUser(tradeKeyOrObj, user.email);
  setUserTradeExecution(tradeKeyOrObj, !currentlyTaken);
}

function buildTradeExecutionToggleHtml(tradeKey, isTaken, opts) {
  const compact = Boolean(opts && opts.compact);
  const safeKey = escapePlanHtml(String(tradeKey || ""));
  const pad = compact ? "2px 7px" : "4px 10px";
  const fontSz = compact ? "10px" : "11px";
  const yesStyle = isTaken
    ? `background:#16a34a; color:#ffffff; border:1px solid #15803d; font-weight:700; box-shadow:0 1px 3px rgba(22,163,74,0.28);`
    : `background:#ffffff; color:#475569; border:1px solid #cbd5e1; font-weight:600;`;
  const noStyle = !isTaken
    ? `background:#fef2f2; color:#b91c1c; border:1px solid #fca5a5; font-weight:700;`
    : `background:#ffffff; color:#64748b; border:1px solid #e2e8f0; font-weight:500;`;
  return `
    <div class="trade-exec-pill-group${compact ? " compact" : ""}"${compact ? "" : ' style="margin-top:0;"'}>
      <button type="button" onclick="setUserTradeExecution('${safeKey}', true)" title="મેં આ ટ્રેડ એક્ઝિક્યુટ કર્યો છે (Add to My Executed P&L)" style="${yesStyle} border-radius:999px; padding:${pad}; font-size:${fontSz}; cursor:pointer; white-space:nowrap;">${isTaken ? "✅ Executed" : "Executed"}</button>
      <button type="button" onclick="setUserTradeExecution('${safeKey}', false)" title="મેં આ ટ્રેડ એક્ઝિક્યુટ નથી કર્યો (Keep in Overall Only)" style="${noStyle} border-radius:999px; padding:${pad}; font-size:${fontSz}; cursor:pointer; white-space:nowrap;">${!isTaken ? "❌ Not Executed" : "Not Executed"}</button>
    </div>
  `;
}

// ========================================================
// PER-TRADE DAY-BY-DAY ACTIVITY LOG & SENSIBULL ANALYZER
// ========================================================
function buildTradeSnapshotRow(trade, remarkText, sourceTag, prevTotal) {
  const orderedLegs = getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually));
  const sym = trade.index || "NIFTY";
  const spotVal = (window.OCEngine && typeof window.OCEngine.getSpot === "function")
    ? Number(window.OCEngine.getSpot(sym) || 0)
    : 0;
  const nowParts = getISTNowParts();
  const isLive = String(trade.status || "").toUpperCase() === "LIVE";
  const totalPnl = Math.round(
    typeof trade.totalProfit === "number"
      ? trade.totalProfit
      : orderedLegs.reduce((s, l) => s + (Number(l.netPnl) || 0), 0)
  );
  const legPrices = orderedLegs.map(l => ({
    strike: String(l.strike || ""),
    type: String(l.type || "PE").toUpperCase(),
    action: String(l.action || "S").toUpperCase(),
    lots: Number(l.lots) || 1,
    ltp: +Number((!isLive && l.exitPrice !== undefined) ? l.exitPrice : (l.ltp !== undefined ? l.ltp : l.entry || 0)).toFixed(2)
  }));
  const prevNum = typeof prevTotal === "number" ? prevTotal : null;
  const dayPnl = prevNum !== null ? Math.round(totalPnl - prevNum) : totalPnl;
  return {
    date: nowParts.dmyDate,
    dateTime: nowParts.dateTime,
    spot: +Number(spotVal || 0).toFixed(2),
    legPrices,
    dayPnl,
    totalPnl,
    remark: remarkText || (isLive ? "Live Market Snapshot" : "Position Closed"),
    source: sourceTag || "manual"
  };
}

function upsertAutoDailySnapshotForTrade(trade) {
  if (!trade || typeof trade !== "object") return false;
  if (!Array.isArray(trade.dayByDayHistory)) trade.dayByDayHistory = [];
  const nowParts = getISTNowParts();
  const todayStr = nowParts.dmyDate;
  const autoIdx = trade.dayByDayHistory.findIndex(r => r && r.date === todayStr && r.source === "auto");
  const prevRow = autoIdx > 0
    ? trade.dayByDayHistory[autoIdx - 1]
    : (autoIdx < 0 && trade.dayByDayHistory.length > 0 ? trade.dayByDayHistory[trade.dayByDayHistory.length - 1] : null);
  const prevTotal = prevRow ? Number(prevRow.totalPnl || 0) : 0;
  const nextRow = buildTradeSnapshotRow(trade, "Auto Market Update", "auto", prevTotal);
  if (autoIdx >= 0) {
    const cur = trade.dayByDayHistory[autoIdx];
    if (cur.totalPnl === nextRow.totalPnl && cur.spot === nextRow.spot) return false;
    trade.dayByDayHistory[autoIdx] = nextRow;
    return true;
  }
  trade.dayByDayHistory.push(nextRow);
  if (trade.dayByDayHistory.length > 45) {
    trade.dayByDayHistory = trade.dayByDayHistory.slice(-45);
  }
  return true;
}

function getEffectiveTradeDayHistory(trade) {
  const existing = Array.isArray(trade && trade.dayByDayHistory) ? trade.dayByDayHistory : [];
  if (existing.length > 0) return existing;
  const orderedLegs = getOrderedBasketLegs((trade && trade.legs) || [], Boolean(trade && trade.editedManually));
  const isLive = String((trade && trade.status) || "").toUpperCase() === "LIVE";
  const spotNow = (window.OCEngine && typeof window.OCEngine.getSpot === "function")
    ? Number(window.OCEngine.getSpot((trade && trade.index) || "NIFTY") || 0)
    : 0;
  const totalPnl = Math.round((trade && trade.totalProfit) || 0);
  const rows = [
    {
      date: (trade && trade.date) || "--",
      dateTime: (trade && trade.entryDateTime) || (trade && trade.date) || "--",
      spot: spotNow,
      legPrices: orderedLegs.map(l => ({
        strike: String(l.strike || ""),
        type: String(l.type || "PE").toUpperCase(),
        action: String(l.action || "S").toUpperCase(),
        lots: Number(l.lots) || 1,
        ltp: +Number(l.entry || 0).toFixed(2)
      })),
      dayPnl: 0,
      totalPnl: 0,
      remark: "Trade Entry",
      source: "baseline"
    }
  ];
  if (!isLive || totalPnl !== 0) {
    rows.push({
      date: !isLive && trade.exitDateTime ? String(trade.exitDateTime).split(" ")[0] : getISTNowParts().dmyDate,
      dateTime: !isLive && trade.exitDateTime ? trade.exitDateTime : getISTNowParts().dateTime,
      spot: spotNow,
      legPrices: orderedLegs.map(l => ({
        strike: String(l.strike || ""),
        type: String(l.type || "PE").toUpperCase(),
        action: String(l.action || "S").toUpperCase(),
        lots: Number(l.lots) || 1,
        ltp: +Number((!isLive && l.exitPrice !== undefined) ? l.exitPrice : (l.ltp !== undefined ? l.ltp : l.entry || 0)).toFixed(2)
      })),
      dayPnl: totalPnl,
      totalPnl,
      remark: isLive ? "Current Live MTM" : "Final Exit (Closed)",
      source: "baseline"
    });
  }
  return rows;
}

function captureLiveTradeDaySnapshot(tradeIdOrNo, customRemarkOpt) {
  const trades = getMultiStrikeTrades();
  const trade = findMultiStrikeTradeById(tradeIdOrNo, trades);
  if (!trade) return;
  if (!Array.isArray(trade.dayByDayHistory)) trade.dayByDayHistory = [];
  const prevRow = trade.dayByDayHistory.length > 0 ? trade.dayByDayHistory[trade.dayByDayHistory.length - 1] : null;
  const prevTotal = prevRow ? Number(prevRow.totalPnl || 0) : 0;
  const inputEl = document.getElementById("analyzerDayRemarkInput");
  const remark = (customRemarkOpt !== undefined ? String(customRemarkOpt) : (inputEl ? inputEl.value : "")).trim()
    || (String(trade.status || "").toUpperCase() === "LIVE" ? "Intraday / Daily Activity Check" : "Post-Exit Record");
  trade.dayByDayHistory.push(buildTradeSnapshotRow(trade, remark, "manual", prevTotal));
  saveMultiStrikeTrades(trades);
  if (typeof syncTradesToCloudWorker === "function") syncTradesToCloudWorker(trades);
  if (inputEl) inputEl.value = "";
  openTradeDetailByIdModal(getCommonTradeId(trade), { preserveState: true, subTab: "pnlTable" });
  if (typeof window.notifyTradeToTelegram === "function") {
    window.notifyTradeToTelegram(trade, "SNAPSHOT", remark);
  }
  if (typeof showToast === "function") showToast(`📸 Day activity saved for ${getCommonTradeId(trade)}!`);
}

function deleteTradeDayActivityRow(tradeIdOrNo, rowIndex) {
  const trades = getMultiStrikeTrades();
  const trade = findMultiStrikeTradeById(tradeIdOrNo, trades);
  if (!trade || !Array.isArray(trade.dayByDayHistory)) return;
  if (rowIndex < 0 || rowIndex >= trade.dayByDayHistory.length) return;
  trade.dayByDayHistory.splice(rowIndex, 1);
  saveMultiStrikeTrades(trades);
  if (typeof syncTradesToCloudWorker === "function") syncTradesToCloudWorker(trades);
  openTradeDetailByIdModal(getCommonTradeId(trade), { preserveState: true, subTab: "pnlTable" });
}

let _analyzerState = {
  tradeId: "",
  subTab: "payoff",
  enabledLegs: null,
  targetSpot: null,
  targetDte: null,
  maxDte: 7,
  zoomLevel: 0,
  addBookedPnl: true,
  breakevenMode: "expiry",
  hoverSpot: null
};

function getAnalyzerAnalysisForTrade(trade) {
  if (!window.OCEngine || typeof window.OCEngine.analyzeBasket !== "function") return null;
  return window.OCEngine.analyzeBasket(trade, {
    enabledLegIndices: _analyzerState.enabledLegs,
    targetSpot: _analyzerState.targetSpot,
    targetDte: _analyzerState.targetDte,
    zoomLevel: _analyzerState.zoomLevel,
    addBookedPnl: _analyzerState.addBookedPnl
  });
}

function drawAnalyzerPayoffCanvas(analysis) {
  const canvas = document.getElementById("analyzerPayoffCanvas");
  if (!canvas || !analysis || !window.OCEngine || typeof window.OCEngine.drawPayoffChartOnCanvas !== "function") return;
  const dpr = (typeof window !== "undefined" && window.devicePixelRatio) ? Math.min(2, window.devicePixelRatio) : 1;
  const cssW = canvas.clientWidth || 680;
  const cssH = canvas.clientHeight || 310;
  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.save();
  if (typeof ctx.setTransform === "function") ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  window.OCEngine.drawPayoffChartOnCanvas(ctx, { x: 0, y: 0, w: cssW, h: cssH }, analysis, {
    showPnl: true,
    showOi: true,
    hoverSpot: _analyzerState.hoverSpot
  });
  ctx.restore();
}

function updateAnalyzerDynamicViews(tradeOpt) {
  const trade = tradeOpt || findMultiStrikeTradeById(_analyzerState.tradeId);
  if (!trade) return;
  const analysis = getAnalyzerAnalysisForTrade(trade);
  if (!analysis) return;

  drawAnalyzerPayoffCanvas(analysis);

  const spotValEl = document.getElementById("analyzerTargetSpotVal");
  if (spotValEl) {
    const diffPct = analysis.spot > 0 ? (((analysis.targetSpot - analysis.spot) / analysis.spot) * 100).toFixed(1) : "0.0";
    spotValEl.textContent = `${analysis.targetSpot.toFixed(2)} (${Number(diffPct) >= 0 ? "+" : ""}${diffPct}%)`;
  }
  const dteValEl = document.getElementById("analyzerTargetDteVal");
  if (dteValEl) {
    dteValEl.textContent = `${analysis.targetDte}D to expiry`;
  }

  const beEl = document.getElementById("analyzerBreakevenValue");
  if (beEl) {
    const beList = _analyzerState.breakevenMode === "target" && analysis.targetBreakevens.length > 0
      ? analysis.targetBreakevens
      : analysis.breakevens;
    beEl.textContent = beList.length > 0
      ? beList.map(be => {
          const pct = analysis.spot > 0 ? (((be - analysis.spot) / analysis.spot) * 100).toFixed(1) : "0.0";
          return `${be.toLocaleString("en-IN")} (${Number(pct) >= 0 ? "+" : ""}${pct}%)`;
        }).join(" / ")
      : "None";
  }

  const hoverBar = document.getElementById("analyzerHoverOiBar");
  if (hoverBar) {
    const focusSpot = _analyzerState.hoverSpot !== null ? _analyzerState.hoverSpot : analysis.targetSpot;
    let nearestOi = null;
    let bestDist = Infinity;
    (analysis.oiBars || []).forEach(b => {
      const dist = Math.abs(b.strike - focusSpot);
      if (dist < bestDist) {
        bestDist = dist;
        nearestOi = b;
      }
    });
    const expAtFocus = Math.round(analysis.evalExpiryPnl(focusSpot));
    const tgtAtFocus = Math.round(analysis.evalTargetPnl(focusSpot, analysis.targetDte));
    const callTxt = nearestOi ? window.OCEngine.formatOiCrOrL(nearestOi.callOi) : "--";
    const putTxt = nearestOi ? window.OCEngine.formatOiCrOrL(nearestOi.putOi) : "--";
    const strikeLbl = nearestOi ? nearestOi.strike : Math.round(focusSpot);
    hoverBar.innerHTML = `
      <span>OI at <strong>${strikeLbl}</strong>:</span>
      <span style="color:#dc2626; font-weight:700;">Call OI ${callTxt}</span>
      <span style="color:#059669; font-weight:700;">Put OI ${putTxt}</span>
      <span style="color:#475569;">| Expiry P&amp;L: <strong style="color:${expAtFocus >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(expAtFocus)}</strong></span>
      <span style="color:#475569;">Target P&amp;L: <strong style="color:${tgtAtFocus >= 0 ? "#2563eb" : "#dc2626"};">${formatSignedInr(tgtAtFocus)}</strong></span>
    `;
  }
}

function attachAnalyzerCanvasListeners() {
  const canvas = document.getElementById("analyzerPayoffCanvas");
  if (!canvas || canvas._analyzerBound) return;
  canvas._analyzerBound = true;
  canvas.addEventListener("mousemove", (ev) => {
    const trade = findMultiStrikeTradeById(_analyzerState.tradeId);
    if (!trade) return;
    const analysis = getAnalyzerAnalysisForTrade(trade);
    if (!analysis) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ev.clientX - rect.left;
    const padLeft = 60;
    const padRight = 52;
    const plotW = Math.max(80, rect.width - padLeft - padRight);
    const ratio = Math.max(0, Math.min(1, (relX - padLeft) / plotW));
    _analyzerState.hoverSpot = analysis.spotMin + ratio * (analysis.spotMax - analysis.spotMin);
    updateAnalyzerDynamicViews(trade);
  });
  canvas.addEventListener("mouseleave", () => {
    _analyzerState.hoverSpot = null;
    updateAnalyzerDynamicViews();
  });
}

function switchAnalyzerSubTab(tabKey) {
  _analyzerState.subTab = tabKey || "payoff";
  openTradeDetailByIdModal(_analyzerState.tradeId, { preserveState: true, subTab: _analyzerState.subTab });
}

function toggleAnalyzerLegEnabled(legIdx) {
  if (!(_analyzerState.enabledLegs instanceof Set)) return;
  if (_analyzerState.enabledLegs.has(legIdx)) _analyzerState.enabledLegs.delete(legIdx);
  else _analyzerState.enabledLegs.add(legIdx);
  openTradeDetailByIdModal(_analyzerState.tradeId, { preserveState: true });
}

function onAnalyzerTargetSpotChange(val) {
  _analyzerState.targetSpot = parseFloat(val);
  updateAnalyzerDynamicViews();
}

function stepAnalyzerTargetSpot(delta) {
  const trade = findMultiStrikeTradeById(_analyzerState.tradeId);
  const analysis = trade ? getAnalyzerAnalysisForTrade(trade) : null;
  const step = (window.OCEngine && analysis && window.OCEngine.catalog[analysis.symbol]) ? window.OCEngine.catalog[analysis.symbol].step : 50;
  const cur = _analyzerState.targetSpot || (analysis ? analysis.spot : 25600);
  _analyzerState.targetSpot = +(cur + delta * step).toFixed(2);
  const slider = document.getElementById("analyzerTargetSpotSlider");
  if (slider) slider.value = _analyzerState.targetSpot;
  updateAnalyzerDynamicViews(trade);
}

function resetAnalyzerTargetSpot() {
  const trade = findMultiStrikeTradeById(_analyzerState.tradeId);
  const analysis = trade ? getAnalyzerAnalysisForTrade(trade) : null;
  _analyzerState.targetSpot = analysis ? analysis.spot : null;
  const slider = document.getElementById("analyzerTargetSpotSlider");
  if (slider && _analyzerState.targetSpot) slider.value = _analyzerState.targetSpot;
  updateAnalyzerDynamicViews(trade);
}

function onAnalyzerTargetDteChange(val) {
  _analyzerState.targetDte = Math.max(0, parseInt(val, 10) || 0);
  updateAnalyzerDynamicViews();
}

function resetAnalyzerTargetDte() {
  const trade = findMultiStrikeTradeById(_analyzerState.tradeId);
  const analysis = trade ? getAnalyzerAnalysisForTrade(trade) : null;
  _analyzerState.targetDte = analysis ? analysis.currentDte : 0;
  const slider = document.getElementById("analyzerTargetDteSlider");
  if (slider) slider.value = _analyzerState.targetDte;
  updateAnalyzerDynamicViews(trade);
}

function toggleAnalyzerZoom() {
  _analyzerState.zoomLevel = _analyzerState.zoomLevel > 0 ? 0 : 1;
  openTradeDetailByIdModal(_analyzerState.tradeId, { preserveState: true });
}

function toggleAnalyzerBookedPnl(checked) {
  _analyzerState.addBookedPnl = Boolean(checked);
  openTradeDetailByIdModal(_analyzerState.tradeId, { preserveState: true });
}

function setAnalyzerBreakevenMode(mode) {
  _analyzerState.breakevenMode = mode === "target" ? "target" : "expiry";
  openTradeDetailByIdModal(_analyzerState.tradeId, { preserveState: true });
}

function closeTradeDetailByIdModal() {
  const overlay = document.getElementById("commonTradeDetailModalOverlay");
  if (overlay) overlay.style.display = "none";
}

function openTradeDetailByIdModal(tradeIdOrQuery, opts) {
  const trade = findMultiStrikeTradeById(tradeIdOrQuery);
  if (!trade) {
    const msg = `⚠️ Trade ID "${String(tradeIdOrQuery || "").trim()}" મળ્યો નથી.`;
    if (typeof showToast === "function") showToast(msg);
    else if (typeof alert === "function") alert(msg);
    return;
  }
  const commonId = getCommonTradeId(trade);
  const isLive = String(trade.status || "").toUpperCase() === "LIVE";
  const isAdminCtx = Boolean(typeof document !== "undefined" && document.body && document.body.classList && document.body.classList.contains("admin-body"));
  const accessCtx = getUserAccessContext();
  const canSeeFull = isAdminCtx || !isLive || accessCtx.isPremium;
  const orderedLegs = getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually));
  const totalProfit = Math.round(
    typeof trade.totalProfit === "number"
      ? trade.totalProfit
      : orderedLegs.reduce((s, l) => s + (Number(l.netPnl) || 0), 0)
  );
  const expText = formatTradeExpiryDate(trade.expiry);
  const pnlText = `${totalProfit >= 0 ? "+" : "-"}₹${Math.abs(totalProfit).toLocaleString("en-IN")}`;
  const isTaken = (!isAdminCtx && accessCtx.isLoggedIn) ? isTradeExecutedByUser(trade, accessCtx.email) : false;

  const preserveState = Boolean(opts && opts.preserveState && _analyzerState.tradeId === commonId);
  if (!preserveState) {
    _analyzerState.tradeId = commonId;
    _analyzerState.subTab = (opts && opts.subTab) || "payoff";
    _analyzerState.enabledLegs = new Set(orderedLegs.map((_, idx) => idx));
    _analyzerState.zoomLevel = 0;
    _analyzerState.addBookedPnl = true;
    _analyzerState.breakevenMode = "expiry";
    _analyzerState.hoverSpot = null;
    _analyzerState.targetSpot = null;
    _analyzerState.targetDte = null;
  } else if (opts && opts.subTab) {
    _analyzerState.subTab = opts.subTab;
  }

  const tradeForCalc = { ...trade, legs: orderedLegs };
  const analysis = canSeeFull ? getAnalyzerAnalysisForTrade(tradeForCalc) : null;
  if (analysis) {
    if (_analyzerState.targetSpot === null) _analyzerState.targetSpot = analysis.spot;
    if (_analyzerState.targetDte === null) _analyzerState.targetDte = analysis.currentDte;
    _analyzerState.maxDte = Math.max(7, analysis.currentDte);
  }

  const footerActionsHtml = isAdminCtx
    ? `
      <button type="button" class="admin-btn-primary" style="background:linear-gradient(135deg,#059669 0%,#047857 100%);" onclick="closeTradeDetailByIdModal(); if(typeof openShareTradeScreenshotModal==='function') openShareTradeScreenshotModal('${escapePlanHtml(commonId)}', 'full');">📤 Share Full Analytics Screenshot</button>
      <button type="button" class="admin-btn-primary" onclick="closeTradeDetailByIdModal(); if(typeof openEditBasketTradeModal==='function') openEditBasketTradeModal('${escapePlanHtml(commonId)}');">✏️ Edit Basket</button>
      <button type="button" class="admin-btn-primary" style="background:linear-gradient(135deg,#10b981 0%,#059669 100%);" onclick="closeTradeDetailByIdModal(); if(typeof buildNewTradeFromTradeId==='function') buildNewTradeFromTradeId('${escapePlanHtml(commonId)}');">🧬 Build New Trade from ${escapePlanHtml(commonId)}</button>
      <button type="button" class="btn-export" onclick="closeTradeDetailByIdModal(); if(typeof openAdminTradeExecutionBreakdownModal==='function') openAdminTradeExecutionBreakdownModal('${escapePlanHtml(commonId)}');">👥 Executed vs Not</button>
    `
    : (canSeeFull && accessCtx.isLoggedIn
        ? `<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;"><span style="font-size:12px; color:#475569; font-weight:600;">My Execution Status:</span>${buildTradeExecutionToggleHtml(commonId, isTaken, { compact: false })}</div>`
        : (!canSeeFull ? `<button type="button" class="btn-select-plan" style="width:auto; padding:7px 14px; font-size:12.5px;" onclick="closeTradeDetailByIdModal(); handleLockedFeatureClick();">🔓 Unlock Active Draft Position</button>` : ""));

  let bodyHtml = "";
  if (!canSeeFull || !analysis) {
    const legRowsHtml = orderedLegs.map((leg, i) => {
      const legAction = String(leg.action || "S").toUpperCase();
      const legType = String(leg.type || "PE").toUpperCase();
      return `
        <tr>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;">${i + 1}</td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:700;"><span style="color:#b45309;">🔒 Locked</span></td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;"><span class="badge-option-${legType.toLowerCase()}">${legType}</span></td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;"><span class="badge-action-${legAction.toLowerCase()}">${legAction}</span> <span style="font-size:11px; color:#64748b; font-weight:600;">(--)</span></td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;"><span style="color:#94a3b8;">🔒 Locked</span></td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;"><span style="color:#94a3b8;">🔒 Locked</span></td>
          <td style="padding:8px 10px; border-bottom:1px solid #e2e8f0; text-align:center;"><span style="color:#94a3b8;">🔒 Locked</span></td>
        </tr>
      `;
    }).join("");
    bodyHtml = `
      <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:10px; padding:12px 14px; margin-bottom:14px; font-size:13px; color:#92400e;">
        🔒 <strong>Active Draft Position Locked:</strong> Subscribe or log in with an active plan to unlock educational draft strikes, entries, Payoff Graph, Greeks, and Day-by-Day study logs.
      </div>
      <div class="table-responsive" style="border:1px solid #cbd5e1; border-radius:8px;">
        <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
          <thead>
            <tr style="background:#f8fafc; color:#475569; font-size:11px; text-transform:uppercase;">
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Sr</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Strike</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">CE/PE</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Action</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Entry</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Live LTP</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Net P&amp;L</th>
            </tr>
          </thead>
          <tbody>${legRowsHtml}</tbody>
        </table>
      </div>
    `;
  } else {
    const capTxt = analysis.capitalNeeded > 0 ? `₹${window.OCEngine.formatCompactInrVal(analysis.capitalNeeded)}` : "--";
    const capSub = analysis.hasManualCapital ? "Entered Margin" : "Est. NSE Margin";
    const profitLeftStr = !isLive
      ? "Settled (Closed)"
      : (analysis.maxProfitUnlimited ? "Unlimited" : `${formatSignedInr(analysis.profitLeft)}${analysis.profitLeftPct !== null ? ` (${analysis.profitLeftPct >= 0 ? "+" : ""}${analysis.profitLeftPct}%)` : ""}`);
    const lossLeftStr = !isLive
      ? "₹0 (Closed)"
      : (analysis.maxLossUnlimited ? "Unlimited" : formatSignedInr(analysis.lossLeft));
    const maxProfitStr = analysis.maxProfitUnlimited
      ? "Unlimited"
      : `${formatSignedInr(analysis.maxProfit)}${analysis.maxProfitPct !== null ? ` (+${analysis.maxProfitPct}%)` : ""}`;
    const maxLossStr = analysis.maxLossUnlimited ? "Unlimited" : formatSignedInr(analysis.maxLoss);
    const activeBreakevens = _analyzerState.breakevenMode === "target" && analysis.targetBreakevens.length > 0
      ? analysis.targetBreakevens
      : analysis.breakevens;
    const breakevenStr = activeBreakevens.length > 0
      ? activeBreakevens.map(be => {
          const pct = analysis.spot > 0 ? (((be - analysis.spot) / analysis.spot) * 100).toFixed(1) : "0.0";
          return `${be.toLocaleString("en-IN")} (${Number(pct) >= 0 ? "+" : ""}${pct}%)`;
        }).join(" / ")
      : "None";

    const legCardsHtml = analysis.legAnalytics.map((leg, i) => {
      const isProfit = leg.pnl >= 0;
      const actWord = leg.isBuy ? "BUY" : "SELL";
      return `
        <div class="sb-leg-card ${leg.enabled ? "" : "muted"}">
          <div class="sb-leg-head">
            <label style="display:flex; align-items:center; gap:7px; cursor:pointer; font-weight:700; font-size:12.5px; color:#0f172a;">
              <input type="checkbox" ${leg.enabled ? "checked" : ""} onchange="toggleAnalyzerLegEnabled(${i})" style="width:15px; height:15px; cursor:pointer;">
              <span class="badge-action-${leg.action.toLowerCase()}">${leg.action}</span>
              <span>${escapePlanHtml(expText)} ${escapePlanHtml(leg.strike)} ${escapePlanHtml(leg.type)}</span>
            </label>
            <span style="font-size:11px; color:#64748b; font-weight:600;">${actWord} • ${leg.lots} Lot${leg.lots === 1 ? "" : "s"}</span>
          </div>
          <div class="sb-leg-meta">
            <div><span style="color:#64748b;">Lots:</span> <strong>${leg.lots}</strong></div>
            <div><span style="color:#64748b;">Avg:</span> <strong>₹${leg.entry.toFixed(2)}</strong></div>
            <div><span style="color:#64748b;">${isLive ? "LTP:" : "Exit:"}</span> <strong style="color:#2563eb;">₹${leg.ltp.toFixed(2)}</strong></div>
          </div>
          <div class="sb-leg-foot">
            <span>Booked: <strong style="color:#0f172a;">${formatSignedInr(leg.booked)}</strong></span>
            <span>Unbooked: <strong style="color:${leg.unbooked >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(leg.unbooked)}</strong></span>
            <span style="font-weight:800; color:${isProfit ? "#059669" : "#dc2626"};">P&amp;L: ${formatSignedInr(leg.pnl)}</span>
          </div>
        </div>
      `;
    }).join("");

    // Sub-Tab 2: Payoff Table rows
    const tableSpots = [];
    for (let pct = -5; pct <= 5; pct += 1) {
      tableSpots.push({ pct, spot: Math.round(analysis.spot * (1 + pct / 100)) });
    }
    const payoffTableHtml = `
      <div class="table-responsive" style="border:1px solid #cbd5e1; border-radius:8px; max-height:360px; overflow-y:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
          <thead>
            <tr style="background:#f8fafc; color:#475569; font-size:11px; text-transform:uppercase;">
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Spot Price</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">Move %</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">On Target Date (${analysis.targetDte}D)</th>
              <th style="padding:8px 10px; border-bottom:1px solid #cbd5e1;">On Expiry</th>
            </tr>
          </thead>
          <tbody>
            ${tableSpots.map(row => {
              const tgtP = Math.round(analysis.evalTargetPnl(row.spot, analysis.targetDte));
              const expP = Math.round(analysis.evalExpiryPnl(row.spot));
              const isAtm = row.pct === 0;
              return `
                <tr style="${isAtm ? "background:#eff6ff; font-weight:700;" : ""}">
                  <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:center;">${row.spot.toLocaleString("en-IN")}${isAtm ? " (Spot)" : ""}</td>
                  <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:center; color:${row.pct >= 0 ? "#059669" : "#dc2626"};">${row.pct > 0 ? "+" : ""}${row.pct}%</td>
                  <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:700; color:${tgtP >= 0 ? "#2563eb" : "#dc2626"};">${formatSignedInr(tgtP)}</td>
                  <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:700; color:${expP >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(expP)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    // Sub-Tab 3: Day-by-Day Activity Table
    const dayRows = getEffectiveTradeDayHistory(trade);
    const hasCustomHistory = Array.isArray(trade.dayByDayHistory) && trade.dayByDayHistory.length > 0;
    const dayByDayHtml = `
      ${isAdminCtx ? `
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; justify-content:space-between; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:9px 12px; margin-bottom:10px;">
          <input type="text" id="analyzerDayRemarkInput" placeholder="Day activity / adjustment note (e.g. Theta decay holding, hedged roll)" style="flex:1; min-width:200px; padding:6px 10px; font-size:12px; border:1px solid #cbd5e1; border-radius:6px;">
          <button type="button" class="admin-btn-primary" style="padding:6px 12px; font-size:11.5px; background:linear-gradient(135deg,#10b981 0%,#059669 100%);" onclick="captureLiveTradeDaySnapshot('${escapePlanHtml(commonId)}')">📸 Capture Live Snapshot</button>
        </div>
      ` : ""}
      <div class="table-responsive" style="border:1px solid #cbd5e1; border-radius:8px; max-height:330px; overflow-y:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:12px;">
          <thead>
            <tr style="background:#f8fafc; color:#475569; font-size:10.5px; text-transform:uppercase;">
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Date / Time</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Spot</th>
              ${orderedLegs.map(l => `<th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">${escapePlanHtml(l.strike)} ${escapePlanHtml(l.type)} (${escapePlanHtml(l.action)})</th>`).join("")}
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Day P&amp;L</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Total P&amp;L</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Activity / Remark</th>
              ${isAdminCtx && hasCustomHistory ? `<th style="padding:8px 6px; border-bottom:1px solid #cbd5e1;">Del</th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${dayRows.map((dr, rIdx) => {
              const dPnl = Math.round(dr.dayPnl || 0);
              const tPnl = Math.round(dr.totalPnl || 0);
              const prices = Array.isArray(dr.legPrices) ? dr.legPrices : [];
              return `
                <tr>
                  <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; white-space:nowrap;"><strong>${escapePlanHtml(dr.dateTime || dr.date || "--")}</strong></td>
                  <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${Number(dr.spot) > 0 ? Number(dr.spot).toFixed(2) : "--"}</td>
                  ${orderedLegs.map((_, lIdx) => {
                    const lp = prices[lIdx];
                    return `<td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${lp && typeof lp.ltp === "number" ? `₹${lp.ltp.toFixed(2)}` : "--"}</td>`;
                  }).join("")}
                  <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:700; color:${dPnl >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(dPnl)}</td>
                  <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:800; color:${tPnl >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(tPnl)}</td>
                  <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; color:#334155;">${escapePlanHtml(dr.remark || "--")}</td>
                  ${isAdminCtx && hasCustomHistory ? `<td style="padding:7px 6px; border-bottom:1px solid #e2e8f0; text-align:center;"><button type="button" onclick="deleteTradeDayActivityRow('${escapePlanHtml(commonId)}', ${rIdx})" style="border:none; background:#fee2e2; color:#dc2626; border-radius:4px; padding:2px 6px; font-size:11px; cursor:pointer;">✕</button></td>` : ""}
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    // Sub-Tab 4: Greeks Tab
    const pg = analysis.portfolioGreeks;
    const greeksHtml = `
      <div class="sb-greeks-cards">
        <div class="sb-greek-box">
          <div class="lbl">Delta (Δ)</div>
          <div class="val" style="color:${pg.delta >= 0 ? "#059669" : "#dc2626"};">${pg.delta}</div>
          <div class="sub">Lot-Adjusted Bias</div>
        </div>
        <div class="sb-greek-box">
          <div class="lbl">Theta (Θ / day)</div>
          <div class="val" style="color:${pg.theta >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(pg.theta)}</div>
          <div class="sub">Daily Time Decay</div>
        </div>
        <div class="sb-greek-box">
          <div class="lbl">Vega (ν)</div>
          <div class="val" style="color:${pg.vega >= 0 ? "#2563eb" : "#dc2626"};">${formatSignedInr(pg.vega)}</div>
          <div class="sub">Per 1% IV Move</div>
        </div>
        <div class="sb-greek-box">
          <div class="lbl">Gamma (Γ)</div>
          <div class="val">${pg.gamma}</div>
          <div class="sub">Delta Sensitivity</div>
        </div>
      </div>
      <div class="table-responsive" style="border:1px solid #cbd5e1; border-radius:8px;">
        <table style="width:100%; border-collapse:collapse; font-size:12px;">
          <thead>
            <tr style="background:#f8fafc; color:#475569; font-size:10.5px; text-transform:uppercase;">
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Leg</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">IV %</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Delta</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Theta</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Vega</th>
              <th style="padding:8px 8px; border-bottom:1px solid #cbd5e1;">Gamma</th>
            </tr>
          </thead>
          <tbody>
            ${analysis.legAnalytics.map(l => `
              <tr>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; font-weight:700;">${l.action} ${l.lots}L ${escapePlanHtml(l.strike)} ${escapePlanHtml(l.type)}</td>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${Number(l.iv).toFixed(2)}%</td>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${(l.sign * l.greeks.delta).toFixed(2)}</td>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; color:${(l.sign * l.greeks.theta) >= 0 ? "#059669" : "#dc2626"};">${(l.sign * l.greeks.theta).toFixed(2)}</td>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${(l.sign * l.greeks.vega).toFixed(2)}</td>
                <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${(l.sign * l.greeks.gamma).toFixed(4)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    const spotMinSlider = Math.round(analysis.spotMin);
    const spotMaxSlider = Math.round(analysis.spotMax);
    const subTabContent = _analyzerState.subTab === "payoffTable"
      ? payoffTableHtml
      : (_analyzerState.subTab === "pnlTable"
          ? dayByDayHtml
          : (_analyzerState.subTab === "greeks"
              ? greeksHtml
              : `
                <div id="analyzerHoverOiBar" style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; font-size:11.5px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; padding:6px 10px; margin-bottom:8px;">
                  <span>OI &amp; Payoff Readout</span>
                </div>
                <div class="sb-payoff-canvas-wrap">
                  <canvas id="analyzerPayoffCanvas"></canvas>
                </div>
                <div class="sb-sliders-grid">
                  <div class="sb-slider-card">
                    <div class="sb-slider-head">
                      <span>${escapePlanHtml(analysis.symbol)} Target: <strong id="analyzerTargetSpotVal" style="color:#2563eb;">${analysis.targetSpot.toFixed(2)}</strong></span>
                      <div style="display:flex; gap:5px; align-items:center;">
                        <button type="button" class="btn-export" style="padding:1px 7px; font-size:11px;" onclick="stepAnalyzerTargetSpot(-1)">-</button>
                        <button type="button" class="btn-export" style="padding:1px 7px; font-size:11px;" onclick="stepAnalyzerTargetSpot(1)">+</button>
                        <button type="button" onclick="resetAnalyzerTargetSpot()" style="border:none; background:none; color:#2563eb; font-size:11px; font-weight:700; cursor:pointer;">Reset</button>
                      </div>
                    </div>
                    <input type="range" id="analyzerTargetSpotSlider" min="${spotMinSlider}" max="${spotMaxSlider}" step="${analysis.symbol === "BANKNIFTY" || analysis.symbol === "SENSEX" ? 50 : 25}" value="${analysis.targetSpot}" oninput="onAnalyzerTargetSpotChange(this.value)" style="width:100%; cursor:pointer;">
                  </div>
                  <div class="sb-slider-card">
                    <div class="sb-slider-head">
                      <span>Target Date: <strong id="analyzerTargetDteVal" style="color:#2563eb;">${analysis.targetDte}D to expiry</strong></span>
                      <button type="button" onclick="resetAnalyzerTargetDte()" style="border:none; background:none; color:#2563eb; font-size:11px; font-weight:700; cursor:pointer;">Reset</button>
                    </div>
                    <input type="range" id="analyzerTargetDteSlider" min="0" max="${_analyzerState.maxDte}" step="1" value="${analysis.targetDte}" oninput="onAnalyzerTargetDteChange(this.value)" style="width:100%; cursor:pointer;">
                  </div>
                </div>
              `));

    bodyHtml = `
      <div class="sb-analyzer-shell">
        <div class="sb-analyzer-left">
          <div class="sb-panel-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <div>
                <div style="font-size:14px; font-weight:800; color:#0f172a;">${escapePlanHtml(analysis.symbol)} ${analysis.spot.toFixed(2)} <span style="font-size:12px; color:${analysis.spotChange >= 0 ? "#059669" : "#dc2626"};">${analysis.spotChangePct >= 0 ? "+" : ""}${analysis.spotChangePct}%</span></div>
                <div style="font-size:11px; color:#64748b; margin-top:2px;">${escapePlanHtml(trade.tradeName || trade.strategy || "3-Strike Basket")}</div>
              </div>
              <span style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:3px 9px; border-radius:6px; font-size:11px; font-weight:700;">${escapePlanHtml(expText)}</span>
            </div>

            <div class="sb-pnl-strip">
              <div>
                <div class="sb-pnl-strip-lbl">Total Booked</div>
                <div class="sb-pnl-strip-val" style="color:${analysis.totalBooked >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(analysis.totalBooked)}</div>
              </div>
              <div>
                <div class="sb-pnl-strip-lbl">Total Unbooked</div>
                <div class="sb-pnl-strip-val" style="color:${analysis.totalUnbooked >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(analysis.totalUnbooked)}</div>
              </div>
              <div>
                <div class="sb-pnl-strip-lbl">Total P&amp;L</div>
                <div class="sb-pnl-strip-val" style="color:${analysis.totalPnl >= 0 ? "#059669" : "#dc2626"};">${formatSignedInr(analysis.totalPnl)}</div>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${legCardsHtml}
          </div>

          <div class="sb-panel-card" style="background:#f8fafc;">
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
              <span style="color:#64748b; font-weight:600;">Capital Needed (${capSub})</span>
              <strong style="color:#0f172a;">${capTxt}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:12px;">
              <span style="color:#64748b; font-weight:600;">Return on Capital</span>
              <strong style="color:${analysis.totalPnl >= 0 ? "#059669" : "#dc2626"};">${analysis.capitalNeeded > 0 ? `${analysis.totalPnl >= 0 ? "+" : ""}${((analysis.totalPnl / analysis.capitalNeeded) * 100).toFixed(2)}%` : "--"}</strong>
            </div>
          </div>
        </div>

        <div class="sb-analyzer-right">
          <div class="sb-metrics-grid">
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Profit Left</div>
              <div class="sb-metric-val" style="color:${!isLive ? "#475569" : "#059669"};">${profitLeftStr}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Loss Left</div>
              <div class="sb-metric-val" style="color:${analysis.maxLossUnlimited ? "#dc2626" : "#334155"};">${lossLeftStr}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Max Profit</div>
              <div class="sb-metric-val" style="color:#059669;">${maxProfitStr}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Max Loss</div>
              <div class="sb-metric-val" style="color:${analysis.maxLossUnlimited ? "#dc2626" : "#dc2626"};">${maxLossStr}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:3px 4px;">
                <span>Breakeven</span>
                <span style="display:inline-flex; gap:3px; flex-shrink:0;">
                  <button type="button" onclick="setAnalyzerBreakevenMode('target')" style="border:1px solid #cbd5e1; background:${_analyzerState.breakevenMode === "target" ? "#2563eb" : "#fff"}; color:${_analyzerState.breakevenMode === "target" ? "#fff" : "#475569"}; border-radius:4px; font-size:8.5px; line-height:1.1; padding:1px 4px; cursor:pointer;">Tgt</button>
                  <button type="button" onclick="setAnalyzerBreakevenMode('expiry')" style="border:1px solid #cbd5e1; background:${_analyzerState.breakevenMode === "expiry" ? "#2563eb" : "#fff"}; color:${_analyzerState.breakevenMode === "expiry" ? "#fff" : "#475569"}; border-radius:4px; font-size:8.5px; line-height:1.1; padding:1px 4px; cursor:pointer;">Exp</button>
                </span>
              </div>
              <div class="sb-metric-val" id="analyzerBreakevenValue" style="font-size:12px;">${breakevenStr}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Reward / Risk</div>
              <div class="sb-metric-val">${analysis.rewardRisk}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">POP</div>
              <div class="sb-metric-val" style="color:#059669;">${analysis.popPct}%</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Time Value</div>
              <div class="sb-metric-val">${formatSignedInr(analysis.timeValue)}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Intrinsic Value</div>
              <div class="sb-metric-val">${formatSignedInr(analysis.intrinsicValue)}</div>
            </div>
            <div class="sb-metric-cell">
              <div class="sb-metric-lbl">Funds / Margin</div>
              <div class="sb-metric-val" style="color:#1d4ed8;">${capTxt}</div>
            </div>
          </div>

          <div class="sb-panel-card">
            <div class="sb-subtab-bar">
              <div class="sb-subtab-group">
                <button type="button" class="sb-subtab-btn ${_analyzerState.subTab === "payoff" ? "active" : ""}" onclick="switchAnalyzerSubTab('payoff')">📈 Payoff Graph</button>
                <button type="button" class="sb-subtab-btn ${_analyzerState.subTab === "payoffTable" ? "active" : ""}" onclick="switchAnalyzerSubTab('payoffTable')">📋 Payoff Table</button>
                <button type="button" class="sb-subtab-btn ${_analyzerState.subTab === "pnlTable" ? "active" : ""}" onclick="switchAnalyzerSubTab('pnlTable')">📅 P&amp;L Table (Day-by-Day)</button>
                <button type="button" class="sb-subtab-btn ${_analyzerState.subTab === "greeks" ? "active" : ""}" onclick="switchAnalyzerSubTab('greeks')">⚡ Greeks</button>
              </div>
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <label style="display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:600; color:#334155; cursor:pointer;">
                  <input type="checkbox" ${_analyzerState.addBookedPnl ? "checked" : ""} onchange="toggleAnalyzerBookedPnl(this.checked)">
                  <span>Add Booked P&amp;L</span>
                </label>
                ${_analyzerState.subTab === "payoff" ? `<button type="button" class="btn-export" style="padding:3px 9px; font-size:11px;" onclick="toggleAnalyzerZoom()">🔍 ${_analyzerState.zoomLevel > 0 ? "Reset Zoom" : "Zoom Out"}</button>` : ""}
              </div>
            </div>
            <div style="margin-top:10px;">
              ${subTabContent}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (typeof document !== "undefined" && document.body) {
    let overlay = document.getElementById("commonTradeDetailModalOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "commonTradeDetailModalOverlay";
      overlay.style.cssText = "display:none; position:fixed; inset:0; background:rgba(15,23,42,0.62); backdrop-filter:blur(3px); z-index:9999; align-items:center; justify-content:center; padding:16px;";
      overlay.addEventListener("click", (ev) => {
        if (ev.target === overlay) closeTradeDetailByIdModal();
      });
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = `
      <div style="background:#f8fafc; border-radius:14px; max-width:${canSeeFull ? "1120px" : "780px"}; width:100%; max-height:92vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 20px 50px rgba(15,23,42,0.28); border:1px solid #cbd5e1;">
        <div style="padding:13px 18px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; gap:10px; background:#ffffff;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="background:#1d4ed8; color:#ffffff; font-weight:700; font-size:13px; padding:4px 11px; border-radius:7px;">${escapePlanHtml(commonId)}</span>
            <span class="${isLive ? "badge-status-live" : "badge-status-closed"}">${isLive ? '<span class="live-pulse-dot"></span> ACTIVE DRAFT' : "CLOSED DRAFT"}</span>
            <span style="font-size:15px; font-weight:700; color:#0f172a;">${escapePlanHtml(trade.index || "NIFTY")} &bull; ${escapePlanHtml(trade.strategy || "LiveIPO Pro")}</span>
            <span style="font-size:12px; font-weight:700; color:${canSeeFull ? (totalProfit >= 0 ? "#059669" : "#dc2626") : "#b45309"}; background:#f8fafc; border:1px solid #e2e8f0; border-radius:999px; padding:2px 10px;">${canSeeFull ? `P&L: ${pnlText}` : "🔒 Locked"}</span>
          </div>
          <button type="button" onclick="closeTradeDetailByIdModal()" style="border:none; background:none; font-size:20px; color:#64748b; cursor:pointer; line-height:1;">✕</button>
        </div>
        <div style="padding:14px 16px; overflow-y:auto; flex:1;">
          ${bodyHtml}
        </div>
        <div style="padding:12px 18px; border-top:1px solid #e2e8f0; background:#ffffff; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">${footerActionsHtml}</div>
          <button type="button" class="btn-export" onclick="closeTradeDetailByIdModal()">Close</button>
        </div>
      </div>
    `;
    overlay.style.display = "flex";
    if (canSeeFull && analysis && _analyzerState.subTab === "payoff") {
      attachAnalyzerCanvasListeners();
      updateAnalyzerDynamicViews(tradeForCalc);
    }
  }
  return trade;
}

function lookupAndOpenTradeById(inputId) {
  const inp = document.getElementById(inputId);
  const val = inp ? inp.value.trim() : "";
  if (!val) {
    if (typeof showToast === "function") showToast("ℹ️ Search કરવા માટે Trade ID (દા.ત. TRD-101) લખો.");
    return null;
  }
  return openTradeDetailByIdModal(val);
}

if (typeof window !== "undefined") {
  window.getCommonTradeId = getCommonTradeId;
  window.deriveNumericNoFromTradeId = deriveNumericNoFromTradeId;
  window.getNextCommonTradeId = getNextCommonTradeId;
  window.findMultiStrikeTradeById = findMultiStrikeTradeById;
  window.isTradeExecutedInMap = isTradeExecutedInMap;
  window.getEffectiveTradeDayHistory = getEffectiveTradeDayHistory;
  window.upsertAutoDailySnapshotForTrade = upsertAutoDailySnapshotForTrade;
  window.captureLiveTradeDaySnapshot = captureLiveTradeDaySnapshot;
  window.deleteTradeDayActivityRow = deleteTradeDayActivityRow;
  window.switchAnalyzerSubTab = switchAnalyzerSubTab;
  window.toggleAnalyzerLegEnabled = toggleAnalyzerLegEnabled;
  window.onAnalyzerTargetSpotChange = onAnalyzerTargetSpotChange;
  window.stepAnalyzerTargetSpot = stepAnalyzerTargetSpot;
  window.resetAnalyzerTargetSpot = resetAnalyzerTargetSpot;
  window.onAnalyzerTargetDteChange = onAnalyzerTargetDteChange;
  window.resetAnalyzerTargetDte = resetAnalyzerTargetDte;
  window.toggleAnalyzerZoom = toggleAnalyzerZoom;
  window.toggleAnalyzerBookedPnl = toggleAnalyzerBookedPnl;
  window.setAnalyzerBreakevenMode = setAnalyzerBreakevenMode;
  window.openTradeDetailByIdModal = openTradeDetailByIdModal;
  window.closeTradeDetailByIdModal = closeTradeDetailByIdModal;
  window.lookupAndOpenTradeById = lookupAndOpenTradeById;
  window.setGlobalPnlScope = setGlobalPnlScope;
  window.setTradeHistoryScope = setTradeHistoryScope;
  window.setUserTradeExecution = setUserTradeExecution;
  window.toggleUserTradeExecution = toggleUserTradeExecution;
  window.buildTradeExecutionToggleHtml = buildTradeExecutionToggleHtml;
  window.isTradeExecutedByUser = isTradeExecutedByUser;
  window.getUserExecutedTradesMap = getUserExecutedTradesMap;
}

async function syncUserSubscriptionFromCloud() {
  const user = getCurrentUser();
  if (!user || !user.email || !_workerSubscriptionSyncEnabled) return;
  try {
    const email = String(user.email).trim().toLowerCase();
    if (isLifetimeOwnerEmail(email)) return;
    const res = await fetch(`${AUTH_WORKER_URL}/subscription/status?email=${encodeURIComponent(email)}&_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok" || !json.subscription) return;

    const sub = json.subscription;
    const userData = getUserIsolatedData(email);
    if (sub.subscriptionVerified && sub.expiryDate) {
      const nextTgLink = sub.telegramInviteLink || "";
      const nextTgStatus = sub.telegramInviteStatus || "NOT_ISSUED";
      const nextTgAlerts = Boolean(sub.telegramAlertsEnabled);
      const nextTgBotUser = sub.telegramBotUsername || "";
      const changed =
        !userData.subscriptionVerified ||
        userData.expiryDate !== sub.expiryDate ||
        userData.plan !== sub.plan ||
        userData.planId !== sub.planId ||
        userData.status !== sub.status ||
        (userData.telegramInviteLink || "") !== nextTgLink ||
        (userData.telegramInviteStatus || "NOT_ISSUED") !== nextTgStatus ||
        (userData.telegramUsername || "") !== (sub.telegramUsername || "") ||
        Boolean(userData.telegramAlertsEnabled) !== nextTgAlerts ||
        (userData.telegramBotUsername || "") !== nextTgBotUser;
      if (changed) {
        userData.subscriptionVerified = true;
        userData.plan = sub.plan || userData.plan;
        userData.planId = sub.planId || "basic";
        userData.startDate = sub.startDate || userData.startDate || getTodayIstIso();
        userData.expiryDate = sub.expiryDate;
        userData.verifiedInvoiceId = sub.verifiedInvoiceId || userData.verifiedInvoiceId || "";
        userData.status = sub.status || (sub.isPremium ? "ACTIVE" : "EXPIRED");
        userData.telegramInviteLink = nextTgLink;
        userData.telegramInviteStatus = nextTgStatus;
        userData.telegramUsername = sub.telegramUsername || "";
        userData.telegramJoinedAt = sub.telegramJoinedAt || "";
        userData.telegramBotUsername = nextTgBotUser;
        userData.telegramAlertsEnabled = nextTgAlerts;
        saveUserIsolatedData(email, userData);
        renderAuthUI();
        loadDashboardData();
      }
    } else if (sub.mode === "FREE_USER" && userData.subscriptionVerified && !userData.payments.some(p => String(p.status || "").toUpperCase() === "PAID")) {
      userData.subscriptionVerified = false;
      userData.plan = "Free Plan";
      userData.planId = "free";
      userData.expiryDate = "";
      userData.status = "FREE";
      saveUserIsolatedData(email, userData);
      renderAuthUI();
      loadDashboardData();
    }
  } catch (e) {}
}

function areBasketLegsMetadataSame(aLegs, bLegs) {
  if (!Array.isArray(aLegs) || !Array.isArray(bLegs) || aLegs.length !== bLegs.length) return false;
  return aLegs.every((a, idx) => {
    const b = bLegs[idx];
    if (!a || !b) return false;
    return String(a.tradeId || "") === String(b.tradeId || "") &&
      String(a.strike || "") === String(b.strike || "") &&
      String(a.type || "").toUpperCase() === String(b.type || "").toUpperCase() &&
      String(a.action || "").toUpperCase() === String(b.action || "").toUpperCase() &&
      Number(a.lots || 1) === Number(b.lots || 1) &&
      Number(a.entry || 0) === Number(b.entry || 0);
  });
}

function mergeCloudPublishedTrades(localTrades, cloudTrades) {
  const localMap = new Map();
  if (Array.isArray(localTrades)) {
    localTrades.forEach(t => {
      if (t) {
        const cid = getCommonTradeId(t);
        if (cid) localMap.set(cid, t);
        if (t.tradeNo !== undefined) localMap.set(String(t.tradeNo), t);
      }
    });
  }
  return cloudTrades.map(cTrade => {
    if (!cTrade) return cTrade;
    const cId = getCommonTradeId(cTrade);
    if (!cTrade.tradeId && cId) cTrade.tradeId = cId;
    const lTrade = (cId && localMap.get(cId)) || localMap.get(String(cTrade.tradeNo));
    const isCloudLive = String(cTrade.status || "").toUpperCase() === "LIVE";
    const isLocalLive = lTrade && String(lTrade.status || "").toUpperCase() === "LIVE";
    if (
      lTrade &&
      isCloudLive &&
      isLocalLive &&
      lTrade._upstoxSynced === true &&
      getCommonTradeId(lTrade) === cId &&
      String(lTrade.expiry || "") === String(cTrade.expiry || "") &&
      String(lTrade.index || "") === String(cTrade.index || "") &&
      String(lTrade.strategy || "") === String(cTrade.strategy || "") &&
      Boolean(lTrade.editedManually) === Boolean(cTrade.editedManually) &&
      areBasketLegsMetadataSame(lTrade.legs, cTrade.legs)
    ) {
      return {
        ...cTrade,
        _upstoxSynced: true,
        totalProfit: lTrade.totalProfit,
        legs: cTrade.legs.map((leg, idx) => ({
          ...leg,
          ltp: lTrade.legs[idx].ltp,
          netPnl: lTrade.legs[idx].netPnl
        }))
      };
    }
    return cTrade;
  });
}

function applyCloudTradesSnapshot(cloudTrades, tradesInitialized) {
  if (!Array.isArray(cloudTrades)) return false;
  if (Date.now() < _cloudTradesWriteLockUntil) return false;
  if (!tradesInitialized && cloudTrades.length === 0) return false;

  const currentRaw = localStorage.getItem("liveipo_multistrike_trades") || "";
  let localTrades = [];
  try {
    if (currentRaw) localTrades = JSON.parse(currentRaw) || [];
  } catch (_) {}

  const mergedTrades = mergeCloudPublishedTrades(localTrades, cloudTrades);
  const nextRaw = JSON.stringify(mergedTrades);
  if (currentRaw !== nextRaw) {
    localStorage.setItem("liveipo_multistrike_trades", nextRaw);
    if (window.OCEngine && typeof window.OCEngine.syncLiveTradeChains === "function") {
      window.OCEngine.syncLiveTradeChains();
    }
    if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
    if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
    if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
    if (typeof loadDashboardData === "function" && document.getElementById("dashClosedPnlVal")) loadDashboardData();
    return true;
  }
  return false;
}

function applyCloudPlansAndUpiSnapshot(plans, upiConfig, plansUpdatedAt) {
  if (Date.now() < _cloudPlansWriteLockUntil) return false;
  let anyChanged = false;
  if (plans && typeof plans === "object" && !Array.isArray(plans) && Object.keys(plans).length > 0) {
    const localRaw = localStorage.getItem("liveipo_plans_config");
    const nextRaw = JSON.stringify(plans);
    if (localRaw !== nextRaw) {
      localStorage.setItem("liveipo_plans_config", nextRaw);
      if (plansUpdatedAt > 0) localStorage.setItem("liveipo_plans_config_updated_at", String(plansUpdatedAt));
      anyChanged = true;
    }
  }
  if (upiConfig && typeof upiConfig === "object" && upiConfig.upiId) {
    const cleanUpi = {
      upiId: String(upiConfig.upiId).trim(),
      payeeName: String(upiConfig.payeeName || "LiveIPO Option Selling").trim()
    };
    const localUpiRaw = localStorage.getItem("liveipo_upi_config");
    const nextUpiRaw = JSON.stringify(cleanUpi);
    if (localUpiRaw !== nextUpiRaw) {
      localStorage.setItem("liveipo_upi_config", nextUpiRaw);
      anyChanged = true;
    }
  }
  if (anyChanged) {
    syncFrontendPlanCards();
    if (typeof loadAdminUpiAndPlans === "function") loadAdminUpiAndPlans();
    if (typeof renderSubscriptionTab === "function") {
      const user = getCurrentUser();
      renderSubscriptionTab(user ? getUserIsolatedData(user.email) : { plan: "Free", trades: [], payments: [] });
    }
  }
  return anyChanged;
}

function applyCloudStrategySnapshot(strategies, sharedTrades) {
  if (Date.now() < _cloudStrategyWriteLockUntil) return false;
  let changed = false;
  if (Array.isArray(strategies) && strategies.length > 0) {
    const prevRaw = localStorage.getItem("liveipo_multileg_strategies") || "";
    const nextRaw = JSON.stringify(strategies);
    if (prevRaw !== nextRaw) {
      localStorage.setItem("liveipo_multileg_strategies", nextRaw);
      if (typeof loadMultiLegStrategyAdmin === "function") loadMultiLegStrategyAdmin();
      if (typeof renderSensibullInterface === "function") {
        renderSensibullInterface("sensibullDashboardContainer");
        renderSensibullInterface("sensibullTradeHistoryContainer");
      }
      changed = true;
    }
  }
  if (Array.isArray(sharedTrades)) {
    const prevShared = localStorage.getItem("liveipo_shared_trades") || "";
    const nextShared = JSON.stringify(sharedTrades);
    if (prevShared !== nextShared) {
      localStorage.setItem("liveipo_shared_trades", nextShared);
      if (typeof renderTradeTable === "function") renderTradeTable(sharedTrades);
      changed = true;
    }
  }
  return changed;
}

async function pullCloudStateBundle(forceToast) {
  if (_cloudBundlePullInFlight && !forceToast) return _cloudBundlePullInFlight;
  const reqPromise = (async () => {
    try {
      const res = await fetch(`${AUTH_WORKER_URL}/state/pull?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) {
        // Backward compatibility if Worker lacks /state/pull
        await Promise.all([syncPublishedTradesFromCloud(), syncPlansFromCloud()]);
        return false;
      }
      const json = await res.json();
      if (!json || json.status !== "ok") return false;

      applyCloudTradesSnapshot(json.trades, Boolean(json.tradesInitialized));
      applyCloudPlansAndUpiSnapshot(json.plans, json.upiConfig, Number(json.plansUpdatedAt || 0));
      applyCloudStrategySnapshot(json.strategies, json.sharedTrades);

      const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      _lastCloudSyncLabel = nowStr;
      const pill = document.getElementById("frontendCloudSyncStamp");
      if (pill) pill.textContent = `☁️ Cloud Synced ${nowStr}`;

      if (forceToast && typeof showToast === "function") {
        showToast("✓ Latest cloud data synced across devices!");
      }
      return true;
    } catch (e) {
      return false;
    } finally {
      _cloudBundlePullInFlight = null;
    }
  })();
  _cloudBundlePullInFlight = reqPromise;
  return reqPromise;
}

async function syncPublishedTradesFromCloud() {
  if (!_workerTradesSyncEnabled) return;
  try {
    const res = await fetch(`${AUTH_WORKER_URL}/trades/list?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok" || !Array.isArray(json.trades)) return;
    applyCloudTradesSnapshot(json.trades, json.initialized !== undefined ? Boolean(json.initialized) : json.trades.length > 0);
  } catch (e) {}
}

async function syncPlansFromCloud() {
  if (!_workerPlansSyncEnabled) return;
  try {
    const res = await fetch(`${AUTH_WORKER_URL}/plans/list?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok") return;
    applyCloudPlansAndUpiSnapshot(json.plans, json.upiConfig, Number(json.updatedAt || 0));
  } catch (e) {}
}

async function syncUserPaymentsFromCloud() {
  const user = getCurrentUser();
  if (!user || !user.email || !_workerPaymentSyncEnabled) return;
  try {
    const res = await fetch(`${AUTH_WORKER_URL}/payments/my?email=${encodeURIComponent(user.email)}&_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok" || !Array.isArray(json.payments)) return;

    const userData = getUserIsolatedData(user.email);
    let changed = false;
    json.payments.forEach(cloudP => {
      const localIdx = (userData.payments || []).findIndex(lp => lp.invoiceId === cloudP.invoiceId);
      if (localIdx >= 0) {
        if (userData.payments[localIdx].status !== cloudP.status || cloudP.confirmationMessage !== userData.payments[localIdx].confirmationMessage) {
          userData.payments[localIdx] = { ...userData.payments[localIdx], ...cloudP };
          changed = true;
        }
      } else {
        userData.payments.unshift(cloudP);
        changed = true;
      }
      if (cloudP.status === "PAID" && cloudP.newExpiryDate) {
        if (!userData.expiryDate || cloudP.newExpiryDate >= userData.expiryDate || !userData.subscriptionVerified) {
          userData.subscriptionVerified = true;
          userData.verifiedInvoiceId = cloudP.invoiceId || userData.verifiedInvoiceId || "";
          userData.startDate = userData.startDate || cloudP.date || getTodayIstIso();
          userData.expiryDate = cloudP.newExpiryDate;
          userData.plan = cloudP.planName || userData.plan;
          userData.planId = cloudP.planId || (userData.planId !== "free" ? userData.planId : "basic");
          userData.status = getTodayIstIso() > cloudP.newExpiryDate ? "EXPIRED" : "ACTIVE";
          changed = true;
        }
      }
    });
    if (changed) {
      saveUserIsolatedData(user.email, userData);
      renderAuthUI();
      loadDashboardData();
    }
  } catch (e) {}
}

function completeAuthSession(userObj, welcomeMessage) {
  currentUser = { ...userObj, email: String(userObj.email || "").trim().toLowerCase() };
  localStorage.setItem("live_ipo_current_user", JSON.stringify(currentUser));
  const isoData = getUserIsolatedData(currentUser.email);
  syncUserToGlobalDB(currentUser.email, isoData);
  closeAuthModal();
  renderAuthUI();
  loadDashboardData();
  if (_workerPaymentSyncEnabled) syncUserPaymentsFromCloud();
  if (_workerSubscriptionSyncEnabled) syncUserSubscriptionFromCloud();
  if (_workerUserTradesSyncEnabled) syncUserExecutedTradesFromCloud();
  showToast(welcomeMessage || `✓ Welcome ${currentUser.name}! Logged in via ${currentUser.provider || "Email"}.`);

  if (window._pendingPlanAfterAuth) {
    const planKeyToOpen = window._pendingPlanAfterAuth;
    window._pendingPlanAfterAuth = "";
    setTimeout(() => startPlanSubscription(planKeyToOpen), 150);
  }
}

// Google Sign-In Callback Handler
window.handleGoogleSignIn = function(response) {
  if (!response || !response.credential) return;
  const payload = parseJwt(response.credential);
  if (payload) {
    const userObj = {
      id: payload.sub,
      name: payload.name || payload.given_name || "User",
      email: String(payload.email || "").toLowerCase(),
      picture: payload.picture || "",
      provider: "Google"
    };
    if (_workerAuthEnabled) {
      fetch(`${AUTH_WORKER_URL}/auth/oauth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userObj)
      }).catch(() => {});
    }
    completeAuthSession(userObj, `✓ Welcome ${userObj.name}! Signed in with Google.`);
  }
};

function switchAuthMode(mode) {
  currentAuthMode = mode === "register" ? "register" : "login";
  const loginTab = document.getElementById("authTabLogin");
  const regTab = document.getElementById("authTabRegister");
  const nameGroup = document.getElementById("authNameGroup");
  const submitText = document.getElementById("authSubmitBtnText");
  const passInput = document.getElementById("authPasswordInput");

  if (loginTab) loginTab.classList.toggle("active", currentAuthMode === "login");
  if (regTab) regTab.classList.toggle("active", currentAuthMode === "register");
  if (nameGroup) nameGroup.style.display = currentAuthMode === "register" ? "block" : "none";
  if (submitText) {
    submitText.textContent = currentAuthMode === "register"
      ? "Create Account & Login"
      : "Login with Email / iCloud";
  }
  if (passInput) {
    passInput.setAttribute("autocomplete", currentAuthMode === "register" ? "new-password" : "current-password");
  }
  clearAuthFormError();
}

function applyAuthDomainHint(domainSuffix) {
  const emailInput = document.getElementById("authEmailInput");
  if (!emailInput) return;
  const val = emailInput.value.trim();
  clearAuthFormError();

  if (!val) {
    emailInput.value = domainSuffix;
    emailInput.focus();
    try {
      emailInput.setSelectionRange(0, 0);
    } catch (e) {}
    return;
  }

  const localPart = val.includes("@") ? val.split("@")[0] : val;
  if (!localPart) {
    emailInput.value = domainSuffix;
    emailInput.focus();
    try {
      emailInput.setSelectionRange(0, 0);
    } catch (e) {}
    return;
  }

  emailInput.value = `${localPart}${domainSuffix}`;
  const passInput = document.getElementById("authPasswordInput");
  if (passInput) passInput.focus();
}

function toggleAuthPasswordVisibility() {
  const passInput = document.getElementById("authPasswordInput");
  const toggleBtn = document.getElementById("authPassToggleBtn");
  if (!passInput) return;
  const isPass = passInput.type === "password";
  passInput.type = isPass ? "text" : "password";
  if (toggleBtn) {
    toggleBtn.textContent = isPass ? "🙈" : "👁";
    toggleBtn.title = isPass ? "Hide Password" : "Show Password";
  }
}

function showAuthFormError(msg) {
  const el = document.getElementById("authFormError");
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
}

function clearAuthFormError() {
  const el = document.getElementById("authFormError");
  if (!el) return;
  el.textContent = "";
  el.style.display = "none";
}

function triggerGoogleSignIn() {
  clearAuthFormError();
  if (window.google && google.accounts && google.accounts.id) {
    try {
      google.accounts.id.prompt((notification) => {
        if (notification && (notification.isNotDisplayed() || notification.isSkippedMoment())) {
          showAuthFormError("Google One-Tap popup was blocked or origin not authorized. Use the Google button above or sign in below with any Gmail / iCloud / Email.");
        }
      });
      return;
    } catch (e) {}
  }
  showAuthFormError("Google Sign-In SDK did not load in this browser context. You can log in directly below using your Gmail, Apple (@icloud.com), or any Email.");
}

function triggerAppleOAuthSignIn() {
  if (!APPLE_CLIENT_ID || !window.AppleID || !AppleID.auth) {
    applyAuthDomainHint("@icloud.com");
    showAuthFormError("Official Apple OAuth requires an Apple Services ID. Meanwhile, enter your @icloud.com or @me.com email below to sign in.");
    return;
  }
  AppleID.auth.signIn().then((res) => {
    const token = res && res.authorization && res.authorization.id_token;
    const payload = token ? parseJwt(token) : null;
    if (payload && payload.email) {
      const email = String(payload.email).toLowerCase();
      const fullName = res.user && res.user.name
        ? `${res.user.name.firstName || ""} ${res.user.name.lastName || ""}`.trim()
        : email.split("@")[0];
      completeAuthSession({
        id: payload.sub || `apple_${Date.now()}`,
        name: fullName || "Apple User",
        email,
        picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName || email)}`,
        provider: "Apple ID"
      }, `✓ Welcome ${fullName || email}! Signed in with Apple.`);
    }
  }).catch(() => {
    showAuthFormError("Apple Sign-In was cancelled or failed.");
  });
}

async function submitEmailAuth(event) {
  if (event) event.preventDefault();
  clearAuthFormError();

  const nameInput = document.getElementById("authFullNameInput");
  const emailInput = document.getElementById("authEmailInput");
  const passInput = document.getElementById("authPasswordInput");

  const email = emailInput ? emailInput.value.trim().toLowerCase() : "";
  const password = passInput ? passInput.value : "";
  const fullNameRaw = nameInput ? nameInput.value.trim() : "";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    showAuthFormError("Please enter a valid email address (e.g. name@icloud.com, name@yahoo.com, name@gmail.com).");
    if (emailInput) emailInput.focus();
    return;
  }
  if (!password || password.length < 4) {
    showAuthFormError("Password must be at least 4 characters.");
    if (passInput) passInput.focus();
    return;
  }

  const providerLabel = detectAuthProvider(email);
  const passwordHash = await hashAuthPassword(email, password);
  const derivedName = fullNameRaw || email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  // If upgraded Cloudflare Worker auth endpoint is active, authenticate across cloud KV too
  if (_workerAuthEnabled) {
    try {
      const endpoint = currentAuthMode === "register" ? "/auth/register" : "/auth/login";
      const res = await fetch(`${AUTH_WORKER_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: derivedName,
          provider: providerLabel,
          passwordHash
        })
      });
      const data = await res.json();
      if (!res.ok || data.status !== "ok") {
        showAuthFormError(data.error || "Authentication failed. Please check your details.");
        return;
      }
      const userObj = {
        id: data.user.id || `usr_${email}`,
        name: data.user.name || derivedName,
        email,
        picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.user.name || derivedName)}`,
        provider: data.user.provider || providerLabel
      };
      completeAuthSession(userObj, `✓ Welcome ${userObj.name}! Logged in via ${userObj.provider}.`);
      return;
    } catch (err) {
      // Fall back cleanly to local storage store if offline
    }
  }

  const accounts = getLocalAuthAccounts();
  if (currentAuthMode === "register") {
    if (accounts[email]) {
      showAuthFormError("Account already exists for this email. Please click 'Login' above and enter your password.");
      return;
    }
    const newAccount = {
      id: `usr_${Date.now().toString(36)}`,
      email,
      name: derivedName,
      provider: providerLabel,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    accounts[email] = newAccount;
    saveLocalAuthAccounts(accounts);

    completeAuthSession({
      id: newAccount.id,
      name: newAccount.name,
      email,
      picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(newAccount.name)}`,
      provider: providerLabel
    }, `✓ Account created! Welcome ${newAccount.name} (${providerLabel}).`);
    return;
  }

  const existing = accounts[email];
  if (!existing) {
    showAuthFormError("No account found for this email yet. Click 'Create Account' tab above to register in 5 seconds.");
    return;
  }
  if (existing.passwordHash !== passwordHash) {
    showAuthFormError("Incorrect password. Please try again.");
    if (passInput) passInput.focus();
    return;
  }

  completeAuthSession({
    id: existing.id || `usr_${email}`,
    name: existing.name || derivedName,
    email,
    picture: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(existing.name || derivedName)}`,
    provider: existing.provider || providerLabel
  }, `✓ Welcome back ${existing.name || derivedName}!`);
}

function logoutUser() {
  localStorage.removeItem("live_ipo_current_user");
  currentUser = null;
  if (window.google && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
  }
  renderAuthUI();
  loadDashboardData();
  showToast("Logged out successfully.");
}

function renderAuthUI() {
  currentUser = getCurrentUser();
  const ctx = getUserAccessContext();
  if (typeof checkAndEnforceTermsGate === "function") checkAndEnforceTermsGate();
  const loginBtn = document.getElementById("headerLoginBtn");
  const userProfile = document.getElementById("headerUserProfile");
  const sidebarUser = document.getElementById("sidebarUserWidget");
  const accessPill = document.getElementById("userAccessPill");

  if (currentUser && ctx.isLoggedIn) {
    if (loginBtn) loginBtn.style.display = "none";
    if (userProfile) {
      userProfile.style.display = "flex";
      document.getElementById("userAvatarImg").src = currentUser.picture || "https://api.dicebear.com/7.x/bottts/svg?seed=" + encodeURIComponent(currentUser.name);
      document.getElementById("userNameText").textContent = ctx.name;
      const emailEl = document.getElementById("userEmailText");
      if (emailEl) emailEl.textContent = ctx.email;
      if (accessPill) {
        if (ctx.isLifetime) {
          accessPill.textContent = "👑 Lifetime Owner";
          accessPill.style.background = "linear-gradient(135deg, #fef3c7 0%, #dcfce7 100%)";
          accessPill.style.color = "#065f46";
          accessPill.style.borderColor = "#34d399";
        } else if (ctx.mode === "ACTIVE_SUBSCRIBER") {
          accessPill.textContent = `👑 ${ctx.plan}`;
          accessPill.style.background = "#dcfce7";
          accessPill.style.color = "#15803d";
          accessPill.style.borderColor = "#86efac";
        } else if (ctx.mode === "EXPIRED_SUBSCRIBER") {
          accessPill.textContent = "⚠️ Expired";
          accessPill.style.background = "#fee2e2";
          accessPill.style.color = "#dc2626";
          accessPill.style.borderColor = "#fca5a5";
        } else {
          accessPill.textContent = ctx.pendingPayment ? "⏳ Pending Verification" : "Free User";
          accessPill.style.background = ctx.pendingPayment ? "#fef3c7" : "#f1f5f9";
          accessPill.style.color = ctx.pendingPayment ? "#92400e" : "#475569";
          accessPill.style.borderColor = ctx.pendingPayment ? "#fcd34d" : "#cbd5e1";
        }
      }
    }
    if (sidebarUser) {
      sidebarUser.style.display = "flex";
      document.getElementById("sidebarAvatarImg").src = currentUser.picture || "https://api.dicebear.com/7.x/bottts/svg?seed=" + encodeURIComponent(currentUser.name);
      document.getElementById("sidebarUserName").textContent = ctx.name;
      const sEmail = document.getElementById("sidebarUserEmail");
      if (sEmail) sEmail.textContent = ctx.email;
      const sPlan = document.getElementById("sidebarUserPlan");
      if (sPlan) {
        sPlan.textContent = ctx.isLifetime
          ? "👑 Lifetime Owner"
          : (ctx.mode === "ACTIVE_SUBSCRIBER"
              ? `${ctx.plan} (${ctx.daysLeft}d Left)`
              : (ctx.mode === "EXPIRED_SUBSCRIBER" ? `${ctx.plan} • EXPIRED` : "Free Account"));
      }
    }
  } else {
    if (loginBtn) loginBtn.style.display = "flex";
    if (userProfile) userProfile.style.display = "none";
    if (sidebarUser) sidebarUser.style.display = "none";
  }
}

// ==========================================
// 4. MULTI-LEG STRATEGY & SENSIBULL RENDERING
// ==========================================
function getMultiLegStrategies() {
  try {
    const raw = localStorage.getItem("liveipo_multileg_strategies");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(DEFAULT_MULTILEG_STRATEGIES));
  return DEFAULT_MULTILEG_STRATEGIES;
}

function getAllTrades() {
  const stored = localStorage.getItem("liveipo_shared_trades");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {}
  }
  localStorage.setItem("liveipo_shared_trades", JSON.stringify(SEED_TRADES));
  return SEED_TRADES;
}

function renderSensibullInterface(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const strategies = getMultiLegStrategies();
  if (!strategies || strategies.length === 0) return;

  const strat = strategies[0]; // Active 3-Leg Ratio Put Spread
  const ctx = getUserAccessContext();
  const isSubscriber = ctx.isPremium;

  // IF NOT AN ACTIVE SUBSCRIBER: RENDER SHOWCASE & LOCKED TEASER WITHOUT LEAKING STRIKE DETAILS
  if (!isSubscriber) {
    const lockMsg = ctx.mode === "GUEST"
      ? "To access premium features and exclusive content, please login and purchase a subscription."
      : (ctx.mode === "EXPIRED_SUBSCRIBER"
          ? `Your ${ctx.plan} membership (${ctx.email}) expired on ${formatIsoDateToDmy(ctx.expiryDate)}. Renew your subscription to restore premium live access.`
          : `You are signed in as ${ctx.email} (Free Account). Buy a subscription to unlock live active strategies and premium downloads.`);
    const lockButtons = ctx.mode === "GUEST"
      ? `<button class="btn-unlock-gold" onclick="openAuthModal()">🔐 Login / Sign Up</button>
         <button class="btn-test-pass" onclick="switchTab('pricing')">👑 View Plans &amp; Pricing</button>`
      : `<button class="btn-unlock-gold" onclick="switchTab('pricing')">${ctx.mode === "EXPIRED_SUBSCRIBER" ? "🔄 Renew Subscription" : "💳 Buy Subscription"}</button>`;

    container.innerHTML = `
      <!-- Master Trader Verified Showcase -->
      <div class="master-showcase-panel">
        <div class="showcase-header">
          <div class="showcase-title-area">
            <h2>🏆 Master Option Seller Verified Track Record</h2>
            <p>Non-directional multi-strike option selling strategies with automated theta decay management & Greeks hedging.</p>
          </div>
          <span class="verified-master-badge">✓ 100% VERIFIED REALISED PERFORMANCE</span>
        </div>
      </div>

      <!-- Locked Active 3-Strike Live Trade Teaser -->
      <div class="locked-live-trade-wrapper">
        <div class="locked-background-preview">
          <div class="sensibull-wrapper">
            <div class="sensibull-header-banner">
              <div class="sensibull-underlying">
                <span class="underlying-badge">${strat.index} Live Strategy</span>
              </div>
              <span style="font-weight: 800; color: #10b981;">● LIVE IN MARKET (3 LEGS)</span>
            </div>
            <div class="sensibull-grid">
              <div class="sensibull-left">
                <div class="legs-list">
                  <div class="leg-card"><div class="leg-ident"><span class="leg-action-badge buy">BUY</span> 🔒 Locked Strike</div></div>
                  <div class="leg-card"><div class="leg-ident"><span class="leg-action-badge sell">SELL</span> 🔒 Locked Strike</div></div>
                  <div class="leg-card"><div class="leg-ident"><span class="leg-action-badge sell">SELL</span> 🔒 Locked Strike</div></div>
                </div>
              </div>
              <div class="sensibull-right">
                <div style="height: 180px; background: #e2e8f0; border-radius: 8px;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="locked-overlay-content">
          <div class="locked-icon-badge">🔒</div>
          <div class="locked-overlay-title">${ctx.mode === "EXPIRED_SUBSCRIBER" ? "Your Subscription Has Expired" : "Live Multi-Strike Signals Are Locked"}</div>
          <div class="locked-overlay-desc">${lockMsg}</div>
          <div class="locked-cta-btns">${lockButtons}</div>
        </div>
      </div>
    `;
    return;
  }

  // IF SUBSCRIBER: RENDER FULL UNLOCKED SENSIBULL DASHBOARD + SUBSCRIBER PERSONAL LOT CALCULATOR
  container.innerHTML = `
    <div class="sensibull-wrapper">
      <!-- Top Banner -->
      <div class="sensibull-header-banner">
        <div class="sensibull-underlying">
          <span style="font-size: 20px;">🔍</span>
          <span class="underlying-badge">${strat.index} ${strat.underlyingPrice.toFixed(2)}</span>
          <span class="underlying-change">${strat.underlyingChange}</span>
        </div>
        <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
          <span style="font-size: 12px; color: #10b981; font-weight: 800; background: #ecfdf5; padding: 4px 10px; border-radius: 20px; border: 1px solid #a7f3d0;">
            ● LIVE MASTER BROADCAST UNLOCKED
          </span>
          <button class="btn-export" style="font-size: 11px; padding: 4px 10px;" onclick="refreshLivePrices()">⚡ Refresh Live LTP</button>
        </div>
      </div>

      <!-- Main 2-Column Grid -->
      <div class="sensibull-grid">
        
        <!-- Left Column: 3 Strike Legs -->
        <div class="sensibull-left">
          <div class="expiry-chips">
            <button class="chip active">Show All</button>
            <button class="chip">${strat.expiry}</button>
          </div>

          <!-- Strategy Combined P&L Summary -->
          <div class="strategy-pnl-summary">
            <div class="summary-col">
              <div class="label">Total Booked</div>
              <div class="val">₹${strat.totalBooked}</div>
            </div>
            <div class="summary-col">
              <div class="label">Total Unbooked</div>
              <div class="val green">+₹${strat.totalUnbooked.toLocaleString("en-IN")}</div>
            </div>
            <div class="summary-col">
              <div class="label">Total P&L</div>
              <div class="val green">+₹${strat.totalPnl.toLocaleString("en-IN")}</div>
            </div>
          </div>

          <!-- Leg Items -->
          <div class="legs-list">
            ${strat.legs.map((leg, idx) => {
              const isProfit = leg.pnl >= 0;
              return `
                <div class="leg-card">
                  <div class="leg-top-row">
                    <div class="leg-ident">
                      <input type="checkbox" checked disabled>
                      <span class="leg-action-badge ${leg.action.toLowerCase()}">${leg.actionBadge}</span>
                      <span class="leg-instrument-name">${leg.instrument}</span>
                    </div>
                    <span style="font-size: 11px; color: #64748b;">⋮</span>
                  </div>

                  <div class="leg-stats-grid">
                    <div class="leg-stat-item">
                      <span class="l-lbl">Lots</span>
                      <span class="l-val">${leg.lots}</span>
                    </div>
                    <div class="leg-stat-item">
                      <span class="l-lbl">Avg Price</span>
                      <span class="l-val">₹${leg.avgPrice.toFixed(2)}</span>
                    </div>
                    <div class="leg-stat-item">
                      <span class="l-lbl">Live LTP</span>
                      <span class="l-val" style="color: #2563eb;">₹${leg.ltp.toFixed(2)}</span>
                    </div>
                  </div>

                  <div class="leg-pnl-row">
                    <span style="color: #64748b;">Booked: ₹${leg.booked}</span>
                    <span style="color: #64748b;">Unbooked: <strong style="color: ${isProfit ? '#10b981' : '#ef4444'}">${isProfit ? '+' : ''}₹${leg.unbooked.toLocaleString("en-IN")}</strong></span>
                    <span class="pnl-txt" style="color: ${isProfit ? '#10b981' : '#ef4444'}">
                      ${isProfit ? '+' : ''}₹${leg.pnl.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Right Column: Metrics, Payoff Chart & Day-by-Day Analysis -->
        <div class="sensibull-right">
          
          <!-- Metrics Bar -->
          <div class="strategy-metrics-panel">
            <div class="metric-item">
              <span class="m-lbl">Profit Left</span>
              <span class="m-val green">+₹${strat.metrics.profitLeft.toLocaleString("en-IN")} (${strat.metrics.profitLeftPct})</span>
            </div>
            <div class="metric-item">
              <span class="m-lbl">Max Profit</span>
              <span class="m-val green">+₹${strat.metrics.maxProfit.toLocaleString("en-IN")} (${strat.metrics.maxProfitPct})</span>
            </div>
            <div class="metric-item">
              <span class="m-lbl">POP (Prob. of Profit)</span>
              <span class="m-val green" style="font-weight: 900;">${strat.metrics.pop}</span>
            </div>
            <div class="metric-item">
              <span class="m-lbl">Breakeven</span>
              <span class="m-val">${strat.metrics.breakeven}</span>
            </div>
          </div>

          <!-- Sensibull Sub-Tabs -->
          <div class="sensibull-tabs-bar">
            <button class="s-tab-btn ${activeSensibullTab === 'payoff' ? 'active' : ''}" onclick="switchSensibullTab('payoff')">Payoff Graph</button>
            <button class="s-tab-btn ${activeSensibullTab === 'pnltable' ? 'active' : ''}" onclick="switchSensibullTab('pnltable')">P&L Table (Day-by-Day Theta)</button>
            <button class="s-tab-btn ${activeSensibullTab === 'greeks' ? 'active' : ''}" onclick="switchSensibullTab('greeks')">Greeks</button>
          </div>

          <!-- Sub-Tab 1: Payoff Graph Canvas -->
          <div id="sensibullSubTab_payoff" style="display: ${activeSensibullTab === 'payoff' ? 'block' : 'none'};">
            <div class="payoff-canvas-container">
              <canvas id="sensibullPayoffCanvas"></canvas>
            </div>

            <!-- Target & Date Sliders -->
            <div class="slider-control-row">
              <div class="slider-group">
                <span class="lbl">NIFTY Target: <strong id="valNiftyTarget">${currentSimulatedTargetNifty.toFixed(2)}</strong></span>
                <input type="range" min="24200" max="26200" step="25" value="${currentSimulatedTargetNifty}" oninput="onNiftyTargetSliderChange(this.value)">
              </div>
              <div class="slider-group">
                <span class="lbl">Days to Expiry: <strong id="valDaysToExpiry">${currentSimulatedDaysToExpiry} Days</strong></span>
                <input type="range" min="0" max="7" step="1" value="${currentSimulatedDaysToExpiry}" oninput="onDaysToExpirySliderChange(this.value)">
              </div>
            </div>
          </div>

          <!-- Sub-Tab 2: Day-by-Day Analysis Table -->
          <div id="sensibullSubTab_pnltable" style="display: ${activeSensibullTab === 'pnltable' ? 'block' : 'none'};">
            <div style="padding: 12px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 12px; font-size: 12px; color: #475569;">
              📅 <strong>Day-by-Day Theta Decay Table:</strong> Live daily tracking of strike prices, decay and cumulative net profit.
            </div>
            <div class="table-responsive">
              <table class="sensibull-daybyday-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>NIFTY Spot</th>
                    <th>25600 PE (1L B)</th>
                    <th>25350 PE (1L S)</th>
                    <th>25000 PE (3L S)</th>
                    <th>Day P&L</th>
                    <th>Total P&L</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${(strat.dayByDayHistory || []).map(row => {
                    const spotVal = (row.spot ?? row.niftySpot ?? 25607.20);
                    const p1Val = (row.p25050 ?? row.leg1Ltp ?? 0);
                    const p2Val = (row.p25350 ?? row.leg2Ltp ?? 0);
                    const p3Val = (row.p25600 ?? row.leg3Ltp ?? 0);
                    const dPnl = (row.dayPnl ?? row.unbookedPnl ?? 0);
                    const tPnl = (row.totalPnl ?? 0);
                    return `<tr>
                      <td><strong>${row.date || '-'}</strong></td>
                      <td>${typeof spotVal === 'number' ? spotVal.toFixed(2) : spotVal}</td>
                      <td>₹${typeof p1Val === 'number' ? p1Val.toFixed(2) : p1Val}</td>
                      <td>₹${typeof p2Val === 'number' ? p2Val.toFixed(2) : p2Val}</td>
                      <td>₹${typeof p3Val === 'number' ? p3Val.toFixed(2) : p3Val}</td>
                      <td style="color: ${dPnl >= 0 ? '#10b981' : '#ef4444'}; font-weight: 700;">
                        ${dPnl >= 0 ? '+' : ''}₹${dPnl.toLocaleString("en-IN")}
                      </td>
                      <td style="color: ${tPnl >= 0 ? '#10b981' : '#ef4444'}; font-weight: 800;">
                        ${tPnl >= 0 ? '+' : ''}₹${tPnl.toLocaleString("en-IN")}
                      </td>
                      <td><span style="font-size: 11px; font-weight: 700; color: #10b981;">${row.status || 'Active'}</span></td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Sub-Tab 3: Greeks -->
          <div id="sensibullSubTab_greeks" style="display: ${activeSensibullTab === 'greeks' ? 'block' : 'none'};">
            <div class="greeks-grid">
              <div class="greek-card">
                <span class="g-name">Delta (Δ)</span>
                <span class="g-val ${strat.greeks.delta >= 0 ? 'green' : 'red'}">${strat.greeks.delta}</span>
                <span class="g-sub">Neutral Directional Bias</span>
              </div>
              <div class="greek-card">
                <span class="g-name">Theta (Θ)</span>
                <span class="g-val green">+${strat.greeks.theta}</span>
                <span class="g-sub">Daily Time Decay Profit</span>
              </div>
              <div class="greek-card">
                <span class="g-name">Vega (ν)</span>
                <span class="g-val red">${strat.greeks.vega}</span>
                <span class="g-sub">Short Volatility</span>
              </div>
              <div class="greek-card">
                <span class="g-name">Gamma (Γ)</span>
                <span class="g-val">${strat.greeks.gamma}</span>
                <span class="g-sub">Controlled Acceleration</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- Subscriber's Personal Lot Size & Capital Calculator -->
    <div class="subscriber-desk-container">
      <div class="subscriber-desk-header">
        <div>
          <h3 style="font-size: 17px; font-weight: 800; color: #0f172a; margin-bottom: 3px;">
            🎯 મારું પર્સનલ ટ્રેડ કેલ્ક્યુલેટર (My Personal Lot Size & Custom P&L)
          </h3>
          <p style="font-size: 12.5px; color: #64748b; margin: 0;">
            માસ્ટર ટ્રેડરનો બેઝિક ટ્રેડ 1x મલ્ટિપ્લાયરનો છે. તમારા કેપિટલ પ્રમાણે અહીં લોટ બદલીને તમારો કસ્ટમાઈઝ્ડ નફો અને માર્જિન રિયલ-ટાઇમ ચેક કરો:
          </p>
        </div>
        <span class="subscriber-badge-tag">👑 SUBSCRIBER TRADE COPIER</span>
      </div>

      <div class="calc-grid-layout">
        <div class="calc-input-panel">
          <div class="calc-input-group">
            <label>તમારો ટ્રેડ સાઈઝ મલ્ટિપ્લાયર (Lot Multiplier):</label>
            <select id="subMultiplierSelect" onchange="calculateSubscriberCustomPnl()">
              <option value="0.5">0.5x Half Size (3 Lots Sell / 1 Lot Buy)</option>
              <option value="1" selected>1.0x Normal Size (6 Lots Sell / 2 Lots Buy - As Master)</option>
              <option value="2">2.0x Double Size (12 Lots Sell / 4 Lots Buy)</option>
              <option value="3">3.0x Triple Size (18 Lots Sell / 6 Lots Buy)</option>
              <option value="5">5.0x Heavy Size (30 Lots Sell / 10 Lots Buy)</option>
            </select>
          </div>
          <div class="calc-input-group">
            <label>તમારું ડિપ્લોય કરેલું કેપિટલ (₹):</label>
            <input type="number" id="subCapitalInput" value="350000" step="25000" oninput="calculateSubscriberCustomPnl()">
          </div>
        </div>

        <div class="calc-output-panel">
          <div class="calc-stat-box">
            <span class="lbl">અંદાજિત માર્જિન જરૂરિયાત</span>
            <div class="val" id="subCalcMargin">₹1,85,000</div>
          </div>
          <div class="calc-stat-box">
            <span class="lbl">તમારો લાઈવ કરન્ટ નફો (LTP)</span>
            <div class="val green" id="subCalcLivePnl">+₹9,276</div>
          </div>
          <div class="calc-stat-box">
            <span class="lbl">એક્સપાયરી પર મહત્તમ નફો</span>
            <div class="val green" id="subCalcMaxProfit">+₹35,484</div>
          </div>
          <div class="calc-stat-box">
            <span class="lbl">ROI / રિટર્ન ઓન કેપિટલ</span>
            <div class="val green" id="subCalcRoi">+10.1%</div>
          </div>

          <div class="calc-advice-banner">
            <span>💡</span>
            <span><strong>માસ્ટર ગાઇડન્સ:</strong> એક્સપાયરી સુધી થીટા ડીકેનો પૂરો બેનિફિટ લેવા માટે સ્ટોપ લોસ NIFTY 24,950 રાખવું.</span>
          </div>
        </div>
      </div>
    </div>
  `;

  if (activeSensibullTab === "payoff") {
    if (typeof drawSensibullPayoffGraph === "function") { setTimeout(drawSensibullPayoffGraph, 100); }
  }
}

function setSensibullTab(tabName) {
  activeSensibullTab = tabName;
  document.querySelectorAll(".s-tab-link").forEach(l => {
    l.classList.remove("active");
  });
  const views = ["payoff", "daybyday", "greeks"];
  views.forEach(v => {
    const el = document.getElementById(`sensibullView-${v}`);
    if (el) el.style.display = v === tabName ? "block" : "none";
  });
  event.target.classList.add("active");
}

// Sliders Interactive Logic
function onNiftySliderChange(val) {
  currentSimulatedTargetNifty = parseFloat(val);
  document.getElementById("sliderNiftyVal").textContent = currentSimulatedTargetNifty.toLocaleString("en-IN");
  updateInteractivePayoff();
}

function onDateSliderChange(val) {
  currentSimulatedDaysToExpiry = parseInt(val);
  const stages = [
    "19 Nov (Day 1 Entry)",
    "20 Nov (Day 2 Holding)",
    "21 Nov (Live Market Today)",
    "22 Nov (Pre-Expiry Projected)",
    "23 Nov (Expiry Target)"
  ];
  document.getElementById("sliderDateVal").textContent = stages[val - 1] || "21 Nov (Live)";
  updateInteractivePayoff();
}

function resetNiftySlider() {
  document.getElementById("niftyRangeSlider").value = 25445;
  onNiftySliderChange(25445);
}

function resetDateSlider() {
  document.getElementById("dateRangeSlider").value = 3;
  onDateSliderChange(3);
}

function updateInteractivePayoff() {
  const diffNifty = currentSimulatedTargetNifty - 25436.55;
  // Calculate simulated PnL based on NIFTY movement & days decay
  const thetaBonus = (currentSimulatedDaysToExpiry - 1) * 4500;
  let simulatedPnl = 9276 + thetaBonus;

  // Below breakeven 24959: severe drop
  if (currentSimulatedTargetNifty < 24959) {
    const lossDrop = (24959 - currentSimulatedTargetNifty) * 150;
    simulatedPnl -= lossDrop;
  } else if (currentSimulatedTargetNifty > 25600) {
    // High upside: fixed max profit
    simulatedPnl = Math.min(35484, simulatedPnl + 3000);
  }

  const badge = document.getElementById("projectedProfitBadge");
  if (badge) {
    const isProfit = simulatedPnl >= 0;
    badge.textContent = `Projected profit: ${isProfit ? '+' : ''}₹${Math.round(simulatedPnl).toLocaleString("en-IN")}`;
    badge.style.color = isProfit ? '#10b981' : '#ef4444';
    badge.style.background = isProfit ? '#ecfdf5' : '#fee2e2';
  }

  // Shift Spot Line in SVG
  const minX = 24500, maxX = 26200;
  const svgWidth = 540;
  const pct = Math.max(0, Math.min(1, (currentSimulatedTargetNifty - minX) / (maxX - minX)));
  const mappedX = 40 + pct * svgWidth;

  const spotLine = document.getElementById("spotVerticalLine");
  const spotCircle = document.getElementById("spotCircle");
  if (spotLine && spotCircle) {
    spotLine.setAttribute("x1", mappedX);
    spotLine.setAttribute("x2", mappedX);
    spotCircle.setAttribute("cx", mappedX);
  }
}

function refreshLivePrices() {
  showToast("⚡ Updating live market quotes & LTPs from NSE...");
  setTimeout(() => {
    showToast("✓ Live market quotes synced: NIFTY 25436.55 (+0.83%)");
  }, 800);
}

// ==========================================
// 5. DASHBOARD DATA LOADER
// ==========================================
function loadDashboardData() {
  const trades = getAllTrades();
  const ctx = getUserAccessContext();
  const userData = ctx.isLoggedIn ? getUserIsolatedData(ctx.email) : null;

  // Legacy Banner spans (safe no-op if hidden/absent)
  const planNameSpan = document.getElementById("bannerPlanName");
  const expirySpan = document.getElementById("bannerExpiryDate");
  const daysLeftSpan = document.getElementById("bannerDaysLeft");
  if (planNameSpan) planNameSpan.textContent = ctx.plan;
  if (expirySpan) expirySpan.textContent = formatIsoDateToDmy(ctx.expiryDate);
  if (daysLeftSpan) daysLeftSpan.textContent = ctx.statusLabel;

  // Compute Closed + Live metrics (Per-User Taken vs Overall Platform P&L)
  const allBaskets = getMultiStrikeTrades();
  const closedBaskets = allBaskets.filter(t => String(t.status || "").toUpperCase() !== "LIVE");
  const liveBaskets = allBaskets.filter(t => String(t.status || "").toUpperCase() === "LIVE");

  const overallClosedPnl = closedBaskets.reduce((s, t) => s + Math.round(t.totalProfit || 0), 0);
  const overallClosedWins = closedBaskets.filter(t => Math.round(t.totalProfit || 0) > 0).length;
  const overallAccPct = closedBaskets.length > 0 ? Math.round((overallClosedWins / closedBaskets.length) * 100) : 0;

  const pnlScope = getEffectivePnlScope();
  styleScopePillButtons("dashScopeMyBtn", "dashScopeOverallBtn", pnlScope);

  const dashClosedLabelEl = document.getElementById("dashClosedPnlLabel");
  const dashClosedEl = document.getElementById("dashClosedPnlVal");
  const dashClosedSubEl = document.getElementById("dashClosedPnlSubtext");
  const dashAccEl = document.getElementById("dashAccuracyVal");
  const dashAccSubEl = document.getElementById("dashAccuracySubtext");

  if (ctx.isLoggedIn && pnlScope === "my") {
    const myTakenClosed = closedBaskets.filter(t => isTradeExecutedByUser(t, ctx.email));
    const myTakenLive = liveBaskets.filter(t => isTradeExecutedByUser(t, ctx.email));
    const totalNotTaken = allBaskets.length - (myTakenClosed.length + myTakenLive.length);
    const myClosedPnl = myTakenClosed.reduce((s, t) => s + Math.round(t.totalProfit || 0), 0);
    const myWins = myTakenClosed.filter(t => Math.round(t.totalProfit || 0) > 0).length;
    const myAccPct = myTakenClosed.length > 0 ? Math.round((myWins / myTakenClosed.length) * 100) : null;

    if (dashClosedLabelEl) dashClosedLabelEl.textContent = "My Executed Closed P&L";
    if (dashClosedEl) {
      dashClosedEl.textContent = formatSignedInr(myClosedPnl);
      dashClosedEl.style.color = myClosedPnl >= 0 ? "#059669" : "#dc2626";
    }
    if (dashClosedSubEl) {
      dashClosedSubEl.textContent = `✅ ${myTakenClosed.length} Closed${myTakenLive.length ? ` + ${myTakenLive.length} Live` : ""} Executed • ❌ ${Math.max(0, totalNotTaken)} Not Executed • Overall: ${formatSignedInr(overallClosedPnl)}`;
    }
    if (dashAccEl) dashAccEl.textContent = myAccPct === null ? "--" : `${myAccPct}%`;
    if (dashAccSubEl) dashAccSubEl.textContent = `My executed accuracy • Overall: ${overallAccPct}%`;
  } else {
    if (dashClosedLabelEl) dashClosedLabelEl.textContent = "Overall Platform Closed P&L";
    if (dashClosedEl) {
      dashClosedEl.textContent = formatSignedInr(overallClosedPnl);
      dashClosedEl.style.color = overallClosedPnl >= 0 ? "#059669" : "#dc2626";
    }
    if (dashClosedSubEl) dashClosedSubEl.textContent = `All ${closedBaskets.length} Closed Draft Positions`;
    if (dashAccEl) dashAccEl.textContent = `${overallAccPct}%`;
    if (dashAccSubEl) dashAccSubEl.textContent = "Overall closed basket success rate";
  }

  const dashLiveEl = document.getElementById("dashLiveSignalsVal");
  if (dashLiveEl) dashLiveEl.textContent = String(liveBaskets.length);
  const dashLiveSub = document.getElementById("dashLiveSignalsSub");
  if (dashLiveSub) {
    if (ctx.isPremium) {
      const liveTakenCnt = liveBaskets.filter(t => isTradeExecutedByUser(t, ctx.email)).length;
      dashLiveSub.textContent = `Unlocked • ✅ ${liveTakenCnt} Executed / ❌ ${Math.max(0, liveBaskets.length - liveTakenCnt)} Not Executed`;
    } else {
      dashLiveSub.textContent = "🔒 Login & subscription required";
    }
  }

  const dashPlanSlot = document.getElementById("dashPlanSlot");
  const dashPlanSub = document.getElementById("dashPlanSubtext");
  const dashBadge = document.getElementById("dashStageBadge");
  if (dashPlanSlot) {
    dashPlanSlot.textContent = ctx.plan;
    dashPlanSlot.style.color = ctx.isPremium ? "#059669" : (ctx.mode === "EXPIRED_SUBSCRIBER" ? "#dc2626" : "#0f172a");
  }
  if (dashPlanSub) {
    dashPlanSub.textContent = ctx.isLifetime
      ? "∞ Lifetime Unlimited Access • Full Rights"
      : (ctx.mode === "ACTIVE_SUBSCRIBER"
          ? `Valid till ${formatIsoDateToDmy(ctx.expiryDate)} (${ctx.daysLeft}d left)`
          : (ctx.mode === "EXPIRED_SUBSCRIBER"
              ? `Expired on ${formatIsoDateToDmy(ctx.expiryDate)}`
              : (ctx.mode === "FREE_USER" ? `${ctx.email} • Free Access` : "Login & subscribe to unlock")));
  }
  if (dashBadge) {
    dashBadge.textContent = ctx.isLifetime
      ? "👑 Lifetime Full Access"
      : (ctx.mode === "ACTIVE_SUBSCRIBER"
          ? `Active: ${ctx.plan}`
          : (ctx.mode === "EXPIRED_SUBSCRIBER"
              ? "Expired Subscription"
              : (ctx.mode === "FREE_USER" ? "Free User" : "Guest User")));
  }

  renderDashboardAccessWidgets(ctx, liveBaskets.length);

  // Render legacy / Trade containers & Subscription tabs
  renderSensibullInterface("sensibullDashboardContainer");
  renderSensibullInterface("sensibullTradeHistoryContainer");
  renderTradeTable(trades);
  renderFrontendTradeHistoryPage();
  renderPnlAnalysisPage();
  renderSubscriptionTab(userData);
  renderPaymentsTab(userData);
  syncFrontendPlanCards();
}

async function copyUserTelegramInviteLink(link) {
  if (!link) return;
  try {
    await navigator.clipboard.writeText(link);
    if (typeof showToast === "function") showToast("📋 Telegram 1-Time Invite Link કોપી થઈ ગઈ!");
  } catch (_) {
    prompt("Copy your Private Telegram Channel Link:", link);
  }
}

async function refreshUserTelegramAccessStatus() {
  await syncUserSubscriptionFromCloud();
  if (typeof showToast === "function") showToast("🔄 Telegram Subscription status refreshed!");
}

function encodeTelegramStartEmailToken(email) {
  const clean = String(email || "").trim().toLowerCase();
  if (!clean) return "";
  try {
    const tok = "em_" + btoa(clean).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return tok.length <= 64 ? tok : "alerts";
  } catch (_) {
    return "";
  }
}

function buildExpiringSoonBannerHtml(ctx) {
  if (!ctx || !ctx.isPremium || ctx.isLifetime) return "";
  const days = Number(ctx.daysLeft);
  if (!Number.isFinite(days) || days > 7 || days < 0) return "";
  const isUrgent = days <= 1;
  const expDmy = escapePlanHtml(formatIsoDateToDmy(ctx.expiryDate));
  const headline = days === 0
    ? `🚨 આજે છેલ્લો દિવસ! તમારો ${escapePlanHtml(ctx.plan)} પ્લાન આજે (${expDmy}) સમાપ્ત થાય છે.`
    : (days === 1
      ? `⏰ અંતિમ રિમાઇન્ડર! તમારો ${escapePlanHtml(ctx.plan)} પ્લાન આવતીકાલે (${expDmy}) સમાપ્ત થશે.`
      : `⏳ સબ્સ્ક્રિપ્શન રિમાઇન્ડર: તમારો ${escapePlanHtml(ctx.plan)} પ્લાન ${expDmy} ના રોજ (${days} દિવસમાં) પૂરો થવાનો છે.`);
  return `
    <div style="background:${isUrgent ? "#fef2f2" : "#fffbeb"}; border:1.5px solid ${isUrgent ? "#fca5a5" : "#fcd34d"}; border-radius:10px; padding:12px 15px; margin-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <div style="font-size:12.5px; color:${isUrgent ? "#991b1b" : "#92400e"}; line-height:1.45;">
        <div style="font-weight:800;">${headline}</div>
        <div style="font-size:11.5px; margin-top:2px;">લાઇવ ટ્રેડ અલર્ટ્સ અને Premium Telegram ચેનલ ચાલુ રાખવા સમયસર રિન્યુ કરો.</div>
      </div>
      <button type="button" class="btn-select-plan" style="max-width:170px; padding:7px 13px; font-size:12px; margin:0;" onclick="switchTab('pricing')">🔄 Renew Plan Now</button>
    </div>
  `;
}

function buildUserTelegramAccessCardHtml(ctx) {
  if (!ctx || !ctx.isLoggedIn) return "";
  if (ctx.mode === "EXPIRED_SUBSCRIBER") {
    return `
      <div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:10px; padding:12px 14px; margin-top:14px; font-size:12.5px; color:#9f1239; line-height:1.45;">
        ✈️ <strong>Premium Telegram Channel:</strong> પ્લાન એક્સપાયર થવાથી ટેલિગ્રામ ઍક્સેસ બંધ થઈ છે. પ્લાન રિન્યુ કરતા જ નવી <strong>1-Time Private Invite Link</strong> તરત જ અનલૉક થઈ જશે.
      </div>
    `;
  }
  if (!ctx.isPremium) return "";

  const expiryBannerHtml = buildExpiringSoonBannerHtml(ctx);
  const tgStatus = String(ctx.telegramInviteStatus || "").toUpperCase();
  const tgLink = String(ctx.telegramInviteLink || "").trim();
  const botUsernameClean = String(ctx.telegramBotUsername || "").replace(/^@/, "").trim();
  const startToken = encodeTelegramStartEmailToken(ctx.email);
  const enableDmUrl = botUsernameClean && startToken ? `https://t.me/${encodeURIComponent(botUsernameClean)}?start=${encodeURIComponent(startToken)}` : "";
  const dmStatusChip = ctx.telegramAlertsEnabled
    ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:3px 9px; font-size:11px; font-weight:700;">🔔 7d/1d Bot Expiry Alerts ON</span>`
    : (enableDmUrl
      ? `<a href="${escapePlanHtml(enableDmUrl)}" target="_blank" rel="noopener" style="background:#fffbeb; color:#b45309; border:1px solid #fcd34d; text-decoration:none; padding:5px 10px; border-radius:7px; font-size:11.5px; font-weight:700; display:inline-flex; align-items:center; gap:5px;">🔔 Enable 7-Day Telegram DM Alerts ↗</a>`
      : "");

  if (tgStatus === "JOINED") {
    const joinedDateStr = ctx.telegramJoinedAt ? new Date(ctx.telegramJoinedAt).toLocaleDateString("en-IN") : "";
    return `${expiryBannerHtml}
      <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:10px; padding:12px 15px; margin-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <div style="font-size:12.5px; font-weight:700; color:#15803d;">✅ Premium Telegram Channel Connected ${ctx.telegramUsername ? `(${escapePlanHtml(ctx.telegramUsername)})` : ""}</div>
          <div style="font-size:11.5px; color:#166534; margin-top:2px;">તમારું 1-Time લિંક વેરિફાય થઈને ચેનલમાં જોઈન થઈ ગયું છે${joinedDateStr ? ` (${joinedDateStr})` : ""}. લાઇવ ટ્રેડ સ્ક્રીનશોટ્સ ચેનલમાં મળશે.</div>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${dmStatusChip}
          <button type="button" class="btn-export" style="font-size:11.5px; padding:5px 10px;" onclick="refreshUserTelegramAccessStatus()">🔄 Refresh</button>
        </div>
      </div>
    `;
  }

  if (tgLink && tgStatus === "PENDING_JOIN") {
    const safeLink = escapePlanHtml(tgLink);
    return `${expiryBannerHtml}
      <div style="background:linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%); border:1.5px solid #38bdf8; border-radius:10px; padding:14px 16px; margin-top:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
          <span style="font-size:13px; font-weight:800; color:#0369a1;">✈️ Join Private Premium Telegram Channel</span>
          <span style="background:#ffffff; color:#0284c7; border:1px solid #7dd3fc; border-radius:999px; padding:2px 9px; font-size:10.5px; font-weight:700;">🔒 1-Time Revocable Link</span>
        </div>
        <p style="font-size:12px; color:#0c4a6e; margin:0 0 10px 0; line-height:1.45;">
          આ તમારી પર્સનલ <strong>1-ટાઇમ રિવોકેબલ</strong> લિંક છે. <em>Join Telegram Channel</em> દબાવો — બોટ તમારો મેમ્બરશીપ પ્લાન વેરિફાય કરી તરત અપ્રૂવ કરશે અને લિંક આપોઆપ રદ થઈ જશે.
        </p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <a href="${safeLink}" target="_blank" rel="noopener" style="background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%); color:#ffffff; text-decoration:none; padding:8px 15px; border-radius:7px; font-size:12.5px; font-weight:700; display:inline-flex; align-items:center; gap:6px;">📲 Join Telegram Channel ↗</a>
          <button type="button" class="btn-export" style="padding:7px 12px; font-size:12px;" onclick="copyUserTelegramInviteLink('${safeLink}')">📋 Copy Link</button>
          ${dmStatusChip}
          <button type="button" class="btn-export" style="padding:7px 10px; font-size:11.5px;" onclick="refreshUserTelegramAccessStatus()">🔄 Refresh Status</button>
        </div>
      </div>
    `;
  }

  if (tgStatus === "REVOKED" || tgStatus === "REMOVED") {
    return `${expiryBannerHtml}
      <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:10px; padding:12px 14px; margin-top:14px; font-size:12px; color:#92400e;">
        ⚠️ <strong>Telegram Access Revoked:</strong> તમારી જૂની ઇન્વાઇટ લિંક રદ કરવામાં આવી છે. નવી લિંક માટે Admin નો સંપર્ક કરો અથવા <button type="button" onclick="refreshUserTelegramAccessStatus()" style="background:none;border:none;color:#1d4ed8;font-weight:700;cursor:pointer;text-decoration:underline;padding:0;">સ્ટેટસ રિફ્રેશ</button> કરો.
      </div>
    `;
  }

  return `${expiryBannerHtml}
    <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:11px 14px; margin-top:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:12px; color:#475569;">
      <span>✈️ <strong>Premium Telegram Channel:</strong> સબ્સ્ક્રિપ્શન એક્ટિવ છે — Admin Bot કનેક્ટ થતાં જ તમારી 1-ટાઇમ લિંક અહીં દેખાશે.</span>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        ${dmStatusChip}
        <button type="button" class="btn-export" style="padding:5px 10px; font-size:11.5px;" onclick="refreshUserTelegramAccessStatus()">🔄 Check Link</button>
      </div>
    </div>
  `;
}

  window.copyUserTelegramInviteLink = copyUserTelegramInviteLink;
  window.refreshUserTelegramAccessStatus = refreshUserTelegramAccessStatus;
  window.buildUserTelegramAccessCardHtml = buildUserTelegramAccessCardHtml;
  function renderDashboardAccessWidgets(ctx, liveCount) {
  const tagEl = document.getElementById("dashWorkspaceAccessTag");
  const mainBody = document.getElementById("dashboardPremiumBody");
  const sideBody = document.getElementById("dashboardAccountSideBody");

  if (tagEl) {
    tagEl.textContent = ctx.isLifetime ? "👑 Lifetime Full Rights" : (ctx.isPremium ? "✅ Premium Unlocked" : (ctx.mode === "EXPIRED_SUBSCRIBER" ? "⚠️ Expired" : "🔒 Locked"));
    tagEl.style.background = ctx.isPremium ? "#dcfce7" : (ctx.mode === "EXPIRED_SUBSCRIBER" ? "#fee2e2" : "#fef3c7");
    tagEl.style.color = ctx.isPremium ? "#15803d" : (ctx.mode === "EXPIRED_SUBSCRIBER" ? "#dc2626" : "#92400e");
  }

  if (mainBody) {
    if (ctx.isPremium) {
      mainBody.innerHTML = `
        <div style="background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%); border: 1px solid #86efac; border-radius: 12px; padding: 18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <span style="font-size: 13px; font-weight: 700; color: #065f46;">👑 ${ctx.isLifetime ? "Lifetime Owner Full Access Unlocked" : `Active Premium Access Unlocked (${ctx.plan})`}</span>
            <span style="background:#ffffff; color:#059669; border:1px solid #a7f3d0; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:700;">${ctx.isLifetime ? "∞ Lifetime Unlimited" : `${ctx.daysLeft} Days Remaining`}</span>
          </div>
          <p style="font-size: 13.5px; color: #334155; margin: 0 0 14px 0; line-height: 1.5;">
            Welcome back, <strong>${ctx.name}</strong> (<code>${ctx.email}</code>). ${ctx.isLifetime ? "Your Owner ID has permanent lifetime access to all study features —" : ""} There are currently <strong>${liveCount} Active Draft Position(s)</strong> unlocked with exact strikes, entries, live LTPs &amp; CSV reports.
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn-select-plan" style="max-width:210px; padding:9px 14px;" onclick="switchTab('trades')">🟢 View Active Draft Positions</button>
            <button type="button" class="btn-export" onclick="handleProtectedCsvDownload()">📥 Download Study Report</button>
          </div>
          ${buildUserTelegramAccessCardHtml(ctx)}
        </div>
      `;
    } else if (ctx.mode === "GUEST") {
      mainBody.innerHTML = `
        <div style="background: #f8fafc; border: 1.5px dashed #cbd5e1; border-radius: 12px; padding: 24px; text-align: center;">
          <div style="font-size: 30px; margin-bottom: 8px;">🔒</div>
          <h4 style="font-size: 16px; font-weight: 700; color: #0f172a; margin: 0 0 8px 0;">Active Draft Positions &amp; Study Workspace</h4>
          <p style="font-size: 13.5px; color: #334155; max-width: 480px; margin: 0 auto 16px; line-height: 1.55;">
            To access premium features and exclusive content, please login and purchase a subscription.
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn-select-plan" style="max-width:190px; padding:9px 14px;" onclick="openAuthModal()">🔐 Login / Sign Up</button>
            <button type="button" class="btn-export" onclick="switchTab('pricing')">💳 Plans &amp; Pricing</button>
          </div>
        </div>
      `;
    } else if (ctx.mode === "EXPIRED_SUBSCRIBER") {
      mainBody.innerHTML = `
        <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 22px; text-align: center;">
          <div style="font-size: 28px; margin-bottom: 8px;">⚠️</div>
          <h4 style="font-size: 16px; font-weight: 700; color: #991b1b; margin: 0 0 8px 0;">Subscription Expired (${ctx.plan})</h4>
          <p style="font-size: 13.5px; color: #7f1d1d; max-width: 480px; margin: 0 auto 16px; line-height: 1.55;">
            Your subscription for <strong>${ctx.email}</strong> expired on <strong>${formatIsoDateToDmy(ctx.expiryDate)}</strong>. Closed Draft Positions &amp; P&amp;L Analysis remain available; renew to restore Active Draft Positions.
          </p>
          <button type="button" class="btn-select-plan" style="max-width:220px; padding:9px 16px; margin:0 auto;" onclick="switchTab('pricing')">🔄 Renew Subscription</button>
          ${buildUserTelegramAccessCardHtml(ctx)}
        </div>
      `;
    } else {
      mainBody.innerHTML = `
        <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 22px; text-align: center;">
          <div style="font-size: 28px; margin-bottom: 8px;">🔐</div>
          <h4 style="font-size: 16px; font-weight: 700; color: #92400e; margin: 0 0 8px 0;">Free Account &mdash; Upgrade to Unlock Active Draft Positions</h4>
          <p style="font-size: 13.5px; color: #78350f; max-width: 480px; margin: 0 auto 16px; line-height: 1.55;">
            Signed in as <strong>${ctx.email}</strong>. You have access to PNL Analysis &amp; Closed Draft Positions. ${ctx.pendingPayment ? `Payment <strong>${ctx.pendingPayment.invoiceId}</strong> is currently <strong>Pending Verification</strong>.` : "Purchase a subscription to unlock Active Draft Positions &amp; Downloads."}
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn-select-plan" style="max-width:200px; padding:9px 14px;" onclick="switchTab('pricing')">💳 Buy Subscription</button>
            <button type="button" class="btn-export" onclick="switchTab('subscription')">👑 View My Subscription</button>
          </div>
        </div>
      `;
    }
  }

  if (sideBody) {
    sideBody.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px; font-size:13px;">
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
          <div style="font-size:11px; text-transform:uppercase; font-weight:700; color:#64748b;">Current Account</div>
          <div style="font-weight:700; color:#0f172a; margin-top:4px;">${ctx.isLoggedIn ? `${ctx.name} (${ctx.email})` : "Guest (Without Login)"}</div>
          <div style="font-size:12px; color:#475569; margin-top:3px;">Plan: <strong>${ctx.plan}</strong>${ctx.isLoggedIn && ctx.expiryDate !== "--" ? ` &bull; Expiry: <strong>${formatIsoDateToDmy(ctx.expiryDate)}</strong>` : ""}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-export" style="flex:1;" onclick="switchTab('analytics')">📈 Free PNL Analysis</button>
          <button type="button" class="btn-export" style="flex:1;" onclick="switchTab('trades')">📑 Draft Positions</button>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-export" style="flex:1;" onclick="switchTab('subscription')">👑 My Subscription</button>
          <button type="button" class="btn-export" style="flex:1;" onclick="switchTab('pricing')">💳 Plans &amp; Pricing</button>
        </div>
      </div>
    `;
  }
}

function renderTradeTable(trades) {
  const tbody = document.getElementById("tradeTableBody");
  const historyTbody = document.getElementById("tradeHistoryBody");

  const rows = trades.map(t => {
    const isProfit = (t.pnl || 0) >= 0;
    const statusColor = t.status === "OPEN" ? "#2563eb" : (t.status === "TARGET HIT" ? "#10b981" : "#64748b");
    return `
      <tr>
        <td><strong>${t.id}</strong></td>
        <td>${t.date}</td>
        <td><strong>${t.index}</strong></td>
        <td>${t.strategy}</td>
        <td>${t.strike}</td>
        <td><span class="badge-${t.action.toLowerCase()}">${t.action}</span></td>
        <td>₹${t.entryPrice}</td>
        <td>₹${t.currentPrice || t.targetPrice}</td>
        <td style="font-weight: 700; color: ${isProfit ? '#10b981' : '#ef4444'}">
          ${isProfit ? '+' : ''}₹${(t.pnl || 0).toLocaleString("en-IN")}
        </td>
        <td><span style="background: ${statusColor}15; color: ${statusColor}; padding: 4px 10px; border-radius: 6px; font-weight: 700; font-size: 11.5px;">${t.status}</span></td>
      </tr>
    `;
  }).join("");

  if (tbody) tbody.innerHTML = rows;
  if (historyTbody) historyTbody.innerHTML = rows;

  renderMultiStrikeTradeHistoryTable();
}

// ==========================================
// MULTI-STRIKE (3 STRIKES PER SINGLE TRADE) TRADE HISTORY ENGINE
// Exact Schema matching User's Table:
// Sr.No | Trade No | Trade ID | Date | Index | Strategy | Strikes | CE/PE | Action | Entry | LTP | Net P&L | Total Profit | Status
// Leg Display Rule: BUY (1L) at Top -> SELL (2L) Middle -> SELL (3L) Bottom (High -> Low -> Low Strike)
// ==========================================
function sortBasketLegs(legs) {
  if (!Array.isArray(legs)) return [];
  return [...legs].sort((a, b) => {
    const aBuy = String(a.action || "").toUpperCase().startsWith("B") ? 0 : 1;
    const bBuy = String(b.action || "").toUpperCase().startsWith("B") ? 0 : 1;
    if (aBuy !== bBuy) return aBuy - bBuy;
    if (aBuy === 1) {
      const aLots = Number(a.lots) || 0;
      const bLots = Number(b.lots) || 0;
      if (aLots !== bLots) return aLots - bLots;
    }
    const aStrike = parseFloat(a.strike) || 0;
    const bStrike = parseFloat(b.strike) || 0;
    return bStrike - aStrike;
  });
}

function getOrderedBasketLegs(legs, preserveIds) {
  if (!Array.isArray(legs) || legs.length === 0) return [];
  const sorted = sortBasketLegs(legs);
  if (preserveIds || sorted.every((l, i) => l === legs[i])) return sorted;
  const sortedIds = legs
    .map(l => String(l.tradeId || ""))
    .filter(Boolean)
    .sort((a, b) => {
      const na = parseInt(a.replace(/\D+/g, ""), 10) || 0;
      const nb = parseInt(b.replace(/\D+/g, ""), 10) || 0;
      return na - nb || a.localeCompare(b);
    });
  return sorted.map((leg, i) => ({
    ...leg,
    tradeId: sortedIds[i] || leg.tradeId
  }));
}

function formatIsoDateToDmy(rawDate) {
  const s = String(rawDate || "").trim();
  if (!s || s === "--") return s || "--";
  if (s.toLowerCase() === "lifetime") return s;
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (iso) {
    return `${iso[3].padStart(2, "0")}-${iso[2].padStart(2, "0")}-${iso[1]}`;
  }
  return s;
}
if (typeof window !== "undefined") {
  window.formatIsoDateToDmy = formatIsoDateToDmy;
}

function formatTradeExpiryDate(rawExpiry) {
  const s = String(rawExpiry || "").trim();
  if (!s) return "--";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (iso) {
    const mIdx = parseInt(iso[2], 10) - 1;
    const dd = iso[3].padStart(2, "0");
    return `${dd}-${months[mIdx] || iso[2]}-${iso[1]}`;
  }
  return s;
}

const DEFAULT_MULTI_STRIKE_TRADES = [
  {
    tradeId: "TRD-101",
    tradeNo: 1,
    date: "20-11-2026",
    index: "Nifty",
    strategy: "LiveIPO Pro",
    expiry: "24-Nov-2026",
    status: "LIVE", // LIVE while active, CLOSED when exited
    totalProfit: 5506,
    legs: [
      {
        srNo: 1,
        tradeId: "TRD-101",
        strike: "25600",
        type: "PE",
        action: "B",
        entry: 236.85,
        ltp: 203.20,
        lots: 1,
        netPnl: -2187,
        status: "LIVE"
      },
      {
        srNo: 2,
        tradeId: "TRD-102",
        strike: "25350",
        type: "PE",
        action: "S",
        entry: 120.75,
        ltp: 81.00,
        lots: 1,
        netPnl: 2584,
        status: "LIVE"
      },
      {
        srNo: 3,
        tradeId: "TRD-103",
        strike: "25000",
        type: "PE",
        action: "S",
        entry: 46.35,
        ltp: 20.15,
        lots: 3,
        netPnl: 5109,
        status: "LIVE"
      }
    ]
  },
  {
    tradeId: "TRD-102",
    tradeNo: 2,
    date: "20-11-2026",
    index: "Nifty",
    strategy: "LiveIPO Pro",
    expiry: "24-Nov-2026",
    status: "CLOSED",
    totalProfit: 12000,
    legs: [
      {
        srNo: 4,
        tradeId: "TRD-104",
        strike: "25100",
        type: "CE",
        action: "B",
        entry: 85.00,
        ltp: 125.00,
        exitPrice: 125.00,
        lots: 1,
        netPnl: 3000,
        status: "CLOSED"
      },
      {
        srNo: 5,
        tradeId: "TRD-105",
        strike: "24800",
        type: "CE",
        action: "S",
        entry: 110.00,
        ltp: 30.00,
        exitPrice: 30.00,
        lots: 2,
        netPnl: 4000,
        status: "CLOSED"
      },
      {
        srNo: 6,
        tradeId: "TRD-106",
        strike: "24400",
        type: "PE",
        action: "S",
        entry: 75.00,
        ltp: 10.00,
        exitPrice: 10.00,
        lots: 3,
        netPnl: 5000,
        status: "CLOSED"
      }
    ]
  },
  {
    tradeId: "TRD-103",
    tradeNo: 3,
    date: "17-11-2026",
    index: "BankNifty",
    strategy: "LiveIPO Pro",
    expiry: "26-Nov-2026",
    status: "CLOSED",
    totalProfit: 16800,
    legs: [
      {
        srNo: 7,
        tradeId: "TRD-107",
        strike: "52200",
        type: "CE",
        action: "B",
        entry: 55.00,
        ltp: 10.00,
        exitPrice: 10.00,
        lots: 1,
        netPnl: 3000,
        status: "CLOSED"
      },
      {
        srNo: 8,
        tradeId: "TRD-108",
        strike: "51800",
        type: "PE",
        action: "S",
        entry: 165.00,
        ltp: 18.00,
        exitPrice: 18.00,
        lots: 2,
        netPnl: 6600,
        status: "CLOSED"
      },
      {
        srNo: 9,
        tradeId: "TRD-109",
        strike: "51400",
        type: "PE",
        action: "S",
        entry: 180.00,
        ltp: 25.00,
        exitPrice: 25.00,
        lots: 3,
        netPnl: 7200,
        status: "CLOSED"
      }
    ]
  }
];

function getMultiStrikeTrades() {
  try {
    const raw = localStorage.getItem("liveipo_multistrike_trades");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (!localStorage.getItem("liveipo_seed_order_v4")) {
          const t1Idx = parsed.findIndex(t => t.tradeNo === 1 && t.status === "LIVE" && t.legs && t.legs[0] && (String(t.legs[0].strike) === "25050" || (String(t.legs[0].strike) === "25600" && t.legs[1] && t.legs[1].lots === 2)));
          if (t1Idx >= 0) {
            parsed[t1Idx] = JSON.parse(JSON.stringify(DEFAULT_MULTI_STRIKE_TRADES[0]));
            localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(parsed));
          }
          localStorage.setItem("liveipo_seed_order_v4", "1");
        }
        // Backfill missing expiry date & unified Common Trade ID cleanly without modifying custom trades
        let expHydrated = false;
        parsed.forEach(t => {
          if (!t.tradeId) {
            t.tradeId = getCommonTradeId(t);
            expHydrated = true;
          }
          if (!t.expiry) {
            const defMatch = DEFAULT_MULTI_STRIKE_TRADES.find(d => d.tradeNo === t.tradeNo || getCommonTradeId(d) === t.tradeId);
            if (defMatch && defMatch.expiry) {
              t.expiry = defMatch.expiry;
              expHydrated = true;
            }
          }
        });
        if (expHydrated) {
          localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(parsed));
        }
        return parsed;
      }
    }
  } catch (e) {}
  localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(DEFAULT_MULTI_STRIKE_TRADES));
  localStorage.setItem("liveipo_seed_order_v4", "1");
  return DEFAULT_MULTI_STRIKE_TRADES;
}

function saveMultiStrikeTrades(trades) {
  localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
}

function buildGroupedBasketRowsHtml(trades, opts) {
  const {
    isSubscriber = true,
    showAdminButtons = false,
    showNewOnFirst = false,
    showExecutionToggle = false,
    executedMap = null,
    priceField = "ltp",
    emptyColspan = showAdminButtons ? 16 : 14,
    emptyMessage = "No trades available."
  } = opts || {};

  if (!Array.isArray(trades) || trades.length === 0) {
    return `<tr><td colspan="${emptyColspan}" style="text-align:center; padding:30px 14px; color:#64748b;">${emptyMessage}</td></tr>`;
  }

  let html = "";
  let seqSr = 0;

  trades.forEach((trade, tIdx) => {
    const isLive = String(trade.status || "").toUpperCase() === "LIVE";
    const commonId = getCommonTradeId(trade);
    const safeCommonId = escapePlanHtml(commonId);
    const orderedLegs = getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually));
    const legCount = orderedLegs.length || 1;
    const totalProfit = Math.round(
      typeof trade.totalProfit === "number"
        ? trade.totalProfit
        : orderedLegs.reduce((s, l) => s + (Number(l.netPnl) || 0), 0)
    );

    orderedLegs.forEach((leg, idx) => {
      seqSr += 1;
      const isFirst = idx === 0;
      const netPnl = Math.round(leg.netPnl || 0);
      const isProfit = netPnl >= 0;
      const pnlCls = isProfit ? "pnl-profit" : "pnl-loss";
      const pnlText = `${isProfit ? "+" : "-"}₹${Math.abs(netPnl).toLocaleString("en-IN")}`;
      const legAction = String(leg.action || "S").toUpperCase();
      const legType = String(leg.type || "PE").toUpperCase();
      const legLots = Number(leg.lots) || 1;
      const entryNum = Number(leg.entry) || 0;
      const exitOrLtpRaw = priceField === "exitPrice" && leg.exitPrice !== undefined ? leg.exitPrice : leg.ltp;
      const exitOrLtpNum = Number(exitOrLtpRaw !== undefined ? exitOrLtpRaw : entryNum) || 0;

      html += `<tr class="${isFirst ? "trade-group-start" : ""}">`;
      html += `<td>${seqSr}</td>`;

      if (isFirst) {
        const newPill = showNewOnFirst && tIdx === 0
          ? `<div style="margin-top:3px;"><span style="background:#dcfce7;color:#15803d;padding:2px 6px;border-radius:4px;font-size:9.5px;font-weight:800;">NEW</span></div>`
          : "";
        html += `<td rowspan="${legCount}" style="background:#ffffff; white-space:nowrap;">
          <button type="button" class="trade-id-chip" onclick="openTradeDetailByIdModal('${safeCommonId}')" title="Click to View Full Trade Details (${safeCommonId})">${safeCommonId}</button>
          ${newPill}
        </td>`;

        const exitSub = (!isLive && trade.exitDateTime)
          ? `<div style="font-size:9.5px;color:#64748b;margin-top:2px;white-space:normal;line-height:1.15;">Exit: ${trade.exitDateTime}</div>`
          : "";
        html += `<td rowspan="${legCount}" style="white-space:normal; min-width:74px;"><span style="white-space:nowrap;">${trade.date || "--"}</span>${exitSub}</td>`;
        html += `<td rowspan="${legCount}"><strong>${trade.index || "NIFTY"}</strong></td>`;
        html += `<td rowspan="${legCount}" style="min-width:110px;"><strong>${trade.strategy || "LiveIPO Pro"}</strong>${trade.tradeName ? `<br><span style="font-size:10.5px; color:#64748b; font-weight:500;">${trade.tradeName}</span>` : ""}</td>`;
        const expiryDisplay = formatTradeExpiryDate(trade.expiry);
        html += `<td rowspan="${legCount}" style="white-space: nowrap;"><span style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:2px 6px; border-radius:6px; font-size:10.5px; font-weight:600;">${expiryDisplay}</span></td>`;
      }

      if (isLive && !isSubscriber) {
        html += `<td style="white-space: nowrap;"><span style="color:#b45309; font-weight:600; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked</span></td>`;
        html += `<td><span class="badge-option-${legType.toLowerCase()}">${legType}</span></td>`;
        html += `<td><span class="badge-action-${legAction.toLowerCase()}">${legAction}</span><div style="font-size:9.5px;color:#64748b;font-weight:600;margin-top:2px;">-- Lots</div></td>`;
        html += `<td><span style="color:#94a3b8; font-size:11px; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked</span></td>`;
        html += `<td><span style="color:#94a3b8; font-size:11px; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked</span></td>`;
        html += `<td><span style="color:#94a3b8; font-size:11px; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked</span></td>`;
      } else {
        html += `<td style="white-space: nowrap;"><strong>${leg.strike}</strong></td>`;
        html += `<td><span class="badge-option-${legType.toLowerCase()}">${legType}</span></td>`;
        html += `<td><span class="badge-action-${legAction.toLowerCase()}">${legAction}</span><div style="font-size:9.5px;color:#64748b;font-weight:600;margin-top:2px;">${legLots} Lot${legLots === 1 ? "" : "s"}</div></td>`;
        html += `<td style="white-space: nowrap;">₹${entryNum.toFixed(2)}</td>`;
        html += `<td style="white-space: nowrap;"><span class="oc-ltp-val ${isLive ? "up" : ""}">₹${exitOrLtpNum.toFixed(2)}</span></td>`;
        html += `<td class="${pnlCls}" style="white-space: nowrap; font-weight:600; color:${isProfit ? "#059669" : "#dc2626"};">${pnlText}</td>`;
      }

      if (isFirst) {
        if (isLive && !isSubscriber) {
          html += `<td rowspan="${legCount}" class="trade-total-profit-cell" style="color:#b45309; font-size:12px;">🔒 <a href="javascript:void(0)" onclick="handleLockedFeatureClick()" style="color:#2563eb; font-weight:600; text-decoration:underline;">Unlock Live Signal</a></td>`;
        } else {
          const isTotalProfit = totalProfit >= 0;
          const totalCls = isTotalProfit ? "pnl-profit" : "pnl-loss";
          const totalText = `${isTotalProfit ? "+" : "-"}₹${Math.abs(totalProfit).toLocaleString("en-IN")}`;
          html += `<td rowspan="${legCount}" class="trade-total-profit-cell ${totalCls}" style="white-space:nowrap; font-weight:700; color:${isTotalProfit ? "#059669" : "#dc2626"};">${totalText}</td>`;
        }

        const adminBtns = showAdminButtons
          ? (isLive
              ? `<br><button class="oc-act-btn btn-s" style="margin-top:4px; font-size:10px; padding:3px 8px;" onclick="exitMultiStrikeTrade('${safeCommonId}')" title="Close Draft Position">Close Draft</button>`
              : `<br><button class="oc-act-btn btn-b" style="margin-top:4px; font-size:10px; padding:2px 6px;" onclick="reopenMultiStrikeTrade('${safeCommonId}')" title="Re-open Active Draft">Reopen</button>`)
          : "";

        let execToggleBtn = "";
        if (!showAdminButtons && showExecutionToggle && (!isLive || isSubscriber)) {
          const isTaken = isTradeExecutedInMap(executedMap, trade);
          execToggleBtn = buildTradeExecutionToggleHtml(commonId, isTaken, { compact: true });
        }

        html += `<td rowspan="${legCount}" style="white-space:nowrap;">
          ${isLive ? '<span class="badge-status-live"><span class="live-pulse-dot"></span> ACTIVE DRAFT</span>' : '<span class="badge-status-closed">CLOSED DRAFT</span>'}
          ${adminBtns}${execToggleBtn}
        </td>`;

        if (showAdminButtons) {
          const execSummaryCell = typeof window.getAdminTradeExecutionCellHtml === "function"
            ? window.getAdminTradeExecutionCellHtml(commonId)
            : `<button type="button" class="oc-act-btn" style="background:#f8fafc; color:#334155; border:1px solid #cbd5e1; font-size:11px; padding:4px 8px; border-radius:6px; font-weight:600; cursor:pointer;" onclick="if(typeof openAdminTradeExecutionBreakdownModal==='function') openAdminTradeExecutionBreakdownModal('${safeCommonId}')">👥 View Traders</button>`;
          html += `<td rowspan="${legCount}" style="white-space:nowrap;">${execSummaryCell}</td>`;
          html += `<td rowspan="${legCount}" style="white-space:nowrap;">
            <div class="admin-action-btn-stack">
              <button type="button" class="oc-act-btn btn-admin-row-action edit" onclick="openEditBasketTradeModal('${safeCommonId}')" title="Edit Full Trade Details">✏️ Edit</button>
              <button type="button" class="oc-act-btn btn-admin-row-action share" onclick="if(typeof openShareTradeScreenshotModal==='function') openShareTradeScreenshotModal('${safeCommonId}')" title="Generate Trade Screenshot & Share to Social Media">📤 Share</button>
              <button type="button" class="oc-act-btn btn-admin-row-action delete" onclick="deleteMultiStrikeTrade('${safeCommonId}')" title="Delete Trade Permanently">🗑️ Delete</button>
            </div>
          </td>`;
        }
      }

      html += `</tr>`;
    });
  });

  return html;
}

function syncAdminTradeSearchQuery(val, sourceId) {
  const cleanVal = String(val === undefined || val === null ? "" : val);
  ["adminTradeIdSearchInput", "adminStrategyTradeIdSearchInput"].forEach(id => {
    if (id === sourceId) return;
    const el = document.getElementById(id);
    if (el && el.value !== cleanVal) el.value = cleanVal;
  });
  renderMultiStrikeTradeHistoryTable();
}
if (typeof window !== "undefined") {
  window.syncAdminTradeSearchQuery = syncAdminTradeSearchQuery;
}

function renderMultiStrikeTradeHistoryTable() {
  const tbody = document.getElementById("multiStrikeTradeTableBody");
  const adminLiveTbody = document.getElementById("adminMultiStrikeLiveTradeTableBody");
  const adminClosedTbody = document.getElementById("adminMultiStrikeClosedTradeTableBody");
  const adminOverviewLiveTbody = document.getElementById("adminOverviewLiveTradeTableBody");
  const adminOverviewClosedTbody = document.getElementById("adminOverviewClosedTradeTableBody");
  const adminLegacyTbody = document.getElementById("adminMultiStrikeTradeTableBody");
  const adminOverviewLegacyTbody = document.getElementById("adminOverviewMultiStrikeTradeTableBody");

  const hasAdminTargets = Boolean(
    adminLiveTbody || adminClosedTbody || adminOverviewLiveTbody || adminOverviewClosedTbody || adminLegacyTbody || adminOverviewLegacyTbody
  );
  if (!tbody && !hasAdminTargets) return;

  const trades = getMultiStrikeTrades();
  const isFrontendSubscriber = getUserAccessContext().isPremium;

  if (tbody) {
    tbody.innerHTML = buildGroupedBasketRowsHtml(trades, {
      isSubscriber: isFrontendSubscriber,
      showAdminButtons: false,
      priceField: "ltp",
      emptyColspan: 14
    });
  }

  if (hasAdminTargets) {
    const overviewInput = document.getElementById("adminTradeIdSearchInput");
    const strategyInput = document.getElementById("adminStrategyTradeIdSearchInput");
    const rawQuery = (overviewInput && overviewInput.value) || (strategyInput && strategyInput.value) || "";
    const query = rawQuery.trim().toUpperCase();
    const adminFiltered = query
      ? trades.filter(t => getCommonTradeId(t).includes(query) || String(t.strategy || "").toUpperCase().includes(query) || String(t.index || "").toUpperCase().includes(query))
      : trades;

    const liveTrades = adminFiltered.filter(t => String(t.status || "").toUpperCase() === "LIVE");
    const closedTrades = adminFiltered.filter(t => String(t.status || "").toUpperCase() !== "LIVE");

    const liveHtml = buildGroupedBasketRowsHtml(liveTrades, {
      isSubscriber: true,
      showAdminButtons: true,
      showNewOnFirst: true,
      priceField: "ltp",
      emptyColspan: 16,
      emptyMessage: query ? `No active draft position matching "${escapePlanHtml(query)}".` : "No Active Draft Positions right now. Click '+ Publish New Trade' to add one."
    });

    const closedHtml = buildGroupedBasketRowsHtml(closedTrades, {
      isSubscriber: true,
      showAdminButtons: true,
      priceField: "exitPrice",
      emptyColspan: 16,
      emptyMessage: query ? `No closed draft position matching "${escapePlanHtml(query)}".` : "No Closed Draft Positions yet — closed draft positions appear here automatically."
    });

    if (adminLiveTbody) adminLiveTbody.innerHTML = liveHtml;
    if (adminClosedTbody) adminClosedTbody.innerHTML = closedHtml;
    if (adminOverviewLiveTbody) adminOverviewLiveTbody.innerHTML = liveHtml;
    if (adminOverviewClosedTbody) adminOverviewClosedTbody.innerHTML = closedHtml;

    const setBadge = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setBadge("adminStrategyLiveCountBadge", `${liveTrades.length} Active`);
    setBadge("adminStrategyClosedCountBadge", `${closedTrades.length} Closed`);
    setBadge("adminOverviewLiveCountBadge", `${liveTrades.length} Active`);
    setBadge("adminOverviewClosedCountBadge", `${closedTrades.length} Closed`);
    setBadge("adminStatTrades", String(trades.length));

    if (adminLegacyTbody || adminOverviewLegacyTbody) {
      const combinedHtml = buildGroupedBasketRowsHtml(adminFiltered, {
        isSubscriber: true,
        showAdminButtons: true,
        priceField: "ltp",
        emptyColspan: 16,
        emptyMessage: query ? `No trade matching "${escapePlanHtml(query)}".` : "No trades available."
      });
      if (adminLegacyTbody) adminLegacyTbody.innerHTML = combinedHtml;
      if (adminOverviewLegacyTbody) adminOverviewLegacyTbody.innerHTML = combinedHtml;
    }
  }
}

function getISTNowParts() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  const dd = String(ist.getDate()).padStart(2, "0");
  const mm = String(ist.getMonth() + 1).padStart(2, "0");
  const yyyy = ist.getFullYear();
  const hh = String(ist.getHours()).padStart(2, "0");
  const min = String(ist.getMinutes()).padStart(2, "0");
  return {
    isoDate: `${yyyy}-${mm}-${dd}`,
    dmyDate: `${dd}-${mm}-${yyyy}`,
    dateTime: `${dd}-${mm}-${yyyy} ${hh}:${min}`
  };
}

function exitMultiStrikeTrade(tradeKeyOrNo) {
  const trades = getMultiStrikeTrades();
  const trade = findMultiStrikeTradeById(tradeKeyOrNo, trades);
  if (!trade) return;
  const commonId = getCommonTradeId(trade);

  if (confirm(`Are you sure you want to CLOSE ${commonId}? Status will be automatically marked as CLOSED DRAFT and moved to Closed Draft Positions & PNL Analysis.`)) {
    const nowParts = getISTNowParts();
    trade.status = "CLOSED";
    trade.exitDateIso = nowParts.isoDate;
    trade.exitDateTime = nowParts.dateTime;
    if (Array.isArray(trade.legs)) {
      trade.legs.forEach(l => {
        l.exitPrice = l.ltp;
        l.status = "CLOSED";
      });
    }
    if (!Array.isArray(trade.dayByDayHistory)) trade.dayByDayHistory = [];
    const prevRow = trade.dayByDayHistory.length > 0 ? trade.dayByDayHistory[trade.dayByDayHistory.length - 1] : null;
    trade.dayByDayHistory.push(buildTradeSnapshotRow(trade, "Position Exited (Closed)", "exit", prevRow ? Number(prevRow.totalPnl || 0) : 0));
    saveMultiStrikeTrades(trades);
    if (typeof syncTradesToCloudWorker === "function") {
      syncTradesToCloudWorker(trades);
    }
    renderMultiStrikeTradeHistoryTable();
    if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
    if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
    if (typeof window.notifyTradeToTelegram === "function") {
      window.notifyTradeToTelegram(trade, "CLOSED", "Position Exited (Closed)");
    }
    showToast(`✓ ${commonId} CLOSED! Moved to Closed Draft Positions & updated in PNL Analysis (₹${(trade.totalProfit || 0).toLocaleString("en-IN")}).`);
  }
}

function reopenMultiStrikeTrade(tradeKeyOrNo) {
  const trades = getMultiStrikeTrades();
  const trade = findMultiStrikeTradeById(tradeKeyOrNo, trades);
  if (!trade) return;
  const commonId = getCommonTradeId(trade);

  trade.status = "LIVE";
  delete trade.exitDateIso;
  delete trade.exitDateTime;
  if (Array.isArray(trade.legs)) {
    trade.legs.forEach(l => {
      delete l.exitPrice;
      l.status = "LIVE";
    });
  }
  saveMultiStrikeTrades(trades);
  if (typeof syncTradesToCloudWorker === "function") {
    syncTradesToCloudWorker(trades);
  }
  renderMultiStrikeTradeHistoryTable();
  if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
  if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
  if (typeof window.notifyTradeToTelegram === "function") {
    window.notifyTradeToTelegram(trade, "REOPENED", "Trade Reopened LIVE");
  }
  showToast(`⚡ ${commonId} reopened to LIVE mode!`);
}

function deleteMultiStrikeTrade(tradeKeyOrNo) {
  const trades = getMultiStrikeTrades();
  const target = findMultiStrikeTradeById(tradeKeyOrNo, trades);
  if (!target) return;
  const commonId = getCommonTradeId(target);

  const label = `${commonId}${target.strategy ? ` (${target.strategy})` : ""}`;
  if (!confirm(`⚠️ Are you sure you want to permanently DELETE ${label}?\n\nThis will completely remove it from Admin Panel, Frontend Trade History, and PNL Analysis.`)) {
    return;
  }

  const nextTrades = trades.filter(t => t !== target && getCommonTradeId(t) !== commonId);
  saveMultiStrikeTrades(nextTrades);
  if (typeof syncTradesToCloudWorker === "function") {
    syncTradesToCloudWorker(nextTrades);
  }
  renderMultiStrikeTradeHistoryTable();
  if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
  if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
  if (typeof refreshAdminDashboard === "function") refreshAdminDashboard();
  showToast(`🗑️ ${label} deleted permanently!`);
}
if (typeof window !== "undefined") {
  window.deleteMultiStrikeTrade = deleteMultiStrikeTrade;
}

function exportMultiStrikeTradesCSV(statusFilterOpt) {
  const allTrades = getMultiStrikeTrades();
  const filterStatus = String(statusFilterOpt || "").trim().toUpperCase();
  const trades = filterStatus === "LIVE"
    ? allTrades.filter(t => String(t.status || "").toUpperCase() === "LIVE")
    : (filterStatus === "CLOSED"
        ? allTrades.filter(t => String(t.status || "").toUpperCase() !== "LIVE")
        : allTrades);

  let csv = "Sr.No,Trade ID,Date,Index,Strategy,Expiry Date,Strikes,CE/PE,Action,Entry,LTP/Exit,Net P&L,Total Profit,Status\n";

  trades.forEach(t => {
    const expStr = formatTradeExpiryDate(t.expiry);
    const commonId = getCommonTradeId(t);
    const isLive = String(t.status || "").toUpperCase() === "LIVE";
    (t.legs || []).forEach(l => {
      const priceVal = (!isLive && l.exitPrice !== undefined) ? l.exitPrice : l.ltp;
      csv += `${l.srNo},${commonId},"${t.date}","${t.index}","${t.strategy}","${expStr}","${l.strike}","${l.type}","${l.action}",${l.entry},${priceVal},${l.netPnl},${t.totalProfit},"${t.status}"\n`;
    });
  });

  const prefix = filterStatus === "LIVE" ? "LiveTrades" : (filterStatus === "CLOSED" ? "ClosedTrades" : "3Strike_TradeHistory");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `LiveIPO_${prefix}_${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function renderSubscriptionTab(userData) {
  const container = document.getElementById("subTabContainer");
  if (!container) return;

  const ctx = getUserAccessContext();
  const setSubCard = (id, text, color) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.classList.remove("shell-placeholder-val");
    if (color) el.style.color = color;
    else el.style.color = "#0f172a";
  };

  const badgeEl = document.getElementById("subStageBadge");
  if (badgeEl) {
    badgeEl.textContent = ctx.isLifetime
      ? "Lifetime Owner Access"
      : (ctx.mode === "ACTIVE_SUBSCRIBER"
          ? "Active Subscriber"
          : (ctx.mode === "EXPIRED_SUBSCRIBER"
              ? "Expired Subscription"
              : (ctx.mode === "FREE_USER" ? "Free User" : "Guest Access")));
  }

  // GUEST (Without Login)
  if (ctx.mode === "GUEST") {
    setSubCard("subCardPlan", "Guest Mode", "#475569");
    setSubCard("subCardStart", "--", "#94a3b8");
    setSubCard("subCardExpiry", "--", "#94a3b8");
    setSubCard("subCardPayment", "Login Required", "#64748b");
    setSubCard("subCardStatus", "Not Logged In", "#dc2626");

    container.innerHTML = `
      <div style="text-align: center; padding: 48px 20px; background: #fff; border-radius: 14px; border: 1.5px solid #e2e8f0;">
        <div style="font-size: 34px; margin-bottom: 10px;">🔐</div>
        <h3 style="font-size: 20px; margin-bottom: 10px; color: #0f172a;">Without Login (Guest User)</h3>
        <p style="color: #334155; margin-bottom: 22px; max-width: 520px; margin-left: auto; margin-right: auto; font-size: 14.5px; line-height: 1.55;">
          To access premium features and exclusive content, please login and purchase a subscription.
        </p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="btn-gsi" style="margin: 0;" onclick="openAuthModal()">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Sign In"> Login / Sign Up
          </button>
          <button type="button" class="btn-select-plan" style="max-width:210px; margin:0; padding:10px 18px;" onclick="switchTab('pricing')">
            💳 View Subscription Plans
          </button>
        </div>
      </div>
    `;
    return;
  }

  // CASE B: FREE USER (Logged In, Not Purchased / Pending Verification)
  if (ctx.mode === "FREE_USER") {
    const paySummary = ctx.pendingPayment
      ? `Pending (${ctx.pendingPayment.invoiceId})`
      : "No Payment";
    setSubCard("subCardPlan", "Free Plan", "#475569");
    setSubCard("subCardStart", "--", "#94a3b8");
    setSubCard("subCardExpiry", "--", "#94a3b8");
    setSubCard("subCardPayment", paySummary, ctx.pendingPayment ? "#b45309" : "#64748b");
    setSubCard("subCardStatus", ctx.pendingPayment ? "PENDING VERIFY" : "FREE USER", ctx.pendingPayment ? "#b45309" : "#2563eb");

    const plans = getDynamicPlans();
    const planPreviewCards = Object.keys(plans).map(k => {
      const p = plans[k];
      return `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <div>
            <div style="font-weight:700; color:#0f172a;">${escapePlanHtml(p.name)}</div>
            <div style="font-size:12px; color:#64748b;">₹${Number(p.price || 0).toLocaleString("en-IN")} / ${p.durationDays} Days</div>
            ${p.description ? `<div style="font-size:11.5px; color:#475569; margin-top:3px;">${escapePlanHtml(p.description)}</div>` : ""}
          </div>
          <button type="button" class="btn-select-plan" style="max-width:140px; padding:7px 12px; font-size:12.5px;" onclick="startPlanSubscription('${k}')">${escapePlanHtml(p.buttonText || "Buy Plan")}</button>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      ${ctx.pendingPayment ? `
        <div style="background: #fffbeb; border: 1px solid #fcd34d; border-radius: 12px; padding: 14px 18px; margin-bottom: 18px; color: #92400e; font-size: 13px; line-height: 1.5;">
          ⏳ <strong>Payment Verification Pending (${ctx.pendingPayment.invoiceId}):</strong> Your ₹${(ctx.pendingPayment.amount || 0).toLocaleString("en-IN")} (${ctx.pendingPayment.planName}) proof is awaiting verification. Access for <strong>${ctx.email}</strong> will unlock automatically once verified.
        </div>
      ` : ""}
      <div style="background: #fff; border-radius: 14px; border: 1px solid #e2e8f0; padding: 26px; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 18px; flex-wrap: wrap; gap: 10px;">
          <div>
            <span style="font-size: 11.5px; text-transform: uppercase; color: #64748b; font-weight: 700;">Registered Free User</span>
            <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 2px 0;">${ctx.name}</h2>
            <div style="font-size: 13.5px; color: #2563eb; font-weight: 600;">${ctx.email}</div>
          </div>
          <span style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; font-weight: 800; padding: 6px 14px; border-radius: 20px; font-size: 12.5px;">FREE USER (PREMIUM LOCKED)</span>
        </div>
        <p style="font-size: 13.5px; color: #475569; margin: 0 0 18px 0;">
          PNL Analysis and Closed Draft Positions are unlocked. Purchase a verified subscription plan below to unlock Active Draft Positions &amp; Downloads for <strong>${ctx.email}</strong>:
        </p>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-bottom:18px;">
          ${planPreviewCards}
        </div>
        <button class="btn-select-plan" style="max-width: 220px;" onclick="switchTab('pricing')">💳 Buy Subscription</button>
      </div>
    `;
    return;
  }

  // CASE A (ACTIVE_SUBSCRIBER / LIFETIME OWNER) & CASE C (EXPIRED_SUBSCRIBER)
  const isExpired = ctx.mode === "EXPIRED_SUBSCRIBER";
  const isLifetime = Boolean(ctx.isLifetime);
  const latestPay = ctx.latestPaidPayment || (ctx.payments && ctx.payments[0]) || null;
  const payDesc = isLifetime
    ? "Owner Full Rights (Lifetime)"
    : (latestPay ? `Verified • ₹${Number(latestPay.amount || 0).toLocaleString("en-IN")} (${latestPay.invoiceId})` : "Verified Account");
  setSubCard("subCardPlan", ctx.plan, "#0f172a");
  setSubCard("subCardStart", ctx.startDate || "--", "#0f172a");
  setSubCard("subCardExpiry", isLifetime ? "Lifetime (Never Expires)" : formatIsoDateToDmy(ctx.expiryDate), isExpired ? "#dc2626" : "#059669");
  setSubCard("subCardPayment", payDesc, isLifetime ? "#059669" : "#0f172a");
  setSubCard("subCardStatus", isLifetime ? "LIFETIME ACTIVE" : (isExpired ? "EXPIRED" : `ACTIVE (${ctx.daysLeft}d Left)`), isExpired ? "#dc2626" : "#059669");

  const approvedConfirmations = (ctx.payments || []).filter(p => String(p.status || "").toUpperCase() === "PAID" && p.confirmationMessage);
  const latestConfirm = approvedConfirmations[0];

  container.innerHTML = `
    ${latestConfirm ? `
      <div style="background: #ecfdf5; border: 1px solid #6ee7b7; border-radius: 12px; padding: 14px 18px; margin-bottom: 18px; display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 20px;">✉️</span>
        <div style="font-size: 13px; color: #065f46; line-height: 1.5;">
          <div style="font-weight: 700; margin-bottom: 2px;">Payment Verification Notice (${ctx.email})</div>
          <div>${latestConfirm.confirmationMessage}</div>
        </div>
      </div>
    ` : ""}
    <div style="background: #fff; border-radius: 14px; border: 1px solid ${isExpired ? "#fecaca" : "#e2e8f0"}; padding: 26px; margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 18px; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
        <div>
          <span style="font-size: 11.5px; text-transform: uppercase; color: #64748b; font-weight: 700;">Account Name &amp; Email</span>
          <h2 style="font-size: 20px; color: #0f172a; margin: 4px 0 2px 0;">${ctx.name}</h2>
          <div style="font-size: 13.5px; color: #2563eb; font-weight: 600;">${ctx.email}</div>
        </div>
        <span style="background: ${isExpired ? "#fee2e2" : "#ecfdf5"}; color: ${isExpired ? "#dc2626" : "#059669"}; border: 1px solid ${isExpired ? "#fca5a5" : "#86efac"}; font-weight: 800; padding: 6px 14px; border-radius: 20px; font-size: 13px;">
          ${isLifetime ? "👑 LIFETIME FULL ACCESS" : (isExpired ? "SUBSCRIPTION EXPIRED" : "ACTIVE SUBSCRIBER")}
        </span>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 16px; margin-bottom: 22px;">
        <div style="background: #f8fafc; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <div style="font-size: 12px; color: #64748b; font-weight: 600;">Subscription Plan</div>
          <div style="font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 4px;">${ctx.plan}</div>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <div style="font-size: 12px; color: #64748b; font-weight: 600;">Start Date</div>
          <div style="font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 4px;">${ctx.startDate || "--"}</div>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <div style="font-size: 12px; color: #64748b; font-weight: 600;">Expiry Date</div>
          <div style="font-size: 18px; font-weight: 800; color: ${isExpired ? "#dc2626" : "#059669"}; margin-top: 4px;">${isLifetime ? "∞ Lifetime" : formatIsoDateToDmy(ctx.expiryDate)}</div>
        </div>
        <div style="background: #f8fafc; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <div style="font-size: 12px; color: #64748b; font-weight: 600;">Access Status</div>
          <div style="font-size: 18px; font-weight: 800; color: ${isExpired ? "#dc2626" : "#059669"}; margin-top: 4px;">
            ${isLifetime ? "All Features ON (Lifetime)" : (isExpired ? "Locked (Renew)" : `${ctx.daysLeft} Days Left`)}
          </div>
        </div>
      </div>

      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        ${isLifetime ? "" : `<button class="btn-select-plan" style="max-width: 220px;" onclick="switchTab('pricing')">${isExpired ? "🔄 Renew Subscription" : "⚡ Upgrade Plan"}</button>`}
        ${!isExpired ? `
          <button class="btn-export" onclick="switchTab('trades')">🟢 View Active Draft Positions</button>
          <button class="btn-export" onclick="handleProtectedCsvDownload()">📥 Download Draft CSV</button>
          ${isLifetime ? `<button class="btn-export" onclick="switchTab('analytics')">📈 PNL Analysis</button>` : ""}
        ` : ""}
      </div>
      ${buildUserTelegramAccessCardHtml(ctx)}
    </div>
  `;
}

function renderPaymentsTab(userData) {
  const container = document.getElementById("paymentsTableContainer");
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `<p style="text-align: center; color: #64748b; padding: 30px;">Login with Google to view payment receipts and invoice history.</p>`;
    return;
  }

  const payments = (userData && userData.payments) || [];
  if (payments.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; color: #64748b;">
        <p style="margin-bottom: 12px;">No payment transactions recorded yet.</p>
        <button class="btn-select-plan" style="display: inline-block; max-width: 200px;" onclick="switchTab('pricing')">View Pricing Plans</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="table-responsive">
      <table class="custom-table">
      <thead>
        <tr>
          <th>Invoice ID</th>
          <th>Date</th>
          <th>Plan Name</th>
          <th>Amount</th>
          <th>Payment Mode</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${payments.map(p => {
          const st = (p.status || "PAID").toUpperCase();
          let badgeHtml = `<span style="color: #10b981; font-weight: 700; background: #ecfdf5; padding: 4px 8px; border-radius: 4px;">SUCCESS</span>`;
          if (st === "PENDING_VERIFICATION") {
            badgeHtml = `<span style="color: #b45309; font-weight: 700; background: #fef3c7; padding: 4px 8px; border-radius: 4px;">PENDING UTR</span>`;
          } else if (st === "REJECTED") {
            badgeHtml = `<span style="color: #dc2626; font-weight: 700; background: #fee2e2; padding: 4px 8px; border-radius: 4px;">REJECTED</span>`;
          }
          return `
          <tr>
            <td><strong>${p.invoiceId}</strong></td>
            <td>${p.date}</td>
            <td>${p.planName}</td>
            <td><strong>₹${(p.amount || 0).toLocaleString("en-IN")}</strong></td>
            <td>${p.method || 'UPI / Razorpay'}</td>
            <td>${badgeHtml}</td>
            <td>
              <button class="btn-export" style="padding: 4px 8px; font-size: 11px;" onclick="downloadInvoice('${p.invoiceId}', '${p.planName}', ${p.amount}, '${p.date}')">
                📄 Receipt
              </button>
            </td>
          </tr>
        `;
        }).join("")}
      </tbody>
    </table>
    </div>
  `;
}

// ==========================================
// 6. RAZORPAY PAYMENT SIMULATION FLOW
// ==========================================
function startPlanSubscription(planKey) {
  currentUser = getCurrentUser();
  if (!currentUser || !currentUser.email) {
    window._pendingPlanAfterAuth = planKey;
    showToast("To access premium features and exclusive content, please login and purchase a subscription.");
    openAuthModal();
    return;
  }
  const plans = getDynamicPlans();
  const plan = plans[planKey];
  if (!plan) return;
  selectedPlanForPayment = plan;

  const upiCfg = getUpiConfig();
  const upiUri = buildUpiPayUri(upiCfg, plan);

  document.getElementById("modalPlanName").textContent = plan.name;
  document.getElementById("modalPlanAmount").textContent = `₹${plan.price.toLocaleString("en-IN")}`;
  document.getElementById("modalPlanDuration").textContent = `${plan.durationDays} Days Membership`;
  document.getElementById("modalUserEmail").textContent = currentUser.email;

  const qrImg = document.getElementById("modalUpiQrImg");
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(upiUri)}`;
    qrImg.alt = `UPI QR for ₹${plan.price}`;
  }
  const upiDisplay = document.getElementById("modalUpiIdDisplay");
  if (upiDisplay) upiDisplay.textContent = upiCfg.upiId;

  const upiAppLink = document.getElementById("modalUpiAppLink");
  if (upiAppLink) upiAppLink.href = upiUri;

  const utrInput = document.getElementById("upiUtrInput");
  if (utrInput) utrInput.value = "";
  clearUpiScreenshot();

  const overlay = document.getElementById("razorpayModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function clearUpiScreenshot() {
  uploadedPaymentScreenshotDataUrl = "";
  const input = document.getElementById("upiScreenshotInput");
  const wrap = document.getElementById("upiScreenshotPreviewWrap");
  const img = document.getElementById("upiScreenshotPreviewImg");
  if (input) input.value = "";
  if (wrap) wrap.style.display = "none";
  if (img) img.src = "";
}

function handleUpiScreenshotUpload(event) {
  const file = event && event.target && event.target.files && event.target.files[0];
  if (!file) {
    clearUpiScreenshot();
    return;
  }
  if (!file.type || !file.type.startsWith("image/")) {
    showToast("⚠️ Please select a valid image file (PNG, JPG, WebP).");
    clearUpiScreenshot();
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxDim = 720;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      uploadedPaymentScreenshotDataUrl = canvas.toDataURL("image/jpeg", 0.72);

      const previewImg = document.getElementById("upiScreenshotPreviewImg");
      const previewWrap = document.getElementById("upiScreenshotPreviewWrap");
      const fileNameEl = document.getElementById("upiScreenshotFileName");
      if (previewImg) previewImg.src = uploadedPaymentScreenshotDataUrl;
      if (fileNameEl) fileNameEl.textContent = `${file.name.slice(0, 22)} ✓`;
      if (previewWrap) previewWrap.style.display = "flex";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function closeRazorpayModal() {
  const overlay = document.getElementById("razorpayModalOverlay");
  if (overlay) overlay.classList.remove("active");
  selectedPlanForPayment = null;
}

function copyModalUpiId() {
  const upiCfg = getUpiConfig();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(upiCfg.upiId).then(() => {
      showToast(`UPI ID copied: ${upiCfg.upiId}`);
    }).catch(() => {
      showToast(`UPI ID: ${upiCfg.upiId}`);
    });
  } else {
    showToast(`UPI ID: ${upiCfg.upiId}`);
  }
}

async function submitUpiPaymentUtr() {
  currentUser = getCurrentUser();
  if (!selectedPlanForPayment || !currentUser) return;
  const utrInput = document.getElementById("upiUtrInput");
  const utr = utrInput ? utrInput.value.trim() : "";
  const hasShot = Boolean(uploadedPaymentScreenshotDataUrl);

  if ((!utr || utr.length < 6) && !hasShot) {
    showToast("⚠️ Please enter your 12-digit UTR number or attach a payment screenshot.");
    if (utrInput) utrInput.focus();
    return;
  }

  const now = new Date();
  const invoiceId = `INV-${Date.now().toString().slice(-6)}`;
  const modeParts = [];
  if (utr) modeParts.push(`UTR: ${utr}`);
  if (hasShot) modeParts.push("Screenshot Attached");

  const paymentRecord = {
    invoiceId: invoiceId,
    planId: selectedPlanForPayment.id,
    planName: selectedPlanForPayment.name,
    amount: selectedPlanForPayment.price,
    date: now.toISOString().split("T")[0],
    method: `UPI QR (${modeParts.join(" + ")})`,
    utr: utr || "SCREENSHOT",
    screenshot: uploadedPaymentScreenshotDataUrl || "",
    hasScreenshot: hasShot,
    status: "PENDING_VERIFICATION"
  };

  let userData = getUserIsolatedData(currentUser.email);
  if (!Array.isArray(userData.payments)) userData.payments = [];
  userData.payments.unshift(paymentRecord);
  saveUserIsolatedData(currentUser.email, userData);

  let globalPayments = [];
  try {
    const rawP = localStorage.getItem("liveipo_payments_db");
    if (rawP) globalPayments = JSON.parse(rawP);
  } catch (e) {}
  const fullRecord = {
    ...paymentRecord,
    userEmail: currentUser.email,
    userName: currentUser.name
  };
  globalPayments.unshift(fullRecord);
  try {
    localStorage.setItem("liveipo_payments_db", JSON.stringify(globalPayments));
  } catch (e) {}

  if (_workerPaymentSyncEnabled) {
    try {
      await fetch(`${AUTH_WORKER_URL}/payments/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullRecord)
      });
    } catch (e) {}
  }

  closeRazorpayModal();
  renderAuthUI();
  loadDashboardData();
  showToast(`✓ Payment proof (${invoiceId}) submitted for verification! Subscription for ${currentUser.email} activates once verified.`);
}

function downloadInvoice(id, plan, amount, date) {
  const receiptText = `
========================================
       LIVEIPO OPTIONS SELLING
        OFFICIAL TAX INVOICE
========================================
Invoice ID : ${id}
Date       : ${date}
Customer   : ${currentUser ? currentUser.name : 'Valued Member'}
Email      : ${currentUser ? currentUser.email : '-'}
Plan       : ${plan}
Amount     : INR ${amount}.00
Payment    : Confirmed / Paid Online
GSTIN      : 24AAACL1234F1Z8
Support    : support@liveipo.in
========================================
Thank you for trading with LiveIPO!
  `;

  const blob = new Blob([receiptText], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${id}_receipt.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// ==========================================
// 7. NAVIGATION & MODALS
// ==========================================
function switchTab(tabId) {
  if (!tabId || tabId === "optionchain" || !document.getElementById(`tab-${tabId}`)) {
    tabId = "dashboard";
  }
  currentTab = tabId;

  document.querySelectorAll(".sidebar-menu li").forEach(li => {
    li.classList.toggle("active", li.getAttribute("data-tab") === tabId);
  });

  document.querySelectorAll(".tab-content").forEach(content => {
    content.classList.toggle("active", content.id === `tab-${tabId}`);
  });

  if (tabId === "pricing") {
    syncFrontendPlanCards();
  } else if (tabId === "analytics") {
    renderPnlAnalysisPage();
  } else if (tabId === "trades") {
    renderFrontendTradeHistoryPage();
  }

  const titles = {
    dashboard: { title: "Dashboard", sub: "Overview workspace and portfolio layout" },
    analytics: { title: "PNL Analysis", sub: "Monthly, Quarterly, Yearly & Custom Date Range analysis structure" },
    trades: { title: "Draft Positions", sub: "Active & Closed Draft Positions for educational and analytical study" },
    subscription: { title: "My Subscription", sub: "Current plan, dates, payment details & subscription status" },
    pricing: { title: "Plan & Pricing", sub: "Compare membership plans, validity & pricing options" }
  };

  const info = titles[tabId] || titles.dashboard;
  document.getElementById("mainPageTitle").textContent = info.title;
  document.getElementById("mainPageSubtitle").textContent = info.sub;

  const sidebar = document.getElementById("mainSidebar");
  if (sidebar) sidebar.classList.remove("open");
}

const pnlAnalysisState = {
  period: "yearly",
  anchorYear: 2026,
  anchorMonth: 11, // 0-indexed (11 = Dec)
  customFrom: "2026-04-01",
  customTo: "2026-12-04"
};
let pnlBreakdownExecFilter = "all"; // "all" | "executed" | "not_executed"

function setPnlBreakdownExecFilter(mode) {
  pnlBreakdownExecFilter = ["executed", "not_executed"].includes(mode) ? mode : "all";
  renderPnlAnalysisPage();
}
if (typeof window !== "undefined") {
  window.setPnlBreakdownExecFilter = setPnlBreakdownExecFilter;
}

function normalizeTradeIsoDate(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const dmy = s.match(/^(\d{1,2})-(\d{1,2})-(\d{2,4})$/);
  if (dmy) {
    const dd = dmy[1].padStart(2, "0");
    const mm = dmy[2].padStart(2, "0");
    const yy = dmy[3].length === 2 ? `20${dmy[3]}` : dmy[3];
    return `${yy}-${mm}-${dd}`;
  }
  return "";
}

function getNormalizedPnlTrades() {
  const basketTrades = getMultiStrikeTrades();
  if (!Array.isArray(basketTrades)) return [];
  return basketTrades
    .map(t => {
      const status = String(t.status || "CLOSED").toUpperCase();
      const rawDateField = (status !== "LIVE" && status !== "OPEN")
        ? (t.exitDateIso || t.exitDateTime || t.date)
        : (t.date || t.entryDateTime);
      const isoDate = normalizeTradeIsoDate(String(rawDateField || "").split(" ")[0]);
      const rawProfit = typeof t.totalProfit === "number"
        ? t.totalProfit
        : (Array.isArray(t.legs) ? t.legs.reduce((sum, l) => sum + (Number(l.netPnl) || 0), 0) : 0);
      const commonId = getCommonTradeId(t);
      return {
        tradeId: commonId,
        tradeNo: t.tradeNo,
        isoDate,
        rawDate: t.date || isoDate,
        tradeLabel: commonId,
        symbol: t.index || "NIFTY",
        strategy: t.strategy || "3-Strike Basket",
        status,
        pnl: Math.round(rawProfit)
      };
    })
    .filter(item => Boolean(item.isoDate));
}

function resetTradeHistoryFilters() {
  const idEl = document.getElementById("thSearchTradeId");
  const dateEl = document.getElementById("thFilterDate");
  const outEl = document.getElementById("thFilterOutcome");
  const sortEl = document.getElementById("thSortBy");
  if (idEl) idEl.value = "";
  if (dateEl) dateEl.value = "";
  if (outEl) outEl.value = "all";
  if (sortEl) sortEl.value = "date_desc";
  renderFrontendTradeHistoryPage();
}

function formatLegsCompactPrice(legs, field) {
  if (!Array.isArray(legs) || legs.length === 0) return "--";
  return legs.map(l => `₹${Number(l[field] !== undefined ? l[field] : (l.ltp || 0)).toFixed(1)}`).join(" / ");
}

function formatLegsStrikesBadge(legs) {
  if (!Array.isArray(legs) || legs.length === 0) return "--";
  return legs.map(l => `${l.strike}${l.type}(${l.action})`).join(" · ");
}

function calcBasketTotalLots(legs) {
  if (!Array.isArray(legs) || legs.length === 0) return 0;
  return legs.reduce((sum, l) => sum + (Number(l.lots) || 0), 0);
}

function renderFrontendTradeHistoryPage() {
  const liveBody = document.getElementById("liveNewTradeTableBody");
  const liveBadge = document.getElementById("liveNewTradeCountBadge");
  const lockBanner = document.getElementById("liveTradeAccessBanner");
  const histBody = document.getElementById("tradeHistoryBodyShell");
  if (!liveBody && !histBody) return;

  const allTrades = getMultiStrikeTrades();
  const liveTrades = allTrades.filter(t => String(t.status || "").toUpperCase() === "LIVE");
  const closedTrades = allTrades.filter(t => String(t.status || "").toUpperCase() !== "LIVE");
  const ctx = getUserAccessContext();
  const isSubscriber = ctx.isPremium;

  if (lockBanner) {
    if (isSubscriber) {
      lockBanner.style.display = "none";
      lockBanner.innerHTML = "";
    } else if (ctx.mode === "GUEST") {
      lockBanner.style.display = "flex";
      lockBanner.style.cssText = "display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:12px 16px; background:#fffbeb; border-bottom:1px solid #fde68a; color:#92400e; font-size:13px;";
      lockBanner.innerHTML = `
        <span>🔒 <strong>Guest User:</strong> To access premium features and exclusive content, please login and purchase a subscription.</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn-select-plan" style="width:auto; padding:6px 12px; font-size:12px;" onclick="openAuthModal()">🔐 Login / Sign Up</button>
          <button type="button" class="btn-export" style="padding:6px 12px; font-size:12px;" onclick="switchTab('pricing')">💳 Plans &amp; Pricing</button>
        </div>
      `;
    } else if (ctx.mode === "EXPIRED_SUBSCRIBER") {
      lockBanner.style.display = "flex";
      lockBanner.style.cssText = "display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:12px 16px; background:#fef2f2; border-bottom:1px solid #fecaca; color:#991b1b; font-size:13px;";
      lockBanner.innerHTML = `
        <span>⚠️ <strong>Subscription Expired (${formatIsoDateToDmy(ctx.expiryDate)}):</strong> Your study access is paused. Closed Draft Positions remain visible — renew to unlock Active Draft Positions.</span>
        <button type="button" class="btn-select-plan" style="width:auto; padding:6px 14px; font-size:12px;" onclick="switchTab('pricing')">🔄 Renew Subscription</button>
      `;
    } else {
      lockBanner.style.display = "flex";
      lockBanner.style.cssText = "display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:12px 16px; background:#eff6ff; border-bottom:1px solid #bfdbfe; color:#1e3a8a; font-size:13px;";
      lockBanner.innerHTML = `
        <span>🔐 <strong>Free Account (${ctx.email}):</strong> ${ctx.pendingPayment ? `Payment <code>${ctx.pendingPayment.invoiceId}</code> is awaiting verification.` : "Active Draft Positions &amp; Entry prices are locked for Free users."}</span>
        <button type="button" class="btn-select-plan" style="width:auto; padding:6px 14px; font-size:12px;" onclick="switchTab('pricing')">💳 Buy Subscription</button>
      `;
    }
  }

  // 1. Render "Live Trade / New Trade" section using screenshot 3-row grouped format
  const executedMap = ctx.isLoggedIn ? getUserExecutedTradesMap(ctx.email) : {};
  const thScope = getEffectiveTradeHistoryScope();
  styleScopePillButtons("thScopeMyBtn", "thScopeOverallBtn", thScope);
  const thHeading = document.getElementById("thSummaryHeading");
  const thMyBtnEl = document.getElementById("thScopeMyBtn");
  const myTakenClosedCount = closedTrades.filter(t => isTradeExecutedInMap(executedMap, t)).length;
  const myTakenLiveCount = liveTrades.filter(t => isTradeExecutedInMap(executedMap, t)).length;
  const myTakenCount = myTakenClosedCount + myTakenLiveCount;
  if (thMyBtnEl) {
    thMyBtnEl.textContent = ctx.isLoggedIn
      ? `👤 My Selected Draft Positions (${myTakenClosedCount} Closed${myTakenLiveCount ? ` + ${myTakenLiveCount} Active` : ""})`
      : "👤 My Selected Draft Positions";
  }

  const filterTradeId = (document.getElementById("thSearchTradeId")?.value || "").trim().toUpperCase();
  const visibleLiveTrades = filterTradeId
    ? liveTrades.filter(t => getCommonTradeId(t).includes(filterTradeId) || String(t.strategy || "").toUpperCase().includes(filterTradeId))
    : liveTrades;

  if (liveBadge) {
    liveBadge.textContent = `${liveTrades.length} Active Draft Position${liveTrades.length === 1 ? "" : "s"}`;
  }
  if (liveBody) {
    liveBody.innerHTML = buildGroupedBasketRowsHtml(visibleLiveTrades, {
      isSubscriber,
      showAdminButtons: false,
      showNewOnFirst: true,
      showExecutionToggle: ctx.isLoggedIn,
      executedMap,
      priceField: "ltp",
      emptyColspan: 14,
      emptyMessage: filterTradeId
        ? `No active draft position matching "${escapePlanHtml(filterTradeId)}".`
        : "No Active Draft Positions right now &mdash; any new draft position published from Admin Panel will appear here automatically."
    });
  }

  // 2. Compute A. Trade Summary from either My Taken Trades or Overall Platform Closed Trades
  const scopedClosedTrades = (ctx.isLoggedIn && thScope === "my")
    ? closedTrades.filter(t => isTradeExecutedInMap(executedMap, t))
    : closedTrades;
  if (thHeading) {
    thHeading.textContent = (ctx.isLoggedIn && thScope === "my")
      ? `A. My Executed Draft Positions Summary (${scopedClosedTrades.length} Taken)`
      : `A. Closed Draft Positions Summary (${closedTrades.length} Common Positions)`;
  }

  let sumProfit = 0;
  let sumLoss = 0;
  let wins = 0;
  let losses = 0;
  scopedClosedTrades.forEach(t => {
    const p = Math.round(t.totalProfit || 0);
    if (p > 0) {
      sumProfit += p;
      wins += 1;
    } else if (p < 0) {
      sumLoss += p;
      losses += 1;
    }
  });
  const sumNet = sumProfit + sumLoss;

  const setSum = (id, text, color) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    if (color) el.style.color = color;
  };
  setSum("thSumTotalTrades", String(scopedClosedTrades.length));
  setSum("thSumTotalProfit", `+₹${sumProfit.toLocaleString("en-IN")}`, "#059669");
  setSum("thSumTotalLoss", sumLoss < 0 ? `-₹${Math.abs(sumLoss).toLocaleString("en-IN")}` : "₹0", "#dc2626");
  setSum("thSumNetPnl", formatSignedInr(sumNet), sumNet > 0 ? "#059669" : (sumNet < 0 ? "#dc2626" : "#0f172a"));
  setSum("thSumWins", String(wins), "#059669");
  setSum("thSumLosses", String(losses), "#dc2626");

  // 3. Apply Filters & Sort to B. Trade History Table (Closed Trades - Screenshot 3-Row Basket Layout)
  if (!histBody) return;
  const filterDate = (document.getElementById("thFilterDate")?.value || "").trim();
  const filterOutcome = document.getElementById("thFilterOutcome")?.value || "all";
  const sortBy = document.getElementById("thSortBy")?.value || "date_desc";

  let filtered = scopedClosedTrades.map(t => {
    const closeIso = normalizeTradeIsoDate(String(t.exitDateIso || t.exitDateTime || t.date || "").split(" ")[0]);
    return {
      raw: t,
      closeIso,
      pnl: Math.round(t.totalProfit || 0)
    };
  });

  if (filterDate) {
    filtered = filtered.filter(item => {
      const entryIso = normalizeTradeIsoDate(String(item.raw.date || "").split(" ")[0]);
      return item.closeIso === filterDate || entryIso === filterDate;
    });
  }
  if (filterTradeId) {
    filtered = filtered.filter(item => {
      const cid = getCommonTradeId(item.raw);
      return cid.includes(filterTradeId) || String(item.raw.strategy || "").toUpperCase().includes(filterTradeId);
    });
  }
  if (filterOutcome === "profit") {
    filtered = filtered.filter(item => item.pnl > 0);
  } else if (filterOutcome === "loss") {
    filtered = filtered.filter(item => item.pnl < 0);
  }

  filtered.sort((a, b) => {
    if (sortBy === "pnl_desc") return b.pnl - a.pnl;
    if (sortBy === "pnl_asc") return a.pnl - b.pnl;
    if (a.closeIso !== b.closeIso) return b.closeIso.localeCompare(a.closeIso);
    return (b.raw.tradeNo || 0) - (a.raw.tradeNo || 0);
  });

  const orderedClosed = filtered.map(item => item.raw);
  const emptyHistoryMsg = (ctx.isLoggedIn && thScope === "my" && closedTrades.length > 0 && myTakenClosedCount === 0)
    ? `You haven't marked any Closed trade as Executed yet (My Closed P&amp;L is ₹0). <button type="button" class="btn-select-plan" style="width:auto; display:inline-block; padding:4px 12px; font-size:12px; margin-left:6px;" onclick="setTradeHistoryScope('overall')">Mark Trades Executed / Not</button>`
    : (closedTrades.length === 0
        ? "No Closed Draft Positions yet &mdash; once Admin closes an Active Draft Position, it moves here automatically."
        : "No Closed Draft Positions match your selected Trade ID / Date / Profit-Loss filter.");

  histBody.innerHTML = buildGroupedBasketRowsHtml(orderedClosed, {
    isSubscriber: true,
    showAdminButtons: false,
    showNewOnFirst: false,
    showExecutionToggle: true,
    executedMap,
    priceField: "exitPrice",
    emptyColspan: 14,
    emptyMessage: emptyHistoryMsg
  });
}

function computePnlDateBounds() {
  const { period, anchorYear, anchorMonth, customFrom, customTo } = pnlAnalysisState;
  const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = n => String(n).padStart(2, "0");

  if (period === "monthly") {
    const lastDay = new Date(anchorYear, anchorMonth + 1, 0).getDate();
    return {
      startIso: `${anchorYear}-${pad(anchorMonth + 1)}-01`,
      endIso: `${anchorYear}-${pad(anchorMonth + 1)}-${pad(lastDay)}`,
      label: `${monthNamesShort[anchorMonth]} ${anchorYear}`,
      months: [{ year: anchorYear, month: anchorMonth }]
    };
  }

  if (period === "quarterly") {
    const qIndex = Math.floor(anchorMonth / 3);
    const startM = qIndex * 3;
    const endM = startM + 2;
    const lastDay = new Date(anchorYear, endM + 1, 0).getDate();
    return {
      startIso: `${anchorYear}-${pad(startM + 1)}-01`,
      endIso: `${anchorYear}-${pad(endM + 1)}-${pad(lastDay)}`,
      label: `Q${qIndex + 1} ${anchorYear} (${monthNamesShort[startM]}–${monthNamesShort[endM]})`,
      months: [
        { year: anchorYear, month: startM },
        { year: anchorYear, month: startM + 1 },
        { year: anchorYear, month: startM + 2 }
      ]
    };
  }

  if (period === "custom") {
    let from = customFrom || "2026-04-01";
    let to = customTo || "2026-12-04";
    if (from > to) {
      const tmp = from;
      from = to;
      to = tmp;
    }
    const [sy, sm] = from.split("-").map(Number);
    const [ey, em] = to.split("-").map(Number);
    const months = [];
    let cy = sy;
    let cm = sm - 1;
    let guard = 0;
    while ((cy < ey || (cy === ey && cm <= em - 1)) && guard < 36) {
      months.push({ year: cy, month: cm });
      cm += 1;
      if (cm > 11) {
        cm = 0;
        cy += 1;
      }
      guard++;
    }
    return {
      startIso: from,
      endIso: to,
      label: "Custom Date Range",
      months
    };
  }

  // Default: Yearly PNL (JAN .. DEC)
  const months = [];
  for (let m = 0; m < 12; m++) {
    months.push({ year: anchorYear, month: m });
  }
  return {
    startIso: `${anchorYear}-01-01`,
    endIso: `${anchorYear}-12-31`,
    label: `Year ${anchorYear}`,
    months
  };
}

function setPnlPeriodShell(period) {
  pnlAnalysisState.period = ["monthly", "quarterly", "yearly", "custom"].includes(period) ? period : "yearly";

  document.querySelectorAll(".pnl-period-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-period") === pnlAnalysisState.period);
  });

  const customWrap = document.getElementById("pnlCustomDateWrap");
  const stepWrap = document.getElementById("pnlStepControls");
  if (customWrap) {
    customWrap.style.display = pnlAnalysisState.period === "custom" ? "flex" : "none";
  }
  if (stepWrap) {
    stepWrap.style.display = pnlAnalysisState.period === "custom" ? "none" : "inline-flex";
  }
  renderPnlAnalysisPage();
}

function shiftPnlPeriod(delta) {
  const step = delta >= 0 ? 1 : -1;
  if (pnlAnalysisState.period === "yearly") {
    pnlAnalysisState.anchorYear += step;
  } else if (pnlAnalysisState.period === "quarterly") {
    let totalM = pnlAnalysisState.anchorYear * 12 + pnlAnalysisState.anchorMonth + step * 3;
    pnlAnalysisState.anchorYear = Math.floor(totalM / 12);
    pnlAnalysisState.anchorMonth = ((totalM % 12) + 12) % 12;
  } else if (pnlAnalysisState.period === "monthly") {
    let totalM = pnlAnalysisState.anchorYear * 12 + pnlAnalysisState.anchorMonth + step;
    pnlAnalysisState.anchorYear = Math.floor(totalM / 12);
    pnlAnalysisState.anchorMonth = ((totalM % 12) + 12) % 12;
  }
  renderPnlAnalysisPage();
}

function applyCustomPnlRange() {
  const fromEl = document.getElementById("pnlDateFrom");
  const toEl = document.getElementById("pnlDateTo");
  const fromVal = fromEl ? fromEl.value : "";
  const toVal = toEl ? toEl.value : "";
  if (!fromVal || !toVal) {
    showToast("⚠️ Please select both From and To dates.");
    return;
  }
  if (fromVal > toVal) {
    pnlAnalysisState.customFrom = toVal;
    pnlAnalysisState.customTo = fromVal;
    if (fromEl) fromEl.value = pnlAnalysisState.customFrom;
    if (toEl) toEl.value = pnlAnalysisState.customTo;
  } else {
    pnlAnalysisState.customFrom = fromVal;
    pnlAnalysisState.customTo = toVal;
  }
  pnlAnalysisState.period = "custom";
  renderPnlAnalysisPage();
}

function formatSignedInr(val) {
  const rounded = Math.round(val || 0);
  if (rounded > 0) return `+₹${rounded.toLocaleString("en-IN")}`;
  if (rounded < 0) return `-₹${Math.abs(rounded).toLocaleString("en-IN")}`;
  return "₹0";
}

function showPnlHeatmapTooltip(cell, event) {
  const tip = document.getElementById("pnlHeatmapTooltip");
  if (!tip || !cell) return;
  const text = cell.getAttribute("data-tooltip");
  if (!text) return;
  tip.textContent = text;
  tip.style.display = "block";
  const rect = cell.getBoundingClientRect();
  const left = Math.min(window.innerWidth - tip.offsetWidth - 12, Math.max(12, rect.left + rect.width / 2 - tip.offsetWidth / 2));
  const top = Math.max(8, rect.top - tip.offsetHeight - 8);
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hidePnlHeatmapTooltip() {
  const tip = document.getElementById("pnlHeatmapTooltip");
  if (tip) tip.style.display = "none";
}

function renderPnlAnalysisPage() {
  const gridEl = document.getElementById("pnlHeatmapGrid");
  if (!gridEl) return;

  const accessCtx = getUserAccessContext();
  const pnlScope = getEffectivePnlScope();
  styleScopePillButtons("pnlScopeMyBtn", "pnlScopeOverallBtn", pnlScope);
  const executedMap = accessCtx.isLoggedIn ? getUserExecutedTradesMap(accessCtx.email) : {};

  const bounds = computePnlDateBounds();
  const rangeBadge = document.getElementById("pnlActiveRangeBadge");
  const periodLabel = document.getElementById("pnlSelectedPeriodLabel");
  if (rangeBadge) rangeBadge.textContent = `🕒 ${bounds.startIso} to ${bounds.endIso}`;
  if (periodLabel) periodLabel.textContent = bounds.label;

  const allTrades = getNormalizedPnlTrades();
  const allClosedInRange = allTrades
    .filter(t => t.status !== "LIVE" && t.status !== "OPEN" && t.isoDate >= bounds.startIso && t.isoDate <= bounds.endIso)
    .sort((a, b) => (a.isoDate < b.isoDate ? 1 : (b.tradeNo || 0) - (a.tradeNo || 0)));
  const allLiveInRange = allTrades
    .filter(t => (t.status === "LIVE" || t.status === "OPEN") && t.isoDate >= bounds.startIso && t.isoDate <= bounds.endIso)
    .sort((a, b) => (b.tradeNo || 0) - (a.tradeNo || 0));

  const executedClosedInRange = allClosedInRange.filter(t => isTradeExecutedInMap(executedMap, t));
  const notExecutedClosedInRange = allClosedInRange.filter(t => !isTradeExecutedInMap(executedMap, t));
  const executedLiveInRange = allLiveInRange.filter(t => isTradeExecutedInMap(executedMap, t));
  const notExecutedLiveInRange = allLiveInRange.filter(t => !isTradeExecutedInMap(executedMap, t));

  const sumPnl = list => list.reduce((sum, t) => sum + t.pnl, 0);
  const overallClosedNet = sumPnl(allClosedInRange);
  const overallLiveNet = sumPnl(allLiveInRange);
  const executedClosedNet = sumPnl(executedClosedInRange);
  const executedLiveNet = sumPnl(executedLiveInRange);
  const notExecutedClosedNet = sumPnl(notExecutedClosedInRange);
  const notExecutedLiveNet = sumPnl(notExecutedLiveInRange);

  const isMyScope = accessCtx.isLoggedIn && pnlScope === "my";
  const rangeTrades = isMyScope ? executedClosedInRange : allClosedInRange;
  const liveOpenTrades = isMyScope ? executedLiveInRange : allLiveInRange;

  const totalExecCount = executedClosedInRange.length + executedLiveInRange.length;
  const totalMissedCount = notExecutedClosedInRange.length + notExecutedLiveInRange.length;

  const noticeBanner = document.getElementById("pnlUserNoticeBanner");
  if (noticeBanner) {
    if (!accessCtx.isLoggedIn) {
      noticeBanner.innerHTML = `
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 11px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; color: #334155;">
          <span>🌐 <strong>Overall Platform P&amp;L (Common Record):</strong> Login with your email to separate <strong>My Selected Draft Positions</strong> vs <strong>Other Draft Positions</strong>.</span>
          <button type="button" class="btn-select-plan" style="max-width: 170px; padding: 6px 12px; font-size: 12px;" onclick="openAuthModal()">🔐 Login / Sign Up</button>
        </div>
      `;
    } else if (isMyScope) {
      const liveText = accessCtx.isPremium ? ` | Active Draft: <strong>${formatSignedInr(executedLiveNet)}</strong>` : "";
      noticeBanner.innerHTML = `
        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 11px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; color: #1e3a8a;">
          <span>👤 <strong>My Draft Positions P&amp;L (${accessCtx.email}):</strong> ✅ <strong>${totalExecCount} Selected</strong> (${executedClosedInRange.length} Closed, ${executedLiveInRange.length} Active — Realised: <strong>${formatSignedInr(executedClosedNet)}</strong>${liveText}) &bull; ❌ <strong>${totalMissedCount} Not Selected</strong> (Overall Only)</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-export" style="padding: 5px 11px; font-size: 12px;" onclick="switchTab('trades')">✅ Go to Draft Positions</button>
            <button type="button" class="btn-export" style="padding: 5px 11px; font-size: 12px;" onclick="setGlobalPnlScope('overall')">🌐 View Overall</button>
          </div>
        </div>
      `;
    } else {
      noticeBanner.innerHTML = `
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 11px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; color: #065f46;">
          <span>🌐 <strong>Overall Draft Positions P&amp;L (${accessCtx.email}):</strong> ✅ <strong>${totalExecCount} Selected</strong> &bull; ❌ <strong>${totalMissedCount} Not Selected</strong>. નીચે ટેબલમાં બટનથી સીધું માર્ક કરી શકાય છે.</span>
          <button type="button" class="btn-export" style="padding: 5px 11px; font-size: 12px;" onclick="setGlobalPnlScope('my')">👤 Switch to My Draft P&amp;L</button>
        </div>
      `;
    }
  }

  const bifurSummaryEl = document.getElementById("pnlBifurcationSummary");
  if (bifurSummaryEl) {
    if (accessCtx.isLoggedIn) {
      const execLiveDisplay = accessCtx.isPremium ? formatSignedInr(executedLiveNet) : "🔒 Locked";
      const missedLiveDisplay = accessCtx.isPremium ? formatSignedInr(notExecutedLiveNet) : "🔒 Locked";
      const allLiveDisplay = accessCtx.isPremium ? formatSignedInr(overallLiveNet) : "🔒 Locked";
      bifurSummaryEl.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:12px;">
          <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:10px; padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:12px; font-weight:700; color:#15803d;">✅ Selected Draft Positions (My P&amp;L)</span>
              <span style="background:#dcfce7; color:#166534; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">${totalExecCount} Draft${totalExecCount === 1 ? "" : "s"}</span>
            </div>
            <div style="font-size:12.5px; color:#1e293b;">Closed Draft (${executedClosedInRange.length}): <strong>${formatSignedInr(executedClosedNet)}</strong> &bull; Active Draft (${executedLiveInRange.length}): <strong>${execLiveDisplay}</strong></div>
          </div>
          <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:12px; font-weight:700; color:#c2410c;">❌ Not Executed (Overall Only)</span>
              <span style="background:#ffedd5; color:#9a3412; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">${totalMissedCount} Trade${totalMissedCount === 1 ? "" : "s"}</span>
            </div>
            <div style="font-size:12.5px; color:#1e293b;">Closed (${notExecutedClosedInRange.length}): <strong>${formatSignedInr(notExecutedClosedNet)}</strong> &bull; Live (${notExecutedLiveInRange.length}): <strong>${missedLiveDisplay}</strong></div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:12px; font-weight:700; color:#334155;">🌐 Overall Platform Total</span>
              <span style="background:#e2e8f0; color:#1e293b; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">${allClosedInRange.length + allLiveInRange.length} Total</span>
            </div>
            <div style="font-size:12.5px; color:#1e293b;">Closed (${allClosedInRange.length}): <strong>${formatSignedInr(overallClosedNet)}</strong> &bull; Live (${allLiveInRange.length}): <strong>${allLiveDisplay}</strong></div>
          </div>
        </div>
      `;
    } else {
      bifurSummaryEl.innerHTML = "";
    }
  }

  // Aggregate daily Realised P&L inside selected range (strictly obeys active scope)
  const dailyMap = {};
  let totalProfit = 0;
  let totalLoss = 0;
  let realisedPnl = 0;
  let unrealisedPnl = 0;

  liveOpenTrades.forEach(t => {
    unrealisedPnl += t.pnl;
  });

  rangeTrades.forEach(t => {
    if (!dailyMap[t.isoDate]) {
      dailyMap[t.isoDate] = { pnl: 0, count: 0 };
    }
    dailyMap[t.isoDate].pnl += t.pnl;
    dailyMap[t.isoDate].count += 1;

    if (t.pnl > 0) totalProfit += t.pnl;
    else if (t.pnl < 0) totalLoss += t.pnl;
    realisedPnl += t.pnl;
  });

  const netPnl = totalProfit + totalLoss;
  let profitDays = 0;
  let lossDays = 0;
  let maxAbsDaily = 1;
  Object.keys(dailyMap).forEach(k => {
    const val = dailyMap[k].pnl;
    if (val > 0) profitDays++;
    else if (val < 0) lossDays++;
    if (Math.abs(val) > maxAbsDaily) maxAbsDaily = Math.abs(val);
  });

  // Update 3 Top Metric Cards
  const cardProfit = document.getElementById("pnlCardTotalProfit");
  const cardLoss = document.getElementById("pnlCardTotalLoss");
  const cardNet = document.getElementById("pnlCardNetPnl");
  const cardNetSub = document.getElementById("pnlCardNetSubtext");

  if (cardProfit) cardProfit.textContent = `+₹${Math.round(totalProfit).toLocaleString("en-IN")}`;
  if (cardLoss) cardLoss.textContent = totalLoss < 0 ? `-₹${Math.abs(Math.round(totalLoss)).toLocaleString("en-IN")}` : "₹0";
  if (cardNet) {
    cardNet.textContent = formatSignedInr(netPnl);
    cardNet.style.color = netPnl > 0 ? "#16a34a" : (netPnl < 0 ? "#dc2626" : "#0f172a");
  }
  if (cardNetSub) cardNetSub.textContent = `${bounds.label} (${rangeTrades.length} trades)`;

  // Update Bottom Summary Strip (Zerodha-style bar)
  const setStrip = (id, val, colorBySign) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = formatSignedInr(val);
    el.className = "pnl-strip-val";
    if (colorBySign) {
      if (val > 0) el.classList.add("profit");
      else if (val < 0) el.classList.add("loss");
    }
  };
  setStrip("stripRealisedPnl", realisedPnl, true);
  setStrip("stripNetRealisedPnl", realisedPnl, true);
  if (accessCtx.isPremium) {
    setStrip("stripUnrealisedPnl", unrealisedPnl, true);
  } else {
    const unrEl = document.getElementById("stripUnrealisedPnl");
    if (unrEl) {
      unrEl.innerHTML = `<span style="color:#b45309; font-size:13px; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked</span>`;
      unrEl.className = "pnl-strip-val";
    }
  }
  const pCntEl = document.getElementById("stripProfitCount");
  const lCntEl = document.getElementById("stripLossCount");
  if (pCntEl) pCntEl.textContent = `${profitDays} Days`;
  if (lCntEl) lCntEl.textContent = `${lossDays} Days`;

  // Render Monthly Calendar Blocks
  const monthLabels = ["JAN", "FEB", "MAR", "APR", "MAY", "JUNE", "JULY", "AUG", "SEPT", "OCT", "NOV", "DEC"];
  const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = n => String(n).padStart(2, "0");

  gridEl.innerHTML = bounds.months.map(({ year, month }) => {
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0 .. Sunday = 6

    let cellsHtml = "";
    for (let s = 0; s < startOffset; s++) {
      cellsHtml += `<span class="pnl-cell spacer"></span>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${pad(month + 1)}-${pad(d)}`;
      const inRange = iso >= bounds.startIso && iso <= bounds.endIso;
      const prettyDate = `${monthNamesShort[month]} ${d}, ${year}`;

      if (!inRange) {
        cellsHtml += `<span class="pnl-cell lvl-outside"></span>`;
        continue;
      }

      const dayInfo = dailyMap[iso];
      let cls = "lvl-empty";
      let tip = `No data on ${prettyDate}`;

      if (dayInfo) {
        const ratio = Math.abs(dayInfo.pnl) / maxAbsDaily;
        if (dayInfo.pnl > 0) {
          cls = ratio >= 0.66 ? "lvl-profit-high" : (ratio >= 0.3 ? "lvl-profit-med" : "lvl-profit-low");
          tip = `${prettyDate}: ${formatSignedInr(dayInfo.pnl)} (${dayInfo.count} trade${dayInfo.count > 1 ? "s" : ""})`;
        } else if (dayInfo.pnl < 0) {
          cls = ratio >= 0.66 ? "lvl-loss-high" : (ratio >= 0.3 ? "lvl-loss-med" : "lvl-loss-low");
          tip = `${prettyDate}: ${formatSignedInr(dayInfo.pnl)} (${dayInfo.count} trade${dayInfo.count > 1 ? "s" : ""})`;
        } else {
          cls = "lvl-even";
          tip = `${prettyDate}: ₹0 (Breakeven)`;
        }
      }

      cellsHtml += `<span class="pnl-cell interactive ${cls}" data-date="${iso}" data-tooltip="${tip}" onmouseenter="showPnlHeatmapTooltip(this, event)" onmouseleave="hidePnlHeatmapTooltip()"></span>`;
    }

    const mTitle = bounds.months.length > 12 ? `${monthLabels[month]} '${String(year).slice(-2)}` : monthLabels[month];
    return `
      <div class="pnl-month-block">
        <div class="pnl-month-grid">${cellsHtml}</div>
        <div class="pnl-month-label">${mTitle}</div>
      </div>
    `;
  }).join("");

  // Render Range Breakdown Table (always shows Closed + Live trades clearly bifurcated between Executed vs Not Executed)
  const tbody = document.getElementById("pnlRangeTableBody");
  const tfoot = document.getElementById("pnlRangeTableFoot");
  const countBadge = document.getElementById("pnlTableCountBadge");
  const combinedInRange = [...allLiveInRange, ...allClosedInRange];
  const filteredBreakdown = combinedInRange.filter(t => {
    const isTaken = isTradeExecutedInMap(executedMap, t);
    if (pnlBreakdownExecFilter === "executed") return isTaken;
    if (pnlBreakdownExecFilter === "not_executed") return !isTaken;
    return true;
  });

  const allFilterBtn = document.getElementById("pnlExecFilterAllBtn");
  const takenFilterBtn = document.getElementById("pnlExecFilterTakenBtn");
  const missedFilterBtn = document.getElementById("pnlExecFilterMissedBtn");
  const styleBreakdownFilter = (btn, active, label) => {
    if (!btn) return;
    btn.textContent = label;
    btn.style.background = active ? "#0f172a" : "transparent";
    btn.style.color = active ? "#ffffff" : "#475569";
  };
  styleBreakdownFilter(allFilterBtn, pnlBreakdownExecFilter === "all", `📋 All Trades (${combinedInRange.length})`);
  styleBreakdownFilter(takenFilterBtn, pnlBreakdownExecFilter === "executed", `✅ Executed (${totalExecCount})`);
  styleBreakdownFilter(missedFilterBtn, pnlBreakdownExecFilter === "not_executed", `❌ Not Executed (${totalMissedCount})`);

  if (countBadge) {
    countBadge.textContent = `${filteredBreakdown.length} Trade${filteredBreakdown.length === 1 ? "" : "s"} Shown`;
  }

  if (tbody) {
    if (filteredBreakdown.length === 0) {
      const emptyMsg = pnlBreakdownExecFilter === "executed"
        ? `No <strong>Executed</strong> trades in this range yet (My P&amp;L = ₹0). <button type="button" class="btn-export" style="margin-left:8px; padding:4px 10px; font-size:12px;" onclick="setPnlBreakdownExecFilter('all')">📋 View All &amp; Mark Executed</button>`
        : `No trades recorded between <strong>${bounds.startIso}</strong> and <strong>${bounds.endIso}</strong>.`;
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 32px 16px; color: #64748b;">
            ${emptyMsg}
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = filteredBreakdown.map(t => {
        const isLiveRow = t.status === "LIVE" || t.status === "OPEN";
        const isLockedLive = isLiveRow && !accessCtx.isPremium;
        const isPos = t.pnl > 0;
        const isNeg = t.pnl < 0;
        const pnlColor = isPos ? "#16a34a" : (isNeg ? "#dc2626" : "#475569");
        const statusCls = isLiveRow
          ? "background:#dcfce7; color:#166534;"
          : "background:#f1f5f9; color:#475569;";
        const isTaken = isTradeExecutedInMap(executedMap, t);
        const cid = escapePlanHtml(t.tradeId || t.tradeLabel);
        const takenCellBtn = (!isLiveRow || accessCtx.isPremium)
          ? buildTradeExecutionToggleHtml(t.tradeId || t.tradeNo, isTaken, { compact: false })
          : `<span style="color:#b45309; font-size:11px; font-weight:600; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Unlock to Mark</span>`;
        const scopeBadgeHtml = isTaken
          ? `<span style="display:inline-block; background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:6px; padding:3px 8px; font-size:11px; font-weight:700;">✅ In My Executed P&amp;L</span>`
          : `<span style="display:inline-block; background:#fff7ed; color:#c2410c; border:1px solid #fed7aa; border-radius:6px; padding:3px 8px; font-size:11px; font-weight:600;">🌐 Overall Only (Not Executed)</span>`;
        const pnlCellHtml = isLockedLive
          ? `<span style="color:#b45309; font-size:12px; font-weight:700; cursor:pointer;" onclick="handleLockedFeatureClick()">🔒 Locked Live P&amp;L</span>`
          : `<span style="font-weight:700; color:${pnlColor};">${formatSignedInr(t.pnl)}</span>${(!isTaken && isMyScope) ? `<div style="font-size:10px; color:#94a3b8; font-weight:600;">(Not in My P&amp;L)</div>` : ""}`;
        const rowBg = isTaken ? "#ffffff" : (isMyScope ? "#fafafa" : "#ffffff");
        return `
          <tr style="background:${rowBg};">
            <td><strong>${t.isoDate}</strong></td>
            <td><button type="button" class="trade-id-chip" onclick="openTradeDetailByIdModal('${cid}')" title="View Full Basket Details (${cid})">${cid}</button></td>
            <td><strong>${t.symbol}</strong></td>
            <td>${t.strategy}</td>
            <td><span style="${statusCls} padding: 3px 8px; border-radius: 5px; font-size: 11px; font-weight: 700;">${isLiveRow ? "ACTIVE DRAFT (Unrealised)" : "CLOSED DRAFT (Realised)"}</span></td>
            <td>${takenCellBtn}</td>
            <td>${scopeBadgeHtml}</td>
            <td>${pnlCellHtml}</td>
          </tr>
        `;
      }).join("");
    }
  }

  if (tfoot) {
    const netColor = netPnl > 0 ? "#16a34a" : (netPnl < 0 ? "#dc2626" : "#0f172a");
    const liveNote = (accessCtx.isPremium && liveOpenTrades.length > 0)
      ? ` &bull; Unrealised Live: ${formatSignedInr(unrealisedPnl)}`
      : "";
    const overallRefRow = isMyScope
      ? `<tr style="background: #ffffff; border-top: 1px solid #e2e8f0;">
           <td colspan="7" style="text-align: right; font-weight: 600; color: #64748b; padding: 9px 16px; font-size: 12.5px;">
             🌐 Overall Platform Closed P&amp;L Reference (${allClosedInRange.length} Total Closed):
           </td>
           <td style="font-size: 13px; font-weight: 700; color: #334155; padding: 9px 16px;">
             ${formatSignedInr(overallClosedNet)}
           </td>
         </tr>`
      : "";
    tfoot.innerHTML = `
      <tr style="background: #f8fafc; border-top: 2px solid #cbd5e1;">
        <td colspan="7" style="text-align: right; font-weight: 700; color: #0f172a; padding: 12px 16px;">
          ${isMyScope ? "👤 My Executed Realised P&amp;L" : "🌐 Overall Range Realised P&amp;L"} (${bounds.startIso} to ${bounds.endIso}${liveNote}):
        </td>
        <td style="font-size: 15px; font-weight: 800; color: ${netColor}; padding: 12px 16px;">
          ${formatSignedInr(netPnl)}
        </td>
      </tr>
      ${overallRefRow}
    `;
  }
}

function openAuthModal() {
  clearAuthFormError();
  const modal = document.getElementById("authModalOverlay");
  if (modal) modal.classList.add("active");
  ensureGoogleGsiInitialized();
}

function closeAuthModal() {
  clearAuthFormError();
  const modal = document.getElementById("authModalOverlay");
  if (modal) modal.classList.remove("active");
}

function toggleMobileSidebar() {
  document.getElementById("mainSidebar").classList.toggle("open");
}

function showToast(msg) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function exportTradesCSV() {
  const trades = getAllTrades();
  let csv = "ID,Date,Index,Strategy,Strike,Action,EntryPrice,ExitPrice,PnL,Status\n";
  trades.forEach(t => {
    csv += `"${t.id}","${t.date}","${t.index}","${t.strategy}","${t.strike}","${t.action}",${t.entryPrice},${t.currentPrice || t.targetPrice},${t.pnl || 0},"${t.status}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `liveipo_trades_${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ==========================================
// 8. NSE LIVE OPTION CHAIN REAL-TIME ENGINE
// Strictly follows Tuesday Expiry Rule:
// NIFTY & FINNIFTY Expiry: Every Tuesday (મંગળવાર)
// If Tuesday is a holiday -> Monday (સોમવાર)
// If Monday is a holiday -> Friday (શુક્રવાર)
// ==========================================
const NSE_EXPIRIES = {
  NIFTY: [
    "23-Nov-2026", // Preponed to Monday (Tue 24-Nov Holiday)
    "01-Dec-2026", // Tuesday
    "08-Dec-2026", // Tuesday
    "15-Dec-2026", // Tuesday
    "22-Dec-2026", // Tuesday
    "29-Dec-2026", // Tuesday (Monthly Expiry)
    "05-Jan-2027", // Tuesday
    "12-Jan-2027", // Tuesday
    "19-Jan-2027", // Tuesday
    "25-Jan-2027", // Preponed to Monday (Tue 26-Jan Republic Day Holiday)
    "02-Feb-2027", // Tuesday
    "09-Feb-2027", // Tuesday
    "16-Feb-2027", // Tuesday
    "23-Feb-2027", // Tuesday (Monthly Expiry)
    "02-Mar-2027", // Tuesday
    "09-Mar-2027", // Tuesday
    "16-Mar-2027", // Tuesday
    "23-Mar-2027", // Tuesday
    "30-Mar-2027", // Tuesday (Monthly / Quarterly Expiry)
    "06-Apr-2027", // Tuesday
    "13-Apr-2027", // Tuesday
    "20-Apr-2027", // Tuesday
    "27-Apr-2027", // Tuesday (Monthly Expiry)
    "29-Jun-2027", // Tuesday (Quarterly Expiry)
    "28-Sep-2027", // Tuesday (Quarterly Expiry)
    "28-Dec-2027", // Tuesday (Yearly Expiry)
    "26-Dec-2028", // Tuesday (Yearly Expiry)
    "24-Dec-2029", // Preponed to Monday (Tue 25-Dec Christmas Holiday)
    "31-Dec-2030"  // Tuesday (LEAPS Expiry)
  ],
  FINNIFTY: [
    "23-Nov-2026", // Preponed to Monday (Tue 24-Nov Holiday)
    "01-Dec-2026", // Tuesday
    "08-Dec-2026", // Tuesday
    "15-Dec-2026", // Tuesday
    "22-Dec-2026", // Tuesday
    "29-Dec-2026", // Tuesday (Monthly)
    "05-Jan-2027", // Tuesday
    "12-Jan-2027", // Tuesday
    "19-Jan-2027", // Tuesday
    "25-Jan-2027", // Preponed to Monday (Tue 26-Jan Republic Day)
    "02-Feb-2027", // Tuesday
    "23-Feb-2027", // Tuesday (Monthly)
    "30-Mar-2027"  // Tuesday (Quarterly)
  ],
  BANKNIFTY: [
    "25-Nov-2026", // Wednesday
    "02-Dec-2026", // Wednesday
    "09-Dec-2026", // Wednesday
    "16-Dec-2026", // Wednesday
    "23-Dec-2026", // Wednesday
    "30-Dec-2026", // Wednesday (Monthly)
    "06-Jan-2027", // Wednesday
    "13-Jan-2027", // Wednesday
    "20-Jan-2027", // Wednesday
    "27-Jan-2027", // Wednesday
    "24-Feb-2027", // Wednesday
    "31-Mar-2027"  // Wednesday (Quarterly)
  ]
};

let currentOcSymbol = "NIFTY";
let currentOcExpiry = "23-Nov-2026";
let currentOcRange = 15; // ATM +/- 15 strikes
let ocAutoRefreshActive = true;
let ocRefreshInterval = null;
let currentOcSpotPrice = 25607.20;
let currentOcSpotChg = -277.30;
let currentOcSpotPct = "-1.07%";
let cachedOptionChainData = null;

const INDEX_STRIKE_STEPS = {
  NIFTY: 50,
  BANKNIFTY: 100,
  FINNIFTY: 50
};

// Calculate days to expiry from date string
function getDaysToExpiry(expiryStr) {
  const months = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
  };
  const parts = expiryStr.split("-");
  if (parts.length === 3) {
    const day = parseInt(parts[0]);
    const month = months[parts[1]] !== undefined ? months[parts[1]] : 10;
    const year = parseInt(parts[2]);
    const expDate = new Date(year, month, day);
    const today = new Date(2026, 10, 21); // 21-Nov-2026
    const diff = Math.ceil((expDate - today) / 86400000);
    return Math.max(1, diff);
  }
  return 2;
}

// Populate Expiry and Strike dropdowns
function populateExpiryDropdown(symbol) {
  const expSelect = document.getElementById("ocSelectExpiry");
  const adminExpSelect = document.getElementById("adminOcSelectExpiry");
  const expiries = NSE_EXPIRIES[symbol] || NSE_EXPIRIES.NIFTY;

  if (!expiries.includes(currentOcExpiry)) {
    currentOcExpiry = expiries[0];
  }

  const optionsHtml = expiries.map(exp => {
    const isSelected = exp === currentOcExpiry ? "selected" : "";
    let dayLabel = "Tuesday";
    if (exp === "23-Nov-2026" || exp === "25-Jan-2027" || exp === "24-Dec-2029") {
      dayLabel = "Monday (Holiday Preponed)";
    } else if (symbol === "BANKNIFTY") {
      dayLabel = "Wednesday";
    }
    const isMonthly = exp.includes("29-Dec") || exp.includes("23-Feb") || exp.includes("30-Mar") || exp.includes("27-Apr") || exp.includes("28-Dec");
    const tag = isMonthly ? " • Monthly" : "";
    return `<option value="${exp}" ${isSelected}>${exp} (${dayLabel}${tag})</option>`;
  }).join("");

  if (expSelect) expSelect.innerHTML = optionsHtml;
  if (adminExpSelect) adminExpSelect.innerHTML = optionsHtml;
}

function populateStrikePriceDropdown(strikes) {
  const strikeSelect = document.getElementById("ocSelectStrikePrice");
  if (!strikeSelect || !strikes) return;

  const currentVal = strikeSelect.value;
  strikeSelect.innerHTML = `<option value="">Select Strike Price</option>` + strikes.map(s => {
    const isSelected = s.strikePrice == currentVal ? "selected" : "";
    return `<option value="${s.strikePrice}" ${isSelected}>${s.strikePrice.toLocaleString("en-IN")}${s.isAtm ? ' (ATM)' : ''}</option>`;
  }).join("");
}

function generateOptionChainData(symbol, spot) {
  symbol = symbol || "NIFTY";
  spot = symbol === "NIFTY" ? (window._liveUpstoxSpot || 25607.20) : spot;
  const step = INDEX_STRIKE_STEPS[symbol] || 50;
  const atmStrike = Math.round(spot / step) * step;
  const strikes = [];

  const daysToExpiry = getDaysToExpiry(currentOcExpiry);
  const timeMultiplier = Math.sqrt(Math.max(1, daysToExpiry) / 2.0);

  const minStrike = atmStrike - (currentOcRange * step);
  const maxStrike = atmStrike + (currentOcRange * step);

  let totalCallOi = 0;
  let totalPutOi = 0;

  for (let s = minStrike; s <= maxStrike; s += step) {
    const callIntrinsic = Math.max(0, spot - s);
    const putIntrinsic = Math.max(0, s - spot);

    // Check if exact strike exists in BASE_NIFTY_CHAIN_SNAPSHOT
    const snapStrike = (symbol === "NIFTY" && BASE_NIFTY_CHAIN_SNAPSHOT.strikes[s]) ? BASE_NIFTY_CHAIN_SNAPSHOT.strikes[s] : null;

    let callLtp, putLtp, callOi, putOi, callChg, putChg, callVol, putVol;

    if (snapStrike) {
      callLtp = snapStrike.ce.ltp;
      putLtp = snapStrike.pe.ltp;
      callOi = +(snapStrike.ce.oi / 100000).toFixed(2);
      putOi = +(snapStrike.pe.oi / 100000).toFixed(2);
      callChg = +(callLtp * (snapStrike.ce.chgPct / 100)).toFixed(2);
      putChg = +(putLtp * (snapStrike.pe.chgPct / 100)).toFixed(2);
      callVol = parseFloat(snapStrike.ce.volume);
      putVol = parseFloat(snapStrike.pe.volume);
    } else {
      const baseAtmExtrinsic = 138 * timeMultiplier;
      const distanceNorm = Math.pow(s - spot, 2) / (360000 * Math.max(1, timeMultiplier));
      const callTimeVal = Math.max(1.8, baseAtmExtrinsic * Math.exp(-distanceNorm));
      const putTimeVal = Math.max(1.8, (baseAtmExtrinsic + 4) * Math.exp(-distanceNorm));

      callLtp = +(callIntrinsic + callTimeVal).toFixed(2);
      putLtp = +(putIntrinsic + putTimeVal).toFixed(2);
      callOi = +(Math.round(18 + Math.random() * 35)).toFixed(2);
      putOi = +(Math.round(15 + Math.random() * 32)).toFixed(2);
      callChg = +(callLtp * 0.05).toFixed(2);
      putChg = -(+(putLtp * 0.05).toFixed(2));
      callVol = +(callOi * 0.6).toFixed(2);
      putVol = +(putOi * 0.55).toFixed(2);
    }

    totalCallOi += callOi;
    totalPutOi += putOi;

    const spread = Math.max(0.15, +(callLtp * 0.01).toFixed(2));
    const putSpread = Math.max(0.15, +(putLtp * 0.01).toFixed(2));

    strikes.push({
      strikePrice: s,
      isAtm: s === atmStrike,
      ce: {
        oi: callOi,
        chgOi: snapStrike ? snapStrike.ce.oiChgPct : +(Math.random() * 5).toFixed(2),
        volume: callVol,
        iv: 17.3,
        ltp: callLtp,
        chg: callChg,
        bidQty: 1800,
        bidPrice: Math.max(0.05, +(callLtp - spread / 2).toFixed(2)),
        askPrice: +(callLtp + spread / 2).toFixed(2),
        askQty: 1800
      },
      pe: {
        oi: putOi,
        chgOi: snapStrike ? snapStrike.pe.oiChgPct : -(+(Math.random() * 6).toFixed(2)),
        volume: putVol,
        iv: 17.4,
        ltp: putLtp,
        chg: putChg,
        bidQty: 1800,
        bidPrice: Math.max(0.05, +(putLtp - putSpread / 2).toFixed(2)),
        askPrice: +(putLtp + putSpread / 2).toFixed(2),
        askQty: 1800
      }
    });
  }

  return {
    symbol,
    spotPrice: spot,
    strikes,
    totalCallOi: +totalCallOi.toFixed(2),
    totalPutOi: +totalPutOi.toFixed(2),
    pcr: +(totalPutOi / Math.max(1, totalCallOi)).toFixed(2),
    maxPain: atmStrike,
    underlyingPrice: spot,
    underlyingChange: "+469.60 (+1.85%)"
  };
}

async function fetchNSEOptionChain() {
  const indicator = document.getElementById("ocLiveIndicator");
  if (indicator) indicator.style.opacity = "0.5";

  // Generate dynamic pricing for selected expiry
  cachedOptionChainData = generateOptionChainData(currentOcSymbol, currentOcSpotPrice);
  renderOptionChainTable(cachedOptionChainData);
  populateStrikePriceDropdown(cachedOptionChainData.strikes);
  syncOptionChainToLiveStrategy(cachedOptionChainData);

  if (indicator) indicator.style.opacity = "1";
}

function renderOptionChainTable(data) {
  const tbody = document.getElementById("ocTableBody");
  const adminTbody = document.getElementById("adminOcTableBody");
  if (!tbody && !adminTbody) return;
  if (!data) return;

  // Update header tickers & live timestamp
  const now = new Date();
  const timeStr = `${now.getDate().toString().padStart(2, '0')}-Nov-2026 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')} IST`;

  const spotVal = data.spotPrice ?? data.underlyingPrice ?? window._liveUpstoxSpot ?? 25607.20;
  const spotFormatted = typeof spotVal === 'number' ? spotVal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : spotVal;
  const spotText = `Underlying Index : ${data.symbol || 'NIFTY'} ${spotFormatted} As on ${timeStr}`;
  const spotEl = document.getElementById("ocUnderlyingIndexLine");
  const adminSpotEl = document.getElementById("adminOcUnderlyingIndexLine");

  if (spotEl) spotEl.innerHTML = `${spotText} <span style="cursor: pointer; margin-left: 6px;" onclick="fetchNSEOptionChain()" title="Refresh">🔄</span>`;
  if (adminSpotEl) adminSpotEl.innerHTML = `${spotText} <span style="cursor: pointer; margin-left: 6px;" onclick="fetchNSEOptionChain()" title="Refresh">🔄</span>`;

  const pcrEl = document.getElementById("ocPcrDisplay");
  const maxPainEl = document.getElementById("ocMaxPainDisplay");
  if (pcrEl) pcrEl.textContent = `PCR: ${data.pcr} (${data.pcr > 1 ? 'Bullish' : 'Neutral'})`;
  if (maxPainEl) maxPainEl.textContent = `Max Pain: ${data.maxPain.toLocaleString("en-IN")}`;

  const spot = data.spotPrice;

  const rowsHtml = data.strikes.map(row => {
    const s = row.strikePrice;
    const isCallItm = s < spot;
    const isPutItm = s > spot;
    const isAtm = row.isAtm;

    // Check if this strike is part of the active 3-leg basket
    let basketBadge = "";
    if (s === 25050 && data.expiry === "23-Nov-2026") {
      basketBadge = `<span class="oc-active-badge sell">ACTIVE 6x S</span>`;
    } else if (s === 25350 && data.expiry === "23-Nov-2026") {
      basketBadge = `<span class="oc-active-badge sell">ACTIVE 2x S</span>`;
    } else if (s === 25600 && data.expiry === "23-Nov-2026") {
      basketBadge = `<span class="oc-active-badge buy">ACTIVE 2x B</span>`;
    }

    const ce = row.ce;
    const pe = row.pe;

    return `
      <tr id="strike-row-${s}" class="${isAtm ? 'atm-row' : ''}">
        <!-- CALLS (CE) -->
        <td class="chart-icon-cell ${isCallItm ? 'itm-call' : 'otm-call'}">📈</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.oi}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}" style="color: ${ce.chgOi >= 0 ? '#10b981' : '#ef4444'}">${ce.chgOi >= 0 ? '+' : ''}${ce.chgOi}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.volume}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.iv}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">
          <span class="oc-ltp-val ${ce.chg >= 0 ? 'up' : 'down'}">₹${ce.ltp.toFixed(2)}</span>
        </td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}" style="color: ${ce.chg >= 0 ? '#10b981' : '#ef4444'}">
          ${ce.chg >= 0 ? '+' : ''}${ce.chg.toFixed(2)}
        </td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.bidQty.toLocaleString("en-IN")}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.bidPrice.toFixed(2)}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.askPrice.toFixed(2)}</td>
        <td class="${isCallItm ? 'itm-call' : 'otm-call'}">${ce.askQty.toLocaleString("en-IN")}</td>

        <!-- STRIKE CENTER -->
        <td class="td-strike">
          <strong>${s.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
          ${isAtm ? '<span style="display: block; font-size: 8.5px; background: #fff; color: #2563eb; padding: 1px 4px; border-radius: 3px; margin-top: 1px;">ATM</span>' : ''}
          ${basketBadge}
        </td>

        <!-- PUTS (PE) -->
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.bidQty.toLocaleString("en-IN")}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.bidPrice.toFixed(2)}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.askPrice.toFixed(2)}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.askQty.toLocaleString("en-IN")}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}" style="color: ${pe.chg >= 0 ? '#10b981' : '#ef4444'}">
          ${pe.chg >= 0 ? '+' : ''}${pe.chg.toFixed(2)}
        </td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">
          <span class="oc-ltp-val ${pe.chg >= 0 ? 'up' : 'down'}">₹${pe.ltp.toFixed(2)}</span>
        </td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.iv}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.volume}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}" style="color: ${pe.chgOi >= 0 ? '#10b981' : '#ef4444'}">${pe.chgOi >= 0 ? '+' : ''}${pe.chgOi}</td>
        <td class="${isPutItm ? 'itm-put' : 'otm-put'}">${pe.oi}</td>
        <td class="chart-icon-cell ${isPutItm ? 'itm-put' : 'otm-put'}">📈</td>
      </tr>
    `;
  }).join("");

  if (tbody) tbody.innerHTML = rowsHtml;
  if (adminTbody) adminTbody.innerHTML = rowsHtml;
}

// Event Handlers for Expiry, Symbol, Strike, and Streaming
function onOcExpiryChange(exp) {
  currentOcExpiry = exp;
  showToast(`⚡ Switched to Expiry: ${exp}. Calculating live rates...`);
  fetchNSEOptionChain();
}

function onOcSymbolChange(sym) {
  currentOcSymbol = sym;
  currentOcSpotPrice = sym === "BANKNIFTY" ? 52340.80 : (sym === "FINNIFTY" ? 23680.40 : 25800.60);
  populateExpiryDropdown(sym);
  fetchNSEOptionChain();
}

function onOcStrikeSelect(strike) {
  if (!strike) return;
  const row = document.getElementById(`strike-row-${strike}`);
  if (row) {
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    row.classList.add("flash-green");
    setTimeout(() => row.classList.remove("flash-green"), 1500);
  }
}

function toggleStreaming(isOn) {
  ocAutoRefreshActive = isOn;
  showToast(isOn ? "✓ NSE Streaming Live Feed: ON (Updating every 3s)" : "⏸ NSE Streaming Live Feed: OFF");
}

function downloadOptionChainCsv() {
  if (!cachedOptionChainData || !cachedOptionChainData.strikes) {
    alert("Option Chain data not available for download.");
    return;
  }

  let csv = `NSE Option Chain (Equity Derivatives) - ${currentOcSymbol} - Expiry: ${currentOcExpiry}\n`;
  csv += `Underlying Index: ${currentOcSymbol} ${cachedOptionChainData.spotPrice} As on ${new Date().toLocaleString()}\n\n`;
  csv += `CALL_OI,CALL_CHNG_OI,CALL_VOL,CALL_IV,CALL_LTP,CALL_CHNG,CALL_BID_QTY,CALL_BID,CALL_ASK,CALL_ASK_QTY,STRIKE,PUT_BID_QTY,PUT_BID,PUT_ASK,PUT_ASK_QTY,PUT_CHNG,PUT_LTP,PUT_IV,PUT_VOL,PUT_CHNG_OI,PUT_OI\n`;

  cachedOptionChainData.strikes.forEach(row => {
    const ce = row.ce;
    const pe = row.pe;
    csv += `${ce.oi},${ce.chgOi},${ce.volume},${ce.iv},${ce.ltp},${ce.chg},${ce.bidQty},${ce.bidPrice},${ce.askPrice},${ce.askQty},${row.strikePrice},${pe.bidQty},${pe.bidPrice},${pe.askPrice},${pe.askQty},${pe.chg},${pe.ltp},${pe.iv},${pe.volume},${pe.chgOi},${pe.oi}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `NSE_OptionChain_${currentOcSymbol}_${currentOcExpiry}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`✓ Downloaded Option Chain CSV for ${currentOcExpiry}`);
}

// ==========================================
// CONNECT OPTION CHAIN TICKS TO LIVE BASKET TRADE
// ==========================================
function syncOptionChainToLiveStrategy(ocData) {
  if (!ocData || !ocData.strikes) return;

  const strategies = getMultiLegStrategies();
  if (!strategies || strategies.length === 0) return;

  const strat = strategies[0];
  strat.underlyingPrice = ocData.spotPrice;

  const findStrikeLtp = (strikeNum, optType) => {
    if (window.OCEngine && typeof window.OCEngine.getExactLiveOptionLtp === "function") {
      const exact = window.OCEngine.getExactLiveOptionLtp(strat.index || "NIFTY", strat.expiry || null, strikeNum, optType);
      if (exact && exact.live) return exact.ltp;
    }
    return null;
  };

  (strat.legs || []).forEach(leg => {
    const match = String(leg.instrument || "").match(/(\d{4,6})\s*(CE|PE)/i);
    if (!match) return;
    const liveLtp = findStrikeLtp(match[1], match[2].toUpperCase());
    if (liveLtp !== null && !isNaN(liveLtp)) {
      leg.ltp = liveLtp;
      if (window.OCEngine && typeof window.OCEngine.calcLegPnl === "function") {
        leg.unbooked = window.OCEngine.calcLegPnl(strat.index || "NIFTY", leg.avgPrice, liveLtp, leg.lots, leg.actionBadge || leg.action);
      } else {
        const isSell = String(leg.actionBadge || leg.action).toUpperCase().startsWith("S");
        const diff = isSell ? (leg.avgPrice - liveLtp) : (liveLtp - leg.avgPrice);
        leg.unbooked = Math.round(diff * (leg.lots || 1) * 65);
      }
      leg.pnl = leg.unbooked;
    }
  });

  strat.totalUnbooked = (strat.legs || []).reduce((acc, l) => acc + (l.unbooked || 0), 0);
  strat.totalPnl = (strat.totalBooked || 0) + strat.totalUnbooked;

  // Persist updated strategy
  localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));

  // Re-render Sensibull container if currently visible (Live Multi-Strike trades update strictly via OCEngine real Upstox feed)
  if (currentTab === "dashboard") {
    renderSensibullInterface("sensibullDashboardContainer");
  } else if (currentTab === "trades") {
    renderSensibullInterface("sensibullTradeHistoryContainer");
  }

  // Update top banner metrics
  const totalPnlEl = document.getElementById("statTotalPnl");
  if (totalPnlEl) {
    totalPnlEl.textContent = `₹${strat.totalPnl.toLocaleString("en-IN")}`;
  }
}

// Real-Time Live Market Ticks (Driven exclusively by real Upstox Option Chain via OCEngine)
function startRealtimeOptionChainTicks() {
  if (ocRefreshInterval) clearInterval(ocRefreshInterval);
  ocRefreshInterval = null;
}

function onOcSymbolChange(sym) {
  currentOcSymbol = sym;
  currentOcSpotPrice = sym === "BANKNIFTY" ? 52340.80 : (sym === "FINNIFTY" ? 23680.40 : 25436.55);
  fetchNSEOptionChain();
}

function onOcExpiryChange(exp) {
  currentOcExpiry = exp;
  fetchNSEOptionChain();
}

function onOcRangeChange(range) {
  currentOcRange = parseInt(range);
  fetchNSEOptionChain();
}

function toggleOcAutoRefresh() {
  ocAutoRefreshActive = !ocAutoRefreshActive;
  const btn = document.getElementById("ocAutoRefreshBtn");
  if (btn) {
    btn.textContent = ocAutoRefreshActive ? "⏸ Pause Live Feed" : "▶ Resume Live Feed";
    btn.style.background = ocAutoRefreshActive ? "#10b981" : "#64748b";
  }
  showToast(ocAutoRefreshActive ? "⚡ Real-time NSE feed resumed (3s interval)" : "Paused live feed");
}

function addStrikeToStrategyBasket(strike, type, action) {
  showToast(`⚡ Adding ${strike} ${type} (${action}) to Multi-Leg Basket Trade...`);
  setTimeout(() => {
    const strategies = getMultiLegStrategies();
    if (strategies && strategies.length > 0) {
      strategies[0].legs.push({
        id: `leg-${Date.now().toString().slice(-4)}`,
        action: action,
        actionBadge: action === "SELL" ? "S" : "B",
        instrument: `23rd Nov ${strike} ${type}`,
        lots: 2,
        avgPrice: type === "CE" ? 65.00 : 75.00,
        ltp: type === "CE" ? 65.00 : 75.00,
        booked: 0,
        unbooked: 0,
        pnl: 0
      });
      localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));
      showToast(`✓ Successfully added ${strike} ${type} to active strategy basket!`);
      if (cachedOptionChainData) renderOptionChainTable(cachedOptionChainData);
    }
  }, 500);
}

// ==========================================
// 9. INITIALIZATION ON DOM READY
// ==========================================
let _gsiInitialized = false;

function ensureGoogleGsiInitialized() {
  if (!(window.google && google.accounts && google.accounts.id)) return;
  try {
    if (!_gsiInitialized) {
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: window.handleGoogleSignIn,
        auto_select: false
      });
      _gsiInitialized = true;
    }

    const authModal = document.getElementById("authModalOverlay");
    const isModalVisible = Boolean(authModal && authModal.classList.contains("active"));
    const modalBtnCont = document.getElementById("modalGsiContainer");
    const fallbackGoogleBtn = document.getElementById("customGoogleFallbackBtn");
    if (isModalVisible && modalBtnCont && modalBtnCont.childElementCount === 0 && modalBtnCont.offsetParent !== null) {
      google.accounts.id.renderButton(modalBtnCont, {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        text: "continue_with",
        width: 356
      });
      setTimeout(() => {
        if (modalBtnCont.querySelector("iframe") && fallbackGoogleBtn) {
          fallbackGoogleBtn.style.display = "none";
        }
      }, 600);
    }
  } catch (e) {
    console.warn("GSI init note:", e);
  }
}

// ==========================================
// MANDATORY TERMS & CONDITIONS ACCEPTANCE GATE (GUEST + PER-EMAIL USER AUDIT)
// ==========================================
const TERMS_GATE_STORAGE_KEY = "liveipo_terms_gate_acceptance_map";
const TERMS_GATE_BASE_VERSION = "2026-12-26-v2";
const TERMS_GATE_DEFAULT_STATEMENT = "I hereby acknowledge and agree to the Terms & Conditions, Privacy Policy, and Disclaimer & Risk Disclosure: (1) This Platform is NOT SEBI-registered and is strictly for educational & learning purposes only with no real trading connection; (2) Any profit or loss from my independent market decisions is solely my own responsibility; and (3) To the fullest extent permitted by applicable law, I waive and release all civil claims against the Platform/Operators and agree to indemnify and hold them harmless.";
let _currentTermsGateTab = "terms";
let _termsGateKeyGuardBound = false;
let _lastTermsCloudCheckKey = "";

function getTermsGateLoggedUser() {
  try {
    if (typeof getCurrentUser === "function") {
      const u = getCurrentUser();
      if (u && u.email && String(u.email).includes("@")) return u;
    }
  } catch (_) {}
  return null;
}

function getTermsGateIdentityKey() {
  const u = getTermsGateLoggedUser();
  if (u && u.email) {
    return `user:${String(u.email).trim().toLowerCase()}`;
  }
  return "guest";
}

function readTermsGateAcceptanceMap() {
  try {
    const raw = localStorage.getItem(TERMS_GATE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    }
  } catch (_) {}
  return {};
}

function writeTermsGateAcceptanceMap(mapObj) {
  try {
    localStorage.setItem(TERMS_GATE_STORAGE_KEY, JSON.stringify(mapObj || {}));
  } catch (_) {}
}

function getCurrentTermsGateVersion() {
  try {
    const legalTs = Number(localStorage.getItem("liveipo_legal_pages_updated_at") || 0);
    if (legalTs > 0) return `legal-${legalTs}`;
  } catch (_) {}
  return TERMS_GATE_BASE_VERSION;
}

function isTermsGateExempt() {
  try {
    if (localStorage.getItem("live_ipo_admin_logged") === "true") return true;
    const user = getTermsGateLoggedUser();
    if (user && user.email && typeof isLifetimeOwnerEmail === "function" && isLifetimeOwnerEmail(user.email)) {
      return true;
    }
  } catch (_) {}
  return false;
}

function hasAcceptedCurrentTermsGate() {
  const idKey = getTermsGateIdentityKey();
  const map = readTermsGateAcceptanceMap();
  const rec = map && map[idKey];
  if (!rec || typeof rec !== "object") return false;
  return Boolean(rec.accepted === true && rec.version === getCurrentTermsGateVersion());
}

function getTermsGateStatementPlainText() {
  const el = document.getElementById("termsGateStatementText");
  if (el && el.textContent && el.textContent.trim()) {
    return el.textContent.replace(/\s+/g, " ").trim();
  }
  return TERMS_GATE_DEFAULT_STATEMENT;
}

function updateTermsGateIdentityUi() {
  const barEl = document.getElementById("termsGateIdentityBar");
  const noteEl = document.getElementById("termsGateAuditNote");
  const u = getTermsGateLoggedUser();
  const safeEsc = (str) => String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  if (barEl) {
    if (u && u.email) {
      barEl.innerHTML = `🔐 <strong>Email Verification Consent Required:</strong> Signed in as <strong>${safeEsc(u.name || u.email)}</strong> (<code>${safeEsc(String(u.email).toLowerCase())}</code>). Even if accepted as a guest earlier, you must agree again under your registered email ID to proceed.`;
      if (barEl.style) barEl.style.display = "block";
    } else {
      barEl.innerHTML = "";
      if (barEl.style) barEl.style.display = "none";
    }
  }
  if (noteEl) {
    if (u && u.email) {
      noteEl.textContent = "🛡️ Compliance Audit Notice: Clicking Agree & Continue records your Email ID, Timestamp (IST/UTC), IP Address, Browser Device, Policy Version, and SHA-256 integrity hash as supporting consent proof in the Admin Panel.";
      if (noteEl.style) noteEl.style.display = "block";
    } else {
      noteEl.textContent = "ℹ️ Guest Access: After logging in with your email ID, you will be asked to confirm consent under your account.";
      if (noteEl.style) noteEl.style.display = "block";
    }
  }
}

function getTermsGatePagesObject() {
  const legal = (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
  if (!legal) return null;
  try {
    const raw = localStorage.getItem(legal.STORAGE_KEY || "liveipo_legal_pages_config");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return typeof legal.normalizeLegalPages === "function" ? legal.normalizeLegalPages(parsed) : parsed;
      }
    }
  } catch (_) {}
  return legal.DEFAULT_LEGAL_PAGES || null;
}

function renderTermsGateTab(tabKey) {
  const key = (tabKey === "privacy" || tabKey === "disclaimer") ? tabKey : "terms";
  _currentTermsGateTab = key;
  const bodyEl = document.getElementById("termsGateBody");
  const fullLinkEl = document.getElementById("termsGateFullLink");
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".terms-gate-tab").forEach(btn => {
      const isMatch = btn && typeof btn.getAttribute === "function" && btn.getAttribute("data-gate-tab") === key;
      if (btn && btn.classList && typeof btn.classList.toggle === "function") {
        btn.classList.toggle("active", isMatch);
      }
    });
  }
  if (fullLinkEl) {
    fullLinkEl.href = `${key}.html`;
  }
  if (!bodyEl) return;
  const legal = (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
  const pages = getTermsGatePagesObject();
  const page = pages && pages[key];
  if (legal && page && typeof legal.renderLegalContentHtml === "function") {
    bodyEl.innerHTML = `<p style="font-size:11.5px;color:#64748b;margin-bottom:10px;"><strong>${legal.escapeLegalHtml(page.title)}</strong> &bull; Effective: ${legal.escapeLegalHtml(page.effectiveDate || "")}</p>` + legal.renderLegalContentHtml(page.content);
  } else {
    bodyEl.innerHTML = `<p>Please review our <a href="terms.html" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a>, <a href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>, and <a href="disclaimer.html" target="_blank" rel="noopener noreferrer">Disclaimer &amp; Risk Disclosure</a> before continuing.</p>`;
  }
  bodyEl.scrollTop = 0;
}

function switchTermsGateTab(tabKey) {
  renderTermsGateTab(tabKey);
}

function setBackgroundInertForTermsGate(locked) {
  if (typeof document === "undefined") return;
  if (document.body && document.body.classList) {
    if (locked && typeof document.body.classList.add === "function") document.body.classList.add("terms-gate-locked");
    if (!locked && typeof document.body.classList.remove === "function") document.body.classList.remove("terms-gate-locked");
  }
  if (typeof document.querySelectorAll === "function") {
    document.querySelectorAll(".sidebar, .main-wrapper").forEach(el => {
      if (!el) return;
      if (locked) {
        if (typeof el.setAttribute === "function") el.setAttribute("inert", "");
      } else {
        if (typeof el.removeAttribute === "function") el.removeAttribute("inert");
      }
    });
  }
}

function lockTermsGateOverlay() {
  const overlay = document.getElementById("termsGateOverlay");
  if (!overlay) return;
  updateTermsGateIdentityUi();
  renderTermsGateTab(_currentTermsGateTab);
  const cb = document.getElementById("termsGateAgreeCheckbox");
  const acceptBtn = document.getElementById("termsGateAcceptBtn");
  const errEl = document.getElementById("termsGateErrorMsg");
  if (cb) cb.checked = false;
  if (acceptBtn) acceptBtn.disabled = true;
  if (errEl) {
    errEl.textContent = "";
    if (errEl.style) errEl.style.display = "none";
  }
  if (overlay.style) overlay.style.display = "flex";
  setBackgroundInertForTermsGate(true);

  if (!_termsGateKeyGuardBound && typeof document.addEventListener === "function") {
    _termsGateKeyGuardBound = true;
    document.addEventListener("keydown", (ev) => {
      const ov = document.getElementById("termsGateOverlay");
      if (ov && ov.style && ov.style.display !== "none" && ev && ev.key === "Escape") {
        if (typeof ev.preventDefault === "function") ev.preventDefault();
        if (typeof ev.stopPropagation === "function") ev.stopPropagation();
      }
    }, true);
  }
}

function unlockTermsGateOverlay() {
  const overlay = document.getElementById("termsGateOverlay");
  if (overlay && overlay.style) overlay.style.display = "none";
  setBackgroundInertForTermsGate(false);
}

function checkAndEnforceTermsGate() {
  if (typeof document === "undefined") return false;
  const overlay = document.getElementById("termsGateOverlay");
  if (!overlay) return false;
  if (isTermsGateExempt()) {
    unlockTermsGateOverlay();
    return false;
  }
  const u = getTermsGateLoggedUser();
  const ver = getCurrentTermsGateVersion();
  const accepted = hasAcceptedCurrentTermsGate();
  if (u && u.email) {
    const checkKey = `${String(u.email).trim().toLowerCase()}|${ver}`;
    const map = readTermsGateAcceptanceMap();
    const rec = map[`user:${String(u.email).trim().toLowerCase()}`];
    if (!accepted && _lastTermsCloudCheckKey !== checkKey) {
      _lastTermsCloudCheckKey = checkKey;
      syncUserTermsConsentFromCloud(u.email, ver);
    } else if (accepted && rec && rec.synced === false) {
      recordTermsConsentOnWorker(u, ver, rec.consentStatement || getTermsGateStatementPlainText());
    }
  }
  if (accepted) {
    unlockTermsGateOverlay();
    return false;
  }
  lockTermsGateOverlay();
  return true;
}

async function recordTermsConsentOnWorker(userObj, version, consentStatement) {
  const legal = (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
  const workerUrl = (legal && legal.WORKER_URL) || "https://optionselling.mehul26587.workers.dev";
  if (!userObj || !userObj.email || typeof fetch !== "function") return null;
  const email = String(userObj.email).trim().toLowerCase();
  try {
    const res = await fetch(`${workerUrl}/terms/consent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        name: userObj.name || email.split("@")[0],
        provider: userObj.provider || "Email",
        version,
        consentStatement: consentStatement || TERMS_GATE_DEFAULT_STATEMENT,
        pageUrl: (typeof window !== "undefined" && window.location && window.location.href) ? String(window.location.href) : ""
      })
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.status === "ok" && json.consent) {
      const map = readTermsGateAcceptanceMap();
      const idKey = `user:${email}`;
      map[idKey] = {
        ...(map[idKey] || {}),
        accepted: true,
        version: json.consent.version || version,
        acceptedAt: json.consent.acceptedAt || new Date().toISOString(),
        acceptedAtIst: json.consent.acceptedAtIst || "",
        email,
        consentId: json.consent.consentId || "",
        documentHash: json.consent.documentHash || "",
        synced: true
      };
      writeTermsGateAcceptanceMap(map);
      if (typeof showToast === "function" && json.consent.consentId) {
        showToast(`✓ Terms Consent recorded (${json.consent.consentId})`);
      }
      return json.consent;
    }
  } catch (_) {}
  return null;
}

async function syncUserTermsConsentFromCloud(rawEmail, version) {
  const legal = (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
  const workerUrl = (legal && legal.WORKER_URL) || "https://optionselling.mehul26587.workers.dev";
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!email || !email.includes("@") || typeof fetch !== "function") return false;
  try {
    const res = await fetch(`${workerUrl}/terms/consent?email=${encodeURIComponent(email)}&version=${encodeURIComponent(version)}&_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return false;
    const json = await res.json();
    if (json && json.status === "ok" && json.accepted === true && json.record) {
      const map = readTermsGateAcceptanceMap();
      map[`user:${email}`] = {
        accepted: true,
        version: json.record.version || version,
        acceptedAt: json.record.acceptedAt || "",
        acceptedAtIst: json.record.acceptedAtIst || "",
        email,
        consentId: json.record.consentId || "",
        documentHash: json.record.documentHash || "",
        synced: true
      };
      writeTermsGateAcceptanceMap(map);
      const curUser = getTermsGateLoggedUser();
      if (curUser && String(curUser.email || "").trim().toLowerCase() === email) {
        unlockTermsGateOverlay();
      }
      return true;
    }
  } catch (_) {}
  return false;
}

function onTermsGateCheckboxChange() {
  const cb = document.getElementById("termsGateAgreeCheckbox");
  const acceptBtn = document.getElementById("termsGateAcceptBtn");
  const errEl = document.getElementById("termsGateErrorMsg");
  const checked = Boolean(cb && cb.checked);
  if (acceptBtn) acceptBtn.disabled = !checked;
  if (checked && errEl && errEl.style) {
    errEl.textContent = "";
    errEl.style.display = "none";
  }
}

function declineTermsGate() {
  const cb = document.getElementById("termsGateAgreeCheckbox");
  const acceptBtn = document.getElementById("termsGateAcceptBtn");
  const errEl = document.getElementById("termsGateErrorMsg");
  if (cb) cb.checked = false;
  if (acceptBtn) acceptBtn.disabled = true;
  if (errEl) {
    errEl.textContent = "⛔ Access Blocked: You must tick the checkbox and agree to the Terms & Conditions, Privacy Policy, and Disclaimer to enter this website.";
    if (errEl.style) errEl.style.display = "block";
  }
  setBackgroundInertForTermsGate(true);
}

function acceptTermsGate() {
  const cb = document.getElementById("termsGateAgreeCheckbox");
  const errEl = document.getElementById("termsGateErrorMsg");
  if (!cb || !cb.checked) {
    if (errEl) {
      errEl.textContent = "⚠️ Please tick the checkbox to agree to the Terms & Conditions and Disclaimer before submitting.";
      if (errEl.style) errEl.style.display = "block";
    }
    return false;
  }
  const userObj = getTermsGateLoggedUser();
  const idKey = getTermsGateIdentityKey();
  const version = getCurrentTermsGateVersion();
  const consentStatement = getTermsGateStatementPlainText();
  const email = (userObj && userObj.email) ? String(userObj.email).trim().toLowerCase() : "guest";
  const map = readTermsGateAcceptanceMap();
  map[idKey] = {
    accepted: true,
    version,
    acceptedAt: new Date().toISOString(),
    email,
    consentStatement,
    synced: email === "guest"
  };
  writeTermsGateAcceptanceMap(map);
  unlockTermsGateOverlay();
  if (userObj && email !== "guest") {
    recordTermsConsentOnWorker(userObj, version, consentStatement);
  }
  return true;
}

async function syncLegalPolicyForTermsGate() {
  const legal = (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
  if (!legal || typeof fetch !== "function") return;
  try {
    const prevVersion = getCurrentTermsGateVersion();
    const res = await fetch(`${legal.WORKER_URL}/legal/get?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (json && json.status === "ok" && json.pages && typeof json.pages === "object") {
      const merged = typeof legal.normalizeLegalPages === "function" ? legal.normalizeLegalPages(json.pages) : json.pages;
      localStorage.setItem(legal.STORAGE_KEY || "liveipo_legal_pages_config", JSON.stringify(merged));
      if (Number(json.updatedAt) > 0) {
        localStorage.setItem(legal.STORAGE_TS_KEY || "liveipo_legal_pages_updated_at", String(json.updatedAt));
      }
      const nextVersion = getCurrentTermsGateVersion();
      if (nextVersion !== prevVersion) {
        checkAndEnforceTermsGate();
      } else {
        const overlay = document.getElementById("termsGateOverlay");
        if (overlay && overlay.style && overlay.style.display !== "none") {
          renderTermsGateTab(_currentTermsGateTab);
        }
      }
    }
  } catch (_) {}
}

if (typeof window !== "undefined") {
  window.checkAndEnforceTermsGate = checkAndEnforceTermsGate;
  window.switchTermsGateTab = switchTermsGateTab;
  window.onTermsGateCheckboxChange = onTermsGateCheckboxChange;
  window.declineTermsGate = declineTermsGate;
  window.acceptTermsGate = acceptTermsGate;
  window.isTermsGateExempt = isTermsGateExempt;
  window.hasAcceptedCurrentTermsGate = hasAcceptedCurrentTermsGate;
  window.getTermsGateIdentityKey = getTermsGateIdentityKey;
  window.syncUserTermsConsentFromCloud = syncUserTermsConsentFromCloud;
  window.recordTermsConsentOnWorker = recordTermsConsentOnWorker;
}

document.addEventListener("DOMContentLoaded", () => {
  checkAndEnforceTermsGate();
  syncLegalPolicyForTermsGate();
  renderAuthUI();
  syncFrontendPlanCards();
  loadDashboardData();
  renderFrontendTradeHistoryPage();
  renderPnlAnalysisPage();
  populateExpiryDropdown(currentOcSymbol);
  fetchNSEOptionChain();
  startRealtimeOptionChainTicks();
  pullCloudStateBundle(false);
  checkWorkerAuthSupport();

  const appleBtn = document.getElementById("officialAppleOAuthBtn");
  if (appleBtn && APPLE_CLIENT_ID) {
    appleBtn.style.display = "inline-flex";
  }

  ensureGoogleGsiInitialized();

  try {
    const hashTab = String((typeof window !== "undefined" && window.location && window.location.hash) || "").replace(/^#/, "").trim().toLowerCase();
    const qTab = typeof window !== "undefined" && window.location && window.location.search
      ? String(new URLSearchParams(window.location.search).get("tab") || "").trim().toLowerCase()
      : "";
    const targetTab = hashTab || qTab;
    if ((targetTab === "pricing" || targetTab === "subscription" || targetTab === "trades" || targetTab === "analytics") && typeof switchTab === "function") {
      switchTab(targetTab);
    }
  } catch (_) {}
});

async function refreshAllLiveCloudData(forceToast) {
  await pullCloudStateBundle(Boolean(forceToast));
  const user = getCurrentUser();
  if (user && user.email) {
    await Promise.all([
      syncUserPaymentsFromCloud(),
      syncUserSubscriptionFromCloud(),
      syncUserExecutedTradesFromCloud()
    ]);
  }
}

if (typeof window !== "undefined") {
  window.pullCloudStateBundle = pullCloudStateBundle;
  window.refreshAllLiveCloudData = refreshAllLiveCloudData;
  window.syncPublishedTradesFromCloud = syncPublishedTradesFromCloud;
  window.syncPlansFromCloud = syncPlansFromCloud;
  window.syncUserSubscriptionFromCloud = syncUserSubscriptionFromCloud;
  window.syncUserExecutedTradesFromCloud = syncUserExecutedTradesFromCloud;

  let _lastFocusCloudSyncMs = 0;
  const onForegroundCloudSync = () => {
    const now = Date.now();
    if (now - _lastFocusCloudSyncMs < 2000) return;
    _lastFocusCloudSyncMs = now;
    refreshAllLiveCloudData(false);
  };
  window.addEventListener("focus", onForegroundCloudSync);
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) onForegroundCloudSync();
    });
  }
}

window.addEventListener("load", ensureGoogleGsiInitialized);


function calculateSubscriberCustomPnl() {
  const multSelect = document.getElementById("subMultiplierSelect");
  const capInput = document.getElementById("subCapitalInput");
  if (!multSelect || !capInput) return;

  const multiplier = parseFloat(multSelect.value) || 1;
  const capital = parseFloat(capInput.value) || 350000;

  const baseMargin = 185000;
  const baseLivePnl = 9276;
  const baseMaxProfit = 35484;

  const userMargin = Math.round(baseMargin * multiplier);
  const userLivePnl = Math.round(baseLivePnl * multiplier);
  const userMaxProfit = Math.round(baseMaxProfit * multiplier);
  const roi = ((userMaxProfit / capital) * 100).toFixed(1);

  const elMargin = document.getElementById("subCalcMargin");
  const elLive = document.getElementById("subCalcLivePnl");
  const elMax = document.getElementById("subCalcMaxProfit");
  const elRoi = document.getElementById("subCalcRoi");

  if (elMargin) elMargin.textContent = "₹" + userMargin.toLocaleString("en-IN");
  if (elLive) elLive.textContent = "+₹" + userLivePnl.toLocaleString("en-IN");
  if (elMax) elMax.textContent = "+₹" + userMaxProfit.toLocaleString("en-IN");
  if (elRoi) elRoi.textContent = "+" + roi + "%";
}

// Unified Live Trade & Option Chain Sync (Respects IST Market Hours + Live Preview)
function startLiveTradeTickEngine() {
  // Handled cleanly by the unified 1-second sync loop below
}

// Unified Option Chain Engine sync for Live Trades (Strictly driven by real Upstox Live Option Chain LTP for exact expiry)
function syncLiveMultiStrikeTrades() {
  if (!window.OCEngine || typeof window.OCEngine.getExactLiveOptionLtp !== "function") return;
  let trades = [];
  try {
    const raw = localStorage.getItem("liveipo_multistrike_trades");
    if (raw) trades = JSON.parse(raw);
  } catch (e) {}
  if (!Array.isArray(trades) || trades.length === 0) return;

  let modified = false;
  trades.forEach(t => {
    if (t && String(t.status || "").toUpperCase() === "LIVE" && Array.isArray(t.legs)) {
      let bTotal = 0;
      let anyLiveUpdated = false;
      const sym = t.index || "NIFTY";

      t.legs.forEach(l => {
        const exact = window.OCEngine.getExactLiveOptionLtp(sym, t.expiry || null, l.strike, l.type);
        if (exact && exact.live && typeof exact.ltp === "number" && exact.ltp > 0) {
          anyLiveUpdated = true;
          const nextLtp = +exact.ltp.toFixed(2);
          const nextNet = window.OCEngine.calcLegPnl(sym, l.entry, nextLtp, l.lots, l.action);
          if (Number(l.ltp) !== nextLtp || Math.round(l.netPnl || 0) !== nextNet) {
            l.ltp = nextLtp;
            l.netPnl = nextNet;
            modified = true;
          }
        }
        bTotal += Math.round(l.netPnl || 0);
      });

      if (anyLiveUpdated && (Math.round(t.totalProfit || 0) !== bTotal || !t._upstoxSynced)) {
        t.totalProfit = bTotal;
        t._upstoxSynced = true;
        upsertAutoDailySnapshotForTrade(t);
        modified = true;
      }
    }
  });

  if (modified) {
    localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
    if (typeof renderMultiStrikeTradeHistoryTable === "function") {
      renderMultiStrikeTradeHistoryTable();
    }
    if (typeof renderFrontendTradeHistoryPage === "function" && currentTab === "trades") {
      renderFrontendTradeHistoryPage();
    }
    if (typeof renderPnlAnalysisPage === "function" && currentTab === "analytics") {
      renderPnlAnalysisPage();
    }
  }
}

setInterval(() => {
  pullCloudStateBundle(false);
  const user = getCurrentUser();
  if (user && user.email) {
    if (_workerPaymentSyncEnabled) syncUserPaymentsFromCloud();
    if (_workerSubscriptionSyncEnabled) syncUserSubscriptionFromCloud();
    if (_workerUserTradesSyncEnabled) syncUserExecutedTradesFromCloud();
  }
}, 5000);

if (typeof window !== "undefined") {
  window.addEventListener("storage", (ev) => {
    if (ev && ev.key === "liveipo_multistrike_trades") {
      if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
      if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
      if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
    } else if (ev && (ev.key === "liveipo_plans_config" || ev.key === "liveipo_plans_config_updated_at")) {
      syncFrontendPlanCards();
      loadDashboardData();
    } else if (ev && (ev.key === "liveipo_users_db" || ev.key === "liveipo_payments_db" || String(ev.key || "").startsWith("liveipo_user_"))) {
      renderAuthUI();
      loadDashboardData();
    } else if (ev && (ev.key === "live_ipo_admin_logged" || ev.key === "liveipo_legal_pages_updated_at" || ev.key === "liveipo_terms_gate_acceptance_map")) {
      if (typeof checkAndEnforceTermsGate === "function") checkAndEnforceTermsGate();
    }
  });
}

setInterval(() => {
  if (window.OCEngine && !window.OCEngine.isLiveActive()) {
    return; // Outside IST 09:00-15:40 Mon-Fri unless Preview toggled ON
  }
  syncLiveMultiStrikeTrades();
}, 4000);

if (typeof window !== "undefined") {
  window.addEventListener("oc-upstox-updated", () => {
    syncLiveMultiStrikeTrades();
  });
}

// Backward-compatible Option Chain delegates powered by option-chain-engine.js
function switchPureSensibullExpiry(exp) {
  if (window.OCEngine) window.OCEngine.selectExpiry(exp);
}

function renderAllSensibullChains() {
  if (window.OCEngine) window.OCEngine.renderAll();
}

function renderSensibullTableById() {
  if (window.OCEngine) window.OCEngine.renderAll();
}
