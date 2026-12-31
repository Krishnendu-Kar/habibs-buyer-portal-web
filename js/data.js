/* ==========================================================================
   Habib's Atelier — Central Demo Data & Shared LocalStorage State
   NOTE: Strictly zero prices shown anywhere per client specification.
   ========================================================================== */

(function (window) {
  "use strict";

  const STORAGE_KEYS = {
    SERVICES: "habibs_services_v1",
    STYLISTS: "habibs_stylists_v1",
    BRANCHES: "habibs_branches_v1",
    BOOKINGS: "habibs_bookings_v1",
    VISIT_BAG: "habibs_visit_bag_v1",
    ACTIVE_BRANCH: "habibs_active_branch_v1",
    THEME: "habibs_theme_v1",
    NOTIFICATIONS: "habibs_notifications_v1",
    NOTIF_SEEDED: "habibs_notif_seeded_v1"
  };

  const DEFAULT_STUDIO_CONFIG = {
    brandName: "Alfaz Habibs Tamluk",
    shortMark: "AH",
    tagline: "Signature Haircut & Grooming Studio",
    address: "Hospital More, Manicktala Main Road, Tamluk, Purba Medinipur, WB 721636",
    area: "Hospital More, Tamluk",
    phoneDisplay: "+91 98300 00000",
    whatsappNumber: "919830000000",
    email: "concierge@alfazhabibstamluk.demo",
    hours: "Open Daily • 10:00 AM – 9:00 PM"
  };

  const DEFAULT_BRANCHES = [
    {
      id: "tamluk-flagship",
      name: "Alfaz Habibs Tamluk",
      area: "Hospital More, Tamluk",
      address: "Hospital More, Manicktala Main Road, Tamluk, Purba Medinipur, WB 721636",
      hours: "10:00 AM – 9:00 PM",
      amenities: ["Private Consultation Pod", "UV-C Sterilized Tools", "Complimentary Refreshments", "Easy Parking"]
    }
  ];

  const DEFAULT_CATEGORIES = [
    { id: "all", label: "All Services", subtitle: "Complete atelier menu" },
    { id: "Signature Cuts", label: "Signature Cuts", subtitle: "Tailored silhouettes & precision shears" },
    { id: "Men's Grooming", label: "Men's Grooming", subtitle: "Architectural fades & sculpted beards" },
    { id: "Styling & Finish", label: "Styling & Finish", subtitle: "Silk blowouts & editorial waves" },
    { id: "Scalp & Care", label: "Scalp & Care", subtitle: "Detox rituals & deep botanical repair" }
  ];

  const DEFAULT_SERVICES = [
    {
      id: "atelier-signature-cut",
      name: "Atelier Signature Haircut",
      category: "Signature Cuts",
      audience: "Unisex",
      duration: 50,
      tier: "Creative Director",
      featured: true,
      image: "assets/images/hero-atelier.jpg",
      shortDesc: "Face-shape mapped bespoke haircut finished with a weightless blowout and home-styling blueprint.",
      inclusions: ["Face-Shape Mapping", "Detox Wash & Scalp Press", "Precision Shear Cut", "Signature Finish"],
      bestFor: ["All Hair Textures", "First-Time Guests", "Restyle"],
      ritual: [
        "10-minute bone structure, hair density, and lifestyle consultation.",
        "Clarifying botanical wash paired with warm-towel pressure massage.",
        "Dry & wet precision cutting for effortless natural fall.",
        "Round-brush finish and tailored daily maintenance tips."
      ]
    },
    {
      id: "butterfly-contour-layers",
      name: "Sculpted Butterfly & Contour Layers",
      category: "Signature Cuts",
      audience: "Women",
      duration: 60,
      tier: "Master Stylist",
      featured: true,
      image: "assets/images/svc-signature-cut.jpg",
      shortDesc: "Seamless cascading movement around cheekbones and collarbone without sacrificing length.",
      inclusions: ["Cheekbone Framing", "Moisture Mask", "Soft-Point Texturizing", "Silk Bounce Blowout"],
      bestFor: ["Medium to Long Hair", "Fine or Dense Strands"],
      ritual: [
        "Sectional length mapping to preserve fullness at the ends.",
        "Hydrating amino-rich cleanse and detangling glaze.",
        "Point-cut graduation for airy movement when worn wavy or sleek.",
        "Volume blowout setting the curtain fringe."
      ]
    },
    {
      id: "executive-skin-fade",
      name: "Executive Precision Fade & Crop",
      category: "Men's Grooming",
      audience: "Men",
      duration: 40,
      tier: "Master Barber",
      featured: true,
      image: "assets/images/svc-mens-grooming.jpg",
      shortDesc: "Seamless gradient taper tailored to crown geometry, paired with scissor-over-comb top work.",
      inclusions: ["Crown Geometry Check", "Zero-Gap Taper Blend", "Cooling Wash", "Matte Clay Finish"],
      bestFor: ["Short & Medium Men's Cuts", "Clean Taper Lovers"],
      ritual: [
        "Consultation on fade height (low, mid, temple, or executive taper).",
        "Clipper-to-shear seamless transition with razor-crisp hairline.",
        "Invigorating mint scalp rinse to remove stray micro-hairs.",
        "Matte paste or natural sheen finish."
      ]
    },
    {
      id: "glass-silk-blowout",
      name: "Glass-Hair Silk Blowout",
      category: "Styling & Finish",
      audience: "Women",
      duration: 45,
      tier: "Senior Stylist",
      featured: true,
      image: "assets/images/svc-blowout-styling.jpg",
      shortDesc: "Mirror-shine thermal brush sculpting delivering frizz-free bounce and luminous reflection.",
      inclusions: ["Frizz-Shield Prep", "Boar-Bristle Tension", "Heat Seal Serum", "Long-Hold Mist"],
      bestFor: ["Events & Dinners", "Frizz-Prone Hair"],
      ritual: [
        "Weightless humidity-shield cleanse and cool rinse.",
        "Protective thermal primer misted section by section.",
        "High-tension brush blowout or pinned Hollywood wave set.",
        "Lightweight shine veil for multi-day smoothness."
      ]
    },
    {
      id: "botanical-scalp-spa",
      name: "Botanical Scalp Detox & Hair Spa",
      category: "Scalp & Care",
      audience: "Unisex",
      duration: 55,
      tier: "Therapy Specialist",
      featured: true,
      image: "assets/images/svc-scalp-ritual.jpg",
      shortDesc: "Deep follicular exfoliation, micro-mist hydration, and 20-minute tension-release acupressure.",
      inclusions: ["Scalp Scope Check", "Clay & Rosemary Detox", "Micro-Mist Steam", "Shoulder Acupressure"],
      bestFor: ["Dry Scalp", "City Pollution Stress", "Post-Color Care"],
      ritual: [
        "Digital magnification check to customize botanical serum blend.",
        "Gentle exfoliating scalp ritual clearing product build-up.",
        "Warm micro-mist infusion sealing moisture into the cuticle.",
        "Slow neck, temple, and shoulder massage."
      ]
    },
    {
      id: "atelier-beard-ritual",
      name: "Hot-Towel Beard Architecture",
      category: "Men's Grooming",
      audience: "Men",
      duration: 30,
      tier: "Master Barber",
      featured: true,
      image: "assets/images/svc-mens-grooming.jpg",
      shortDesc: "Jawline-enhancing beard sculpting with eucalyptus steam towels and single-blade straight razor line-up.",
      inclusions: ["Jawline Symmetry", "Eucalyptus Steam Towel", "Fresh Blade Line-Up", "Cold-Pressed Beard Balm"],
      bestFor: ["Full Beards", "Stubble Definition"],
      ritual: [
        "Length graduation matching cheek density and jaw angle.",
        "Two aromatic warm towels softening facial skin.",
        "Sterile fresh-blade neck and cheek contour.",
        "Cold towel compress & cedarwood conditioning balm."
      ]
    },
    {
      id: "curl-by-curl-sculpt",
      name: "Dry Curl-by-Curl Sculpt",
      category: "Signature Cuts",
      audience: "Unisex",
      duration: 65,
      tier: "Texture Architect",
      featured: false,
      image: "assets/images/hero-atelier.jpg",
      shortDesc: "Cut dry in your natural curl pattern so every ringlet sits balanced without triangle bulk.",
      inclusions: ["Dry Curl Mapping", "Sulfate-Free Hydration", "Diffused Cast Set", "Curl Routine Guide"],
      bestFor: ["Wavy 2B to Coily 4A", "Natural Curl Lovers"],
      ritual: [
        "Arrive with natural curls down for true curl-spring observation.",
        "Curl-by-curl dry shaping prior to cleansing.",
        "Deep hydration squish-to-condish wash ritual.",
        "Hover-diffused finish without frizz disruption."
      ]
    },
    {
      id: "scissor-gentleman-cut",
      name: "Classic All-Scissor Gentleman's Cut",
      category: "Men's Grooming",
      audience: "Men",
      duration: 45,
      tier: "Master Barber",
      featured: false,
      image: "assets/images/stylists-craft.jpg",
      shortDesc: "Zero-clipper artisanal haircut crafted purely with Japanese shears for natural grow-out.",
      inclusions: ["100% Shear Craft", "Neck Taper Polish", "Relaxing Rinse", "Natural Cream Style"],
      bestFor: ["Medium-Long Men's Hair", "Boardroom Classic"],
      ritual: [
        "Growth-direction analysis around cowlicks and temples.",
        "Pure scissor graduation ensuring clean grow-out past week 4.",
        "Warm shampoo cleanse & refreshing scalp tonic.",
        "Hand-styled natural volume finish."
      ]
    },
    {
      id: "occasion-editorial-waves",
      name: "Occasion Updo & Soft Editorial Waves",
      category: "Styling & Finish",
      audience: "Women",
      duration: 60,
      tier: "Senior Stylist",
      featured: false,
      image: "assets/images/svc-blowout-styling.jpg",
      shortDesc: "Red-carpet chignons, S-waves, or effortless bridal half-up silhouettes built for all-night hold.",
      inclusions: ["Outfit & Neckline Check", "Pin-Set Prep", "Thermal Sculpting", "Humidity Lock Veil"],
      bestFor: ["Sangeet & Receptions", "Cocktail Evenings"],
      ritual: [
        "Quick photo & outfit neckline consultation.",
        "Texturizing foundation mist for invisible pin anchor.",
        "Sculpted waves or softly pulled-apart modern chignon.",
        "Touch-resistant veil and shine polish."
      ]
    },
    {
      id: "fringe-volume-polish",
      name: "Sculpted Volume & Fringe Refresh",
      category: "Styling & Finish",
      audience: "Unisex",
      duration: 35,
      tier: "Senior Stylist",
      featured: false,
      image: "assets/images/svc-signature-cut.jpg",
      shortDesc: "Focused curtain-fringe detailing, crown lift blow-dry, and sleek perimeter polish between full cuts.",
      inclusions: ["Fringe Reshaping", "Crown Lift Blow-Dry", "Split-End Dusting", "Shine Mist"],
      bestFor: ["Between Haircuts", "Curtain & Wispy Bangs"],
      ritual: [
        "Check bangs length and cheekbone framing angles.",
        "Micro-dusting of perimeter ends without losing length.",
        "Targeted crown volume round-brush set."
      ]
    },
    {
      id: "keratin-silk-infusion",
      name: "Frizz-Control Amino Silk Ritual",
      category: "Scalp & Care",
      audience: "Unisex",
      duration: 95,
      tier: "Therapy Specialist",
      featured: false,
      image: "assets/images/svc-scalp-ritual.jpg",
      shortDesc: "Formaldehyde-free amino smoothing ritual that tames monsoon frizz while keeping natural bounce.",
      inclusions: ["Porosity Test", "Amino Silk Infusion", "Low-Heat Seal", "Home Care Advice"],
      bestFor: ["Frizzy & Unruly Hair", "Humid Climates"],
      ritual: [
        "Strand elasticity and porosity diagnostic.",
        "Gentle clarifying prep followed by botanical amino serum.",
        "Controlled low-heat pass locking smoothness without flatness.",
        "Silky blowout preview."
      ]
    },
    {
      id: "bond-repair-gloss",
      name: "Bond-Repair & Deep Gloss Therapy",
      category: "Scalp & Care",
      audience: "Unisex",
      duration: 50,
      tier: "Therapy Specialist",
      featured: false,
      image: "assets/images/stylists-craft.jpg",
      shortDesc: "Intensive disulfide bond reconstruction and mirror-gloss sealing mask for heat- or color-stressed hair.",
      inclusions: ["Elasticity Check", "Peptide Bond Serum", "Ultrasonic Mist", "Cool Cuticle Seal"],
      bestFor: ["Color-Treated Hair", "Dry Ends & Heat Stress"],
      ritual: [
        "Strand strength assessment at the backwash lounge.",
        "Concentrated peptide bond builder combed evenly through lengths.",
        "Warm ultrasonic steam opening and sealing the hair cuticle.",
        "Weightless cool rinse and natural blow-dry."
      ]
    }
  ];

  const DEFAULT_STYLISTS = [
    {
      id: "arjun-sen",
      name: "Arjun Sen",
      initials: "AS",
      role: "Creative Director",
      experience: "14 Years Craft",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Atelier Signature Cut", "Parisian Bob", "Editorial Restyles"],
      bio: "Trained in London and Milan; specializes in architectural haircuts that hold shape cleanly for 8+ weeks.",
      image: "assets/images/hero-atelier.jpg"
    },
    {
      id: "zoya-kapoor",
      name: "Zoya Kapoor",
      initials: "ZK",
      role: "Master Texture & Layer Architect",
      experience: "10 Years Craft",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Butterfly Layers", "Dry Curl Sculpt", "Glass Blowouts"],
      bio: "Known for weightless movement in thick and curly textures without over-thinning natural ends.",
      image: "assets/images/svc-signature-cut.jpg"
    },
    {
      id: "kabir-mehta",
      name: "Kabir Mehta",
      initials: "KM",
      role: "Head Master Barber",
      experience: "11 Years Craft",
      branchId: "tamluk-flagship",
      rating: "5.0",
      specialties: ["Executive Fades", "All-Scissor Cut", "Hot-Towel Beard"],
      bio: "Precision fade artisan blending classic Japanese shear work with modern razor contouring.",
      image: "assets/images/svc-mens-grooming.jpg"
    },
    {
      id: "meera-nair",
      name: "Meera Nair",
      initials: "MN",
      role: "Lead Styling & Scalp Therapist",
      experience: "9 Years Craft",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Botanical Scalp Spa", "Occasion Waves", "Amino Silk"],
      bio: "Combines holistic scalp wellness with effortless, camera-ready bridal and celebration styling.",
      image: "assets/images/svc-scalp-ritual.jpg"
    }
  ];

  const DEFAULT_LOOKBOOK = [
    {
      id: "look-1",
      title: "Cheekbone Curtain Layers",
      tag: "Signature Cuts",
      hairType: "Medium–Thick • Straight/Wavy",
      serviceId: "butterfly-contour-layers",
      image: "assets/images/svc-signature-cut.jpg",
      note: "Soft framing starting at the cheekbone with an airy feathered finish."
    },
    {
      id: "look-2",
      title: "Low Drop Taper & Textured Top",
      tag: "Men's Grooming",
      hairType: "Short–Medium • Dense",
      serviceId: "executive-skin-fade",
      image: "assets/images/svc-mens-grooming.jpg",
      note: "Clean temple drop transition paired with razor beard contour."
    },
    {
      id: "look-3",
      title: "Luminous Silk Ribbon Waves",
      tag: "Styling & Finish",
      hairType: "Long • Frizz-Prone",
      serviceId: "glass-silk-blowout",
      image: "assets/images/svc-blowout-styling.jpg",
      note: "High-gloss round-brush bounce with zero crunch or heavy sprays."
    },
    {
      id: "look-4",
      title: "Architectural Salon Craft",
      tag: "Signature Cuts",
      hairType: "All Hair Textures",
      serviceId: "atelier-signature-cut",
      image: "assets/images/hero-atelier.jpg",
      note: "Precision dry detailing for bespoke balance in natural light."
    },
    {
      id: "look-5",
      title: "Calm Botanical Reset",
      tag: "Scalp & Care",
      hairType: "Stressed / Dry Scalp",
      serviceId: "botanical-scalp-spa",
      image: "assets/images/svc-scalp-ritual.jpg",
      note: "Warm rosemary steam & acupressure restoring scalp vitality."
    },
    {
      id: "look-6",
      title: "Japanese Shear Precision",
      tag: "Men's Grooming",
      hairType: "Classic Taper • Medium",
      serviceId: "scissor-gentleman-cut",
      image: "assets/images/stylists-craft.jpg",
      note: "Pure shear tailoring crafted to grow out effortlessly over weeks."
    }
  ];

  const DEFAULT_HAIR_DECK = [
    {
      title: "Why Dry Detailing Matters",
      tag: "CUTTING SCIENCE",
      tip: "Wet hair stretches up to 30% longer. At Alfaz Habibs Tamluk, final silhouette refinement happens dry so your cut falls seamlessly when you wake up."
    },
    {
      title: "Preserving Curtain Fringe Bounce",
      tag: "HOME RITUAL",
      tip: "Blow-dry your front fringe forward first using fingers only, then sweep back with a medium round brush for effortless collarbone framing."
    },
    {
      title: "Extending a Clean Taper Fade",
      tag: "GROOMING CARE",
      tip: "Apply a pea-sized matte clay to damp-to-dry hair only—avoid heavy oils near the hairline to keep temples crisp between visits."
    },
    {
      title: "Scalp Hydration Before Length",
      tag: "SCALP WELLNESS",
      tip: "Healthy shine starts at the follicle. Swap harsh daily washes for lukewarm water rinses and a monthly botanical steam detox."
    }
  ];

  const DEFAULT_TESTIMONIALS = [
    {
      guest: "Rhea Chatterjee",
      service: "Sculpted Butterfly Layers",
      quote: "First salon where the stylist spent 10 minutes mapping my jawline before touching scissors. Even six weeks later, the layers fall into place without effort."
    },
    {
      guest: "Vikramaditya Rao",
      service: "Executive Fade & Beard Ritual",
      quote: "Spotless tools, zero rush, and the sharpest taper I have had. Booking through the mobile web app took under twenty seconds."
    },
    {
      guest: "Ananya Verma",
      service: "Glass-Hair Silk Blowout",
      quote: "Felt like stepping into an editorial atelier rather than a noisy salon. Loved choosing my look and stylist right from my phone."
    }
  ];

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota errors in private mode
    }
  }

  const Store = {
    keys: STORAGE_KEYS,
    config: DEFAULT_STUDIO_CONFIG,
    categories: DEFAULT_CATEGORIES,
    lookbook: DEFAULT_LOOKBOOK,
    hairDeck: DEFAULT_HAIR_DECK,
    testimonials: DEFAULT_TESTIMONIALS,

    getServices() {
      const saved = readStorage(STORAGE_KEYS.SERVICES, null);
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_SERVICES;
    },

    getServiceById(id) {
      return this.getServices().find(function (s) {
        return s.id === id;
      }) || null;
    },

    getStylists() {
      const saved = readStorage(STORAGE_KEYS.STYLISTS, null);
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_STYLISTS;
    },

    getBranches() {
      const saved = readStorage(STORAGE_KEYS.BRANCHES, null);
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_BRANCHES;
    },

    getActiveBranchId() {
      const saved = readStorage(STORAGE_KEYS.ACTIVE_BRANCH, null);
      const branches = this.getBranches();
      if (saved && branches.some(function (b) { return b.id === saved; })) {
        return saved;
      }
      return branches[0].id;
    },

    setActiveBranchId(branchId) {
      writeStorage(STORAGE_KEYS.ACTIVE_BRANCH, branchId);
    },

    getActiveBranch() {
      const id = this.getActiveBranchId();
      return this.getBranches().find(function (b) { return b.id === id; }) || this.getBranches()[0];
    },

    getVisitBag() {
      const bag = readStorage(STORAGE_KEYS.VISIT_BAG, []);
      return Array.isArray(bag) ? bag : [];
    },

    setVisitBag(ids) {
      writeStorage(STORAGE_KEYS.VISIT_BAG, ids);
    },

    toggleInVisitBag(serviceId) {
      const bag = this.getVisitBag();
      const idx = bag.indexOf(serviceId);
      let added = false;
      if (idx >= 0) {
        bag.splice(idx, 1);
      } else {
        bag.push(serviceId);
        added = true;
      }
      this.setVisitBag(bag);
      return { added: added, bag: bag };
    },

    addToVisitBag(serviceId) {
      const bag = this.getVisitBag();
      if (bag.indexOf(serviceId) === -1) {
        bag.push(serviceId);
        this.setVisitBag(bag);
      }
      return bag;
    },

    clearVisitBag() {
      this.setVisitBag([]);
    },

    getBookings() {
      const list = readStorage(STORAGE_KEYS.BOOKINGS, []);
      return Array.isArray(list) ? list : [];
    },

    addBooking(booking) {
      const list = this.getBookings();
      list.unshift(booking);
      writeStorage(STORAGE_KEYS.BOOKINGS, list);
      this.dispatchBookingWhatsAppAlerts(booking);
      return list;
    },

    dispatchBookingWhatsAppAlerts(booking) {
      const waKey = "habibs_wa_state_v1";
      const st = readStorage(waKey, null);
      if (!st || !Array.isArray(st.alerts)) return;
      const cost = Number(st.costPerMsg) || 0.30;
      const activeAlerts = st.alerts.filter(function (a) { return a.verified && a.enabled; });
      if (!activeAlerts.length) return;

      const svcText = (booking.services || []).map(function (s) { return s.name; }).join(", ");
      const msgText = "New Request #" + booking.refId + " from " + booking.guestName + " (" + booking.guestPhone + ") for " + svcText + " on " + booking.date + " at " + booking.slot + ".";

      activeAlerts.forEach(function (al) {
        const balance = Number(st.balance) || 0;
        if (balance >= cost) {
          st.balance = Math.round((balance - cost) * 100) / 100;
          st.logs.unshift({
            id: "walog-" + Date.now() + "-" + Math.floor(Math.random() * 999),
            status: "Sent",
            category: "New Request",
            phone: al.phone,
            cost: cost,
            message: msgText,
            createdAt: new Date().toISOString()
          });
        } else {
          st.logs.unshift({
            id: "walog-" + Date.now() + "-" + Math.floor(Math.random() * 999),
            status: "Skipped — low balance",
            category: "New Request",
            phone: al.phone,
            cost: 0,
            message: msgText,
            createdAt: new Date().toISOString()
          });
        }
      });
      st.logs = st.logs.slice(0, 150);
      writeStorage(waKey, st);
    },

    updateBookingStatus(refId, status) {
      const list = this.getBookings().map(function (b) {
        if (b.refId === refId) {
          return Object.assign({}, b, { status: status });
        }
        return b;
      });
      writeStorage(STORAGE_KEYS.BOOKINGS, list);
      return list;
    },

    getTheme() {
      return readStorage(STORAGE_KEYS.THEME, "pearl") === "obsidian" ? "obsidian" : "pearl";
    },

    setTheme(theme) {
      writeStorage(STORAGE_KEYS.THEME, theme);
    },

    getNotifications() {
      const seeded = readStorage(STORAGE_KEYS.NOTIF_SEEDED, false);
      const saved = readStorage(STORAGE_KEYS.NOTIFICATIONS, null);
      if (!seeded && !Array.isArray(saved)) {
        const now = Date.now();
        const initial = [
          {
            id: "notif-welcome",
            type: "Salon Update",
            title: "Welcome to Alfaz Habibs Tamluk",
            body: "Complimentary 10-minute bone-structure & texture consultation is included with every haircut.",
            href: "services.html",
            read: false,
            createdAt: new Date(now - 1000 * 60 * 12).toISOString()
          },
          {
            id: "notif-slots",
            type: "Chair Availability",
            title: "Today's Appointments Open",
            body: "Master Stylists & Barbers are welcoming walk-ins and requests from 10:00 AM – 9:00 PM at Hospital More, Tamluk.",
            href: "book.html",
            read: false,
            createdAt: new Date(now - 1000 * 60 * 45).toISOString()
          }
        ];
        writeStorage(STORAGE_KEYS.NOTIFICATIONS, initial);
        writeStorage(STORAGE_KEYS.NOTIF_SEEDED, true);
        return initial;
      }
      return Array.isArray(saved) ? saved : [];
    },

    getUnreadNotificationCount() {
      return this.getNotifications().filter(function (n) { return !n.read; }).length;
    },

    addNotification(item) {
      const list = this.getNotifications();
      const entry = {
        id: "notif-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        type: item.type || "Booking",
        title: item.title || "Update",
        body: item.body || "",
        href: item.href || "requests.html",
        read: false,
        createdAt: new Date().toISOString()
      };
      list.unshift(entry);
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, list);
      writeStorage(STORAGE_KEYS.NOTIF_SEEDED, true);
      return entry;
    },

    markNotificationRead(id) {
      const list = this.getNotifications().map(function (n) {
        return n.id === id ? Object.assign({}, n, { read: true }) : n;
      });
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, list);
      return list;
    },

    markAllNotificationsRead() {
      const list = this.getNotifications().map(function (n) {
        return Object.assign({}, n, { read: true });
      });
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, list);
      return list;
    },

    clearNotifications() {
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, []);
      writeStorage(STORAGE_KEYS.NOTIF_SEEDED, true);
    }
  };

  window.AtelierStore = Store;
})(window);
