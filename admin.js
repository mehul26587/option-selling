
/**
 * LiveIPO Option Selling Admin Panel Script (admin.js)
 * Standalone client-side admin controller with persistent localStorage backing.
 * Upstox Analytics credentials are stored ONLY in Cloudflare Worker KV/Secrets or local Admin browser storage.
 */

// ==========================================
// 1. SECURITY & AUTH CHECK
// ==========================================
if (localStorage.getItem("live_ipo_admin_logged") !== "true") {
  window.location.href = "login.html";
}

function handleAdminLogout() {
  localStorage.removeItem("live_ipo_admin_logged");
  localStorage.removeItem("live_ipo_admin_user");
  window.location.href = "login.html";
}

// Global Admin State
let selectedUserForExpiry = null;
let currentAdminTab = "overview";
const ADMIN_LIFETIME_OWNER_EMAILS = new Set(["mehul26587@gmail.com"]);
const LEGACY_DUMMY_SEED_EMAILS = new Set([
  "trader.rahul@gmail.com",
  "mehul.investor@gmail.com",
  "sanjay.options@yahoo.com"
]);
const LEGACY_DUMMY_SEED_INVOICES = new Set(["INV-928104", "INV-817263"]);

function isAdminLifetimeOwner(email) {
  return ADMIN_LIFETIME_OWNER_EMAILS.has(String(email || "").trim().toLowerCase());
}

// ==========================================
// 2. DATA LOADERS & METRICS
// ==========================================
function getAdminUsers() {
  let list = [];
  let hadStored = false;
  try {
    const raw = localStorage.getItem("liveipo_users_db");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        list = parsed;
        hadStored = true;
      }
    }
  } catch (e) {}

  let cleanedDummy = false;
  if (hadStored) {
    const filtered = list.filter(u => {
      const em = String((u && u.email) || "").trim().toLowerCase();
      return em && !LEGACY_DUMMY_SEED_EMAILS.has(em);
    });
    if (filtered.length !== list.length) {
      list = filtered;
      cleanedDummy = true;
    }
  } else {
    list = [];
  }

  let updatedLifetime = false;
  ADMIN_LIFETIME_OWNER_EMAILS.forEach(ownerEmail => {
    const idx = list.findIndex(u => u && String(u.email || "").trim().toLowerCase() === ownerEmail);
    const todayIso = new Date().toISOString().split("T")[0];
    if (idx >= 0) {
      const u = list[idx];
      if (u.planId !== "lifetime" || u.expiryDate !== "Lifetime" || u.subscriptionVerified !== true) {
        list[idx] = {
          ...u,
          email: ownerEmail,
          plan: "Lifetime Owner Access",
          planId: "lifetime",
          startDate: u.startDate || todayIso,
          expiryDate: "Lifetime",
          subscriptionVerified: true,
          status: "LIFETIME"
        };
        updatedLifetime = true;
      }
    } else {
      list.unshift({
        email: ownerEmail,
        name: "Mehul (Owner)",
        provider: "Google",
        plan: "Lifetime Owner Access",
        planId: "lifetime",
        startDate: todayIso,
        expiryDate: "Lifetime",
        subscriptionVerified: true,
        status: "LIFETIME",
        lastActive: new Date().toISOString()
      });
      updatedLifetime = true;
    }
  });

  if (!hadStored || updatedLifetime || cleanedDummy) {
    localStorage.setItem("liveipo_users_db", JSON.stringify(list));
  }
  return list;
}

function getAdminTrades() {
  try {
    const raw = localStorage.getItem("liveipo_shared_trades");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}

  if (typeof SEED_TRADES !== "undefined" && Array.isArray(SEED_TRADES) && SEED_TRADES.length > 0) {
    return SEED_TRADES;
  }
  return [];
}

function getAdminPayments() {
  try {
    const raw = localStorage.getItem("liveipo_payments_db");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(p => !p || !LEGACY_DUMMY_SEED_INVOICES.has(String(p.invoiceId || "").trim()));
        if (cleaned.length !== parsed.length) {
          localStorage.setItem("liveipo_payments_db", JSON.stringify(cleaned));
        }
        return cleaned;
      }
    }
  } catch (e) {}

  localStorage.setItem("liveipo_payments_db", JSON.stringify([]));
  return [];
}

function refreshAdminDashboard() {
  const users = getAdminUsers();
  const trades = getAdminTrades();
  const publishedCalls = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : trades;
  const payments = getAdminPayments();

  // Metrics
  const activeSubs = users.filter(u => {
    if (isAdminLifetimeOwner(u.email) || u.planId === "lifetime" || String(u.expiryDate || "").toLowerCase() === "lifetime") return true;
    if (!u.subscriptionVerified || !u.expiryDate || u.planId === "free") return false;
    const diff = Math.ceil((new Date(u.expiryDate) - new Date()) / 86400000);
    return !isNaN(diff) && diff > 0;
  }).length;

  let totalRev = 0;
  payments.forEach(p => {
    if ((p.status || "PAID").toUpperCase() === "PAID") {
      totalRev += (p.amount || 0);
    }
  });

  const totalUsersEl = document.getElementById("adminStatUsers");
  const activeSubsEl = document.getElementById("adminStatActiveSubs");
  const totalRevEl = document.getElementById("adminStatRevenue");
  const totalTradesEl = document.getElementById("adminStatTrades");

  if (totalUsersEl) totalUsersEl.textContent = users.length;
  if (activeSubsEl) activeSubsEl.textContent = activeSubs;
  if (totalRevEl) totalRevEl.textContent = `₹${totalRev.toLocaleString("en-IN")}`;
  if (totalTradesEl) totalTradesEl.textContent = String(Array.isArray(publishedCalls) ? publishedCalls.length : 0);

  // Render Sub-Views
  renderUsersTable(users);
  renderTradesTable(trades);
  renderPaymentsTable(payments);
  loadAdminUpiAndPlans();
  loadAdminEmailConfig();
}

// ==========================================
// 3. USER MANAGEMENT & EXPIRY EXTENSION
// ==========================================
function renderUsersTable(users) {
  const activeTbody = document.getElementById("adminActiveUsersTableBody");
  const inactiveTbody = document.getElementById("adminInactiveUsersTableBody");
  const activeCountEl = document.getElementById("adminActiveUsersCount");
  const inactiveCountEl = document.getElementById("adminInactiveUsersCount");
  const detailedTbody = document.getElementById("adminUsersDetailedTableBody");
  if (!activeTbody && !inactiveTbody && !detailedTbody) return;

  const tradesList = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const totalTradesCount = Array.isArray(tradesList) ? tradesList.length : 0;

  const now = new Date();
  const buildUserRow = (u) => {
    const cleanEmail = String(u.email || "").trim().toLowerCase();
    const isLifetime = isAdminLifetimeOwner(u.email) || u.planId === "lifetime" || String(u.expiryDate || "").toLowerCase() === "lifetime";
    const hasSub = isLifetime || (Boolean(u.expiryDate) && u.planId !== "free" && u.subscriptionVerified !== false);
    const expDate = (!isLifetime && hasSub) ? new Date(u.expiryDate) : null;
    const diffDays = expDate && !isNaN(expDate.getTime()) ? Math.ceil((expDate - now) / 86400000) : 0;
    const isExpired = isLifetime ? false : (!hasSub || diffDays <= 0);
    const badgeText = isLifetime
      ? "∞ Lifetime Full Rights"
      : (!hasSub
          ? "Free (Not Purchased)"
          : (diffDays <= 0 ? `Expired (${Math.abs(diffDays)}d ago)` : `${diffDays} Days Left`));
    const execMap = getAdminUserExecutedTrades(cleanEmail);
    const takenCount = tradesList.filter(t => (
      typeof isTradeExecutedInMap === "function"
        ? isTradeExecutedInMap(execMap, t)
        : execMap[String(t.tradeNo)] === true
    )).length;
    const notTakenCount = Math.max(0, totalTradesCount - takenCount);
    const safeEmail = escapeHtmlAttr(u.email);

    let execStatusHtml = `<span class="admin-exec-pill neutral">No Trades</span>`;
    if (totalTradesCount > 0) {
      if (takenCount === 0) {
        execStatusHtml = `<button type="button" class="admin-exec-pill missed" onclick="openAdminUserTradesModal('${safeEmail}')" title="User has not executed any trade yet — click to view or mark"><span>❌ Not Taken</span><span>(0/${totalTradesCount})</span></button>`;
      } else if (takenCount >= totalTradesCount) {
        execStatusHtml = `<button type="button" class="admin-exec-pill all-taken" onclick="openAdminUserTradesModal('${safeEmail}')" title="All trades executed — click to view details"><span>✅ All Taken</span><span>(${takenCount}/${totalTradesCount})</span></button>`;
      } else {
        execStatusHtml = `<button type="button" class="admin-exec-pill partial" onclick="openAdminUserTradesModal('${safeEmail}')" title="Click to view which trades were executed vs missed"><span class="admin-exec-taken-tag">✓ ${takenCount} Taken</span><span class="admin-exec-sep">|</span><span class="admin-exec-missed-tag">✕ ${notTakenCount} Missed</span></button>`;
      }
    }

    const tgStatus = String(u.telegramInviteStatus || "").toUpperCase();
    const tgLink = String(u.telegramInviteLink || "").trim();
    const tgAlertsBadge = u.telegramAlertsEnabled
      ? ` <span class="admin-tg-user-chip alerts" title="7d &amp; 1d Bot DM Expiry Alerts Active">🔔 Alerts ON</span>`
      : "";
    const tgUserBadge = (tgStatus === "JOINED"
      ? `<span class="admin-tg-user-chip joined" title="${escapeHtmlAttr(u.telegramUsername || u.telegramUserId || "")}">✈️ TG Joined ${u.telegramUsername ? escapeHtmlAttr(u.telegramUsername) : ""}</span>`
      : (tgLink && tgStatus === "PENDING_JOIN"
          ? `<span class="admin-tg-user-chip pending" title="1-Time Revocable Link Ready">🔗 TG Link Ready</span>`
          : ((tgStatus === "REVOKED" || tgStatus === "REMOVED")
              ? `<span class="admin-tg-user-chip revoked">🚫 TG ${tgStatus === "REMOVED" ? "Removed" : "Revoked"}</span>`
              : ""))) + tgAlertsBadge;
    const tgActionsHtml = isLifetime ? "" : `
      <div class="admin-tg-mini-actions">
        ${(hasSub && !isExpired) ? `
          ${tgLink ? `<button type="button" class="btn-tg-mini" onclick="copyTelegramInviteLinkFromAdmin('${escapeHtmlAttr(tgLink)}','${safeEmail}')" title="Copy subscriber's 1-time Telegram link">📋 TG Link</button>` : ""}
          <button type="button" class="btn-tg-mini" onclick="issueTelegramInviteFromAdmin('${safeEmail}', ${tgLink || tgStatus === "JOINED" ? "true" : "false"})" title="Generate fresh single-use Telegram invite link">${tgLink || tgStatus === "JOINED" ? "🔄 New Link" : "📲 Issue TG Link"}</button>
        ` : ""}
        ${(tgLink || tgStatus === "JOINED" || tgStatus === "PENDING_JOIN") ? `
          <button type="button" class="btn-tg-mini revoke" onclick="revokeTelegramAccessFromAdmin('${safeEmail}')" title="Revoke Telegram invite link & remove user from channel">🚫 Revoke TG</button>
        ` : ""}
      </div>
    `;

    const consentRec = (typeof getAdminTermsConsentForEmail === "function") ? getAdminTermsConsentForEmail(cleanEmail) : null;
    const consentShortDate = consentRec && consentRec.acceptedAtIst ? String(consentRec.acceptedAtIst).split(" ")[0] : "";
    const consentBadgeHtml = isLifetime
      ? `<span class="admin-consent-pill exempt">👑 Owner Exempt</span>`
      : (consentRec
          ? `<button type="button" class="admin-consent-pill agreed" onclick="openConsentProofModal('${safeEmail}')" title="Click to view &amp; print electronic consent proof certificate">📜 Agreed${consentShortDate ? ` (${escapeHtmlAttr(consentShortDate)})` : ""}</button>`
          : `<span class="admin-consent-pill pending">⏳ Terms Pending</span>`);

    const planClass = isLifetime ? "lifetime" : (hasSub && !isExpired ? "paid" : "free");
    return {
      isExpired,
      html: `
        <tr>
          <td class="admin-user-name-cell" title="${escapeHtmlAttr(u.name || "User")}">${escapeHtmlAttr(u.name || "User")}</td>
          <td class="admin-user-email-cell">
            <div>${escapeHtmlAttr(u.email)}</div>
            <div class="admin-user-provider-sub">via ${escapeHtmlAttr(u.provider || "Email")}</div>
          </td>
          <td><span class="admin-user-plan-pill ${planClass}">${escapeHtmlAttr(isLifetime ? "Lifetime Owner Access" : (u.plan || "Free Plan"))}</span></td>
          <td class="admin-user-expiry-cell">${escapeHtmlAttr(isLifetime ? "∞ Lifetime" : formatAdminExpiryDmy(u.expiryDate))}</td>
          <td>
            <span class="${isExpired ? "badge-expired" : "badge-active"}">
              ${badgeText}
            </span>
            ${tgUserBadge}
            ${consentBadgeHtml}
          </td>
          <td>${execStatusHtml}</td>
          <td>
            ${isLifetime
              ? `<span class="admin-owner-action-pill">✓ Owner Full Rights</span>`
              : `<button class="admin-btn-primary admin-extend-btn" onclick="openExtendModal('${safeEmail}')">⏳ Extend Expiry</button>${tgActionsHtml}`}
          </td>
        </tr>
      `
    };
  };

  const rows = users.map(buildUserRow);
  const activeRows = rows.filter(r => !r.isExpired).map(r => r.html);
  const inactiveRows = rows.filter(r => r.isExpired).map(r => r.html);

  if (activeCountEl) activeCountEl.textContent = activeRows.length;
  if (inactiveCountEl) inactiveCountEl.textContent = inactiveRows.length;

  if (activeTbody) {
    activeTbody.innerHTML = activeRows.length
      ? activeRows.join("")
      : `<tr><td colspan="7" style="text-align: center; color: #64748b; padding: 14px;">No active users</td></tr>`;
  }
  if (inactiveTbody) {
    inactiveTbody.innerHTML = inactiveRows.length
      ? inactiveRows.join("")
      : `<tr><td colspan="7" style="text-align: center; color: #64748b; padding: 14px;">No non-active users</td></tr>`;
  }
  if (detailedTbody) {
    detailedTbody.innerHTML = rows.length
      ? rows.map(r => r.html).join("")
      : `<tr><td colspan="7" style="text-align: center; color: #64748b; padding: 14px;">No registered users yet</td></tr>`;
  }
}

function formatAdminExpiryDmy(rawDate) {
  if (typeof formatIsoDateToDmy === "function") return formatIsoDateToDmy(rawDate);
  const s = String(rawDate || "").trim();
  if (!s || s === "--") return s || "--";
  if (s.toLowerCase() === "lifetime") return s;
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  return iso ? `${iso[3].padStart(2, "0")}-${iso[2].padStart(2, "0")}-${iso[1]}` : s;
}

function openExtendModal(email) {
  const users = getAdminUsers();
  const user = users.find(u => u.email === email);
  if (!user) return;

  selectedUserForExpiry = user;
  document.getElementById("modalExtendUserEmail").textContent = user.email;
  document.getElementById("modalExtendCurrentExpiry").textContent = formatAdminExpiryDmy(user.expiryDate);
  document.getElementById("customExpiryInput").value = user.expiryDate;

  const overlay = document.getElementById("extendExpiryModalOverlay");
  if (overlay) overlay.classList.add("active"); overlay.style.display = "flex";
}

function closeExtendModal() {
  const overlay = document.getElementById("extendExpiryModalOverlay");
  if (overlay) overlay.classList.remove("active"); overlay.style.display = "none";
  selectedUserForExpiry = null;
}

function applyDaysExtension(days) {
  if (!selectedUserForExpiry) return;

  let baseDate = new Date(selectedUserForExpiry.expiryDate);
  const now = new Date();
  if (isNaN(baseDate) || baseDate < now) {
    baseDate = now;
  }

  baseDate.setDate(baseDate.getDate() + days);
  const newDateStr = baseDate.toISOString().split("T")[0];
  saveNewUserExpiry(selectedUserForExpiry.email, newDateStr);
}

function applyCustomDateExtension() {
  if (!selectedUserForExpiry) return;
  const customDate = document.getElementById("customExpiryInput").value;
  if (!customDate) {
    alert("Please select a valid expiry date!");
    return;
  }
  saveNewUserExpiry(selectedUserForExpiry.email, customDate);
}

function saveNewUserExpiry(email, newExpiryDate) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (isAdminLifetimeOwner(cleanEmail)) {
    closeExtendModal();
    alert("ℹ️ mehul26587@gmail.com પહેલેથી જ Lifetime Full Rights એકાઉન્ટ છે (તેને સબ્સ્ક્રિપ્શન કે એક્સપાયરીની જરૂર નથી).");
    return;
  }
  const todayIso = new Date().toISOString().split("T")[0];
  const users = getAdminUsers();
  const idx = users.findIndex(u => String(u.email || "").trim().toLowerCase() === cleanEmail);
  let targetPlan = "Basic Starter";
  let targetPlanId = "basic";
  let startDate = todayIso;

  if (idx >= 0) {
    targetPlan = (users[idx].plan && users[idx].plan !== "Free Plan" && users[idx].plan !== "Free Trial")
      ? users[idx].plan
      : "Basic Starter";
    targetPlanId = (users[idx].planId && users[idx].planId !== "free") ? users[idx].planId : "basic";
    startDate = users[idx].startDate || todayIso;
    users[idx].plan = targetPlan;
    users[idx].planId = targetPlanId;
    users[idx].startDate = startDate;
    users[idx].expiryDate = newExpiryDate;
    users[idx].subscriptionVerified = true;
    users[idx].status = todayIso > newExpiryDate ? "EXPIRED" : "ACTIVE";
    localStorage.setItem("liveipo_users_db", JSON.stringify(users));
  }

  // Also update isolated user storage for this exact Email ID
  const userIsoKey = `liveipo_user_${cleanEmail}`;
  let isoData = { email: cleanEmail, payments: [], customNotes: [] };
  const isoRaw = localStorage.getItem(userIsoKey);
  if (isoRaw) {
    try {
      isoData = JSON.parse(isoRaw) || isoData;
    } catch (e) {}
  }
  isoData.email = cleanEmail;
  isoData.plan = targetPlan;
  isoData.planId = targetPlanId;
  isoData.startDate = isoData.startDate || startDate;
  isoData.expiryDate = newExpiryDate;
  isoData.subscriptionVerified = true;
  isoData.status = todayIso > newExpiryDate ? "EXPIRED" : "ACTIVE";
  localStorage.setItem(userIsoKey, JSON.stringify(isoData));

  if (typeof syncPaymentActionToCloudWorker === "function") {
    syncPaymentActionToCloudWorker("/subscription/extend", {
      email: cleanEmail,
      plan: targetPlan,
      planId: targetPlanId,
      startDate: isoData.startDate,
      expiryDate: newExpiryDate,
      subscriptionVerified: true
    }).then(res => {
      if (res && res.subscription && res.subscription.telegramInviteLink) {
        saveUserTelegramFieldsLocally(cleanEmail, res.subscription);
        refreshAdminDashboard();
      }
    }).catch(() => {});
  }

  closeExtendModal();
  refreshAdminDashboard();
  alert(`✓ Expiry successfully extended to ${formatAdminExpiryDmy(newExpiryDate)} for ${cleanEmail}`);
}

