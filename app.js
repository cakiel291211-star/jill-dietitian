/* ==========================================================================
   Dietitian Jill Fitness Class — Interactive Catalog, Calculator & Booking
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "dietitian_jill_bookings_v1";
  const WHATSAPP_NUMBER = "60128842026";

  const PILLARS = [
    {
      id: "cardio",
      num: "01",
      title: "Kardio & Stamina",
      short: "Ketahanan jantung & pembakaran lemak",
      kicker: "Teras 01 · Kardio & Stamina",
      image: "assets/pillar-cardio.jpg",
      alt: "Wanita berlari waktu matahari terbit di tepi tasik",
      spotlight: "Latihan kardio zon jantung optimum (Zone 2 & interval terkawal) tanpa memenatkan sendi.",
      summary:
        "Kami melatih kecekapan jantung dan paru-paru supaya tenaga harian anda meningkat, larian atau berjalan terasa lebih ringan, dan pembakaran lemak berlaku secara konsisten.",
      outcomes: [
        "Belajar mengawal kadar nadi (RPE & Zone 2) mengikut umur dan tahap kecergasan.",
        "Sesi outdoor & dalam dewan yang menyeronokkan serta mesra pemula.",
        "Gabungan mobiliti pinggul & buku lali untuk mengelakkan kecederaan larian."
      ],
      recommendedCategory: "kecergasan"
    },
    {
      id: "hydration",
      num: "02",
      title: "Hidrasi Optimal",
      short: "Keseimbangan cecair & elektrolit harian",
      kicker: "Teras 02 · Hidrasi Optimal",
      image: "assets/pillar-hydration.jpg",
      alt: "Wanita minum air bersih selepas bersenam",
      spotlight: "Ramai menyangka mereka lapar sedangkan tubuh hanya perlukan air dan elektrolit yang tepat.",
      summary:
        "Dehidrasi ringan sebanyak 2% sahaja sudah mampu menurunkan fokus, prestasi senaman, dan melambatkan pemulihan otot. Kami bantu anda susun jadual minum air yang praktikal.",
      outcomes: [
        "Formula keperluan cecair tepat mengikut berat badan (ml/kg) dan kadar peluh.",
        "Cara kenal pasti tanda dehidrasi serta peranan garam mineral selepas berpeluh.",
        "Strategi menggantikan minuman manis tinggi kalori dengan pilihan lebih menyegarkan."
      ],
      recommendedCategory: "pemakanan"
    },
    {
      id: "nutrition",
      num: "03",
      title: "Pemakanan Klinikal",
      short: "Makro seimbang & masakan Malaysia sihat",
      kicker: "Teras 03 · Pemakanan Seimbang",
      image: "assets/pillar-nutrition.jpg",
      alt: "Mangkuk makanan sihat ayam panggang quinoa avokado keledek dan bayam",
      spotlight: "Pelajari susunan pinggan makro sebenar dengan menu harian Malaysia tanpa berlapar.",
      summary:
        "Sebagai Dietitian bertauliah, Jill memecahkan mitos diet ekstrem. Anda akan belajar membina mangkuk atau pinggan seimbang dengan protein mencukupi, karbohidrat berkualiti, lemak sihat, dan serat.",
      outcomes: [
        "Kaedah sukatan visual tangan (tanpa perlu timbang makanan setiap masa).",
        "Idea meal prep 30 minit menggunakan bahan mudah didapati di pasar raya tempatan.",
        "Panduan makan luar di kedai mamak, kopitiam, dan majlis kenduri tanpa rasa bersalah."
      ],
      recommendedCategory: "pemakanan"
    },
    {
      id: "strength",
      num: "04",
      title: "Latihan Kekuatan",
      short: "Bina otot, postur & metabolisme tinggi",
      kicker: "Teras 04 · Latihan Kekuatan",
      image: "assets/pillar-strength.jpg",
      alt: "Wanita melakukan latihan kekuatan dumbbell di gim",
      spotlight: "Bina otot pejal dan lindungi tulang anda dengan teknik dumbbell serta bodyweight yang selamat.",
      summary:
        "Latihan bebanan bukan untuk menjadi terlalu besar — ia adalah kunci menaikkan kadar metabolisme rehat, membentuk postur tegap, dan menyokong kesihatan sendi jangka panjang.",
      outcomes: [
        "Semakan postur langsung untuk gerakan asas: squat, hinge, push, pull & core.",
        "Progresi bebanan bertahap dari berat badan sendiri hingga dumbbell.",
        "Sesuai dilakukan dari ruang tamu rumah atau di Studio Dietitian Jill."
      ],
      recommendedCategory: "kecergasan"
    },
    {
      id: "recovery",
      num: "05",
      title: "Pemulihan & Tidur",
      short: "Tidur berkualiti, kawalan stres & hormon",
      kicker: "Teras 05 · Pemulihan & Tidur",
      image: "assets/pillar-recovery.jpg",
      alt: "Wanita tidur lena dengan jam loceng di sisi katil",
      spotlight: "Otot dibina dan lemak dibakar dengan lebih baik apabila hormon stres dan tidur anda terjaga.",
      summary:
        "Kurang tidur meningkatkan hormon ghrelin (rasa lapar) dan keinginan makanan manis. Kami memasukkan modul rutin malam, regangan pemulihan, dan pengurusan keletihan dalam bimbingan.",
      outcomes: [
        "Protokol tidur 7–8 jam berkualiti dan teknik tenangkan sistem saraf selepas senaman.",
        "Pemilihan snek malam ringan jika perlu tanpa mengganggu penghadaman.",
        "Mengimbangi hari latihan intensif dan hari rehat aktif (active recovery)."
      ],
      recommendedCategory: "gabungan"
    }
  ];

  const CLASSES = [
    {
      id: "meal-prep",
      title: "Bengkel Pemakanan Seimbang & Meal Prep Malaysia",
      category: "pemakanan",
      categoryLabel: "Kelas Pemakanan",
      pillar: "Teras Pemakanan & Hidrasi",
      format: "Hybrid",
      modes: ["Online (Zoom Live)", "Fizikal (Studio Jill, KL)"],
      duration: "90 Minit",
      price: 89,
      totalSeats: 15,
      bookedSeats: 10,
      image: "assets/pillar-nutrition.jpg",
      badge: "Paling Digemari",
      shortDesc:
        "Pelajari cara menyusun menu harian rendah kalori tetapi mengenyangkan menggunakan ayam, ikan, nasi, ubi keledek, dan sayur tempatan.",
      highlights: [
        "Template Pelan Makan 7 Hari (1,400–1,800 kcal)",
        "Demo susunan mangkuk protein & serat tinggi",
        "Senarai beli-belah pasar raya mesra bajet"
      ],
      syllabus: [
        "Fahami konsep defisit kalori tanpa mengurangkan tenaga kerja harian.",
        "Teknik pembahagian protein (25–30g setiap hidangan) untuk rasa kenyang lebih lama.",
        "Demo penyediaan 3 hari meal prep dalam masa kurang 45 minit.",
        "Sesi soal jawab langsung semakan menu harian peserta."
      ],
      prep: [
        "Sediakan buku nota atau aplikasi catatan telefon.",
        "Bawa contoh menu harian anda untuk disemak Jill.",
        "Sediakan air minuman sepanjang sesi 90 minit."
      ],
      slots: [
        "Sabtu, 19 Dis 2026 · 10:00 Pagi – 11:30 Pagi",
        "Rabu, 23 Dis 2026 · 8:30 Malam – 10:00 Malam",
        "Sabtu, 26 Dis 2026 · 10:00 Pagi – 11:30 Pagi"
      ]
    },
    {
      id: "strength-toning",
      title: "Full-Body Strength & Toning Coaching",
      category: "kecergasan",
      categoryLabel: "Coaching Kecergasan",
      pillar: "Teras Latihan Kekuatan",
      format: "Hybrid",
      modes: ["Online (Zoom Live)", "Fizikal (Studio Jill, KL)"],
      duration: "60 Minit",
      price: 55,
      totalSeats: 12,
      bookedSeats: 8,
      image: "assets/pillar-strength.jpg",
      badge: "Kumpulan Kecil",
      shortDesc:
        "Kelas senaman kekuatan berpandu fokus pembentukan otot lengan, teras, belakang dan kaki menggunakan dumbbell atau berat badan.",
      highlights: [
        "Pembetulan postur masa nyata oleh Coach Jill",
        "Variasi mesra pemula & tanpa lompatan (low impact)",
        "Panduan pilih berat dumbbell yang sesuai"
      ],
      syllabus: [
        "10 minit pemanasan dinamik & pengaktifan sendi bahu/pinggul.",
        "35 minit litar kekuatan penuh: Renegade Row, Goblet Squat, Glute Bridge & Core.",
        "15 minit penyejukan regangan + tip pemulihan protein selepas senaman."
      ],
      prep: [
        "Sepasang dumbbell 2kg–6kg (atau 2 botol air 1.5L penuh).",
        "Tikar senaman (yoga mat) dan tuala kecil.",
        "Botol air sekurang-kurangnya 750ml."
      ],
      slots: [
        "Isnin, 21 Dis 2026 · 8:00 Malam – 9:00 Malam",
        "Khamis, 24 Dis 2026 · 8:00 Malam – 9:00 Malam",
        "Sabtu, 26 Dis 2026 · 8:30 Pagi – 9:30 Pagi"
      ]
    },
    {
      id: "cardio-sunrise",
      title: "Cardio Burn & Mobility Sunrise Session",
      category: "kecergasan",
      categoryLabel: "Coaching Kecergasan",
      pillar: "Teras Kardio & Hidrasi",
      format: "Fizikal",
      modes: ["Outdoor (Taman Tasik)", "Online (Zoom Live)"],
      duration: "60 Minit",
      price: 45,
      totalSeats: 20,
      bookedSeats: 13,
      image: "assets/pillar-cardio.jpg",
      badge: "Sesi Pagi",
      shortDesc:
        "Gabungan latihan kardio beritma, teknik pernafasan larian/brisk walk, dan mobiliti sendi pada waktu pagi yang menyegarkan.",
      highlights: [
        "Teknik kawalan nadi untuk bakar lemak optimum",
        "Latihan ketahanan tanpa sakit betis atau lutut",
        "Sesi hidrasi & elektrolit selepas latihan"
      ],
      syllabus: [
        "Penilaian langkah & teknik hayunan tangan untuk kardio lebih efisien.",
        "Sesi interval 30 minit mengikut keupayaan nadi masing-masing.",
        "Latihan mobiliti pinggul & regangan penuh selepas sesi."
      ],
      prep: [
        "Kasut larian atau sukan dengan kusyen baik.",
        "Pakaian sukan ringan yang menyerap peluh.",
        "Sarapan ringan 45 minit sebelum kelas (contoh: sebiji pisang)."
      ],
      slots: [
        "Ahad, 20 Dis 2026 · 7:15 Pagi – 8:15 Pagi",
        "Ahad, 27 Dis 2026 · 7:15 Pagi – 8:15 Pagi"
      ]
    },
    {
      id: "recomp-8weeks",
      title: "8-Week Body Recomposition (Pemakanan + Fitness)",
      category: "gabungan",
      categoryLabel: "Program Gabungan",
      pillar: "Kesemua 5 Teras Holistik",
      format: "Hybrid",
      modes: ["Hybrid (Studio + Online)", "Online (Zoom Live)"],
      duration: "8 Minggu",
      price: 399,
      totalSeats: 10,
      bookedSeats: 7,
      image: "assets/coach-jill.jpg",
      badge: "Transformasi Penuh",
      shortDesc:
        "Program terlaris Dietitian Jill: 16 sesi senaman kekuatan & kardio + 4 bengkel pemakanan + semakan diari makan mingguan.",
      highlights: [
        "Penurunan lemak badan sambil mengekalkan otot",
        "Semakan berat, ukur lilit & pemakanan setiap minggu",
        "Akses komuniti WhatsApp & panduan tidur pemulihan"
      ],
      syllabus: [
        "Minggu 1–2: Tetapan sasaran kalori, hidrasi, asas teknik kekuatan & jadual tidur.",
        "Minggu 3–4: Peningkatan intensiti latihan bebanan & strategi makan luar sihat.",
        "Minggu 5–6: Pelarasan makro pertengahan program & atasi plateau berat badan.",
        "Minggu 7–8: Pelan pengekalan jangka panjang selepas tamat 8 minggu."
      ],
      prep: [
        "Penimbang berat badan & pita ukur untuk rekod minggu 1.",
        "Komitmen 2 sesi senaman seminggu (Isnin & Khamis malam atau hujung minggu).",
        "Tikar senaman & sepasang dumbbell."
      ],
      slots: [
        "Kohort Januari · Mula Isnin, 4 Jan 2027 (Slot Terhad)",
        "Kohort Kilat Disember · Mula Isnin, 21 Dis 2026"
      ]
    },
    {
      id: "macro-label",
      title: "Kelas Kira Kalori, Makro & Baca Label Makanan",
      category: "pemakanan",
      categoryLabel: "Kelas Pemakanan",
      pillar: "Teras Pemakanan Klinikal",
      format: "Online",
      modes: ["Online (Zoom Live)"],
      duration: "2 Jam",
      price: 79,
      totalSeats: 25,
      bookedSeats: 17,
      image: "assets/pillar-hydration.jpg",
      badge: "100% Online",
      shortDesc:
        "Jangan tertipu dengan label 'rendah lemak' atau 'tanpa gula tambahan'. Kuasai teknik membaca label nutrisi & menjejak makro dengan santai.",
      highlights: [
        "Cara kira BMR, TDEE & keperluan protein peribadi",
        "Audit 10 produk pasar raya popular di Malaysia",
        "Panduan pilih minuman & snek mesra defisit kalori"
      ],
      syllabus: [
        "Memahami perbezaan saiz hidangan vs jumlah keseluruhan pek makanan.",
        "Mengesan gula tersembunyi, lemak trans & kandungan natrium.",
        "Simulasi menjejak makanan Malaysia dalam aplikasi penjejak harian."
      ],
      prep: [
        "Bawa 2–3 pek makanan/minuman dari dapur anda untuk sesi audit label!",
        "Sambungan internet & peranti Zoom (telefon/komputer riba)."
      ],
      slots: [
        "Rabu, 23 Dis 2026 · 8:30 Malam – 10:30 Malam",
        "Rabu, 30 Dis 2026 · 8:30 Malam – 10:30 Malam"
      ]
    },
    {
      id: "vip-1on1",
      title: "Konsultasi Dietitian 1-on-1 & Pelan Senaman Peribadi",
      category: "personal",
      categoryLabel: "1-on-1 Eksklusif",
      pillar: "Pelan Klinikal Tersuai",
      format: "Hybrid",
      modes: ["Online (Zoom Live)", "Fizikal (Studio Jill, KL)"],
      duration: "75 Minit",
      price: 180,
      totalSeats: 5,
      bookedSeats: 3,
      image: "assets/pillar-recovery.jpg",
      badge: "Slot Terhad",
      shortDesc:
        "Sesi peribadi sepenuhnya bersama Dietitian Jill untuk pelan pemakanan, pengurusan berat, PCOS/gastrik, dan jadual senaman khas gaya hidup anda.",
      highlights: [
        "Penilaian komposisi badan & rekod kesihatan terperinci",
        "Pelan makan & jadual rutin senaman PDF khas milik anda",
        "Susulan terus bersama Jill selama 14 hari melalui WhatsApp"
      ],
      syllabus: [
        "Audit lengkap corak makan, kualiti tidur, tahap stres & aktiviti 7 hari.",
        "Penyusunan pelan kalori, protein & hidrasi mengikut jadual kerja (termasuk kerja syif).",
        "Demo teknik senaman sasaran & susulan 14 hari selepas sesi."
      ],
      prep: [
        "Rekod bacaan darah/kesihatan terkini (jika ada).",
        "Gambar atau catatan makanan 3 hari sebelum sesi konsultasi."
      ],
      slots: [
        "Khamis, 24 Dis 2026 · 5:00 Petang – 6:15 Petang",
        "Sabtu, 26 Dis 2026 · 2:30 Petang – 3:45 Petang",
        "Isnin, 28 Dis 2026 · 11:00 Pagi – 12:15 Tengah Hari"
      ]
    }
  ];

  const SCHEDULE_ITEMS = [
    {
      day: "Isnin",
      time: "8:00 MLM – 9:00 MLM",
      dateLabel: "Setiap Isnin · Seterusnya 21 Dis",
      classId: "strength-toning",
      slotText: "Isnin, 21 Dis 2026 · 8:00 Malam – 9:00 Malam",
      mode: "Online (Zoom Live) & Studio",
      defaultMode: "Online (Zoom Live)"
    },
    {
      day: "Rabu",
      time: "8:30 MLM – 10:30 MLM",
      dateLabel: "Setiap Rabu · Seterusnya 23 Dis",
      classId: "macro-label",
      slotText: "Rabu, 23 Dis 2026 · 8:30 Malam – 10:30 Malam",
      mode: "Online (Zoom Live)",
      defaultMode: "Online (Zoom Live)"
    },
    {
      day: "Khamis",
      time: "5:00 PTG – 6:15 PTG",
      dateLabel: "Slot VIP · 24 Dis",
      classId: "vip-1on1",
      slotText: "Khamis, 24 Dis 2026 · 5:00 Petang – 6:15 Petang",
      mode: "Studio / Online 1-on-1",
      defaultMode: "Online (Zoom Live)"
    },
    {
      day: "Khamis",
      time: "8:00 MLM – 9:00 MLM",
      dateLabel: "Setiap Khamis · Seterusnya 24 Dis",
      classId: "strength-toning",
      slotText: "Khamis, 24 Dis 2026 · 8:00 Malam – 9:00 Malam",
      mode: "Online (Zoom Live) & Studio",
      defaultMode: "Fizikal (Studio Jill, KL)"
    },
    {
      day: "Sabtu",
      time: "10:00 PG – 11:30 PG",
      dateLabel: "Bengkel Hujung Minggu · 19 Dis",
      classId: "meal-prep",
      slotText: "Sabtu, 19 Dis 2026 · 10:00 Pagi – 11:30 Pagi",
      mode: "Studio KL & Zoom Live",
      defaultMode: "Fizikal (Studio Jill, KL)"
    },
    {
      day: "Ahad",
      time: "7:15 PG – 8:15 PG",
      dateLabel: "Sesi Pagi Outdoor · 20 Dis",
      classId: "cardio-sunrise",
      slotText: "Ahad, 20 Dis 2026 · 7:15 Pagi – 8:15 Pagi",
      mode: "Outdoor (Taman Tasik)",
      defaultMode: "Outdoor (Taman Tasik)"
    }
  ];

  // State
  let activeCategory = "all";
  let activeFormat = "all";
  let activeDay = "all";
  let activePillarId = "nutrition";
  let appliedPromo = null;
  let lastCalcSummaryText = "";

  // DOM References
  const pillarTabsEl = document.getElementById("pillarTabs");
  const pillarDetailCardEl = document.getElementById("pillarDetailCard");
  const collageTiles = document.querySelectorAll(".collage-tile");
  const heroPillarChips = document.querySelectorAll("[data-pillar-target]");
  const spotlightKickerEl = document.getElementById("spotlightKicker");
  const spotlightTextEl = document.getElementById("spotlightText");
  const spotlightLinkEl = document.getElementById("spotlightLink");

  const classesGridEl = document.getElementById("classesGrid");
  const categoryBtns = document.querySelectorAll("#categoryFilters .filter-btn");
  const formatFilterEl = document.getElementById("formatFilter");

  const scheduleListEl = document.getElementById("scheduleList");
  const dayBtns = document.querySelectorAll("#scheduleDayTabs .day-btn");

  const macroCalcForm = document.getElementById("macroCalcForm");
  const calcResultCard = document.getElementById("calcResultCard");

  const bookingForm = document.getElementById("bookingForm");
  const bookingClassEl = document.getElementById("bookingClass");
  const bookingSlotEl = document.getElementById("bookingSlot");
  const bookingModeEl = document.getElementById("bookingMode");
  const bookingPaxEl = document.getElementById("bookingPax");
  const promoCodeEl = document.getElementById("promoCode");
  const applyPromoBtn = document.getElementById("applyPromoBtn");
  const promoMessageEl = document.getElementById("promoMessage");
  const bookingErrorBanner = document.getElementById("bookingErrorBanner");

  const summaryClassTitleEl = document.getElementById("summaryClassTitle");
  const summaryClassMetaEl = document.getElementById("summaryClassMeta");
  const summarySlotEl = document.getElementById("summarySlot");
  const summaryModeEl = document.getElementById("summaryMode");
  const summaryPaxEl = document.getElementById("summaryPax");
  const summarySubtotalEl = document.getElementById("summarySubtotal");
  const summaryDiscountRowEl = document.getElementById("summaryDiscountRow");
  const summaryDiscountEl = document.getElementById("summaryDiscount");
  const summaryTotalEl = document.getElementById("summaryTotal");
  const summaryPrepListEl = document.getElementById("summaryPrepList");

  const classModal = document.getElementById("classModal");
  const classModalBody = document.getElementById("classModalBody");
  const closeClassModalBtn = document.getElementById("closeClassModal");

  const confirmModal = document.getElementById("confirmModal");
  const confirmModalBody = document.getElementById("confirmModalBody");
  const closeConfirmModalBtn = document.getElementById("closeConfirmModal");

  const bookingsDrawer = document.getElementById("bookingsDrawer");
  const drawerBookingsList = document.getElementById("drawerBookingsList");
  const openMyBookingsBtn = document.getElementById("openMyBookingsBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const bookingCountBadge = document.getElementById("bookingCountBadge");

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  /* -------------------- Storage Helpers -------------------- */
  function getSavedBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function getAdjustedBookedSeats(cls) {
    const saved = getSavedBookings();
    const userBooked = saved
      .filter((b) => b.classId === cls.id)
      .reduce((acc, b) => acc + Number(b.pax || 1), 0);
    return Math.min(cls.totalSeats, cls.bookedSeats + userBooked);
  }

  /* -------------------- 5 Pillars & Collage Sync -------------------- */
  function setActivePillar(pillarId, scrollIntoSection = false) {
    const pillar = PILLARS.find((p) => p.id === pillarId) || PILLARS[2];
    activePillarId = pillar.id;

    // Update collage active states
    collageTiles.forEach((tile) => {
      tile.classList.toggle("is-active", tile.dataset.pillarSelect === pillar.id);
    });
    heroPillarChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.pillarTarget === pillar.id);
    });

    // Update hero spotlight
    spotlightKickerEl.textContent = pillar.kicker;
    spotlightTextEl.textContent = pillar.spotlight;
    spotlightLinkEl.dataset.jumpCategory = pillar.recommendedCategory;

    // Render pillar tabs & detail card
    pillarTabsEl.innerHTML = PILLARS.map(
      (p) => `
      <button
        type="button"
        class="pillar-tab-btn ${p.id === pillar.id ? "active" : ""}"
        data-tab-pillar="${p.id}"
        role="tab"
        aria-selected="${p.id === pillar.id}"
      >
        <span class="pillar-tab-num">${p.num}</span>
        <span>
          <strong>${p.title}</strong>
          <small>${p.short}</small>
        </span>
      </button>
    `
    ).join("");

    pillarDetailCardEl.innerHTML = `
      <div class="pillar-detail-card__media">
        <img src="${pillar.image}" alt="${pillar.alt}" />
      </div>
      <div class="pillar-detail-card__body">
        <span class="section-tag">${pillar.kicker}</span>
        <h3>${pillar.title}</h3>
        <p>${pillar.summary}</p>
        <ul class="pillar-outcomes">
          ${pillar.outcomes.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div>
          <button type="button" class="btn btn-primary" data-filter-jump="${pillar.recommendedCategory}">
            Lihat Kelas Terkait →
          </button>
        </div>
      </div>
    `;

    pillarTabsEl.querySelectorAll("[data-tab-pillar]").forEach((btn) => {
      btn.addEventListener("click", () => setActivePillar(btn.dataset.tabPillar));
    });

    const jumpBtn = pillarDetailCardEl.querySelector("[data-filter-jump]");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => jumpToCategory(jumpBtn.dataset.filterJump));
    }

    if (scrollIntoSection) {
      document.getElementById("teras")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function jumpToCategory(category) {
    activeCategory = category;
    categoryBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === category);
    });
    renderClasses();
    document.getElementById("kelas")?.scrollIntoView({ behavior: "smooth" });
  }

  /* -------------------- Class Catalog -------------------- */
  function renderClasses() {
    const filtered = CLASSES.filter((cls) => {
      const catMatch = activeCategory === "all" || cls.category === activeCategory;
      const fmtMatch =
        activeFormat === "all" ||
        cls.format === activeFormat ||
        (activeFormat === "Online" && cls.modes.some((m) => m.includes("Online"))) ||
        (activeFormat === "Fizikal" &&
          cls.modes.some((m) => m.includes("Fizikal") || m.includes("Outdoor")));
      return catMatch && fmtMatch;
    });

    if (filtered.length === 0) {
      classesGridEl.innerHTML = `
        <div class="class-card" style="grid-column: 1 / -1; padding: 2rem; text-align: center;">
          <h3>Tiada kelas sepadan dengan penapis ini.</h3>
          <p class="class-card__desc">Cuba tukar mod kehadiran kepada "Semua Mod" atau pilih kategori lain.</p>
          <div>
            <button type="button" class="btn btn-outline" id="resetClassFiltersBtn">Tunjuk Semua Kelas</button>
          </div>
        </div>
      `;
      document.getElementById("resetClassFiltersBtn")?.addEventListener("click", () => {
        activeCategory = "all";
        activeFormat = "all";
        formatFilterEl.value = "all";
        categoryBtns.forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
        renderClasses();
      });
      return;
    }

    classesGridEl.innerHTML = filtered
      .map((cls) => {
        const booked = getAdjustedBookedSeats(cls);
        const remaining = Math.max(0, cls.totalSeats - booked);
        const fillPct = Math.round((booked / cls.totalSeats) * 100);
        return `
        <article class="class-card">
          <div class="class-card__img">
            <img src="${cls.image}" alt="${cls.title}" />
            <div class="class-badges">
              <span class="pill-badge">${cls.categoryLabel}</span>
              <span class="pill-badge pill-badge--accent">${cls.badge}</span>
            </div>
          </div>
          <div class="class-card__body">
            <div class="class-meta">${cls.format} · ${cls.duration} · ${cls.pillar}</div>
            <h3>${cls.title}</h3>
            <p class="class-card__desc">${cls.shortDesc}</p>
            <ul class="class-highlights">
              ${cls.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>

            <div class="seat-meter">
              <div class="seat-meter__top">
                <span>Baki Slot: <strong>${remaining}/${cls.totalSeats}</strong></span>
                <span>${remaining <= 3 ? "Hampir Penuh!" : "Dibuka"}</span>
              </div>
              <div class="seat-meter__bar">
                <div class="seat-meter__fill" style="width: ${fillPct}%"></div>
              </div>
            </div>

            <div class="class-card__footer">
              <div class="class-price">
                <strong>RM ${cls.price}</strong>
                <span>${cls.id === "recomp-8weeks" ? "pakej 8 minggu" : "per peserta"}</span>
              </div>
              <div class="class-card__actions">
                <button type="button" class="btn btn-outline btn-sm" data-view-class="${cls.id}">
                  Silibus
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-book-class="${cls.id}">
                  Tempah
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    classesGridEl.querySelectorAll("[data-view-class]").forEach((btn) => {
      btn.addEventListener("click", () => openClassModal(btn.dataset.viewClass));
    });

    classesGridEl.querySelectorAll("[data-book-class]").forEach((btn) => {
      btn.addEventListener("click", () => prefillBooking(btn.dataset.bookClass));
    });
  }

  /* -------------------- Weekly Schedule -------------------- */
  function renderSchedule() {
    const items = SCHEDULE_ITEMS.filter((item) => activeDay === "all" || item.day === activeDay);

    scheduleListEl.innerHTML = items
      .map((item) => {
        const cls = CLASSES.find((c) => c.id === item.classId);
        if (!cls) return "";
        const booked = getAdjustedBookedSeats(cls);
        const remaining = Math.max(0, cls.totalSeats - booked);
        return `
        <div class="schedule-row">
          <div class="schedule-time">
            <strong>${item.day}</strong>
            <span>${item.time}</span>
          </div>
          <div class="schedule-title">
            <strong>${cls.title}</strong>
            <small>${item.dateLabel} · ${cls.duration}</small>
          </div>
          <div class="schedule-mode">${item.mode}</div>
          <div class="schedule-spots">${remaining > 0 ? `Baki ${remaining} slot` : "Penuh"}</div>
          <div>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-schedule-book="${cls.id}"
              data-schedule-slot="${item.slotText}"
              data-schedule-mode="${item.defaultMode}"
            >
              Pilih Slot Ini
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    scheduleListEl.querySelectorAll("[data-schedule-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefillBooking(
          btn.dataset.scheduleBook,
          btn.dataset.scheduleSlot,
          btn.dataset.scheduleMode
        );
      });
    });
  }

  /* -------------------- Macro & Hydration Calculator -------------------- */
  function calculateMacrosAndRender() {
    const gender = document.getElementById("calcGender").value;
    const age = Number(document.getElementById("calcAge").value) || 28;
    const weight = Number(document.getElementById("calcWeight").value) || 60;
    const height = Number(document.getElementById("calcHeight").value) || 160;
    const activity = Number(document.getElementById("calcActivity").value) || 1.375;
    const goal = document.getElementById("calcGoal").value;

    // Mifflin-St Jeor Equation
    const bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    const tdee = Math.round(bmr * activity);

    let targetCalories = tdee;
    let goalLabel = "Kekalkan Berat & Tenaga";
    let recClassId = "meal-prep";
    let recReason =
      "Bengkel Pemakanan Seimbang & Meal Prep membantu anda menyusun menu harian yang stabil dan bertenaga.";

    if (goal === "loss") {
      targetCalories = Math.max(1200, tdee - 400);
      goalLabel = "Defisit Lemak Sihat";
      recClassId = "recomp-8weeks";
      recReason =
        "Program 8-Week Body Recomposition menggabungkan defisit kalori selamat dengan latihan kekuatan supaya lemak turun tanpa hilang otot.";
    } else if (goal === "gain") {
      targetCalories = tdee + 250;
      goalLabel = "Pembinaan Otot & Ton";
      recClassId = "strength-toning";
      recReason =
        "Full-Body Strength & Toning Coaching memfokuskan rangsangan otot progresif seiring pengambilan protein yang mencukupi.";
    }

    const proteinGrams = Math.round(weight * (goal === "gain" ? 1.8 : 1.6));
    const fatGrams = Math.round((targetCalories * 0.27) / 9);
    const carbCalories = Math.max(200, targetCalories - proteinGrams * 4 - fatGrams * 9);
    const carbGrams = Math.round(carbCalories / 4);
    const waterLiters = (weight * 0.035).toFixed(1);

    const recClass = CLASSES.find((c) => c.id === recClassId) || CLASSES[0];
    lastCalcSummaryText = `Profil Kalkulator: Sasaran ${targetCalories} kcal/hari (Protein ${proteinGrams}g, Karbo ${carbGrams}g, Lemak ${fatGrams}g, Air ${waterLiters}L). Matlamat: ${goalLabel}.`;

    calcResultCard.innerHTML = `
      <div class="calc-result-head">
        <small>${goalLabel}</small>
        <h3>${targetCalories} kcal / hari</h3>
        <p style="margin:0; font-size:0.86rem; color:var(--ink-muted);">
          Anggaran pembakaran harian (TDEE): <strong>${tdee} kcal</strong>
        </p>
      </div>

      <div class="macro-grid">
        <div class="macro-box">
          <span>Protein Harian</span>
          <strong>${proteinGrams}g</strong>
        </div>
        <div class="macro-box">
          <span>Karbohidrat</span>
          <strong>${carbGrams}g</strong>
        </div>
        <div class="macro-box">
          <span>Lemak Sihat</span>
          <strong>${fatGrams}g</strong>
        </div>
        <div class="macro-box">
          <span>Sasaran Air Harian</span>
          <strong>${waterLiters} Liter</strong>
        </div>
      </div>

      <div class="calc-recommendation">
        <h4>Cadangan Kelas Terbaik: ${recClass.title}</h4>
        <p>${recReason}</p>
        <div style="display:flex; flex-wrap:wrap; gap:0.55rem;">
          <button type="button" class="btn btn-primary btn-sm" id="calcBookRecBtn">
            Tempah Kelas Ini
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="calcAttachNoteBtn">
            Sertakan Profil ke Borang
          </button>
        </div>
      </div>
    `;

    document.getElementById("calcBookRecBtn")?.addEventListener("click", () => {
      attachCalcNotes();
      prefillBooking(recClass.id);
    });

    document.getElementById("calcAttachNoteBtn")?.addEventListener("click", () => {
      attachCalcNotes();
      document.getElementById("tempahan")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  function attachCalcNotes() {
    const goalField = document.getElementById("participantGoal");
    if (!goalField || !lastCalcSummaryText) return;
    if (!goalField.value.includes("Profil Kalkulator:")) {
      goalField.value = goalField.value
        ? `${goalField.value.trim()}\n${lastCalcSummaryText}`
        : lastCalcSummaryText;
    }
  }

  /* -------------------- Class Detail Modal -------------------- */
  function openClassModal(classId) {
    const cls = CLASSES.find((c) => c.id === classId);
    if (!cls) return;
    const booked = getAdjustedBookedSeats(cls);
    const remaining = Math.max(0, cls.totalSeats - booked);

    classModalBody.innerHTML = `
      <span class="section-tag">${cls.categoryLabel} · ${cls.pillar}</span>
      <h2 id="modalClassTitle" style="font-family:var(--font-display); margin:0.25rem 0 0.6rem;">
        ${cls.title}
      </h2>
      <p style="color:var(--ink-muted); margin-top:0;">${cls.shortDesc}</p>

      <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-bottom:1rem;">
        <span class="pill-badge">${cls.format}</span>
        <span class="pill-badge">Tempoh: ${cls.duration}</span>
        <span class="pill-badge pill-badge--accent">RM ${cls.price}</span>
        <span class="pill-badge">Baki ${remaining}/${cls.totalSeats} slot</span>
      </div>

      <h4 style="margin:1rem 0 0.4rem;">Apa Yang Anda Akan Pelajari:</h4>
      <ul class="modal-syllabus">
        ${cls.syllabus.map((s) => `<li>${s}</li>`).join("")}
      </ul>

      <h4 style="margin:1rem 0 0.4rem;">Persediaan Peserta:</h4>
      <ul class="modal-syllabus">
        ${cls.prep.map((p) => `<li>${p}</li>`).join("")}
      </ul>

      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1.25rem;">
        <button type="button" class="btn btn-primary" id="modalBookNowBtn">
          Tempah Kelas Ini Sekarang →
        </button>
        <button type="button" class="btn btn-outline" id="modalCloseOnlyBtn">Tutup</button>
      </div>
    `;

    classModal.hidden = false;
    document.getElementById("modalBookNowBtn")?.addEventListener("click", () => {
      classModal.hidden = true;
      prefillBooking(cls.id);
    });
    document.getElementById("modalCloseOnlyBtn")?.addEventListener("click", () => {
      classModal.hidden = true;
    });
  }

  /* -------------------- Booking Studio & Summary -------------------- */
  function populateBookingClasses() {
    bookingClassEl.innerHTML = CLASSES.map(
      (c) => `<option value="${c.id}">${c.title} (RM ${c.price})</option>`
    ).join("");
  }

  function syncClassSlotsAndModes(preferredSlot = null, preferredMode = null) {
    const cls = CLASSES.find((c) => c.id === bookingClassEl.value) || CLASSES[0];

    bookingSlotEl.innerHTML = cls.slots
      .map((slot) => `<option value="${slot}">${slot}</option>`)
      .join("");
    if (preferredSlot && cls.slots.includes(preferredSlot)) {
      bookingSlotEl.value = preferredSlot;
    }

    bookingModeEl.innerHTML = cls.modes
      .map((mode) => `<option value="${mode}">${mode}</option>`)
      .join("");
    if (preferredMode && cls.modes.includes(preferredMode)) {
      bookingModeEl.value = preferredMode;
    }

    updateBookingSummary();
  }

  function computePricing(cls, pax) {
    const subtotal = cls.price * pax;
    let groupDiscountRate = 0;
    if (pax === 2) groupDiscountRate = 0.05;
    if (pax >= 3) groupDiscountRate = 0.1;

    const promoRate = appliedPromo === "JILLFIT10" ? 0.1 : 0;
    const totalDiscount = Math.round(subtotal * (groupDiscountRate + promoRate));
    const total = Math.max(0, subtotal - totalDiscount);

    return { subtotal, totalDiscount, total, groupDiscountRate, promoRate };
  }

  function updateBookingSummary() {
    const cls = CLASSES.find((c) => c.id === bookingClassEl.value) || CLASSES[0];
    const pax = Number(bookingPaxEl.value) || 1;
    const { subtotal, totalDiscount, total } = computePricing(cls, pax);

    summaryClassTitleEl.textContent = cls.title;
    summaryClassMetaEl.textContent = `${cls.categoryLabel} · ${cls.duration} · RM ${cls.price}/peserta`;
    summarySlotEl.textContent = bookingSlotEl.value || "-";
    summaryModeEl.textContent = bookingModeEl.value || "-";
    summaryPaxEl.textContent = `${pax} Peserta`;
    summarySubtotalEl.textContent = `RM ${subtotal}`;

    if (totalDiscount > 0) {
      summaryDiscountRowEl.hidden = false;
      summaryDiscountEl.textContent = `- RM ${totalDiscount}`;
    } else {
      summaryDiscountRowEl.hidden = true;
    }

    summaryTotalEl.textContent = `RM ${total}`;
    summaryPrepListEl.innerHTML = cls.prep.map((p) => `<li>${p}</li>`).join("");
  }

  function prefillBooking(classId, slotText = null, modeText = null) {
    if (CLASSES.some((c) => c.id === classId)) {
      bookingClassEl.value = classId;
      syncClassSlotsAndModes(slotText, modeText);
    }
    document.getElementById("tempahan")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleApplyPromo() {
    const code = promoCodeEl.value.trim().toUpperCase();
    if (!code) {
      appliedPromo = null;
      promoMessageEl.className = "field-hint";
      promoMessageEl.innerHTML = "Cuba kod <code>JILLFIT10</code> untuk diskaun 10%.";
      updateBookingSummary();
      return;
    }

    if (code === "JILLFIT10") {
      appliedPromo = "JILLFIT10";
      promoMessageEl.className = "field-hint is-success";
      promoMessageEl.textContent = "Kod JILLFIT10 sah! Diskaun 10% telah digunakan.";
    } else {
      appliedPromo = null;
      promoMessageEl.className = "field-hint is-error";
      promoMessageEl.textContent = "Kod promo tidak sah. Cuba kod JILLFIT10.";
    }
    updateBookingSummary();
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    bookingErrorBanner.hidden = true;

    const name = document.getElementById("participantName").value.trim();
    const phone = document.getElementById("participantPhone").value.trim();
    const email = document.getElementById("participantEmail").value.trim();
    const fitnessLevel = document.getElementById("fitnessLevel").value;
    const goalNotes = document.getElementById("participantGoal").value.trim();

    if (name.length < 2) {
      showBookingError("Sila masukkan nama penuh anda.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      showBookingError("Sila masukkan nombor WhatsApp yang sah (minimum 9 digit).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showBookingError("Sila masukkan alamat emel yang sah.");
      return;
    }

    const cls = CLASSES.find((c) => c.id === bookingClassEl.value) || CLASSES[0];
    const pax = Number(bookingPaxEl.value) || 1;
    const { total, totalDiscount } = computePricing(cls, pax);
    const bookingId = `DJF-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking = {
      bookingId,
      classId: cls.id,
      classTitle: cls.title,
      slot: bookingSlotEl.value,
      mode: bookingModeEl.value,
      pax,
      total,
      discount: totalDiscount,
      promo: appliedPromo,
      name,
      phone,
      email,
      fitnessLevel,
      goalNotes,
      createdAt: new Date().toLocaleString("ms-MY")
    };

    const existing = getSavedBookings();
    existing.unshift(newBooking);
    saveBookings(existing);

    renderClasses();
    renderSchedule();
    renderMyBookingsBadgeAndDrawer();
    openConfirmationModal(newBooking);
  }

  function showBookingError(msg) {
    bookingErrorBanner.textContent = msg;
    bookingErrorBanner.hidden = false;
    bookingErrorBanner.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function openConfirmationModal(booking) {
    const waText = encodeURIComponent(
      `Hai Dietitian Jill! Saya telah membuat tempahan kelas:\n` +
        `ID Pas: ${booking.bookingId}\n` +
        `Kelas: ${booking.classTitle}\n` +
        `Slot: ${booking.slot}\n` +
        `Mod: ${booking.mode}\n` +
        `Peserta: ${booking.pax} orang\n` +
        `Jumlah: RM ${booking.total}\n` +
        `Nama: ${booking.name} (${booking.phone})\n` +
        (booking.goalNotes ? `Nota: ${booking.goalNotes}` : "")
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    confirmModalBody.innerHTML = `
      <span class="section-tag">Tempahan Berjaya Direkodkan</span>
      <h2 id="confirmModalTitle" style="font-family:var(--font-display); margin:0.2rem 0 0.5rem;">
        Slot Anda Telah Dikunci!
      </h2>
      <p style="color:var(--ink-muted); margin-top:0;">
        Berikut ialah Pas Tempahan Digital anda. Simpan ID pas atau hantar terus ke WhatsApp untuk pengesahan bayaran &amp; pautan Zoom/lokasi.
      </p>

      <div class="confirm-pass">
        <span class="confirm-pass__id">${booking.bookingId}</span>
        <h3 style="margin:0 0 0.5rem;">${booking.classTitle}</h3>
        <p style="margin:0.25rem 0; font-size:0.9rem;"><strong>Tarikh &amp; Masa:</strong> ${booking.slot}</p>
        <p style="margin:0.25rem 0; font-size:0.9rem;"><strong>Mod Kehadiran:</strong> ${booking.mode}</p>
        <p style="margin:0.25rem 0; font-size:0.9rem;"><strong>Peserta:</strong> ${booking.name} (${booking.pax} orang)</p>
        <p style="margin:0.25rem 0; font-size:0.9rem;"><strong>Jumlah Yuran:</strong> RM ${booking.total}${booking.discount ? ` (Jimat RM ${booking.discount})` : ""}</p>
      </div>

      <div class="confirm-actions">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Hantar ke WhatsApp Jill →
        </a>
        <button type="button" class="btn btn-outline" id="viewSavedFromConfirmBtn">
          Lihat Tempahan Saya
        </button>
      </div>
    `;

    confirmModal.hidden = false;
    document.getElementById("viewSavedFromConfirmBtn")?.addEventListener("click", () => {
      confirmModal.hidden = true;
      bookingsDrawer.hidden = false;
    });
  }

  /* -------------------- My Bookings Drawer -------------------- */
  function renderMyBookingsBadgeAndDrawer() {
    const bookings = getSavedBookings();
    bookingCountBadge.textContent = String(bookings.length);

    if (bookings.length === 0) {
      drawerBookingsList.innerHTML = `
        <div style="text-align:center; padding:2rem 1rem; color:var(--ink-muted);">
          <p style="margin-top:0;">Anda belum mempunyai sebarang tempahan kelas lagi.</p>
          <a href="#tempahan" class="btn btn-primary btn-sm" id="drawerGoBookBtn">Tempah Kelas Pertama</a>
        </div>
      `;
      document.getElementById("drawerGoBookBtn")?.addEventListener("click", () => {
        bookingsDrawer.hidden = true;
      });
      return;
    }

    drawerBookingsList.innerHTML = bookings
      .map(
        (b) => `
      <div class="saved-booking-item">
        <div class="saved-booking-item__top">
          <span class="confirm-pass__id" style="margin:0;">${b.bookingId}</span>
          <strong>RM ${b.total}</strong>
        </div>
        <strong>${b.classTitle}</strong>
        <small>${b.slot}</small>
        <small>${b.mode} · ${b.pax} peserta · ${b.name}</small>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.35rem;">
          <small>Direkod: ${b.createdAt}</small>
          <button type="button" class="btn btn-ghost btn-sm" data-cancel-booking="${b.bookingId}">
            Batal
          </button>
        </div>
      </div>
    `
      )
      .join("");

    drawerBookingsList.querySelectorAll("[data-cancel-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = getSavedBookings().filter((b) => b.bookingId !== btn.dataset.cancelBooking);
        saveBookings(updated);
        renderClasses();
        renderSchedule();
        renderMyBookingsBadgeAndDrawer();
      });
    });
  }

  /* -------------------- Event Listeners & Init -------------------- */
  function initEvents() {
    collageTiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        setActivePillar(tile.dataset.pillarSelect, false);
      });
    });

    heroPillarChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        setActivePillar(chip.dataset.pillarTarget, false);
      });
    });

    spotlightLinkEl.addEventListener("click", (e) => {
      e.preventDefault();
      jumpToCategory(spotlightLinkEl.dataset.jumpCategory || "all");
    });

    categoryBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        categoryBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderClasses();
      });
    });

    formatFilterEl.addEventListener("change", () => {
      activeFormat = formatFilterEl.value;
      renderClasses();
    });

    dayBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDay = btn.dataset.day;
        dayBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderSchedule();
      });
    });

    document.querySelectorAll(".package-select-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        prefillBooking(btn.dataset.packageClass);
      });
    });

    macroCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      calculateMacrosAndRender();
    });

    bookingClassEl.addEventListener("change", () => syncClassSlotsAndModes());
    bookingSlotEl.addEventListener("change", updateBookingSummary);
    bookingModeEl.addEventListener("change", updateBookingSummary);
    bookingPaxEl.addEventListener("change", updateBookingSummary);
    applyPromoBtn.addEventListener("click", handleApplyPromo);
    bookingForm.addEventListener("submit", handleBookingSubmit);

    closeClassModalBtn.addEventListener("click", () => (classModal.hidden = true));
    closeConfirmModalBtn.addEventListener("click", () => (confirmModal.hidden = true));
    classModal.addEventListener("click", (e) => {
      if (e.target === classModal) classModal.hidden = true;
    });
    confirmModal.addEventListener("click", (e) => {
      if (e.target === confirmModal) confirmModal.hidden = true;
    });

    openMyBookingsBtn.addEventListener("click", () => (bookingsDrawer.hidden = false));
    closeDrawerBtn.addEventListener("click", () => (bookingsDrawer.hidden = true));
    bookingsDrawer.addEventListener("click", (e) => {
      if (e.target === bookingsDrawer) bookingsDrawer.hidden = true;
    });

    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        classModal.hidden = true;
        confirmModal.hidden = true;
        bookingsDrawer.hidden = true;
      }
    });
  }

  function init() {
    populateBookingClasses();
    syncClassSlotsAndModes();
    setActivePillar("nutrition");
    renderClasses();
    renderSchedule();
    calculateMacrosAndRender();
    renderMyBookingsBadgeAndDrawer();
    initEvents();
  }

  init();
})();
