/* ==========================================================================
   Amjad Habibs Tamluk — Shared Navigation Chrome, Modals, Bag & Demo Handlers
   ========================================================================== */

(function (window, document) {
  "use strict";

  const Store = window.SalonStore || window.AtelierStore;

  /* Single Consistent 1.75px Stroke SVG Icon Set */
  const ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>',
    scissors: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    requests: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
    bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="2"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    sparkle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9z"/></svg>',
    droplet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(mins) {
    const m = Math.max(0, Math.round(Number(mins) || 0));
    if (m <= 60) return m + " min";
    const hrs = Math.floor(m / 60);
    const rem = m % 60;
    const hrText = hrs + (hrs === 1 ? " hr" : " hrs");
    return rem > 0 ? hrText + " " + rem + " min" : hrText;
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("salonToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "salonToast";
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  function getSelectedServices() {
    const ids = Store.getVisitBag();
    const all = Store.getServices();
    return ids
      .map(function (id) {
        return all.find(function (s) { return s.id === id; });
      })
      .filter(Boolean);
  }

  function isTrayClosed() {
    try {
      return window.sessionStorage.getItem("habibs_tray_closed") === "1";
    } catch (e) {
      return false;
    }
  }

  function setTrayClosed(closed) {
    try {
      if (closed) {
        window.sessionStorage.setItem("habibs_tray_closed", "1");
      } else {
        window.sessionStorage.removeItem("habibs_tray_closed");
      }
    } catch (e) {}
  }

  function updateBagIndicators() {
    const selected = getSelectedServices();
    const count = selected.length;

    document.querySelectorAll("[data-bag-count]").forEach(function (el) {
      el.textContent = count > 0 ? String(count) : "";
      el.setAttribute("data-count", String(count));
    });

    const tray = document.getElementById("visitTray");
    if (tray) {
      if (count === 0) setTrayClosed(false);
      tray.classList.toggle("visible", count > 0 && !isTrayClosed());
      const label = tray.querySelector("[data-tray-summary]");
      if (label) {
        label.textContent = count + (count === 1 ? " service selected" : " services selected");
      }
    }

    document.querySelectorAll("[data-select-service]").forEach(function (btn) {
      const id = btn.getAttribute("data-select-service");
      const isSelected = Store.getVisitBag().indexOf(id) !== -1;
      btn.classList.toggle("is-selected", isSelected);
      btn.innerHTML = isSelected ? ICONS.check + " Selected" : "+ Select";
    });
  }

  function openSheet(htmlContent) {
    let backdrop = document.getElementById("salonSheet");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "salonSheet";
      backdrop.className = "sheet-backdrop";
      backdrop.innerHTML = '<div class="sheet-panel" role="dialog" aria-modal="true"><div id="salonSheetBody"></div></div>';
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          closeSheet();
        }
      });
    }
    document.getElementById("salonSheetBody").innerHTML = htmlContent;
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    const backdrop = document.getElementById("salonSheet");
    if (backdrop) {
      backdrop.classList.remove("open");
    }
    document.body.style.overflow = "";
  }

  function openServiceDetail(serviceId) {
    const s = Store.getServiceById(serviceId);
    if (!s) return;
    const isSelected = Store.getVisitBag().indexOf(s.id) !== -1;
    const steps = s.ritual || s.inclusions || [];

    const html = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px;">
        <div>
          <span class="eyebrow">${escapeHtml(s.category)} • ${escapeHtml(s.audience)}</span>
          <h2 class="section-title" style="margin-top:4px;font-size:22px;">${escapeHtml(s.name)}</h2>
        </div>
        <button class="icon-btn" type="button" onclick="SalonUI.closeSheet()" aria-label="Close modal">${ICONS.close}</button>
      </div>

      <div style="border-radius:var(--radius);overflow:hidden;aspect-ratio:4/3;margin-bottom:16px;border:1px solid var(--color-border);">
        <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" style="width:100%;height:100%;object-fit:cover;">
      </div>

      <div style="font-size:13px;font-weight:600;color:var(--color-text-muted);margin-bottom:8px;">
        Duration: <span class="num-clean">${escapeHtml(s.duration)} min</span> • ${escapeHtml(s.tier)}
      </div>

      <p style="color:var(--color-text-secondary);font-size:15px;margin-bottom:16px;">${escapeHtml(s.shortDesc)}</p>

      <div style="margin-bottom:24px;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--color-text-muted);margin-bottom:8px;">What's Included</div>
        <div class="step-list">
          ${steps.map(function (step, idx) {
            return '<div class="step-row"><span class="step-num">' + (idx + 1) + '</span><div>' + escapeHtml(step) + "</div></div>";
          }).join("")}
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:16px;border-top:1px solid var(--color-border);">
        <button type="button" class="btn btn-sm ${isSelected ? "is-selected" : ""}" style="flex:1;" onclick="SalonUI.toggleBagFromDetail('${escapeHtml(s.id)}')">
          ${isSelected ? ICONS.check + " Selected" : "+ Select Service"}
        </button>
        <a href="book.html?service=${encodeURIComponent(s.id)}" class="link-action">
          Book appointment →
        </a>
      </div>
    `;
    openSheet(html);
  }

  function toggleBagFromDetail(serviceId) {
    const res = Store.toggleInVisitBag(serviceId);
    updateBagIndicators();
    openServiceDetail(serviceId);
    showToast(res.added ? "Added to your booking list" : "Removed from your booking list");
  }

  function openBagDrawer() {
    const items = getSelectedServices();
    const totalMins = items.reduce(function (sum, s) { return sum + (Number(s.duration) || 0); }, 0);

    const body = items.length === 0
      ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 class="section-title" style="font-size:20px;">Selected Services</h3>
          <button class="icon-btn" type="button" onclick="SalonUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="text-align:center;padding:32px 16px;background:var(--color-surface);border-radius:var(--radius);border:1px solid var(--color-border);">
          <p style="font-weight:600;margin-bottom:8px;">No services selected yet</p>
          <p style="font-size:14px;color:var(--color-text-muted);margin-bottom:24px;">Choose any haircut, grooming, or hair care service to start your booking request.</p>
          <a href="services.html" class="btn btn-sm">Browse Services</a>
        </div>
      `
      : `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div>
            <span class="eyebrow">Amjad Habibs Tamluk</span>
            <h3 class="section-title" style="font-size:20px;margin-top:4px;">Selected Services</h3>
          </div>
          <button class="icon-btn" type="button" onclick="SalonUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="display:grid;gap:8px;margin-bottom:16px;">
          ${items.map(function (item) {
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-radius:var(--radius);background:var(--color-surface);border:1px solid var(--color-border);">
                <div style="min-width:0;">
                  <div style="font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name)}</div>
                  <div style="font-size:12px;color:var(--color-text-muted);">${escapeHtml(item.category)} • ${escapeHtml(item.duration)} min</div>
                </div>
                <button type="button" class="icon-btn" style="width:36px;height:36px;" onclick="SalonUI.removeFromBag('${escapeHtml(item.id)}')" aria-label="Remove ${escapeHtml(item.name)}">${ICONS.trash}</button>
              </div>
            `;
          }).join("")}
        </div>
        <div style="padding:12px 16px;border-radius:var(--radius);background:var(--color-surface);border:1px solid var(--color-border);display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:14px;">
          <span>Total Duration</span>
          <strong class="num-clean">${formatDuration(totalMins)}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:16px;">
          <button type="button" class="link-action" onclick="SalonUI.clearBag()">Clear all</button>
          <a href="book.html" class="btn btn-sm" style="flex:1;">Book appointment</a>
        </div>
      `;
    openSheet(body);
  }

  function removeFromBag(serviceId) {
    Store.toggleInVisitBag(serviceId);
    updateBagIndicators();
    openBagDrawer();
  }

  function clearBag() {
    Store.clearVisitBag();
    updateBagIndicators();
    openBagDrawer();
  }

  function renderServiceCard(service) {
    const isSelected = Store.getVisitBag().indexOf(service.id) !== -1;
    return `
      <article class="service-card">
        <div class="service-media" onclick="SalonUI.openServiceDetail('${escapeHtml(service.id)}')">
          <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.name)}" loading="lazy">
        </div>
        <div class="service-body">
          <div class="service-meta-line">${escapeHtml(service.category)} • <span class="num-clean">${escapeHtml(service.duration)} min</span></div>
          <h3 class="service-title">${escapeHtml(service.name)}</h3>
          <p class="service-desc">${escapeHtml(service.shortDesc)}</p>
          <div class="service-actions">
            <button type="button" class="link-action" onclick="SalonUI.openServiceDetail('${escapeHtml(service.id)}')">Details</button>
            <button type="button" class="btn btn-sm ${isSelected ? "is-selected" : ""}" data-select-service="${escapeHtml(service.id)}">
              ${isSelected ? ICONS.check + " Selected" : "+ Select"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function initChrome(activeKey) {
    const cfg = Store.config;

    const navItems = [
      { key: "home", label: "Home", href: "index.html", icon: ICONS.home },
      { key: "services", label: "Services", href: "services.html", icon: ICONS.scissors },
      { key: "stylists", label: "Stylists", href: "stylists.html", icon: ICONS.users },
      { key: "requests", label: "My Requests", href: "requests.html", icon: ICONS.requests }
    ];

    const headerMount = document.getElementById("chromeHeader");
    if (headerMount) {
      headerMount.outerHTML = `
        <header class="site-header" id="siteHeader">
          <div class="container header-inner">
            <a href="index.html" class="brand-slot" data-logo-slot aria-label="${escapeHtml(cfg.brandName)} Home">
              <span class="brand-wordmark">${escapeHtml(cfg.wordmark || cfg.brandName)}</span>
              <span class="brand-location">${escapeHtml(cfg.locationLabel)}</span>
            </a>

            <nav class="desktop-nav" aria-label="Primary Navigation">
              ${navItems.map(function (n) {
                return '<a href="' + n.href + '" class="' + (n.key === activeKey ? "active" : "") + '">' + n.label + "</a>";
              }).join("")}
            </nav>

            <div class="header-actions">
              <button type="button" class="icon-btn" id="bagDrawerBtn" aria-label="Selected services">
                ${ICONS.bag}
                <span class="badge-count" data-bag-count data-count="0"></span>
              </button>
              <a href="book.html" class="btn btn-sm header-cta">Book appointment</a>
            </div>
          </div>
        </header>
      `;
    }

    const dockMount = document.getElementById("chromeDock");
    if (dockMount) {
      dockMount.innerHTML = `
        <nav class="mobile-dock" aria-label="Mobile Navigation">
          <a href="index.html" class="dock-item ${activeKey === "home" ? "active" : ""}">
            ${ICONS.home}
            <span>Home</span>
          </a>
          <a href="services.html" class="dock-item ${activeKey === "services" ? "active" : ""}">
            ${ICONS.scissors}
            <span>Services</span>
          </a>
          <a href="book.html" class="dock-item dock-item-book ${activeKey === "book" ? "active" : ""}">
            ${ICONS.calendar}
            <span>Book</span>
          </a>
          <a href="stylists.html" class="dock-item ${activeKey === "stylists" ? "active" : ""}">
            ${ICONS.users}
            <span>Stylists</span>
          </a>
          <a href="requests.html" class="dock-item ${activeKey === "requests" ? "active" : ""}">
            ${ICONS.requests}
            <span>Requests</span>
          </a>
        </nav>
      `;
    }

    const footerMount = document.getElementById("chromeFooter");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="index.html" class="brand-slot" data-logo-slot>
                  <span class="brand-wordmark">${escapeHtml(cfg.wordmark || cfg.brandName)}</span>
                  <span class="brand-location">${escapeHtml(cfg.locationLabel)}</span>
                </a>
                <p class="footer-lead">
                  Haircuts, grooming, blowouts, and scalp care at Hospital More, Tamluk. Walk-in consultation or quick appointment request.
                </p>
              </div>
              <div>
                <div class="footer-title">Pages</div>
                <ul class="footer-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="services.html">Services</a></li>
                  <li><a href="stylists.html">Stylists</a></li>
                  <li><a href="book.html">Book appointment</a></li>
                  <li><a href="requests.html">My Requests</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-title">Salon Address</div>
                <ul class="footer-links">
                  <li>${escapeHtml(cfg.brandName)}</li>
                  <li>${escapeHtml(cfg.address)}</li>
                  <li>${escapeHtml(cfg.hours)}</li>
                </ul>
              </div>
              <div>
                <div class="footer-title">Contact</div>
                <ul class="footer-links">
                  <li><a href="tel:disabled" data-demo-contact>${escapeHtml(cfg.phoneDisplay)} (Call)</a></li>
                  <li><a href="https://wa.me/disabled" data-demo-contact>WhatsApp Desk</a></li>
                  <li><a href="mailto:disabled" data-demo-contact>${escapeHtml(cfg.email)}</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; ${new Date().getFullYear()} ${escapeHtml(cfg.brandName)}.</span>
              <span class="demo-badge">Demo preview: sample data</span>
            </div>
          </div>
        </footer>
      `;
    }

    const tray = document.getElementById("visitTray");
    if (tray) {
      tray.innerHTML = `
        <div class="visit-tray-summary" data-tray-summary>0 services selected</div>
        <div class="visit-tray-actions">
          <a href="book.html" class="btn btn-sm">Book →</a>
          <button type="button" class="visit-tray-close" id="visitTrayCloseBtn" aria-label="Close selection bar">${ICONS.close}</button>
        </div>
      `;
      document.getElementById("visitTrayCloseBtn").addEventListener("click", function () {
        setTrayClosed(true);
        tray.classList.remove("visible");
      });
    }

    const bagBtn = document.getElementById("bagDrawerBtn");
    if (bagBtn) bagBtn.addEventListener("click", openBagDrawer);

    document.addEventListener("click", function (e) {
      const demoLink = e.target.closest("[data-demo-contact], a[href^='tel:'], a[href^='mailto:'], a[href*='wa.me']");
      if (demoLink) {
        e.preventDefault();
        showToast("Available in the live website");
        return;
      }

      const btn = e.target.closest("[data-select-service]");
      if (!btn) return;
      const serviceId = btn.getAttribute("data-select-service");
      const res = Store.toggleInVisitBag(serviceId);
      updateBagIndicators();
      showToast(res.added ? "Added to your booking list" : "Removed from your booking list");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
    });

    updateBagIndicators();
  }

  const UI = {
    ICONS: ICONS,
    escapeHtml: escapeHtml,
    formatDuration: formatDuration,
    initChrome: initChrome,
    renderServiceCard: renderServiceCard,
    openServiceDetail: openServiceDetail,
    toggleBagFromDetail: toggleBagFromDetail,
    openBagDrawer: openBagDrawer,
    removeFromBag: removeFromBag,
    clearBag: clearBag,
    closeSheet: closeSheet,
    updateBagIndicators: updateBagIndicators,
    showToast: showToast,
    // Compatibility no-ops for legacy pages before Step 3
    updateNotifIndicators: function () {}
  };

  window.SalonUI = UI;
  window.AtelierUI = UI;
})(window, document);
