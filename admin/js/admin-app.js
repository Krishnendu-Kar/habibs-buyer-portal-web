/* ==========================================================================
   Alfaz Habibs Tamluk — Admin Router, Modals & Event Wiring
   ========================================================================== */

(function (window, document) {
  "use strict";

  const Store = window.AdminStore;
  const Views = window.AdminViews;
  const esc = Views.esc;

  const now = new Date();
  const state = {
    route: "dashboard",
    empId: null,
    reqStatus: "All",
    reqQuery: "",
    listingCat: "All",
    listingQuery: "",
    actModule: "All",
    actActor: "All",
    actQuery: "",
    attDate: Store.todayIso(),
    attQuery: "",
    bsName: "",
    bsRole: "",
    bsMonth: now.getMonth(),
    bsYear: now.getFullYear(),
    bsSunday: true,
    empTab: "Current",
    empMonth: now.getMonth(),
    empYear: now.getFullYear(),
    showSensitiveIds: false,
    waPhone: "+91 98300 00000",
    waMessage: "Hello! *Alfaz Habibs Tamluk* confirms your haircut appointment. Arrive 5 minutes early for your complimentary consultation.",
    waLogFilter: "All",
    waLogQuery: ""
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("adminToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2500);
  }

  function openModal(html) {
    const backdrop = document.getElementById("adminModal");
    document.getElementById("adminModalPanel").innerHTML = html;
    backdrop.classList.add("open");
  }

  function closeModal() {
    document.getElementById("adminModal").classList.remove("open");
  }

  function openSidebar(open) {
    document.getElementById("adminSidebar").classList.toggle("open", open);
    document.getElementById("sidebarBackdrop").classList.toggle("open", open);
  }

  function parseRoute() {
    const raw = (window.location.hash || "#dashboard").slice(1);
    if (raw.indexOf("employee/") === 0) {
      state.route = "employee";
      state.empId = decodeURIComponent(raw.slice("employee/".length));
    } else if (["dashboard", "requests", "listings", "whatsapp", "activity", "attendance", "blank-sheet", "employees"].indexOf(raw) !== -1) {
      state.route = raw;
      state.empId = null;
    } else {
      state.route = "dashboard";
      state.empId = null;
    }
  }

  function updateSidebarHighlight() {
    const pendingCount = Store.getBookings().filter(function (b) { return b.status === "Pending Confirmation"; }).length;
    const badge = document.getElementById("navPendingBadge");
    if (badge) {
      badge.textContent = pendingCount > 0 ? String(pendingCount) : "";
      badge.style.display = pendingCount > 0 ? "inline-flex" : "none";
    }

    const activeRoute = state.route === "employee" ? "employees" : state.route;
    document.querySelectorAll(".side-nav .nav-item").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + activeRoute);
    });
  }

  function render() {
    parseRoute();
    updateSidebarHighlight();
    const mount = document.getElementById("adminMainView");

    if (state.route === "dashboard") mount.innerHTML = Views.renderDashboard(Store);
    else if (state.route === "requests") mount.innerHTML = Views.renderRequests(Store, state);
    else if (state.route === "listings") mount.innerHTML = Views.renderListings(Store, state);
    else if (state.route === "whatsapp") mount.innerHTML = Views.renderWhatsApp(Store, state);
    else if (state.route === "activity") mount.innerHTML = Views.renderActivity(Store, state);
    else if (state.route === "attendance") mount.innerHTML = Views.renderAttendance(Store, state);
    else if (state.route === "blank-sheet") mount.innerHTML = Views.renderBlankSheet(Store, state);
    else if (state.route === "employees") mount.innerHTML = Views.renderEmployees(Store, state);
    else if (state.route === "employee") mount.innerHTML = Views.renderEmployeeDetail(Store, state.empId, state);

    bindViewEvents();
  }

  function openRescheduleModal(refId) {
    const booking = Store.getBookings().find(function (b) { return b.refId === refId; });
    if (!booking) return;
    const slots = ["10:30 AM", "11:45 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM", "07:00 PM", "08:00 PM"];
    const stylists = ["Any Available Master Stylist"].concat(window.AtelierStore.getStylists().map(function (s) { return s.name; }));

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="eyebrow">Reschedule Request</span>
          <h3 class="font-serif" style="font-size:1.6rem;">#${esc(booking.refId)} • ${esc(booking.guestName)}</h3>
        </div>
        <button type="button" class="icon-btn" onclick="AdminApp.closeModal()">✕</button>
      </div>
      <form id="rescheduleForm" style="display:grid;gap:12px;">
        <label class="field">
          <span class="field-label">New Date</span>
          <input type="date" class="input num" name="date" value="${esc(booking.date)}" required>
        </label>
        <label class="field">
          <span class="field-label">New Slot</span>
          <select class="select num" name="slot">
            ${slots.map(function (sl) { return '<option value="' + esc(sl) + '"' + (booking.slot === sl ? " selected" : "") + ">" + esc(sl) + "</option>"; }).join("")}
          </select>
        </label>
        <label class="field">
          <span class="field-label">Assign Stylist</span>
          <select class="select" name="stylistName">
            ${stylists.map(function (st) { return '<option value="' + esc(st) + '"' + (booking.stylistName === st ? " selected" : "") + ">" + esc(st) + "</option>"; }).join("")}
          </select>
        </label>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="AdminApp.closeModal()">Cancel</button>
          <button type="submit" class="btn btn-gold btn-sm">Save &amp; Notify Guest</button>
        </div>
      </form>
    `);

    document.getElementById("rescheduleForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const newDate = fd.get("date");
      const newSlot = fd.get("slot");
      const newSty = fd.get("stylistName");
      Store.updateBooking(refId, {
        date: newDate,
        slot: newSlot,
        stylistName: newSty,
        status: "Confirmed"
      }, "Rescheduled Request", booking.date + " " + booking.slot + " -> " + newDate + " " + newSlot + " (" + newSty + ")");
      closeModal();
      render();
      showToast("Rescheduled #" + refId + " & notified buyer");
    });
  }

  function openListingModal(existingId) {
    const svc = existingId ? Store.getServices().find(function (s) { return s.id === existingId; }) : null;
    const isNew = !svc;
    const cur = svc || {
      id: "svc-" + Date.now(),
      name: "",
      category: "Signature Cuts",
      audience: "Unisex",
      duration: 45,
      tier: "Master Stylist",
      featured: true,
      image: Views.IMAGE_PRESETS[0].path,
      shortDesc: "",
      inclusions: ["Consultation", "Detox Wash", "Precision Cut"],
      bestFor: ["All Hair Textures"],
      ritual: ["Consultation", "Wash & Scalp Press", "Precision Cut", "Signature Finish"]
    };

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="eyebrow">Buyer Service Catalog (Zero Price)</span>
          <h3 class="font-serif" style="font-size:1.6rem;">${isNew ? "Add New Listing" : "Edit Listing"}</h3>
        </div>
        <button type="button" class="icon-btn" onclick="AdminApp.closeModal()">✕</button>
      </div>
      <form id="listingForm" style="display:grid;gap:12px;">
        <label class="field">
          <span class="field-label">Service Title *</span>
          <input class="input" name="name" value="${esc(cur.name)}" required placeholder="e.g. Textured Bob & Gloss">
        </label>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Category</span>
            <select class="select" name="category">
              ${["Signature Cuts", "Men's Grooming", "Styling & Finish", "Scalp & Care"].map(function (c) {
                return '<option value="' + esc(c) + '"' + (cur.category === c ? " selected" : "") + ">" + esc(c) + "</option>";
              }).join("")}
            </select>
          </label>
          <label class="field">
            <span class="field-label">Audience</span>
            <select class="select" name="audience">
              ${["Unisex", "Women", "Men"].map(function (a) {
                return '<option value="' + esc(a) + '"' + (cur.audience === a ? " selected" : "") + ">" + esc(a) + "</option>";
              }).join("")}
            </select>
          </label>
        </div>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Serve Min</span>
            <input type="number" min="15" max="180" class="input num" name="duration" value="${esc(cur.duration)}" required>
          </label>
          <label class="field">
            <span class="field-label">Stylist Tier</span>
            <input class="input" name="tier" value="${esc(cur.tier)}" required>
          </label>
        </div>
        <label class="field">
          <span class="field-label">Photo Preset</span>
          <select class="select" name="image">
            ${Views.IMAGE_PRESETS.map(function (p) {
              return '<option value="' + esc(p.path) + '"' + (cur.image === p.path ? " selected" : "") + ">" + esc(p.label) + "</option>";
            }).join("")}
          </select>
        </label>
        <label class="field">
          <span class="field-label">Short Description *</span>
          <textarea class="textarea" name="shortDesc" required>${esc(cur.shortDesc)}</textarea>
        </label>
        <label class="field">
          <span class="field-label">Inclusions (comma separated)</span>
          <input class="input" name="inclusions" value="${esc((cur.inclusions || []).join(", "))}">
        </label>
        <label class="field">
          <span class="field-label">Chair Ritual Steps (one per line)</span>
          <textarea class="textarea" name="ritual">${esc((cur.ritual || []).join("\n"))}</textarea>
        </label>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;">
          <input type="checkbox" name="featured" ${cur.featured ? "checked" : ""} style="width:16px;height:16px;accent-color:var(--gold);">
          <span>Feature on Buyer Portal Home page</span>
        </label>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="AdminApp.closeModal()">Cancel</button>
          <button type="submit" class="btn btn-gold btn-sm">${isNew ? "Create Listing" : "Save Changes"}</button>
        </div>
      </form>
    `);

    document.getElementById("listingForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const updated = {
        id: cur.id,
        name: String(fd.get("name")).trim(),
        category: String(fd.get("category")),
        audience: String(fd.get("audience")),
        duration: Number(fd.get("duration")) || 45,
        tier: String(fd.get("tier")).trim(),
        featured: Boolean(fd.get("featured")),
        image: String(fd.get("image")),
        shortDesc: String(fd.get("shortDesc")).trim(),
        inclusions: String(fd.get("inclusions")).split(",").map(function (x) { return x.trim(); }).filter(Boolean),
        bestFor: cur.bestFor && cur.bestFor.length ? cur.bestFor : ["All Hair Textures"],
        ritual: String(fd.get("ritual")).split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean)
      };
      Store.saveService(updated, isNew);
      closeModal();
      render();
      showToast(isNew ? "Listing added to buyer menu" : "Listing updated & synced");
    });
  }

  function openEmployeeModal(existingId) {
    const emp = existingId ? Store.getEmployeeById(existingId) : null;
    const isNew = !emp;
    const cur = emp || {
      id: "emp-" + Date.now(),
      name: "",
      role: "",
      status: "Current",
      phone: "",
      email: "",
      shift: "10:00 AM – 8:30 PM",
      joiningDate: Store.todayIso(),
      monthlySalary: 15000,
      emergencyContact: "",
      address: "Tamluk, Purba Medinipur, WB 721636",
      notes: "",
      aadhaar: "",
      pan: "",
      bankName: "",
      accountNo: "",
      ifsc: "",
      selfLoginEmail: ""
    };

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="eyebrow">Staff Record</span>
          <h3 class="font-serif" style="font-size:1.6rem;">${isNew ? "Add Employee" : "Edit " + esc(cur.name)}</h3>
        </div>
        <button type="button" class="icon-btn" onclick="AdminApp.closeModal()">✕</button>
      </div>
      <form id="employeeForm" style="display:grid;gap:12px;">
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Full Name *</span>
            <input class="input" name="name" value="${esc(cur.name)}" required>
          </label>
          <label class="field">
            <span class="field-label">Role / Designation *</span>
            <input class="input" name="role" value="${esc(cur.role)}" required>
          </label>
        </div>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Phone *</span>
            <input class="input num" name="phone" value="${esc(cur.phone)}" required>
          </label>
          <label class="field">
            <span class="field-label">Monthly Salary (₹) *</span>
            <input type="number" min="0" class="input num" name="monthlySalary" value="${esc(cur.monthlySalary)}" required>
          </label>
        </div>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Shift Timings</span>
            <input class="input" name="shift" value="${esc(cur.shift)}">
          </label>
          <label class="field">
            <span class="field-label">Joining Date</span>
            <input type="date" class="input num" name="joiningDate" value="${esc(cur.joiningDate)}">
          </label>
        </div>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Email</span>
            <input type="email" class="input" name="email" value="${esc(cur.email)}">
          </label>
          <label class="field">
            <span class="field-label">Emergency Contact</span>
            <input class="input" name="emergencyContact" value="${esc(cur.emergencyContact)}">
          </label>
        </div>
        <label class="field">
          <span class="field-label">Address</span>
          <input class="input" name="address" value="${esc(cur.address)}">
        </label>
        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Aadhaar</span>
            <input class="input num" name="aadhaar" value="${esc(cur.aadhaar)}">
          </label>
          <label class="field">
            <span class="field-label">PAN</span>
            <input class="input num" name="pan" value="${esc(cur.pan)}">
          </label>
        </div>
        <div class="form-grid-3">
          <label class="field"><span class="field-label">Bank</span><input class="input" name="bankName" value="${esc(cur.bankName)}"></label>
          <label class="field"><span class="field-label">Account No.</span><input class="input num" name="accountNo" value="${esc(cur.accountNo)}"></label>
          <label class="field"><span class="field-label">IFSC</span><input class="input num" name="ifsc" value="${esc(cur.ifsc)}"></label>
        </div>
        <label class="field">
          <span class="field-label">Notes</span>
          <input class="input" name="notes" value="${esc(cur.notes)}">
        </label>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="AdminApp.closeModal()">Cancel</button>
          <button type="submit" class="btn btn-gold btn-sm">${isNew ? "Add Employee" : "Save Profile"}</button>
        </div>
      </form>
    `);

    document.getElementById("employeeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const saved = Object.assign({}, cur, {
        name: String(fd.get("name")).trim(),
        role: String(fd.get("role")).trim(),
        phone: String(fd.get("phone")).trim(),
        monthlySalary: Number(fd.get("monthlySalary")) || 0,
        shift: String(fd.get("shift")).trim(),
        joiningDate: String(fd.get("joiningDate")),
        email: String(fd.get("email")).trim(),
        emergencyContact: String(fd.get("emergencyContact")).trim(),
        address: String(fd.get("address")).trim(),
        aadhaar: String(fd.get("aadhaar")).trim(),
        pan: String(fd.get("pan")).trim(),
        bankName: String(fd.get("bankName")).trim(),
        accountNo: String(fd.get("accountNo")).trim(),
        ifsc: String(fd.get("ifsc")).trim(),
        notes: String(fd.get("notes")).trim()
      });
      Store.saveEmployee(saved, isNew);
      closeModal();
      if (isNew) {
        window.location.hash = "employee/" + saved.id;
      } else {
        render();
      }
      showToast(isNew ? "Employee added" : "Profile saved");
    });
  }

  function openRechargeModal() {
    const wa = Store.getWhatsAppState();
    const curBal = Number(wa.balance) || 0;
    const cost = Number(wa.costPerMsg) || 0.30;
    let selectedAmt = 250;

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="eyebrow">WhatsApp Credits</span>
          <h3 class="font-serif" style="font-size:1.65rem;">Add Money to Wallet</h3>
        </div>
        <button type="button" class="icon-btn" onclick="AdminApp.closeModal()">✕</button>
      </div>

      <div style="padding:12px 14px;border-radius:14px;background:var(--bg-soft);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span style="font-size:12.5px;color:var(--ink-muted);">Current Balance</span>
        <strong class="num" style="font-size:1.15rem;color:var(--gold-text);">₹${curBal.toFixed(2)} (${Math.floor(curBal / cost)} msgs)</strong>
      </div>

      <form id="waRechargeModalForm" style="display:grid;gap:14px;">
        <div class="field">
          <span class="field-label">Quick Select Amount</span>
          <div class="tabs" id="waPresetTabs">
            ${[100, 250, 500, 1000].map(function (amt) {
              return '<button type="button" class="tab-btn num ' + (amt === selectedAmt ? "active" : "") + '" data-modal-amt="' + amt + '">₹' + amt + " (~" + Math.floor(amt / cost) + " msgs)</button>";
            }).join("")}
          </div>
        </div>

        <div class="form-grid-2">
          <label class="field">
            <span class="field-label">Recharge Amount (₹) *</span>
            <input type="number" min="10" step="10" class="input num" id="waModalAmtInput" name="amount" value="${selectedAmt}" required>
          </label>
          <label class="field">
            <span class="field-label">Payment Method</span>
            <select class="select" name="method">
              <option value="UPI (GPay / PhonePe)">UPI (GPay / PhonePe)</option>
              <option value="Debit / Credit Card">Debit / Credit Card</option>
              <option value="NetBanking">NetBanking</option>
            </select>
          </label>
        </div>

        <div style="padding:12px 14px;border-radius:14px;background:var(--gold-soft);border:1px solid var(--border-strong);display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;">
          <span>Projected New Balance</span>
          <strong class="num" id="waProjectedBal">₹${(curBal + selectedAmt).toFixed(2)}</strong>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="AdminApp.closeModal()">Cancel</button>
          <button type="submit" class="btn btn-gold btn-sm" id="waModalSubmitBtn">Add ₹${selectedAmt} to Wallet →</button>
        </div>
      </form>
    `);

    const amtInput = document.getElementById("waModalAmtInput");
    const projEl = document.getElementById("waProjectedBal");
    const subBtn = document.getElementById("waModalSubmitBtn");

    function updateModalCalc(val) {
      const n = Math.max(0, Number(val) || 0);
      projEl.textContent = "₹" + (curBal + n).toFixed(2);
      subBtn.textContent = "Add ₹" + n + " to Wallet →";
      document.querySelectorAll("#waPresetTabs [data-modal-amt]").forEach(function (b) {
        b.classList.toggle("active", Number(b.getAttribute("data-modal-amt")) === n);
      });
    }

    document.getElementById("waPresetTabs").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-modal-amt]");
      if (!btn) return;
      const val = Number(btn.getAttribute("data-modal-amt"));
      amtInput.value = val;
      updateModalCalc(val);
    });

    amtInput.addEventListener("input", function () { updateModalCalc(amtInput.value); });

    document.getElementById("waRechargeModalForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const amt = Number(fd.get("amount"));
      if (amt < 10) {
        showToast("Minimum recharge is ₹10");
        return;
      }
      Store.rechargeWallet(amt);
      closeModal();
      render();
      showToast("Added ₹" + amt + " via " + fd.get("method"));
    });
  }

  function openDemoLoginModal() {
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="eyebrow">Demo Access Control</span>
          <h3 class="font-serif" style="font-size:1.75rem;">Alfaz Habibs Admin Sign-In</h3>
        </div>
        <button type="button" class="icon-btn" onclick="AdminApp.closeModal()">✕</button>
      </div>
      <p style="font-size:13px;color:var(--ink-muted);">Select an operator profile to test role attribution in the Activity audit log.</p>
      <div style="display:grid;gap:8px;">
        ${Store.actors.map(function (a) {
          return `
            <button type="button" class="emp-row" data-demo-login="${esc(a.id)}" style="padding:12px 14px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="emp-avatar" style="width:38px;height:38px;font-size:1rem;">${esc(a.name.charAt(0))}</div>
                <div style="text-align:left;">
                  <div style="font-weight:700;">${esc(a.name)}</div>
                  <div style="font-size:12px;color:var(--ink-muted);">${esc(a.role)} • ${esc(a.email)}</div>
                </div>
              </div>
              <span class="badge badge-completed">PIN ${esc(a.pin)}</span>
            </button>
          `;
        }).join("")}
      </div>
    `);

    document.querySelectorAll("[data-demo-login]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-demo-login");
        Store.setActiveActor(id);
        ["actorRoleSelect", "sidebarRoleSelect"].forEach(function (selId) {
          const el = document.getElementById(selId);
          if (el) el.value = id;
        });
        const actor = Store.getActiveActor();
        Store.logActivity("Auth", "Signed In", actor.name, "Switched active admin operator (" + actor.role + ")");
        closeModal();
        render();
        showToast("Signed in as " + actor.name);
      });
    });
  }

  function bindViewEvents() {
    document.querySelectorAll("[data-dash-confirm]").forEach(function (b) {
      b.addEventListener("click", function () {
        const refId = b.getAttribute("data-dash-confirm");
        Store.updateBooking(refId, { status: "Confirmed" }, "Confirmed Request", "Confirmed from Dashboard quick queue");
        render();
        showToast("Confirmed #" + refId + " & notified buyer");
      });
    });
    document.querySelectorAll("[data-dash-cancel]").forEach(function (b) {
      b.addEventListener("click", function () {
        const refId = b.getAttribute("data-dash-cancel");
        Store.updateBooking(refId, { status: "Cancelled" }, "Cancelled Request", "Declined from Dashboard quick queue");
        render();
        showToast("Cancelled #" + refId);
      });
    });
    const bcast = document.getElementById("broadcastForm");
    if (bcast) {
      bcast.addEventListener("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(e.target);
        Store.broadcastBuyerAlert(String(fd.get("title")).trim(), String(fd.get("body")).trim(), String(fd.get("type")));
        e.target.reset();
        render();
        showToast("Alert pushed to Buyer Portal Bell!");
      });
    }

    const reqSearch = document.getElementById("reqSearchInput");
    if (reqSearch) {
      reqSearch.addEventListener("input", function (e) {
        state.reqQuery = e.target.value;
        render();
        const el = document.getElementById("reqSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll("[data-req-tab]").forEach(function (b) {
      b.addEventListener("click", function () { state.reqStatus = b.getAttribute("data-req-tab"); render(); });
    });
    document.querySelectorAll("[data-req-action]").forEach(function (b) {
      b.addEventListener("click", function () {
        const action = b.getAttribute("data-req-action");
        const ref = b.getAttribute("data-ref");
        if (action === "confirm") {
          Store.updateBooking(ref, { status: "Confirmed" }, "Confirmed Request", "Slot approved & customer notified");
          render();
          showToast("Confirmed #" + ref + " & notified buyer");
        } else if (action === "complete") {
          Store.updateBooking(ref, { status: "Completed" }, "Completed Visit", "Marked service finished");
          render();
          showToast("Marked #" + ref + " completed");
        } else if (action === "cancel") {
          Store.updateBooking(ref, { status: "Cancelled" }, "Cancelled Request", "Cancelled by admin desk");
          render();
          showToast("Cancelled #" + ref);
        } else if (action === "reschedule") {
          openRescheduleModal(ref);
        }
      });
    });

    const listSearch = document.getElementById("listingSearchInput");
    if (listSearch) {
      listSearch.addEventListener("input", function (e) {
        state.listingQuery = e.target.value;
        render();
        const el = document.getElementById("listingSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll("[data-list-cat]").forEach(function (b) {
      b.addEventListener("click", function () { state.listingCat = b.getAttribute("data-list-cat"); render(); });
    });
    const addListBtn = document.getElementById("addListingBtn");
    if (addListBtn) addListBtn.addEventListener("click", function () { openListingModal(null); });
    const resetListBtn = document.getElementById("resetListingsBtn");
    if (resetListBtn) {
      resetListBtn.addEventListener("click", function () {
        Store.resetServicesToDefault();
        render();
        showToast("Restored default 12-service menu");
      });
    }
    document.querySelectorAll("[data-toggle-feat]").forEach(function (b) {
      b.addEventListener("click", function () {
        Store.toggleServiceFeatured(b.getAttribute("data-toggle-feat"));
        render();
        showToast("Updated featured showcase");
      });
    });
    document.querySelectorAll("[data-edit-svc]").forEach(function (b) {
      b.addEventListener("click", function () { openListingModal(b.getAttribute("data-edit-svc")); });
    });
    document.querySelectorAll("[data-del-svc]").forEach(function (b) {
      b.addEventListener("click", function () {
        Store.deleteService(b.getAttribute("data-del-svc"));
        render();
        showToast("Listing deleted from menu");
      });
    });

    const actSearch = document.getElementById("actSearchInput");
    if (actSearch) {
      actSearch.addEventListener("input", function (e) {
        state.actQuery = e.target.value;
        render();
        const el = document.getElementById("actSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    const actActor = document.getElementById("actActorSelect");
    if (actActor) {
      actActor.addEventListener("change", function (e) { state.actActor = e.target.value; render(); });
    }
    document.querySelectorAll("[data-act-mod]").forEach(function (b) {
      b.addEventListener("click", function () { state.actModule = b.getAttribute("data-act-mod"); render(); });
    });

    const attPicker = document.getElementById("attDatePicker");
    if (attPicker) {
      attPicker.addEventListener("change", function (e) { state.attDate = e.target.value; render(); });
    }
    const attPrev = document.getElementById("attPrevDayBtn");
    if (attPrev) {
      attPrev.addEventListener("click", function () {
        const d = new Date(state.attDate + "T00:00:00");
        d.setDate(d.getDate() - 1);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        state.attDate = d.toISOString().slice(0, 10);
        render();
      });
    }
    const attNext = document.getElementById("attNextDayBtn");
    if (attNext) {
      attNext.addEventListener("click", function () {
        const d = new Date(state.attDate + "T00:00:00");
        d.setDate(d.getDate() + 1);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        state.attDate = d.toISOString().slice(0, 10);
        render();
      });
    }
    const attToday = document.getElementById("attTodayBtn");
    if (attToday) attToday.addEventListener("click", function () { state.attDate = Store.todayIso(); render(); });

    const markRemBtn = document.getElementById("markRemainingBtn");
    if (markRemBtn) {
      markRemBtn.addEventListener("click", function () {
        const count = Store.markRemainingPresent(state.attDate);
        render();
        showToast(count > 0 ? "Marked " + count + " staff Present" : "Everyone is already marked");
      });
    }

    document.querySelectorAll("[data-att-emp]").forEach(function (b) {
      b.addEventListener("click", function () {
        const empId = b.getAttribute("data-att-emp");
        const st = b.getAttribute("data-st");
        const inEl = document.querySelector('[data-att-in="' + empId + '"]');
        const outEl = document.querySelector('[data-att-out="' + empId + '"]');
        Store.markAttendance(state.attDate, empId, {
          status: st,
          inTime: st === "Absent" || st === "Leave" ? "" : (inEl ? inEl.value : "09:45 AM"),
          outTime: st === "Absent" || st === "Leave" ? "" : (outEl ? outEl.value : "08:30 PM"),
          note: ""
        });
        render();
        showToast("Saved attendance: " + st);
      });
    });

    const bsName = document.getElementById("bsNameInput");
    if (bsName) {
      bsName.addEventListener("input", function (e) {
        state.bsName = e.target.value;
        render();
        const el = document.getElementById("bsNameInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    const bsRole = document.getElementById("bsRoleInput");
    if (bsRole) {
      bsRole.addEventListener("input", function (e) {
        state.bsRole = e.target.value;
        render();
        const el = document.getElementById("bsRoleInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    const bsMonth = document.getElementById("bsMonthSelect");
    if (bsMonth) bsMonth.addEventListener("change", function (e) { state.bsMonth = Number(e.target.value); render(); });
    const bsYear = document.getElementById("bsYearSelect");
    if (bsYear) bsYear.addEventListener("change", function (e) { state.bsYear = Number(e.target.value); render(); });
    const bsSun = document.getElementById("bsSundayCheck");
    if (bsSun) bsSun.addEventListener("change", function (e) { state.bsSunday = e.target.checked; render(); });

    const addEmpBtn = document.getElementById("addEmpBtn");
    if (addEmpBtn) addEmpBtn.addEventListener("click", function () { openEmployeeModal(null); });
    document.querySelectorAll("[data-emp-tab]").forEach(function (b) {
      b.addEventListener("click", function () { state.empTab = b.getAttribute("data-emp-tab"); render(); });
    });
    document.querySelectorAll("[data-open-emp]").forEach(function (row) {
      row.addEventListener("click", function () {
        window.location.hash = "employee/" + encodeURIComponent(row.getAttribute("data-open-emp"));
      });
    });

    const editEmpBtn = document.querySelector("[data-edit-emp]");
    if (editEmpBtn) editEmpBtn.addEventListener("click", function () { openEmployeeModal(editEmpBtn.getAttribute("data-edit-emp")); });

    const toggleEmpSt = document.querySelector("[data-toggle-emp-status]");
    if (toggleEmpSt) {
      toggleEmpSt.addEventListener("click", function () {
        const emp = Store.getEmployeeById(state.empId);
        if (!emp) return;
        const nextSt = emp.status === "Current" ? "Left" : "Current";
        Store.setEmployeeStatus(emp.id, nextSt);
        render();
        showToast(emp.name + " marked as " + nextSt);
      });
    }

    const sensBtn = document.getElementById("toggleSensitiveBtn");
    if (sensBtn) sensBtn.addEventListener("click", function () { state.showSensitiveIds = !state.showSensitiveIds; render(); });

    const selfForm = document.getElementById("selfLoginForm");
    if (selfForm) {
      selfForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const emp = Store.getEmployeeById(state.empId);
        if (!emp) return;
        const email = String(new FormData(e.target).get("selfEmail")).trim();
        Store.saveEmployee(Object.assign({}, emp, { selfLoginEmail: email }), false);
        Store.logActivity("Employees", "Linked Self-Attendance", emp.name, "Email: " + email);
        render();
        showToast("Linked self-attendance email");
      });
    }

    const prevM = document.getElementById("empPrevMonthBtn");
    if (prevM) {
      prevM.addEventListener("click", function () {
        if (state.empMonth === 0) { state.empMonth = 11; state.empYear--; } else state.empMonth--;
        render();
      });
    }
    const nextM = document.getElementById("empNextMonthBtn");
    if (nextM) {
      nextM.addEventListener("click", function () {
        if (state.empMonth === 11) { state.empMonth = 0; state.empYear++; } else state.empMonth++;
        render();
      });
    }
    document.querySelectorAll("[data-quick-day]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const iso = btn.getAttribute("data-quick-day");
        const cur = Store.getAttendanceForDate(iso)[state.empId];
        const cycle = ["Present", "Half Day", "Absent", "Leave"];
        const nextIdx = cur ? (cycle.indexOf(cur.status) + 1) % cycle.length : 0;
        const st = cycle[nextIdx];
        Store.markAttendance(iso, state.empId, {
          status: st,
          inTime: st === "Absent" || st === "Leave" ? "" : "09:45 AM",
          outTime: st === "Absent" || st === "Leave" ? "" : "08:30 PM",
          note: ""
        });
        render();
        showToast(iso + " marked " + st);
      });
    });

    // WhatsApp Message events
    const openRecBtn = document.getElementById("waOpenRechargeBtn");
    if (openRecBtn) openRecBtn.addEventListener("click", openRechargeModal);

    const zeroBtn = document.getElementById("waZeroDemoBtn");
    if (zeroBtn) {
      zeroBtn.addEventListener("click", function () {
        Store.setWalletZeroDemo();
        render();
        showToast("Wallet set to ₹0.00 (low-balance demo)");
      });
    }

    const waTo = document.getElementById("waToInput");
    const waMsg = document.getElementById("waMsgInput");
    function syncPreviewLive() {
      if (waTo) {
        state.waPhone = waTo.value;
        const toEl = document.getElementById("waPreviewTo");
        if (toEl) toEl.textContent = "To: " + (waTo.value || "—");
      }
      if (waMsg) {
        state.waMessage = waMsg.value;
        const txtEl = document.getElementById("waPreviewText");
        if (txtEl) txtEl.innerHTML = Views.formatWaText(waMsg.value || "Type a message to preview...");
      }
      const link = document.getElementById("waOpenAppLink");
      if (link && waTo && waMsg) {
        link.href = "https://wa.me/" + encodeURIComponent(waTo.value.replace(/[^0-9]/g, "")) + "?text=" + encodeURIComponent(waMsg.value);
      }
    }
    if (waTo) waTo.addEventListener("input", syncPreviewLive);
    if (waMsg) waMsg.addEventListener("input", syncPreviewLive);

    document.querySelectorAll("[data-wa-pick-guest]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const phone = btn.getAttribute("data-wa-pick-guest");
        const name = btn.getAttribute("data-wa-guest-name");
        state.waPhone = phone;
        state.waMessage = "Hello " + name + "! *Alfaz Habibs Tamluk* confirms your upcoming haircut visit. Reply here if you need any changes.";
        render();
      });
    });

    document.querySelectorAll("[data-wa-tpl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-wa-tpl"));
        const presets = [
          { cat: "Slot Confirm", text: "Hello! Your appointment at *Alfaz Habibs Tamluk* is confirmed. We look forward to hosting you at Hospital More, Tamluk." },
          { cat: "Reminder", text: "Warm reminder from *Alfaz Habibs Tamluk*: Your haircut chair is reserved today. Call us if you need to adjust timing." },
          { cat: "Direct Message", text: "Thank you for visiting *Alfaz Habibs Tamluk*! Hope your cut is sitting effortlessly—let us know if you need a quick fringe touch-up." }
        ];
        const p = presets[idx];
        if (!p) return;
        state.waMessage = p.text;
        const sel = document.getElementById("waCatSelect");
        if (sel) sel.value = p.cat;
        if (waMsg) waMsg.value = p.text;
        syncPreviewLive();
      });
    });

    const waCompose = document.getElementById("waComposeForm");
    if (waCompose) {
      waCompose.addEventListener("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(e.target);
        const phone = String(fd.get("phone")).trim();
        const msg = String(fd.get("message")).trim();
        const cat = String(fd.get("category"));
        state.waPhone = phone;
        state.waMessage = msg;
        const res = Store.sendDirectWhatsApp(phone, msg, cat);
        render();
        showToast(res.ok ? "WhatsApp message sent (₹0.30)" : "Skipped — low wallet balance!");
      });
    }

    const waAddAlert = document.getElementById("waAddAlertForm");
    if (waAddAlert) {
      waAddAlert.addEventListener("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(e.target);
        const res = Store.requestAlertOtp(String(fd.get("label")), String(fd.get("phone")));
        render();
        showToast("Demo OTP sent to " + res.alert.phone + ": " + res.otp);
      });
    }

    document.querySelectorAll("[data-wa-verify-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const id = form.getAttribute("data-wa-verify-form");
        const code = String(new FormData(form).get("otp"));
        const res = Store.verifyAlertOtp(id, code);
        if (!res.ok) {
          showToast(res.error);
          return;
        }
        render();
        showToast("Number verified & alerts turned ON");
      });
    });

    document.querySelectorAll("[data-wa-resend]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const otp = Store.resendAlertOtp(btn.getAttribute("data-wa-resend"));
        render();
        showToast("New Demo OTP: " + otp);
      });
    });

    document.querySelectorAll("[data-wa-toggle]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        const res = Store.toggleAlertNumber(chk.getAttribute("data-wa-toggle"));
        render();
        if (res.ok) showToast(res.enabled ? "Booking alerts turned ON" : "Booking alerts turned OFF");
      });
    });

    document.querySelectorAll("[data-wa-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Store.removeAlertNumber(btn.getAttribute("data-wa-remove"));
        render();
        showToast("Removed alert number");
      });
    });

    const simBtn = document.getElementById("waSimulateAlertBtn");
    if (simBtn) {
      simBtn.addEventListener("click", function () {
        const res = Store.simulateNewRequestAlert();
        render();
        if (res.none) showToast("Turn ON at least one verified alert number first");
        else if (res.sent > 0) showToast("Dispatched " + res.sent + " booking alert(s)");
        else showToast("Alert skipped — low balance!");
      });
    }

    document.querySelectorAll("[data-wa-log-tab]").forEach(function (b) {
      b.addEventListener("click", function () { state.waLogFilter = b.getAttribute("data-wa-log-tab"); render(); });
    });

    const waLogSearch = document.getElementById("waLogSearchInput");
    if (waLogSearch) {
      waLogSearch.addEventListener("input", function (e) {
        state.waLogQuery = e.target.value;
        render();
        const el = document.getElementById("waLogSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
  }

  function getAdminTheme() {
    try {
      return JSON.parse(window.localStorage.getItem("habibs_admin_theme_v1")) === "pearl" ? "pearl" : "obsidian";
    } catch (e) {
      return "obsidian";
    }
  }

  function applyAdminTheme(theme) {
    const t = theme === "pearl" ? "pearl" : "obsidian";
    document.documentElement.setAttribute("data-theme", t);
    try {
      window.localStorage.setItem("habibs_admin_theme_v1", JSON.stringify(t));
    } catch (e) {}
    const sbTheme = document.getElementById("sidebarThemeBtn");
    if (sbTheme) {
      sbTheme.textContent = t === "pearl" ? "🌙 Switch to Dark Theme" : "☀️ Switch to Light Theme";
    }
  }

  function toggleAdminTheme() {
    const next = getAdminTheme() === "obsidian" ? "pearl" : "obsidian";
    applyAdminTheme(next);
    showToast(next === "pearl" ? "Switched to Pearl Light theme" : "Switched to Obsidian Dark theme");
  }

  function init() {
    applyAdminTheme(getAdminTheme());
    Store.init();

    const themeBtn = document.getElementById("adminThemeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleAdminTheme);
    const sbThemeBtn = document.getElementById("sidebarThemeBtn");
    if (sbThemeBtn) sbThemeBtn.addEventListener("click", toggleAdminTheme);

    const roleOpts = Store.actors.map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.name) + " (" + esc(a.role) + ")</option>";
    }).join("");
    const activeActorId = Store.getActiveActor().id;
    ["actorRoleSelect", "sidebarRoleSelect"].forEach(function (selId) {
      const sel = document.getElementById(selId);
      if (!sel) return;
      sel.innerHTML = roleOpts;
      sel.value = activeActorId;
      sel.addEventListener("change", function (e) {
        const nextId = e.target.value;
        Store.setActiveActor(nextId);
        ["actorRoleSelect", "sidebarRoleSelect"].forEach(function (otherId) {
          const o = document.getElementById(otherId);
          if (o) o.value = nextId;
        });
        showToast("Switched operator to " + Store.getActiveActor().name);
      });
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", function () { openSidebar(true); });
    document.getElementById("sidebarBackdrop").addEventListener("click", function () { openSidebar(false); });
    document.getElementById("demoLoginBtn").addEventListener("click", openDemoLoginModal);

    document.querySelectorAll(".side-nav .nav-item").forEach(function (a) {
      a.addEventListener("click", function () { openSidebar(false); });
    });

    document.getElementById("adminModal").addEventListener("click", function (e) {
      if (e.target.id === "adminModal") closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    window.addEventListener("hashchange", render);
    window.addEventListener("storage", function () { render(); });
    render();
  }

  window.AdminApp = {
    closeModal: closeModal,
    init: init
  };

  document.addEventListener("DOMContentLoaded", init);
})(window, document);