// ==========================================
// 4. TRADE MANAGEMENT (ADD / CLOSE / DELETE)
// ==========================================
function renderTradesTable(trades) {
  const tbody = document.getElementById("adminTradesTableBody");
  const fullTbody = document.getElementById("adminTradesFullTableBody");
  if (!tbody && !fullTbody) return;

  const tradesHtml = trades.map(t => {
    const isProfit = (t.pnl || 0) >= 0;
    return `
      <tr>
        <td><strong>${t.id}</strong></td>
        <td>${t.date}</td>
        <td><strong>${t.index}</strong></td>
        <td>${t.strategy}</td>
        <td>${t.strike}</td>
        <td>${t.action}</td>
        <td>₹${t.entryPrice}</td>
        <td>₹${t.currentPrice || t.targetPrice}</td>
        <td style="font-weight: 600; color: ${isProfit ? '#10b981' : '#ef4444'}">
          ${isProfit ? '+' : ''}₹${(t.pnl || 0).toLocaleString("en-IN")}
        </td>
        <td><span style="font-weight: 600; font-size: 11.5px;">${t.status}</span></td>
        <td>
          <div style="display: flex; gap: 6px;">
            ${t.status === 'OPEN' ? `
              <button class="admin-btn-success" onclick="openCloseTradeModal('${t.id}')">Close</button>
            ` : ''}
            <button class="admin-btn-danger" onclick="deleteTrade('${t.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (tbody) tbody.innerHTML = tradesHtml;
  if (fullTbody) fullTbody.innerHTML = tradesHtml;
}

function openAddTradeModal() {
  document.getElementById("addTradeForm").reset();
  const overlay = document.getElementById("addTradeModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeAddTradeModal() {
  const overlay = document.getElementById("addTradeModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function handleAddTradeSubmit(e) {
  e.preventDefault();
  const trades = getAdminTrades();

  const index = document.getElementById("tradeIndex").value;
  const strategy = document.getElementById("tradeStrategy").value;
  const strike = document.getElementById("tradeStrike").value;
  const action = document.getElementById("tradeAction").value;
  const entryPrice = parseFloat(document.getElementById("tradeEntry").value);
  const targetPrice = parseFloat(document.getElementById("tradeTarget").value);
  const stopLoss = parseFloat(document.getElementById("tradeSL").value);
  const lots = parseInt(document.getElementById("tradeLots").value);

  const newTrade = {
    id: `TRD-${Math.floor(100 + Math.random() * 900)}`,
    index,
    strategy,
    strike,
    action,
    entryPrice,
    currentPrice: entryPrice,
    targetPrice,
    stopLoss,
    lots,
    pnl: 0,
    status: "OPEN",
    date: new Date().toISOString().split("T")[0]
  };

  trades.unshift(newTrade);
  localStorage.setItem("liveipo_shared_trades", JSON.stringify(trades));
  if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
    syncStrategyWorkspaceToCloudWorker({ sharedTrades: trades });
  }

  closeAddTradeModal();
  refreshAdminDashboard();
  alert(`✓ New Option Trade ${newTrade.id} successfully published to user terminals!`);
}

let tradeToClose = null;
function openCloseTradeModal(tradeId) {
  const trades = getAdminTrades();
  tradeToClose = trades.find(t => t.id === tradeId);
  if (!tradeToClose) return;

  document.getElementById("closeTradeId").textContent = tradeToClose.id;
  document.getElementById("closeTradeStrikes").textContent = `${tradeToClose.index} ${tradeToClose.strike}`;
  document.getElementById("closeTradeEntry").textContent = `₹${tradeToClose.entryPrice}`;
  document.getElementById("closeExitPrice").value = tradeToClose.targetPrice;

  const overlay = document.getElementById("closeTradeModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeCloseTradeModal() {
  const overlay = document.getElementById("closeTradeModalOverlay");
  if (overlay) overlay.classList.remove("active");
  tradeToClose = null;
}

function submitCloseTrade() {
  if (!tradeToClose) return;
  const exitPrice = parseFloat(document.getElementById("closeExitPrice").value);
  if (isNaN(exitPrice)) {
    alert("Please enter a valid exit price!");
    return;
  }

  const trades = getAdminTrades();
  const idx = trades.findIndex(t => t.id === tradeToClose.id);
  if (idx >= 0) {
    // For selling: profit = (entry - exit) * multiplier * lots
    const lotSize = tradeToClose.index === "NIFTY" ? 25 : (tradeToClose.index === "BANKNIFTY" ? 15 : 40);
    const diff = tradeToClose.action === "SELL" ? (tradeToClose.entryPrice - exitPrice) : (exitPrice - tradeToClose.entryPrice);
    const calculatedPnl = Math.round(diff * lotSize * tradeToClose.lots);

    trades[idx].currentPrice = exitPrice;
    trades[idx].pnl = calculatedPnl;
    trades[idx].status = exitPrice <= tradeToClose.targetPrice ? "TARGET HIT" : (exitPrice >= tradeToClose.stopLoss ? "SL HIT" : "CLOSED");

    localStorage.setItem("liveipo_shared_trades", JSON.stringify(trades));
    if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
      syncStrategyWorkspaceToCloudWorker({ sharedTrades: trades });
    }
  }

  closeCloseTradeModal();
  refreshAdminDashboard();
  alert(`✓ Trade closed with P&L: ₹${trades[idx].pnl}`);
}

function deleteTrade(tradeId) {
  if (!confirm(`Are you sure you want to delete trade ${tradeId}?`)) return;
  let trades = getAdminTrades();
  trades = trades.filter(t => t.id !== tradeId);
  localStorage.setItem("liveipo_shared_trades", JSON.stringify(trades));
  if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
    syncStrategyWorkspaceToCloudWorker({ sharedTrades: trades });
  }
  refreshAdminDashboard();
}

// ==========================================
// 5. BULK CSV IMPORT
// ==========================================
function openBulkCsvModal() {
  const overlay = document.getElementById("bulkCsvModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeBulkCsvModal() {
  const overlay = document.getElementById("bulkCsvModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function handleCsvFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    const text = event.target.result;
    parseAndImportCSV(text);
  };
  reader.readAsText(file);
}

function parseAndImportCSV(csvText) {
  const lines = csvText.split("\n").map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length <= 1) {
    alert("CSV file seems empty or invalid.");
    return;
  }

  const trades = getAdminTrades();
  let importedCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(",").map(p => p.replace(/"/g, "").trim());
    if (parts.length >= 6) {
      const newTrade = {
        id: parts[0] || `TRD-${Math.floor(100 + Math.random() * 900)}`,
        date: parts[1] || new Date().toISOString().split("T")[0],
        index: parts[2] || "NIFTY",
        strategy: parts[3] || "Option Spread",
        strike: parts[4] || "24500 CE",
        action: parts[5] || "SELL",
        entryPrice: parseFloat(parts[6]) || 100,
        currentPrice: parseFloat(parts[7]) || 20,
        targetPrice: parseFloat(parts[7]) || 10,
        stopLoss: parseFloat(parts[6]) * 1.5 || 150,
        lots: 3,
        pnl: parseFloat(parts[8]) || 5000,
        status: parts[9] || "CLOSED"
      };
      trades.unshift(newTrade);
      importedCount++;
    }
  }

  localStorage.setItem("liveipo_shared_trades", JSON.stringify(trades));
  if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
    syncStrategyWorkspaceToCloudWorker({ sharedTrades: trades });
  }
  closeBulkCsvModal();
  refreshAdminDashboard();
  alert(`✓ Successfully imported ${importedCount} trades from CSV!`);
}

// ==========================================
// 6. PAYMENTS & TRANSACTIONS
// ==========================================
const SHARED_ADMIN_DEFAULT_FEATURES = [
  "Live 3-Strike Basket Signals",
  "Sensibull-Style Payoff Graph & Greeks",
  "Private Telegram Channel (Auto PNG Alerts & 1-Time Link)",
  "Day-by-Day Activity Log & CSV Reports",
  "Fixed Target, Stop-Loss & Hedging Study"
];

const DEFAULT_ADMIN_PLANS = {
  basic: {
    id: "basic",
    name: "Basic",
    description: "Perfect for small accounts learning safe option selling.",
    price: 2999,
    durationDays: 30,
    features: [...SHARED_ADMIN_DEFAULT_FEATURES],
    badge: "",
    buttonText: "Choose Basic"
  },
  silver: {
    id: "silver",
    name: "Silver",
    description: "Ideal for consistent monthly returns on NIFTY & BANKNIFTY.",
    price: 7999,
    durationDays: 90,
    features: [...SHARED_ADMIN_DEFAULT_FEATURES],
    badge: "MOST POPULAR",
    buttonText: "Choose Silver"
  },
  gold: {
    id: "gold",
    name: "Gold",
    description: "For serious derivative traders seeking professional hedging.",
    price: 14999,
    durationDays: 180,
    features: [...SHARED_ADMIN_DEFAULT_FEATURES],
    badge: "",
    buttonText: "Choose Gold"
  },
  premium: {
    id: "premium",
    name: "Premium",
    description: "Full year institutional level option selling signals.",
    price: 24999,
    durationDays: 365,
    features: [...SHARED_ADMIN_DEFAULT_FEATURES],
    badge: "",
    buttonText: "Choose Premium"
  }
};

function getAdminUpiConfig() {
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

function getAdminPlansConfig() {
  const merged = {};
  Object.keys(DEFAULT_ADMIN_PLANS).forEach(k => {
    merged[k] = {
      ...DEFAULT_ADMIN_PLANS[k],
      features: [...DEFAULT_ADMIN_PLANS[k].features]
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

function calculateAdminPlanDiscountVsBasic(plan, basicPlan) {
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

function arePlanFeatureArraysIdentical(plans) {
  const keys = Object.keys(plans || {});
  if (keys.length <= 1) return true;
  const ref = (Array.isArray(plans[keys[0]].features) ? plans[keys[0]].features : []).join("\n");
  return keys.every(k => ((Array.isArray(plans[k].features) ? plans[k].features : []).join("\n")) === ref);
}

function refreshAdminPlanDiscountPreviews() {
  const plans = getAdminPlansConfig();
  const keys = Object.keys(plans);
  const basicPriceEl = document.getElementById("planPrice_basic");
  const basicDaysEl = document.getElementById("planDays_basic");
  const basicPlan = {
    id: "basic",
    price: (basicPriceEl && Number(basicPriceEl.value) > 0) ? Number(basicPriceEl.value) : (plans.basic ? plans.basic.price : 0),
    durationDays: (basicDaysEl && Number(basicDaysEl.value) > 0) ? Number(basicDaysEl.value) : (plans.basic ? plans.basic.durationDays : 30)
  };

  keys.forEach(key => {
    const pEl = document.getElementById(`planPrice_${key}`);
    const dEl = document.getElementById(`planDays_${key}`);
    const mrpEl = document.getElementById(`planMrp_${key}`);
    const discEl = document.getElementById(`planDiscount_${key}`);
    const curPlan = {
      id: key,
      price: (pEl && Number(pEl.value) > 0) ? Number(pEl.value) : plans[key].price,
      durationDays: (dEl && Number(dEl.value) > 0) ? Number(dEl.value) : plans[key].durationDays
    };
    const disc = calculateAdminPlanDiscountVsBasic(curPlan, basicPlan);
    if (mrpEl) {
      mrpEl.innerHTML = disc.isBase
        ? `<span style="font-size: 12px; color: #64748b; font-weight: 600;">Base Rate</span>`
        : `<span style="font-size: 13px; color: #64748b; font-weight: 600; ${disc.hasDiscount ? "text-decoration: line-through;" : ""}">₹${disc.regularPrice.toLocaleString("en-IN")}</span>`;
    }
    if (discEl) {
      if (disc.isBase) {
        discEl.innerHTML = `<span style="font-size: 11.5px; color: #64748b; background: #f1f5f9; border: 1px solid #e2e8f0; padding: 3px 8px; border-radius: 999px; font-weight: 600;">Reference Plan</span>`;
      } else if (disc.hasDiscount) {
        discEl.innerHTML = `<div style="display:flex; flex-direction:column; align-items:flex-start; gap:3px;">
          <span style="font-size: 11px; font-weight: 800; color: #065f46; background: #d1fae5; border: 1px solid #6ee7b7; padding: 2px 8px; border-radius: 999px;">${disc.discountPct}% OFF</span>
          <span style="font-size: 12px; font-weight: 700; color: #059669;">Save ₹${disc.savings.toLocaleString("en-IN")}</span>
        </div>`;
      } else {
        discEl.innerHTML = `<span style="font-size: 11.5px; color: #64748b; font-weight: 600;">No Discount</span>`;
      }
    }
  });
}

function loadAdminUpiAndPlans() {
  const upiCfg = getAdminUpiConfig();
  const plans = getAdminPlansConfig();

  const upiInput = document.getElementById("adminUpiIdInput");
  const payeeInput = document.getElementById("adminPayeeNameInput");
  if (upiInput) upiInput.value = upiCfg.upiId;
  if (payeeInput) payeeInput.value = upiCfg.payeeName;

  const sharedEl = document.getElementById("adminSharedPlanFeatures");
  const syncToggleEl = document.getElementById("adminSyncSharedPlanFeatures");
  const basicRef = plans.basic || Object.values(plans)[0];
  if (sharedEl) {
    sharedEl.value = (basicRef && Array.isArray(basicRef.features) ? basicRef.features : []).join("\n");
  }
  if (syncToggleEl) {
    syncToggleEl.checked = arePlanFeatureArraysIdentical(plans);
  }

  const tbody = document.getElementById("adminPlansConfigBody");
  if (!tbody) return;

  tbody.innerHTML = Object.keys(plans).map(key => {
    const p = plans[key];
    return `
      <tr>
        <td style="vertical-align: top; padding-top: 12px;">
          <strong style="text-transform: uppercase; font-size: 13px; color: #0f172a;">${escapeHtmlAttr(key)}</strong>
          ${p.badge ? `<div style="margin-top: 5px; display: inline-block; background: linear-gradient(90deg, #2563eb, #10b981); color: #fff; font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 99px;">${escapeHtmlAttr(p.badge)}</div>` : ""}
        </td>
        <td style="vertical-align: top;">
          <input type="text" id="planName_${key}" value="${escapeHtmlAttr(p.name)}" placeholder="Plan Display Name" style="width: 100%; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; font-weight: 600; margin-bottom: 6px;" />
          <input type="text" id="planDesc_${key}" value="${escapeHtmlAttr(p.description || "")}" placeholder="Short subtitle / description..." style="width: 100%; padding: 5px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; color: #334155; margin-bottom: 6px;" />
          <div style="display: flex; gap: 6px;">
            <input type="text" id="planBadge_${key}" value="${escapeHtmlAttr(p.badge || "")}" placeholder="Badge (e.g. MOST POPULAR)" style="flex: 1; padding: 4px 7px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 11px; color: #1d4ed8; background: #f8fafc;" />
            <input type="text" id="planBtn_${key}" value="${escapeHtmlAttr(p.buttonText || `Choose ${p.name}`)}" placeholder="Button text" style="flex: 1; padding: 4px 7px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 11px; background: #f8fafc;" />
          </div>
        </td>
        <td style="vertical-align: top;">
          <input type="number" id="planDays_${key}" value="${Number(p.durationDays) || 30}" min="1" oninput="refreshAdminPlanDiscountPreviews()" style="width: 78px; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; font-variant-numeric: tabular-nums;" />
        </td>
        <td style="vertical-align: top; padding-top: 12px; font-variant-numeric: tabular-nums;" id="planMrp_${key}"></td>
        <td style="vertical-align: top;">
          <input type="number" id="planPrice_${key}" value="${Number(p.price) || 1}" min="1" oninput="refreshAdminPlanDiscountPreviews()" style="width: 100px; padding: 6px 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums;" />
        </td>
        <td style="vertical-align: top; padding-top: 10px; font-variant-numeric: tabular-nums;" id="planDiscount_${key}"></td>
        <td style="vertical-align: top;">
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <button type="button" class="admin-btn-primary" style="padding: 6px 10px; font-size: 12px; font-weight: 600; justify-content: center;" onclick="openEditPlanModal('${key}')">
              ✏️ Edit Full
            </button>
            <button type="button" class="btn-extend" style="background: #0f172a; color: #ffffff; border: none; border-radius: 6px; padding: 6px 10px; font-size: 12px; font-weight: 600; cursor: pointer;" onclick="previewPlanUpiQr('${key}')">
              📱 Preview QR
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  refreshAdminPlanDiscountPreviews();
}

function persistAdminPlansConfig(updatedPlans, upiConfigOpt) {
  localStorage.setItem("liveipo_plans_config", JSON.stringify(updatedPlans));
  loadAdminUpiAndPlans();
  if (typeof syncFrontendPlanCards === "function") {
    syncFrontendPlanCards();
  }
  if (typeof syncPlansToCloudWorker === "function") {
    syncPlansToCloudWorker(updatedPlans, upiConfigOpt || getAdminUpiConfig());
  }
}

function saveAdminUpiAndPlans() {
  const upiInput = document.getElementById("adminUpiIdInput");
  const payeeInput = document.getElementById("adminPayeeNameInput");
  const upiId = upiInput ? upiInput.value.trim() : "liveipo@icici";
  const payeeName = payeeInput ? payeeInput.value.trim() : "LiveIPO Option Selling";

  if (!upiId || !upiId.includes("@")) {
    alert("કૃપા કરીને માન્ય UPI ID દાખલ કરો (ઉદા. yourname@okicici).");
    if (upiInput) upiInput.focus();
    return;
  }

  const cleanUpiCfg = { upiId, payeeName: payeeName || "LiveIPO Option Selling" };
  localStorage.setItem("liveipo_upi_config", JSON.stringify(cleanUpiCfg));

  const sharedEl = document.getElementById("adminSharedPlanFeatures");
  const syncToggleEl = document.getElementById("adminSyncSharedPlanFeatures");
  const syncShared = Boolean(sharedEl && syncToggleEl && syncToggleEl.checked);
  const sharedFeatures = sharedEl
    ? sharedEl.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
    : [];

  const currentPlans = getAdminPlansConfig();
  const updatedPlans = {};
  Object.keys(currentPlans).forEach(key => {
    const nameEl = document.getElementById(`planName_${key}`);
    const descEl = document.getElementById(`planDesc_${key}`);
    const badgeEl = document.getElementById(`planBadge_${key}`);
    const priceEl = document.getElementById(`planPrice_${key}`);
    const daysEl = document.getElementById(`planDays_${key}`);
    const featuresEl = document.getElementById(`planFeatures_${key}`);
    const btnEl = document.getElementById(`planBtn_${key}`);
    const cleanName = (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : currentPlans[key].name;
    const features = syncShared
      ? [...sharedFeatures]
      : (featuresEl
          ? featuresEl.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
          : [...(currentPlans[key].features || [])]);
    updatedPlans[key] = {
      id: key,
      name: cleanName,
      description: descEl ? descEl.value.trim() : (currentPlans[key].description || ""),
      price: (priceEl && Number(priceEl.value) > 0) ? Number(priceEl.value) : currentPlans[key].price,
      durationDays: (daysEl && Number(daysEl.value) > 0) ? Number(daysEl.value) : currentPlans[key].durationDays,
      features,
      badge: badgeEl ? badgeEl.value.trim() : (currentPlans[key].badge || ""),
      buttonText: (btnEl && btnEl.value.trim()) ? btnEl.value.trim() : (currentPlans[key].buttonText || `Choose ${cleanName}`)
    };
  });

  persistAdminPlansConfig(updatedPlans, cleanUpiCfg);
  alert("✓ UPI ID, Subscription Plans અને Shared Features (ઓટો ડિસ્કાઉન્ટ સાથે) ક્લાઉડ પર સેવ થઈ ગયા છે!");
}

function previewPlanUpiQr(planKey) {
  const upiInput = document.getElementById("adminUpiIdInput");
  const payeeInput = document.getElementById("adminPayeeNameInput");
  const upiCfg = getAdminUpiConfig();
  const upiId = (upiInput && upiInput.value.trim()) ? upiInput.value.trim() : upiCfg.upiId;
  const payeeName = (payeeInput && payeeInput.value.trim()) ? payeeInput.value.trim() : upiCfg.payeeName;

  const plans = getAdminPlansConfig();
  const plan = plans[planKey];
  if (!plan) return;

  const nameEl = document.getElementById(`planName_${planKey}`);
  const priceEl = document.getElementById(`planPrice_${planKey}`);
  const planName = (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : plan.name;
  const price = (priceEl && Number(priceEl.value) > 0) ? Number(priceEl.value) : plan.price;

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${price}&cu=INR&tn=${encodeURIComponent(planName + " Subscription")}`;

  const titleEl = document.getElementById("adminQrPreviewTitle");
  const amountEl = document.getElementById("adminQrPreviewAmount");
  const imgEl = document.getElementById("adminQrPreviewImg");
  const upiEl = document.getElementById("adminQrPreviewUpi");
  const overlay = document.getElementById("adminQrPreviewOverlay");

  if (titleEl) titleEl.textContent = `${planName} — Fixed QR`;
  if (amountEl) amountEl.textContent = `₹${price.toLocaleString("en-IN")}`;
  if (imgEl) imgEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUri)}`;
  if (upiEl) upiEl.textContent = `UPI ID: ${upiId}`;
  if (overlay) overlay.classList.add("active");
}

function closeAdminQrPreview() {
  const overlay = document.getElementById("adminQrPreviewOverlay");
  if (overlay) overlay.classList.remove("active");
}

function getAdminEmailConfig() {
  try {
    const raw = localStorage.getItem("liveipo_email_config");
    if (raw) return JSON.parse(raw) || {};
  } catch (e) {}
  return { serviceId: "", templateId: "", publicKey: "", replyTo: "mehul2687@gmail.com" };
}

function loadAdminEmailConfig() {
  const cfg = getAdminEmailConfig();
  const sEl = document.getElementById("adminEmailJsServiceId");
  const tEl = document.getElementById("adminEmailJsTemplateId");
  const kEl = document.getElementById("adminEmailJsPublicKey");
  const rEl = document.getElementById("adminReplyToEmail");
  const badge = document.getElementById("adminEmailConfigBadge");

  if (sEl) sEl.value = cfg.serviceId || "";
  if (tEl) tEl.value = cfg.templateId || "";
  if (kEl) kEl.value = cfg.publicKey || "";
  if (rEl) rEl.value = cfg.replyTo || "mehul2687@gmail.com";

  if (badge) {
    if (cfg.serviceId && cfg.templateId && cfg.publicKey) {
      badge.textContent = "🟢 Auto-Email Active (EmailJS)";
      badge.style.background = "#dcfce7";
      badge.style.color = "#166534";
    } else {
      badge.textContent = "Gmail / Portal Mode";
      badge.style.background = "#fef3c7";
      badge.style.color = "#92400e";
    }
  }
}

function saveAdminEmailConfig() {
  const serviceId = (document.getElementById("adminEmailJsServiceId")?.value || "").trim();
  const templateId = (document.getElementById("adminEmailJsTemplateId")?.value || "").trim();
  const publicKey = (document.getElementById("adminEmailJsPublicKey")?.value || "").trim();
  const replyTo = (document.getElementById("adminReplyToEmail")?.value || "mehul2687@gmail.com").trim();

  localStorage.setItem("liveipo_email_config", JSON.stringify({ serviceId, templateId, publicKey, replyTo }));
  loadAdminEmailConfig();
  alert(serviceId && templateId && publicKey
    ? "✓ EmailJS સેટિંગ્સ સેવ થઈ ગઈ! હવે `✓ Approve` દબાવતા જ ગ્રાહકને આપમેળે કન્ફર્મેશન મેઈલ જશે."
    : "✓ Email સેટિંગ્સ સેવ થઈ ગઈ.");
}

function buildGmailComposeUrl(paymentRecord, planObj, expiryStr, telegramLinkOpt) {
  const email = paymentRecord.userEmail || "";
  const subject = `LiveIPO Options - Payment Confirmed (${paymentRecord.invoiceId})`;
  const tgBlock = telegramLinkOpt
    ? `\n\nPrivate Premium Telegram Channel Invite (1-Time Personal Link):\n${telegramLinkOpt}`
    : "";
  const expDisplay = expiryStr ? formatAdminExpiryDmy(expiryStr) : "Active";
  const body = `Namaste ${paymentRecord.userName || "Trader"},\n\nતમારું ₹${(paymentRecord.amount || 0).toLocaleString("en-IN")} (${planObj ? planObj.name : paymentRecord.planName}) નું UPI પેમેન્ટ કન્ફર્મ અને અપ્રૂવ થઈ ગયું છે!\n\nInvoice ID: ${paymentRecord.invoiceId}\nUTR / Ref: ${paymentRecord.utr || "Screenshot Verified"}\nMembership Valid Till: ${expDisplay}${tgBlock}\n\nThank you for joining LiveIPO Options Selling Desk!\nLogin Portal: https://mehul26587.github.io/option-selling/`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openGmailConfirmForInvoice(invoiceId) {
  const payments = getAdminPayments();
  const target = payments.find(p => p.invoiceId === invoiceId);
  if (!target || !target.userEmail) return;
  const users = getAdminUsers();
  const usr = users.find(u => u.email === target.userEmail);
  const url = buildGmailComposeUrl(target, { name: target.planName }, usr ? usr.expiryDate : "Active", usr && usr.telegramInviteLink);
  window.open(url, "_blank", "noopener");
}

function openAdminScreenshotModal(invoiceId) {
  const payments = getAdminPayments();
  const p = payments.find(item => item.invoiceId === invoiceId);
  if (!p || !p.screenshot) return;

  const titleEl = document.getElementById("adminShotModalTitle");
  const metaEl = document.getElementById("adminShotMetaInfo");
  const imgEl = document.getElementById("adminShotPreviewImg");
  const approveBtn = document.getElementById("adminShotApproveBtn");
  const rejectBtn = document.getElementById("adminShotRejectBtn");
  const overlay = document.getElementById("adminScreenshotModalOverlay");

  if (titleEl) titleEl.textContent = `Payment Proof — ${p.invoiceId}`;
  if (metaEl) {
    metaEl.innerHTML = `
      <div><strong>User:</strong> ${p.userName || "Member"} (${p.userEmail || "-"})</div>
      <div><strong>Plan & Amount:</strong> ${p.planName} — <strong>₹${(p.amount || 0).toLocaleString("en-IN")}</strong></div>
      <div><strong>UTR / Mode:</strong> ${p.utr || p.method || "-"} &bull; <strong>Status:</strong> ${p.status || "PAID"}</div>
    `;
  }
  if (imgEl) imgEl.src = p.screenshot;
  if (approveBtn) {
    approveBtn.style.display = (p.status || "PAID").toUpperCase() === "PAID" ? "none" : "inline-block";
    approveBtn.onclick = () => { closeAdminScreenshotModal(); approvePaymentRecord(p.invoiceId); };
  }
  if (rejectBtn) {
    rejectBtn.style.display = (p.status || "PAID").toUpperCase() === "PAID" ? "none" : "inline-block";
    rejectBtn.onclick = () => { closeAdminScreenshotModal(); rejectPaymentRecord(p.invoiceId); };
  }
  if (overlay) {
    overlay.classList.add("active");
    overlay.style.display = "flex";
  }
}

function closeAdminScreenshotModal() {
  const overlay = document.getElementById("adminScreenshotModalOverlay");
  if (overlay) {
    overlay.classList.remove("active");
    overlay.style.display = "none";
  }
}

function renderPaymentsTable(payments) {
  const tbody = document.getElementById("adminPaymentsTableBody");
  if (!tbody) return;

  if (!payments || payments.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 20px; color:#64748b;">No payment records yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = payments.map(p => {
    const st = (p.status || "PAID").toUpperCase();
    let badgeHtml = `<span class="badge-active">PAID</span>`;
    let actionHtml = `
      <span style="color:#059669; font-size:11.5px; font-weight:600;">Verified</span>
      ${p.userEmail ? `<button type="button" class="btn-extend" style="background:#2563eb; color:#ffffff; border:none; border-radius:5px; padding:3px 8px; font-size:11px; font-weight:600; cursor:pointer; margin-left:4px;" onclick="openGmailConfirmForInvoice('${p.invoiceId}')">✉️ Email</button>` : ''}
    `;

    if (st === "PENDING_VERIFICATION") {
      badgeHtml = `<span style="background:#fef3c7; color:#b45309; padding:4px 8px; border-radius:6px; font-weight:700; font-size:11px;">PENDING VERIFY</span>`;
      actionHtml = `
        <button type="button" class="btn-extend" style="background:#10b981; color:#ffffff; border:none; border-radius:6px; padding:4px 9px; font-size:11px; font-weight:600; cursor:pointer; margin-right:4px;" onclick="approvePaymentRecord('${p.invoiceId}')">✓ Approve</button>
        <button type="button" class="btn-extend" style="background:#ef4444; color:#ffffff; border:none; border-radius:6px; padding:4px 9px; font-size:11px; font-weight:600; cursor:pointer;" onclick="rejectPaymentRecord('${p.invoiceId}')">✕ Reject</button>
      `;
    } else if (st === "REJECTED") {
      badgeHtml = `<span class="badge-expired">REJECTED</span>`;
      actionHtml = `
        <button type="button" class="btn-extend" style="background:#10b981; color:#ffffff; border:none; border-radius:6px; padding:4px 9px; font-size:11px; font-weight:600; cursor:pointer;" onclick="approvePaymentRecord('${p.invoiceId}')">✓ Approve</button>
      `;
    }

    const proofParts = [];
    if (p.utr && p.utr !== "SCREENSHOT") {
      proofParts.push(`<code>${p.utr}</code>`);
    } else {
      proofParts.push(`<span>${p.method || 'Razorpay UPI'}</span>`);
    }
    if (p.screenshot) {
      proofParts.push(`<button type="button" onclick="openAdminScreenshotModal('${p.invoiceId}')" style="display:inline-block; margin-left:6px; background:#eff6ff; color:#1d4ed8; border:1px solid #93c5fd; border-radius:5px; padding:2px 7px; font-size:11px; font-weight:600; cursor:pointer;">🖼️ View Screenshot</button>`);
    }

    return `
      <tr>
        <td><strong>${p.invoiceId}</strong></td>
        <td>${p.date}</td>
        <td>${p.userName || 'Member'} (${p.userEmail || '-'})</td>
        <td><strong>${p.planName}</strong></td>
        <td><strong>₹${(p.amount || 0).toLocaleString("en-IN")}</strong></td>
        <td>${proofParts.join("")}</td>
        <td>${badgeHtml}</td>
        <td>${actionHtml}</td>
      </tr>
    `;
  }).join("");
}

function syncUserPaymentStatus(userEmail, invoiceId, newStatus, planObj, confirmMsg, explicitExpiry) {
  if (!userEmail) return "";
  const cleanEmail = String(userEmail).trim().toLowerCase();
  const todayIso = new Date().toISOString().split("T")[0];
  let updatedExpiry = explicitExpiry || "";
  try {
    const key = `liveipo_user_${cleanEmail}`;
    const raw = localStorage.getItem(key);
    let userData = raw ? JSON.parse(raw) : { email: cleanEmail, payments: [], customNotes: [] };
    if (newStatus === "PAID" && planObj) {
      if (!updatedExpiry) {
        const now = new Date();
        const base = (userData.expiryDate && new Date(userData.expiryDate) > now)
          ? new Date(userData.expiryDate)
          : now;
        base.setDate(base.getDate() + (planObj.durationDays || 30));
        updatedExpiry = base.toISOString().split("T")[0];
      }
      userData.plan = planObj.name;
      userData.planId = planObj.id || userData.planId || "basic";
      userData.startDate = (userData.subscriptionVerified && userData.startDate) ? userData.startDate : todayIso;
      userData.expiryDate = updatedExpiry;
      userData.subscriptionVerified = true;
      userData.verifiedInvoiceId = invoiceId;
      userData.status = "ACTIVE";
    }
    if (Array.isArray(userData.payments)) {
      userData.payments = userData.payments.map(item =>
        item.invoiceId === invoiceId
          ? { ...item, status: newStatus, confirmationMessage: confirmMsg || item.confirmationMessage || "", newExpiryDate: updatedExpiry || item.newExpiryDate }
          : item
      );
    }
    localStorage.setItem(key, JSON.stringify(userData));
  } catch (e) {}
  return updatedExpiry;
}

async function dispatchCustomerConfirmationEmail(target, planObj, expiryStr, telegramLinkOpt) {
  const banner = document.getElementById("adminEmailDeliveryBanner");
  const email = target.userEmail || "";
  if (!email) return;

  const cfg = getAdminEmailConfig();
  const tgLink = String(telegramLinkOpt || "").trim();
  const gmailUrl = buildGmailComposeUrl(target, planObj, expiryStr, tgLink);
  const msgText = `તમારું ₹${(target.amount || 0).toLocaleString("en-IN")} (${planObj.name}) નું પેમેન્ટ કન્ફર્મ અને અપ્રૂવ થઈ ગયું છે! Invoice: ${target.invoiceId} | Valid Till: ${formatAdminExpiryDmy(expiryStr)}${tgLink ? ` | Premium Telegram Invite: ${tgLink}` : ""}`;

  if (cfg.serviceId && cfg.templateId && cfg.publicKey) {
    try {
      const res = await fetch("https://api.emailjs.com/api/v1/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: cfg.serviceId,
          template_id: cfg.templateId,
          user_id: cfg.publicKey,
          template_params: {
            to_email: email,
            to_name: target.userName || "Trader",
            plan_name: planObj.name,
            amount: `₹${(target.amount || 0).toLocaleString("en-IN")}`,
            invoice_id: target.invoiceId,
            utr: target.utr || "Screenshot Verified",
            expiry_date: expiryStr,
            telegram_link: tgLink,
            reply_to: cfg.replyTo || "mehul2687@gmail.com",
            message: msgText
          }
        })
      });
      if (res.ok && banner) {
        banner.style.display = "flex";
        banner.style.background = "#ecfdf5";
        banner.style.borderColor = "#6ee7b7";
        banner.style.color = "#065f46";
        banner.innerHTML = `<span>✉️ પેમેન્ટ <strong>${target.invoiceId}</strong> અપ્રૂવ થયું &amp; <strong>${email}</strong> પર ઓટોમેટિક કન્ફર્મેશન મેઈલ મોકલાઈ ગયો!${tgLink ? ` &nbsp;🔗 Telegram Link Ready` : ""}</span>`;
        return;
      }
    } catch (e) {}
  }

  if (banner) {
    banner.style.display = "flex";
    banner.style.background = "#ecfdf5";
    banner.style.borderColor = "#6ee7b7";
    banner.style.color = "#065f46";
    banner.innerHTML = `
      <span>✓ પેમેન્ટ <strong>${target.invoiceId}</strong> અપ્રૂવ થયું &amp; <strong>${email}</strong> ના પોર્ટલ પર કન્ફર્મેશન${tgLink ? " + Private Telegram Invite Link" : ""} ડિસ્પ્લે થઈ ગયો છે.</span>
      <span style="display:flex; gap:8px; flex-wrap:wrap;">
        ${tgLink ? `<button type="button" onclick="copyTelegramInviteLinkFromAdmin('${escapeHtmlAttr(tgLink)}','${escapeHtmlAttr(email)}')" style="background:#0284c7; color:#ffffff; border:none; padding:5px 11px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">📲 Copy Telegram Link</button>` : ""}
        <a href="${gmailUrl}" target="_blank" rel="noopener" style="background:#2563eb; color:#ffffff; text-decoration:none; padding:5px 11px; border-radius:6px; font-size:12px; font-weight:600;">📧 Send Confirmation via Gmail</a>
      </span>
    `;
  }
}

async function approvePaymentRecord(invoiceId) {
  const payments = getAdminPayments();
  const idx = payments.findIndex(p => p.invoiceId === invoiceId);
  if (idx === -1) return;

  const target = payments[idx];
  const plans = getAdminPlansConfig();
  const planObj = (target.planId && plans[target.planId]) ? plans[target.planId] : { id: target.planId || "basic", name: target.planName, durationDays: 30 };
  const buyerEmail = String(target.userEmail || "").trim().toLowerCase();
  const todayIso = new Date().toISOString().split("T")[0];

  let newExpiryStr = "";
  if (buyerEmail) {
    const users = getAdminUsers();
    const uIdx = users.findIndex(u => String(u.email || "").trim().toLowerCase() === buyerEmail);
    const now = new Date();
    if (uIdx !== -1) {
      const base = (users[uIdx].expiryDate && new Date(users[uIdx].expiryDate) > now)
        ? new Date(users[uIdx].expiryDate)
        : now;
      base.setDate(base.getDate() + (planObj.durationDays || 30));
      newExpiryStr = base.toISOString().split("T")[0];
      users[uIdx].plan = planObj.name;
      users[uIdx].planId = planObj.id || "basic";
      users[uIdx].startDate = (users[uIdx].subscriptionVerified && users[uIdx].startDate) ? users[uIdx].startDate : todayIso;
      users[uIdx].expiryDate = newExpiryStr;
      users[uIdx].subscriptionVerified = true;
      users[uIdx].status = "ACTIVE";
    } else {
      const exp = new Date(now);
      exp.setDate(exp.getDate() + (planObj.durationDays || 30));
      newExpiryStr = exp.toISOString().split("T")[0];
      users.unshift({
        name: target.userName || "Member",
        email: buyerEmail,
        plan: planObj.name,
        planId: planObj.id || "basic",
        startDate: todayIso,
        expiryDate: newExpiryStr,
        subscriptionVerified: true,
        status: "ACTIVE",
        joined: todayIso
      });
    }
    localStorage.setItem("liveipo_users_db", JSON.stringify(users));
  }

  const confirmMsg = `તમારું ₹${(target.amount || 0).toLocaleString("en-IN")} (${planObj.name}) નું પેમેન્ટ કન્ફર્મ અને અપ્રૂવ થઈ ગયું છે! Invoice: ${invoiceId} | Valid Till: ${newExpiryStr || "Active"}`;
  target.status = "PAID";
  target.confirmationMessage = confirmMsg;
  target.newExpiryDate = newExpiryStr;
  target.confirmedAt = new Date().toISOString();
  localStorage.setItem("liveipo_payments_db", JSON.stringify(payments));

  if (buyerEmail) {
    syncUserPaymentStatus(buyerEmail, invoiceId, "PAID", planObj, confirmMsg, newExpiryStr);
  }

  refreshAdminDashboard();
  let cloudApproveRes = null;
  if (typeof syncPaymentActionToCloudWorker === "function") {
    cloudApproveRes = await syncPaymentActionToCloudWorker("/payments/approve", {
      invoiceId,
      confirmationMessage: confirmMsg,
      newExpiryDate: newExpiryStr
    });
  }
  const tgInviteLink = (cloudApproveRes && cloudApproveRes.telegramInviteLink) || "";
  if (tgInviteLink && buyerEmail) {
    saveUserTelegramFieldsLocally(buyerEmail, {
      telegramInviteLink: tgInviteLink,
      telegramInviteStatus: (cloudApproveRes && cloudApproveRes.telegramInviteStatus) || "PENDING_JOIN"
    });
    refreshAdminDashboard();
  }
  dispatchCustomerConfirmationEmail(target, planObj, newExpiryStr, tgInviteLink);
}

function rejectPaymentRecord(invoiceId) {
  const payments = getAdminPayments();
  const idx = payments.findIndex(p => p.invoiceId === invoiceId);
  if (idx === -1) return;

  payments[idx].status = "REJECTED";
  localStorage.setItem("liveipo_payments_db", JSON.stringify(payments));

  if (payments[idx].userEmail) {
    syncUserPaymentStatus(payments[idx].userEmail, invoiceId, "REJECTED", null, "");
  }
  refreshAdminDashboard();
  syncPaymentActionToCloudWorker("/payments/reject", { invoiceId });
}

let _missingCloudKeyWarnedOnce = false;
let _lastAdminCloudFullPullMs = 0;

function getWorkerCredsForPayments() {
  const defaultUrl = (typeof AUTH_WORKER_URL !== "undefined" && AUTH_WORKER_URL) ? AUTH_WORKER_URL : "https://optionselling.mehul26587.workers.dev";
  try {
    const raw = localStorage.getItem("liveipo_upstox_config");
    const cfg = raw ? JSON.parse(raw) : {};
    const workerUrl = (cfg.proxyUrl || (window.OCEngine && window.OCEngine.getWorkerUrl ? window.OCEngine.getWorkerUrl() : "") || defaultUrl).trim().replace(/\/+$/, "");
    const workerAdminKey = (cfg.workerAdminKey || localStorage.getItem("liveipo_worker_admin_key") || "").trim();
    return { workerUrl, workerAdminKey };
  } catch (e) {
    return { workerUrl: defaultUrl, workerAdminKey: "" };
  }
}

function saveWorkerAdminKeyEverywhere(keyVal) {
  const cleanKey = String(keyVal || "").trim();
  if (cleanKey) {
    localStorage.setItem("liveipo_worker_admin_key", cleanKey);
  }
  try {
    const raw = localStorage.getItem("liveipo_upstox_config");
    const cfg = raw ? JSON.parse(raw) : {};
    cfg.workerAdminKey = cleanKey;
    if (!cfg.proxyUrl && window.OCEngine && typeof window.OCEngine.getWorkerUrl === "function") {
      cfg.proxyUrl = window.OCEngine.getWorkerUrl();
    }
    localStorage.setItem("liveipo_upstox_config", JSON.stringify(cfg));
    const stratInput = document.getElementById("upstoxWorkerAdminKeyInput");
    if (stratInput && cleanKey) stratInput.value = cleanKey;
  } catch (e) {}
}

function updateAdminCloudSyncStatusUi(verifiedOk, reasonText) {
  if (typeof document === "undefined") return;
  const pill = document.getElementById("adminCloudSyncPill");
  const banner = document.getElementById("adminCloudKeyBanner");
  const { workerAdminKey } = getWorkerCredsForPayments();
  const hasKey = Boolean(workerAdminKey);
  const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  if (pill) {
    if (verifiedOk === true && hasKey) {
      pill.textContent = `☁️ Cloud Sync: LIVE (${nowStr})`;
      pill.style.background = "#dcfce7";
      pill.style.color = "#15803d";
      pill.style.borderColor = "#86efac";
    } else if (!hasKey) {
      pill.textContent = `☁️ Cloud Read-Only (${nowStr})`;
      pill.style.background = "#fffbeb";
      pill.style.color = "#b45309";
      pill.style.borderColor = "#fcd34d";
    } else if (verifiedOk === false) {
      pill.textContent = reasonText || "⚠️ Invalid Admin Key";
      pill.style.background = "#fee2e2";
      pill.style.color = "#dc2626";
      pill.style.borderColor = "#fca5a5";
    }
  }
  if (banner) {
    banner.style.display = (!hasKey || verifiedOk === false) ? "flex" : "none";
  }
}

function notifyMissingAdminCloudKey() {
  updateAdminCloudSyncStatusUi(false, "⚠️ Set Admin Key");
  const banner = document.getElementById("adminCloudKeyBanner");
  if (banner) banner.style.display = "flex";
  if (_missingCloudKeyWarnedOnce) return;
  _missingCloudKeyWarnedOnce = true;
  if (typeof showToast === "function") {
    showToast("⚠️ Cloud Admin Key આ PC પર સેટ નથી — બદલાવ બીજા PC પર મોકલવા ઉપર 'Connect Cloud Sync' કરો.");
  }
}

async function connectAdminCloudKeyFromHeader() {
  const inp = document.getElementById("adminHeaderCloudKeyInput");
  const rawKey = inp ? inp.value.trim() : "";
  if (!rawKey) {
    alert("⚠️ કૃપા કરીને તમારી Cloudflare Worker Admin Key (ADMIN_UPDATE_KEY) દાખલ કરો.");
    if (inp) inp.focus();
    return;
  }
  const { workerUrl } = getWorkerCredsForPayments();
  if (!workerUrl) return;
  try {
    const res = await fetch(`${workerUrl}/admin/verify?_t=${Date.now()}`, {
      headers: { "x-admin-key": rawKey },
      cache: "no-store"
    });
    if (!res.ok) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
      alert("❌ આપેલી Worker Admin Key ખોટી છે — Cloudflare Worker ની ADMIN_UPDATE_KEY સાથે મેચ થતી નથી.");
      return;
    }
    saveWorkerAdminKeyEverywhere(rawKey);
    _missingCloudKeyWarnedOnce = false;
    updateAdminCloudSyncStatusUi(true);
    await forcePullAllAdminCloudData(true);
    alert("✓ Cloud Write Sync જોડાઈ ગયું! હવે આ PC પરથી કરેલા દરેક બદલાવ બધા PC અને વેબસાઈટ પર તરત દેખાશે.");
  } catch (err) {
    alert(`❌ Cloud Verify Error: ${err.message}`);
  }
}

