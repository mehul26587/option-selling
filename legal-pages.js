/**
 * LiveIPO Options Selling Desk — Shared Legal Pages Content & Safe Renderer
 * Powers terms.html, privacy.html, disclaimer.html, and Admin Legal Pages Editor.
 * All edits published from Admin sync via Cloudflare Worker KV (/legal/sync -> /legal/get).
 */
(function (root) {
  const WORKER_URL = "https://optionselling.mehul26587.workers.dev";
  const STORAGE_KEY = "liveipo_legal_pages_config";
  const STORAGE_TS_KEY = "liveipo_legal_pages_updated_at";
  const ALLOWED_KEYS = ["terms", "privacy", "disclaimer"];

  const DEFAULT_LEGAL_PAGES = {
    terms: {
      title: "Terms & Conditions",
      subtitle: "Rules governing access to LiveIPO Options Selling Desk, subscriptions, analytics tools, and private Telegram alerts.",
      effectiveDate: "December 21, 2026",
      contactEmail: "mehul2687@gmail.com",
      content: [
        "By accessing or using **LiveIPO Options Selling Desk** (https://mehul26587.github.io/option-selling/), including our analytics portal, option chain viewer, subscription features, and connected Telegram bot/channel services, you agree to be bound by these Terms & Conditions, our Privacy Policy, and our Disclaimer.",
        "",
        "## 1. Acceptance of Terms",
        "These Terms constitute a binding agreement between you (the user or subscriber) and LiveIPO Options Selling Desk. If you do not agree with any portion of these Terms, please discontinue using the portal and associated Telegram services immediately.",
        "",
        "## 2. Educational & Analytical Scope",
        "- The platform provides option chain views, multi-strike payoff graphs, theoretical Greeks, historical trade logs, and educational market study material.",
        "- We are **not** a stock broker, trading terminal, or order-execution platform. All live market feeds displayed on the site are strictly read-only and never place orders in any user brokerage account.",
        "",
        "## 3. Account Registration & Security",
        "- You may sign in using Google Identity Services, Apple / iCloud email, or standard email/password registration.",
        "- You are solely responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your registered email ID.",
        "- Subscriptions, trade execution logs, and Telegram invite rights are tied strictly to your verified email account and may not be shared or transferred.",
        "",
        "## 4. Subscriptions, UPI QR / UTR Verification & Activation",
        "- Paid subscription plans (pricing and validity duration as displayed under Plan & Pricing) are submitted via dynamic UPI QR / UTR reference and optional payment screenshot proof.",
        "- Access unlocks strictly after administrative verification of the submitted payment reference.",
        "- Plan durations are calculated in Indian Standard Time (IST). Renewal extends validity from your active expiry date or from the approval date if your prior plan has already expired.",
        "",
        "## 5. Private Telegram Channel & Single-Use Invite Policy",
        "- Active paid subscribers may receive a personal, single-use revocable invite link to join the Private Premium Telegram Channel.",
        "- Each invite link is verified automatically against your active email-bound subscription and is revoked immediately after use.",
        "- Sharing, forwarding, reselling, or leaking private invite links, live trade signals, or subscriber-only screenshots is strictly prohibited and may result in immediate removal and permanent suspension without refund.",
        "- Upon subscription expiry (or revocation), channel membership is automatically removed by our lifecycle system until you renew.",
        "",
        "## 6. Automated Notifications & Bot Alerts",
        "- If you opt in by tapping the welcome alert button or starting our Telegram bot, you may receive automated pre-expiry reminders (7 days and 1 day before expiry) and membership status updates.",
        "- Notification delivery depends on third-party infrastructure (Telegram, email providers, and network availability) and is provided on a best-effort basis.",
        "",
        "## 7. Refund & Cancellation Policy",
        "- Because digital access to live analytical signals, payoff studies, and private Telegram alerts is delivered immediately upon verification, subscription payments are generally **non-refundable** once activated.",
        "- Duplicate payments or verified billing errors will be reviewed upon emailing the transaction reference and invoice ID to our support contact.",
        "",
        "## 8. Intellectual Property",
        "All portal layouts, payoff chart visuals, shareable trade analytics cards, strategy templates, branding, and compiled historical logs belong to LiveIPO Options Selling Desk. Unauthorized copying, redistribution, scraping, or commercial resale without written permission is prohibited.",
        "",
        "## 9. Third-Party Services & Availability",
        "Our platform relies on external infrastructure including GitHub Pages, Cloudflare Workers/KV, Google Identity Services, Telegram Bot API, and read-only Upstox market data APIs. We do not guarantee uninterrupted uptime or real-time accuracy during exchange, broker, or provider outages.",
        "",
        "## 10. Limitation of Liability",
        "To the maximum extent permitted by applicable law, LiveIPO Options Selling Desk and its operators shall not be liable for any direct, indirect, incidental, or consequential financial or trading losses, missed opportunities, data delays, or damages arising from reliance on portal analytics or alerts.",
        "",
        "## 11. Modifications to Terms",
        "We reserve the right to update or modify these Terms at any time directly from our administrative console. Continued use of the platform after updates are published indicates your acceptance of the revised Terms.",
        "",
        "## 12. Governing Law & Jurisdiction",
        "These Terms are governed by the laws of **India**. Any disputes arising out of or relating to the use of this platform shall be subject to the exclusive jurisdiction of the competent courts in **Gujarat, India**.",
        "",
        "## 13. Contact Information",
        "For billing, subscription verification, or policy questions, contact mehul2687@gmail.com."
      ].join("\n")
    },
    privacy: {
      title: "Privacy Policy",
      subtitle: "How LiveIPO Options Selling Desk collects, protects, uses, and manages your account, subscription, and Telegram data.",
      effectiveDate: "December 21, 2026",
      contactEmail: "mehul2687@gmail.com",
      content: [
        "LiveIPO Options Selling Desk (\"we\", \"our\", or \"us\") operates the web portal at https://mehul26587.github.io/option-selling/ along with its connected Cloudflare Worker backend and Telegram bot automation. This Privacy Policy explains how we handle personal information responsibly.",
        "",
        "## 1. Information We Collect",
        "- **Account & Identity Data:** Name, email address, login provider label (Google / Apple / Email), and optional profile avatar URL when you register or sign in.",
        "- **Authentication Data:** For email/password accounts, passwords are stored as salted/hashed values rather than plaintext. Session state is stored per user in your browser.",
        "- **Subscription & Payment Proof Data:** Selected plan name/ID, invoice ID, subscription start/expiry dates, amount, user-submitted UPI UTR/reference numbers, and optional payment confirmation screenshots solely for verifying membership.",
        "- **Telegram Membership Data:** When you click a single-use invite link or start our Telegram bot, we record your Telegram User ID, public username/first name (if available), private bot chat ID (only to send opted-in expiry reminders), join status, and reminder delivery flags.",
        "- **Portal Activity Preferences:** Optional trade execution flags you mark inside the portal (Executed vs Not Executed) linked to your email ID so your personal P&L view syncs cleanly across devices.",
        "",
        "## 2. Information We Do NOT Collect",
        "- We **never** collect visitors' or subscribers' stockbroker passwords, MPINs, Demat credentials, order-execution tokens, debit/credit card numbers, CVVs, or bank account passwords.",
        "- Our market data connection is strictly read-only for public option chain quotes, open interest, and Greeks.",
        "",
        "## 3. How We Use Your Information",
        "- Authenticate your account and isolate your personal dashboard, trade history flags, and subscription status.",
        "- Verify UPI subscription payments and activate or extend access accurately.",
        "- Generate, validate, and auto-revoke single-use private Telegram Channel invite links and manage membership upon plan expiry.",
        "- Deliver opted-in 7-day and 1-day pre-expiry renewal reminders and administrative support emails.",
        "- Maintain audit logs, prevent invite link abuse, and improve platform reliability.",
        "",
        "## 4. Google User Data Disclosure",
        "Basic profile details received through Google Identity Services (name, email address, profile avatar) are used solely to sign you in and associate your subscription with your email. We do **not** sell, rent, advertise against, or transfer Google user data to unrelated third parties.",
        "",
        "## 5. Third-Party Services & Infrastructure",
        "To deliver portal functionality, limited technical data is processed securely by trusted service providers:",
        "- **GitHub Pages** for hosting frontend web files over HTTPS.",
        "- **Cloudflare Workers & KV Storage** for API routing, encrypted HTTPS transport, subscription verification, and configuration storage.",
        "- **Google Identity Services** for optional Google Sign-In.",
        "- **Telegram Bot API** for channel invite verification, trade screenshot delivery, and opted-in reminders.",
        "- **Upstox Read-Only Analytics API** solely for fetching market option chain quotes (no personal user data is sent to Upstox).",
        "- **EmailJS / Gmail** (when configured) solely for sending payment confirmation notices.",
        "",
        "## 6. Browser Storage & Cookies",
        "We use browser `localStorage` and session mechanisms to preserve your signed-in state, theme/table view preferences, and cached portal data for fast loading. We do not deploy third-party advertising tracking pixels.",
        "",
        "## 7. Data Security & Retention",
        "All communication between your browser, Cloudflare Worker, Telegram API, and third-party services runs over HTTPS. Administrative APIs require authenticated server-side secrets. We retain subscription and invoice records only as long as reasonably required for account access, dispute resolution, and applicable compliance.",
        "",
        "## 8. Your Rights & Data Deletion Requests",
        "You may sign out anytime using the portal Logout button. To request correction, export, revocation of Telegram access, or deletion of your account data stored in our cloud KV records, email us from your registered email address at mehul2687@gmail.com.",
        "",
        "## 9. Age Eligibility",
        "LiveIPO Options Selling Desk is intended strictly for individuals aged **18 years or older** who understand financial market risks.",
        "",
        "## 10. Policy Updates & Contact",
        "We may update this Privacy Policy as features evolve. Material updates will be reflected on this page along with the revised Effective Date. For privacy inquiries, contact mehul2687@gmail.com."
      ].join("\n")
    },
    disclaimer: {
      title: "Disclaimer & Risk Disclosure",
      subtitle: "Important SEBI non-advisory notice, F&O / option selling risk disclosure, and analytical data limitations.",
      effectiveDate: "December 21, 2026",
      contactEmail: "mehul2687@gmail.com",
      content: [
        "Please read this Disclaimer carefully before relying on any market data, payoff chart, strategy breakdown, Telegram notification, or trade study published on **LiveIPO Options Selling Desk** (https://mehul26587.github.io/option-selling/).",
        "",
        "## 1. Not a SEBI-Registered Advisor or Broker",
        "LiveIPO Options Selling Desk and its operators are **not** SEBI-registered Investment Advisers (IA), Research Analysts (RA), Portfolio Managers, Merchant Bankers, or Stock Brokers. All content published on this website and its connected Telegram channels is strictly for **educational, informational, and analytical study purposes only** and must never be treated as personalized investment advice, a buy/sell recommendation, or a solicitation to trade.",
        "",
        "## 2. Substantial Risk in Futures & Options (F&O)",
        "- Derivatives trading and option selling (especially multi-leg or ratio spreads) involve a **very high degree of financial risk** and are not suitable for all investors.",
        "- Unhedged or ratio short option positions carry the potential for **substantial or theoretically unlimited loss**, sudden gap-up/gap-down moves, extreme volatility spikes, illiquidity, and exchange margin calls.",
        "- You can lose more than your initial margin or total trading capital. Only participate in F&O markets with risk capital you can afford to lose.",
        "",
        "## 3. Analytical Models, Payoff Graphs & Theoretical Greeks",
        "- Payoff charts, Profit/Loss zones, Breakeven levels, Probability of Profit (POP), Reward/Risk ratios, Delta/Theta/Gamma/Vega Greeks, Capital Needed estimates, ROI figures, and Day-by-Day activity logs are generated using mathematical pricing approximations (such as Black-Scholes style estimates) and snapshot market data.",
        "- Actual live execution prices, brokerage charges, STT, GST, exchange transaction fees, stamp duty, slippage, and broker margin requirements will differ materially from simulated values shown on the portal or shared PNG cards.",
        "",
        "## 4. Market Data Feed Accuracy & Read-Only Display",
        "Option chain prices, open interest, and spot levels are sourced from read-only third-party market data feeds (including Upstox Analytics API). Delays, caching intervals, stale quotes, or API interruptions may occur. Always verify live prices, strikes, expiry dates, and margin requirements directly inside your own SEBI-registered broker terminal before placing any trade.",
        "",
        "## 5. No Guaranteed Returns & Past Performance",
        "Historical trade logs, closed P&L summaries, win-rate percentages, and illustrative backtests are **not** indicative of future performance. We make no representation, warranty, or guarantee of any fixed, assured, or minimum profit from using this portal or Telegram channel.",
        "",
        "## 6. Independent Judgment & Professional Advice",
        "Every user bears sole responsibility for their own financial, tax, and trading decisions. Before acting on any market strategy or educational study, please consult your **SEBI-registered Investment Adviser**, certified financial planner, or qualified tax advisor.",
        "",
        "## 7. Telegram Alerts & External Links",
        "Automated Telegram screenshots, trade updates, and expiry reminders depend on third-party networks and may experience delays or non-delivery. Links to external sites (if any) are provided solely for convenience; we do not endorse or assume responsibility for third-party content.",
        "",
        "## 8. Limitation of Liability",
        "Under no circumstances shall LiveIPO Options Selling Desk or its operators be held responsible or liable for any trading loss, capital depletion, missed hedge, technical glitch, or decision made by you based on information viewed on this platform or Telegram channel.",
        "",
        "## 9. Acceptance & Contact",
        "By continuing to browse this portal or subscribe to our educational tools, you acknowledge that you have read and understood this Disclaimer in full. For clarifications, contact mehul2687@gmail.com."
      ].join("\n")
    }
  };

  function escapeLegalHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineLegalText(rawLine) {
    let html = escapeLegalHtml(rawLine);
    html = html.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`\n]+)`/g, "<code style=\"background:#f1f5f9;padding:1px 5px;border-radius:4px;font-size:12.5px;\">$1</code>");
    html = html.replace(/(https?:\/\/[^\s<)]+)/g, function (match) {
      const clean = match.replace(/[.,;:]$/, "");
      const trail = match.slice(clean.length);
      return `<a href="${clean}" target="_blank" rel="noopener noreferrer">${clean}</a>${trail}`;
    });
    html = html.replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(?![^<]*<\/a>)/g, '<a href="mailto:$1">$1</a>');
    return html;
  }

  function renderLegalContentHtml(rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;
    let paraLines = [];

    const flushPara = () => {
      if (paraLines.length === 0) return;
      out.push(`<p>${paraLines.map(formatInlineLegalText).join("<br>")}</p>`);
      paraLines = [];
    };
    const closeList = () => {
      if (!inList) return;
      out.push("</ul>");
      inList = false;
    };

    lines.forEach(raw => {
      const line = raw.trim();
      if (!line) {
        flushPara();
        closeList();
        return;
      }
      if (line.startsWith("### ")) {
        flushPara();
        closeList();
        out.push(`<h3>${formatInlineLegalText(line.slice(4))}</h3>`);
        return;
      }
      if (line.startsWith("## ")) {
        flushPara();
        closeList();
        out.push(`<h2>${formatInlineLegalText(line.slice(3))}</h2>`);
        return;
      }
      if (line.startsWith("- ") || line.startsWith("• ")) {
        flushPara();
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        out.push(`<li>${formatInlineLegalText(line.slice(2))}</li>`);
        return;
      }
      closeList();
      paraLines.push(line);
    });

    flushPara();
    closeList();
    return out.join("\n");
  }

  function normalizeLegalPages(rawPages) {
    const src = rawPages && typeof rawPages === "object" ? rawPages : {};
    const result = {};
    ALLOWED_KEYS.forEach(k => {
      const def = DEFAULT_LEGAL_PAGES[k];
      const item = src[k] && typeof src[k] === "object" ? src[k] : {};
      result[k] = {
        title: String(item.title || "").trim() || def.title,
        subtitle: String(item.subtitle || "").trim() || def.subtitle,
        effectiveDate: String(item.effectiveDate || "").trim() || def.effectiveDate,
        contactEmail: String(item.contactEmail || "").trim() || def.contactEmail,
        content: String(item.content || "").trim() ? String(item.content) : def.content
      };
    });
    return result;
  }

  function readCachedLegalPages() {
    try {
      const raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function writeCachedLegalPages(pages, updatedAt) {
    try {
      if (!root.localStorage) return;
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
      if (updatedAt) root.localStorage.setItem(STORAGE_TS_KEY, String(updatedAt));
    } catch (_) {}
  }

  function applyLegalPageToDom(pageKey, pagesObj, updatedAt) {
    if (typeof document === "undefined") return;
    const normalized = normalizeLegalPages(pagesObj);
    const page = normalized[pageKey] || normalized.terms;

    document.title = `${page.title} - LiveIPO Options`;
    const titleEl = document.getElementById("legalPageTitle");
    const subEl = document.getElementById("legalPageSubtitle");
    const dateEl = document.getElementById("legalPageMetaDate");
    const syncEl = document.getElementById("legalPageSyncBadge");
    const contentEl = document.getElementById("legalPageBody");
    const contactEl = document.getElementById("legalPageContactBox");

    if (titleEl) titleEl.textContent = page.title;
    if (subEl) subEl.textContent = page.subtitle;
    if (dateEl) dateEl.textContent = `Effective Date: ${page.effectiveDate} • LiveIPO Options Selling Desk`;
    if (syncEl) {
      if (updatedAt && Number(updatedAt) > 0) {
        const dt = new Date(Number(updatedAt));
        syncEl.textContent = `Live Policy • Updated ${dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}`;
      } else {
        syncEl.textContent = "Standard Policy";
      }
    }
    if (contentEl) contentEl.innerHTML = renderLegalContentHtml(page.content);
    if (contactEl) {
      const safeEmail = escapeLegalHtml(page.contactEmail || "mehul2687@gmail.com");
      contactEl.innerHTML = `<span>Questions about this policy? Email <a href="mailto:${safeEmail}">${safeEmail}</a></span><span>LiveIPO Options Selling Desk</span>`;
    }
    document.querySelectorAll(".legal-nav-pill").forEach(pill => {
      pill.classList.toggle("active", pill.getAttribute("data-legal-page") === pageKey);
    });
  }

  async function initLegalPage(pageKey) {
    const key = ALLOWED_KEYS.includes(pageKey) ? pageKey : "terms";
    const cached = readCachedLegalPages();
    const cachedTs = (root.localStorage && Number(root.localStorage.getItem(STORAGE_TS_KEY) || 0)) || 0;
    applyLegalPageToDom(key, cached || DEFAULT_LEGAL_PAGES, cachedTs);

    if (typeof fetch !== "function") return;
    try {
      const res = await fetch(`${WORKER_URL}/legal/get?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.status === "ok" && json.pages && typeof json.pages === "object") {
        const merged = normalizeLegalPages(json.pages);
        writeCachedLegalPages(merged, json.updatedAt || Date.now());
        applyLegalPageToDom(key, merged, json.updatedAt || 0);
      }
    } catch (_) {
      // Keep default/cached policy displayed seamlessly when offline
    }
  }

  const api = {
    WORKER_URL,
    STORAGE_KEY,
    STORAGE_TS_KEY,
    ALLOWED_KEYS,
    DEFAULT_LEGAL_PAGES,
    escapeLegalHtml,
    renderLegalContentHtml,
    normalizeLegalPages,
    applyLegalPageToDom,
    initLegalPage
  };

  root.LiveIPOLegal = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
