/* ==========================================================================
   Amjad Habibs Tamluk — Demo Sample Data & Shared LocalStorage State
   NOTE: Strictly zero prices shown anywhere.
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
    NOTIFICATIONS: "habibs_notifications_v1"
  };

  const DEFAULT_STUDIO_CONFIG = {
    brandName: "Amjad Habibs Tamluk",
    wordmark: "Amjad Habibs",
    locationLabel: "Tamluk",
    tagline: "Haircuts, Grooming & Hair Care",
    address: "Hospital More, Manicktala Main Road, Tamluk, Purba Medinipur, WB 721636",
    area: "Hospital More, Tamluk",
    phoneDisplay: "+91 98300 00000",
    whatsappNumber: "919830000000",
    email: "tamluk@amjadhabibs-demo.example",
    hours: "Open Daily • 10:00 AM – 9:00 PM"
  };

  const DEFAULT_BRANCHES = [
    {
      id: "tamluk-flagship",
      name: "Amjad Habibs Tamluk",
      area: "Hospital More, Tamluk",
      address: "Hospital More, Manicktala Main Road, Tamluk, Purba Medinipur, WB 721636",
      hours: "10:00 AM – 9:00 PM"
    }
  ];

  const DEFAULT_CATEGORIES = [
    { id: "all", label: "All Services", subtitle: "Complete salon menu" },
    { id: "Haircuts", label: "Haircuts", subtitle: "Cuts, layers and trims" },
    { id: "Men's Grooming", label: "Men's Grooming", subtitle: "Fades, scissor cuts and beard trims" },
    { id: "Styling & Blowouts", label: "Styling & Blowouts", subtitle: "Blowouts, waves and event styling" },
    { id: "Hair & Scalp Care", label: "Hair & Scalp Care", subtitle: "Scalp spa, smoothing and repair care" }
  ];

  const DEFAULT_SERVICES = [
    {
      id: "layered-signature-haircut",
      name: "Layered & Signature Haircut",
      category: "Haircuts",
      audience: "Women",
      duration: 50,
      tier: "Senior Stylist",
      featured: true,
      image: "assets/images/svc-signature-cut.jpg",
      shortDesc: "Custom face-framing cut with light layering and a smooth blow-dry finish.",
      inclusions: ["Consultation", "Wash & Conditioning", "Precision Haircut", "Blow-Dry Finish"],
      bestFor: ["Medium to Long Hair", "First-Time Guests", "Restyle"],
      ritual: [
        "Quick consultation on hair length, density, and daily styling.",
        "Refreshing shampoo wash and conditioning massage.",
        "Tailored scissor cut and soft layering for easy daily upkeep.",
        "Round-brush blow-dry finish."
      ]
    },
    {
      id: "classic-fade-beard",
      name: "Precision Fade & Beard Trim",
      category: "Men's Grooming",
      audience: "Men",
      duration: 40,
      tier: "Head Barber",
      featured: true,
      image: "assets/images/svc-mens-grooming.jpg",
      shortDesc: "Clean gradient fade paired with scissor work on top and a sharp beard line-up.",
      inclusions: ["Fade Consultation", "Scissor Top Trim", "Beard Contour", "Hot Towel Rinse"],
      bestFor: ["Short & Medium Hair", "Full or Short Beards"],
      ritual: [
        "Choose your preferred low, mid, or clean temple taper.",
        "Blended clipper fade with detailed scissor work on top.",
        "Balanced beard trim with warm towel comfort.",
        "Quick scalp rinse and light matte styling."
      ]
    },
    {
      id: "smooth-silk-blowout",
      name: "Smooth Blowout & Finish",
      category: "Styling & Blowouts",
      audience: "Women",
      duration: 45,
      tier: "Senior Stylist",
      featured: true,
      image: "assets/images/svc-blowout-styling.jpg",
      shortDesc: "Frizz-taming wash and round-brush blowout for natural volume and shine.",
      inclusions: ["Smoothening Wash", "Heat Protection", "Round-Brush Blowout", "Shine Mist"],
      bestFor: ["Events & Dinners", "Frizz-Prone Hair"],
      ritual: [
        "Gentle smoothing cleanse and lightweight conditioner.",
        "Heat-protectant spray applied section by section.",
        "Round-brush blowout for bounce and softness.",
        "Lightweight finishing mist."
      ]
    },
    {
      id: "botanical-scalp-spa",
      name: "Scalp Detox & Hair Spa",
      category: "Hair & Scalp Care",
      audience: "Unisex",
      duration: 55,
      tier: "Scalp Specialist",
      featured: true,
      image: "assets/images/svc-scalp-ritual.jpg",
      shortDesc: "Deep cleansing scalp treatment with nourishing mask, steam, and relaxing massage.",
      inclusions: ["Scalp Cleanse", "Nourishing Hair Mask", "Warm Steam", "Head & Neck Massage"],
      bestFor: ["Dry Scalp", "Dull or Stressed Hair", "Regular Upkeep"],
      ritual: [
        "Brief scalp and hair moisture check.",
        "Deep scalp cleanse to lift oil and product build-up.",
        "Deep conditioning cream applied under gentle warm steam.",
        "Relaxing head, neck, and shoulder massage followed by a cool rinse."
      ]
    },
    {
      id: "scissor-gentleman-cut",
      name: "Classic All-Scissor Haircut",
      category: "Men's Grooming",
      audience: "Men",
      duration: 45,
      tier: "Head Barber",
      featured: false,
      image: "assets/images/stylists-craft.jpg",
      shortDesc: "Full scissor haircut crafted for natural movement and clean grow-out.",
      inclusions: ["Style Check", "All-Scissor Cut", "Wash & Rinse", "Natural Styling"],
      bestFor: ["Medium-Long Men's Hair", "Classic Styles"],
      ritual: [
        "Check natural hair growth pattern before cutting.",
        "Graduated all-scissor trim around sides and back.",
        "Refreshing hair wash and light styling cream."
      ]
    },
    {
      id: "express-fringe-trim",
      name: "Fringe Trim & Express Blow-Dry",
      category: "Haircuts",
      audience: "Unisex",
      duration: 30,
      tier: "Senior Stylist",
      featured: false,
      image: "assets/images/hero-atelier.jpg",
      shortDesc: "Quick front framing refresh, dry dusting, and tidy blow-dry between full visits.",
      inclusions: ["Fringe Reshape", "Split-End Dusting", "Express Blow-Dry"],
      bestFor: ["Curtain Bangs", "Between Full Haircuts"],
      ritual: [
        "Check fringe length and face framing.",
        "Light dusting of dry ends without reducing length.",
        "Quick front blow-dry finish."
      ]
    },
    {
      id: "occasion-waves-updo",
      name: "Soft Waves & Occasion Styling",
      category: "Styling & Blowouts",
      audience: "Women",
      duration: 60,
      tier: "Senior Stylist",
      featured: false,
      image: "assets/images/svc-blowout-styling.jpg",
      shortDesc: "Soft waves or structured event updo styled for clean all-evening hold.",
      inclusions: ["Look Consultation", "Volume Prep", "Heat Styling or Updo", "Setting Spray"],
      bestFor: ["Weddings & Receptions", "Parties"],
      ritual: [
        "Discuss outfit neckline and hair reference.",
        "Prep hair for volume and clean sectioning.",
        "Set soft waves or modern pinned updo."
      ]
    },
    {
      id: "deep-conditioning-repair",
      name: "Deep Moisture & Repair Mask",
      category: "Hair & Scalp Care",
      audience: "Unisex",
      duration: 45,
      tier: "Scalp Specialist",
      featured: false,
      image: "assets/images/svc-scalp-ritual.jpg",
      shortDesc: "Intensive conditioning session to soften dry lengths and reduce heat frizz.",
      inclusions: ["Moisture Check", "Protein Repair Mask", "Steam Infusion", "Blow-Dry"],
      bestFor: ["Colour-Treated Hair", "Dry Ends"],
      ritual: [
        "Check hair dryness and elasticity.",
        "Apply concentrated moisture mask from mid-lengths to ends.",
        "Seal with warm steam and cool water rinse."
      ]
    }
  ];

  const DEFAULT_STYLISTS = [
    {
      id: "arjun-sen",
      name: "Arjun Sen",
      initials: "AS",
      role: "Creative Director",
      experience: "14 yrs experience",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Layered Cuts", "Classic Bobs", "Restyles"],
      bio: "Focuses on wearable haircuts shaped for easy daily maintenance between visits."
    },
    {
      id: "zoya-kapoor",
      name: "Zoya Kapoor",
      initials: "ZK",
      role: "Senior Layer & Curl Stylist",
      experience: "10 yrs experience",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Soft Layers", "Curly Haircuts", "Blowouts"],
      bio: "Specialises in natural movement for thick, wavy, and curly hair without heavy thinning."
    },
    {
      id: "kabir-mehta",
      name: "Kabir Mehta",
      initials: "KM",
      role: "Head Barber",
      experience: "11 yrs experience",
      branchId: "tamluk-flagship",
      rating: "5.0",
      specialties: ["Skin Fades", "Scissor Cuts", "Beard Trims"],
      bio: "Combines crisp taper fades with balanced scissor top work and clean beard grooming."
    },
    {
      id: "meera-nair",
      name: "Meera Nair",
      initials: "MN",
      role: "Styling & Scalp Specialist",
      experience: "9 yrs experience",
      branchId: "tamluk-flagship",
      rating: "4.9",
      specialties: ["Scalp Spa", "Event Styling", "Smooth Blowouts"],
      bio: "Pairs restorative hair and scalp care with soft waves and celebration hairstyles."
    }
  ];

  const DEFAULT_LOOKBOOK = [
    {
      id: "look-1",
      title: "Face-Framing Soft Layers",
      tag: "Haircuts",
      hairType: "Medium to Thick Hair",
      serviceId: "layered-signature-haircut",
      image: "assets/images/svc-signature-cut.jpg",
      note: "Soft front layers tapered cleanly for natural bounce."
    },
    {
      id: "look-2",
      title: "Clean Drop Fade & Beard Trim",
      tag: "Men's Grooming",
      hairType: "Short to Medium Hair",
      serviceId: "classic-fade-beard",
      image: "assets/images/svc-mens-grooming.jpg",
      note: "Graduated temple taper paired with a tidy beard line."
    },
    {
      id: "look-3",
      title: "Glossy Round-Brush Blowout",
      tag: "Styling & Blowouts",
      hairType: "Long / Frizz-Prone Hair",
      serviceId: "smooth-silk-blowout",
      image: "assets/images/svc-blowout-styling.jpg",
      note: "Smooth shine with natural movement and soft ends."
    },
    {
      id: "look-4",
      title: "Relaxing Scalp Detox Spa",
      tag: "Hair & Scalp Care",
      hairType: "Dry or Stressed Scalp",
      serviceId: "botanical-scalp-spa",
      image: "assets/images/svc-scalp-ritual.jpg",
      note: "Clean, hydrated scalp with soothing warm steam care."
    }
  ];

  const DEFAULT_TESTIMONIALS = [
    {
      guest: "Rhea Chatterjee",
      service: "Layered & Signature Haircut",
      rating: "5.0",
      quote: "My stylist took time to understand how I wear my hair every day. Weeks later, the layers still fall into place cleanly."
    },
    {
      guest: "Vikramaditya Rao",
      service: "Precision Fade & Beard Trim",
      rating: "5.0",
      quote: "Clean tools, no rushing, and one of the neatest fades I have had in Tamluk. Selecting a slot took under a minute."
    },
    {
      guest: "Ananya Verma",
      service: "Smooth Blowout & Finish",
      rating: "4.9",
      quote: "Warm staff, clean salon, and zero guesswork. Loved being able to pick my service and preferred time on my phone."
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
    } catch (err) {}
  }

  const Store = {
    keys: STORAGE_KEYS,
    config: DEFAULT_STUDIO_CONFIG,
    categories: DEFAULT_CATEGORIES,
    lookbook: DEFAULT_LOOKBOOK,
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

    getActiveBranch() {
      return this.getBranches()[0];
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

    // Compatibility storage helpers kept for Admin Portal integration
    getNotifications() {
      const saved = readStorage(STORAGE_KEYS.NOTIFICATIONS, []);
      return Array.isArray(saved) ? saved : [];
    },

    addNotification(item) {
      const list = this.getNotifications();
      const entry = {
        id: "notif-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        type: (item && item.type) || "Booking",
        title: (item && item.title) || "Update",
        body: (item && item.body) || "",
        href: (item && item.href) || "requests.html",
        read: false,
        createdAt: new Date().toISOString()
      };
      list.unshift(entry);
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, list);
      return entry;
    }
  };

  window.SalonStore = Store;
  window.AtelierStore = Store;
})(window);
