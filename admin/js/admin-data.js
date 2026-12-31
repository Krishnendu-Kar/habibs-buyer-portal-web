/* ==========================================================================
   Alfaz Habibs Tamluk — Admin Data Layer, Payroll Calculator & Activity Audit
   Directly shares localStorage keys with ../js/data.js (Buyer Portal).
   ========================================================================== */

(function (window) {
  "use strict";

  const BuyerStore = window.AtelierStore;

  const ADMIN_KEYS = {
    EMPLOYEES: "habibs_employees_v1",
    EMP_SEEDED: "habibs_emp_seeded_v1",
    ATTENDANCE: "habibs_attendance_v1",
    ATT_SEEDED: "habibs_att_seeded_v1",
    ACTIVITY: "habibs_admin_activity_v1",
    ACT_SEEDED: "habibs_act_seeded_v1",
    ACTOR: "habibs_admin_actor_v1",
    REQ_SEEDED: "habibs_admin_req_seeded_v1",
    WA_STATE: "habibs_wa_state_v1"
  };

  const ADMIN_ACTORS = [
    { id: "alfaz-owner", name: "Alfaz Rahman", role: "Owner", pin: "1234", email: "alfaz@alfazhabibstamluk.demo" },
    { id: "arjun-mgr", name: "Arjun Sen", role: "Salon Manager", pin: "2222", email: "arjun@alfazhabibstamluk.demo" },
    { id: "priya-desk", name: "Priya Das", role: "Front Desk", pin: "3333", email: "desk@alfazhabibstamluk.demo" }
  ];

  const DEFAULT_EMPLOYEES = [
    {
      id: "emp-arjun",
      name: "Arjun Sen",
      role: "Creative Hair Director",
      status: "Current",
      phone: "9830112233",
      email: "arjun@alfazhabibstamluk.demo",
      shift: "10:00 AM – 8:30 PM",
      joiningDate: "2023-04-12",
      monthlySalary: 28000,
      emergencyContact: "Subrata Sen • 9830445566",
      address: "Manicktala, Tamluk, Purba Medinipur, 721636",
      notes: "Lead dry-detailing specialist and mentor.",
      aadhaar: "481290335589",
      pan: "ABCPS9067F",
      bankName: "State Bank of India",
      accountNo: "309184774120",
      ifsc: "SBIN0001824",
      selfLoginEmail: "arjun@alfazhabibstamluk.demo"
    },
    {
      id: "emp-zoya",
      name: "Zoya Kapoor",
      role: "Senior Layer & Texture Stylist",
      status: "Current",
      phone: "9732441100",
      email: "zoya@alfazhabibstamluk.demo",
      shift: "10:30 AM – 8:30 PM",
      joiningDate: "2024-02-05",
      monthlySalary: 22000,
      emergencyContact: "Farhan Kapoor • 9732998811",
      address: "Hospital More, Tamluk, Purba Medinipur, 721636",
      notes: "Specializes in butterfly layers and curl sculpts.",
      aadhaar: "671234998210",
      pan: "DEFKP2145M",
      bankName: "HDFC Bank",
      accountNo: "501002398412",
      ifsc: "HDFC0001920",
      selfLoginEmail: "zoya@alfazhabibstamluk.demo"
    },
    {
      id: "emp-kabir",
      name: "Kabir Mehta",
      role: "Head Master Barber",
      status: "Current",
      phone: "9874556677",
      email: "",
      shift: "10:00 AM – 9:00 PM",
      joiningDate: "2023-09-18",
      monthlySalary: 20000,
      emergencyContact: "Ramesh Mehta • 9874110099",
      address: "Padumbasan, Tamluk, Purba Medinipur, 721636",
      notes: "Precision fade & hot-towel beard specialist.",
      aadhaar: "559812347712",
      pan: "GHIPM7721Q",
      bankName: "Axis Bank",
      accountNo: "918010045612",
      ifsc: "UTIB0000812",
      selfLoginEmail: ""
    },
    {
      id: "emp-meera",
      name: "Meera Nair",
      role: "Scalp & Styling Specialist",
      status: "Current",
      phone: "9635118822",
      email: "meera@alfazhabibstamluk.demo",
      shift: "11:00 AM – 8:30 PM",
      joiningDate: "2025-01-10",
      monthlySalary: 18000,
      emergencyContact: "Kiran Nair • 9635774422",
      address: "Steamerghat Road, Tamluk, Purba Medinipur, 721636",
      notes: "Handles amino silk & scalp detox rituals.",
      aadhaar: "712345668901",
      pan: "JKLPN3390R",
      bankName: "ICICI Bank",
      accountNo: "108901502231",
      ifsc: "ICIC0001089",
      selfLoginEmail: ""
    },
    {
      id: "emp-rohan",
      name: "Rohan Jana",
      role: "Salon Care & Hygiene",
      status: "Current",
      phone: "7407018733",
      email: "",
      shift: "9:30 AM onwards",
      joiningDate: "2024-11-01",
      monthlySalary: 11000,
      emergencyContact: "Gouranga Jana • 8653537064",
      address: "Narandari, Dhalahara, Tamluk, Purba Medinipur, 721636",
      notes: "Manages UV sterilization cabinet & guest hospitality.",
      aadhaar: "812390115589",
      pan: "LMNPJ1167F",
      bankName: "Punjab National Bank",
      accountNo: "041200010891",
      ifsc: "PUNB0041200",
      selfLoginEmail: ""
    },
    {
      id: "emp-suman",
      name: "Suman Patra",
      role: "Junior Stylist",
      status: "Left",
      phone: "9007123456",
      email: "",
      shift: "10:00 AM – 7:00 PM",
      joiningDate: "2022-06-15",
      monthlySalary: 12000,
      emergencyContact: "Bimal Patra • 9007654321",
      address: "Daharpur, Tamluk, Purba Medinipur, 721636",
      notes: "Relocated to Kolkata in March 2026.",
      aadhaar: "331200994412",
      pan: "OPQPP8812A",
      bankName: "",
      accountNo: "",
      ifsc: "",
      selfLoginEmail: ""
    }
  ];

  function readJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function todayIso() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  function seedRequestsIfNeeded() {
    if (readJson(ADMIN_KEYS.REQ_SEEDED, false)) return;
    const existing = BuyerStore.getBookings();
    if (!existing.length) {
      const today = todayIso();
      const tomorrowDate = new Date();
      tomorrowDate.setDate(tomorrowDate.getDate() + 1);
      tomorrowDate.setMinutes(tomorrowDate.getMinutes() - tomorrowDate.getTimezoneOffset());
      const tomorrow = tomorrowDate.toISOString().slice(0, 10);

      writeJson(BuyerStore.keys.BOOKINGS, [
        {
          refId: "HB-4108",
          createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
          status: "Pending Confirmation",
          branchId: "tamluk-flagship",
          branchName: "Alfaz Habibs Tamluk",
          stylistId: "arjun-sen",
          stylistName: "Arjun Sen",
          date: today,
          slot: "04:00 PM",
          guestName: "Rhea Chatterjee",
          guestPhone: "+91 98311 22440",
          contactPref: "WhatsApp Message",
          notes: "Keep collarbone length, add soft face-framing layers.",
          services: [
            { id: "butterfly-contour-layers", name: "Sculpted Butterfly & Contour Layers", duration: 60 },
            { id: "glass-silk-blowout", name: "Glass-Hair Silk Blowout", duration: 45 }
          ],
          totalMinutes: 105
        },
        {
          refId: "HB-4092",
          createdAt: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
          status: "Confirmed",
          branchId: "tamluk-flagship",
          branchName: "Alfaz Habibs Tamluk",
          stylistId: "kabir-mehta",
          stylistName: "Kabir Mehta",
          date: today,
          slot: "05:30 PM",
          guestName: "Subham Jana",
          guestPhone: "+91 97320 88912",
          contactPref: "Phone Call",
          notes: "Low temple drop fade + clean beard line-up.",
          services: [
            { id: "executive-skin-fade", name: "Executive Precision Fade & Crop", duration: 40 },
            { id: "atelier-beard-ritual", name: "Hot-Towel Beard Architecture", duration: 30 }
          ],
          totalMinutes: 70
        },
        {
          refId: "HB-4075",
          createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
          status: "Pending Confirmation",
          branchId: "tamluk-flagship",
          branchName: "Alfaz Habibs Tamluk",
          stylistId: "any",
          stylistName: "Any Available Master Stylist",
          date: tomorrow,
          slot: "11:45 AM",
          guestName: "Ananya Maity",
          guestPhone: "+91 96350 44102",
          contactPref: "WhatsApp Message",
          notes: "First visit — scalp feels dry after travel.",
          services: [
            { id: "botanical-scalp-spa", name: "Botanical Scalp Detox & Hair Spa", duration: 55 }
          ],
          totalMinutes: 55
        }
      ]);
    }
    writeJson(ADMIN_KEYS.REQ_SEEDED, true);
  }

  function seedAttendanceIfNeeded(employees) {
    if (readJson(ADMIN_KEYS.ATT_SEEDED, false)) return;
    const map = {};
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const daysUpToYesterday = Math.max(1, now.getDate() - 1);

    employees.filter(function (e) { return e.status === "Current"; }).forEach(function (emp, idx) {
      for (let day = 1; day <= Math.min(daysUpToYesterday, 14); day++) {
        const dt = new Date(y, m, day);
        if (dt.getDay() === 0) continue;
        const iso = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
        let status = "Present";
        if ((day + idx) % 11 === 0) status = "Half Day";
        if ((day + idx) % 17 === 0) status = "Absent";
        map[iso] = map[iso] || {};
        map[iso][emp.id] = {
          status: status,
          inTime: status === "Absent" ? "" : "09:45 AM",
          outTime: status === "Absent" ? "" : (status === "Half Day" ? "02:15 PM" : "08:30 PM"),
          note: ""
        };
      }
    });
    writeJson(ADMIN_KEYS.ATTENDANCE, map);
    writeJson(ADMIN_KEYS.ATT_SEEDED, true);
  }

  function seedActivityIfNeeded() {
    if (readJson(ADMIN_KEYS.ACT_SEEDED, false)) return;
    const now = Date.now();
    const initial = [
      {
        id: "act-1",
        timestamp: new Date(now - 1000 * 60 * 18).toISOString(),
        actorName: "Priya Das",
        actorRole: "Front Desk",
        module: "Requests",
        action: "Confirmed Request",
        target: "#HB-4092 (Subham Jana)",
        details: "Assigned Kabir Mehta for 05:30 PM slot and notified guest."
      },
      {
        id: "act-2",
        timestamp: new Date(now - 1000 * 60 * 64).toISOString(),
        actorName: "Arjun Sen",
        actorRole: "Salon Manager",
        module: "Listings",
        action: "Featured Listing",
        target: "Atelier Signature Haircut",
        details: "Marked as Featured on Buyer Portal home carousel."
      },
      {
        id: "act-3",
        timestamp: new Date(now - 1000 * 60 * 195).toISOString(),
        actorName: "Alfaz Rahman",
        actorRole: "Owner",
        module: "Employees",
        action: "Updated Staff Profile",
        target: "Rohan Jana",
        details: "Updated shift timings to 9:30 AM onwards and emergency contact."
      }
    ];
    writeJson(ADMIN_KEYS.ACTIVITY, initial);
    writeJson(ADMIN_KEYS.ACT_SEEDED, true);
  }

  function seedWhatsAppIfNeeded() {
    const existing = readJson(ADMIN_KEYS.WA_STATE, null);
    if (existing && Array.isArray(existing.alerts) && Array.isArray(existing.logs)) return;
    const now = Date.now();
    writeJson(ADMIN_KEYS.WA_STATE, {
      balance: 24.60,
      costPerMsg: 0.30,
      alerts: [
        {
          id: "wa-al-1",
          label: "Alfaz Rahman (Owner)",
          phone: "+919830000000",
          verified: true,
          enabled: true,
          pendingOtp: ""
        },
        {
          id: "wa-al-2",
          label: "Reception Desk",
          phone: "+919831122440",
          verified: true,
          enabled: false,
          pendingOtp: ""
        }
      ],
      logs: [
        {
          id: "walog-1",
          status: "Sent",
          category: "New Request",
          phone: "+919830000000",
          cost: 0.30,
          message: "New Request #HB-4108 from Rhea Chatterjee for Sculpted Butterfly & Contour Layers on today 04:00 PM.",
          createdAt: new Date(now - 1000 * 60 * 24).toISOString()
        },
        {
          id: "walog-2",
          status: "Sent",
          category: "Slot Confirm",
          phone: "+919732088912",
          cost: 0.30,
          message: "Hello Subham Jana, your slot #HB-4092 at Alfaz Habibs Tamluk is confirmed for 05:30 PM with Kabir Mehta.",
          createdAt: new Date(now - 1000 * 60 * 108).toISOString()
        },
        {
          id: "walog-3",
          status: "Skipped — low balance",
          category: "New Request",
          phone: "+919830000000",
          cost: 0,
          message: "New Request #HB-4061 alert skipped before recent wallet recharge.",
          createdAt: new Date(now - 1000 * 60 * 60 * 18).toISOString()
        },
        {
          id: "walog-4",
          status: "Sent",
          category: "Direct Message",
          phone: "+919635044102",
          cost: 0.30,
          message: "Hi Ananya, complimentary scalp consultation available today between 2 PM and 6 PM at Alfaz Habibs Tamluk.",
          createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString()
        }
      ]
    });
  }

  const AdminStore = {
    actors: ADMIN_ACTORS,

    init() {
      seedRequestsIfNeeded();
      const emps = this.getEmployees();
      seedAttendanceIfNeeded(emps);
      seedActivityIfNeeded();
      seedWhatsAppIfNeeded();
    },

    todayIso: todayIso,

    getActiveActor() {
      const id = readJson(ADMIN_KEYS.ACTOR, ADMIN_ACTORS[0].id);
      return ADMIN_ACTORS.find(function (a) { return a.id === id; }) || ADMIN_ACTORS[0];
    },

    setActiveActor(id) {
      writeJson(ADMIN_KEYS.ACTOR, id);
    },

    getActivity() {
      seedActivityIfNeeded();
      return readJson(ADMIN_KEYS.ACTIVITY, []);
    },

    logActivity(module, action, target, details) {
      const actor = this.getActiveActor();
      const list = this.getActivity();
      list.unshift({
        id: "act-" + Date.now() + "-" + Math.floor(Math.random() * 999),
        timestamp: new Date().toISOString(),
        actorName: actor.name,
        actorRole: actor.role,
        module: module,
        action: action,
        target: target,
        details: details || ""
      });
      writeJson(ADMIN_KEYS.ACTIVITY, list.slice(0, 200));
    },

    getBookings() {
      seedRequestsIfNeeded();
      return BuyerStore.getBookings();
    },

    updateBooking(refId, patch, actionLabel, detailMsg) {
      const list = this.getBookings().map(function (b) {
        return b.refId === refId ? Object.assign({}, b, patch) : b;
      });
      writeJson(BuyerStore.keys.BOOKINGS, list);
      const updated = list.find(function (b) { return b.refId === refId; });
      this.logActivity("Requests", actionLabel, "#" + refId + (updated ? " (" + updated.guestName + ")" : ""), detailMsg);

      if (updated && (patch.status === "Confirmed" || patch.status === "Cancelled" || patch.date || patch.slot)) {
        const type = patch.status === "Confirmed" ? "Confirmed" : (patch.status === "Cancelled" ? "Cancelled" : "Rescheduled");
        BuyerStore.addNotification({
          type: type,
          title: "Request #" + refId + " " + type,
          body: (updated.services || []).map(function (s) { return s.name; }).join(", ") + " • " + updated.date + " (" + updated.slot + ") with " + updated.stylistName + ".",
          href: "requests.html"
        });
      }
      return updated;
    },

    getServices() {
      return BuyerStore.getServices();
    },

    saveService(svc, isNew) {
      const list = this.getServices().slice();
      if (isNew) {
        list.unshift(svc);
        this.logActivity("Listings", "Added Listing", svc.name, svc.category + " • " + svc.duration + " min • " + svc.tier);
      } else {
        const idx = list.findIndex(function (s) { return s.id === svc.id; });
        const prev = idx >= 0 ? list[idx] : null;
        if (idx >= 0) list[idx] = svc;
        else list.unshift(svc);
        const changes = [];
        if (prev) {
          if (prev.name !== svc.name) changes.push("Name: " + prev.name + " -> " + svc.name);
          if (prev.duration !== svc.duration) changes.push("Duration: " + prev.duration + "m -> " + svc.duration + "m");
          if (prev.tier !== svc.tier) changes.push("Tier: " + prev.tier + " -> " + svc.tier);
          if (prev.featured !== svc.featured) changes.push("Featured: " + (svc.featured ? "On" : "Off"));
        }
        this.logActivity("Listings", "Updated Listing", svc.name, changes.join(" • ") || "Updated service details");
      }
      writeJson(BuyerStore.keys.SERVICES, list);
      return list;
    },

    toggleServiceFeatured(id) {
      const list = this.getServices().slice();
      const idx = list.findIndex(function (s) { return s.id === id; });
      if (idx === -1) return list;
      const next = Object.assign({}, list[idx], { featured: !list[idx].featured });
      list[idx] = next;
      writeJson(BuyerStore.keys.SERVICES, list);
      this.logActivity("Listings", next.featured ? "Featured Listing" : "Unfeatured Listing", next.name, "Home showcase set to " + (next.featured ? "Visible" : "Hidden"));
      return list;
    },

    deleteService(id) {
      const list = this.getServices();
      const target = list.find(function (s) { return s.id === id; });
      const next = list.filter(function (s) { return s.id !== id; });
      writeJson(BuyerStore.keys.SERVICES, next);
      if (target) {
        this.logActivity("Listings", "Removed Listing", target.name, "Removed from buyer portal menu");
      }
      return next;
    },

    resetServicesToDefault() {
      try { window.localStorage.removeItem(BuyerStore.keys.SERVICES); } catch (e) {}
      this.logActivity("Listings", "Reset Menu", "All Service Listings", "Restored default 12-service catalog");
      return BuyerStore.getServices();
    },

    broadcastBuyerAlert(title, body, type) {
      BuyerStore.addNotification({
        type: type || "Salon Update",
        title: title,
        body: body,
        href: "services.html"
      });
      this.logActivity("Broadcast", "Sent Buyer Alert", title, body);
    },

    getEmployees() {
      if (!readJson(ADMIN_KEYS.EMP_SEEDED, false)) {
        writeJson(ADMIN_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
        writeJson(ADMIN_KEYS.EMP_SEEDED, true);
        return DEFAULT_EMPLOYEES;
      }
      return readJson(ADMIN_KEYS.EMPLOYEES, DEFAULT_EMPLOYEES);
    },

    getEmployeeById(id) {
      return this.getEmployees().find(function (e) { return e.id === id; }) || null;
    },

    saveEmployee(emp, isNew) {
      const list = this.getEmployees().slice();
      if (isNew) {
        list.unshift(emp);
        this.logActivity("Employees", "Added Employee", emp.name, emp.role + " • Salary ₹" + Number(emp.monthlySalary || 0).toLocaleString("en-IN"));
      } else {
        const idx = list.findIndex(function (e) { return e.id === emp.id; });
        if (idx >= 0) list[idx] = emp;
        this.logActivity("Employees", "Updated Profile", emp.name, "Edited profile details / ID & bank info");
      }
      writeJson(ADMIN_KEYS.EMPLOYEES, list);
      writeJson(ADMIN_KEYS.EMP_SEEDED, true);
      return list;
    },

    setEmployeeStatus(id, status) {
      const list = this.getEmployees().map(function (e) {
        return e.id === id ? Object.assign({}, e, { status: status }) : e;
      });
      writeJson(ADMIN_KEYS.EMPLOYEES, list);
      const emp = list.find(function (e) { return e.id === id; });
      if (emp) {
        this.logActivity("Employees", status === "Left" ? "Marked as Left" : "Rehired Staff", emp.name, "Status changed to " + status);
      }
      return list;
    },

    getAttendanceMap() {
      return readJson(ADMIN_KEYS.ATTENDANCE, {});
    },

    getAttendanceForDate(dateIso) {
      const map = this.getAttendanceMap();
      return map[dateIso] || {};
    },

    markAttendance(dateIso, empId, record, silentLog) {
      const map = this.getAttendanceMap();
      map[dateIso] = map[dateIso] || {};
      map[dateIso][empId] = record;
      writeJson(ADMIN_KEYS.ATTENDANCE, map);
      if (!silentLog) {
        const emp = this.getEmployeeById(empId);
        this.logActivity("Attendance", "Marked " + record.status, emp ? emp.name : empId, dateIso + (record.inTime ? " • In: " + record.inTime : ""));
      }
    },

    markRemainingPresent(dateIso) {
      const dayMap = this.getAttendanceForDate(dateIso);
      const current = this.getEmployees().filter(function (e) { return e.status === "Current"; });
      let markedCount = 0;
      const self = this;
      current.forEach(function (emp) {
        if (!dayMap[emp.id]) {
          self.markAttendance(dateIso, emp.id, {
            status: "Present",
            inTime: "09:45 AM",
            outTime: "08:30 PM",
            note: ""
          }, true);
          markedCount++;
        }
      });
      if (markedCount > 0) {
        this.logActivity("Attendance", "Bulk Marked Present", dateIso, "Marked " + markedCount + " remaining staff as Present");
      }
      return markedCount;
    },

    getEmployeeMonthStats(empId, year, monthIndex) {
      const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
      const map = this.getAttendanceMap();
      const prefix = year + "-" + String(monthIndex + 1).padStart(2, "0") + "-";
      let present = 0;
      let halfDay = 0;
      let absent = 0;
      let leave = 0;
      let notMarked = 0;
      const records = [];

      for (let d = 1; d <= daysInMonth; d++) {
        const iso = prefix + String(d).padStart(2, "0");
        const rec = map[iso] && map[iso][empId] ? map[iso][empId] : null;
        if (!rec) {
          notMarked++;
        } else if (rec.status === "Present") {
          present++;
        } else if (rec.status === "Half Day") {
          halfDay++;
        } else if (rec.status === "Absent") {
          absent++;
        } else if (rec.status === "Leave") {
          leave++;
        }
        records.push({ day: d, iso: iso, record: rec, isSunday: new Date(year, monthIndex, d).getDay() === 0 });
      }

      const emp = this.getEmployeeById(empId);
      const baseSalary = Number(emp && emp.monthlySalary) || 0;
      const dailyRate = daysInMonth > 0 ? baseSalary / daysInMonth : 0;
      const deduction = Math.round((absent * dailyRate) + (halfDay * 0.5 * dailyRate));
      const estimatedSalary = Math.max(0, Math.round(baseSalary - deduction));

      return {
        daysInMonth: daysInMonth,
        present: present,
        halfDay: halfDay,
        absent: absent,
        leave: leave,
        notMarked: notMarked,
        baseSalary: baseSalary,
        dailyRate: Math.round(dailyRate),
        deduction: deduction,
        estimatedSalary: estimatedSalary,
        records: records
      };
    },

    // WhatsApp Messaging, Wallet & Verified Alert Numbers
    getWhatsAppState() {
      seedWhatsAppIfNeeded();
      return readJson(ADMIN_KEYS.WA_STATE, { balance: 0, costPerMsg: 0.30, alerts: [], logs: [] });
    },

    rechargeWallet(amount) {
      const amt = Math.max(0, Number(amount) || 0);
      const st = this.getWhatsAppState();
      st.balance = Math.round(((Number(st.balance) || 0) + amt) * 100) / 100;
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", "Recharged Wallet", "WhatsApp Credits", "+₹" + amt.toFixed(2) + " • New balance: ₹" + st.balance.toFixed(2));
      return st;
    },

    setWalletZeroDemo() {
      const st = this.getWhatsAppState();
      st.balance = 0;
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", "Simulated Low Balance", "WhatsApp Wallet", "Set balance to ₹0.00 for demo");
      return st;
    },

    sendDirectWhatsApp(phone, message, category) {
      const st = this.getWhatsAppState();
      const cost = Number(st.costPerMsg) || 0.30;
      const cleanPhone = String(phone || "").trim();
      const cat = category || "Direct Message";
      if ((Number(st.balance) || 0) < cost) {
        st.logs.unshift({
          id: "walog-" + Date.now(),
          status: "Skipped — low balance",
          category: cat,
          phone: cleanPhone,
          cost: 0,
          message: message,
          createdAt: new Date().toISOString()
        });
        st.logs = st.logs.slice(0, 150);
        writeJson(ADMIN_KEYS.WA_STATE, st);
        this.logActivity("WhatsApp", "Skipped (Low Balance)", cleanPhone, cat + " skipped — balance below ₹" + cost.toFixed(2));
        return { ok: false, reason: "low_balance", state: st };
      }

      st.balance = Math.round(((Number(st.balance) || 0) - cost) * 100) / 100;
      st.logs.unshift({
        id: "walog-" + Date.now(),
        status: "Sent",
        category: cat,
        phone: cleanPhone,
        cost: cost,
        message: message,
        createdAt: new Date().toISOString()
      });
      st.logs = st.logs.slice(0, 150);
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", "Sent Message", cleanPhone, cat + " (₹" + cost.toFixed(2) + ")");
      return { ok: true, state: st };
    },

    requestAlertOtp(label, phone) {
      const st = this.getWhatsAppState();
      const cleanPhone = String(phone || "").trim();
      const otp = String(Math.floor(1000 + Math.random() * 9000));
      const newAlert = {
        id: "wa-al-" + Date.now(),
        label: String(label || "Alert Contact").trim(),
        phone: cleanPhone,
        verified: false,
        enabled: false,
        pendingOtp: otp
      };
      st.alerts.unshift(newAlert);
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", "Sent Verification OTP", cleanPhone, "Alert contact: " + newAlert.label);
      return { alert: newAlert, otp: otp };
    },

    resendAlertOtp(alertId) {
      const st = this.getWhatsAppState();
      const otp = String(Math.floor(1000 + Math.random() * 9000));
      let target = null;
      st.alerts = st.alerts.map(function (a) {
        if (a.id === alertId) {
          target = Object.assign({}, a, { pendingOtp: otp });
          return target;
        }
        return a;
      });
      writeJson(ADMIN_KEYS.WA_STATE, st);
      return target ? otp : "";
    },

    verifyAlertOtp(alertId, code) {
      const st = this.getWhatsAppState();
      const target = st.alerts.find(function (a) { return a.id === alertId; });
      if (!target) return { ok: false, error: "Contact not found" };
      if (String(code || "").trim() !== String(target.pendingOtp)) {
        return { ok: false, error: "Invalid OTP code" };
      }
      target.verified = true;
      target.enabled = true;
      target.pendingOtp = "";
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", "Verified Alert Number", target.phone, target.label + " verified via OTP & turned ON");
      return { ok: true, alert: target };
    },

    toggleAlertNumber(alertId) {
      const st = this.getWhatsAppState();
      const target = st.alerts.find(function (a) { return a.id === alertId; });
      if (!target) return { ok: false, reason: "missing" };
      if (!target.verified) return { ok: false, reason: "unverified" };
      target.enabled = !target.enabled;
      writeJson(ADMIN_KEYS.WA_STATE, st);
      this.logActivity("WhatsApp", target.enabled ? "Enabled Alert Number" : "Paused Alert Number", target.phone, target.label + " alerts set to " + (target.enabled ? "ON" : "OFF"));
      return { ok: true, enabled: target.enabled };
    },

    removeAlertNumber(alertId) {
      const st = this.getWhatsAppState();
      const target = st.alerts.find(function (a) { return a.id === alertId; });
      st.alerts = st.alerts.filter(function (a) { return a.id !== alertId; });
      writeJson(ADMIN_KEYS.WA_STATE, st);
      if (target) {
        this.logActivity("WhatsApp", "Removed Alert Number", target.phone, target.label);
      }
      return st;
    },

    simulateNewRequestAlert() {
      const st = this.getWhatsAppState();
      const activeAlerts = st.alerts.filter(function (a) { return a.verified && a.enabled; });
      if (!activeAlerts.length) return { sent: 0, skipped: 0, none: true };
      let sent = 0;
      let skipped = 0;
      const sampleMsg = "New Request #HB-" + Math.floor(1000 + Math.random() * 9000) + " • Guest requested Atelier Signature Haircut at Alfaz Habibs Tamluk.";
      const self = this;
      activeAlerts.forEach(function (al) {
        const res = self.sendDirectWhatsApp(al.phone, sampleMsg, "New Request");
        if (res.ok) sent++;
        else skipped++;
      });
      return { sent: sent, skipped: skipped, none: false };
    }
  };

  window.AdminStore = AdminStore;
})(window);
