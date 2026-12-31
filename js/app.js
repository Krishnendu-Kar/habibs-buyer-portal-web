/* ==========================================================================
   Habib's Atelier — Shared UI Chrome, Modals, Bag Drawer & Components
   ========================================================================== */

(function (window, document) {
  "use strict";

  const Store = window.AtelierStore;

  const ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>',
    scissors: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    calendar: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    requests: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="2"/></svg>',
    chevronDown: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    bag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    sunMoon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(theme) {
    const t = theme === "obsidian" ? "obsidian" : "pearl";
    document.documentElement.setAttribute("data-theme", t);
    Store.setTheme(t);
    const themeLabel = document.getElementById("themeToggleBtn");
    if (themeLabel) {
      themeLabel.title = t === "obsidian" ? "Switch to Pearl Couture Light" : "Switch to Obsidian Noir Dark";
    }
  }

  function toggleTheme() {
    const current = Store.getTheme();
    const next = current === "pearl" ? "obsidian" : "pearl";
    applyTheme(next);
    showToast(next === "obsidian" ? "Switched to Obsidian Noir theme" : "Switched to Pearl Couture theme");
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("atelierToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "atelierToast";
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
    const totalMins = selected.reduce(function (sum, s) { return sum + (Number(s.duration) || 0); }, 0);

    document.querySelectorAll("[data-bag-count]").forEach(function (el) {
      el.textContent = count > 0 ? String(count) : "";
      el.setAttribute("data-count", String(count));
    });

    updateNotifIndicators();

    const tray = document.getElementById("visitTray");
    if (tray) {
      if (count === 0) setTrayClosed(false);
      tray.classList.toggle("visible", count > 0 && !isTrayClosed());
      const label = tray.querySelector("[data-tray-summary]");
      if (label) {
        const isSmall = window.innerWidth < 640;
        label.textContent = isSmall
          ? count + (count === 1 ? " cut" : " cuts") + " • " + totalMins + "m"
          : count + (count === 1 ? " service selected" : " services selected") + " • Est. " + totalMins + " min";
      }
    }

    document.querySelectorAll("[data-select-service]").forEach(function (btn) {
      const id = btn.getAttribute("data-select-service");
      const isSelected = Store.getVisitBag().indexOf(id) !== -1;
      btn.classList.toggle("btn-selected", isSelected);
      btn.classList.toggle("btn-primary", !isSelected);
      btn.innerHTML = isSelected ? ICONS.check + " Selected" : "+ Add to Visit";
    });
  }

  function updateNotifIndicators() {
    const unread = Store.getUnreadNotificationCount();
    document.querySelectorAll("[data-notif-count]").forEach(function (el) {
      el.textContent = unread > 0 ? String(unread) : "";
      el.setAttribute("data-count", String(unread));
    });
  }

  function formatTimeAgo(iso) {
    const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return "Just now";
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return mins + "m ago";
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + "h ago";
    return Math.floor(hrs / 24) + "d ago";
  }

  function openNotificationsDrawer() {
    const items = Store.getNotifications();
    const unreadCount = Store.getUnreadNotificationCount();

    const body = items.length === 0
      ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div>
            <span class="eyebrow">Amjad Habibs Tamluk</span>
            <h3 class="font-serif" style="font-size:1.75rem;margin-top:2px;">Notifications</h3>
          </div>
          <button class="icon-btn" type="button" onclick="AtelierUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="text-align:center;padding:28px 12px;background:var(--bg-soft);border-radius:20px;border:1px dashed var(--border-strong);">
          <p style="font-weight:600;margin-bottom:6px;">All caught up</p>
          <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:18px;">Booking updates and salon announcements will appear here.</p>
          <a href="services.html" class="btn btn-primary btn-sm">Explore Menu</a>
        </div>
      `
      : `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
          <div>
            <span class="eyebrow">${unreadCount > 0 ? unreadCount + " Unread Updates" : "Inbox Caught Up"}</span>
            <h3 class="font-serif" style="font-size:1.75rem;margin-top:2px;">Notifications</h3>
          </div>
          <button class="icon-btn" type="button" onclick="AtelierUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:12px;">
          ${unreadCount > 0 ? '<button type="button" class="btn btn-outline btn-sm" onclick="AtelierUI.markAllRead()">Mark all read</button>' : ""}
          <button type="button" class="btn btn-ghost btn-sm" onclick="AtelierUI.clearAllNotifs()">Clear all</button>
        </div>
        <div style="display:grid;gap:10px;">
          ${items.map(function (n) {
            return `
              <div style="padding:13px 14px;border-radius:16px;background:${n.read ? "var(--bg-soft)" : "var(--accent-soft)"};border:1px solid ${n.read ? "var(--border)" : "var(--border-strong)"};display:grid;gap:6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span style="display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${n.read ? "var(--ink-muted)" : "var(--rose)"};">
                    ${n.read ? "" : '<span style="width:7px;height:7px;border-radius:50%;background:var(--rose);display:inline-block;"></span>'}
                    ${escapeHtml(n.type)}
                  </span>
                  <span style="font-size:11px;color:var(--ink-muted);">${escapeHtml(formatTimeAgo(n.createdAt))}</span>
                </div>
                <div style="font-weight:600;font-size:14px;line-height:1.25;">${escapeHtml(n.title)}</div>
                <p style="font-size:13px;color:var(--ink-secondary);line-height:1.42;">${escapeHtml(n.body)}</p>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;">
                  <a href="${escapeHtml(n.href || "requests.html")}" onclick="AtelierUI.readAndOpen('${escapeHtml(n.id)}')" style="font-size:12px;font-weight:600;color:var(--accent-deep);">View Details →</a>
                  ${n.read ? "" : '<button type="button" onclick="AtelierUI.readNotif(\'' + escapeHtml(n.id) + '\')" style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">Mark read</button>'}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    openSheet(body);
  }

  function readNotif(id) {
    Store.markNotificationRead(id);
    updateNotifIndicators();
    openNotificationsDrawer();
  }

  function readAndOpen(id) {
    Store.markNotificationRead(id);
    updateNotifIndicators();
  }

  function markAllRead() {
    Store.markAllNotificationsRead();
    updateNotifIndicators();
    openNotificationsDrawer();
    showToast("All notifications marked as read");
  }

  function clearAllNotifs() {
    Store.clearNotifications();
    updateNotifIndicators();
    openNotificationsDrawer();
  }

  function openSheet(htmlContent) {
    let backdrop = document.getElementById("atelierSheet");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "atelierSheet";
      backdrop.className = "sheet-backdrop";
      backdrop.innerHTML = '<div class="sheet-panel" role="dialog" aria-modal="true"><div class="sheet-grabber"></div><div id="atelierSheetBody"></div></div>';
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          closeSheet();
        }
      });
    }
    document.getElementById("atelierSheetBody").innerHTML = htmlContent;
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    const backdrop = document.getElementById("atelierSheet");
    if (backdrop) {
      backdrop.classList.remove("open");
    }
    document.body.style.overflow = "";
  }

  function openServiceDetail(serviceId) {
    const s = Store.getServiceById(serviceId);
    if (!s) return;
    const isSelected = Store.getVisitBag().indexOf(s.id) !== -1;

    const html = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div>
          <span class="eyebrow">${escapeHtml(s.category)} • ${escapeHtml(s.audience)}</span>
          <h2 class="font-serif" style="font-size:1.95rem;line-height:1.08;margin-top:4px;">${escapeHtml(s.name)}</h2>
        </div>
        <button class="icon-btn" type="button" onclick="AtelierUI.closeSheet()" aria-label="Close modal">${ICONS.close}</button>
      </div>

      <div style="border-radius:18px;overflow:hidden;aspect-ratio:16/10;margin-bottom:16px;position:relative;border:1px solid var(--border);">
        <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" style="width:100%;height:100%;object-fit:cover;">
        <div style="position:absolute;bottom:12px;left:12px;right:12px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="glass-pill">${ICONS.clock} ${escapeHtml(s.duration)} min chair ritual</span>
          <span class="glass-pill tier">${escapeHtml(s.tier)}</span>
        </div>
      </div>

      <p style="color:var(--ink-secondary);font-size:14.5px;margin-bottom:14px;">${escapeHtml(s.shortDesc)}</p>

      <div style="margin-bottom:16px;">
        <div class="matcher-label" style="margin-bottom:8px;">Best Suited For</div>
        <div class="inclusion-tags">
          ${s.bestFor.map(function (b) { return '<span class="inclusion-tag">' + escapeHtml(b) + "</span>"; }).join("")}
        </div>
      </div>

      <div style="margin-bottom:18px;">
        <div class="matcher-label" style="margin-bottom:8px;">The Chair Ritual</div>
        <div class="ritual-list">
          ${s.ritual.map(function (step, idx) {
            return '<div class="ritual-item"><span class="ritual-num">0' + (idx + 1) + '</span><div style="font-size:13.5px;color:var(--ink-secondary);">' + escapeHtml(step) + "</div></div>";
          }).join("")}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
        <button type="button" class="btn ${isSelected ? "btn-selected" : "btn-outline"}" onclick="AtelierUI.toggleBagFromDetail('${escapeHtml(s.id)}')">
          ${isSelected ? ICONS.check + " Selected" : "+ Add to Visit"}
        </button>
        <a href="book.html?service=${encodeURIComponent(s.id)}" class="btn btn-primary">
          Request This Cut ${ICONS.arrowRight}
        </a>
      </div>
    `;
    openSheet(html);
  }

  function toggleBagFromDetail(serviceId) {
    const res = Store.toggleInVisitBag(serviceId);
    updateBagIndicators();
    openServiceDetail(serviceId);
    showToast(res.added ? "Added to your visit list" : "Removed from your visit list");
  }

  function openBagDrawer() {
    const items = getSelectedServices();
    const totalMins = items.reduce(function (sum, s) { return sum + (Number(s.duration) || 0); }, 0);
    const branch = Store.getActiveBranch();

    const body = items.length === 0
      ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 class="font-serif" style="font-size:1.75rem;">Your Visit List</h3>
          <button class="icon-btn" type="button" onclick="AtelierUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="text-align:center;padding:28px 12px;background:var(--bg-soft);border-radius:20px;border:1px dashed var(--border-strong);">
          <p style="font-weight:600;margin-bottom:6px;">No haircuts or rituals added yet</p>
          <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:18px;">Explore our haircut &amp; grooming menu and select one or more services to request a chair.</p>
          <a href="services.html" class="btn btn-primary">Explore Haircut Menu</a>
        </div>
      `
      : `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <span class="eyebrow">${escapeHtml(branch.name)}</span>
            <h3 class="font-serif" style="font-size:1.75rem;margin-top:2px;">Your Curated Visit</h3>
          </div>
          <button class="icon-btn" type="button" onclick="AtelierUI.closeSheet()" aria-label="Close">${ICONS.close}</button>
        </div>
        <div style="display:grid;gap:10px;margin-bottom:16px;">
          ${items.map(function (item) {
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);">
                <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:52px;height:52px;border-radius:10px;object-fit:cover;flex-shrink:0;">
                  <div style="min-width:0;">
                    <div style="font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.name)}</div>
                    <div style="font-size:12px;color:var(--ink-muted);">${escapeHtml(item.duration)} min • ${escapeHtml(item.tier)}</div>
                  </div>
                </div>
                <button type="button" class="icon-btn" style="width:34px;height:34px;" onclick="AtelierUI.removeFromBag('${escapeHtml(item.id)}')" aria-label="Remove ${escapeHtml(item.name)}">${ICONS.trash}</button>
              </div>
            `;
          }).join("")}
        </div>
        <div style="padding:14px;border-radius:14px;background:var(--accent-soft);border:1px solid var(--border-strong);display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:13.5px;">
          <span>Estimated Serve Time</span>
          <strong>${totalMins} min • Consultation Included</strong>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-outline" onclick="AtelierUI.clearBag()">Clear</button>
          <a href="book.html" class="btn btn-primary" style="flex:1;">Request Time Slot ${ICONS.arrowRight}</a>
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
        <div class="service-media" onclick="AtelierUI.openServiceDetail('${escapeHtml(service.id)}')" style="cursor:pointer;">
          <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.name)}" loading="lazy">
          <div class="service-media-overlay">
            <div class="media-badges-top">
              <span class="glass-pill">${escapeHtml(service.category)}</span>
              <span class="glass-pill tier">${escapeHtml(service.tier)}</span>
            </div>
            <div class="media-meta-bottom">
              <span style="display:inline-flex;align-items:center;gap:5px;">${ICONS.clock} ${escapeHtml(service.duration)} min</span>
              <span>${escapeHtml(service.audience)}</span>
            </div>
          </div>
        </div>
        <div class="service-body">
          <div>
            <h3 class="service-title">${escapeHtml(service.name)}</h3>
            <p class="service-desc">${escapeHtml(service.shortDesc)}</p>
          </div>
          <div class="inclusion-tags">
            ${service.inclusions.slice(0, 2).map(function (inc) {
              return '<span class="inclusion-tag">' + escapeHtml(inc) + "</span>";
            }).join("")}
          </div>
          <div class="service-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="AtelierUI.openServiceDetail('${escapeHtml(service.id)}')">Details</button>
            <button type="button" class="btn btn-sm ${isSelected ? "btn-selected" : "btn-primary"}" data-select-service="${escapeHtml(service.id)}">
              ${isSelected ? ICONS.check + " Selected" : "+ Add to Visit"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function initChrome(activeKey) {
    applyTheme(Store.getTheme());
    const cfg = Store.config;
    const branch = Store.getActiveBranch();

    const navItems = [
      { key: "home", label: "Home", href: "index.html", icon: ICONS.home },
      { key: "services", label: "Services", href: "services.html", icon: ICONS.scissors },
      { key: "stylists", label: "Lookbook", href: "stylists.html", icon: ICONS.sparkles },
      { key: "requests", label: "My Requests", href: "requests.html", icon: ICONS.requests },
      { key: "book", label: "Book", href: "book.html", icon: ICONS.calendar }
    ];

    const headerMount = document.getElementById("chromeHeader");
    let promoDismissed = false;
    try { promoDismissed = window.sessionStorage.getItem("habibs_promo_closed") === "1"; } catch (e) {}
    if (headerMount) {
      headerMount.outerHTML = `
        ${promoDismissed ? "" : `
        <div class="promo-strip" id="promoStrip">
          <span>Complimentary Consultation</span> • Open Daily 10 AM – 9 PM
          <button type="button" class="promo-close" id="promoCloseBtn" aria-label="Dismiss announcement">${ICONS.close}</button>
        </div>`}
        <header class="site-header" id="siteHeader">
          <div class="container header-inner">
            <div class="brand-group">
              <a href="index.html" class="brand-logo" aria-label="${escapeHtml(cfg.brandName)} Home">
                <span class="brand-mark">${escapeHtml(cfg.shortMark)}</span>
                <span class="brand-text">
                  <span class="brand-name">${escapeHtml(cfg.brandName)}</span>
                  <span class="brand-tag">${escapeHtml(cfg.tagline)}</span>
                </span>
              </a>
            </div>

            <nav class="desktop-nav" aria-label="Primary Navigation">
              ${navItems.map(function (n) {
                return '<a href="' + n.href + '" class="' + (n.key === activeKey ? "active" : "") + '">' + n.label + "</a>";
              }).join("")}
            </nav>

            <div class="header-actions">
              <button type="button" class="icon-btn" id="notifBtn" aria-label="Notifications">
                ${ICONS.bell}
                <span class="badge-count" data-notif-count data-count="0"></span>
              </button>
              <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Switch color theme">${ICONS.sunMoon}</button>
              <button type="button" class="icon-btn" id="bagDrawerBtn" aria-label="Open selected services list">
                ${ICONS.bag}
                <span class="badge-count" data-bag-count data-count="0"></span>
              </button>
              <a href="book.html" class="btn btn-primary btn-sm header-cta">Reserve Chair</a>
            </div>
          </div>
        </header>
      `;
    }

    const dockMount = document.getElementById("chromeDock");
    if (dockMount) {
      dockMount.innerHTML = `
        <nav class="mobile-dock" aria-label="Mobile App Navigation">
          <a href="index.html" class="dock-item ${activeKey === "home" ? "active" : ""}">
            ${ICONS.home}
            <span>Home</span>
          </a>
          <a href="services.html" class="dock-item ${activeKey === "services" ? "active" : ""}">
            ${ICONS.scissors}
            <span>Services</span>
          </a>
          <a href="book.html" class="dock-center ${activeKey === "book" ? "active" : ""}" aria-label="Book Appointment">
            <span class="dock-center-orb">
              ${ICONS.calendar}
              <span class="badge-count" data-bag-count data-count="0"></span>
            </span>
            <span>Book</span>
          </a>
          <a href="stylists.html" class="dock-item ${activeKey === "stylists" ? "active" : ""}">
            ${ICONS.sparkles}
            <span>Lookbook</span>
          </a>
          <a href="requests.html" class="dock-item ${activeKey === "requests" ? "active" : ""}">
            ${ICONS.requests}
            <span>My Request</span>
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
                <a href="index.html" class="brand-logo" style="margin-bottom:12px;">
                  <span class="brand-mark">${escapeHtml(cfg.shortMark)}</span>
                  <span class="brand-text">
                    <span class="brand-name">${escapeHtml(cfg.brandName)}</span>
                    <span class="brand-tag">${escapeHtml(cfg.tagline)}</span>
                  </span>
                </a>
                <p style="font-size:13.5px;color:var(--ink-muted);max-width:36ch;margin-bottom:14px;">
                  Unhurried signature haircuts, precision fades, and restorative scalp rituals tailored around your bone structure and daily routine.
                </p>
                <a href="book.html" class="btn btn-outline btn-sm">Request Private Consultation</a>
              </div>
              <div>
                <div class="footer-title">Explore</div>
                <ul class="footer-links">
                  <li><a href="index.html">Salon Home</a></li>
                  <li><a href="services.html">Haircut &amp; Care Menu</a></li>
                  <li><a href="stylists.html">Master Stylists &amp; Lookbook</a></li>
                  <li><a href="requests.html">My Requests</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-title">Salon Location</div>
                <ul class="footer-links">
                  <li>${escapeHtml(cfg.brandName)}</li>
                  <li>${escapeHtml(cfg.address)}</li>
                  <li><a href="requests.html#concierge">Contact Salon →</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-title">Concierge Desk</div>
                <ul class="footer-links">
                  <li>${escapeHtml(cfg.hours)}</li>
                  <li>${escapeHtml(cfg.phoneDisplay)}</li>
                  <li>${escapeHtml(cfg.email)}</li>
                  <li><a href="requests.html">Track Visit Requests</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>&copy; ${new Date().getFullYear()} ${escapeHtml(cfg.brandName)}. Interactive Client Demo Portal.</span>
              <span>Bespoke haircraft • Tailored in-studio consultation</span>
            </div>
          </div>
        </footer>
      `;
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const promoClose = document.getElementById("promoCloseBtn");
    if (promoClose) {
      promoClose.addEventListener("click", function () {
        const strip = document.getElementById("promoStrip");
        if (strip) strip.remove();
        try { window.sessionStorage.setItem("habibs_promo_closed", "1"); } catch (e) {}
      });
    }

    const tray = document.getElementById("visitTray");
    if (tray) {
      tray.innerHTML = `
        <div class="visit-tray-meta">
          <div class="visit-tray-kicker">Curated Visit</div>
          <div class="visit-tray-summary" data-tray-summary>0 services selected</div>
        </div>
        <div class="visit-tray-actions">
          <a href="book.html" class="btn btn-accent btn-sm">Book →</a>
          <button type="button" class="visit-tray-close" id="visitTrayCloseBtn" aria-label="Close floating bar">${ICONS.close}</button>
        </div>
      `;
      document.getElementById("visitTrayCloseBtn").addEventListener("click", function () {
        setTrayClosed(true);
        tray.classList.remove("visible");
      });
      window.addEventListener("resize", updateBagIndicators, { passive: true });
    }

    const bagBtn = document.getElementById("bagDrawerBtn");
    if (bagBtn) bagBtn.addEventListener("click", openBagDrawer);

    const notifBtn = document.getElementById("notifBtn");
    if (notifBtn) notifBtn.addEventListener("click", openNotificationsDrawer);

    window.addEventListener("scroll", function () {
      const sh = document.getElementById("siteHeader");
      if (sh) sh.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

    document.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-select-service]");
      if (!btn) return;
      const serviceId = btn.getAttribute("data-select-service");
      const res = Store.toggleInVisitBag(serviceId);
      updateBagIndicators();
      showToast(res.added ? "Added to your visit list" : "Removed from your visit list");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
    });

    updateBagIndicators();
  }

  window.AtelierUI = {
    ICONS: ICONS,
    escapeHtml: escapeHtml,
    initChrome: initChrome,
    renderServiceCard: renderServiceCard,
    openServiceDetail: openServiceDetail,
    toggleBagFromDetail: toggleBagFromDetail,
    openBagDrawer: openBagDrawer,
    removeFromBag: removeFromBag,
    clearBag: clearBag,
    openNotificationsDrawer: openNotificationsDrawer,
    readNotif: readNotif,
    readAndOpen: readAndOpen,
    markAllRead: markAllRead,
    clearAllNotifs: clearAllNotifs,
    closeSheet: closeSheet,
    updateBagIndicators: updateBagIndicators,
    updateNotifIndicators: updateNotifIndicators,
    showToast: showToast,
    toggleTheme: toggleTheme
  };
})(window, document);
