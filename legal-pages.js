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
      subtitle: "Legally binding agreement governing access to LiveIPO Options Selling Desk, mandatory non-SEBI disclosures, user risk assumption, waiver of liability, and indemnification.",
      effectiveDate: "December 26, 2026",
      contactEmail: "mehul2687@gmail.com",
      content: [
        "By accessing, browsing, registering on, or continuing to use **LiveIPO Options Selling Desk** (https://mehul26587.github.io/option-selling/), including its analytics tools, payoff visualizers, historical logs, subscription services, and connected Telegram bot/channel (collectively, the \"**Platform**\"), you (the \"**User**\") enter into a legally binding agreement with the Platform and its operators (collectively, the \"**Operators**\"). If you do not unconditionally agree to every term below, you must **immediately discontinue access** and exit the Platform.",
        "",
        "## 1. Non-SEBI Registered Status & No Advisory Relationship",
        "- The Platform and its Operators are **NOT registered with the Securities and Exchange Board of India (SEBI)** as an Investment Adviser (IA), Research Analyst (RA), Portfolio Manager, Merchant Banker, Investment Manager, or Stock Broker under the SEBI Act, 1992 or any rules/regulations framed thereunder.",
        "- Nothing published, displayed, calculated, or transmitted through the Platform or any connected Telegram channel constitutes personalized investment advice, a formal research report, a buy/sell/hold recommendation, a solicitation, or an offer to deal in any securities, futures, or options.",
        "- No fiduciary, advisory, agency, or broker-client relationship is created by accessing the Platform or subscribing to any feature.",
        "",
        "## 2. Strictly Educational & Learning Purpose Only (No Real Trading Connection)",
        "- The Platform is intended **solely and exclusively for educational, learning, informational, academic, and analytical/simulated study purposes**.",
        "- The Platform has **no connection whatsoever with real-money trading, live brokerage execution, order routing, Demat operations, or client fund management**. All market quotes displayed via read-only data APIs are strictly informational and never execute, modify, or transmit any order in any brokerage account.",
        "",
        "## 3. Sole & Exclusive Responsibility for Profit, Loss & Trading Decisions",
        "- Any decision by the User to enter, modify, hedge, or exit any trade in real financial markets is made **entirely at the User's own independent discretion, judgment, and sole risk**.",
        "- **100% of any profit, financial gain, trading loss, capital erosion, drawdown, margin penalty, exchange charge, tax liability, or consequential loss** arising directly or indirectly from any action taken after viewing the Platform or Telegram content shall be the **sole and exclusive responsibility of the User**. The Operators neither share in your profits nor bear any responsibility for your losses.",
        "",
        "## 4. \"AS IS\" Disclaimer & No Warranties",
        "- The Platform, all analytical models, payoff graphs, Greeks, option chain figures, historical logs, and notifications are provided on an **\"AS IS\" and \"AS AVAILABLE\"** basis without warranties of any kind, whether express, implied, or statutory — including but not limited to accuracy, completeness, timeliness, merchantability, fitness for a particular purpose, or uninterrupted availability.",
        "- Past historical records, simulated figures, or educational illustrations do **not** represent guaranteed, assured, or probable future outcomes.",
        "",
        "## 5. Limitation of Liability, Waiver & Release of Claims",
        "- **To the fullest extent permitted by applicable law**, the User hereby **irrevocably waives, releases, and discharges** the Platform, its Operators, owners, administrators, developers, and affiliates from any and all civil claims, demands, complaints, compensation requests, damages, losses (direct, indirect, incidental, special, punitive, or consequential), lost profits, or causes of action arising out of or relating to the User's access to, use of, inability to use, or reliance upon any content, tool, alert, or study published on the Platform.",
        "- The User expressly covenants and agrees not to assert any civil claim or monetary demand against the Operators on account of personal trading losses, market volatility, data delays, slippage, technical outages, or independent trading decisions made by the User.",
        "- *(Statutory Notice: Nothing in these Terms seeks to exclude or restrict any non-waivable statutory right or regulatory jurisdiction expressly mandated by applicable law.)*",
        "",
        "## 6. Indemnification & Hold Harmless",
        "- The User agrees to **indemnify, defend, and hold harmless** the Platform, its Operators, owners, administrators, and affiliates from and against any and all claims, liabilities, damages, penalties, losses, costs, and expenses (including reasonable legal and attorney fees) arising out of or resulting from: (a) the User's independent trading or financial decisions; (b) the User's breach of these Terms, Privacy Policy, or Disclaimer; (c) unauthorized sharing, copying, or commercial redistribution of Platform content or private Telegram links; or (d) any violation of applicable laws or third-party rights by the User.",
        "",
        "## 7. Account Registration & Security",
        "- You may sign in using Google Identity Services, Apple / iCloud email, or standard email/password registration.",
        "- You are solely responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your registered email ID.",
        "- Subscriptions, personal execution logs, and Telegram invite rights are bound strictly to your verified email account and may not be shared, transferred, or resold.",
        "",
        "## 8. Subscriptions, UPI QR / UTR Verification & Activation",
        "- Paid plan fees and validity durations (as listed under Plan & Pricing) are submitted via dynamic UPI QR / UTR reference and optional payment screenshot proof solely for administrative verification.",
        "- Access unlocks strictly after verification. Plan validity is computed in Indian Standard Time (IST); renewals extend from your active expiry date or from approval date if expired.",
        "",
        "## 9. Private Telegram Channel & Single-Use Invite Policy",
        "- Eligible subscribers may receive a personal, single-use revocable invite link bound to their verified email account.",
        "- Forwarding, leaking, screen-recording for resale, or redistributing private invite links or subscriber-only content is strictly prohibited and may result in immediate removal and permanent termination without refund.",
        "- Upon subscription expiry or revocation, channel access is automatically removed until renewed.",
        "",
        "## 10. Automated Notifications & Third-Party Dependencies",
        "- Opted-in alerts, reminders, and platform feeds rely on third-party infrastructure (GitHub Pages, Cloudflare Workers/KV, Google Identity Services, Telegram Bot API, email providers, and read-only Upstox market data APIs) and are delivered on a best-effort basis without uptime guarantees.",
        "",
        "## 11. Refund & Cancellation Policy",
        "- Because digital access to analytical tools, educational studies, and private portal/channel features is provided immediately upon activation, payments are **non-refundable** once activated. Duplicate payments or verified billing errors will be reviewed upon emailing the transaction reference and invoice ID.",
        "",
        "## 12. Intellectual Property",
        "All portal layouts, payoff chart engines, shareable analytics cards, strategy templates, branding, and compiled logs remain the exclusive intellectual property of LiveIPO Options Selling Desk. Unauthorized copying, scraping, or redistribution is strictly prohibited.",
        "",
        "## 13. Severability, Waiver & Modification",
        "- If any provision of these Terms is held invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall remain in full force and effect.",
        "- We reserve the right to amend these Terms at any time; updated versions take effect upon publication and may require renewed electronic acceptance before continued access.",
        "",
        "## 14. Governing Law, Dispute Resolution & Exclusive Jurisdiction",
        "- These Terms are governed by and construed in accordance with the **laws of India**.",
        "- Before initiating any formal legal proceeding, the User agrees to first notify the Operators in writing at mehul2687@gmail.com to seek good-faith amicable resolution within thirty (30) days.",
        "- Subject to applicable mandatory law, any unresolved dispute arising out of or relating to the Platform shall be subject to the **exclusive jurisdiction of the competent courts in Gujarat, India**.",
        "",
        "## 15. Contact Information",
        "For billing, subscription verification, or policy notices, contact mehul2687@gmail.com."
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
      subtitle: "Mandatory Non-SEBI disclosure, strictly educational/learning-only notice, full P&L risk assumption, waiver of liability, and indemnification.",
      effectiveDate: "December 26, 2026",
      contactEmail: "mehul2687@gmail.com",
      content: [
        "Please read this **Disclaimer & Risk Disclosure** carefully before clicking \"Agree\" or relying on any market figure, payoff chart, strategy breakdown, Telegram notification, or analytical study displayed on **LiveIPO Options Selling Desk** (https://mehul26587.github.io/option-selling/).",
        "",
        "## 1. NOT a SEBI-Registered Advisor, Analyst, or Broker",
        "- LiveIPO Options Selling Desk, its owners, operators, administrators, and contributors are **NOT registered with the Securities and Exchange Board of India (SEBI)** as an Investment Adviser (IA), Research Analyst (RA), Portfolio Manager, Merchant Banker, or Stock Broker.",
        "- All content displayed on this website and any connected Telegram channel is strictly for **educational, learning, informational, and analytical study purposes ONLY** and must never be construed as investment advice, a research report, a buy/sell/hold recommendation, or a solicitation to trade in securities or derivatives.",
        "",
        "## 2. No Connection With Real Trading or Order Execution",
        "- This Platform is **NOT** a brokerage portal, trading terminal, Demat interface, or order-execution system and has **no direct or indirect connection with real-money trading**.",
        "- Market data shown through read-only APIs is purely illustrative/analytical and never executes trades in any user account.",
        "",
        "## 3. Substantial Risk in Futures & Options (F&O) & 100% User Responsibility",
        "- Futures, Options, and option-selling strategies (especially multi-leg or ratio spreads) carry an **extremely high degree of financial risk** and can result in **substantial or theoretically unlimited loss**, sudden gap-up/gap-down moves, volatility spikes, illiquidity, and exchange margin penalties.",
        "- If you independently choose to place any trade in the live securities market, **100% of any resulting profit, loss, drawdown, brokerage, STT, GST, tax, or penalty is strictly, solely, and exclusively YOUR OWN responsibility**.",
        "",
        "## 4. Analytical Models, Payoff Graphs & Theoretical Data Limitations",
        "- Payoff curves, Profit/Loss zones, Breakeven points, POP estimates, Reward/Risk ratios, Greeks (Delta/Theta/Gamma/Vega), Capital Needed estimates, ROI metrics, and Day-by-Day activity logs are theoretical/mathematical approximations based on snapshot quotes.",
        "- Actual real-market fills, slippage, taxes, charges, and broker margin requirements can differ materially from values shown on this portal or shared PNG cards. Always verify live prices and margins directly with your SEBI-registered broker.",
        "",
        "## 5. No Guaranteed Returns & Past Performance Notice",
        "Historical logs, closed P&L summaries, win-rate metrics, and illustrative studies are **NOT indicative of future results**. No express or implied representation, assurance, or guarantee of any fixed, assured, consistent, or minimum return is made.",
        "",
        "## 6. Waiver, Release of Liability & No-Claim Covenant",
        "- **To the fullest extent permitted by applicable law**, by using this Platform you unconditionally **waive, release, and discharge** the Platform and its Operators from any and all civil liability, claims, demands, complaints, compensation actions, or proceedings arising out of your independent market trades, financial losses, reliance on portal data, delays, or technical outages.",
        "- You further agree to **indemnify and hold harmless** the Platform and its Operators from any losses, damages, costs, or legal expenses arising from your violation of these Terms or unauthorized reliance/redistribution of Platform content.",
        "- *(Statutory Notice: Nothing herein purports to waive any non-waivable statutory right or regulatory jurisdiction under applicable Indian law.)*",
        "",
        "## 7. Consult a SEBI-Registered Professional",
        "Every user bears sole responsibility for their financial, legal, and tax decisions. Always consult a **SEBI-registered Investment Adviser**, certified financial planner, or qualified tax/legal advisor before engaging in live derivatives trading.",
        "",
        "## 8. Third-Party Feeds, Telegram Alerts & External Links",
        "Read-only market quotes (including Upstox Analytics API), Telegram messages, and external links depend on third-party infrastructure and may suffer delays, stale values, or downtime without notice.",
        "",
        "## 9. Binding Acknowledgment & Contact",
        "By checking the acceptance box and proceeding into the Platform, you irrevocably acknowledge that you have read, understood, and accepted this Disclaimer & Risk Disclosure in full. Contact: mehul2687@gmail.com."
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