async function syncPaymentActionToCloudWorker(endpoint, payload) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl) return null;
  if (!workerAdminKey) {
    notifyMissingAdminCloudKey();
    return null;
  }
  try {
    const res = await fetch(`${workerUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify(payload)
    });
    if (res.status === 401 || res.status === 403) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
      return null;
    } else if (res.ok) {
      updateAdminCloudSyncStatusUi(true);
      return await res.json().catch(() => ({ status: "ok" }));
    }
  } catch (e) {}
  return null;
}

async function pullCloudPaymentsIntoAdmin() {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    updateAdminCloudSyncStatusUi(null);
    return;
  }
  try {
    const res = await fetch(`${workerUrl}/payments/list?_t=${Date.now()}`, {
      headers: { "x-admin-key": workerAdminKey },
      cache: "no-store"
    });
    if (res.status === 401 || res.status === 403) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
      return;
    }
    if (!res.ok) return;
    updateAdminCloudSyncStatusUi(true);
    const data = await res.json();
    if (!data || data.status !== "ok" || !Array.isArray(data.payments)) return;

    const local = getAdminPayments();
    const nextPayments = [...local];
    let changed = false;
    const usersToReconcile = [];

    data.payments.forEach(cp => {
      if (!cp || !cp.invoiceId) return;
      const idx = nextPayments.findIndex(lp => lp && lp.invoiceId === cp.invoiceId);
      if (idx >= 0) {
        const prev = nextPayments[idx];
        const diff = prev.status !== cp.status ||
          (prev.confirmationMessage || "") !== (cp.confirmationMessage || "") ||
          (prev.newExpiryDate || "") !== (cp.newExpiryDate || "");
        if (diff) {
          nextPayments[idx] = { ...prev, ...cp };
          changed = true;
        }
      } else {
        nextPayments.unshift(cp);
        changed = true;
      }
      if (String(cp.status || "").toUpperCase() === "PAID" && cp.userEmail && cp.newExpiryDate) {
        usersToReconcile.push(cp);
      }
    });

    if (usersToReconcile.length > 0) {
      const users = getAdminUsers();
      let usersChanged = false;
      usersToReconcile.forEach(p => {
        const cleanEmail = String(p.userEmail || "").trim().toLowerCase();
        if (!cleanEmail || isAdminLifetimeOwner(cleanEmail)) return;
        const uIdx = users.findIndex(u => u && String(u.email || "").trim().toLowerCase() === cleanEmail);
        if (uIdx >= 0) {
          if (!users[uIdx].expiryDate || p.newExpiryDate > users[uIdx].expiryDate || !users[uIdx].subscriptionVerified) {
            users[uIdx].plan = p.planName || users[uIdx].plan;
            users[uIdx].planId = p.planId || users[uIdx].planId || "basic";
            users[uIdx].expiryDate = p.newExpiryDate;
            users[uIdx].subscriptionVerified = true;
            users[uIdx].status = "ACTIVE";
            usersChanged = true;
          }
        } else {
          users.unshift({
            name: p.userName || "Member",
            email: cleanEmail,
            provider: "Email",
            plan: p.planName || "Subscribed Plan",
            planId: p.planId || "basic",
            startDate: p.date || new Date().toISOString().split("T")[0],
            expiryDate: p.newExpiryDate,
            subscriptionVerified: true,
            status: "ACTIVE",
            lastActive: new Date().toISOString()
          });
          usersChanged = true;
        }
      });
      if (usersChanged) {
        localStorage.setItem("liveipo_users_db", JSON.stringify(users));
        changed = true;
      }
    }

    if (changed) {
      localStorage.setItem("liveipo_payments_db", JSON.stringify(nextPayments));
      refreshAdminDashboard();
    }
  } catch (e) {}
}

async function syncPlansToCloudWorker(plans, upiConfigOpt) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || (!plans && !upiConfigOpt)) return;
  if (!workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  if (typeof _cloudPlansWriteLockUntil !== "undefined") _cloudPlansWriteLockUntil = Date.now() + 3000;
  try {
    const bodyPayload = {};
    if (plans && typeof plans === "object") bodyPayload.plans = plans;
    if (upiConfigOpt && typeof upiConfigOpt === "object" && upiConfigOpt.upiId) bodyPayload.upiConfig = upiConfigOpt;
    const saveRes = await fetch(`${workerUrl}/plans/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify(bodyPayload)
    });
    if (saveRes.status === 401 || saveRes.status === 403) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
      return;
    }
    if (saveRes.ok) {
      updateAdminCloudSyncStatusUi(true);
      const saveJson = await saveRes.json();
      if (saveJson && typeof saveJson.updatedAt === "number") {
        localStorage.setItem("liveipo_plans_config_updated_at", String(saveJson.updatedAt));
      }
    }
  } catch (e) {} finally {
    if (typeof _cloudPlansWriteLockUntil !== "undefined") _cloudPlansWriteLockUntil = 0;
  }
}

async function pullCloudPlansIntoAdmin() {
  const { workerUrl } = getWorkerCredsForPayments();
  if (!workerUrl) return;
  try {
    const res = await fetch(`${workerUrl}/plans/list?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const json = await res.json();
    if (!json || json.status !== "ok") return;
    if (typeof applyCloudPlansAndUpiSnapshot === "function") {
      applyCloudPlansAndUpiSnapshot(json.plans, json.upiConfig, Number(json.updatedAt || 0));
    } else if (json.plans && typeof json.plans === "object") {
      const nextRaw = JSON.stringify(json.plans);
      if (localStorage.getItem("liveipo_plans_config") !== nextRaw) {
        localStorage.setItem("liveipo_plans_config", nextRaw);
        loadAdminUpiAndPlans();
      }
    }
  } catch (e) {}
}

window.syncPlansToCloudWorker = syncPlansToCloudWorker;

async function syncTradesToCloudWorker(trades) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !Array.isArray(trades)) return;
  if (!workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  if (typeof _cloudTradesWriteLockUntil !== "undefined") _cloudTradesWriteLockUntil = Date.now() + 3000;
  try {
    const res = await fetch(`${workerUrl}/trades/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify({ trades })
    });
    if (res.status === 401 || res.status === 403) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
    } else if (res.ok) {
      updateAdminCloudSyncStatusUi(true);
    }
  } catch (e) {} finally {
    if (typeof _cloudTradesWriteLockUntil !== "undefined") _cloudTradesWriteLockUntil = 0;
  }
}

window.syncTradesToCloudWorker = syncTradesToCloudWorker;

async function syncStrategyWorkspaceToCloudWorker(payload) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !payload) return;
  if (!workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  if (typeof _cloudStrategyWriteLockUntil !== "undefined") _cloudStrategyWriteLockUntil = Date.now() + 3000;
  try {
    const res = await fetch(`${workerUrl}/strategy/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify(payload)
    });
    if (res.status === 401 || res.status === 403) {
      updateAdminCloudSyncStatusUi(false, "⚠️ Invalid Admin Key");
    } else if (res.ok) {
      updateAdminCloudSyncStatusUi(true);
    }
  } catch (e) {} finally {
    if (typeof _cloudStrategyWriteLockUntil !== "undefined") _cloudStrategyWriteLockUntil = 0;
  }
}

window.syncStrategyWorkspaceToCloudWorker = syncStrategyWorkspaceToCloudWorker;

async function forcePullAllAdminCloudData(forceToast) {
  const now = Date.now();
  if (!forceToast && now - _lastAdminCloudFullPullMs < 2500) return;
  _lastAdminCloudFullPullMs = now;
  const tasks = [
    typeof pullCloudStateBundle === "function" ? pullCloudStateBundle(false) : pullCloudPlansIntoAdmin(),
    pullCloudPaymentsIntoAdmin(),
    typeof pullCloudUsersAndTradesIntoAdmin === "function" ? pullCloudUsersAndTradesIntoAdmin(Boolean(forceToast)) : Promise.resolve(),
    typeof pullTermsConsentsFromCloud === "function" ? pullTermsConsentsFromCloud(false) : Promise.resolve()
  ];
  await Promise.all(tasks);
  if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
  if (forceToast && typeof showToast === "function") {
    showToast("✓ Admin Panel બધા PC નો લેટેસ્ટ Cloud ડેટા સિંક થઈ ગયો!");
  }
}

window.forcePullAllAdminCloudData = forcePullAllAdminCloudData;
window.connectAdminCloudKeyFromHeader = connectAdminCloudKeyFromHeader;
window.updateAdminCloudSyncStatusUi = updateAdminCloudSyncStatusUi;

// ==========================================
// 7. MULTI-LEG STRATEGY (3-STRIKE BASKET) DESK
// ==========================================
function loadMultiLegStrategyAdmin() {
  let strategies = [];
  try {
    const raw = localStorage.getItem("liveipo_multileg_strategies");
    if (raw) strategies = JSON.parse(raw);
  } catch (e) {}

  if (!strategies || strategies.length === 0) {
    strategies = [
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
          { id: "leg-1", action: "BUY", actionBadge: "B", instrument: "23rd Nov 25600 PE", lots: 1, avgPrice: 236.85, ltp: 203.20, booked: 0, unbooked: -2187, pnl: -2187 },
          { id: "leg-2", action: "SELL", actionBadge: "S", instrument: "23rd Nov 25350 PE", lots: 1, avgPrice: 120.75, ltp: 81.00, booked: 0, unbooked: 2584, pnl: 2584 },
          { id: "leg-3", action: "SELL", actionBadge: "S", instrument: "23rd Nov 25000 PE", lots: 3, avgPrice: 46.35, ltp: 20.15, booked: 0, unbooked: 5109, pnl: 5109 }
        ],
        dayByDayHistory: [
          { date: "19 Nov (Day 1)", niftySpot: 25400.00, leg1Ltp: 46.35, leg2Ltp: 120.75, leg3Ltp: 236.85, bookedPnl: 0, unbookedPnl: 2850, dayPnl: "+2,850", remark: "Entry Day" },
          { date: "20 Nov (Day 2)", niftySpot: 25420.50, leg1Ltp: 34.50, leg2Ltp: 98.20, leg3Ltp: 218.40, bookedPnl: 0, unbookedPnl: 5600, dayPnl: "+2,750", remark: "Holding Day" },
          { date: "21 Nov (Live Today)", niftySpot: 25436.55, leg1Ltp: 24.30, leg2Ltp: 81.00, leg3Ltp: 203.20, bookedPnl: 0, unbookedPnl: 9276, dayPnl: "+3,676", remark: "Live Market" },
          { date: "22 Nov (Projected)", niftySpot: 25450.00, leg1Ltp: 12.00, leg2Ltp: 45.00, leg3Ltp: 160.00, bookedPnl: 0, unbookedPnl: 18500, dayPnl: "+9,224", remark: "Projected Weekend" },
          { date: "23 Nov (Expiry Target)", niftySpot: 25450.00, leg1Ltp: 0.05, leg2Ltp: 0.05, leg3Ltp: 0.05, bookedPnl: 35484, unbookedPnl: 0, dayPnl: "+16,984", remark: "Full Target" }
        ],
        greeks: { delta: "+14.2", theta: "+₹3,676 / day", gamma: "-0.0018", vega: "-₹1,240" }
      }
    ];
    localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));
  }

  const strat = strategies[0];
  const spotEl = document.getElementById("adminStrategySpot");
  const leg1El = document.getElementById("adminLeg1Ltp");
  const leg2El = document.getElementById("adminLeg2Ltp");
  const leg3El = document.getElementById("adminLeg3Ltp");

  if (spotEl) spotEl.value = strat.underlyingPrice;
  if (leg1El && strat.legs[0]) leg1El.value = strat.legs[0].ltp;
  if (leg2El && strat.legs[1]) leg2El.value = strat.legs[1].ltp;
  if (leg3El && strat.legs[2]) leg3El.value = strat.legs[2].ltp;

  renderAdminDayByDayTable(strat.dayByDayHistory);
}

function saveMultiLegStrategyLive() {
  const spotVal = parseFloat(document.getElementById("adminStrategySpot").value) || 25607.20;
  const legVals = [
    parseFloat(document.getElementById("adminLeg1Ltp").value),
    parseFloat(document.getElementById("adminLeg2Ltp").value),
    parseFloat(document.getElementById("adminLeg3Ltp").value)
  ];

  let strategies = [];
  try {
    const raw = localStorage.getItem("liveipo_multileg_strategies");
    if (raw) strategies = JSON.parse(raw);
  } catch (e) {}

  if (strategies.length > 0) {
    const strat = strategies[0];
    strat.underlyingPrice = spotVal;
    const sym = strat.index || "NIFTY";

    let totalUnbooked = 0;
    (strat.legs || []).forEach((leg, i) => {
      const nextLtp = !isNaN(legVals[i]) ? legVals[i] : leg.ltp;
      leg.ltp = nextLtp;
      if (window.OCEngine && typeof window.OCEngine.calcLegPnl === "function") {
        leg.unbooked = window.OCEngine.calcLegPnl(sym, leg.avgPrice, nextLtp, leg.lots, leg.actionBadge || leg.action);
      } else {
        const isSell = String(leg.actionBadge || leg.action).toUpperCase().startsWith("S");
        const diff = isSell ? (leg.avgPrice - nextLtp) : (nextLtp - leg.avgPrice);
        leg.unbooked = Math.round(diff * (leg.lots || 1) * 65);
      }
      leg.pnl = leg.unbooked;
      totalUnbooked += leg.unbooked;
    });

    strat.totalUnbooked = totalUnbooked;
    strat.totalPnl = (strat.totalBooked || 0) + strat.totalUnbooked;

    localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));
    if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
      syncStrategyWorkspaceToCloudWorker({ strategies });
    }

    // Also sync to liveipo_multistrike_trades for active Trade #1 dynamically
    try {
      const rawTrades = localStorage.getItem("liveipo_multistrike_trades");
      if (rawTrades) {
        const trades = JSON.parse(rawTrades);
        const activeTrade = trades.find(t => t.tradeNo === 1);
        if (activeTrade && activeTrade.status === "LIVE" && Array.isArray(activeTrade.legs)) {
          let tradeTotal = 0;
          activeTrade.legs.forEach((leg, i) => {
            const nextLtp = !isNaN(legVals[i]) ? legVals[i] : leg.ltp;
            leg.ltp = nextLtp;
            if (window.OCEngine && typeof window.OCEngine.calcLegPnl === "function") {
              leg.netPnl = window.OCEngine.calcLegPnl(activeTrade.index || sym, leg.entry, nextLtp, leg.lots, leg.action);
            } else {
              const isSell = String(leg.action || "").toUpperCase().startsWith("S");
              const diff = isSell ? (leg.entry - nextLtp) : (nextLtp - leg.entry);
              leg.netPnl = Math.round(diff * (leg.lots || 1) * 65);
            }
            tradeTotal += leg.netPnl;
          });
          activeTrade.totalProfit = tradeTotal;
          localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
          if (typeof syncTradesToCloudWorker === "function") syncTradesToCloudWorker(trades);
        }
      }
    } catch (err) {}

    alert(`✓ Multi-Leg Strategy Live Prices updated!\nTotal Combined P&L: ₹${strat.totalPnl.toLocaleString("en-IN")}`);
    refreshAdminDashboard();
    try {
      const latestTrades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
      const activeT1 = latestTrades.find(t => t && t.tradeNo === 1 && String(t.status || "").toUpperCase() === "LIVE");
      if (activeT1 && typeof notifyTradeToTelegram === "function") {
        notifyTradeToTelegram(activeT1, "LTP_UPDATED", "Live Quotes Updated from Admin");
      }
    } catch (_) {}
  }
}

function renderAdminDayByDayTable(history) {
  const tbody = document.getElementById("adminDayByDayTableBody");
  if (!tbody || !history) return;

  tbody.innerHTML = history.map(row => `
    <tr>
      <td><strong>${row.date}</strong></td>
      <td>₹${row.niftySpot.toFixed(2)}</td>
      <td>₹${row.leg1Ltp.toFixed(2)}</td>
      <td>₹${row.leg2Ltp.toFixed(2)}</td>
      <td>₹${row.leg3Ltp.toFixed(2)}</td>
      <td style="color: #10b981; font-weight: 500;">${row.dayPnl}</td>
      <td style="color: #10b981; font-weight: 600;">+₹${row.unbookedPnl.toLocaleString("en-IN")}</td>
      <td><span style="font-size: 11.5px; color: #64748b;">${row.remark}</span></td>
    </tr>
  `).join("");
}

function handleAddDayRecordSubmit(e) {
  e.preventDefault();
  const dateStage = document.getElementById("newDayDate").value;
  const spot = parseFloat(document.getElementById("newDaySpot").value);
  const leg1 = parseFloat(document.getElementById("newDayLeg1").value);
  const leg2 = parseFloat(document.getElementById("newDayLeg2").value);
  const leg3 = parseFloat(document.getElementById("newDayLeg3").value);
  const thetaGain = document.getElementById("newDayTheta").value;
  const totalPnl = parseFloat(document.getElementById("newDayPnl").value);
  const remark = document.getElementById("newDayRemark").value;

  let strategies = [];
  try {
    const raw = localStorage.getItem("liveipo_multileg_strategies");
    if (raw) strategies = JSON.parse(raw);
  } catch (e) {}

  if (strategies.length > 0) {
    strategies[0].dayByDayHistory.push({
      date: dateStage,
      niftySpot: spot,
      leg1Ltp: leg1,
      leg2Ltp: leg2,
      leg3Ltp: leg3,
      bookedPnl: 0,
      unbookedPnl: totalPnl,
      dayPnl: thetaGain,
      remark: remark
    });
    localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));
    if (typeof syncStrategyWorkspaceToCloudWorker === "function") {
      syncStrategyWorkspaceToCloudWorker({ strategies });
    }
    alert("✓ New Day-by-Day analysis record added!");
    document.getElementById("addDayRecordForm").reset();
    refreshAdminDashboard();
  }
}

// Switch Admin Section

// Explicit Window Global Bindings for Sidebar Navigation & Modals
if (typeof window !== "undefined") {
  window.switchAdminTab = switchAdminTab;
  window.openPublishBasketTradeModal = openPublishBasketTradeModal;
  if (typeof closePublishBasketTradeModal === "function") window.closePublishBasketTradeModal = closePublishBasketTradeModal;
  if (typeof selectSensibullStrike === "function") window.selectSensibullStrike = selectSensibullStrike;
  if (typeof switchPureSensibullExpiry === "function") window.switchPureSensibullExpiry = switchPureSensibullExpiry;
  if (typeof renderAllSensibullChains === "function") window.renderAllSensibullChains = renderAllSensibullChains;
  if (typeof renderSensibullOptionChainTable === "function") window.renderSensibullOptionChainTable = renderSensibullOptionChainTable;
  if (typeof refreshAdminDashboard === "function") window.refreshAdminDashboard = refreshAdminDashboard;
}

function switchAdminTab(tabKey) {
  currentAdminTab = tabKey;
  document.querySelectorAll(".admin-nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-tab") === tabKey);
  });

  document.querySelectorAll(".admin-tab-section").forEach(sec => {
    sec.style.display = sec.id === `adminTab-${tabKey}` ? "block" : "none";
  });

  if (tabKey === "users") {
    renderUsersTable(getAdminUsers());
    if (typeof renderAdminTermsConsentsTable === "function") renderAdminTermsConsentsTable();
    if (typeof pullTermsConsentsFromCloud === "function") pullTermsConsentsFromCloud(false);
  } else if (tabKey === "overview") {
    refreshAdminDashboard();
  } else if (tabKey === "strategy") {
    loadMultiLegStrategyAdmin();
    if (window.OCEngine) window.OCEngine.renderAll();
  } else if (tabKey === "optionchain") {
    if (window.OCEngine) window.OCEngine.renderAll();
  } else if (tabKey === "payments") {
    loadAdminUpiAndPlans();
    renderPaymentsTable(getAdminPayments());
  } else if (tabKey === "telegram") {
    if (typeof populateTelegramBroadcastTradeSelect === "function") populateTelegramBroadcastTradeSelect();
    if (typeof loadTelegramAdminConfig === "function") loadTelegramAdminConfig(false);
  } else if (tabKey === "legal") {
    if (typeof initAdminLegalEditor === "function") initAdminLegalEditor();
    if (typeof loadLegalPagesAdminConfig === "function") loadLegalPagesAdminConfig();
  }
  if (typeof forcePullAllAdminCloudData === "function") {
    forcePullAllAdminCloudData(false);
  }
}

// Init on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  updateAdminCloudSyncStatusUi(null);
  refreshAdminDashboard();
  loadMultiLegStrategyAdmin();
  if (typeof populateExpiryDropdown === "function") {
    populateExpiryDropdown(currentOcSymbol);
    fetchNSEOptionChain();
    startRealtimeOptionChainTicks();
  }
  if (typeof renderMultiStrikeTradeHistoryTable === "function") {
    renderMultiStrikeTradeHistoryTable();
  }
  setTimeout(() => forcePullAllAdminCloudData(false), 350);
  setTimeout(() => {
    if (typeof loadTelegramAdminConfig === "function") loadTelegramAdminConfig(false);
  }, 550);

  if (typeof window !== "undefined") {
    const onAdminFocusSync = () => forcePullAllAdminCloudData(false);
    window.addEventListener("focus", onAdminFocusSync);
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) onAdminFocusSync();
      });
    }
    setInterval(() => forcePullAllAdminCloudData(false), 8000);
  }
});



// ========================================================
// 3-STRIKE BASKET TRADE PUBLISHING MODAL HANDLERS
// ========================================================
function populatePublishTradeIdControls() {
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const nextId = typeof getNextCommonTradeId === "function"
    ? getNextCommonTradeId(trades)
    : `TRD-${101 + trades.length}`;
  const idInput = document.getElementById("basketCommonTradeId");
  if (idInput) idInput.value = nextId;

  const sel = document.getElementById("publishSourceTradeIdSelect");
  if (sel) {
    sel.innerHTML = `<option value="">-- Select Existing Trade ID --</option>` + trades.map(t => {
      const cid = typeof getCommonTradeId === "function" ? getCommonTradeId(t) : `TRD-${100 + (t.tradeNo || 1)}`;
      const strikesSummary = Array.isArray(t.legs) ? t.legs.map(l => `${l.strike}${l.type}`).join("/") : "";
      return `<option value="${escapeHtmlAttr(cid)}">${escapeHtmlAttr(cid)} &bull; ${escapeHtmlAttr(t.index || "NIFTY")} ${escapeHtmlAttr(t.strategy || "")}${strikesSummary ? ` (${strikesSummary})` : ""}</option>`;
    }).join("");
  }
  const srcInput = document.getElementById("publishSourceTradeIdInput");
  if (srcInput) srcInput.value = "";
}

function loadBasketTemplateFromTradeId(explicitIdOpt) {
  const srcInput = document.getElementById("publishSourceTradeIdInput");
  const sel = document.getElementById("publishSourceTradeIdSelect");
  const rawQuery = explicitIdOpt || (srcInput && srcInput.value.trim()) || (sel && sel.value) || "";
  if (!rawQuery) {
    alert("⚠️ લોડ કરવા માટે કોઈ Trade ID પસંદ કરો અથવા ટાઈપ કરો (દા.ત. TRD-101).");
    return false;
  }
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const template = (typeof findMultiStrikeTradeById === "function")
    ? findMultiStrikeTradeById(rawQuery, trades)
    : trades.find(t => String(t.tradeId || "").toUpperCase() === String(rawQuery).toUpperCase());
  if (!template) {
    alert(`⚠️ Trade ID "${rawQuery}" મળ્યો નથી.`);
    return false;
  }

  const cid = typeof getCommonTradeId === "function" ? getCommonTradeId(template) : String(template.tradeId || rawQuery);
  if (srcInput) srcInput.value = cid;
  if (sel) sel.value = cid;

  const idxEl = document.getElementById("basketIndex");
  const expEl = document.getElementById("basketExpiry");
  const expBadge = document.getElementById("modalSelectedExpiryBadge");
  const stratEl = document.getElementById("basketStrategyName");
  const nameEl = document.getElementById("basketTradeName");
  const sym = String(template.index || "NIFTY").toUpperCase();
  const formattedExp = typeof formatTradeExpiryDate === "function" && template.expiry
    ? formatTradeExpiryDate(template.expiry)
    : (template.expiry || "08-Dec-2026");

  if (idxEl) idxEl.value = sym;
  if (expEl) expEl.value = formattedExp;
  if (expBadge) expBadge.textContent = `Exp: ${formattedExp}`;
  if (stratEl) stratEl.value = template.strategy || "LiveIPO Pro";
  if (nameEl) nameEl.value = template.tradeName || `${sym} Ratio Strategy`;

  const legs = (typeof getOrderedBasketLegs === "function")
    ? getOrderedBasketLegs(template.legs || [], Boolean(template.editedManually))
    : (template.legs || []);
  const capEl = document.getElementById("basketCapitalNeeded");
  if (capEl) capEl.value = (Number(template.capitalNeeded) > 0) ? Math.round(Number(template.capitalNeeded)) : "";
  for (let i = 1; i <= 3; i++) {
    const leg = legs[i - 1];
    if (!leg) continue;
    const sEl = document.getElementById(`leg${i}Strike`);
    const tEl = document.getElementById(`leg${i}Type`);
    const aEl = document.getElementById(`leg${i}Action`);
    const lEl = document.getElementById(`leg${i}Lots`);
    const eEl = document.getElementById(`leg${i}Entry`);
    const pEl = document.getElementById(`leg${i}LtpVal`);
    if (sEl) sEl.value = leg.strike || "";
    if (tEl) tEl.value = String(leg.type || "PE").toUpperCase() === "CE" ? "CE" : "PE";
    if (aEl) aEl.value = String(leg.action || "S").toUpperCase().startsWith("B") ? "B" : "S";
    if (lEl) lEl.value = Number(leg.lots) || 1;
    if (eEl) eEl.value = Number(leg.entry || 0).toFixed(2);
    if (pEl) pEl.value = Number(leg.ltp !== undefined ? leg.ltp : (leg.entry || 0)).toFixed(2);
  }
  if (typeof showToast === "function") {
    showToast(`🧬 ${cid} માંથી પૂરો 3-Leg ટ્રેડ લોડ થઈ ગયો — હવે નવા ID સાથે Publish કરી શકો છો!`);
  }
  return true;
}

function buildNewTradeFromTradeId(tradeId) {
  openPublishBasketTradeModal();
  loadBasketTemplateFromTradeId(tradeId);
}

function openPublishBasketTradeModal() {
  const overlay = document.getElementById("publishBasketTradeModalOverlay");
  if (overlay) {
    overlay.classList.add("active");
    // Pre-populate trade date with today's date formatted DD-MM-YYYY
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    const formattedDate = `${dd}-${mm}-${yyyy}`;
    
    const dateInput = document.getElementById("basketTradeDate");
    if (dateInput) dateInput.value = formattedDate;
    populatePublishTradeIdControls();
  }
}

function closePublishBasketTradeModal() {
  const overlay = document.getElementById("publishBasketTradeModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function handlePublishBasketTradeSubmit(e) {
  e.preventDefault();

  const strategyName = document.getElementById("basketStrategyName").value || "LiveIPO Pro";
  const tradeName = document.getElementById("basketTradeName") ? (document.getElementById("basketTradeName").value || "NIFTY Weekly Ratio Put Spread") : "LiveIPO 3-Strike Basket";
  const index = document.getElementById("basketIndex").value || "NIFTY";
  const rawExpiry = (document.getElementById("basketExpiry") && document.getElementById("basketExpiry").value)
    || (window.OCEngine && typeof window.OCEngine.getActiveExpiryKey === "function" ? window.OCEngine.getActiveExpiryKey() : "")
    || "08-Dec-2026";
  const expiry = (typeof formatTradeExpiryDate === "function") ? formatTradeExpiryDate(rawExpiry) : rawExpiry;
  const tradeDate = document.getElementById("basketTradeDate").value || new Date().toISOString().split("T")[0];

  const rawLegs = [
    {
      strike: document.getElementById("leg1Strike").value,
      type: document.getElementById("leg1Type").value,
      action: document.getElementById("leg1Action").value,
      lots: parseInt(document.getElementById("leg1Lots").value, 10) || 1,
      entry: parseFloat(document.getElementById("leg1Entry").value) || 0,
      ltp: parseFloat(document.getElementById("leg1LtpVal").value) || 0
    },
    {
      strike: document.getElementById("leg2Strike").value,
      type: document.getElementById("leg2Type").value,
      action: document.getElementById("leg2Action").value,
      lots: parseInt(document.getElementById("leg2Lots").value, 10) || 1,
      entry: parseFloat(document.getElementById("leg2Entry").value) || 0,
      ltp: parseFloat(document.getElementById("leg2LtpVal").value) || 0
    },
    {
      strike: document.getElementById("leg3Strike").value,
      type: document.getElementById("leg3Type").value,
      action: document.getElementById("leg3Action").value,
      lots: parseInt(document.getElementById("leg3Lots").value, 10) || 3,
      entry: parseFloat(document.getElementById("leg3Entry").value) || 0,
      ltp: parseFloat(document.getElementById("leg3LtpVal").value) || 0
    }
  ];

  // Normalize display order: BUY (1L) at top -> SELL (2L) -> SELL (3L), High -> Low -> Low strike
  const sortedRawLegs = (typeof sortBasketLegs === "function")
    ? sortBasketLegs(rawLegs)
    : rawLegs;

  // Load existing multi-strike trades
  let trades = [];
  try {
    const raw = localStorage.getItem("liveipo_multistrike_trades");
    if (raw) trades = JSON.parse(raw);
  } catch (err) {}

  // Find next internal Trade No + SrNo and resolve Common Master Trade ID
  let maxTradeNo = 0;
  let maxSrNo = 0;
  trades.forEach(t => {
    if ((Number(t.tradeNo) || 0) > maxTradeNo) maxTradeNo = Number(t.tradeNo) || 0;
    if (t.legs) {
      t.legs.forEach(l => {
        if ((Number(l.srNo) || 0) > maxSrNo) maxSrNo = Number(l.srNo) || 0;
      });
    }
  });

  const nextTradeNo = maxTradeNo + 1;
  const rawCommonIdInput = (document.getElementById("basketCommonTradeId")?.value || "").trim().toUpperCase();
  let commonTradeId = rawCommonIdInput || (typeof getNextCommonTradeId === "function" ? getNextCommonTradeId(trades) : `TRD-${100 + nextTradeNo}`);
  const idAlreadyExists = trades.some(t => (typeof getCommonTradeId === "function" ? getCommonTradeId(t) : String(t.tradeId || "").toUpperCase()) === commonTradeId);
  if (idAlreadyExists) {
    commonTradeId = typeof getNextCommonTradeId === "function" ? getNextCommonTradeId(trades) : `TRD-${100 + nextTradeNo}`;
  }

  // Calculate initial net P&Ls using exact exchange lot sizes from OCEngine
  const calcPnl = (sym, leg) => {
    if (window.OCEngine && typeof window.OCEngine.calcLegPnl === "function") {
      return window.OCEngine.calcLegPnl(sym, leg.entry, leg.ltp, leg.lots, leg.action);
    }
    const diff = leg.action === "S" ? (leg.entry - leg.ltp) : (leg.ltp - leg.entry);
    return Math.round(diff * (leg.lots || 1) * 65);
  };

  const formattedLegs = sortedRawLegs.map((leg, idx) => {
    const sr = maxSrNo + idx + 1;
    return {
      srNo: sr,
      tradeId: commonTradeId,
      strike: leg.strike,
      type: leg.type,
      action: leg.action,
      entry: leg.entry,
      ltp: leg.ltp,
      lots: leg.lots,
      netPnl: calcPnl(index, leg),
      status: "LIVE"
    };
  });
  const totalPnl = formattedLegs.reduce((sum, l) => sum + l.netPnl, 0);

  const nowIst = (typeof getISTNowParts === "function")
    ? getISTNowParts()
    : { dateTime: `${tradeDate} ${new Date().toTimeString().slice(0, 5)}` };
  const capNeededRaw = parseFloat(document.getElementById("basketCapitalNeeded")?.value || "0");

  const newTrade = {
    tradeId: commonTradeId,
    tradeNo: nextTradeNo,
    date: tradeDate,
    entryDateTime: nowIst.dateTime,
    createdAt: new Date().toISOString(),
    index: index,
    expiry: expiry,
    strategy: strategyName,
    tradeName: tradeName,
    status: "LIVE",
    totalProfit: totalPnl,
    legs: formattedLegs
  };
  if (Number.isFinite(capNeededRaw) && capNeededRaw > 0) {
    newTrade.capitalNeeded = Math.round(capNeededRaw);
  }
  if (typeof buildTradeSnapshotRow === "function") {
    newTrade.dayByDayHistory = [buildTradeSnapshotRow(newTrade, "Entry — Trade Published LIVE", "entry", 0)];
  }

  // Prepend as top active trade
  trades.unshift(newTrade);
  localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
  if (typeof syncTradesToCloudWorker === "function") {
    syncTradesToCloudWorker(trades);
  }

  // Also update live multi-leg strategy (Sensibull) so frontend matches
  try {
    let strategies = [];
    const rawStrat = localStorage.getItem("liveipo_multileg_strategies");
    if (rawStrat) strategies = JSON.parse(rawStrat);
    if (strategies.length > 0 && strategies[0].legs) {
      strategies[0].expiry = expiry;
      strategies[0].index = index;
      formattedLegs.forEach((fLeg, i) => {
        if (!strategies[0].legs[i]) return;
        strategies[0].legs[i].action = fLeg.action === "B" ? "BUY" : "SELL";
        strategies[0].legs[i].actionBadge = fLeg.action;
        strategies[0].legs[i].instrument = `${expiry} ${fLeg.strike} ${fLeg.type}`;
        strategies[0].legs[i].lots = fLeg.lots;
        strategies[0].legs[i].avgPrice = fLeg.entry;
        strategies[0].legs[i].ltp = fLeg.ltp;
        strategies[0].legs[i].unbooked = fLeg.netPnl;
        strategies[0].legs[i].pnl = fLeg.netPnl;
      });
      strategies[0].totalUnbooked = totalPnl;
      strategies[0].totalPnl = totalPnl;
      localStorage.setItem("liveipo_multileg_strategies", JSON.stringify(strategies));
    }
  } catch (err) {}

  closePublishBasketTradeModal();
  renderMultiStrikeTradeHistoryTable();
  if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
  if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
  if (typeof notifyTradeToTelegram === "function") {
    notifyTradeToTelegram(newTrade, "PUBLISHED", "New Live Trade Signal Published");
  }
  alert(`✓ ${commonTradeId} (${strategyName} - ${formattedLegs.length} Strikes) Published LIVE successfully!\nTotal Basket P&L: ₹${totalPnl.toLocaleString("en-IN")}`);
}


// ========================================================
// LIVE OPTION CHAIN AUTO-STRIKE PICKER & REAL-TIME TICKS
// ========================================================

function getLiveOptionLtp(symbol, expiry, strike, type) {
  if (window.OCEngine && typeof window.OCEngine.getLiveLtp === "function") {
    return window.OCEngine.getLiveLtp(symbol, expiry, strike, type);
  }
  return 140.00;
}

function getStrikeRangeForIndex(symbol) {
  const sym = symbol || (window.OCEngine ? window.OCEngine.getActiveSymbol() : "NIFTY");
  const cfg = (window.OCEngine && window.OCEngine.catalog[sym]) ? window.OCEngine.catalog[sym] : { baseSpot: 25607.20, step: 50 };
  const spot = window.OCEngine ? window.OCEngine.getSpot(sym) : cfg.baseSpot;
  const step = cfg.step;
  const atm = Math.round(spot / step) * step;
  const strikes = [];
  for (let s = atm - (step * 10); s <= atm + (step * 10); s += step) {
    strikes.push(s);
  }
  return { spot, step, atm, strikes };
}

function populateStrikeDropdowns() {
  const symbol = window.OCEngine ? window.OCEngine.getActiveSymbol() : "NIFTY";
  const { spot } = getStrikeRangeForIndex(symbol);
  const spotDisp = document.getElementById("modalSpotDisplay");
  if (spotDisp) spotDisp.textContent = spot.toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

function quickSelectStrikeIntoFirstAvailableLeg(strike) {
  // Cycle or pick Leg 1 by default, or the focused one
  const leg1Sel = document.getElementById("leg1Strike");
  if (leg1Sel) {
    leg1Sel.value = strike;
    updateLegAutoPrice(1);
    alert(`✓ Strike ${strike} applied to Leg 1 with Live Market LTP auto-filled!`);
  }
}

function onLegStrikeOrTypeChange(legNum) {
  updateLegAutoPrice(legNum);
}

function updateLegAutoPrice(legNum) {
  const symbol = document.getElementById("basketIndex") ? document.getElementById("basketIndex").value : "NIFTY";
  const expiry = document.getElementById("basketExpiry") ? document.getElementById("basketExpiry").value : "23-Nov-2026";
  const strikeEl = document.getElementById(`leg${legNum}Strike`);
  const typeEl = document.getElementById(`leg${legNum}Type`);
  const entryEl = document.getElementById(`leg${legNum}Entry`);
  const ltpEl = document.getElementById(`leg${legNum}LtpVal`);
  const badgeEl = document.getElementById(`leg${legNum}LiveBadge`);

  if (!strikeEl || !typeEl || !entryEl || !ltpEl) return;

  const strike = strikeEl.value;
  const type = typeEl.value;
  const liveLtp = getLiveOptionLtp(symbol, expiry, strike, type);

  // Auto-fill both Entry and Current LTP with the EXACT same live market price!
  entryEl.value = liveLtp.toFixed(2);
  ltpEl.value = liveLtp.toFixed(2);

  if (badgeEl) {
    badgeEl.textContent = `⚡ Live LTP Fetched: ₹${liveLtp.toFixed(2)} (Auto-filled)`;
    badgeEl.style.color = "#059669";
  }

  // Soft visual highlight
  entryEl.style.transition = "background-color 0.4s ease";
  entryEl.style.backgroundColor = "#dcfce7";
  setTimeout(() => {
    entryEl.style.backgroundColor = "#f0fdf4";
  }, 600);
}

function onBasketIndexOrExpiryChange() {
  populateStrikeDropdowns();
}

// ========================================================
// LIVE TICK ENGINE: FIXED ENTRY + LIVE UPDATING LTP & P&L
// ========================================================
function startLiveTradeTickEngine() {
  if (window._liveTradeTickTimer) return;
  const runTick = () => {
    if (!window.OCEngine || typeof window.OCEngine.getExactLiveOptionLtp !== "function") return;
    let trades = [];
    try {
      const raw = localStorage.getItem("liveipo_multistrike_trades");
      if (raw) trades = JSON.parse(raw);
    } catch (e) {}
    if (!Array.isArray(trades) || trades.length === 0) return;

    let modified = false;
    trades.forEach(trade => {
      if (trade && String(trade.status || "").toUpperCase() === "LIVE" && Array.isArray(trade.legs)) {
        let basketTotal = 0;
        let anyLiveUpdated = false;
        const sym = trade.index || "NIFTY";

        trade.legs.forEach(leg => {
          // ENTRY PRICE IS NEVER CHANGED! IT STAYS 100% FIXED!
          // LTP updates ONLY when real Upstox Option Chain returns a live price for this trade's exact symbol + expiry
          const exact = window.OCEngine.getExactLiveOptionLtp(sym, trade.expiry || null, leg.strike, leg.type);
          if (exact && exact.live && typeof exact.ltp === "number" && exact.ltp > 0) {
            anyLiveUpdated = true;
            const nextLtp = +exact.ltp.toFixed(2);
            const nextNet = window.OCEngine.calcLegPnl(sym, leg.entry, nextLtp, leg.lots, leg.action);
            if (Number(leg.ltp) !== nextLtp || Math.round(leg.netPnl || 0) !== nextNet) {
              leg.ltp = nextLtp;
              leg.netPnl = nextNet;
              modified = true;
            }
          }
          basketTotal += Math.round(leg.netPnl || 0);
        });

        if (anyLiveUpdated && (Math.round(trade.totalProfit || 0) !== basketTotal || !trade._upstoxSynced)) {
          trade.totalProfit = basketTotal;
          trade._upstoxSynced = true;
          if (typeof upsertAutoDailySnapshotForTrade === "function") {
            upsertAutoDailySnapshotForTrade(trade);
          }
          modified = true;
        }
      }
    });

    if (modified) {
      localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
      if (typeof renderMultiStrikeTradeHistoryTable === "function") {
        renderMultiStrikeTradeHistoryTable();
      }
    }
  };
  window._liveTradeTickTimer = setInterval(runTick, 1500);
  if (typeof window !== "undefined") {
    window.addEventListener("oc-upstox-updated", runTick);
  }
}

// Start ticker on load
if (typeof window !== "undefined") {
  startLiveTradeTickEngine();
}


// ========================================================
// SENSIBULL OPTION CHAIN INTERACTIVE STRIKE PICKER
// ========================================================
let currentSensibullViewMode = "LTP"; // LTP, OI, GREEKS

function setSensibullViewMode(mode) {
  currentSensibullViewMode = mode;
  const bLtp = document.getElementById("btnToggleLtp");
  const bOi = document.getElementById("btnToggleOi");
  const bGrk = document.getElementById("btnToggleGreeks");

  if (bLtp) {
    bLtp.style.background = mode === "LTP" ? "#2563eb" : "#ffffff";
    bLtp.style.color = mode === "LTP" ? "#ffffff" : "#475569";
  }
  if (bOi) {
    bOi.style.background = mode === "OI" ? "#2563eb" : "#ffffff";
    bOi.style.color = mode === "OI" ? "#ffffff" : "#475569";
  }
  if (bGrk) {
    bGrk.style.background = mode === "GREEKS" ? "#2563eb" : "#ffffff";
    bGrk.style.color = mode === "GREEKS" ? "#ffffff" : "#475569";
  }

  renderSensibullOptionChainTable();
}

function onSensibullExpiryChange() {
  const expSel = document.getElementById("sensibullExpirySelect");
  const basketExp = document.getElementById("basketExpiry");
  if (expSel && basketExp) {
    basketExp.value = expSel.value;
  }
  renderSensibullOptionChainTable();
}

function renderSensibullOptionChainTable() {
  renderSensibullTableById("sensibullChainTableBody");
}

function isLegSelected(strike, type, action) {
  for (let i = 1; i <= 3; i++) {
    const sEl = document.getElementById(`leg${i}Strike`);
    const tEl = document.getElementById(`leg${i}Type`);
    const aEl = document.getElementById(`leg${i}Action`);
    if (sEl && tEl && aEl) {
      if (parseInt(sEl.value) === strike && tEl.value === type && aEl.value === action) {
        return true;
      }
    }
  }
  return false;
}

function isStrikeSelectedInLeg(legNum, strike) {
  const sEl = document.getElementById(`leg${legNum}Strike`);
  return sEl && parseInt(sEl.value) === strike;
}

// WHEN USER CLICKS [B] OR [S] ON ANY STRIKE:
function selectSensibullStrike(strike, type, action, ltp) {
  // Find which leg to fill:
  // First check if already selected in a leg, if so replace that leg
  let targetLeg = 0;
  for (let i = 1; i <= 3; i++) {
    const sEl = document.getElementById(`leg${i}Strike`);
    const tEl = document.getElementById(`leg${i}Type`);
    if (sEl && parseInt(sEl.value) === strike && tEl && tEl.value === type) {
      targetLeg = i;
      break;
    }
  }

  // If not already selected, find the first empty or default slot
  if (targetLeg === 0) {
    if (String(action || "").toUpperCase() === "B" && !document.getElementById("leg1Strike").dataset.userModified) {
      targetLeg = 1;
    } else if (!document.getElementById("leg2Strike").dataset.userModified) {
      targetLeg = 2;
    } else if (!document.getElementById("leg3Strike").dataset.userModified) {
      targetLeg = 3;
    } else if (!document.getElementById("leg1Strike").dataset.userModified) {
      targetLeg = 1;
    } else {
      window._lastTargetLeg = ((window._lastTargetLeg || 0) % 3) + 1;
      targetLeg = window._lastTargetLeg;
    }
  }

  // Auto-open modal if closed
  const modal = document.getElementById("publishBasketTradeModalOverlay");
  if (modal && !modal.classList.contains("active")) {
    if (typeof window.openPublishBasketTradeModal === "function") {
      window.openPublishBasketTradeModal();
    } else {
      modal.classList.add("active");
    }
  }

  // Populate Leg
  const sEl = document.getElementById(`leg${targetLeg}Strike`);
  const tEl = document.getElementById(`leg${targetLeg}Type`);
  const aEl = document.getElementById(`leg${targetLeg}Action`);
  const eEl = document.getElementById(`leg${targetLeg}Entry`);
  const lEl = document.getElementById(`leg${targetLeg}LtpVal`);
  const lotsEl = document.getElementById(`leg${targetLeg}Lots`);

  if (sEl) {
    sEl.value = strike;
    sEl.dataset.userModified = "true";
  }
  if (tEl) tEl.value = type;
  if (aEl) aEl.value = action;
  if (eEl) eEl.value = ltp.toFixed(2);
  if (lEl) lEl.value = ltp.toFixed(2);
  if (lotsEl) {
    const defaultLotsForSlot = targetLeg === 3 ? 3 : 1; // Leg 1 = 1 Lot, Leg 2 = 1 Lot, Leg 3 = 3 Lots
    if (!lotsEl.value || lotsEl.value == 0 || !sEl.dataset.lotsUserEdited) {
      lotsEl.value = defaultLotsForSlot;
    }
  }

  // Re-render table to show active button highlights
  renderSensibullOptionChainTable();

  // Highlight the selected leg card smoothly
  const card = document.getElementById(`legCard${targetLeg}`);
  if (card) {
    card.style.transition = "transform 0.2s ease, box-shadow 0.2s ease";
    card.style.transform = "scale(1.01)";
    card.style.boxShadow = "0 0 15px rgba(37,99,235,0.3)";
    setTimeout(() => {
      card.style.transform = "none";
      card.style.boxShadow = "none";
    }, 400);
  }
}

function clearLeg(legNum) {
  const sEl = document.getElementById(`leg${legNum}Strike`);
  const eEl = document.getElementById(`leg${legNum}Entry`);
  const lEl = document.getElementById(`leg${legNum}LtpVal`);
  const lotsEl = document.getElementById(`leg${legNum}Lots`);
  if (sEl) {
    sEl.value = "";
    delete sEl.dataset.userModified;
    delete sEl.dataset.lotsUserEdited;
  }
  if (eEl) eEl.value = "";
  if (lEl) lEl.value = "";
  if (lotsEl) lotsEl.value = legNum === 3 ? 3 : 1;
  renderSensibullOptionChainTable();
}

function clearSelectedBasketLegs() {
  clearLeg(1);
  clearLeg(2);
  clearLeg(3);
}

function onManualLegChange(legNum) {
  const sEl = document.getElementById(`leg${legNum}Strike`);
  const tEl = document.getElementById(`leg${legNum}Type`);
  const eEl = document.getElementById(`leg${legNum}Entry`);
  const lEl = document.getElementById(`leg${legNum}LtpVal`);
  const sym = (document.getElementById("basketIndex") && document.getElementById("basketIndex").value) || (window.OCEngine ? window.OCEngine.getActiveSymbol() : "NIFTY");
  const exp = (document.getElementById("basketExpiry") && document.getElementById("basketExpiry").value) || (window.OCEngine ? window.OCEngine.getActiveExpiry() : "2026-12-01");
  if (sEl && tEl && eEl && lEl && sEl.value) {
    const ltp = getLiveOptionLtp(sym, exp, parseFloat(sEl.value), tEl.value);
    eEl.value = ltp.toFixed(2);
    lEl.value = ltp.toFixed(2);
  }
  renderSensibullOptionChainTable();
}

// Hook into openPublishBasketTradeModal
window.openPublishBasketTradeModal = function() {
  const overlay = document.getElementById("publishBasketTradeModalOverlay");
  if (overlay) {
    overlay.classList.add("active");
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    const dateInput = document.getElementById("basketTradeDate");
    if (dateInput) dateInput.value = `${dd}-${mm}-${yyyy}`;
    // Enforce default slot lots 1, 1, 3 when modal opens freshly (without user manual lot edit)
    [1, 2, 3].forEach(n => {
      const lEl = document.getElementById(`leg${n}Lots`);
      const sEl = document.getElementById(`leg${n}Strike`);
      if (lEl && (!sEl || !sEl.dataset.lotsUserEdited)) {
        lEl.value = n === 3 ? 3 : 1;
      }
    });
    if (window.OCEngine) {
      const idxInput = document.getElementById("basketIndex");
      const expInput = document.getElementById("basketExpiry");
      const expBadge = document.getElementById("modalSelectedExpiryBadge");
      const activeExpKey = (typeof window.OCEngine.getActiveExpiryKey === "function")
        ? window.OCEngine.getActiveExpiryKey()
        : (typeof formatTradeExpiryDate === "function" ? formatTradeExpiryDate(window.OCEngine.getActiveExpiry()) : window.OCEngine.getActiveExpiry());
      if (idxInput) idxInput.value = window.OCEngine.getActiveSymbol();
      if (expInput) expInput.value = activeExpKey;
      if (expBadge) expBadge.textContent = `Exp: ${activeExpKey}`;
      window.OCEngine.renderAll();
      if (typeof window.OCEngine.scrollToAtm === "function") {
        setTimeout(() => window.OCEngine.scrollToAtm("ocHost-modal"), 60);
      }
    }
  }
};


// ========================================================
// UPSTOX ANALYTICS REAL-TIME OPTION CHAIN & WORKER INTEGRATION (STRICTLY READ-ONLY)
// ========================================================
async function loadUpstoxConfig() {
  let cfg = {};
  try {
    const raw = localStorage.getItem("liveipo_upstox_config");
    if (raw) cfg = JSON.parse(raw) || {};
  } catch (e) {}

  const engineWorkerUrl = (window.OCEngine && typeof window.OCEngine.getWorkerUrl === "function")
    ? window.OCEngine.getWorkerUrl()
    : "";
  const effectiveUrl = (cfg.proxyUrl || engineWorkerUrl || "").trim();

  if (document.getElementById("upstoxProxyUrlInput")) {
    document.getElementById("upstoxProxyUrlInput").value = effectiveUrl;
  }
  if (document.getElementById("upstoxWorkerAdminKeyInput")) {
    document.getElementById("upstoxWorkerAdminKeyInput").value = cfg.workerAdminKey || "";
  }
  if (document.getElementById("upstoxAccessTokenInput")) {
    document.getElementById("upstoxAccessTokenInput").value = cfg.accessToken || "";
  }

  if (effectiveUrl && window.OCEngine && typeof window.OCEngine.checkWorkerStatus === "function") {
    const status = await window.OCEngine.checkWorkerStatus(effectiveUrl);
    if (status && status.ok) {
      if (status.tokenValid && status.broker === "Upstox") {
        const expDate = status.tokenExpiresAt ? new Date(status.tokenExpiresAt).toLocaleDateString("en-IN") : "1 Year";
        updateUpstoxBadge(true, `🟢 Upstox Worker Live (${status.storage.toUpperCase()}) • Exp: ${expDate}`);
      } else if (status.broker !== "Upstox") {
        updateUpstoxBadge(false, "⚠️ Update Cloudflare Worker Code to Upstox");
      } else if (status.hasCredentials) {
        updateUpstoxBadge(false, "⚠️ Upstox Token Expired • Paste New Token");
      } else {
        updateUpstoxBadge(false, "⚠️ Worker Online • Add Upstox Analytics Token");
      }
      return;
    }
  }

  if (cfg.accessToken) {
    const jwtCheck = (window.OCEngine && typeof window.OCEngine.inspectJwtExpiry === "function")
      ? window.OCEngine.inspectJwtExpiry(cfg.accessToken)
      : { valid: false, reason: "Unable to verify token" };
    if (!jwtCheck.valid) {
      updateUpstoxBadge(false, `⚠️ ${jwtCheck.reason}`);
    } else if (effectiveUrl) {
      updateUpstoxBadge(false, "Local Token Valid • Click Save & Connect");
    } else {
      updateUpstoxBadge(false, "Configure Cloudflare Worker URL");
    }
  } else {
    updateUpstoxBadge(false, "Configure Upstox Analytics Worker");
  }
}

function updateUpstoxBadge(isConnected, text) {
  const badge = document.getElementById("upstoxConnectionBadge");
  const txt = document.getElementById("upstoxStatusText");
  if (badge && txt) {
    txt.textContent = text;
    if (isConnected) {
      badge.style.background = "#dcfce7";
      badge.style.color = "#166534";
      badge.style.borderColor = "#86efac";
    } else {
      badge.style.background = "#ede9fe";
      badge.style.color = "#5b21b6";
      badge.style.borderColor = "#c4b5fd";
    }
  }
}

async function saveAndTestUpstoxConnection() {
  const workerUrlEl = document.getElementById("upstoxProxyUrlInput");
  const adminKeyEl = document.getElementById("upstoxWorkerAdminKeyInput");
  const accessTokenEl = document.getElementById("upstoxAccessTokenInput");

  const workerUrl = workerUrlEl ? workerUrlEl.value.trim().replace(/\/+$/, "") : "";
  const workerAdminKey = adminKeyEl ? adminKeyEl.value.trim() : "";
  const accessToken = accessTokenEl ? accessTokenEl.value.trim() : "";

  if (!workerUrl) {
    alert("⚠️ કૃપા કરીને પહેલા તમારો Cloudflare Worker URL દાખલ કરો (ઉદા. https://optionselling.mehul26587.workers.dev).");
    return;
  }

  const config = {
    accessToken,
    proxyUrl: workerUrl,
    workerAdminKey,
    updatedAt: new Date().toISOString()
  };

  localStorage.setItem("liveipo_upstox_config", JSON.stringify(config));
  if (workerAdminKey) {
    saveWorkerAdminKeyEverywhere(workerAdminKey);
    updateAdminCloudSyncStatusUi(null);
    forcePullAllAdminCloudData(false);
  }
  localStorage.removeItem("liveipo_dhan_config");
  if (window.OCEngine && typeof window.OCEngine.setWorkerUrl === "function") {
    window.OCEngine.setWorkerUrl(workerUrl);
  }

  updateUpstoxBadge(false, "Connecting Upstox Cloudflare Worker...");

  const workerStatus = (window.OCEngine && typeof window.OCEngine.checkWorkerStatus === "function")
    ? await window.OCEngine.checkWorkerStatus(workerUrl)
    : { ok: false };

  if (workerStatus.ok && workerStatus.broker !== "Upstox") {
    updateUpstoxBadge(false, "⚠️ Deploy New cloudflare-worker.js First");
    alert("⚠️ તમારું Cloudflare Worker હજુ જૂના Dhan વર્ઝન પર છે.\n\nકૃપા કરીને પ્રોજેક્ટની નવી `cloudflare-worker.js` ફાઇલ Cloudflare Dashboard -> Workers માં પેસ્ટ કરીને Deploy કરો, પછી અહીં Connect દબાવો.");
    return;
  }

  if (workerStatus.ok && workerAdminKey && accessToken) {
    try {
      const saveRes = await fetch(`${workerUrl}/live/admin-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": workerAdminKey
        },
        body: JSON.stringify({ accessToken })
      });
      const saveJson = await saveRes.json();
      if (!saveRes.ok) {
        updateUpstoxBadge(false, `⚠️ Worker Auth/KV: ${saveJson.reason || saveRes.status}`);
        alert(`⚠️ Cloudflare Worker માં Upstox ટોકન સેવ ન થયો:\n\n${saveJson.error || JSON.stringify(saveJson)}`);
        return;
      }
    } catch (err) {
      updateUpstoxBadge(false, "⚠️ Worker Save Failed");
      alert(`⚠️ Worker કનેક્શન એરર: ${err.message}`);
      return;
    }
  } else if (workerStatus.ok && !workerStatus.tokenValid && (!accessToken || !workerAdminKey)) {
    updateUpstoxBadge(false, "⚠️ Worker Token Missing / Expired");
    alert("⚠️ Worker માં Upstox Analytics ટોકન સેટ નથી.\n\nકૃપા કરીને Upstox Analytics Token અને Worker Admin Key નાખીને ફરી ક્લિક કરો (અથવા Cloudflare Dashboard -> Variables માં UPSTOX_ACCESS_TOKEN સેટ કરો).");
    return;
  }

  updateUpstoxBadge(false, "Testing Live Upstox Option Chain Feed...");
  const activeSym = window.OCEngine ? window.OCEngine.getActiveSymbol() : "NIFTY";
  const activeExp = window.OCEngine ? window.OCEngine.getActiveExpiry() : "";
  const result = window.OCEngine
    ? await window.OCEngine.fetchUpstoxOptionChainReadOnly(activeSym, activeExp)
    : { ok: false, reason: "ENGINE_MISSING" };

  if (result.ok) {
    updateUpstoxBadge(true, "🟢 Upstox Analytics Worker Live (Read-Only)");
    window.OCEngine.renderAll();
    alert("✓ Cloudflare Worker + Upstox Live Option Chain Connected (Read-Only)!\n\nહવે Admin અને Frontend બંને પર અસલ લાઈવ Upstox માર્કેટ ડેટા ચાલશે.");
  } else if (result.reason === "RATE_LIMIT_COOLDOWN") {
    updateUpstoxBadge(true, "🟡 Worker Saved • Cooldown (10s)");
    alert("✓ તમારો Upstox Token Cloudflare Worker માં સુરક્ષિત રીતે સેવ થઈ ગયો છે!");
  } else if (result.reason === "TOKEN_EXPIRED") {
    updateUpstoxBadge(false, "⚠️ Upstox Token Expired");
    alert("⚠️ તમારો Upstox Analytics Token માન્ય નથી અથવા એક્સપાયર થઈ ગયો છે.");
  } else {
    updateUpstoxBadge(false, `⚠️ Upstox Error: ${result.reason}`);
    alert(`⚠️ Upstox API Error: ${result.detail || result.reason}`);
  }
}

