/**
 * CricSev — Shared Header, Footer, Interactive Widgets & Config Binding
 * ---------------------------------------------------------------------
 * Automatically injects consistent 65px header + 4-column footer across all
 * pages and binds ready slots for APK download, Video embeds & Social links.
 */
(function () {
  const cfg = window.CRICSEV_CONFIG || {};
  const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("cs-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "cs-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }
  window.cricsevToast = showToast;

  // Header template (65px white sticky bar matching reference layout)
  const headerHTML = `
    <div class="header-inner">
      <a class="brand-logo" href="index.html" aria-label="CricSev Home">
        <img src="assets/images/logo.svg" alt="CricSev Logo" width="38" height="38">
        <span class="brand-wordmark">cric<span class="accent">sev</span><sup>™</sup></span>
      </a>

      <nav class="header-nav" aria-label="Primary navigation">
        <div class="nav-item">
          <button class="nav-link ${["live-matches.html","tournaments.html","associations.html"].includes(page) ? "active" : ""}" type="button">
            Live scores <svg class="nav-caret" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-link ${page==="live-matches.html"?"active":""}" href="live-matches.html">Matches</a>
            <a class="dropdown-link ${page==="tournaments.html"?"active":""}" href="tournaments.html">Tournaments</a>
            <a class="dropdown-link ${page==="associations.html"?"active":""}" href="associations.html">Associations</a>
          </div>
        </div>

        <div class="nav-item">
          <button class="nav-link ${["community.html","looking-for.html"].includes(page) ? "active" : ""}" type="button">
            Network <svg class="nav-caret" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-link ${page==="community.html"?"active":""}" href="community.html">Community</a>
            <a class="dropdown-link ${page==="looking-for.html"?"active":""}" href="looking-for.html">Looking</a>
          </div>
        </div>

        <div class="nav-item">
          <button class="nav-link ${["pro.html","capture.html","score-ticker-overlay.html","live-stream.html","white-label-app.html","your-web.html","super-sponsor.html"].includes(page) ? "active" : ""}" type="button">
            Add ons <svg class="nav-caret" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-link ${page==="pro.html"?"active":""}" href="pro.html">CricSev PRO</a>
            <div class="dropdown-sub">
              <a class="dropdown-link" href="live-stream.html">Go Live <span>&#9656;</span></a>
              <div class="dropdown-submenu">
                <a class="dropdown-link ${page==="capture.html"?"active":""}" href="capture.html">CricSev capture</a>
                <a class="dropdown-link ${page==="score-ticker-overlay.html"?"active":""}" href="score-ticker-overlay.html">With camera</a>
                <a class="dropdown-link ${page==="live-stream.html"?"active":""}" href="live-stream.html">With phone</a>
              </div>
            </div>
            <a class="dropdown-link ${page==="white-label-app.html"?"active":""}" href="white-label-app.html">Your app</a>
            <a class="dropdown-link ${page==="your-web.html"?"active":""}" href="your-web.html">Your web</a>
            <a class="dropdown-link ${page==="super-sponsor.html"?"active":""}" href="super-sponsor.html">Super sponsor</a>
          </div>
        </div>

        <div class="nav-item">
          <button class="nav-link ${["tournament-guide.html","cricket-tips.html","news.html","faq.html","blog.html","organize-tournament.html","awards.html","cricket-tools.html"].includes(page) ? "active" : ""}" type="button">
            More <svg class="nav-caret" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-link ${page==="tournament-guide.html"?"active":""}" href="tournament-guide.html">Tournament guide</a>
            <a class="dropdown-link ${page==="cricket-tips.html"?"active":""}" href="cricket-tips.html">Cricket tips</a>
            <a class="dropdown-link ${page==="news.html"?"active":""}" href="news.html">News</a>
            <a class="dropdown-link ${page==="faq.html"?"active":""}" href="faq.html">FAQs</a>
            <a class="dropdown-link ${page==="blog.html"?"active":""}" href="blog.html">Blogs</a>
            <a class="dropdown-link ${page==="organize-tournament.html"?"active":""}" href="organize-tournament.html">Organize tournament</a>
            <a class="dropdown-link ${page==="awards.html"?"active":""}" href="awards.html">CricSev awards</a>
            <a class="dropdown-link ${page==="cricket-tools.html"?"active":""}" href="cricket-tools.html">Cricket Tools</a>
          </div>
        </div>

        <a class="nav-link ${page==="store.html"?"active":""}" href="store.html">Store</a>
        <a class="nav-link ${page==="careers.html"?"active":""}" href="careers.html">Jobs</a>
        <a class="nav-link ${page==="contact-us.html"?"active":""}" href="contact-us.html">Contact us</a>
      </nav>

      <div class="header-utils">
        <a class="store-icon-btn" href="${cfg.apkDownloadUrl || "downloads/cricsev.apk"}" download="${cfg.apkFileName || "CricSev.apk"}" title="Download CricSev Android APK" aria-label="Download Android APK">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 3.5L14.5 12L4 20.5V3.5Z" fill="#00C853"/>
            <path d="M4 3.5L17.5 10.5L14.5 12L4 3.5Z" fill="#2196F3"/>
            <path d="M4 20.5L14.5 12L17.5 13.5L4 20.5Z" fill="#FF3D00"/>
            <path d="M17.5 10.5L20.5 12L17.5 13.5L14.5 12L17.5 10.5Z" fill="#FFC107"/>
          </svg>
        </a>
        <a class="store-icon-btn" href="apps.html" title="Get CricSev App" aria-label="App Store Download">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="6" fill="#0EA5E9"/>
            <path d="M12 6.2L7.3 15.6H9.2L10.3 13.4H13.7L14.8 15.6H16.7L12 6.2ZM11.1 11.7L12 9.6L12.9 11.7H11.1Z" fill="#FFFFFF"/>
            <rect x="6.5" y="16.5" width="11" height="1.5" rx="0.75" fill="#FFFFFF"/>
          </svg>
        </a>
        <a class="btn-apk-header" href="${cfg.apkDownloadUrl || "downloads/cricsev.apk"}" download="${cfg.apkFileName || "CricSev.apk"}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Download APK</span>
        </a>
        <a class="btn-signin-header" href="login.html">Sign in</a>
        <button class="search-toggle-btn" type="button" id="cs-search-toggle" aria-label="Search CricSev">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
        <button class="mobile-menu-btn" type="button" id="cs-mobile-toggle" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  `;

  // Search Overlay & Mobile Drawer HTML
  const overlaysHTML = `
    <div class="search-bar-overlay" id="cs-search-overlay" role="dialog" aria-label="Search">
      <div class="search-bar-inner">
        <input type="search" id="cs-search-input" placeholder="Search Tournaments, Matches, Teams, Players...">
        <button class="btn btn-teal btn-sm" type="button" id="cs-search-go">Search</button>
        <button class="btn btn-sm" type="button" id="cs-search-close" style="background:#F2F3F5;">Close</button>
      </div>
      <div class="search-results-preview">
        <a class="search-chip" href="live-matches.html">Live Matches</a>
        <a class="search-chip" href="tournaments.html">Tournaments</a>
        <a class="search-chip" href="community.html">Community</a>
        <a class="search-chip" href="pro.html">CricSev PRO</a>
        <a class="search-chip" href="live-stream.html">Live Streaming</a>
        <a class="search-chip" href="cricket-tools.html">Cricket Tools</a>
        <a class="search-chip" href="downloads/cricsev.apk" download="CricSev.apk">Download APK</a>
      </div>
    </div>

    <div class="mobile-drawer" id="cs-mobile-drawer">
      <div style="display:flex; gap:10px; margin-bottom:14px;">
        <a class="btn btn-red btn-sm" style="flex:1;" href="${cfg.apkDownloadUrl || "downloads/cricsev.apk"}" download="${cfg.apkFileName || "CricSev.apk"}">Download APK</a>
        <a class="btn btn-teal-outline btn-sm" style="flex:1;" href="login.html">Sign in</a>
      </div>
      <div class="mobile-group-title">Live Scores</div>
      <a href="live-matches.html">Matches</a>
      <a href="tournaments.html">Tournaments</a>
      <a href="associations.html">Associations</a>
      <div class="mobile-group-title">Network</div>
      <a href="community.html">Community</a>
      <a href="looking-for.html">Looking For</a>
      <div class="mobile-group-title">Add Ons</div>
      <a href="pro.html">CricSev PRO</a>
      <a href="capture.html">CricSev Capture</a>
      <a href="score-ticker-overlay.html">Score Ticker Overlay</a>
      <a href="live-stream.html">Live Stream (Phone)</a>
      <a href="white-label-app.html">Your App</a>
      <a href="your-web.html">Your Web</a>
      <a href="super-sponsor.html">Super Sponsor</a>
      <div class="mobile-group-title">More</div>
      <a href="tournament-guide.html">Tournament Guide</a>
      <a href="cricket-tips.html">Cricket Tips</a>
      <a href="news.html">News</a>
      <a href="faq.html">FAQs</a>
      <a href="blog.html">Blogs</a>
      <a href="organize-tournament.html">Organize Tournament</a>
      <a href="awards.html">CricSev Awards</a>
      <a href="cricket-tools.html">Cricket Tools</a>
      <a href="store.html">Store</a>
      <a href="careers.html">Jobs</a>
      <a href="contact-us.html">Contact Us</a>
    </div>
  `;

  // Footer template (4-column white layout matching reference)
  const footerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand-logo" href="index.html" style="height:auto;">
            <img src="assets/images/logo.svg" alt="CricSev Logo" width="44" height="44">
            <span class="brand-wordmark" style="font-size:28px;">cric<span class="accent">sev</span><sup>™</sup></span>
          </a>
          <div class="store-badge-stack">
            <a class="store-badge-dark" href="${cfg.apkDownloadUrl || "downloads/cricsev.apk"}" download="${cfg.apkFileName || "CricSev.apk"}">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span><small>Direct Android Download</small><strong>Download APK</strong></span>
            </a>
            <a class="store-badge-dark" href="apps.html">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.15-1.98 1.02-3.12-.99.04-2.18.66-2.88 1.48-.63.73-1.18 1.91-1.03 3.03 1.1.09 2.22-.56 2.89-1.39"/></svg>
              <span><small>Coming Soon on</small><strong>App Store</strong></span>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About</a></li>
            <li><a href="careers.html">Jobs</a></li>
            <li><a href="contact-us.html">Contact us</a></li>
            <li><a href="founders-note.html">Founder's note</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="privacy-policy.html">Privacy policy</a></li>
            <li><a href="terms-of-service.html">Terms of service</a></li>
            <li><a href="paid-services.html">Paid service terms</a></li>
            <li><a href="anti-harassment-policy.html">ICC policy</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Follow us</h4>
          <div class="social-row">
            <a class="social-btn" href="#" data-social="facebook" aria-label="Facebook (Link slot ready)" title="Facebook — Add link in assets/js/config.js">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a class="social-btn" href="#" data-social="instagram" aria-label="Instagram (Link slot ready)" title="Instagram — Add link in assets/js/config.js">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a class="social-btn" href="#" data-social="youtube" aria-label="YouTube (Link slot ready)" title="YouTube — Add link in assets/js/config.js">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; ${cfg.copyrightYear || "2027"} ${cfg.brandName || "CricSev"}. All rights reserved.</span>
        <span>${cfg.domain || "cricsev.com"} &middot; Free Cricket Scoring &amp; Tournament Platform</span>
      </div>
    </div>
  `;

  // Inject header & overlays
  const headerEl = document.getElementById("cs-header");
  if (headerEl) {
    headerEl.className = "site-header";
    headerEl.innerHTML = headerHTML;
    document.body.insertAdjacentHTML("beforeend", overlaysHTML);
  }

  // Inject footer
  const footerEl = document.getElementById("cs-footer");
  if (footerEl) {
    footerEl.className = "site-footer";
    footerEl.innerHTML = footerHTML;
  }

  // Bind social links from config.js
  document.querySelectorAll("[data-social]").forEach((a) => {
    const key = a.getAttribute("data-social");
    const url = (cfg.social && cfg.social[key]) || "";
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`${key.charAt(0).toUpperCase() + key.slice(1)} link slot is ready — add your URL in assets/js/config.js`);
      });
    }
  });

  // Bind video placeholder buttons
  document.querySelectorAll("[data-video-slot]").forEach((box) => {
    const key = box.getAttribute("data-video-slot");
    const embedUrl = (cfg.videos && cfg.videos[key]) || "";
    if (embedUrl) {
      box.innerHTML = `<iframe src="${embedUrl}" title="CricSev Video" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>`;
    } else {
      const btn = box.querySelector(".video-overlay-ui");
      if (btn) {
        btn.addEventListener("click", () => {
          showToast("Video link slot ready — paste your YouTube/Vimeo embed URL in assets/js/config.js");
        });
      }
    }
  });

  // Search overlay controls
  const searchBtn = document.getElementById("cs-search-toggle");
  const searchOverlay = document.getElementById("cs-search-overlay");
  const searchClose = document.getElementById("cs-search-close");
  const searchGo = document.getElementById("cs-search-go");
  const searchInput = document.getElementById("cs-search-input");

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener("click", () => {
      searchOverlay.classList.toggle("open");
      if (searchOverlay.classList.contains("open") && searchInput) searchInput.focus();
    });
    if (searchClose) searchClose.addEventListener("click", () => searchOverlay.classList.remove("open"));
    if (searchGo && searchInput) {
      searchGo.addEventListener("click", () => {
        const q = searchInput.value.trim();
        if (!q) return showToast("Type a match, tournament, team, or player name");
        window.location.href = `live-matches.html?q=${encodeURIComponent(q)}`;
      });
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") searchGo.click();
      });
    }
  }

  // Mobile menu drawer toggle
  const mobileBtn = document.getElementById("cs-mobile-toggle");
  const mobileDrawer = document.getElementById("cs-mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      mobileDrawer.classList.toggle("open");
    });
  }

  // Accordions
  document.querySelectorAll(".accordion-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const open = item.classList.toggle("open");
      const icon = btn.querySelector(".acc-icon");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  // Tab filters (news, live-matches, associations)
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const pills = group.querySelectorAll(".tab-pill");
    const targetName = group.getAttribute("data-tab-group");
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const val = pill.getAttribute("data-filter");
        document.querySelectorAll(`[data-tab-item="${targetName}"]`).forEach((el) => {
          el.style.display = (val === "all" || el.getAttribute("data-category") === val) ? "" : "none";
        });
      });
    });
  });

  // Generic placeholder action buttons
  document.querySelectorAll("[data-coming-soon]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(el.getAttribute("data-coming-soon") || "Ready to connect — update details in assets/js/config.js");
    });
  });
})();
