/* ==========================================================================
   Amjad Habibs Tamluk — Admin View Renderers
   Modules: Dashboard, Requests, Manage Listings, Activity, Attendance,
            Blank Sheet, Employees & Employee Profile Detail
   ========================================================================== */

(function (window) {
  "use strict";

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const IMAGE_PRESETS = [
    { label: "Atelier Salon Hero", path: "assets/images/hero-atelier.jpg" },
    { label: "Signature Layers", path: "assets/images/svc-signature-cut.jpg" },
    { label: "Men's Grooming & Fade", path: "assets/images/svc-mens-grooming.jpg" },
    { label: "Silk Blowout Styling", path: "assets/images/svc-blowout-styling.jpg" },
    { label: "Botanical Scalp Ritual", path: "assets/images/svc-scalp-ritual.jpg" },
    { label: "Japanese Shears Craft", path: "assets/images/stylists-craft.jpg" }
  ];

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadgeClass(status) {
    if (status === "Confirmed") return "badge-confirmed";
    if (status === "Completed") return "badge-completed";
    if (status === "Cancelled") return "badge-cancelled";
    return "badge-pending";
  }

  function formatDateTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
        " • " + d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return iso;
    }
  }

  function formatMonthJoined(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso + "T00:00:00");
      return "joined " + d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    } catch (e) {
      return "";
    }
  }

  function maskValue(val, visibleCount, showPlain) {
    if (!val) return "—";
    if (showPlain) return val;
    const str = String(val);
    if (str.length <= visibleCount) return "•".repeat(str.length);
    return "•".repeat(str.length - visibleCount) + str.slice(-visibleCount);
  }

  window.AdminViews = {
    esc: esc,
    MONTHS: MONTHS,
    IMAGE_PRESETS: IMAGE_PRESETS,

    /* 1. DASHBOARD */
    renderDashboard(Store) {
      const bookings = Store.getBookings();
      const pending = bookings.filter(function (b) { return b.status === "Pending Confirmation"; });
      const services = Store.getServices();
      const featuredCount = services.filter(function (s) { return s.featured; }).length;
      const employees = Store.getEmployees().filter(function (e) { return e.status === "Current"; });
      const today = Store.todayIso();
      const todayAtt = Store.getAttendanceForDate(today);
      const presentToday = employees.filter(function (e) {
        const rec = todayAtt[e.id];
        return rec && (rec.status === "Present" || rec.status === "Half Day");
      }).length;

      const now = new Date();
      const totalPayroll = employees.reduce(function (sum, e) {
        return sum + Store.getEmployeeMonthStats(e.id, now.getFullYear(), now.getMonth()).estimatedSalary;
      }, 0);

      const activity = Store.getActivity().slice(0, 5);

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Operations Overview</span>
            <h1 class="page-title">Salon <em>Dashboard</em></h1>
            <p class="page-sub">Live sync enabled with the Amjad Habibs Tamluk buyer portal across requests, listings, and notifications.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="#requests" class="btn btn-outline btn-sm">Review Requests</a>
            <a href="../index.html" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Preview Buyer Site ↗</a>
          </div>
        </div>

        <div class="kpi-grid">
          <a href="#requests" class="kpi-card">
            <span class="field-label">Pending Requests</span>
            <div class="kpi-val num">${pending.length}</div>
            <span style="font-size:12px;color:var(--ink-muted);">${bookings.length} total requests logged</span>
          </a>
          <a href="#listings" class="kpi-card">
            <span class="field-label">Active Listings</span>
            <div class="kpi-val num">${services.length}</div>
            <span style="font-size:12px;color:var(--ink-muted);">${featuredCount} featured on Home</span>
          </a>
          <a href="#attendance" class="kpi-card">
            <span class="field-label">Present Today</span>
            <div class="kpi-val num">${presentToday} / ${employees.length}</div>
            <span style="font-size:12px;color:var(--ink-muted);">${employees.length} active staff</span>
          </a>
          <a href="#employees" class="kpi-card">
            <span class="field-label">Est. Month Payroll</span>
            <div class="kpi-val num">₹${totalPayroll.toLocaleString("en-IN")}</div>
            <span style="font-size:12px;color:var(--ink-muted);">${MONTHS[now.getMonth()]} ${now.getFullYear()}</span>
          </a>
        </div>

        <div class="grid-2">
          <section class="card" style="display:grid;gap:14px;align-content:start;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <span class="eyebrow">Action Queue</span>
                <h2 class="font-serif" style="font-size:1.55rem;">Pending Requests</h2>
              </div>
              <a href="#requests" class="btn btn-outline btn-sm">View all</a>
            </div>
            ${pending.length === 0
              ? '<div style="padding:20px;border-radius:14px;background:var(--bg-soft);color:var(--ink-muted);text-align:center;font-size:13px;">All appointment requests have been handled.</div>'
              : pending.slice(0, 4).map(function (b) {
                  return `
                    <div style="padding:13px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);display:grid;gap:8px;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                        <strong class="num">#${esc(b.refId)} • ${esc(b.guestName)}</strong>
                        <span class="badge badge-pending num">${esc(b.date)} • ${esc(b.slot)}</span>
                      </div>
                      <div style="font-size:12.5px;color:var(--ink-muted);">
                        ${(b.services || []).map(function (s) { return esc(s.name); }).join(", ")} • ${esc(b.stylistName)}
                      </div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-emerald btn-sm" data-dash-confirm="${esc(b.refId)}">Confirm &amp; Notify</button>
                        <button type="button" class="btn btn-danger btn-sm" data-dash-cancel="${esc(b.refId)}">Decline</button>
                      </div>
                    </div>
                  `;
                }).join("")}
          </section>

          <div style="display:grid;gap:16px;align-content:start;">
            <section class="card" style="display:grid;gap:12px;">
              <div>
                <span class="eyebrow">Buyer Portal Sync</span>
                <h2 class="font-serif" style="font-size:1.55rem;">Send Bell Notification</h2>
                <p style="font-size:12.5px;color:var(--ink-muted);">Broadcast an update straight to the buyer website's notification bell.</p>
              </div>
              <form id="broadcastForm" style="display:grid;gap:10px;">
                <div class="form-grid-2">
                  <input class="input" name="title" placeholder="e.g. Weekend Slots Open" required>
                  <select class="select" name="type">
                    <option value="Salon Update">Salon Update</option>
                    <option value="Chair Availability">Availability</option>
                    <option value="New Look">New Look</option>
                  </select>
                </div>
                <input class="input" name="body" placeholder="Short message visible to buyers..." required>
                <button type="submit" class="btn btn-gold btn-sm">Send to Buyer Bell →</button>
              </form>
            </section>

            <section class="card" style="display:grid;gap:12px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <span class="eyebrow">Audit Trail</span>
                  <h2 class="font-serif" style="font-size:1.45rem;">Recent Activity</h2>
                </div>
                <a href="#activity" class="btn btn-outline btn-sm">Full log</a>
              </div>
              <div style="display:grid;gap:8px;">
                ${activity.map(function (a) {
                  return `
                    <div style="padding:10px 12px;border-radius:12px;background:var(--bg-soft);font-size:12.5px;display:grid;gap:2px;">
                      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <strong>${esc(a.actorName)} <span style="color:var(--gold-text);font-weight:500;">(${esc(a.actorRole)})</span></strong>
                        <span class="num" style="color:var(--ink-subtle);font-size:11px;">${esc(formatDateTime(a.timestamp))}</span>
                      </div>
                      <div style="color:var(--ink-secondary);">${esc(a.action)}: <strong>${esc(a.target)}</strong></div>
                    </div>
                  `;
                }).join("")}
              </div>
            </section>
          </div>
        </div>
      `;
    },

    /* 2. REQUESTS */
    renderRequests(Store, state) {
      const all = Store.getBookings();
      const q = (state.reqQuery || "").toLowerCase().trim();
      const st = state.reqStatus || "All";

      const filtered = all.filter(function (b) {
        if (st !== "All" && b.status !== st) return false;
        if (q) {
          const hay = (b.refId + " " + b.guestName + " " + b.guestPhone + " " + b.stylistName + " " + (b.services || []).map(function (s) { return s.name; }).join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      const statuses = ["All", "Pending Confirmation", "Confirmed", "Completed", "Cancelled"];

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Appointment Desk</span>
            <h1 class="page-title">Guest <em>Requests</em></h1>
            <p class="page-sub">Confirm, reschedule, or follow up on requests submitted through the buyer portal. Status changes push live alerts to the customer.</p>
          </div>
        </div>

        <div class="card" style="display:grid;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
            <input type="search" id="reqSearchInput" class="input" style="max-width:340px;" value="${esc(state.reqQuery || "")}" placeholder="Search ref #HB, guest name, phone, cut...">
            <span class="badge badge-muted num">${filtered.length} requests</span>
          </div>
          <div class="tabs" id="reqStatusTabs">
            ${statuses.map(function (label) {
              const count = label === "All" ? all.length : all.filter(function (b) { return b.status === label; }).length;
              return '<button type="button" class="tab-btn ' + (st === label ? "active" : "") + '" data-req-tab="' + esc(label) + '">' + esc(label === "Pending Confirmation" ? "Pending" : label) + " (" + count + ")</button>";
            }).join("")}
          </div>
        </div>

        <div style="display:grid;gap:12px;">
          ${filtered.length === 0
            ? '<div class="card" style="text-align:center;padding:34px;color:var(--ink-muted);">No appointment requests match your filter.</div>'
            : filtered.map(function (b) {
                const waText = encodeURIComponent(
                  "Hello " + b.guestName + ", this is Amjad Habibs Tamluk confirming your slot #" + b.refId + " on " + b.date + " at " + b.slot + " with " + b.stylistName + "."
                );
                const phoneClean = String(b.guestPhone || "").replace(/[^0-9]/g, "");
                return `
                  <article class="card" style="display:grid;gap:12px;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                      <div>
                        <span class="num" style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:var(--ink-muted);">REF #${esc(b.refId)} • ${esc(b.contactPref || "WhatsApp")}</span>
                        <h3 class="num" style="font-size:1.18rem;font-weight:700;margin-top:2px;">${esc(b.guestName)} — ${esc(b.date)} • ${esc(b.slot)}</h3>
                      </div>
                      <span class="badge ${statusBadgeClass(b.status)}">${esc(b.status)}</span>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;gap:8px 18px;font-size:13px;color:var(--ink-secondary);">
                      <span class="num"><strong>Phone:</strong> <a href="tel:${esc(b.guestPhone)}" style="color:var(--gold-text);">${esc(b.guestPhone)}</a></span>
                      <span><strong>Stylist:</strong> ${esc(b.stylistName)}</span>
                      <span class="num"><strong>Est. Serve Time:</strong> ${b.totalMinutes} min</span>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;gap:6px;">
                      ${(b.services || []).map(function (s) {
                        return '<span class="badge badge-muted num">' + esc(s.name) + " (" + s.duration + "m)</span>";
                      }).join("")}
                    </div>

                    ${b.notes ? '<div style="font-size:12.5px;color:var(--ink-muted);padding:9px 12px;border-radius:10px;background:var(--bg-soft);">Guest Note: ' + esc(b.notes) + "</div>" : ""}

                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border);">
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        ${b.status !== "Confirmed" && b.status !== "Completed" ? '<button type="button" class="btn btn-emerald btn-sm" data-req-action="confirm" data-ref="' + esc(b.refId) + '">Confirm</button>' : ""}
                        ${b.status === "Confirmed" ? '<button type="button" class="btn btn-gold btn-sm" data-req-action="complete" data-ref="' + esc(b.refId) + '">Mark Completed</button>' : ""}
                        ${b.status !== "Cancelled" ? '<button type="button" class="btn btn-outline btn-sm" data-req-action="reschedule" data-ref="' + esc(b.refId) + '">Reschedule</button>' : ""}
                        ${b.status !== "Cancelled" && b.status !== "Completed" ? '<button type="button" class="btn btn-danger btn-sm" data-req-action="cancel" data-ref="' + esc(b.refId) + '">Cancel</button>' : ""}
                      </div>
                      <a href="https://wa.me/${esc(phoneClean || "919830000000")}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp Guest ↗</a>
                    </div>
                  </article>
                `;
              }).join("")}
        </div>
      `;
    },

    /* 3. MANAGE LISTINGS */
    renderListings(Store, state) {
      const services = Store.getServices();
      const cat = state.listingCat || "All";
      const q = (state.listingQuery || "").toLowerCase().trim();
      const cats = ["All", "Signature Cuts", "Men's Grooming", "Styling & Finish", "Scalp & Care"];

      const filtered = services.filter(function (s) {
        if (cat !== "All" && s.category !== cat) return false;
        if (q && (s.name + " " + s.category + " " + s.tier + " " + s.shortDesc).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Buyer Catalog Sync</span>
            <h1 class="page-title">Manage <em>Listings</em></h1>
            <p class="page-sub">Add, edit, feature, or remove haircuts &amp; rituals. Strictly no prices shown—changes appear live on the buyer portal.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="resetListingsBtn">Reset Default Menu</button>
            <button type="button" class="btn btn-gold btn-sm" id="addListingBtn">+ Add Listing</button>
          </div>
        </div>

        <div class="card" style="display:grid;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
            <input type="search" id="listingSearchInput" class="input" style="max-width:340px;" value="${esc(state.listingQuery || "")}" placeholder="Search haircut, fade, tier...">
            <span class="badge badge-muted num">${filtered.length} of ${services.length} listings</span>
          </div>
          <div class="tabs">
            ${cats.map(function (c) {
              return '<button type="button" class="tab-btn ' + (cat === c ? "active" : "") + '" data-list-cat="' + esc(c) + '">' + esc(c) + "</button>";
            }).join("")}
          </div>
        </div>

        <div class="grid-3">
          ${filtered.map(function (s) {
            return `
              <article class="card" style="padding:0;overflow:hidden;display:flex;flex-direction:column;">
                <div style="position:relative;aspect-ratio:16/10;background:var(--bg-soft);">
                  <img src="../${esc(s.image)}" alt="${esc(s.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 22%;">
                  <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:6px;">
                    <span class="badge" style="background:rgba(11,9,8,0.75);color:#fff;">${esc(s.category)}</span>
                    ${s.featured ? '<span class="badge" style="background:var(--gold);color:#14100e;">★ Featured</span>' : ""}
                  </div>
                </div>
                <div style="padding:15px;display:flex;flex-direction:column;gap:8px;flex:1;">
                  <div>
                    <h3 class="font-serif" style="font-size:1.35rem;line-height:1.12;">${esc(s.name)}</h3>
                    <div class="num" style="font-size:12px;color:var(--gold-text);margin-top:2px;">${s.duration} min • ${esc(s.tier)} • ${esc(s.audience)}</div>
                  </div>
                  <p style="font-size:12.5px;color:var(--ink-muted);line-height:1.4;">${esc(s.shortDesc)}</p>
                  <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm ${s.featured ? "btn-gold" : "btn-outline"}" data-toggle-feat="${esc(s.id)}">${s.featured ? "Featured" : "Feature"}</button>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="btn btn-outline btn-sm" data-edit-svc="${esc(s.id)}">Edit</button>
                      <button type="button" class="btn btn-danger btn-sm" data-del-svc="${esc(s.id)}">Delete</button>
                    </div>
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    },

    /* 4. ACTIVITY (WHO CHANGED WHAT WHEN) */
    renderActivity(Store, state) {
      const all = Store.getActivity();
      const mod = state.actModule || "All";
      const actor = state.actActor || "All";
      const q = (state.actQuery || "").toLowerCase().trim();

      const filtered = all.filter(function (a) {
        if (mod !== "All" && a.module !== mod) return false;
        if (actor !== "All" && a.actorName !== actor) return false;
        if (q && (a.actorName + " " + a.action + " " + a.target + " " + a.details).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      const modules = ["All", "Requests", "Listings", "Attendance", "Employees", "Broadcast"];
      const actorNames = ["All"].concat(Store.actors.map(function (x) { return x.name; }));

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Accountability Log</span>
            <h1 class="page-title">Activity <em>Audit</em></h1>
            <p class="page-sub">Tracks exactly who changed what and when across requests, service listings, staff attendance, and employee records.</p>
          </div>
        </div>

        <div class="card" style="display:grid;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <input type="search" id="actSearchInput" class="input" style="flex:1;min-width:200px;" value="${esc(state.actQuery || "")}" placeholder="Search staff member, action, #HB ref, service...">
            <select id="actActorSelect" class="select" style="max-width:210px;">
              ${actorNames.map(function (name) {
                return '<option value="' + esc(name) + '"' + (actor === name ? " selected" : "") + ">" + (name === "All" ? "All Staff Operators" : esc(name)) + "</option>";
              }).join("")}
            </select>
          </div>
          <div class="tabs">
            ${modules.map(function (m) {
              return '<button type="button" class="tab-btn ' + (mod === m ? "active" : "") + '" data-act-mod="' + esc(m) + '">' + esc(m) + "</button>";
            }).join("")}
          </div>
        </div>

        <div style="display:grid;gap:10px;">
          ${filtered.length === 0
            ? '<div class="card" style="text-align:center;padding:30px;color:var(--ink-muted);">No matching activity entries found.</div>'
            : filtered.map(function (a) {
                return `
                  <article class="card" style="padding:15px 18px;display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
                    <div style="display:flex;gap:12px;align-items:flex-start;min-width:0;flex:1;">
                      <div class="emp-avatar" style="width:38px;height:38px;font-size:1rem;">${esc(a.actorName.charAt(0))}</div>
                      <div style="min-width:0;display:grid;gap:3px;">
                        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                          <strong>${esc(a.actorName)}</strong>
                          <span class="badge badge-muted">${esc(a.actorRole)}</span>
                          <span class="badge badge-completed">${esc(a.module)} • ${esc(a.action)}</span>
                        </div>
                        <div style="font-size:13.5px;">Target: <strong>${esc(a.target)}</strong></div>
                        ${a.details ? '<div style="font-size:12.5px;color:var(--ink-muted);">' + esc(a.details) + "</div>" : ""}
                      </div>
                    </div>
                    <div class="num" style="font-size:12px;color:var(--ink-muted);white-space:nowrap;">${esc(formatDateTime(a.timestamp))}</div>
                  </article>
                `;
              }).join("")}
        </div>
      `;
    },

    /* 5. ATTENDANCE */
    renderAttendance(Store, state) {
      const dateIso = state.attDate || Store.todayIso();
      const employees = Store.getEmployees().filter(function (e) { return e.status === "Current"; });
      const dayMap = Store.getAttendanceForDate(dateIso);
      const q = (state.attQuery || "").toLowerCase().trim();

      let present = 0, half = 0, absent = 0, notMarked = 0;
      employees.forEach(function (e) {
        const rec = dayMap[e.id];
        if (!rec) notMarked++;
        else if (rec.status === "Present") present++;
        else if (rec.status === "Half Day") half++;
        else if (rec.status === "Absent") absent++;
      });

      const visible = employees.filter(function (e) {
        return !q || (e.name + " " + e.role).toLowerCase().indexOf(q) !== -1;
      });

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Daily Register</span>
            <h1 class="page-title">Staff <em>Attendance</em></h1>
            <p class="page-sub">Mark daily attendance, in/out timings, and half-days. Feeds straight into employee monthly sheets and estimated payroll.</p>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="markRemainingBtn">Mark Remaining Present</button>
        </div>

        <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="icon-btn" id="attPrevDayBtn" aria-label="Previous day">←</button>
            <input type="date" id="attDatePicker" class="input num" style="width:auto;" value="${esc(dateIso)}">
            <button type="button" class="icon-btn" id="attNextDayBtn" aria-label="Next day">→</button>
            <button type="button" class="btn btn-outline btn-sm" id="attTodayBtn">Today</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <span class="badge badge-confirmed num">Present: ${present}</span>
            <span class="badge badge-pending num">Half Day: ${half}</span>
            <span class="badge badge-cancelled num">Absent: ${absent}</span>
            <span class="badge badge-muted num">Unmarked: ${notMarked}</span>
          </div>
        </div>

        <div style="display:grid;gap:10px;">
          ${visible.map(function (emp) {
            const rec = dayMap[emp.id] || { status: "", inTime: "09:45 AM", outTime: "08:30 PM", note: "" };
            return `
              <article class="card" style="padding:15px 18px;display:grid;gap:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div class="emp-avatar">${esc(emp.name.charAt(0))}</div>
                    <div>
                      <a href="#employee/${esc(emp.id)}" style="font-weight:700;font-size:15px;color:var(--ink);">${esc(emp.name)} →</a>
                      <div style="font-size:12px;color:var(--ink-muted);">${esc(emp.role)} • ${esc(emp.shift)}</div>
                    </div>
                  </div>
                  <div class="att-pills">
                    ${["Present", "Half Day", "Absent", "Leave"].map(function (st) {
                      const active = rec.status === st;
                      return '<button type="button" class="att-pill ' + (active ? "active" : "") + '" data-att-emp="' + esc(emp.id) + '" data-st="' + esc(st) + '">' + esc(st) + "</button>";
                    }).join("")}
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
                  <label class="field">
                    <span class="field-label">In Time</span>
                    <input class="input num" style="min-height:36px;padding:6px 10px;font-size:12.5px;" value="${esc(rec.inTime)}" data-att-in="${esc(emp.id)}" placeholder="09:45 AM">
                  </label>
                  <label class="field">
                    <span class="field-label">Out Time</span>
                    <input class="input num" style="min-height:36px;padding:6px 10px;font-size:12.5px;" value="${esc(rec.outTime)}" data-att-out="${esc(emp.id)}" placeholder="08:30 PM">
                  </label>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    },

    /* 6. BLANK SHEET (Matches Reference Screenshot 1) */
    renderBlankSheet(Store, state) {
      const month = Number(state.bsMonth);
      const year = Number(state.bsYear);
      const empName = state.bsName || "";
      const designation = state.bsRole || "";
      const markSunday = state.bsSunday !== false;
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const monthName = MONTHS[month];
      const cfg = window.AtelierStore.config;

      const rowsHtml = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const dt = new Date(year, month, d);
        const dayStr = dt.toLocaleDateString("en-US", { weekday: "short" });
        const isSun = dt.getDay() === 0;
        const dateStr = String(d).padStart(2, "0") + "/" + String(month + 1).padStart(2, "0") + "/" + year;
        rowsHtml.push(`
          <tr class="${markSunday && isSun ? "sunday-row" : ""}">
            <td>${d}</td>
            <td>${dateStr}</td>
            <td>${dayStr}</td>
            <td>${empName ? esc(empName) : ""}</td>
            <td>${markSunday && isSun ? "Weekly Off" : ""}</td>
            <td></td>
            <td></td>
          </tr>
        `);
      }

      return `
        <div class="page-head no-print">
          <div>
            <span class="eyebrow">Printable Register</span>
            <h1 class="page-title">Blank <em>sheet</em></h1>
            <p class="page-sub">A monthly attendance sheet for anyone — one row per day, with in time, out time and signature to fill in by hand. For a sheet filled in from recorded attendance, open the employee on the Employees page.</p>
          </div>
        </div>

        <div class="sheet-layout">
          <aside class="card no-print" style="display:grid;gap:14px;">
            <label class="field">
              <span class="field-label">Employee Name</span>
              <input class="input" id="bsNameInput" value="${esc(empName)}" placeholder="e.g. Arjun Sen (optional)">
            </label>
            <label class="field">
              <span class="field-label">Designation (optional)</span>
              <input class="input" id="bsRoleInput" value="${esc(designation)}" placeholder="e.g. Senior Stylist">
            </label>
            <div style="display:grid;grid-template-columns:1fr 110px;gap:10px;">
              <label class="field">
                <span class="field-label">Month</span>
                <select class="select" id="bsMonthSelect">
                  ${MONTHS.map(function (m, idx) {
                    return '<option value="' + idx + '"' + (idx === month ? " selected" : "") + ">" + m + "</option>";
                  }).join("")}
                </select>
              </label>
              <label class="field">
                <span class="field-label">Year</span>
                <select class="select num" id="bsYearSelect">
                  ${[2025, 2026, 2027, 2028].map(function (y) {
                    return '<option value="' + y + '"' + (y === year ? " selected" : "") + ">" + y + "</option>";
                  }).join("")}
                </select>
              </label>
            </div>
            <label style="display:flex;align-items:center;gap:9px;font-size:13px;cursor:pointer;">
              <input type="checkbox" id="bsSundayCheck" ${markSunday ? "checked" : ""} style="width:16px;height:16px;accent-color:var(--gold);">
              <span>Mark Sundays as weekly off</span>
            </label>
            <button type="button" class="btn btn-gold" onclick="window.print()">Download PDF</button>
            <button type="button" class="btn btn-outline" onclick="window.print()">Print</button>
          </aside>

          <div>
            <div class="eyebrow no-print" style="margin-bottom:8px;">Preview</div>
            <div class="paper-sheet" id="printableBlankSheet">
              <div class="paper-head">
                <div class="paper-brand">
                  <div class="paper-crest">AH</div>
                  <div>
                    <div style="font-weight:800;font-size:1.15rem;letter-spacing:0.04em;">${esc(cfg.brandName.toUpperCase())}</div>
                    <div style="font-size:11px;color:#5a4d44;">${esc(cfg.address)}</div>
                    <div style="font-size:11px;color:#5a4d44;">${esc(cfg.phoneDisplay)} • ${esc(cfg.email)}</div>
                  </div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#7a5523;">ATTENDANCE SHEET</div>
                  <div style="font-size:14px;font-weight:700;">${esc(monthName)} ${year}</div>
                </div>
              </div>

              <div style="margin-top:14px;">
                <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;color:#7d6f65;">EMPLOYEE NAME</div>
                <div style="font-size:1.45rem;font-weight:700;color:${empName ? "#171311" : "#b8aea4"};letter-spacing:0.02em;">
                  ${empName ? esc(empName.toUpperCase()) : "EMPLOYEE NAME"}
                  ${designation ? '<span style="font-size:12px;font-weight:600;color:#6c5e53;margin-left:8px;">(' + esc(designation) + ")</span>" : ""}
                </div>
                <div class="num" style="font-size:11.5px;color:#63564c;margin-top:3px;">Month: ${esc(monthName)} ${year} • Days in month: ${daysInMonth}</div>
              </div>

              <table class="paper-table">
                <thead>
                  <tr>
                    <th>S. No.</th>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Name</th>
                    <th>In Time</th>
                    <th>Out Time</th>
                    <th>Signature</th>
                  </tr>
                </thead>
                <tbody>
                  ${rowsHtml.join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    },

    /* 7. EMPLOYEES LIST (Matches Reference Screenshot 2) */
    renderEmployees(Store, state) {
      const all = Store.getEmployees();
      const tab = state.empTab || "Current";
      const currentList = all.filter(function (e) { return e.status === "Current"; });
      const leftList = all.filter(function (e) { return e.status === "Left"; });
      const shown = tab === "Left" ? leftList : currentList;
      const todayMap = Store.getAttendanceForDate(Store.todayIso());

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Team Directory</span>
            <h1 class="page-title">Employees</h1>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="addEmpBtn">+ Add employee</button>
        </div>

        <div class="tabs">
          <button type="button" class="tab-btn ${tab === "Current" ? "active" : ""}" data-emp-tab="Current">Current (${currentList.length})</button>
          <button type="button" class="tab-btn ${tab === "Left" ? "active" : ""}" data-emp-tab="Left">Left (${leftList.length})</button>
        </div>

        <div style="display:grid;gap:10px;">
          ${shown.length === 0
            ? '<div class="card" style="text-align:center;padding:30px;color:var(--ink-muted);">No employees in this tab.</div>'
            : shown.map(function (emp) {
                const rec = todayMap[emp.id];
                const attLabel = rec ? rec.status + " today" : "Not marked today";
                const attCls = rec
                  ? (rec.status === "Present" ? "badge-confirmed" : rec.status === "Half Day" ? "badge-pending" : "badge-cancelled")
                  : "badge-muted";
                return `
                  <div class="emp-row" data-open-emp="${esc(emp.id)}">
                    <div style="display:flex;align-items:center;gap:14px;min-width:0;">
                      <div class="emp-avatar">${esc(emp.name.charAt(0).toUpperCase())}</div>
                      <div style="min-width:0;">
                        <div class="font-serif" style="font-size:1.3rem;font-weight:600;line-height:1.15;">${esc(emp.name)}</div>
                        <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">
                          ${esc(emp.role)} ${emp.joiningDate ? "• " + esc(formatMonthJoined(emp.joiningDate)) : ""}
                        </div>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                      <span class="badge ${attCls}">${esc(attLabel)}</span>
                      ${emp.phone ? '<a href="tel:' + esc(emp.phone) + '" class="icon-btn" onclick="event.stopPropagation()" aria-label="Call ' + esc(emp.name) + '">📞</a>' : ""}
                    </div>
                  </div>
                `;
              }).join("")}
        </div>
      `;
    },

    /* 8. EMPLOYEE PROFILE DETAIL (Matches Reference Screenshot 3) */
    renderEmployeeDetail(Store, empId, state) {
      const emp = Store.getEmployeeById(empId);
      if (!emp) {
        return '<div class="card"><p>Employee not found.</p><a href="#employees" class="btn btn-outline btn-sm" style="margin-top:10px;">← Back to Employees</a></div>';
      }

      const showIds = Boolean(state.showSensitiveIds);
      const month = Number(state.empMonth);
      const year = Number(state.empYear);
      const stats = Store.getEmployeeMonthStats(emp.id, year, month);
      const monthLabel = MONTHS[month] + " " + year;
      const cfg = window.AtelierStore.config;

      const filledRows = stats.records.map(function (item) {
        const dt = new Date(year, month, item.day);
        const dayStr = dt.toLocaleDateString("en-US", { weekday: "short" });
        const dateStr = String(item.day).padStart(2, "0") + "/" + String(month + 1).padStart(2, "0") + "/" + year;
        const st = item.record ? item.record.status : (item.isSunday ? "Weekly Off" : "");
        return `
          <tr class="${item.isSunday ? "sunday-row" : ""}">
            <td>${item.day}</td>
            <td>${dateStr}</td>
            <td>${dayStr}</td>
            <td>${esc(st)}</td>
            <td>${item.record ? esc(item.record.inTime || "") : ""}</td>
            <td>${item.record ? esc(item.record.outTime || "") : ""}</td>
            <td></td>
          </tr>
        `;
      }).join("");

      return `
        <div class="no-print" style="display:grid;gap:16px;">
          <div>
            <a href="#employees" class="btn btn-outline btn-sm">← Employees</a>
          </div>

          <section class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div class="emp-avatar lg">${esc(emp.name.charAt(0).toUpperCase())}</div>
              <div>
                <h1 class="font-serif" style="font-size:2rem;line-height:1.05;">${esc(emp.name)}</h1>
                <div style="display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap;">
                  <span style="color:var(--ink-muted);font-size:13.5px;">${esc(emp.role)}</span>
                  <span class="badge ${emp.status === "Current" ? "badge-confirmed" : "badge-cancelled"}">${esc(emp.status)}</span>
                </div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${emp.phone ? '<a href="tel:' + esc(emp.phone) + '" class="btn btn-outline btn-sm num">📞 ' + esc(emp.phone) + "</a>" : ""}
              <button type="button" class="btn btn-outline btn-sm" data-edit-emp="${esc(emp.id)}">✎ Edit</button>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-emp-status="${esc(emp.id)}">
                ${emp.status === "Current" ? "Mark as left" : "Rehire Staff"}
              </button>
            </div>
          </section>

          <div class="grid-2">
            <section class="card" style="display:grid;gap:12px;">
              <span class="eyebrow">Details</span>
              <div class="kv-list">
                <div class="kv-row"><span class="kv-key">Phone</span><span class="kv-val num">${esc(emp.phone || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Email</span><span class="kv-val">${esc(emp.email || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Shift timings</span><span class="kv-val">${esc(emp.shift || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Joining date</span><span class="kv-val num">${esc(emp.joiningDate || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Monthly salary</span><span class="kv-val num">₹${Number(emp.monthlySalary || 0).toLocaleString("en-IN")}</span></div>
                <div class="kv-row"><span class="kv-key">Emergency contact</span><span class="kv-val num">${esc(emp.emergencyContact || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Address</span><span class="kv-val">${esc(emp.address || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Notes</span><span class="kv-val">${esc(emp.notes || "—")}</span></div>
              </div>
            </section>

            <section class="card" style="display:grid;gap:12px;align-content:start;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="eyebrow">ID and Bank</span>
                <button type="button" class="btn btn-outline btn-sm" id="toggleSensitiveBtn">${showIds ? "🙈 Hide" : "👁 Show"}</button>
              </div>
              <div class="kv-list">
                <div class="kv-row"><span class="kv-key">Aadhaar</span><span class="kv-val num">${esc(maskValue(emp.aadhaar, 4, showIds))}</span></div>
                <div class="kv-row"><span class="kv-key">PAN</span><span class="kv-val num">${esc(maskValue(emp.pan, 4, showIds))}</span></div>
                <div class="kv-row"><span class="kv-key">Bank</span><span class="kv-val">${esc(emp.bankName || "—")}</span></div>
                <div class="kv-row"><span class="kv-key">Account number</span><span class="kv-val num">${esc(maskValue(emp.accountNo, 4, showIds))}</span></div>
                <div class="kv-row"><span class="kv-key">IFSC</span><span class="kv-val num">${esc(emp.ifsc || "—")}</span></div>
              </div>
            </section>
          </div>

          <section class="card" style="display:grid;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <span class="eyebrow">Self-Attendance Login</span>
                <p style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">Link this employee's login email so they can mark self-attendance from the staff portal.</p>
              </div>
              <span class="badge ${emp.selfLoginEmail ? "badge-confirmed" : "badge-muted"}">${emp.selfLoginEmail ? "Linked" : "Not linked"}</span>
            </div>
            <form id="selfLoginForm" style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="email" class="input" name="selfEmail" style="max-width:340px;" value="${esc(emp.selfLoginEmail || "")}" placeholder="staff@amjadhabibstamluk.demo" required>
              <button type="submit" class="btn btn-outline btn-sm">Link login</button>
            </form>
          </section>

          <section class="card" style="display:grid;gap:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:10px;">
                <button type="button" class="icon-btn" id="empPrevMonthBtn" aria-label="Previous month">‹</button>
                <h2 class="font-serif" style="font-size:1.55rem;">${esc(monthLabel)}</h2>
                <button type="button" class="icon-btn" id="empNextMonthBtn" aria-label="Next month">›</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold btn-sm" onclick="window.print()">Download sheet</button>
                <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Print</button>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;padding:14px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);">
              <div>
                <span class="eyebrow">Days Present</span>
                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:4px;">
                  <span class="kpi-val num" style="font-size:2.1rem;">${stats.present + stats.halfDay * 0.5}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="badge badge-confirmed num">Present ${stats.present}</span>
                    ${stats.halfDay ? '<span class="badge badge-pending num">Half Day ' + stats.halfDay + "</span>" : ""}
                    ${stats.absent ? '<span class="badge badge-cancelled num">Absent ' + stats.absent + "</span>" : ""}
                    <span class="badge badge-muted num">Not marked ${stats.notMarked}</span>
                  </div>
                </div>
              </div>
              <div class="emp-salary-box">
                <span class="eyebrow">Estimated Salary</span>
                <div class="kpi-val num" style="font-size:2rem;color:var(--ink);margin-top:4px;">₹${stats.estimatedSalary.toLocaleString("en-IN")}</div>
                <div class="num" style="font-size:11.5px;color:var(--ink-muted);">₹${stats.baseSalary.toLocaleString("en-IN")} − ₹${stats.deduction.toLocaleString("en-IN")} for absent / half days (₹${stats.dailyRate}/day)</div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px;">
              ${stats.records.map(function (r) {
                const st = r.record ? r.record.status : (r.isSunday ? "Sun" : "—");
                const bg = !r.record
                  ? (r.isSunday ? "var(--gold-soft)" : "var(--bg-soft)")
                  : (r.record.status === "Present" ? "var(--emerald-soft)" : r.record.status === "Half Day" ? "var(--amber-soft)" : "var(--danger-soft)");
                return `
                  <button type="button" data-quick-day="${esc(r.iso)}" style="padding:7px 6px;border-radius:10px;border:1px solid var(--border);background:${bg};text-align:center;display:grid;gap:2px;">
                    <span class="num" style="font-size:11px;font-weight:700;">${r.day}</span>
                    <span style="font-size:10px;color:var(--ink-secondary);">${esc(st)}</span>
                  </button>
                `;
              }).join("")}
            </div>
          </section>
        </div>

        <!-- Printable Filled Monthly Attendance Sheet (Shown cleanly on Print/PDF) -->
        <div class="paper-sheet print-only-sheet">
          <div class="paper-head">
            <div class="paper-brand">
              <div class="paper-crest">AH</div>
              <div>
                <div style="font-weight:800;font-size:1.15rem;letter-spacing:0.04em;">${esc(cfg.brandName.toUpperCase())}</div>
                <div style="font-size:11px;color:#5a4d44;">${esc(cfg.address)}</div>
                <div style="font-size:11px;color:#5a4d44;">${esc(cfg.phoneDisplay)} • ${esc(cfg.email)}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#7a5523;">FILLED ATTENDANCE SHEET</div>
              <div style="font-size:14px;font-weight:700;">${esc(monthLabel)}</div>
            </div>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12.5px;">
            <div><strong>Employee:</strong> ${esc(emp.name)} (${esc(emp.role)})</div>
            <div class="num"><strong>Present:</strong> ${stats.present} | <strong>Half Day:</strong> ${stats.halfDay} | <strong>Absent:</strong> ${stats.absent} | <strong>Est. Salary:</strong> ₹${stats.estimatedSalary.toLocaleString("en-IN")}</div>
          </div>
          <table class="paper-table">
            <thead>
              <tr><th>S. No.</th><th>Date</th><th>Day</th><th>Status</th><th>In Time</th><th>Out Time</th><th>Signature</th></tr>
            </thead>
            <tbody>${filledRows}</tbody>
          </table>
        </div>
      `;
    },

    /* 9. WHATSAPP MESSAGE (Wallet, Compose + Chat Preview, Verified Alert Numbers, Logs) */
    formatWaText(raw) {
      return esc(raw || "")
        .replace(/\*(.+?)\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
    },

    renderWhatsApp(Store, state) {
      const wa = Store.getWhatsAppState();
      const cost = Number(wa.costPerMsg) || 0.30;
      const balance = Number(wa.balance) || 0;
      const lowBalance = balance < cost;
      const toPhone = state.waPhone || "+91 98300 00000";
      const msgBody = state.waMessage || "Hello! *Amjad Habibs Tamluk* confirms your haircut appointment. Arrive 5 minutes early for your complimentary consultation.";
      const recentGuests = Store.getBookings().slice(0, 3);
      const logFilter = state.waLogFilter || "All";
      const logQuery = (state.waLogQuery || "").toLowerCase().trim();

      const filteredLogs = (wa.logs || []).filter(function (l) {
        if (logFilter !== "All" && l.status !== logFilter) return false;
        if (logQuery && (l.phone + " " + l.category + " " + l.message).toLowerCase().indexOf(logQuery) === -1) return false;
        return true;
      });

      const templates = [
        {
          label: "Slot Confirm",
          cat: "Slot Confirm",
          text: "Hello! Your appointment at *Amjad Habibs Tamluk* is confirmed. We look forward to hosting you at Hospital More, Tamluk."
        },
        {
          label: "Reminder",
          cat: "Reminder",
          text: "Warm reminder from *Amjad Habibs Tamluk*: Your haircut chair is reserved today. Call us if you need to adjust timing."
        },
        {
          label: "Follow-up",
          cat: "Direct Message",
          text: "Thank you for visiting *Amjad Habibs Tamluk*! Hope your cut is sitting effortlessly—let us know if you need a quick fringe touch-up."
        }
      ];

      const nowStr = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

      return `
        <div class="page-head">
          <div>
            <span class="eyebrow">Messaging &amp; Alerts</span>
            <h1 class="page-title">WhatsApp <em>Message</em></h1>
            <p class="page-sub">Send direct messages with live WhatsApp chat preview, manage your recharge wallet, and configure OTP-verified alert numbers for incoming buyer bookings.</p>
          </div>
        </div>

        <!-- Wallet Banner -->
        <section class="card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
          <div style="display:grid;gap:4px;">
            <span class="eyebrow">WhatsApp Wallet Balance</span>
            <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;">
              <span class="kpi-val num" style="font-size:2.2rem;">₹${balance.toFixed(2)}</span>
              <span class="badge ${lowBalance ? "badge-cancelled" : "badge-confirmed"} num">
                ${lowBalance ? "Low Balance • Recharge Needed" : "Active • ₹" + cost.toFixed(2) + " / msg"}
              </span>
            </div>
            <span class="num" style="font-size:12px;color:var(--ink-muted);">Approx. ${Math.floor(balance / cost)} messages available</span>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="waOpenRechargeBtn">+ Add Money</button>
            <button type="button" class="btn btn-danger btn-sm" id="waZeroDemoBtn" title="Test low balance skip behavior">Set ₹0</button>
          </div>
        </section>

        <!-- Direct Message Composer + Live Chat Preview -->
        <div class="grid-2" style="align-items:start;">
          <section class="card" style="display:grid;gap:12px;">
            <div>
              <span class="eyebrow">Direct Message</span>
              <h2 class="font-serif" style="font-size:1.55rem;">Send to Any Number</h2>
            </div>

            ${recentGuests.length ? `
              <div style="display:grid;gap:6px;">
                <span class="field-label">Quick Pick Recent Guest</span>
                <div class="tabs">
                  ${recentGuests.map(function (g) {
                    return '<button type="button" class="tab-btn" data-wa-pick-guest="' + esc(g.guestPhone) + '" data-wa-guest-name="' + esc(g.guestName) + '">' + esc(g.guestName) + "</button>";
                  }).join("")}
                </div>
              </div>
            ` : ""}

            <form id="waComposeForm" style="display:grid;gap:12px;">
              <div class="form-grid-2">
                <label class="field">
                  <span class="field-label">Recipient Mobile Number *</span>
                  <input type="tel" class="input num" id="waToInput" name="phone" value="${esc(toPhone)}" placeholder="+91 98300 00000" required>
                </label>
                <label class="field">
                  <span class="field-label">Category</span>
                  <select class="select" id="waCatSelect" name="category">
                    <option value="Direct Message">Direct Message</option>
                    <option value="Slot Confirm">Slot Confirm</option>
                    <option value="Reminder">Reminder</option>
                  </select>
                </label>
              </div>

              <div style="display:grid;gap:6px;">
                <span class="field-label">Templates</span>
                <div class="tabs">
                  ${templates.map(function (t, i) {
                    return '<button type="button" class="tab-btn" data-wa-tpl="' + i + '">' + esc(t.label) + "</button>";
                  }).join("")}
                </div>
              </div>

              <label class="field">
                <span class="field-label">Message Text (use *text* for bold)</span>
                <textarea class="textarea" id="waMsgInput" name="message" rows="4" required>${esc(msgBody)}</textarea>
              </label>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="num" style="font-size:12px;color:var(--ink-muted);">Deducts ₹${cost.toFixed(2)} on send</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <a href="https://wa.me/${esc(toPhone.replace(/[^0-9]/g, ""))}?text=${encodeURIComponent(msgBody)}" id="waOpenAppLink" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open App ↗</a>
                  <button type="submit" class="btn btn-gold btn-sm">Send Message →</button>
                </div>
              </div>
            </form>
          </section>

          <!-- Realistic WhatsApp Chat Preview -->
          <section class="card" style="display:grid;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="eyebrow">Live Preview</span>
              <span class="badge badge-muted num" id="waPreviewTo">To: ${esc(toPhone)}</span>
            </div>

            <div class="wa-phone">
              <div class="wa-header">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <div class="wa-avatar">AH</div>
                  <div style="min-width:0;">
                    <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:5px;">
                      <span>Amjad Habibs Tamluk</span>
                      <span style="width:14px;height:14px;border-radius:50%;background:#25d366;color:#fff;font-size:9px;display:inline-grid;place-items:center;">✓</span>
                    </div>
                    <div style="font-size:11px;opacity:0.82;">Official Business Account</div>
                  </div>
                </div>
                <span style="font-size:13px;opacity:0.8;">⋮</span>
              </div>

              <div class="wa-wallpaper">
                <span class="wa-date-chip">TODAY</span>
                <div class="wa-bubble" id="waPreviewBubble">
                  <div id="waPreviewText">${this.formatWaText(msgBody)}</div>
                  <div class="wa-bubble-meta">
                    <span class="num">${esc(nowStr)}</span>
                    <span class="wa-ticks">✓✓</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- New Booking Alert Numbers (OTP Verified + ON/OFF Switch) -->
        <section class="card" style="display:grid;gap:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <span class="eyebrow">Auto-Alert Receivers</span>
              <h2 class="font-serif" style="font-size:1.55rem;">New Request Alert Numbers</h2>
              <p style="font-size:12.5px;color:var(--ink-muted);">When a customer submits a booking request on the buyer website, active verified numbers receive an automatic WhatsApp alert (₹${cost.toFixed(2)} each).</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="waSimulateAlertBtn">Simulate New Booking Alert</button>
          </div>

          <form id="waAddAlertForm" style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;padding:12px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);">
            <label class="field" style="flex:1;min-width:160px;">
              <span class="field-label">Contact Label</span>
              <input class="input" name="label" placeholder="e.g. Owner Phone / Desk" required>
            </label>
            <label class="field" style="flex:1;min-width:170px;">
              <span class="field-label">WhatsApp Number</span>
              <input type="tel" class="input num" name="phone" placeholder="+91 98XXX XXXXX" required>
            </label>
            <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px;">Add &amp; Send OTP</button>
          </form>

          <div style="display:grid;gap:10px;">
            ${wa.alerts.length === 0
              ? '<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:13px;">No alert numbers added yet.</div>'
              : wa.alerts.map(function (al) {
                  return `
                    <div style="padding:13px 14px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);display:grid;gap:10px;">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                        <div>
                          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            <strong>${esc(al.label)}</strong>
                            <span class="badge ${al.verified ? "badge-confirmed" : "badge-pending"}">${al.verified ? "✓ OTP Verified" : "Pending OTP"}</span>
                            ${al.verified ? '<span class="badge ' + (al.enabled ? "badge-confirmed" : "badge-muted") + '">' + (al.enabled ? "Alerts ON" : "Alerts OFF") + "</span>" : ""}
                          </div>
                          <div class="num" style="font-size:13px;color:var(--ink-muted);margin-top:2px;">${esc(al.phone)}</div>
                        </div>

                        <div style="display:flex;align-items:center;gap:10px;">
                          ${al.verified ? `
                            <label class="wa-switch" title="Toggle new request alerts ON / OFF">
                              <input type="checkbox" data-wa-toggle="${esc(al.id)}" ${al.enabled ? "checked" : ""}>
                              <span class="wa-switch-slider"></span>
                            </label>
                          ` : ""}
                          <button type="button" class="btn btn-danger btn-sm" data-wa-remove="${esc(al.id)}">Remove</button>
                        </div>
                      </div>

                      ${!al.verified ? `
                        <form class="wa-otp-form" data-wa-verify-form="${esc(al.id)}" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:8px;border-top:1px solid var(--border);">
                          <span class="badge badge-completed num">Demo OTP: ${esc(al.pendingOtp)}</span>
                          <input type="text" class="input num" name="otp" maxlength="4" style="width:120px;min-height:36px;padding:6px 10px;" placeholder="Enter 4-digit OTP" required>
                          <button type="submit" class="btn btn-gold btn-sm">Verify &amp; Turn ON</button>
                          <button type="button" class="btn btn-outline btn-sm" data-wa-resend="${esc(al.id)}">Resend OTP</button>
                        </form>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
          </div>
        </section>

        <!-- Recent Alerts / Sent Messages Log (Matches Reference Screenshot) -->
        <section class="card" style="display:grid;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="eyebrow">◷ Recent Alerts &amp; Sent Log</span>
            <div class="tabs">
              <button type="button" class="tab-btn ${logFilter === "All" ? "active" : ""}" data-wa-log-tab="All">All (${wa.logs.length})</button>
              <button type="button" class="tab-btn ${logFilter === "Sent" ? "active" : ""}" data-wa-log-tab="Sent">Sent</button>
              <button type="button" class="tab-btn ${logFilter === "Skipped — low balance" ? "active" : ""}" data-wa-log-tab="Skipped — low balance">Skipped</button>
            </div>
          </div>

          <input type="search" id="waLogSearchInput" class="input" style="max-width:340px;" value="${esc(state.waLogQuery || "")}" placeholder="Search phone, category, or message...">

          <div>
            ${filteredLogs.length === 0
              ? '<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:13px;">No WhatsApp message logs match this filter.</div>'
              : filteredLogs.map(function (l) {
                  const isSent = l.status === "Sent";
                  return `
                    <div class="wa-log-row">
                      <div style="min-width:0;flex:1;">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                          <span class="badge ${isSent ? "badge-confirmed" : "badge-pending"}">${esc(l.status)}</span>
                          <span style="font-size:13px;font-weight:600;" class="num">${esc(l.category)} • ${esc(l.phone)}</span>
                        </div>
                        <div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">${esc(l.message)}</div>
                      </div>
                      <div style="display:flex;align-items:center;gap:14px;flex-shrink:0;" class="num">
                        <span style="font-size:12.5px;color:var(--ink-secondary);min-width:44px;text-align:right;">${isSent ? "₹" + Number(l.cost).toFixed(2) : ""}</span>
                        <span style="font-size:12px;color:var(--ink-muted);">${esc(formatDateTime(l.createdAt))}</span>
                      </div>
                    </div>
                  `;
                }).join("")}
          </div>
        </section>
      `;
    }
  };
})(window);