// Call on admin load
if (typeof window !== "undefined") {
  setTimeout(loadUpstoxConfig, 300);
}

// ========================================================
// UNIFIED OPTION CHAIN DELEGATES (POWERED BY option-chain-engine.js)
// ========================================================
function switchPureSensibullExpiry(exp) {
  if (window.OCEngine) window.OCEngine.selectExpiry(exp);
}

function renderAllSensibullChains() {
  if (window.OCEngine) window.OCEngine.renderAll();
}

function renderSensibullTableById() {
  if (window.OCEngine) window.OCEngine.renderAll();
}

// ========================================================
// FULL EDIT TRADE BASKET MODAL (ADMIN ACTION COLUMN)
// ========================================================
function escapeHtmlAttr(val) {
  return String(val === undefined || val === null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderEditLegRowHtml(leg, idx) {
  const actionVal = String(leg.action || "S").toUpperCase().startsWith("B") ? "B" : "S";
  const typeVal = String(leg.type || "PE").toUpperCase() === "CE" ? "CE" : "PE";
  const ltpOrExit = leg.exitPrice !== undefined ? leg.exitPrice : (leg.ltp !== undefined ? leg.ltp : leg.entry);
  return `
    <tr class="edit-leg-row">
      <td><input type="number" class="edit-leg-sr" value="${Number(leg.srNo) || (idx + 1)}" required style="width:48px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px; text-align:center;"></td>
      <td><input type="text" class="edit-leg-strike" value="${escapeHtmlAttr(leg.strike)}" oninput="onEditLegFieldChange(this, 'strike')" required style="width:86px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:600;"></td>
      <td>
        <select class="edit-leg-type" onchange="onEditLegFieldChange(this, 'type')" style="padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px;">
          <option value="PE" ${typeVal === "PE" ? "selected" : ""}>PE</option>
          <option value="CE" ${typeVal === "CE" ? "selected" : ""}>CE</option>
        </select>
      </td>
      <td>
        <select class="edit-leg-action" onchange="onEditLegFieldChange(this, 'action')" style="padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:600;">
          <option value="B" ${actionVal === "B" ? "selected" : ""}>BUY (B)</option>
          <option value="S" ${actionVal === "S" ? "selected" : ""}>SELL (S)</option>
        </select>
      </td>
      <td><input type="number" min="1" class="edit-leg-lots" value="${Number(leg.lots) || 1}" oninput="onEditLegFieldChange(this, 'lots')" required style="width:62px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px;"></td>
      <td><input type="number" step="0.01" class="edit-leg-entry" value="${Number(leg.entry || 0).toFixed(2)}" oninput="onEditLegFieldChange(this, 'entry')" required style="width:92px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px;"></td>
      <td><input type="number" step="0.01" class="edit-leg-ltp" value="${Number(ltpOrExit || 0).toFixed(2)}" oninput="onEditLegFieldChange(this, 'ltp')" required style="width:92px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px;"></td>
      <td><input type="number" step="1" class="edit-leg-pnl" value="${Math.round(Number(leg.netPnl) || 0)}" oninput="onEditLegFieldChange(this, 'netPnl')" required style="width:98px; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700;"></td>
      <td><button type="button" onclick="removeEditableTradeLegRow(this)" title="Remove Leg" style="border:none; background:#fee2e2; color:#dc2626; width:26px; height:26px; border-radius:5px; font-weight:700; cursor:pointer;">✕</button></td>
    </tr>
  `;
}

function openEditBasketTradeModal(tradeIdOrNo) {
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const trade = typeof findMultiStrikeTradeById === "function"
    ? findMultiStrikeTradeById(tradeIdOrNo, trades)
    : trades.find(t => String(t.tradeNo) === String(tradeIdOrNo));
  if (!trade) return;

  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  const titleEl = document.getElementById("editModalTradeNoTitle");
  if (titleEl) titleEl.textContent = `(${commonId})`;

  const origIdEl = document.getElementById("editOriginalTradeId");
  if (origIdEl) origIdEl.value = commonId;
  document.getElementById("editOriginalTradeNo").value = String(trade.tradeNo || "");
  const noEl = document.getElementById("editTradeNo");
  if (noEl) noEl.value = trade.tradeNo || "";
  const cidEl = document.getElementById("editCommonTradeId");
  if (cidEl) cidEl.value = commonId;
  document.getElementById("editTradeDate").value = trade.date || "";
  document.getElementById("editTradeIndex").value = trade.index || "NIFTY";
  document.getElementById("editTradeStrategy").value = trade.strategy || "LiveIPO Pro";
  document.getElementById("editTradeName").value = trade.tradeName || "";
  const formattedExp = typeof formatTradeExpiryDate === "function"
    ? (trade.expiry ? formatTradeExpiryDate(trade.expiry) : "")
    : (trade.expiry || "");
  document.getElementById("editTradeExpiry").value = formattedExp === "--" ? "" : formattedExp;
  document.getElementById("editTradeStatus").value = String(trade.status || "LIVE").toUpperCase() === "CLOSED" ? "CLOSED" : "LIVE";
  document.getElementById("editTradeTotalProfit").value = Math.round(Number(trade.totalProfit) || 0);
  document.getElementById("editEntryDateTime").value = trade.entryDateTime || "";
  document.getElementById("editExitDateTime").value = trade.exitDateTime || "";
  const capEditEl = document.getElementById("editTradeCapitalNeeded");
  if (capEditEl) capEditEl.value = (Number(trade.capitalNeeded) > 0) ? Math.round(Number(trade.capitalNeeded)) : "";

  const orderedLegs = (typeof getOrderedBasketLegs === "function")
    ? getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually))
    : (trade.legs || []);
  const legsTbody = document.getElementById("editTradeLegsContainer");
  if (legsTbody) {
    legsTbody.innerHTML = orderedLegs.map((leg, i) => renderEditLegRowHtml(leg, i)).join("");
  }

  const overlay = document.getElementById("editBasketTradeModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeEditBasketTradeModal() {
  const overlay = document.getElementById("editBasketTradeModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function onEditTradeStatusChange() {
  const statusEl = document.getElementById("editTradeStatus");
  const exitEl = document.getElementById("editExitDateTime");
  if (!statusEl || !exitEl) return;
  if (statusEl.value === "CLOSED") {
    if (!exitEl.value.trim()) {
      const nowIst = typeof getISTNowParts === "function" ? getISTNowParts() : null;
      exitEl.value = nowIst ? nowIst.dateTime : `${document.getElementById("editTradeDate").value || ""} 15:15`.trim();
    }
  } else {
    exitEl.value = "";
  }
}

function calcEditLegPnlValue(indexSym, entryVal, ltpVal, lotsVal, actionVal) {
  if (window.OCEngine && typeof window.OCEngine.calcLegPnl === "function") {
    return window.OCEngine.calcLegPnl(indexSym, entryVal, ltpVal, lotsVal, actionVal);
  }
  const diff = String(actionVal || "S").toUpperCase().startsWith("S") ? (entryVal - ltpVal) : (ltpVal - entryVal);
  return Math.round(diff * (lotsVal || 1) * 65);
}

function syncEditTotalProfitFromLegInputs() {
  const pnlInputs = document.querySelectorAll("#editTradeLegsContainer .edit-leg-pnl");
  let sum = 0;
  pnlInputs.forEach(inp => {
    sum += parseFloat(inp.value) || 0;
  });
  const totalEl = document.getElementById("editTradeTotalProfit");
  if (totalEl) totalEl.value = Math.round(sum);
}

function onEditLegFieldChange(inputEl, sourceField) {
  const row = inputEl ? inputEl.closest("tr.edit-leg-row") : null;
  if (!row) return;
  const autoCalc = document.getElementById("editAutoCalcPnl");
  if (sourceField === "netPnl") {
    syncEditTotalProfitFromLegInputs();
    return;
  }
  if (autoCalc && autoCalc.checked) {
    const idxSym = (document.getElementById("editTradeIndex")?.value || "NIFTY").trim();
    const actionVal = row.querySelector(".edit-leg-action")?.value || "S";
    const lotsVal = parseFloat(row.querySelector(".edit-leg-lots")?.value) || 1;
    const entryVal = parseFloat(row.querySelector(".edit-leg-entry")?.value) || 0;
    const ltpVal = parseFloat(row.querySelector(".edit-leg-ltp")?.value) || 0;
    const pnlInput = row.querySelector(".edit-leg-pnl");
    if (pnlInput) {
      pnlInput.value = calcEditLegPnlValue(idxSym, entryVal, ltpVal, lotsVal, actionVal);
    }
    syncEditTotalProfitFromLegInputs();
  }
}

function recalcAllEditLegsPnl() {
  const idxSym = (document.getElementById("editTradeIndex")?.value || "NIFTY").trim();
  const rows = document.querySelectorAll("#editTradeLegsContainer tr.edit-leg-row");
  rows.forEach(row => {
    const actionVal = row.querySelector(".edit-leg-action")?.value || "S";
    const lotsVal = parseFloat(row.querySelector(".edit-leg-lots")?.value) || 1;
    const entryVal = parseFloat(row.querySelector(".edit-leg-entry")?.value) || 0;
    const ltpVal = parseFloat(row.querySelector(".edit-leg-ltp")?.value) || 0;
    const pnlInput = row.querySelector(".edit-leg-pnl");
    if (pnlInput) {
      pnlInput.value = calcEditLegPnlValue(idxSym, entryVal, ltpVal, lotsVal, actionVal);
    }
  });
  syncEditTotalProfitFromLegInputs();
}

function addEditableTradeLegRow() {
  const legsTbody = document.getElementById("editTradeLegsContainer");
  if (!legsTbody) return;
  const currentRows = legsTbody.querySelectorAll("tr.edit-leg-row").length;
  const newLeg = {
    srNo: currentRows + 1,
    tradeId: `TRD-${101 + currentRows}`,
    strike: "25500",
    type: "PE",
    action: "S",
    lots: 1,
    entry: 100.00,
    ltp: 100.00,
    netPnl: 0
  };
  legsTbody.insertAdjacentHTML("beforeend", renderEditLegRowHtml(newLeg, currentRows));
  syncEditTotalProfitFromLegInputs();
}

function removeEditableTradeLegRow(btn) {
  const legsTbody = document.getElementById("editTradeLegsContainer");
  if (!legsTbody) return;
  const rows = legsTbody.querySelectorAll("tr.edit-leg-row");
  if (rows.length <= 1) {
    alert("⚠️ At least 1 leg is required in a trade.");
    return;
  }
  const row = btn.closest("tr.edit-leg-row");
  if (row) row.remove();
  syncEditTotalProfitFromLegInputs();
}

function handleEditBasketTradeSubmit(e) {
  e.preventDefault();
  const origId = (document.getElementById("editOriginalTradeId")?.value || "").trim();
  const origNo = document.getElementById("editOriginalTradeNo").value;
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const tradeIdx = trades.findIndex(t => {
    if (origId && (typeof getCommonTradeId === "function" ? getCommonTradeId(t) : String(t.tradeId || "")) === origId) return true;
    return origNo !== "" && String(t.tradeNo) === String(origNo);
  });
  if (tradeIdx < 0) return;

  const fallbackId = typeof getCommonTradeId === "function" ? getCommonTradeId(trades[tradeIdx]) : `TRD-${100 + (trades[tradeIdx].tradeNo || 1)}`;
  const nextCommonId = (document.getElementById("editCommonTradeId")?.value || fallbackId).trim().toUpperCase();
  const newTradeNo = (typeof deriveNumericNoFromTradeId === "function")
    ? deriveNumericNoFromTradeId(nextCommonId, trades[tradeIdx].tradeNo)
    : (parseInt(document.getElementById("editTradeNo").value, 10) || trades[tradeIdx].tradeNo || 1);
  const dateVal = document.getElementById("editTradeDate").value.trim() || trades[tradeIdx].date;
  const indexVal = document.getElementById("editTradeIndex").value.trim() || "NIFTY";
  const strategyVal = document.getElementById("editTradeStrategy").value.trim() || "LiveIPO Pro";
  const tradeNameVal = document.getElementById("editTradeName").value.trim();
  const rawExp = document.getElementById("editTradeExpiry").value.trim();
  const expiryVal = rawExp && typeof formatTradeExpiryDate === "function" ? formatTradeExpiryDate(rawExp) : rawExp;
  const statusVal = document.getElementById("editTradeStatus").value === "CLOSED" ? "CLOSED" : "LIVE";
  const totalProfitVal = Math.round(parseFloat(document.getElementById("editTradeTotalProfit").value) || 0);
  const entryDtVal = document.getElementById("editEntryDateTime").value.trim();
  let exitDtVal = document.getElementById("editExitDateTime").value.trim();
  const editCapVal = parseFloat(document.getElementById("editTradeCapitalNeeded")?.value || "0");

  const legRows = Array.from(document.querySelectorAll("#editTradeLegsContainer tr.edit-leg-row"));
  const rawLegs = legRows.map((row, idx) => {
    const ltpVal = parseFloat(row.querySelector(".edit-leg-ltp")?.value) || 0;
    const legObj = {
      srNo: parseInt(row.querySelector(".edit-leg-sr")?.value, 10) || (idx + 1),
      tradeId: nextCommonId,
      strike: (row.querySelector(".edit-leg-strike")?.value || "").trim(),
      type: row.querySelector(".edit-leg-type")?.value === "CE" ? "CE" : "PE",
      action: row.querySelector(".edit-leg-action")?.value === "B" ? "B" : "S",
      entry: parseFloat(row.querySelector(".edit-leg-entry")?.value) || 0,
      ltp: ltpVal,
      lots: parseInt(row.querySelector(".edit-leg-lots")?.value, 10) || 1,
      netPnl: Math.round(parseFloat(row.querySelector(".edit-leg-pnl")?.value) || 0),
      status: statusVal
    };
    if (statusVal === "CLOSED") {
      legObj.exitPrice = ltpVal;
    }
    return legObj;
  });

  const sortedLegs = (typeof sortBasketLegs === "function") ? sortBasketLegs(rawLegs) : rawLegs;

  const updatedTrade = {
    ...trades[tradeIdx],
    tradeId: nextCommonId,
    tradeNo: newTradeNo,
    date: dateVal,
    index: indexVal,
    strategy: strategyVal,
    tradeName: tradeNameVal,
    expiry: expiryVal,
    status: statusVal,
    totalProfit: totalProfitVal,
    entryDateTime: entryDtVal || trades[tradeIdx].entryDateTime || dateVal,
    editedManually: true,
    legs: sortedLegs
  };

  if (Number.isFinite(editCapVal) && editCapVal > 0) {
    updatedTrade.capitalNeeded = Math.round(editCapVal);
  } else {
    delete updatedTrade.capitalNeeded;
  }

  if (statusVal === "CLOSED") {
    const nowParts = typeof getISTNowParts === "function" ? getISTNowParts() : { isoDate: "", dateTime: "" };
    if (!exitDtVal) exitDtVal = trades[tradeIdx].exitDateTime || nowParts.dateTime || dateVal;
    updatedTrade.exitDateTime = exitDtVal;
    const rawDateToken = String(exitDtVal || dateVal).split(" ")[0];
    updatedTrade.exitDateIso = (typeof normalizeTradeIsoDate === "function" ? normalizeTradeIsoDate(rawDateToken) : "") || nowParts.isoDate;
    if (String(trades[tradeIdx].status || "").toUpperCase() === "LIVE" && typeof buildTradeSnapshotRow === "function") {
      if (!Array.isArray(updatedTrade.dayByDayHistory)) updatedTrade.dayByDayHistory = [];
      const prev = updatedTrade.dayByDayHistory.length ? updatedTrade.dayByDayHistory[updatedTrade.dayByDayHistory.length - 1] : null;
      updatedTrade.dayByDayHistory.push(buildTradeSnapshotRow(updatedTrade, "Position Closed (Admin Edit)", "exit", prev ? Number(prev.totalPnl || 0) : 0));
    }
  } else {
    delete updatedTrade.exitDateTime;
    delete updatedTrade.exitDateIso;
  }

  trades[tradeIdx] = updatedTrade;
  if (typeof saveMultiStrikeTrades === "function") {
    saveMultiStrikeTrades(trades);
  } else {
    localStorage.setItem("liveipo_multistrike_trades", JSON.stringify(trades));
  }
  if (typeof syncTradesToCloudWorker === "function") {
    syncTradesToCloudWorker(trades);
  }

  closeEditBasketTradeModal();
  if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
  if (typeof renderFrontendTradeHistoryPage === "function") renderFrontendTradeHistoryPage();
  if (typeof renderPnlAnalysisPage === "function") renderPnlAnalysisPage();
  if (typeof refreshAdminDashboard === "function") refreshAdminDashboard();
  if (typeof notifyTradeToTelegram === "function") {
    const prevSt = String(trades[tradeIdx] && trades[tradeIdx].status || "").toUpperCase();
    const evType = statusVal === "CLOSED" ? "CLOSED" : (prevSt === "CLOSED" ? "REOPENED" : "UPDATED");
    notifyTradeToTelegram(updatedTrade, evType, statusVal === "CLOSED" ? "Trade Exited / Closed by Admin" : "Trade Strikes / Prices Updated");
  }
  if (typeof showToast === "function") {
    showToast(`✓ ${nextCommonId} updated across Admin, Trade History & PNL Analysis!`);
  }
}

if (typeof window !== "undefined") {
  window.openEditBasketTradeModal = openEditBasketTradeModal;
  window.closeEditBasketTradeModal = closeEditBasketTradeModal;
  window.onEditTradeStatusChange = onEditTradeStatusChange;
  window.onEditLegFieldChange = onEditLegFieldChange;
  window.recalcAllEditLegsPnl = recalcAllEditLegsPnl;
  window.addEditableTradeLegRow = addEditableTradeLegRow;
  window.removeEditableTradeLegRow = removeEditableTradeLegRow;
  window.handleEditBasketTradeSubmit = handleEditBasketTradeSubmit;
}

// ========================================================
// FULL EDIT SUBSCRIPTION PLAN MODAL (ADMIN)
// ========================================================
function renderEditPlanFeatureRowHtml(text) {
  return `
    <div class="edit-plan-feature-row" style="display: flex; align-items: center; gap: 8px;">
      <span style="color: #10b981; font-weight: 800; font-size: 15px;">✓</span>
      <input type="text" class="edit-plan-feature-input" value="${escapeHtmlAttr(text || "")}" placeholder="Enter plan feature / content point..." style="flex: 1; padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: #ffffff;" />
      <button type="button" onclick="removeEditPlanFeatureRow(this)" title="Remove line" style="background: #fee2e2; color: #dc2626; border: none; border-radius: 6px; padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer;">✕</button>
    </div>
  `;
}

function addEditPlanFeatureRow(initialText) {
  const listEl = document.getElementById("editPlanFeaturesList");
  if (!listEl) return;
  const wrap = document.createElement("div");
  wrap.innerHTML = renderEditPlanFeatureRowHtml(initialText || "");
  if (wrap.firstElementChild) {
    listEl.appendChild(wrap.firstElementChild);
  }
}

function removeEditPlanFeatureRow(btn) {
  const row = btn && btn.closest ? btn.closest(".edit-plan-feature-row") : null;
  if (row) row.remove();
}

function openEditPlanModal(planKey) {
  const plans = getAdminPlansConfig();
  const basePlan = plans[planKey];
  if (!basePlan) return;

  // Pick up any unsaved inline edits for this row if present
  const inlineName = document.getElementById(`planName_${planKey}`);
  const inlineDesc = document.getElementById(`planDesc_${planKey}`);
  const inlineBadge = document.getElementById(`planBadge_${planKey}`);
  const inlinePrice = document.getElementById(`planPrice_${planKey}`);
  const inlineDays = document.getElementById(`planDays_${planKey}`);
  const inlineFeatures = document.getElementById(`planFeatures_${planKey}`);
  const inlineBtn = document.getElementById(`planBtn_${planKey}`);

  const currentFeatures = inlineFeatures
    ? inlineFeatures.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    : (Array.isArray(basePlan.features) ? basePlan.features : []);

  const badgeTitle = document.getElementById("editPlanModalKeyBadge");
  if (badgeTitle) badgeTitle.textContent = `(${String(planKey).toUpperCase()})`;

  document.getElementById("editPlanKeyInput").value = planKey;
  document.getElementById("editPlanNameInput").value = inlineName ? inlineName.value : basePlan.name;
  document.getElementById("editPlanPriceInput").value = inlinePrice ? Number(inlinePrice.value) || basePlan.price : basePlan.price;
  document.getElementById("editPlanDaysInput").value = inlineDays ? Number(inlineDays.value) || basePlan.durationDays : basePlan.durationDays;
  document.getElementById("editPlanBadgeInput").value = inlineBadge ? inlineBadge.value : (basePlan.badge || "");
  document.getElementById("editPlanButtonInput").value = inlineBtn ? inlineBtn.value : (basePlan.buttonText || `Choose ${basePlan.name}`);
  document.getElementById("editPlanDescInput").value = inlineDesc ? inlineDesc.value : (basePlan.description || "");

  const listEl = document.getElementById("editPlanFeaturesList");
  if (listEl) {
    listEl.innerHTML = currentFeatures.length > 0
      ? currentFeatures.map(f => renderEditPlanFeatureRowHtml(f)).join("")
      : renderEditPlanFeatureRowHtml("");
  }

  const overlay = document.getElementById("editPlanModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeEditPlanModal() {
  const overlay = document.getElementById("editPlanModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function handleEditPlanSubmit(event) {
  if (event) event.preventDefault();
  const planKey = document.getElementById("editPlanKeyInput").value;
  const plans = getAdminPlansConfig();
  if (!planKey || !plans[planKey]) return;

  const cleanName = (document.getElementById("editPlanNameInput").value || "").trim() || plans[planKey].name;
  const rawPrice = Number(document.getElementById("editPlanPriceInput").value);
  const rawDays = Number(document.getElementById("editPlanDaysInput").value);
  const cleanDesc = (document.getElementById("editPlanDescInput").value || "").trim();
  const cleanBadge = (document.getElementById("editPlanBadgeInput").value || "").trim();
  const cleanBtn = (document.getElementById("editPlanButtonInput").value || "").trim() || `Choose ${cleanName}`;

  const featureInputs = Array.from(document.querySelectorAll("#editPlanFeaturesList .edit-plan-feature-input"));
  const features = featureInputs.map(inp => String(inp.value || "").trim()).filter(Boolean);

  plans[planKey] = {
    id: planKey,
    name: cleanName,
    description: cleanDesc,
    price: rawPrice > 0 ? rawPrice : plans[planKey].price,
    durationDays: rawDays > 0 ? Math.round(rawDays) : plans[planKey].durationDays,
    features,
    badge: cleanBadge,
    buttonText: cleanBtn
  };

  persistAdminPlansConfig(plans);
  closeEditPlanModal();
  if (typeof showToast === "function") {
    showToast(`✓ ${cleanName} (${planKey.toUpperCase()}) plan & content updated!`);
  } else {
    alert(`✓ ${cleanName} plan સફળતાપૂર્વક અપડેટ થઈ ગયો છે!`);
  }
}

if (typeof window !== "undefined") {
  window.openEditPlanModal = openEditPlanModal;
  window.closeEditPlanModal = closeEditPlanModal;
  window.addEditPlanFeatureRow = addEditPlanFeatureRow;
  window.removeEditPlanFeatureRow = removeEditPlanFeatureRow;
  window.handleEditPlanSubmit = handleEditPlanSubmit;
  window.getAdminPlansConfig = getAdminPlansConfig;
  window.calculateAdminPlanDiscountVsBasic = calculateAdminPlanDiscountVsBasic;
  window.refreshAdminPlanDiscountPreviews = refreshAdminPlanDiscountPreviews;
  window.loadAdminUpiAndPlans = loadAdminUpiAndPlans;
  window.saveAdminUpiAndPlans = saveAdminUpiAndPlans;
}

// ========================================================
// PER-USER TRADE PARTICIPATION MANAGER (ADMIN CONTROL)
// ========================================================
function getAdminUserExecutedTrades(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) return {};
  try {
    const raw = localStorage.getItem(`liveipo_user_${cleanEmail}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.executedTrades && typeof parsed.executedTrades === "object" && !Array.isArray(parsed.executedTrades)) {
        return parsed.executedTrades;
      }
    }
  } catch (e) {}
  return {};
}

let _lastAdminCloudUsersSyncMs = 0;
let _activeAdminTradeExecModalNo = null;

async function pullCloudUsersAndTradesIntoAdmin(forceRefresh) {
  const nowMs = Date.now();
  if (!forceRefresh && nowMs - _lastAdminCloudUsersSyncMs < 5000) return;
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl) return;
  _lastAdminCloudUsersSyncMs = nowMs;
  try {
    const localUsers = getAdminUsers();
    let cloudUsersPayload = [];
    let hasAuthoritativeCloudUsers = false;
    if (workerAdminKey) {
      try {
        const res = await fetch(`${workerUrl}/user/trades/all?_t=${Date.now()}`, {
          headers: { "x-admin-key": workerAdminKey },
          cache: "no-store"
        });
        if (res.ok) {
          const json = await res.json();
          if (json && json.status === "ok" && Array.isArray(json.users)) {
            cloudUsersPayload = json.users;
            hasAuthoritativeCloudUsers = true;
          }
        }
      } catch (e) {}
    }

    if (!hasAuthoritativeCloudUsers && cloudUsersPayload.length === 0) {
      const uniqueEmails = Array.from(new Set(localUsers.map(u => String((u && u.email) || "").trim().toLowerCase()).filter(e => e.includes("@")))).slice(0, 24);
      const fetched = [];
      for (let i = 0; i < uniqueEmails.length; i += 3) {
        const chunk = uniqueEmails.slice(i, i + 3);
        const batchOut = await Promise.all(chunk.map(async email => {
          try {
            const r = await fetch(`${workerUrl}/user/trades?email=${encodeURIComponent(email)}&_t=${Date.now()}`, { cache: "no-store" });
            if (!r.ok) return null;
            const j = await r.json();
            if (j && j.status === "ok" && j.executedTrades) {
              return { email, executedTrades: j.executedTrades, tradesUpdatedAt: Number(j.updatedAt || 0) };
            }
          } catch (e) {}
          return null;
        }));
        batchOut.forEach(item => { if (item) fetched.push(item); });
      }
      cloudUsersPayload = fetched;
    }

    if (cloudUsersPayload.length === 0) return;

    const mergedUsers = [...localUsers];
    let usersChanged = false;
    let tradesChanged = false;

    cloudUsersPayload.forEach(cu => {
      if (!cu || !cu.email) return;
      const cleanEmail = String(cu.email).trim().toLowerCase();
      const idx = mergedUsers.findIndex(lu => lu && String(lu.email || "").trim().toLowerCase() === cleanEmail);
      const isLifetime = isAdminLifetimeOwner(cleanEmail) || cu.planId === "lifetime" || String(cu.expiryDate || "").toLowerCase() === "lifetime";
      const profileUpdate = {
        email: cleanEmail,
        name: cu.name || (idx >= 0 ? mergedUsers[idx].name : cleanEmail.split("@")[0]),
        provider: cu.provider || (idx >= 0 ? mergedUsers[idx].provider : "Email"),
        plan: isLifetime ? "Lifetime Owner Access" : (cu.plan || (idx >= 0 ? mergedUsers[idx].plan : "Free Plan")),
        planId: isLifetime ? "lifetime" : (cu.planId || (idx >= 0 ? mergedUsers[idx].planId : "free")),
        startDate: cu.startDate || (idx >= 0 ? mergedUsers[idx].startDate : ""),
        expiryDate: isLifetime ? "Lifetime" : (cu.expiryDate || (idx >= 0 ? mergedUsers[idx].expiryDate : "")),
        subscriptionVerified: isLifetime || Boolean(cu.subscriptionVerified || (idx >= 0 && mergedUsers[idx].subscriptionVerified)),
        status: isLifetime ? "LIFETIME" : (cu.status || (idx >= 0 ? mergedUsers[idx].status : "FREE")),
        telegramInviteLink: cu.telegramInviteLink !== undefined ? cu.telegramInviteLink : (idx >= 0 ? mergedUsers[idx].telegramInviteLink : ""),
        telegramInviteStatus: cu.telegramInviteStatus !== undefined ? cu.telegramInviteStatus : (idx >= 0 ? mergedUsers[idx].telegramInviteStatus : ""),
        telegramUserId: cu.telegramUserId !== undefined ? cu.telegramUserId : (idx >= 0 ? mergedUsers[idx].telegramUserId : ""),
        telegramUsername: cu.telegramUsername !== undefined ? cu.telegramUsername : (idx >= 0 ? mergedUsers[idx].telegramUsername : ""),
        telegramJoinedAt: cu.telegramJoinedAt !== undefined ? cu.telegramJoinedAt : (idx >= 0 ? mergedUsers[idx].telegramJoinedAt : ""),
        lastActive: cu.updatedAt || new Date().toISOString()
      };
      if (idx >= 0) {
        if (JSON.stringify(mergedUsers[idx].expiryDate || "") !== JSON.stringify(profileUpdate.expiryDate || "") ||
            JSON.stringify(mergedUsers[idx].status || "") !== JSON.stringify(profileUpdate.status || "") ||
            JSON.stringify(mergedUsers[idx].telegramInviteStatus || "") !== JSON.stringify(profileUpdate.telegramInviteStatus || "") ||
            JSON.stringify(mergedUsers[idx].telegramInviteLink || "") !== JSON.stringify(profileUpdate.telegramInviteLink || "") ||
            (mergedUsers[idx].name || "") !== (profileUpdate.name || "") ||
            (mergedUsers[idx].provider || "") !== (profileUpdate.provider || "")) {
          mergedUsers[idx] = { ...mergedUsers[idx], ...profileUpdate };
          usersChanged = true;
        }
      } else {
        mergedUsers.push(profileUpdate);
        usersChanged = true;
      }

      if (cu.executedTrades && typeof cu.executedTrades === "object") {
        const userKey = `liveipo_user_${cleanEmail}`;
        const localTs = Number(localStorage.getItem(`${userKey}_trades_updated_at`) || 0);
        const cloudTs = Number(cu.tradesUpdatedAt || 0);
        const cloudHasKeys = Object.keys(cu.executedTrades).length > 0;
        if (cloudTs > 0 || cloudHasKeys) {
          let isoData = { email: cleanEmail, payments: [], customNotes: [], executedTrades: {} };
          try {
            const raw = localStorage.getItem(userKey);
            if (raw) isoData = JSON.parse(raw) || isoData;
          } catch (e) {}
          if (JSON.stringify(isoData.executedTrades || {}) !== JSON.stringify(cu.executedTrades)) {
            isoData.email = cleanEmail;
            isoData.executedTrades = cu.executedTrades;
            localStorage.setItem(userKey, JSON.stringify(isoData));
            if (cloudTs > 0) localStorage.setItem(`${userKey}_trades_updated_at`, String(cloudTs));
            tradesChanged = true;
          } else if (cloudTs > 0 && cloudTs !== localTs) {
            localStorage.setItem(`${userKey}_trades_updated_at`, String(cloudTs));
          }
        }
      }
    });

    let finalUsers = mergedUsers;
    if (hasAuthoritativeCloudUsers) {
      const cloudEmailSet = new Set(cloudUsersPayload.map(cu => String((cu && cu.email) || "").trim().toLowerCase()).filter(Boolean));
      const removedEmails = [];
      const pruned = mergedUsers.filter(u => {
        const em = String((u && u.email) || "").trim().toLowerCase();
        const keep = em && (cloudEmailSet.has(em) || isAdminLifetimeOwner(em));
        if (!keep && em) removedEmails.push(em);
        return keep;
      });
      if (pruned.length !== mergedUsers.length) {
        finalUsers = pruned;
        usersChanged = true;
        let currentPortalEmail = "";
        try {
          const cu = JSON.parse(localStorage.getItem("live_ipo_current_user") || "null");
          currentPortalEmail = cu && cu.email ? String(cu.email).trim().toLowerCase() : "";
        } catch (_) {}
        removedEmails.forEach(rem => {
          if (rem !== currentPortalEmail) {
            try {
              localStorage.removeItem(`liveipo_user_${rem}`);
              localStorage.removeItem(`liveipo_user_${rem}_trades_updated_at`);
            } catch (_) {}
          }
        });
      }
    }

    if (usersChanged) {
      localStorage.setItem("liveipo_users_db", JSON.stringify(finalUsers));
    }
    if (usersChanged || tradesChanged || forceRefresh) {
      refreshAdminDashboard();
      if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
      if (_activeAdminTradeExecModalNo !== null && document.getElementById("adminTradeExecModalOverlay")?.classList.contains("active")) {
        openAdminTradeExecutionBreakdownModal(_activeAdminTradeExecModalNo);
      }
      if (forceRefresh && typeof showToast === "function") {
        showToast("✓ Cloud Trader Execution & Users list refreshed!");
      }
    }
  } catch (e) {}
}

function resolveAdminTradeIdentity(tradeKeyOrNo) {
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const matched = typeof findMultiStrikeTradeById === "function"
    ? findMultiStrikeTradeById(tradeKeyOrNo, trades)
    : trades.find(t => String(t.tradeId || t.tradeNo) === String(tradeKeyOrNo));
  const commonId = matched
    ? (typeof getCommonTradeId === "function" ? getCommonTradeId(matched) : String(matched.tradeId || matched.tradeNo))
    : String(tradeKeyOrNo || "").trim().toUpperCase();
  const legacyNo = matched && matched.tradeNo !== undefined && matched.tradeNo !== null ? String(matched.tradeNo) : "";
  return { matched, commonId, legacyNo };
}

function getAdminTradeExecutionStats(tradeKeyOrNo) {
  const users = getAdminUsers();
  const { matched, commonId, legacyNo } = resolveAdminTradeIdentity(tradeKeyOrNo);
  const rawKey = String(tradeKeyOrNo || "").trim();
  const executedUsers = [];
  const notExecutedUsers = [];
  users.forEach(u => {
    if (!u || !u.email) return;
    const map = getAdminUserExecutedTrades(u.email);
    const isTaken = typeof isTradeExecutedInMap === "function"
      ? (matched ? isTradeExecutedInMap(map, matched) : isTradeExecutedInMap(map, rawKey))
      : Boolean((commonId && map[commonId] === true) || (legacyNo && map[legacyNo] === true) || (rawKey && map[rawKey] === true));
    if (isTaken) executedUsers.push(u);
    else notExecutedUsers.push(u);
  });
  return {
    commonId,
    executedUsers,
    notExecutedUsers,
    executedCount: executedUsers.length,
    notExecutedCount: notExecutedUsers.length
  };
}

function getAdminTradeExecutionCellHtml(tradeKeyOrNo) {
  const stats = getAdminTradeExecutionStats(tradeKeyOrNo);
  const cid = stats.commonId || String(tradeKeyOrNo || "");
  return `
    <div style="display:flex; flex-direction:column; gap:4px; align-items:center;">
      <div style="display:flex; gap:4px; flex-wrap:wrap; justify-content:center; font-size:10.5px; font-weight:700;">
        <span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:1px 6px;" title="Users who Executed this trade">✅ ${stats.executedCount}</span>
        <span style="background:#fef2f2; color:#dc2626; border:1px solid #fecaca; border-radius:999px; padding:1px 6px;" title="Users who did NOT execute this trade">❌ ${stats.notExecutedCount}</span>
      </div>
      <button type="button" class="oc-act-btn" style="background:#f8fafc; color:#0f172a; border:1px solid #cbd5e1; font-size:10.5px; padding:3px 7px; border-radius:6px; font-weight:600; cursor:pointer;" onclick="openAdminTradeExecutionBreakdownModal('${escapeHtmlAttr(cid)}')">👥 Executed vs Not</button>
    </div>
  `;
}

function renderAdminTradeExecUserRows(usersList, tradeKey, isExecutedGroup) {
  if (!Array.isArray(usersList) || usersList.length === 0) {
    return `<tr><td colspan="5" style="text-align:center; padding:16px; color:#64748b; font-size:12.5px;">${isExecutedGroup ? "હજુ સુધી કોઈ ટ્રેડરે આ ટ્રેડ Executed તરીકે માર્ક કર્યો નથી." : "બધા જ રજિસ્ટર્ડ ટ્રેડર્સે આ ટ્રેડ Executed કરી દીધો છે."}</td></tr>`;
  }
  return usersList.map(u => {
    const cleanEmail = String(u.email || "").trim().toLowerCase();
    const isLifetime = isAdminLifetimeOwner(cleanEmail) || u.planId === "lifetime" || String(u.expiryDate || "").toLowerCase() === "lifetime";
    const planBadge = isLifetime ? "👑 Lifetime Owner" : `${escapeHtmlAttr(u.plan || "Free Plan")} (${escapeHtmlAttr(u.expiryDate ? formatAdminExpiryDmy(u.expiryDate) : "Free")})`;
    const statusBadge = isExecutedGroup
      ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">✅ Executed</span>`
      : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">❌ Not Executed</span>`;
    const btnHtml = isExecutedGroup
      ? `<button type="button" class="btn-export" style="padding:4px 9px; font-size:11px; color:#dc2626; border-color:#fecaca;" onclick="toggleTradeExecutionForSpecificUserFromAdmin('${escapeHtmlAttr(tradeKey)}', '${escapeHtmlAttr(cleanEmail)}', false)">Mark Not Executed</button>`
      : `<button type="button" class="admin-btn-primary" style="padding:4px 9px; font-size:11px;" onclick="toggleTradeExecutionForSpecificUserFromAdmin('${escapeHtmlAttr(tradeKey)}', '${escapeHtmlAttr(cleanEmail)}', true)">✓ Mark Executed</button>`;
    return `
      <tr>
        <td><strong>${escapeHtmlAttr(u.name || "Trader")}</strong></td>
        <td style="font-size:12.5px; color:#334155;">${escapeHtmlAttr(cleanEmail)}</td>
        <td style="font-size:12px;">${planBadge}</td>
        <td>${statusBadge}</td>
        <td>${btnHtml}</td>
      </tr>
    `;
  }).join("");
}

function openAdminTradeExecutionBreakdownModal(tradeKeyOrNo) {
  const { matched: trade, commonId } = resolveAdminTradeIdentity(tradeKeyOrNo);
  _activeAdminTradeExecModalNo = commonId;
  const stats = getAdminTradeExecutionStats(commonId);

  const badgeEl = document.getElementById("adminTradeExecTitleBadge");
  if (badgeEl) badgeEl.textContent = `(${commonId})`;
  const subEl = document.getElementById("adminTradeExecSubtitle");
  if (subEl) {
    subEl.textContent = trade
      ? `${trade.status || "CLOSED"} • ${trade.date || "--"} • ${trade.index || "NIFTY"} ${trade.strategy || ""}`
      : `${commonId} execution bifurcation`;
  }
  const pillsEl = document.getElementById("adminTradeExecSummaryPills");
  if (pillsEl) {
    pillsEl.innerHTML = `
      <span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:4px 12px; font-size:12px; font-weight:700;">✅ Executed: ${stats.executedCount}</span>
      <span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:4px 12px; font-size:12px; font-weight:700;">❌ Not Executed: ${stats.notExecutedCount}</span>
    `;
  }
  const takenBody = document.getElementById("adminTradeExecTakenBody");
  const missedBody = document.getElementById("adminTradeExecMissedBody");
  if (takenBody) takenBody.innerHTML = renderAdminTradeExecUserRows(stats.executedUsers, commonId, true);
  if (missedBody) missedBody.innerHTML = renderAdminTradeExecUserRows(stats.notExecutedUsers, commonId, false);

  const overlay = document.getElementById("adminTradeExecModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeAdminTradeExecutionBreakdownModal() {
  _activeAdminTradeExecModalNo = null;
  const overlay = document.getElementById("adminTradeExecModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function saveAdminUserExecutedTradesLocal(cleanEmail, nextMap) {
  const userKey = `liveipo_user_${cleanEmail}`;
  let isoData = { email: cleanEmail, payments: [], customNotes: [], executedTrades: {} };
  try {
    const raw = localStorage.getItem(userKey);
    if (raw) isoData = JSON.parse(raw) || isoData;
  } catch (e) {}
  isoData.email = cleanEmail;
  isoData.executedTrades = nextMap;
  localStorage.setItem(userKey, JSON.stringify(isoData));

  const usersList = getAdminUsers();
  if (!usersList.some(u => u && String(u.email || "").trim().toLowerCase() === cleanEmail)) {
    usersList.push({
      email: cleanEmail,
      name: cleanEmail.split("@")[0],
      provider: "Email",
      plan: "Free Plan",
      planId: "free",
      status: "FREE",
      lastActive: new Date().toISOString()
    });
    localStorage.setItem("liveipo_users_db", JSON.stringify(usersList));
  }
  return isoData;
}

async function syncAdminUserTradesToCloudWorker(cleanEmail, payload) {
  const { workerUrl } = getWorkerCredsForPayments();
  if (!workerUrl) return;
  try {
    const stRes = await fetch(`${workerUrl}/live/status`, { cache: "no-store" });
    const stJson = await stRes.json();
    if (stJson && stJson.userTradesSyncEnabled === true) {
      const upRes = await fetch(`${workerUrl}/user/trades/update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, ...payload })
      });
      if (upRes.ok) {
        const upJson = await upRes.json();
        if (upJson && typeof upJson.updatedAt === "number") {
          localStorage.setItem(`liveipo_user_${cleanEmail}_trades_updated_at`, String(upJson.updatedAt));
        }
      }
    }
  } catch (e) {}
}

async function toggleTradeExecutionForSpecificUserFromAdmin(tradeKeyOrNo, email, nextTaken) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const { commonId, legacyNo } = resolveAdminTradeIdentity(tradeKeyOrNo);
  if (!cleanEmail || !commonId) return;

  const nextMap = { ...getAdminUserExecutedTrades(cleanEmail) };
  if (nextTaken) {
    nextMap[commonId] = true;
  } else {
    delete nextMap[commonId];
    if (legacyNo) delete nextMap[legacyNo];
  }
  saveAdminUserExecutedTradesLocal(cleanEmail, nextMap);
  await syncAdminUserTradesToCloudWorker(cleanEmail, {
    tradeId: commonId,
    tradeNo: legacyNo || commonId,
    aliasKey: legacyNo,
    taken: Boolean(nextTaken),
    executedTrades: nextMap
  });

  refreshAdminDashboard();
  if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
  openAdminTradeExecutionBreakdownModal(commonId);
}

function updateAdminUserTradesSelectionSummary() {
  const label = document.getElementById("adminUserTradesSummaryLabel");
  if (!label) return;
  const boxes = Array.from(document.querySelectorAll(".admin-user-trade-chk"));
  const checked = boxes.filter(b => b.checked).length;
  const unchecked = Math.max(0, boxes.length - checked);
  label.textContent = `✅ ${checked} Executed (In My P&L) • ❌ ${unchecked} Not Executed (Overall Only)`;
  boxes.forEach(box => {
    const row = box.closest ? box.closest("tr") : null;
    const badgeCell = row ? row.querySelector(".admin-user-trade-exec-badge") : null;
    if (badgeCell) {
      badgeCell.innerHTML = box.checked
        ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">✅ Executed</span>`
        : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">❌ Not Executed</span>`;
    }
  });
}

async function openAdminUserTradesModal(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) return;

  const titleSpan = document.getElementById("adminUserTradesEmailTitle");
  if (titleSpan) titleSpan.textContent = `(${cleanEmail})`;
  const emailInput = document.getElementById("adminUserTradesTargetEmail");
  if (emailInput) emailInput.value = cleanEmail;

  let execMap = getAdminUserExecutedTrades(cleanEmail);
  const { workerUrl } = getWorkerCredsForPayments();
  if (workerUrl) {
    try {
      const stRes = await fetch(`${workerUrl}/live/status`, { cache: "no-store" });
      const stJson = await stRes.json();
      if (stJson && stJson.userTradesSyncEnabled === true) {
        const res = await fetch(`${workerUrl}/user/trades?email=${encodeURIComponent(cleanEmail)}`, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          const localTs = Number(localStorage.getItem(`liveipo_user_${cleanEmail}_trades_updated_at`) || 0);
          if (json && json.status === "ok" && json.executedTrades && Number(json.updatedAt || 0) > localTs) {
            execMap = json.executedTrades;
          }
        }
      }
    } catch (e) {}
  }

  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const tbody = document.getElementById("adminUserTradesListBody");
  if (tbody) {
    if (trades.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px; color:#64748b;">No basket trades found yet.</td></tr>`;
    } else {
      tbody.innerHTML = trades.map(t => {
        const cid = typeof getCommonTradeId === "function" ? getCommonTradeId(t) : `TRD-${100 + (t.tradeNo || 1)}`;
        const tNo = t.tradeNo !== undefined && t.tradeNo !== null ? String(t.tradeNo) : "";
        const isTaken = typeof isTradeExecutedInMap === "function"
          ? isTradeExecutedInMap(execMap, t)
          : Boolean(execMap[cid] === true || (tNo && execMap[tNo] === true));
        const pnl = Math.round(t.totalProfit || 0);
        const pnlStr = `${pnl >= 0 ? "+" : "-"}₹${Math.abs(pnl).toLocaleString("en-IN")}`;
        const statusStr = String(t.status || "CLOSED").toUpperCase();
        const execBadge = isTaken
          ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">✅ Executed</span>`
          : `<span style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:2px 8px; font-size:11px; font-weight:700;">❌ Not Executed</span>`;
        return `
          <tr>
            <td style="text-align: center;">
              <input type="checkbox" class="admin-user-trade-chk" data-trade-id="${escapeHtmlAttr(cid)}" data-trade-no="${escapeHtmlAttr(tNo || cid)}" ${isTaken ? "checked" : ""} onchange="updateAdminUserTradesSelectionSummary()" style="width: 17px; height: 17px; cursor: pointer;">
            </td>
            <td><button type="button" class="trade-id-chip" onclick="if(typeof openTradeDetailByIdModal==='function') openTradeDetailByIdModal('${escapeHtmlAttr(cid)}')">${escapeHtmlAttr(cid)}</button></td>
            <td style="white-space: nowrap;">${escapeHtmlAttr(t.date || "--")}</td>
            <td><strong>${escapeHtmlAttr(t.index || "NIFTY")}</strong> &bull; <span style="font-size: 12px; color: #475569;">${escapeHtmlAttr(t.strategy || "LiveIPO Pro")}</span></td>
            <td><span style="padding: 2px 7px; border-radius: 5px; font-size: 11px; font-weight: 700; background: ${statusStr === "LIVE" ? "#dcfce7" : "#f1f5f9"}; color: ${statusStr === "LIVE" ? "#15803d" : "#475569"};">${statusStr}</span></td>
            <td class="admin-user-trade-exec-badge">${execBadge}</td>
            <td style="font-weight: 700; color: ${pnl >= 0 ? "#059669" : "#dc2626"};">${pnlStr}</td>
          </tr>
        `;
      }).join("");
    }
  }

  updateAdminUserTradesSelectionSummary();
  const overlay = document.getElementById("adminUserTradesModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeAdminUserTradesModal() {
  const overlay = document.getElementById("adminUserTradesModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

function setAllAdminUserTradesCheckboxes(checked) {
  document.querySelectorAll(".admin-user-trade-chk").forEach(chk => {
    chk.checked = Boolean(checked);
  });
  updateAdminUserTradesSelectionSummary();
}

async function handleAdminUserTradesSubmit(event) {
  if (event) event.preventDefault();
  const cleanEmail = String(document.getElementById("adminUserTradesTargetEmail").value || "").trim().toLowerCase();
  if (!cleanEmail) return;

  const nextMap = {};
  document.querySelectorAll(".admin-user-trade-chk").forEach(chk => {
    if (chk.checked) {
      const idAttr = chk.getAttribute("data-trade-id");
      const noAttr = chk.getAttribute("data-trade-no");
      const resolved = resolveAdminTradeIdentity(idAttr || noAttr);
      const canonical = resolved.commonId || String(idAttr || noAttr || "").trim();
      if (canonical) nextMap[canonical] = true;
    }
  });

  saveAdminUserExecutedTradesLocal(cleanEmail, nextMap);
  await syncAdminUserTradesToCloudWorker(cleanEmail, { executedTrades: nextMap });

  closeAdminUserTradesModal();
  refreshAdminDashboard();
  if (typeof renderMultiStrikeTradeHistoryTable === "function") renderMultiStrikeTradeHistoryTable();
  const count = Object.keys(nextMap).length;
  if (typeof showToast === "function") {
    showToast(`✓ Updated ${cleanEmail}: ${count} trade(s) marked as Executed in My P&L`);
  } else {
    alert(`✓ ${cleanEmail} માટે ${count} ટ્રેડ Executed સેવ થઈ ગયા છે!`);
  }
}

if (typeof window !== "undefined") {
  window.pullCloudUsersAndTradesIntoAdmin = pullCloudUsersAndTradesIntoAdmin;
  window.populatePublishTradeIdControls = populatePublishTradeIdControls;
  window.loadBasketTemplateFromTradeId = loadBasketTemplateFromTradeId;
  window.buildNewTradeFromTradeId = buildNewTradeFromTradeId;
  window.getAdminTradeExecutionStats = getAdminTradeExecutionStats;
  window.getAdminTradeExecutionCellHtml = getAdminTradeExecutionCellHtml;
  window.openAdminTradeExecutionBreakdownModal = openAdminTradeExecutionBreakdownModal;
  window.closeAdminTradeExecutionBreakdownModal = closeAdminTradeExecutionBreakdownModal;
  window.toggleTradeExecutionForSpecificUserFromAdmin = toggleTradeExecutionForSpecificUserFromAdmin;
  window.getAdminUserExecutedTrades = getAdminUserExecutedTrades;
  window.updateAdminUserTradesSelectionSummary = updateAdminUserTradesSelectionSummary;
  window.openAdminUserTradesModal = openAdminUserTradesModal;
  window.closeAdminUserTradesModal = closeAdminUserTradesModal;
  window.setAllAdminUserTradesCheckboxes = setAllAdminUserTradesCheckboxes;
  window.handleAdminUserTradesSubmit = handleAdminUserTradesSubmit;
}

// ==========================================
// 11. TRADE SCREENSHOT GENERATOR & SOCIAL SHARE
// ==========================================
let _activeShareTradeId = "";
let _activeShareCardMode = "full"; // "full" | "compact"
let _activeShareImageBlob = null;
let _activeShareImageDataUrl = "";
let _activeShareFileName = "LiveIPO-Trade.png";

function drawCanvasRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r || 0, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function fitCanvasText(ctx, text, maxWidth) {
  const str = String(text === undefined || text === null ? "" : text);
  if (ctx.measureText(str).width <= maxWidth) return str;
  let out = str;
  while (out.length > 1 && ctx.measureText(out + "...").width > maxWidth) {
    out = out.slice(0, -1);
  }
  return out + "...";
}

function buildTradeShareCaption(trade, opts) {
  const maskStrikes = Boolean(opts && opts.maskStrikes);
  const showPnl = opts && opts.showPnl !== undefined ? Boolean(opts.showPnl) : true;
  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  const isLive = String(trade.status || "").toUpperCase() === "LIVE";
  const orderedLegs = typeof getOrderedBasketLegs === "function"
    ? getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually))
    : (trade.legs || []);
  const expText = typeof formatTradeExpiryDate === "function" ? formatTradeExpiryDate(trade.expiry) : (trade.expiry || "--");
  const totalProfit = Math.round(
    typeof trade.totalProfit === "number"
      ? trade.totalProfit
      : orderedLegs.reduce((s, l) => s + (Number(l.netPnl) || 0), 0)
  );
  const pnlText = `${totalProfit >= 0 ? "+" : "-"}₹${Math.abs(totalProfit).toLocaleString("en-IN")}`;

  const lines = [
    `${isLive ? "🟢 ACTIVE DRAFT POSITION" : "✅ CLOSED DRAFT POSITION"} | ${commonId}`,
    `📊 ${trade.index || "NIFTY"} — ${trade.strategy || "LiveIPO Pro"}${trade.tradeName ? ` (${trade.tradeName})` : ""}`,
    `📅 Date: ${trade.date || "--"} | Expiry: ${expText}`
  ];

  if (maskStrikes) {
    const buyLegs = orderedLegs.filter(l => String(l.action || "S").toUpperCase() === "B").reduce((s, l) => s + (Number(l.lots) || 1), 0);
    const sellLegs = orderedLegs.filter(l => String(l.action || "S").toUpperCase() !== "B").reduce((s, l) => s + (Number(l.lots) || 1), 0);
    lines.push(`🎯 Multi-Strike Basket: ${orderedLegs.length} Legs (${buyLegs}L Buy Hedge + ${sellLegs}L Sell) [Strikes: Subscribers Only 🔒]`);
  } else {
    orderedLegs.forEach((leg, i) => {
      const act = String(leg.action || "S").toUpperCase() === "B" ? "BUY" : "SELL";
      const lots = Number(leg.lots) || 1;
      const entry = (Number(leg.entry) || 0).toFixed(2);
      const curr = (Number((!isLive && leg.exitPrice !== undefined) ? leg.exitPrice : leg.ltp) || Number(leg.entry) || 0).toFixed(2);
      lines.push(`• Leg ${i + 1}: ${act} ${lots}L ${leg.strike} ${leg.type || "PE"} @ ₹${entry} → ₹${curr}`);
    });
  }

  if (showPnl) {
    lines.push(`💰 ${isLive ? "Live Basket P&L" : "Net Realized P&L"}: ${pnlText}`);
  }
  if (window.OCEngine && typeof window.OCEngine.analyzeBasket === "function") {
    const a = window.OCEngine.analyzeBasket(trade);
    const maxPStr = a.maxProfitUnlimited ? "Unlimited" : `${a.maxProfit >= 0 ? "+" : "-"}₹${Math.abs(a.maxProfit).toLocaleString("en-IN")}${a.maxProfitPct !== null ? ` (+${a.maxProfitPct}%)` : ""}`;
    const capStr = a.capitalNeeded > 0 ? `₹${window.OCEngine.formatCompactInrVal(a.capitalNeeded)}` : "--";
    const beStr = (!maskStrikes && a.breakevens.length) ? a.breakevens.map(b => b.toLocaleString("en-IN")).join(" / ") : "Protected";
    lines.push(`📐 Max Profit: ${showPnl ? maxPStr : "🔒"} | POP: ${a.popPct}% | Margin: ${capStr}${!maskStrikes ? ` | BE: ${beStr}` : ""}`);
  }
  lines.push(`🌐 LiveIPO Options Desk: https://mehul26587.github.io/option-selling/`);
  return lines.join("\n");
}

function renderTradeScreenshotPng(trade, opts) {
  const maskStrikes = Boolean(opts && opts.maskStrikes);
  const showPnl = opts && opts.showPnl !== undefined ? Boolean(opts.showPnl) : true;
  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  const isLive = String(trade.status || "").toUpperCase() === "LIVE";
  const orderedLegs = typeof getOrderedBasketLegs === "function"
    ? getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually))
    : (trade.legs || []);
  const expText = typeof formatTradeExpiryDate === "function" ? formatTradeExpiryDate(trade.expiry) : (trade.expiry || "--");
  const totalProfit = Math.round(
    typeof trade.totalProfit === "number"
      ? trade.totalProfit
      : orderedLegs.reduce((s, l) => s + (Number(l.netPnl) || 0), 0)
  );
  const totalPnlStr = `${totalProfit >= 0 ? "+" : "-"}₹${Math.abs(totalProfit).toLocaleString("en-IN")}`;

  const W = 1200;
  const rowH = 66;
  const legCount = Math.max(1, orderedLegs.length);
  const tableHeight = 52 + legCount * rowH;
  const H = 376 + tableHeight + 84;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const fontStack = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";

  // Canvas outer backdrop
  ctx.fillStyle = "#eef2f7";
  ctx.fillRect(0, 0, W, H);

  const cardX = 28;
  const cardY = 24;
  const cardW = W - 56;
  const cardH = H - 48;

  // Card drop shadow + surface
  ctx.save();
  ctx.shadowColor = "rgba(15, 23, 42, 0.14)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header Banner (clipped rounded top)
  ctx.save();
  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.clip();
  const hdrGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + 116);
  hdrGrad.addColorStop(0, "#0f172a");
  hdrGrad.addColorStop(1, "#1e3a8a");
  ctx.fillStyle = hdrGrad;
  ctx.fillRect(cardX, cardY, cardW, 118);

  // Brand Mark
  drawCanvasRoundedRect(ctx, cardX + 28, cardY + 28, 60, 60, 14);
  const logoGrad = ctx.createLinearGradient(cardX + 28, cardY + 28, cardX + 88, cardY + 88);
  logoGrad.addColorStop(0, "#10b981");
  logoGrad.addColorStop(1, "#2563eb");
  ctx.fillStyle = logoGrad;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 28px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("L", cardX + 58, cardY + 59);

  // Brand Title & Subtitle
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 28px ${fontStack}`;
  ctx.fillText("LiveIPO Options", cardX + 104, cardY + 56);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = `500 15px ${fontStack}`;
  ctx.fillText("Institutional Options Selling Desk  •  SEBI Educational & Analytical Portal", cardX + 104, cardY + 84);

  // Status Pill & Trade ID Pill on right
  const statusText = isLive ? "●  ACTIVE DRAFT POSITION" : "✓  CLOSED DRAFT POSITION";
  ctx.font = `700 15px ${fontStack}`;
  const statusW = Math.max(166, ctx.measureText(statusText).width + 36);
  const statusX = cardX + cardW - 28 - statusW;
  const pillY = cardY + 36;
  drawCanvasRoundedRect(ctx, statusX, pillY, statusW, 44, 22);
  ctx.fillStyle = isLive ? "#16a34a" : "#334155";
  ctx.fill();
  ctx.strokeStyle = isLive ? "#86efac" : "#64748b";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(statusText, statusX + statusW / 2, pillY + 22);

  ctx.font = `800 16px ${fontStack}`;
  const idW = Math.max(114, ctx.measureText(commonId).width + 32);
  const idX = statusX - 14 - idW;
  drawCanvasRoundedRect(ctx, idX, pillY, idW, 44, 12);
  ctx.fillStyle = "#2563eb";
  ctx.fill();
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(commonId, idX + idW / 2, pillY + 22);

  // Summary Info Strip (4 KPI Boxes)
  const kpiY = cardY + 142;
  const kpiH = 104;
  const kpiGap = 16;
  const innerW = cardW - 56;
  const kpiW = (innerW - kpiGap * 3) / 4;
  const isProfitTotal = totalProfit >= 0;
  const kpis = [
    {
      label: "INDEX & EXPIRY",
      value: String(trade.index || "NIFTY").toUpperCase(),
      sub: `Expiry: ${expText}`,
      bg: "#f8fafc",
      border: "#e2e8f0",
      valColor: "#0f172a",
      subColor: "#2563eb"
    },
    {
      label: "STRATEGY",
      value: fitCanvasText(ctx, trade.strategy || "LiveIPO Pro", kpiW - 28),
      sub: fitCanvasText(ctx, trade.tradeName || `${legCount}-Strike Basket`, kpiW - 28),
      bg: "#f8fafc",
      border: "#e2e8f0",
      valColor: "#0f172a",
      subColor: "#64748b"
    },
    {
      label: isLive ? "ENTRY DATE / TIME" : "ENTRY & EXIT",
      value: String(trade.date || "--"),
      sub: !isLive && trade.exitDateTime ? `Exit: ${trade.exitDateTime}` : (trade.entryDateTime ? `Time: ${trade.entryDateTime}` : "Active Session"),
      bg: "#f8fafc",
      border: "#e2e8f0",
      valColor: "#0f172a",
      subColor: "#64748b"
    },
    {
      label: isLive ? "LIVE BASKET P&L" : "TOTAL REALIZED P&L",
      value: showPnl ? totalPnlStr : "🔒 Subscriber Only",
      sub: showPnl ? `${orderedLegs.length} Leg Basket (${isLive ? "Running" : "Settled"})` : "Unlock Full Access",
      bg: showPnl ? (isProfitTotal ? "#ecfdf5" : "#fef2f2") : "#fffbeb",
      border: showPnl ? (isProfitTotal ? "#86efac" : "#fecaca") : "#fcd34d",
      valColor: showPnl ? (isProfitTotal ? "#059669" : "#dc2626") : "#b45309",
      subColor: showPnl ? (isProfitTotal ? "#047857" : "#b91c1c") : "#92400e"
    }
  ];

  kpis.forEach((box, idx) => {
    const bx = cardX + 28 + idx * (kpiW + kpiGap);
    drawCanvasRoundedRect(ctx, bx, kpiY, kpiW, kpiH, 12);
    ctx.fillStyle = box.bg;
    ctx.fill();
    ctx.strokeStyle = box.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#64748b";
    ctx.font = `700 12px ${fontStack}`;
    ctx.fillText(box.label, bx + 16, kpiY + 26);

    ctx.fillStyle = box.valColor;
    ctx.font = `800 22px ${fontStack}`;
    ctx.fillText(fitCanvasText(ctx, box.value, kpiW - 32), bx + 16, kpiY + 58);

    ctx.fillStyle = box.subColor;
    ctx.font = `600 13px ${fontStack}`;
    ctx.fillText(fitCanvasText(ctx, box.sub, kpiW - 32), bx + 16, kpiY + 84);
  });

  // Legs Table Card
  const tblX = cardX + 28;
  const tblY = kpiY + kpiH + 22;
  const tblW = innerW;
  drawCanvasRoundedRect(ctx, tblX, tblY, tblW, tableHeight, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Table Header Row
  ctx.save();
  drawCanvasRoundedRect(ctx, tblX, tblY, tblW, tableHeight, 12);
  ctx.clip();
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(tblX, tblY, tblW, 52);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tblX, tblY + 52);
  ctx.lineTo(tblX + tblW, tblY + 52);
  ctx.stroke();

  const cols = [
    { label: "SR", w: 72 },
    { label: "STRIKE", w: 220 },
    { label: "CE / PE", w: 120 },
    { label: "ACTION & LOTS", w: 190 },
    { label: "ENTRY (₹)", w: 165 },
    { label: isLive ? "LIVE LTP (₹)" : "EXIT PRICE (₹)", w: 165 },
    { label: "NET P&L (₹)", w: tblW - (72 + 220 + 120 + 190 + 165 + 165) }
  ];

  let cx = tblX;
  ctx.fillStyle = "#475569";
  ctx.font = `700 13px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  cols.forEach(c => {
    ctx.fillText(c.label, cx + c.w / 2, tblY + 26);
    cx += c.w;
  });

  orderedLegs.forEach((leg, idx) => {
    const ry = tblY + 52 + idx * rowH;
    if (idx % 2 === 1) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(tblX, ry, tblW, rowH);
    }
    if (idx > 0) {
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tblX, ry);
      ctx.lineTo(tblX + tblW, ry);
      ctx.stroke();
    }

    const midY = ry + rowH / 2;
    const legAction = String(leg.action || "S").toUpperCase();
    const legType = String(leg.type || "PE").toUpperCase();
    const lots = Number(leg.lots) || 1;
    const entryVal = Number(leg.entry) || 0;
    const exitOrLtpRaw = (!isLive && leg.exitPrice !== undefined) ? leg.exitPrice : leg.ltp;
    const exitOrLtp = Number(exitOrLtpRaw !== undefined ? exitOrLtpRaw : entryVal) || 0;
    const netPnl = Math.round(leg.netPnl || 0);
    const isLegProfit = netPnl >= 0;
    const netPnlStr = `${isLegProfit ? "+" : "-"}₹${Math.abs(netPnl).toLocaleString("en-IN")}`;

    let xPos = tblX;
    // 1. Sr
    ctx.fillStyle = "#475569";
    ctx.font = `700 16px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.fillText(String(idx + 1), xPos + cols[0].w / 2, midY);
    xPos += cols[0].w;

    // 2. Strike
    if (maskStrikes) {
      drawCanvasRoundedRect(ctx, xPos + 28, midY - 16, cols[1].w - 56, 32, 8);
      ctx.fillStyle = "#fef3c7";
      ctx.fill();
      ctx.strokeStyle = "#fcd34d";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#b45309";
      ctx.font = `700 13.5px ${fontStack}`;
      ctx.fillText("🔒 VIP Only", xPos + cols[1].w / 2, midY);
    } else {
      ctx.fillStyle = "#0f172a";
      ctx.font = `800 19px ${fontStack}`;
      ctx.fillText(String(leg.strike || "--"), xPos + cols[1].w / 2, midY);
    }
    xPos += cols[1].w;

    // 3. CE/PE badge
    drawCanvasRoundedRect(ctx, xPos + 26, midY - 15, cols[2].w - 52, 30, 8);
    ctx.fillStyle = legType === "CE" ? "#eff6ff" : "#f5f3ff";
    ctx.fill();
    ctx.fillStyle = legType === "CE" ? "#1d4ed8" : "#7c3aed";
    ctx.font = `700 14px ${fontStack}`;
    ctx.fillText(legType, xPos + cols[2].w / 2, midY);
    xPos += cols[2].w;

    // 4. Action & Lots badge
    const isBuy = legAction === "B";
    drawCanvasRoundedRect(ctx, xPos + 22, midY - 16, cols[3].w - 44, 32, 8);
    ctx.fillStyle = isBuy ? "#eff6ff" : "#fef2f2";
    ctx.fill();
    ctx.strokeStyle = isBuy ? "#bfdbfe" : "#fecaca";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = isBuy ? "#2563eb" : "#dc2626";
    ctx.font = `700 14px ${fontStack}`;
    ctx.fillText(`${isBuy ? "BUY" : "SELL"} • ${lots} Lot${lots === 1 ? "" : "s"}`, xPos + cols[3].w / 2, midY);
    xPos += cols[3].w;

    // 5. Entry
    ctx.fillStyle = maskStrikes ? "#94a3b8" : "#334155";
    ctx.font = `600 16px ${fontStack}`;
    ctx.fillText(maskStrikes ? "🔒 --" : `₹${entryVal.toFixed(2)}`, xPos + cols[4].w / 2, midY);
    xPos += cols[4].w;

    // 6. LTP / Exit
    ctx.fillStyle = maskStrikes ? "#94a3b8" : (isLive ? "#047857" : "#0f172a");
    ctx.font = `700 16px ${fontStack}`;
    ctx.fillText(maskStrikes ? "🔒 --" : `₹${exitOrLtp.toFixed(2)}`, xPos + cols[5].w / 2, midY);
    xPos += cols[5].w;

    // 7. Net P&L
    ctx.fillStyle = showPnl ? (isLegProfit ? "#059669" : "#dc2626") : "#94a3b8";
    ctx.font = `800 17px ${fontStack}`;
    ctx.fillText(showPnl ? netPnlStr : "🔒 --", xPos + cols[6].w / 2, midY);
  });
  ctx.restore();

  // Footer Bar
  const footerY = cardY + cardH - 54;
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 28, footerY);
  ctx.lineTo(cardX + cardW - 28, footerY);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#2563eb";
  ctx.font = `700 14px ${fontStack}`;
  ctx.fillText("🌐 https://mehul26587.github.io/option-selling/", cardX + 28, footerY + 27);

  const stamp = typeof getISTNowParts === "function" ? getISTNowParts().dateTime : new Date().toLocaleDateString("en-IN");
  ctx.textAlign = "right";
  ctx.fillStyle = "#64748b";
  ctx.font = `500 13px ${fontStack}`;
  ctx.fillText(`Generated ${stamp} IST  •  For Educational & Analytical Study Only`, cardX + cardW - 28, footerY + 27);
  ctx.restore();

  const dataUrl = canvas.toDataURL("image/png");
  return new Promise(resolve => {
    canvas.toBlob(blob => {
      resolve({
        dataUrl,
        blob: blob || null,
        fileName: `LiveIPO-${commonId}-${String(trade.index || "NIFTY").toUpperCase()}.png`
      });
    }, "image/png");
  });
}

function renderFullSensibullAnalyticsPng(trade, opts) {
  if (!window.OCEngine || typeof window.OCEngine.analyzeBasket !== "function" || typeof window.OCEngine.drawPayoffChartOnCanvas !== "function") {
    return renderTradeScreenshotPng(trade, opts);
  }
  const maskStrikes = Boolean(opts && opts.maskStrikes);
  const showPnl = opts && opts.showPnl !== undefined ? Boolean(opts.showPnl) : true;
  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  const isLive = String(trade.status || "").toUpperCase() === "LIVE";
  const orderedLegs = typeof getOrderedBasketLegs === "function"
    ? getOrderedBasketLegs(trade.legs || [], Boolean(trade.editedManually))
    : (trade.legs || []);
  const expText = typeof formatTradeExpiryDate === "function" ? formatTradeExpiryDate(trade.expiry) : (trade.expiry || "--");
  const analysis = window.OCEngine.analyzeBasket({ ...trade, legs: orderedLegs });
  const dayHistory = typeof getEffectiveTradeDayHistory === "function" ? getEffectiveTradeDayHistory(trade) : [];
  const recentDays = dayHistory.slice(-4);

  const W = 1400;
  const legCardH = 78;
  const legStackH = Math.max(1, analysis.legAnalytics.length) * (legCardH + 10);
  const leftColH = 122 + legStackH + 104;
  const rightColH = 172 + 370;
  const bodyH = Math.max(leftColH, rightColH);
  const dayStripH = recentDays.length > 0 ? 74 : 0;
  const H = 24 + 106 + 18 + bodyH + (dayStripH ? 16 + dayStripH : 0) + 56 + 24;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const fontStack = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
  const fmtSigned = (v) => `${v >= 0 ? "+" : "-"}₹${Math.abs(Math.round(v)).toLocaleString("en-IN")}`;

  // Backdrop
  ctx.fillStyle = "#eef2f7";
  ctx.fillRect(0, 0, W, H);

  const cardX = 24;
  const cardY = 20;
  const cardW = W - 48;
  const cardH = H - 40;

  ctx.save();
  ctx.shadowColor = "rgba(15, 23, 42, 0.14)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.fillStyle = "#f8fafc";
  ctx.fill();
  ctx.restore();

  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  drawCanvasRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
  ctx.clip();

  // Header Banner
  const hdrGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + 106);
  hdrGrad.addColorStop(0, "#0f172a");
  hdrGrad.addColorStop(1, "#1e3a8a");
  ctx.fillStyle = hdrGrad;
  ctx.fillRect(cardX, cardY, cardW, 106);

  drawCanvasRoundedRect(ctx, cardX + 24, cardY + 23, 58, 58, 14);
  const logoGrad = ctx.createLinearGradient(cardX + 24, cardY + 23, cardX + 82, cardY + 81);
  logoGrad.addColorStop(0, "#10b981");
  logoGrad.addColorStop(1, "#2563eb");
  ctx.fillStyle = logoGrad;
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 28px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("L", cardX + 53, cardY + 53);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 26px ${fontStack}`;
  ctx.fillText("LiveIPO Options  •  Trade Analytics", cardX + 96, cardY + 50);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = `500 14px ${fontStack}`;
  const subTitleTxt = `${analysis.symbol} ${maskStrikes ? "" : analysis.spot.toFixed(2) + " "}(${analysis.spotChangePct >= 0 ? "+" : ""}${analysis.spotChangePct}%)  •  ${trade.strategy || "LiveIPO Pro"}  •  Exp: ${expText}`;
  ctx.fillText(fitCanvasText(ctx, subTitleTxt, 680), cardX + 96, cardY + 76);

  // Header Right Pills
  const statusText = isLive ? "●  ACTIVE DRAFT POSITION" : "✓  CLOSED DRAFT POSITION";
  ctx.font = `700 14px ${fontStack}`;
  const statusW = Math.max(158, ctx.measureText(statusText).width + 32);
  const statusX = cardX + cardW - 24 - statusW;
  const pillY = cardY + 32;
  drawCanvasRoundedRect(ctx, statusX, pillY, statusW, 42, 21);
  ctx.fillStyle = isLive ? "#16a34a" : "#334155";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(statusText, statusX + statusW / 2, pillY + 21);

  ctx.font = `800 15px ${fontStack}`;
  const idW = Math.max(108, ctx.measureText(commonId).width + 28);
  const idX = statusX - 12 - idW;
  drawCanvasRoundedRect(ctx, idX, pillY, idW, 42, 11);
  ctx.fillStyle = "#2563eb";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(commonId, idX + idW / 2, pillY + 21);

  // Two-column layout geometry
  const contentTop = cardY + 124;
  const leftX = cardX + 24;
  const leftW = 420;
  const rightX = leftX + leftW + 18;
  const rightW = cardW - 48 - leftW - 18;

  // LEFT 1: Booked / Unbooked / Total P&L Box
  drawCanvasRoundedRect(ctx, leftX, contentTop, leftW, 106, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const pnlCols = [
    { lbl: "TOTAL BOOKED", val: showPnl ? fmtSigned(analysis.totalBooked) : "🔒 --", color: "#0f172a" },
    { lbl: "TOTAL UNBOOKED", val: showPnl ? fmtSigned(analysis.totalUnbooked) : "🔒 --", color: analysis.totalUnbooked >= 0 ? "#059669" : "#dc2626" },
    { lbl: "TOTAL P&L", val: showPnl ? fmtSigned(analysis.totalPnl) : "🔒 VIP", color: analysis.totalPnl >= 0 ? "#059669" : "#dc2626" }
  ];
  const pColW = leftW / 3;
  pnlCols.forEach((pc, i) => {
    const px = leftX + i * pColW;
    if (i > 0) {
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, contentTop + 16);
      ctx.lineTo(px, contentTop + 90);
      ctx.stroke();
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#64748b";
    ctx.font = `700 10.5px ${fontStack}`;
    ctx.fillText(pc.lbl, px + pColW / 2, contentTop + 34);
    ctx.fillStyle = showPnl ? pc.color : "#b45309";
    ctx.font = `800 18px ${fontStack}`;
    ctx.fillText(pc.val, px + pColW / 2, contentTop + 68);
  });

  // LEFT 2: Leg Cards
  let curLegY = contentTop + 118;
  analysis.legAnalytics.forEach(leg => {
    drawCanvasRoundedRect(ctx, leftX, curLegY, leftW, legCardH, 10);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Action badge
    drawCanvasRoundedRect(ctx, leftX + 12, curLegY + 12, 26, 24, 6);
    ctx.fillStyle = leg.isBuy ? "#eff6ff" : "#fef2f2";
    ctx.fill();
    ctx.strokeStyle = leg.isBuy ? "#bfdbfe" : "#fecaca";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = leg.isBuy ? "#2563eb" : "#dc2626";
    ctx.font = `800 12px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(leg.action, leftX + 25, curLegY + 24);

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#0f172a";
    ctx.font = `700 14px ${fontStack}`;
    const legTitle = maskStrikes ? `${expText}  🔒 VIP Strike ${leg.type}` : `${expText}  ${leg.strike} ${leg.type}`;
    ctx.fillText(fitCanvasText(ctx, legTitle, 265), leftX + 46, curLegY + 24);

    ctx.textAlign = "right";
    ctx.fillStyle = showPnl ? (leg.pnl >= 0 ? "#059669" : "#dc2626") : "#94a3b8";
    ctx.font = `800 14.5px ${fontStack}`;
    ctx.fillText(showPnl ? fmtSigned(leg.pnl) : "🔒 --", leftX + leftW - 12, curLegY + 24);

    // Bottom leg row
    ctx.textAlign = "left";
    ctx.fillStyle = "#64748b";
    ctx.font = `600 12px ${fontStack}`;
    const legSub = maskStrikes
      ? `Lots: ${leg.lots}  •  Entry & LTP: Subscribers Only`
      : `Lots: ${leg.lots}  •  Avg: ₹${leg.entry.toFixed(2)}  •  ${isLive ? "LTP" : "Exit"}: ₹${leg.ltp.toFixed(2)}`;
    ctx.fillText(legSub, leftX + 14, curLegY + 56);

    curLegY += legCardH + 10;
  });

  // LEFT 3: Capital & Value Breakdown Box
  drawCanvasRoundedRect(ctx, leftX, curLegY, leftW, 92, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const capVal = analysis.capitalNeeded > 0 ? `₹${window.OCEngine.formatCompactInrVal(analysis.capitalNeeded)}` : "--";
  const roiVal = analysis.capitalNeeded > 0 ? `${analysis.totalPnl >= 0 ? "+" : ""}${((analysis.totalPnl / analysis.capitalNeeded) * 100).toFixed(2)}%` : "--";
  const leftPairs = [
    ["Capital Needed", capVal, analysis.hasManualCapital ? "Entered Margin" : "Est. Margin"],
    ["ROI on Capital", showPnl ? roiVal : "🔒 --", isLive ? "Current MTM" : "Realized"],
    ["Intrinsic / Time", showPnl ? `${window.OCEngine.formatCompactInrVal(analysis.intrinsicValue)} / ${window.OCEngine.formatCompactInrVal(analysis.timeValue)}` : "🔒 --", "Value Split"]
  ];
  leftPairs.forEach((p, idx) => {
    const lx = leftX + idx * (leftW / 3);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#64748b";
    ctx.font = `700 10.5px ${fontStack}`;
    ctx.fillText(p[0].toUpperCase(), lx + leftW / 6, curLegY + 26);
    ctx.fillStyle = "#0f172a";
    ctx.font = `800 15px ${fontStack}`;
    ctx.fillText(p[1], lx + leftW / 6, curLegY + 52);
    ctx.fillStyle = "#64748b";
    ctx.font = `500 10.5px ${fontStack}`;
    ctx.fillText(p[2], lx + leftW / 6, curLegY + 72);
  });

  // RIGHT 1: 8-Metric Sensibull Strip (2 rows x 4 cols)
  const mCols = 4;
  const mGap = 10;
  const mW = (rightW - mGap * (mCols - 1)) / mCols;
  const mH = 72;
  const capStr = analysis.capitalNeeded > 0 ? `₹${window.OCEngine.formatCompactInrVal(analysis.capitalNeeded)}` : "--";
  const maxProfTxt = !showPnl
    ? "🔒 --"
    : (analysis.maxProfitUnlimited ? "Unlimited" : `${fmtSigned(analysis.maxProfit)}${analysis.maxProfitPct !== null ? ` (+${analysis.maxProfitPct}%)` : ""}`);
  const profLeftTxt = !showPnl
    ? "🔒 --"
    : (!isLive ? "Settled" : (analysis.maxProfitUnlimited ? "Unlimited" : `${fmtSigned(analysis.profitLeft)}${analysis.profitLeftPct !== null ? ` (${analysis.profitLeftPct}%)` : ""}`));
  const beTxt = maskStrikes
    ? "🔒 Subscriber Only"
    : (analysis.breakevens.length > 0
        ? analysis.breakevens.map(b => `${b.toLocaleString("en-IN")} (${(((b - analysis.spot) / Math.max(1, analysis.spot)) * 100).toFixed(1)}%)`).join(" / ")
        : "None");

  const metrics = [
    { lbl: "PROFIT LEFT", val: profLeftTxt, color: isLive ? "#059669" : "#475569" },
    { lbl: "MAX PROFIT", val: maxProfTxt, color: "#059669" },
    { lbl: "MAX LOSS", val: showPnl ? (analysis.maxLossUnlimited ? "Unlimited" : fmtSigned(analysis.maxLoss)) : "🔒 --", color: "#dc2626" },
    { lbl: "BREAKEVEN", val: beTxt, color: "#0f172a" },
    { lbl: "POP (PROBABILITY)", val: `${analysis.popPct}%`, color: "#059669" },
    { lbl: "REWARD / RISK", val: analysis.rewardRisk, color: "#0f172a" },
    { lbl: "THETA / VEGA", val: showPnl ? `${fmtSigned(analysis.portfolioGreeks.theta)} / ${fmtSigned(analysis.portfolioGreeks.vega)}` : "🔒 --", color: "#1d4ed8" },
    { lbl: "CAPITAL NEEDED", val: capStr, color: "#1d4ed8" }
  ];

  metrics.forEach((m, idx) => {
    const r = Math.floor(idx / mCols);
    const c = idx % mCols;
    const mx = rightX + c * (mW + mGap);
    const my = contentTop + r * (mH + 10);
    drawCanvasRoundedRect(ctx, mx, my, mW, mH, 10);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#64748b";
    ctx.font = `700 10.5px ${fontStack}`;
    ctx.fillText(m.lbl, mx + 12, my + 24);
    ctx.fillStyle = m.color;
    ctx.font = `800 15.5px ${fontStack}`;
    ctx.fillText(fitCanvasText(ctx, m.val, mW - 22), mx + 12, my + 52);
  });

  // RIGHT 2: Embedded Live Payoff Graph Card
  const graphCardY = contentTop + 164;
  const graphCardH = 376;
  drawCanvasRoundedRect(ctx, rightX, graphCardY, rightW, graphCardH, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Graph Legend Header
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#0f172a";
  ctx.font = `700 13px ${fontStack}`;
  ctx.fillText("Payoff Graph & Live Open Interest", rightX + 16, graphCardY + 22);

  const legItems = [
    { label: "On Expiry", color: "#16a34a", color2: "#dc2626" },
    { label: "On Target Date", color: "#2563eb" },
    { label: "Call OI", color: "#ef4444" },
    { label: "Put OI", color: "#10b981" }
  ];
  let lgX = rightX + rightW - 16;
  ctx.font = `600 11.5px ${fontStack}`;
  for (let i = legItems.length - 1; i >= 0; i--) {
    const it = legItems[i];
    const tw = ctx.measureText(it.label).width;
    ctx.textAlign = "right";
    ctx.fillStyle = "#475569";
    ctx.fillText(it.label, lgX, graphCardY + 22);
    if (it.color2) {
      ctx.fillStyle = it.color;
      ctx.fillRect(lgX - tw - 16, graphCardY + 17, 5, 10);
      ctx.fillStyle = it.color2;
      ctx.fillRect(lgX - tw - 11, graphCardY + 17, 5, 10);
    } else {
      ctx.fillStyle = it.color;
      ctx.fillRect(lgX - tw - 16, graphCardY + 17, 10, 10);
    }
    lgX -= (tw + 32);
  }

  window.OCEngine.drawPayoffChartOnCanvas(
    ctx,
    { x: rightX + 6, y: graphCardY + 38, w: rightW - 12, h: graphCardH - 44 },
    analysis,
    { maskStrikes, showPnl, showOi: true }
  );

  // BOTTOM: Day-by-Day Activity Strip
  if (recentDays.length > 0) {
    const dY = contentTop + bodyH + 16;
    drawCanvasRoundedRect(ctx, leftX, dY, cardW - 48, dayStripH, 12);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#1e3a8a";
    ctx.font = `700 12px ${fontStack}`;
    ctx.fillText("📅 DAY-BY-DAY ACTIVITY LOG", leftX + 16, dY + 24);

    const slotW = (cardW - 80) / recentDays.length;
    recentDays.forEach((dr, idx) => {
      const sx = leftX + 16 + idx * slotW;
      const tPnl = Math.round(dr.totalPnl || 0);
      const dayTxt = `${dr.date || "--"} • ${dr.remark || "Snapshot"}`;
      ctx.fillStyle = "#475569";
      ctx.font = `600 11.5px ${fontStack}`;
      ctx.fillText(fitCanvasText(ctx, dayTxt, slotW - 18), sx, dY + 46);
      ctx.fillStyle = showPnl ? (tPnl >= 0 ? "#059669" : "#dc2626") : "#94a3b8";
      ctx.font = `800 12.5px ${fontStack}`;
      ctx.fillText(showPnl ? `Cum P&L: ${fmtSigned(tPnl)}` : "Cum P&L: 🔒 --", sx, dY + 63);
    });
  }

  // Footer
  const footerY = cardY + cardH - 52;
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 24, footerY);
  ctx.lineTo(cardX + cardW - 24, footerY);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#2563eb";
  ctx.font = `700 13.5px ${fontStack}`;
  ctx.fillText("🌐 https://mehul26587.github.io/option-selling/", cardX + 24, footerY + 26);

  const stamp = typeof getISTNowParts === "function" ? getISTNowParts().dateTime : new Date().toLocaleDateString("en-IN");
  ctx.textAlign = "right";
  ctx.fillStyle = "#64748b";
  ctx.font = `500 12.5px ${fontStack}`;
  ctx.fillText(`Generated ${stamp} IST  •  Educational & Analytical Study Only`, cardX + cardW - 24, footerY + 26);
  ctx.restore();

  const dataUrl = canvas.toDataURL("image/png");
  return new Promise(resolve => {
    canvas.toBlob(blob => {
      resolve({
        dataUrl,
        blob: blob || null,
        fileName: `LiveIPO-${commonId}-Analytics-${String(trade.index || "NIFTY").toUpperCase()}.png`
      });
    }, "image/png");
  });
}

function setShareModalStatusBanner(msg, isWarn) {
  const banner = document.getElementById("shareTradeStatusBanner");
  if (!banner) return;
  banner.textContent = msg;
  banner.style.display = msg ? "block" : "none";
  if (isWarn) {
    banner.style.background = "#fffbeb";
    banner.style.color = "#92400e";
    banner.style.borderColor = "#fcd34d";
  } else {
    banner.style.background = "#ecfdf5";
    banner.style.color = "#065f46";
    banner.style.borderColor = "#86efac";
  }
}

function setShareCardMode(mode) {
  _activeShareCardMode = mode === "compact" ? "compact" : "full";
  const fullBtn = document.getElementById("shareModeFullBtn");
  const cmpBtn = document.getElementById("shareModeCompactBtn");
  if (fullBtn) fullBtn.classList.toggle("active", _activeShareCardMode === "full");
  if (cmpBtn) cmpBtn.classList.toggle("active", _activeShareCardMode === "compact");
  refreshShareTradePreview(true);
}

async function refreshShareTradePreview(preserveCaption) {
  const trade = typeof findMultiStrikeTradeById === "function" ? findMultiStrikeTradeById(_activeShareTradeId) : null;
  if (!trade) return null;

  const maskStrikes = Boolean(document.getElementById("shareMaskStrikesToggle")?.checked);
  const showPnlEl = document.getElementById("shareShowPnlToggle");
  const showPnl = showPnlEl ? Boolean(showPnlEl.checked) : true;

  const result = _activeShareCardMode === "compact"
    ? await renderTradeScreenshotPng(trade, { maskStrikes, showPnl })
    : await renderFullSensibullAnalyticsPng(trade, { maskStrikes, showPnl });
  _activeShareImageBlob = result.blob;
  _activeShareImageDataUrl = result.dataUrl;
  _activeShareFileName = result.fileName;

  const imgEl = document.getElementById("shareTradePreviewImg");
  if (imgEl) imgEl.src = result.dataUrl;

  if (!preserveCaption) {
    const captionEl = document.getElementById("shareTradeCaptionInput");
    if (captionEl) captionEl.value = buildTradeShareCaption(trade, { maskStrikes, showPnl });
  }
  return result;
}

async function openShareTradeScreenshotModal(tradeIdOrNo, modeOpt) {
  const trade = typeof findMultiStrikeTradeById === "function" ? findMultiStrikeTradeById(tradeIdOrNo) : null;
  if (!trade) {
    if (typeof showToast === "function") showToast("⚠️ Trade મળ્યો નથી.");
    return;
  }
  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  _activeShareTradeId = commonId;
  _activeShareCardMode = modeOpt === "compact" ? "compact" : "full";

  const fullBtn = document.getElementById("shareModeFullBtn");
  const cmpBtn = document.getElementById("shareModeCompactBtn");
  if (fullBtn) fullBtn.classList.toggle("active", _activeShareCardMode === "full");
  if (cmpBtn) cmpBtn.classList.toggle("active", _activeShareCardMode === "compact");

  const badge = document.getElementById("shareTradeModalIdBadge");
  if (badge) badge.textContent = `(${commonId})`;

  const maskToggle = document.getElementById("shareMaskStrikesToggle");
  const pnlToggle = document.getElementById("shareShowPnlToggle");
  if (maskToggle) maskToggle.checked = false;
  if (pnlToggle) pnlToggle.checked = true;

  setShareModalStatusBanner("", false);
  await refreshShareTradePreview(false);

  const overlay = document.getElementById("adminShareTradeModalOverlay");
  if (overlay) overlay.classList.add("active");
}

function closeShareTradeScreenshotModal() {
  const overlay = document.getElementById("adminShareTradeModalOverlay");
  if (overlay) overlay.classList.remove("active");
}

async function copyShareTradeImageToClipboard(silentSuccess) {
  if (!_activeShareImageBlob) {
    await refreshShareTradePreview(true);
  }
  if (_activeShareImageBlob && typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.write === "function" && typeof ClipboardItem !== "undefined") {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": _activeShareImageBlob })]);
      if (!silentSuccess) {
        setShareModalStatusBanner("✓ સ્ક્રીનશોટ ક્લિપબોર્ડ પર કોપી થઈ ગયો! હવે WhatsApp, Telegram કે સોશિયલ મીડિયામાં સીધો Paste (Ctrl+V) કરી શકો છો.", false);
      }
      return true;
    } catch (err) {}
  }
  if (!silentSuccess) {
    setShareModalStatusBanner("⚠️ બ્રાઉઝર સીધી ઈમેજ કોપી બ્લોક કરે છે — 'Download PNG' બટનથી ઈમેજ સેવ કરો.", true);
  }
  return false;
}

async function shareTradeNatively() {
  if (!_activeShareImageBlob) {
    await refreshShareTradePreview(true);
  }
  const caption = document.getElementById("shareTradeCaptionInput")?.value || "";
  if (_activeShareImageBlob && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([_activeShareImageBlob], _activeShareFileName, { type: "image/png" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `LiveIPO Trade ${_activeShareTradeId}`,
          text: caption,
          files: [file]
        });
        setShareModalStatusBanner("✓ ટ્રેડ સ્ક્રીનશોટ શેર થઈ ગયો!", false);
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  const copied = await copyShareTradeImageToClipboard(true);
  if (copied) {
    setShareModalStatusBanner("ℹ️ Direct OS Share ઉપલબ્ધ નથી — સ્ક્રીનશોટ Clipboard પર કોપી કરી દીધો છે. નીચેના WhatsApp / Telegram બટન દબાવીને Paste (Ctrl+V) કરો.", true);
  } else {
    downloadShareTradeImage();
  }
}

function downloadShareTradeImage() {
  if (!_activeShareImageDataUrl) return;
  const a = document.createElement("a");
  a.href = _activeShareImageDataUrl;
  a.download = _activeShareFileName;
  a.click();
  setShareModalStatusBanner(`✓ ${_activeShareFileName} ડાઉનલોડ થઈ ગયો છે!`, false);
}

async function copyShareTradeCaption() {
  const caption = document.getElementById("shareTradeCaptionInput")?.value || "";
  if (!caption) return;
  try {
    await navigator.clipboard.writeText(caption);
    setShareModalStatusBanner("✓ ટ્રેડ ટેક્સ્ટ કેપ્શન કોપી થઈ ગયું!", false);
  } catch (e) {
    setShareModalStatusBanner("⚠️ Caption મેન્યુઅલી સિલેક્ટ કરીને Ctrl+C કરો.", true);
  }
}

async function shareTradeToSocial(platform) {
  const caption = document.getElementById("shareTradeCaptionInput")?.value || "";
  const portalUrl = "https://mehul26587.github.io/option-selling/";
  const copiedImg = await copyShareTradeImageToClipboard(true);

  let shareUrl = "";
  if (platform === "whatsapp") {
    shareUrl = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  } else if (platform === "telegram") {
    shareUrl = `https://t.me/share/url?url=${encodeURIComponent(portalUrl)}&text=${encodeURIComponent(caption)}`;
  } else if (platform === "x") {
    shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}`;
  } else if (platform === "facebook") {
    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(portalUrl)}&quote=${encodeURIComponent(caption)}`;
  } else if (platform === "linkedin") {
    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(portalUrl)}`;
  }

  if (shareUrl && typeof window !== "undefined") {
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }
  setShareModalStatusBanner(
    copiedImg
      ? "✓ સ્ક્રીનશોટ Clipboard પર કોપી થયો છે અને સોશિયલ વિન્ડો ખૂલી ગઈ છે — ત્યાં Paste (Ctrl+V) કરીને ઈમેજ સાથે શેર કરો!"
      : "ℹ️ સોશિયલ વિન્ડો ખૂલી ગઈ છે. ઈમેજ અપલોડ કરવા માટે 'Download PNG' બટનનો ઉપયોગ કરો.",
    !copiedImg
  );
}

if (typeof document !== "undefined") {
  const shareOverlay = document.getElementById("adminShareTradeModalOverlay");
  if (shareOverlay) {
    shareOverlay.addEventListener("click", (ev) => {
      if (ev.target === shareOverlay) closeShareTradeScreenshotModal();
    });
  }
}

if (typeof window !== "undefined") {
  window.openShareTradeScreenshotModal = openShareTradeScreenshotModal;
  window.closeShareTradeScreenshotModal = closeShareTradeScreenshotModal;
  window.setShareCardMode = setShareCardMode;
  window.refreshShareTradePreview = refreshShareTradePreview;
  window.copyShareTradeImageToClipboard = copyShareTradeImageToClipboard;
  window.shareTradeNatively = shareTradeNatively;
  window.downloadShareTradeImage = downloadShareTradeImage;
  window.copyShareTradeCaption = copyShareTradeCaption;
  window.shareTradeToSocial = shareTradeToSocial;
}

// ==========================================
// 12. TELEGRAM BOT AUTOMATION, ALERTS & INVITE LINKS
// ==========================================
let _telegramClientCfg = null;

function saveUserTelegramFieldsLocally(emailInput, tgFields) {
  const cleanEmail = String(emailInput || "").trim().toLowerCase();
  if (!cleanEmail || !tgFields) return;
  try {
    const users = getAdminUsers();
    const uIdx = users.findIndex(u => u && String(u.email || "").trim().toLowerCase() === cleanEmail);
    if (uIdx >= 0) {
      if (tgFields.telegramInviteLink !== undefined) users[uIdx].telegramInviteLink = tgFields.telegramInviteLink;
      if (tgFields.telegramInviteStatus !== undefined) users[uIdx].telegramInviteStatus = tgFields.telegramInviteStatus;
      if (tgFields.telegramUserId !== undefined) users[uIdx].telegramUserId = tgFields.telegramUserId;
      if (tgFields.telegramUsername !== undefined) users[uIdx].telegramUsername = tgFields.telegramUsername;
      localStorage.setItem("liveipo_users_db", JSON.stringify(users));
    }
    const isoKey = `liveipo_user_${cleanEmail}`;
    const raw = localStorage.getItem(isoKey);
    const isoData = raw ? (JSON.parse(raw) || { email: cleanEmail }) : { email: cleanEmail };
    if (tgFields.telegramInviteLink !== undefined) isoData.telegramInviteLink = tgFields.telegramInviteLink;
    if (tgFields.telegramInviteStatus !== undefined) isoData.telegramInviteStatus = tgFields.telegramInviteStatus;
    localStorage.setItem(isoKey, JSON.stringify(isoData));
  } catch (_) {}
}

function updateTelegramStatusUi(cfg, permissionsOpt) {
  if (typeof document === "undefined") return;
  const quickBadge = document.getElementById("adminTelegramQuickBadge");
  const statusBadge = document.getElementById("tgConnectionStatusBadge");
  const configured = Boolean(cfg && cfg.hasBotToken && cfg.premiumChannelId);
  const webhookOk = Boolean(cfg && cfg.webhookSet);

  if (quickBadge) {
    if (configured && cfg.autoNotifyTrades) {
      quickBadge.textContent = `🤖 Telegram: LIVE ${cfg.botUsername ? `(${cfg.botUsername})` : ""}`;
      quickBadge.style.background = "#ecfdf5";
      quickBadge.style.color = "#047857";
      quickBadge.style.borderColor = "#6ee7b7";
    } else if (configured) {
      quickBadge.textContent = "🤖 Telegram: Connected (Alerts Paused)";
      quickBadge.style.background = "#fffbeb";
      quickBadge.style.color = "#b45309";
      quickBadge.style.borderColor = "#fcd34d";
    } else {
      quickBadge.textContent = "🤖 Telegram: Setup Required";
      quickBadge.style.background = "#eff6ff";
      quickBadge.style.color = "#1d4ed8";
      quickBadge.style.borderColor = "#bfdbfe";
    }
  }

  if (statusBadge) {
    if (configured && webhookOk) {
      statusBadge.textContent = `🟢 Active (${cfg.botUsername || "Bot"} • ${cfg.premiumTitle || cfg.premiumChannelId})`;
      statusBadge.style.background = "#dcfce7";
      statusBadge.style.color = "#15803d";
      statusBadge.style.borderColor = "#86efac";
    } else if (configured) {
      statusBadge.textContent = "🟡 Connected (Check Permissions)";
      statusBadge.style.background = "#fef3c7";
      statusBadge.style.color = "#92400e";
      statusBadge.style.borderColor = "#fcd34d";
    } else {
      statusBadge.textContent = "⚪ Not Configured";
      statusBadge.style.background = "#f1f5f9";
      statusBadge.style.color = "#475569";
      statusBadge.style.borderColor = "#cbd5e1";
    }
  }

  const permBox = document.getElementById("tgPermissionsSummary");
  if (permBox && permissionsOpt) {
    const p = permissionsOpt;
    const tag = (ok, label) => `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${ok ? "#dcfce7" : "#fee2e2"};color:${ok ? "#15803d" : "#b91c1c"};margin-right:6px;">${ok ? "✓" : "✕"} ${label}</span>`;
    permBox.innerHTML = `
      <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">Bot Permissions &amp; Webhook Check (${cfg && cfg.botUsername ? escapeHtmlAttr(cfg.botUsername) : "Bot"}):</div>
      <div>
        ${tag(p.isAdmin || p.status === "administrator" || p.status === "creator", "Channel Admin")}
        ${tag(p.canPostMessages, "Post Messages / Photos")}
        ${tag(p.canInviteUsers, "Invite Users / Approve Requests")}
        ${tag(p.canRestrictMembers, "Ban / Remove Expired Members")}
        ${tag(Boolean(cfg && cfg.webhookSet), "Auto-Join Webhook")}
      </div>
    `;
  }
}

function renderTelegramLogsTable(logs) {
  const tbody = document.getElementById("tgActivityLogsTableBody");
  if (!tbody) return;
  if (!Array.isArray(logs) || logs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: #64748b; padding: 14px;">No Telegram activity recorded yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = logs.map(item => {
    const st = String(item.status || "ok").toLowerCase();
    const stStyle = st === "error"
      ? "background:#fee2e2;color:#b91c1c;"
      : (st === "warn" ? "background:#fef3c7;color:#92400e;" : "background:#dcfce7;color:#15803d;");
    const timeStr = item.at ? new Date(item.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : "--";
    return `
      <tr>
        <td style="font-size:11.5px;color:#475569;">${escapeHtmlAttr(timeStr)}</td>
        <td><span style="font-weight:700;font-size:11px;text-transform:uppercase;color:#0369a1;">${escapeHtmlAttr(item.type || "event")}</span></td>
        <td><span style="padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700;${stStyle}">${escapeHtmlAttr(st.toUpperCase())}</span></td>
        <td style="font-size:12px;color:#0f172a;"><strong>${escapeHtmlAttr(item.summary || "")}</strong>${item.detail ? ` <span style="color:#64748b;">— ${escapeHtmlAttr(item.detail)}</span>` : ""}</td>
      </tr>
    `;
  }).join("");
}

async function loadTelegramAdminConfig(checkLivePermissions) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    updateTelegramStatusUi(null);
    return null;
  }
  try {
    const res = await fetch(`${workerUrl}/telegram/config?check=${checkLivePermissions ? "1" : "0"}&_t=${Date.now()}`, {
      headers: { "x-admin-key": workerAdminKey },
      cache: "no-store"
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.status !== "ok" || !data.config) return null;
    _telegramClientCfg = data.config;

    const tokEl = document.getElementById("tgBotTokenInput");
    const premEl = document.getElementById("tgPremiumChannelInput");
    const pubEl = document.getElementById("tgPublicChannelInput");
    const admEl = document.getElementById("tgAdminChatIdInput");
    const modeEl = document.getElementById("tgCardModeSelect");
    const cNotify = document.getElementById("tgAutoNotifyTrades");
    const cPub = document.getElementById("tgAutoNotifyPublic");
    const cInv = document.getElementById("tgAutoInviteApprove");
    const cRem = document.getElementById("tgAutoRemoveExpiry");
    const cExpAlerts = document.getElementById("tgAutoExpiryReminders");

    if (tokEl) tokEl.placeholder = data.config.hasBotToken ? `Saved (${data.config.botTokenMasked}) — leave blank to keep` : "Paste Bot Token from @BotFather";
    if (premEl && !premEl.value) premEl.value = data.config.premiumChannelId || "";
    if (pubEl && !pubEl.value) pubEl.value = data.config.publicChannelId || "";
    if (admEl && !admEl.value) admEl.value = data.config.adminChatId || "";
    if (modeEl) modeEl.value = data.config.cardMode || "full";
    if (cNotify) cNotify.checked = data.config.autoNotifyTrades !== false;
    if (cPub) cPub.checked = Boolean(data.config.autoNotifyPublicTeaser);
    if (cInv) cInv.checked = data.config.autoInviteOnApprove !== false;
    if (cRem) cRem.checked = data.config.autoRemoveOnExpiry !== false;
    if (cExpAlerts) cExpAlerts.checked = data.config.autoNotifyExpiryReminders !== false;

    updateTelegramStatusUi(data.config, data.permissions);
    renderTelegramLogsTable(data.logs || []);
    return data.config;
  } catch (e) {
    return null;
  }
}

async function saveAndTestTelegramConfig() {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    alert("⚠️ પહેલા ઉપર Header માં Worker Admin Key (Connect Cloud Sync) સેટ કરો.");
    return;
  }
  const botToken = (document.getElementById("tgBotTokenInput")?.value || "").trim();
  const premiumChannelId = (document.getElementById("tgPremiumChannelInput")?.value || "").trim();
  const publicChannelId = (document.getElementById("tgPublicChannelInput")?.value || "").trim();
  const adminChatId = (document.getElementById("tgAdminChatIdInput")?.value || "").trim();
  const cardMode = document.getElementById("tgCardModeSelect")?.value === "compact" ? "compact" : "full";
  const autoNotifyTrades = Boolean(document.getElementById("tgAutoNotifyTrades")?.checked);
  const autoNotifyPublicTeaser = Boolean(document.getElementById("tgAutoNotifyPublic")?.checked);
  const autoInviteOnApprove = Boolean(document.getElementById("tgAutoInviteApprove")?.checked);
  const autoRemoveOnExpiry = Boolean(document.getElementById("tgAutoRemoveExpiry")?.checked);
  const autoNotifyExpiryReminders = document.getElementById("tgAutoExpiryReminders") ? Boolean(document.getElementById("tgAutoExpiryReminders").checked) : true;

  if (!premiumChannelId) {
    alert("⚠️ Premium Telegram Channel ID (દા.ત. -1001234567890) દાખલ કરો.");
    return;
  }

  try {
    const res = await fetch(`${workerUrl}/telegram/config`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify({
        botToken,
        premiumChannelId,
        publicChannelId,
        adminChatId,
        cardMode,
        autoNotifyTrades,
        autoNotifyPublicTeaser,
        autoInviteOnApprove,
        autoRemoveOnExpiry,
        autoNotifyExpiryReminders
      })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok") {
      alert(`❌ Telegram Setup Error: ${json.error || `HTTP ${res.status}`}`);
      return;
    }
    const tokEl = document.getElementById("tgBotTokenInput");
    if (tokEl) tokEl.value = "";
    await loadTelegramAdminConfig(true);
    const p = json.permissions || {};
    const permWarn = (!p.isAdmin || !p.canPostMessages || !p.canInviteUsers || !p.canRestrictMembers)
      ? "\n\n⚠️ ચેનલમાં બોટને Admin બનાવીને 'Post Messages', 'Invite Users' અને 'Ban Users' પરમિશન આપવાનું ચેક કરો."
      : "";
    alert(`✓ Telegram Bot (${json.botUsername || "Bot"}) ચેનલ '${json.premiumTitle || premiumChannelId}' સાથે જોડાઈ ગયો!\nWebhook: ${json.webhookSet ? "Active ✓" : "Pending"}${permWarn}`);
  } catch (err) {
    alert(`❌ Telegram Connect Error: ${err.message}`);
  }
}

function populateTelegramBroadcastTradeSelect() {
  const sel = document.getElementById("tgBroadcastAttachTradeId");
  if (!sel) return;
  const trades = typeof getMultiStrikeTrades === "function" ? getMultiStrikeTrades() : [];
  const prevVal = sel.value;
  sel.innerHTML = `<option value="">📝 Text Message Only (No Image)</option>` + trades.map(t => {
    const cid = typeof getCommonTradeId === "function" ? getCommonTradeId(t) : `TRD-${100 + (t.tradeNo || 1)}`;
    const st = String(t.status || "").toUpperCase();
    return `<option value="${escapeHtmlAttr(cid)}">${escapeHtmlAttr(cid)} • ${escapeHtmlAttr(t.index || "NIFTY")} (${st}) — ${escapeHtmlAttr(t.strategy || "LiveIPO Pro")}</option>`;
  }).join("");
  if (prevVal) sel.value = prevVal;
}

function insertTelegramBroadcastTemplate(kind) {
  const box = document.getElementById("tgBroadcastMessage");
  if (!box) return;
  const templates = {
    open: "🌅 GOOD MORNING TRADERS!\n\nMarket Setup Ready — Stay disciplined with position sizing and strict hedge protection.\nLive Trade Updates: https://mehul26587.github.io/option-selling/",
    risk: "🛡️ RISK MANAGEMENT REMINDER\n\n• Always keep both Buy (Hedge) + Sell legs active together.\n• Never remove your hedge leg without Admin adjustment alert.\n• Follow target capital allocation per lot.",
    expiry: "⏰ EXPIRY DAY ADJUSTMENT ALERT\n\nWatch Live Option Chain & Payoff Chart inside our portal for theta decay and breakeven updates.\nPortal: https://mehul26587.github.io/option-selling/",
    promo: "💎 LIVEIPO PREMIUM OPTION SELLING\n\nGet real-time NIFTY / BANKNIFTY Multi-Strike Basket Signals + Live Sensibull Payoff & Greeks!\nJoin Now: https://mehul26587.github.io/option-selling/"
  };
  box.value = templates[kind] || "";
}

async function renderTradeCardBlobForTelegram(trade, opts) {
  const mode = (opts && opts.cardMode) || "full";
  if (mode === "compact" || typeof renderFullSensibullAnalyticsPng !== "function") {
    return await renderTradeScreenshotPng(trade, opts);
  }
  return await renderFullSensibullAnalyticsPng(trade, opts);
}

function buildTelegramEventCaption(trade, eventType, eventNote, maskStrikes) {
  const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
  const badgeMap = {
    PUBLISHED: "🟢 NEW LIVE TRADE SIGNAL",
    UPDATED: "📝 TRADE UPDATED",
    CLOSED: "🏁 TRADE CLOSED / BOOKED",
    REOPENED: "⚡ TRADE REOPENED LIVE",
    SNAPSHOT: "📸 LIVE MTM / ACTIVITY UPDATE",
    LTP_UPDATED: "🔄 LIVE QUOTES UPDATED"
  };
  const header = badgeMap[eventType] || "📊 TRADE NOTIFICATION";
  const baseCaption = buildTradeShareCaption(trade, { maskStrikes, showPnl: true });
  return `${header} | ${commonId}${eventNote ? `\n📌 ${eventNote}` : ""}\n\n${baseCaption}`;
}

async function notifyTradeToTelegram(trade, eventType, eventNote, forceManualOpts) {
  if (!trade) return { ok: false, skipped: "no_trade" };
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) return { ok: false, skipped: "no_worker_key" };

  if (!_telegramClientCfg) {
    await loadTelegramAdminConfig(false);
  }
  const cfg = _telegramClientCfg;
  if (!cfg || !cfg.hasBotToken || !cfg.premiumChannelId) {
    return { ok: false, skipped: "not_configured" };
  }
  const isManual = Boolean(forceManualOpts && forceManualOpts.manual);
  if (!isManual && !cfg.autoNotifyTrades) {
    return { ok: false, skipped: "auto_disabled" };
  }

  try {
    const commonId = typeof getCommonTradeId === "function" ? getCommonTradeId(trade) : `TRD-${100 + (trade.tradeNo || 1)}`;
    const cardMode = (forceManualOpts && forceManualOpts.cardMode) || cfg.cardMode || "full";
    const maskPrem = Boolean(forceManualOpts && forceManualOpts.maskStrikes);
    const showPnl = forceManualOpts && forceManualOpts.showPnl !== undefined ? Boolean(forceManualOpts.showPnl) : true;

    const premRes = await renderTradeCardBlobForTelegram(trade, { cardMode, maskStrikes: maskPrem, showPnl });
    const premCaption = (forceManualOpts && forceManualOpts.caption) || buildTelegramEventCaption(trade, eventType, eventNote, maskPrem);

    const shouldAlsoPublic = Boolean(!isManual && cfg.publicChannelId && cfg.autoNotifyPublicTeaser);
    const target = (forceManualOpts && forceManualOpts.target) || (shouldAlsoPublic ? "both" : "premium");

    const fd = new FormData();
    fd.append("target", target);
    fd.append("tradeId", commonId);
    fd.append("caption", premCaption);
    if (premRes && premRes.blob) {
      fd.append("photo", premRes.blob, `${commonId}-${eventType || "alert"}.png`);
    }

    if (shouldAlsoPublic) {
      const pubRes = await renderTradeCardBlobForTelegram(trade, { cardMode, maskStrikes: true, showPnl });
      const pubCaption = buildTelegramEventCaption(trade, eventType, eventNote, true);
      fd.append("publicCaption", pubCaption);
      if (pubRes && pubRes.blob) {
        fd.append("publicPhoto", pubRes.blob, `${commonId}-teaser.png`);
      }
    }

    const res = await fetch(`${workerUrl}/telegram/notify-trade`, {
      method: "POST",
      headers: { "x-admin-key": workerAdminKey },
      body: fd
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.status === "ok") {
      if (typeof showToast === "function") showToast(`✈️ ${commonId} સ્ક્રીનશોટ Telegram ચેનલમાં મોકલાઈ ગયો!`);
      loadTelegramAdminConfig(false);
      return { ok: true, deliveries: json.deliveries };
    }
    if (typeof showToast === "function") {
      showToast(`⚠️ Telegram Alert Failed: ${json.error || res.status}`);
    }
    return { ok: false, error: json.error || `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function sendCurrentSharePreviewToTelegramBot() {
  const trade = typeof findMultiStrikeTradeById === "function" ? findMultiStrikeTradeById(_activeShareTradeId) : null;
  if (!trade) return;
  const { workerAdminKey } = getWorkerCredsForPayments();
  if (!workerAdminKey) {
    notifyMissingAdminCloudKey();
    alert("⚠️ પહેલા ઉપર Cloud Sync Admin Key કનેક્ટ કરો અને '🤖 Telegram Bot & Channel' ટેબમાં Bot સેટ કરો.");
    return;
  }
  const maskStrikes = Boolean(document.getElementById("shareMaskStrikesToggle")?.checked);
  const showPnlEl = document.getElementById("shareShowPnlToggle");
  const showPnl = showPnlEl ? Boolean(showPnlEl.checked) : true;
  const caption = document.getElementById("shareTradeCaptionInput")?.value || "";

  setShareModalStatusBanner("⏳ Telegram Bot દ્વારા ચેનલમાં સ્ક્રીનશોટ મોકલાઈ રહ્યો છે...", false);
  const res = await notifyTradeToTelegram(trade, "MANUAL_POST", "", {
    manual: true,
    cardMode: _activeShareCardMode,
    maskStrikes,
    showPnl,
    caption,
    target: maskStrikes && _telegramClientCfg && _telegramClientCfg.publicChannelId ? "public" : "premium"
  });
  if (res && res.ok) {
    setShareModalStatusBanner("✓ Telegram Bot દ્વારા ચેનલમાં સ્ક્રીનશોટ અને કેપ્શન સફળતાપૂર્વક પોસ્ટ થઈ ગયા છે!", false);
  } else if (res && res.skipped === "not_configured") {
    setShareModalStatusBanner("⚠️ પહેલા Admin Sidebar -> '🤖 Telegram Bot & Channel' માં Bot Token અને Channel ID સેટ કરો.", true);
  } else {
    setShareModalStatusBanner(`❌ મોકલવામાં ભૂલ: ${(res && res.error) || "Telegram error"}`, true);
  }
}

async function sendTelegramAdminBroadcast() {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    alert("⚠️ પહેલા Worker Admin Key કનેક્ટ કરો.");
    return;
  }
  const target = document.getElementById("tgBroadcastTarget")?.value || "premium";
  const attachId = (document.getElementById("tgBroadcastAttachTradeId")?.value || "").trim();
  const msg = (document.getElementById("tgBroadcastMessage")?.value || "").trim();
  const banner = document.getElementById("tgBroadcastStatusBanner");

  if (!msg && !attachId) {
    alert("⚠️ મેસેજ લખો અથવા કોઈ ટ્રેડનો સ્ક્રીનશોટ પસંદ કરો.");
    return;
  }
  if (banner) {
    banner.textContent = "⏳ Bot દ્વારા મોકલાઈ રહ્યું છે...";
    banner.style.color = "#0369a1";
  }

  try {
    let res;
    if (attachId) {
      const trade = typeof findMultiStrikeTradeById === "function" ? findMultiStrikeTradeById(attachId) : null;
      if (!trade) {
        if (banner) banner.textContent = "❌ Trade not found";
        return;
      }
      const isPublic = target === "public";
      const cardMode = (_telegramClientCfg && _telegramClientCfg.cardMode) || "full";
      const shot = await renderTradeCardBlobForTelegram(trade, { cardMode, maskStrikes: isPublic, showPnl: true });
      const fd = new FormData();
      fd.append("target", target);
      fd.append("tradeId", attachId);
      fd.append("caption", msg || buildTradeShareCaption(trade, { maskStrikes: isPublic, showPnl: true }));
      if (shot && shot.blob) fd.append("photo", shot.blob, `${attachId}.png`);
      if (target === "both") {
        const maskShot = await renderTradeCardBlobForTelegram(trade, { cardMode, maskStrikes: true, showPnl: true });
        fd.append("publicCaption", msg || buildTradeShareCaption(trade, { maskStrikes: true, showPnl: true }));
        if (maskShot && maskShot.blob) fd.append("publicPhoto", maskShot.blob, `${attachId}-teaser.png`);
      }
      res = await fetch(`${workerUrl}/telegram/broadcast`, {
        method: "POST",
        headers: { "x-admin-key": workerAdminKey },
        body: fd
      });
    } else {
      res = await fetch(`${workerUrl}/telegram/broadcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
        body: JSON.stringify({ target, message: msg })
      });
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok") {
      if (banner) {
        banner.textContent = `❌ Failed: ${json.error || `HTTP ${res.status}`}`;
        banner.style.color = "#b91c1c";
      }
      return;
    }
    if (banner) {
      banner.textContent = `✓ Telegram Bot દ્વારા '${target}' માં મેસેજ મોકલાઈ ગયો!`;
      banner.style.color = "#15803d";
    }
    loadTelegramAdminConfig(false);
  } catch (err) {
    if (banner) {
      banner.textContent = `❌ Error: ${err.message}`;
      banner.style.color = "#b91c1c";
    }
  }
}

async function copyTelegramInviteLinkFromAdmin(link, email) {
  if (!link) return;
  try {
    await navigator.clipboard.writeText(link);
    if (typeof showToast === "function") showToast(`📋 ${email || "Subscriber"} ની Telegram Link કોપી થઈ ગઈ!`);
  } catch (_) {
    prompt(`Copy Telegram 1-Time Link for ${email || "User"}:`, link);
  }
}

async function issueTelegramInviteFromAdmin(emailInput, forceNew) {
  const email = String(emailInput || "").trim().toLowerCase();
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  try {
    const res = await fetch(`${workerUrl}/telegram/invite/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify({ email, forceNew: Boolean(forceNew) })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok" || !json.inviteLink) {
      alert(`❌ Invite Error (${email}): ${json.error || `HTTP ${res.status}`}`);
      return;
    }
    saveUserTelegramFieldsLocally(email, {
      telegramInviteLink: json.inviteLink,
      telegramInviteStatus: json.inviteStatus || "PENDING_JOIN"
    });
    refreshAdminDashboard();
    await copyTelegramInviteLinkFromAdmin(json.inviteLink, email);
    alert(`✓ ${email} માટે 1-Time Revocable Telegram Invite Link બની ગઈ અને Clipboard પર કોપી થઈ ગઈ:\n\n${json.inviteLink}`);
  } catch (err) {
    alert(`❌ Error: ${err.message}`);
  }
}

async function revokeTelegramAccessFromAdmin(emailInput) {
  const email = String(emailInput || "").trim().toLowerCase();
  if (!confirm(`⚠️ શું તમે ${email} ની Telegram ઇન્વાઇટ લિંક રદ (Revoke) કરીને તેમને ચેનલમાંથી દૂર કરવા માંગો છો?`)) {
    return;
  }
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  try {
    const res = await fetch(`${workerUrl}/telegram/invite/revoke`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify({ email, removeFromChannel: true })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok") {
      alert(`❌ Revoke Error: ${json.error || `HTTP ${res.status}`}`);
      return;
    }
    saveUserTelegramFieldsLocally(email, {
      telegramInviteLink: "",
      telegramInviteStatus: json.telegramStatus || "REVOKED"
    });
    refreshAdminDashboard();
    if (typeof showToast === "function") showToast(`🚫 ${email} ની Telegram ઍક્સેસ રદ/રિમૂવ થઈ ગઈ.`);
  } catch (err) {
    alert(`❌ Error: ${err.message}`);
  }
}

async function cleanupExpiredTelegramMembers() {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    return;
  }
  try {
    const res = await fetch(`${workerUrl}/telegram/cleanup-expired`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: "{}"
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok") {
      alert(`❌ Cleanup Error: ${json.error || json.reason || `HTTP ${res.status}`}`);
      return;
    }
    await pullCloudUsersAndTradesIntoAdmin(true);
    await loadTelegramAdminConfig(false);
    alert(
      `✓ Telegram Subscription Lifecycle Check પૂર્ણ થયું!\n\n` +
      `• 7-Day Pre-Expiry Reminders: ${json.reminders7d || 0}\n` +
      `• 1-Day Final Reminders: ${json.reminders1d || 0}\n` +
      `• Personal Bot DMs Delivered: ${json.dmSentCount || 0}\n` +
      `• Admin Telegram Digest: ${json.adminNotified ? "Sent ✓" : "Not Sent / No Alerts"}\n` +
      `• Expired Members Removed/Revoked: ${json.removed || 0}`
    );
  } catch (err) {
    alert(`❌ Error: ${err.message}`);
  }
}

if (typeof window !== "undefined") {
  window.loadTelegramAdminConfig = loadTelegramAdminConfig;
  window.saveAndTestTelegramConfig = saveAndTestTelegramConfig;
  window.populateTelegramBroadcastTradeSelect = populateTelegramBroadcastTradeSelect;
  window.insertTelegramBroadcastTemplate = insertTelegramBroadcastTemplate;
  window.sendTelegramAdminBroadcast = sendTelegramAdminBroadcast;
  window.notifyTradeToTelegram = notifyTradeToTelegram;
  window.sendCurrentSharePreviewToTelegramBot = sendCurrentSharePreviewToTelegramBot;
  window.copyTelegramInviteLinkFromAdmin = copyTelegramInviteLinkFromAdmin;
  window.issueTelegramInviteFromAdmin = issueTelegramInviteFromAdmin;
  window.revokeTelegramAccessFromAdmin = revokeTelegramAccessFromAdmin;
  window.cleanupExpiredTelegramMembers = cleanupExpiredTelegramMembers;
}

// ==========================================
// 13. LEGAL PAGES CMS EDITOR (Terms, Privacy Policy, Disclaimer)
// ==========================================
let _activeLegalPageKey = "terms";
let _adminLegalDraft = null;
let _adminLegalLoadedOnce = false;

function getSafeLegalApi() {
  return (typeof window !== "undefined" && window.LiveIPOLegal) ? window.LiveIPOLegal : null;
}

function ensureAdminLegalDraft() {
  const api = getSafeLegalApi();
  if (_adminLegalDraft) return _adminLegalDraft;
  let cached = null;
  try {
    const raw = localStorage.getItem((api && api.STORAGE_KEY) || "liveipo_legal_pages_config");
    if (raw) cached = JSON.parse(raw);
  } catch (_) {}
  if (api && typeof api.normalizeLegalPages === "function") {
    _adminLegalDraft = api.normalizeLegalPages(cached || api.DEFAULT_LEGAL_PAGES);
  } else {
    _adminLegalDraft = cached || { terms: {}, privacy: {}, disclaimer: {} };
  }
  return _adminLegalDraft;
}

function setAdminLegalBanner(msg, isError) {
  const el = document.getElementById("adminLegalStatusBanner");
  if (!el) return;
  if (!msg) {
    el.style.display = "none";
    return;
  }
  el.style.display = "block";
  el.style.background = isError ? "#fef2f2" : "#ecfdf5";
  el.style.border = `1px solid ${isError ? "#fca5a5" : "#6ee7b7"}`;
  el.style.color = isError ? "#b91c1c" : "#065f46";
  el.textContent = msg;
}

function captureActiveLegalFormIntoDraft() {
  const draft = ensureAdminLegalDraft();
  const titleEl = document.getElementById("legalPageTitleInput");
  const subEl = document.getElementById("legalPageSubtitleInput");
  const dateEl = document.getElementById("legalPageDateInput");
  const emailEl = document.getElementById("legalPageContactInput");
  const bodyEl = document.getElementById("legalPageContentInput");
  if (!titleEl || !bodyEl) return;
  draft[_activeLegalPageKey] = {
    title: titleEl.value,
    subtitle: subEl ? subEl.value : "",
    effectiveDate: dateEl ? dateEl.value : "",
    contactEmail: emailEl ? emailEl.value : "",
    content: bodyEl.value
  };
}

function refreshAdminLegalPreview() {
  const api = getSafeLegalApi();
  const preview = document.getElementById("legalPageLivePreview");
  const bodyEl = document.getElementById("legalPageContentInput");
  if (!preview || !bodyEl) return;
  const raw = bodyEl.value || "";
  if (api && typeof api.renderLegalContentHtml === "function") {
    preview.innerHTML = api.renderLegalContentHtml(raw);
  } else {
    preview.textContent = raw;
  }
}

function populateAdminLegalForm(key) {
  const draft = ensureAdminLegalDraft();
  const page = draft[key] || { title: "", subtitle: "", effectiveDate: "", contactEmail: "", content: "" };
  const titleEl = document.getElementById("legalPageTitleInput");
  const subEl = document.getElementById("legalPageSubtitleInput");
  const dateEl = document.getElementById("legalPageDateInput");
  const emailEl = document.getElementById("legalPageContactInput");
  const bodyEl = document.getElementById("legalPageContentInput");
  if (titleEl) titleEl.value = page.title || "";
  if (subEl) subEl.value = page.subtitle || "";
  if (dateEl) dateEl.value = page.effectiveDate || "";
  if (emailEl) emailEl.value = page.contactEmail || "";
  if (bodyEl) bodyEl.value = page.content || "";
  ["terms", "privacy", "disclaimer"].forEach(k => {
    const btn = document.getElementById(`legalTabBtn-${k}`);
    if (btn) btn.classList.toggle("active", k === key);
  });
  refreshAdminLegalPreview();
}

function selectAdminLegalPage(key) {
  const allowed = ["terms", "privacy", "disclaimer"];
  if (!allowed.includes(key)) return;
  if (_adminLegalLoadedOnce) captureActiveLegalFormIntoDraft();
  _activeLegalPageKey = key;
  populateAdminLegalForm(key);
}

function onAdminLegalFieldInput() {
  captureActiveLegalFormIntoDraft();
  refreshAdminLegalPreview();
}

function initAdminLegalEditor() {
  ensureAdminLegalDraft();
  _adminLegalLoadedOnce = true;
  populateAdminLegalForm(_activeLegalPageKey);
}

async function loadLegalPagesAdminConfig() {
  const api = getSafeLegalApi();
  const { workerUrl } = getWorkerCredsForPayments();
  if (!workerUrl) return null;
  try {
    const res = await fetch(`${workerUrl}/legal/get?_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.status === "ok" && json.pages) {
      _adminLegalDraft = api ? api.normalizeLegalPages(json.pages) : json.pages;
      try {
        localStorage.setItem((api && api.STORAGE_KEY) || "liveipo_legal_pages_config", JSON.stringify(_adminLegalDraft));
        if (json.updatedAt) localStorage.setItem((api && api.STORAGE_TS_KEY) || "liveipo_legal_pages_updated_at", String(json.updatedAt));
      } catch (_) {}
      const badge = document.getElementById("adminLegalStatusBadge");
      if (badge && json.updatedAt) {
        badge.textContent = `☁️ Cloud Published (${new Date(json.updatedAt).toLocaleDateString("en-IN")})`;
        badge.style.background = "#dcfce7";
        badge.style.color = "#15803d";
        badge.style.borderColor = "#86efac";
      }
      _adminLegalLoadedOnce = true;
      populateAdminLegalForm(_activeLegalPageKey);
      return _adminLegalDraft;
    }
  } catch (_) {}
  return null;
}

function resetCurrentLegalPageToDefault() {
  const api = getSafeLegalApi();
  if (!api || !api.DEFAULT_LEGAL_PAGES) return;
  const def = api.DEFAULT_LEGAL_PAGES[_activeLegalPageKey];
  if (!def) return;
  if (!confirm(`શું તમે '${def.title}' માટે ડિફોલ્ટ ટેમ્પલેટ લોડ કરવા માંગો છો? (પબ્લિશ કરવા 'Save & Publish' દબાવજો.)`)) return;
  const draft = ensureAdminLegalDraft();
  draft[_activeLegalPageKey] = { ...def };
  populateAdminLegalForm(_activeLegalPageKey);
  setAdminLegalBanner(`ℹ️ '${def.title}' માટે ડિફોલ્ટ ટેમ્પલેટ લોડ થયું છે — લાઇવ કરવા 'Save & Publish All 3 Pages' દબાવો.`, false);
}

async function saveLegalPagesToCloud() {
  captureActiveLegalFormIntoDraft();
  const api = getSafeLegalApi();
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    notifyMissingAdminCloudKey();
    setAdminLegalBanner("⚠️ પહેલા ઉપર Header માં Worker Admin Key (Connect Cloud Sync) કનેક્ટ કરો.", true);
    return false;
  }
  const pagesToSave = api ? api.normalizeLegalPages(_adminLegalDraft) : _adminLegalDraft;
  setAdminLegalBanner("⏳ Cloudflare Worker પર ત્રણેય Legal Pages સેવ થઈ રહ્યાં છે...", false);
  try {
    const res = await fetch(`${workerUrl}/legal/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": workerAdminKey },
      body: JSON.stringify({ pages: pagesToSave })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.status !== "ok") {
      setAdminLegalBanner(`❌ Save Error: ${json.error || `HTTP ${res.status}`}`, true);
      return false;
    }
    _adminLegalDraft = api ? api.normalizeLegalPages(json.pages || pagesToSave) : (json.pages || pagesToSave);
    try {
      localStorage.setItem((api && api.STORAGE_KEY) || "liveipo_legal_pages_config", JSON.stringify(_adminLegalDraft));
      localStorage.setItem((api && api.STORAGE_TS_KEY) || "liveipo_legal_pages_updated_at", String(json.updatedAt || Date.now()));
    } catch (_) {}
    const badge = document.getElementById("adminLegalStatusBadge");
    if (badge) {
      badge.textContent = `☁️ Cloud Published (${new Date(json.updatedAt || Date.now()).toLocaleTimeString("en-IN")})`;
      badge.style.background = "#dcfce7";
      badge.style.color = "#15803d";
      badge.style.borderColor = "#86efac";
    }
    setAdminLegalBanner("✓ Terms & Conditions, Privacy Policy અને Disclaimer ત્રણેય પેજ લાઇવ વેબસાઇટ પર અપડેટ થઈ ગયાં છે!", false);
    return true;
  } catch (err) {
    setAdminLegalBanner(`❌ Network Error: ${err.message}`, true);
    return false;
  }
}

if (typeof window !== "undefined") {
  window.initAdminLegalEditor = initAdminLegalEditor;
  window.selectAdminLegalPage = selectAdminLegalPage;
  window.onAdminLegalFieldInput = onAdminLegalFieldInput;
  window.loadLegalPagesAdminConfig = loadLegalPagesAdminConfig;
  window.resetCurrentLegalPageToDefault = resetCurrentLegalPageToDefault;
  window.saveLegalPagesToCloud = saveLegalPagesToCloud;
}

// ==========================================
// TERMS & CONDITIONS CONSENT AUDIT TRAIL & SUPPORTING PROOF CERTIFICATE
// ==========================================
const ADMIN_CONSENTS_CACHE_KEY = "liveipo_admin_terms_consents_cache";
let _activeConsentProofRecord = null;

function readAdminTermsConsentsCache() {
  try {
    const raw = localStorage.getItem(ADMIN_CONSENTS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {}
  return [];
}

function getAdminTermsConsentForEmail(email) {
  const clean = String(email || "").trim().toLowerCase();
  if (!clean) return null;
  const list = readAdminTermsConsentsCache();
  return list.find(item => item && String(item.email || "").trim().toLowerCase() === clean) || null;
}

function renderAdminTermsConsentsTable(consentsOpt) {
  const list = Array.isArray(consentsOpt) ? consentsOpt : readAdminTermsConsentsCache();
  const countEl = document.getElementById("adminConsentCountBadge");
  if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? "Proof" : "Proofs"}`;
  const tbody = document.getElementById("adminTermsConsentsTableBody");
  if (!tbody) return;
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 18px; color: #64748b; font-size: 12.5px;">No user consent records recorded yet. Once a logged-in user clicks <strong>Agree &amp; Continue</strong>, their supporting proof appears here automatically.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(rec => {
    const safeEmail = escapeHtmlAttr(rec.email || "");
    const hashShort = rec.documentHash ? `${String(rec.documentHash).slice(0, 14)}…` : "--";
    const ipCountry = `${escapeHtmlAttr(rec.ip || "unknown")}${rec.country ? ` (${escapeHtmlAttr(rec.country)})` : ""}`;
    return `
      <tr>
        <td style="font-family: ui-monospace, monospace; font-size: 11.5px; font-weight: 700; color: #1e3a8a;">${escapeHtmlAttr(rec.consentId || "--")}</td>
        <td>
          <div style="font-weight: 700; color: #0f172a; font-size: 12.5px;">${escapeHtmlAttr(rec.name || "User")}</div>
          <div style="font-size: 11px; color: #64748b;">${safeEmail} &bull; via ${escapeHtmlAttr(rec.provider || "Email")}</div>
        </td>
        <td><span style="font-size: 11px; font-weight: 700; background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; padding: 2px 7px; border-radius: 999px;">${escapeHtmlAttr(rec.version || "--")}</span></td>
        <td style="font-size: 12px; font-weight: 600; color: #0f172a; white-space: nowrap;">${escapeHtmlAttr(rec.acceptedAtIst || rec.acceptedAt || "--")}</td>
        <td style="font-size: 11.5px; color: #334155;">${ipCountry}</td>
        <td style="font-family: ui-monospace, monospace; font-size: 11px; color: #475569;" title="${escapeHtmlAttr(rec.documentHash || "")}">${escapeHtmlAttr(hashShort)}</td>
        <td>
          <button type="button" class="admin-btn-primary" style="padding: 5px 10px; font-size: 11.5px; font-weight: 700;" onclick="openConsentProofModal('${safeEmail}')">📄 View Proof</button>
        </td>
      </tr>
    `;
  }).join("");
}

async function pullTermsConsentsFromCloud(showNotify) {
  const { workerUrl, workerAdminKey } = getWorkerCredsForPayments();
  if (!workerUrl || !workerAdminKey) {
    renderAdminTermsConsentsTable();
    return [];
  }
  try {
    const res = await fetch(`${workerUrl}/terms/consents?_t=${Date.now()}`, {
      cache: "no-store",
      headers: { "x-admin-key": workerAdminKey }
    });
    if (!res.ok) return readAdminTermsConsentsCache();
    const json = await res.json();
    if (json && json.status === "ok" && Array.isArray(json.consents)) {
      localStorage.setItem(ADMIN_CONSENTS_CACHE_KEY, JSON.stringify(json.consents));
      renderAdminTermsConsentsTable(json.consents);
      renderUsersTable(getAdminUsers());
      if (showNotify && typeof showToast === "function") {
        showToast(`✓ Loaded ${json.consents.length} Terms consent proof record(s).`);
      }
      return json.consents;
    }
  } catch (_) {}
  return readAdminTermsConsentsCache();
}

function parseConsentStatementParts(rawText) {
  const clean = String(rawText || "").replace(/\s+/g, " ").trim();
  if (!clean) return { intro: "--", points: [] };
  const idx = clean.indexOf("(1)");
  if (idx === -1) return { intro: clean, points: [] };
  const intro = clean.slice(0, idx).trim();
  const rest = clean.slice(idx).trim();
  const parts = rest.split(/(?=\(\d+\)\s)/).map(p => p.trim()).filter(Boolean);
  const points = parts.map(p => p
    .replace(/^\(\d+\)\s*/, "")
    .replace(/;\s*and\s*$/i, ".")
    .replace(/;\s*$/, ".")
    .trim()
  ).filter(Boolean);
  return { intro, points };
}

function formatConsentStatementHtml(rawText) {
  const esc = s => escapeHtmlAttr(s === undefined || s === null ? "" : String(s));
  const { intro, points } = parseConsentStatementParts(rawText);
  if (points.length === 0) return `<div>${esc(intro)}</div>`;
  return `
    ${intro ? `<div class="consent-statement-intro">${esc(intro)}</div>` : ""}
    <ol class="consent-statement-list">
      ${points.map(pt => `<li>${esc(pt)}</li>`).join("")}
    </ol>
  `;
}

function formatConsentStatementPlainText(rawText) {
  const { intro, points } = parseConsentStatementParts(rawText);
  if (points.length === 0) return intro;
  const lines = [];
  if (intro) lines.push(intro);
  points.forEach((pt, i) => lines.push(`  ${i + 1}. ${pt}`));
  return lines.join("\n");
}

function buildConsentCertificateHtml(rec) {
  const esc = s => escapeHtmlAttr(s === undefined || s === null ? "" : String(s));
  return `
    <div class="consent-cert-box">
      <div class="consent-cert-banner">
        <div>
          <div style="font-size: 14.5px; font-weight: 800;">ELECTRONIC TERMS ACCEPTANCE &amp; AUDIT CERTIFICATE</div>
          <div style="font-size: 11.5px; color: #cbd5e1;">LiveIPO Options Selling Desk &bull; Server-Recorded Consent Evidence</div>
        </div>
        <div style="font-family: ui-monospace, monospace; font-size: 12px; font-weight: 800; background: rgba(255,255,255,0.16); padding: 5px 10px; border-radius: 6px;">${esc(rec.consentId || "--")}</div>
      </div>
      <div class="consent-cert-grid">
        <div class="consent-cert-field"><label>Full Name</label><div class="val">${esc(rec.name || "User")}</div></div>
        <div class="consent-cert-field"><label>Verified Account Email</label><div class="val">${esc(rec.email || "--")}</div></div>
        <div class="consent-cert-field"><label>Authentication Provider</label><div class="val">${esc(rec.provider || "Email")}</div></div>
        <div class="consent-cert-field"><label>Policy Version Accepted</label><div class="val">${esc(rec.version || "--")}</div></div>
        <div class="consent-cert-field"><label>Accepted Timestamp (IST)</label><div class="val">${esc(rec.acceptedAtIst || "--")}</div></div>
        <div class="consent-cert-field"><label>Accepted Timestamp (UTC ISO)</label><div class="val">${esc(rec.acceptedAt || "--")}</div></div>
        <div class="consent-cert-field"><label>Client IP &amp; Country</label><div class="val">${esc(rec.ip || "unknown")}${rec.country ? ` (${esc(rec.country)})` : ""}</div></div>
        <div class="consent-cert-field"><label>Acceptance URL</label><div class="val">${esc(rec.pageUrl || "--")}</div></div>
      </div>
      <div style="padding: 0 16px 6px; font-size: 10.5px; font-weight: 800; color: #64748b; text-transform: uppercase;">Browser / Device User-Agent</div>
      <div class="consent-hash-box">${esc(rec.userAgent || "--")}</div>
      <div style="padding: 0 16px 6px; font-size: 10.5px; font-weight: 800; color: #64748b; text-transform: uppercase;">Tamper-Evident SHA-256 Integrity Hash</div>
      <div class="consent-hash-box">${esc(rec.documentHash || "--")}</div>
      <div style="padding: 0 16px 6px; font-size: 10.5px; font-weight: 800; color: #991b1b; text-transform: uppercase;">Exact Declaration Agreed &amp; Submitted By User</div>
      <div class="consent-statement-box">${formatConsentStatementHtml(rec.consentStatement || "--")}</div>
    </div>
  `;
}

function openConsentProofModal(email) {
  const rec = getAdminTermsConsentForEmail(email);
  if (!rec) {
    alert("No Terms consent proof record found for this user yet.");
    return;
  }
  _activeConsentProofRecord = rec;
  const bodyEl = document.getElementById("adminConsentProofModalBody");
  if (bodyEl) bodyEl.innerHTML = buildConsentCertificateHtml(rec);
  const overlay = document.getElementById("adminConsentProofModalOverlay");
  if (overlay && overlay.classList) overlay.classList.add("active");
}

function closeConsentProofModal() {
  const overlay = document.getElementById("adminConsentProofModalOverlay");
  if (overlay && overlay.classList) overlay.classList.remove("active");
}

function formatConsentProofPlainText(rec) {
  return [
    "================================================================",
    "ELECTRONIC TERMS ACCEPTANCE & AUDIT CERTIFICATE",
    "LiveIPO Options Selling Desk",
    "================================================================",
    `Consent Reference ID : ${rec.consentId || "--"}`,
    `Full Name            : ${rec.name || "User"}`,
    `Verified Email       : ${rec.email || "--"}`,
    `Login Provider       : ${rec.provider || "Email"}`,
    `Policy Version       : ${rec.version || "--"}`,
    `Accepted (IST)       : ${rec.acceptedAtIst || "--"}`,
    `Accepted (UTC ISO)   : ${rec.acceptedAt || "--"}`,
    `IP Address / Country : ${rec.ip || "unknown"}${rec.country ? ` (${rec.country})` : ""}`,
    `Portal URL           : ${rec.pageUrl || "--"}`,
    `Browser / Device     : ${rec.userAgent || "--"}`,
    `SHA-256 Hash         : ${rec.documentHash || "--"}`,
    "----------------------------------------------------------------",
    "EXACT DECLARATION AGREED & SUBMITTED BY USER:",
    formatConsentStatementPlainText(rec.consentStatement || "--"),
    "----------------------------------------------------------------",
    "Generated from server-verified Cloudflare KV audit log."
  ].join("\n");
}

function downloadCurrentConsentProofTxt() {
  if (!_activeConsentProofRecord) return;
  const txt = formatConsentProofPlainText(_activeConsentProofRecord);
  const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${_activeConsentProofRecord.consentId || "consent-proof"}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function printCurrentConsentProof() {
  if (!_activeConsentProofRecord) return;
  const w = window.open("", "_blank", "width=820,height=720");
  if (!w) {
    alert("Popup blocked — please allow popups to print or save PDF.");
    return;
  }
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${escapeHtmlAttr(_activeConsentProofRecord.consentId || "Consent Proof")}</title><style>body{font-family:Inter,Arial,sans-serif;padding:24px;color:#0f172a;} .consent-cert-box{border:1.5px solid #94a3b8;border-radius:10px;overflow:hidden;} .consent-cert-banner{background:#0f172a;color:#fff;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;} .consent-cert-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:16px;} .consent-cert-field{border:1px solid #cbd5e1;border-radius:6px;padding:8px 10px;} .consent-cert-field label{display:block;font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;} .consent-cert-field .val{font-size:12.5px;font-weight:700;margin-top:2px;word-break:break-word;} .consent-hash-box{margin:0 16px 12px;padding:8px 10px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:6px;font-family:monospace;font-size:11px;word-break:break-all;} .consent-statement-box{margin:0 16px 16px;padding:10px 12px;border:1px solid #fca5a5;border-left:3px solid #dc2626;border-radius:6px;font-size:12px;line-height:1.55;} .consent-statement-intro{font-weight:700;margin-bottom:6px;} .consent-statement-list{margin:0;padding-left:18px;} .consent-statement-list li{margin-bottom:5px;}</style></head><body>${buildConsentCertificateHtml(_activeConsentProofRecord)}<script>window.onload=function(){window.print();};</script></body></html>`);
  w.document.close();
}

function exportTermsConsentsCsv() {
  const list = readAdminTermsConsentsCache();
  if (list.length === 0) {
    alert("No Terms consent records available to export yet.");
    return;
  }
  const csvEsc = v => `"${String(v === undefined || v === null ? "" : v).replace(/"/g, '""')}"`;
  const rows = [
    ["Consent ID", "Name", "Email", "Provider", "Policy Version", "Accepted IST", "Accepted UTC", "IP", "Country", "SHA-256 Hash", "User-Agent", "URL"].map(csvEsc).join(",")
  ];
  list.forEach(r => {
    rows.push([
      r.consentId, r.name, r.email, r.provider, r.version,
      r.acceptedAtIst, r.acceptedAt, r.ip, r.country, r.documentHash, r.userAgent, r.pageUrl
    ].map(csvEsc).join(","));
  });
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "LiveIPO-Terms-Consent-Audit-Log.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

if (typeof window !== "undefined") {
  window.getAdminTermsConsentForEmail = getAdminTermsConsentForEmail;
  window.renderAdminTermsConsentsTable = renderAdminTermsConsentsTable;
  window.pullTermsConsentsFromCloud = pullTermsConsentsFromCloud;
  window.formatConsentStatementHtml = formatConsentStatementHtml;
  window.formatConsentStatementPlainText = formatConsentStatementPlainText;
  window.openConsentProofModal = openConsentProofModal;
  window.closeConsentProofModal = closeConsentProofModal;
  window.downloadCurrentConsentProofTxt = downloadCurrentConsentProofTxt;
  window.printCurrentConsentProof = printCurrentConsentProof;
  window.exportTermsConsentsCsv = exportTermsConsentsCsv;
}
