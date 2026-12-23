(() => {
  /* =====================================================================
     WEDDING CONFIGURATION (Ready to bind to your Excel sheet & Google Photos)
     ===================================================================== */
  const WEDDING_CONFIG = {
    // Primary Wedding Ceremony: Friday, 29th January 2027 · 06:00 PM IST (UTC+05:30)
    targetDateISO: "2027-01-29T18:00:00+05:30",
    targetDateLabel: "Friday, 29th January 2027 · 06:00 PM IST",
    // Optional MP4 video URL for the scroll-zoom stage
    coupleVideoUrl: "",

    // Groom & Bride Family Details
    coupleDetails: [
      {
        roleBn: "বর · The Groom",
        name: "Sumangal Sil",
        members: [
          { label: "Father", value: "Tushar Kanti Sil" },
          { label: "Mother", value: "Molly Sil" },
          { label: "Grandmother", value: "Debi Das" },
          { label: "Elder Sister", value: "Dr. Samriddha Sil" },
          { label: "Younger Sister", value: "Ashti 🐾" }
        ]
      },
      {
        roleBn: "কনে · The Bride",
        name: "Taniya Majhi",
        members: [
          { label: "Father", value: "Tapan Majhi" },
          { label: "Mother", value: "Banasree Majhi" }
        ]
      }
    ],

    // Chronological schedule from your wedding sheet
    events: [
      {
        bengali: "মেহেন্দি",
        title: "Mehendi",
        date: "26 Jan 2027 · Tuesday",
        time: "Night (Time TBD)",
        venue: "Tapaboner Tin Konna",
        address: "30/4 Kali Charan Ghosh Road",
        mapUrl: "https://maps.app.goo.gl/AadgwTQzpgdu8DvJ6?g_st=ic",
        desc: "",
        attire: "Festive Pastels",
        swatch: "#e7b2c4"
      },
      {
        bengali: "আংটি বদল",
        title: "Engagement",
        date: "27 Jan 2027 · Wednesday",
        time: "06:00 PM Onwards",
        venue: "Yoga Swasthya Mandir",
        address: "38B/1A, Raja Manindra Rd, behind IIFL Finance, Tala, Kolkata 700037",
        mapUrl: "https://maps.app.goo.gl/Q6KTv3gk3Logo57x5",
        desc: "",
        attire: "Indo-Western",
        swatch: "#d6a33e"
      },
      {
        bengali: "সঙ্গীত",
        title: "Sangeet",
        date: "27 Jan 2027 · Wednesday",
        time: "07:00 PM Onwards",
        venue: "Yoga Swasthya Mandir",
        address: "38B/1A, Raja Manindra Rd, behind IIFL Finance, Tala, Kolkata 700037",
        mapUrl: "https://maps.app.goo.gl/Q6KTv3gk3Logo57x5",
        desc: "",
        attire: "Festive Wear",
        swatch: "#9e4f68"
      },
      {
        bengali: "গায়ে হলুদ (বর)",
        title: "Haldi (Groom)",
        date: "29 Jan 2027 · Friday",
        time: "09:00 AM Onwards",
        venue: "Yoga Swasthya Mandir",
        address: "38B/1A, Raja Manindra Rd, behind IIFL Finance, Tala, Kolkata 700037",
        mapUrl: "https://maps.app.goo.gl/Q6KTv3gk3Logo57x5",
        desc: "",
        attire: "Yellow & White",
        swatch: "#f2c641"
      },
      {
        bengali: "গায়ে হলুদ (কনে)",
        title: "Haldi (Bride)",
        date: "29 Jan 2027 · Friday",
        time: "Morning (Time TBD)",
        venue: "AC Block Park (Newtown)",
        address: "AC-25, AC Block, Action Area 1A, New Town 700163",
        mapUrl: "https://maps.app.goo.gl/jHsY5fSVzxoSjUde9",
        desc: "",
        attire: "Yellow & White",
        swatch: "#f2c641"
      },
      {
        bengali: "শুভ বিবাহ",
        title: "Wedding",
        date: "29 Jan 2027 · Friday",
        time: "06:00 PM Onwards",
        venue: "AC Block Park (Newtown)",
        address: "AC-25, AC Block, Action Area 1A, New Town 700163",
        mapUrl: "https://maps.app.goo.gl/jHsY5fSVzxoSjUde9",
        desc: "",
        attire: "Eastern",
        swatch: "#c73e55"
      },
      {
        bengali: "বিদায়",
        title: "Vidaai",
        date: "30 Jan 2027 · Saturday",
        time: "11:00 PM Onwards",
        venue: "Tapaboner Tin Konna",
        address: "30/4 Kali Charan Ghosh Road",
        mapUrl: "https://maps.app.goo.gl/AadgwTQzpgdu8DvJ6?g_st=ic",
        desc: "",
        attire: "Traditional",
        swatch: "#d6879c"
      },
      {
        bengali: "বৌভাত",
        title: "Reception",
        date: "31 Jan 2027 · Sunday",
        time: "06:00 PM Onwards",
        venue: "Shubhokkhon",
        address: "22/2, Raja Manindra Rd, LIG Housing, Paikpara, Kolkata 700037",
        mapUrl: "https://maps.app.goo.gl/ZVnhM6MoX7hd83LVA",
        desc: "",
        attire: "Reception Formal",
        swatch: "#7b3950"
      }
    ],

    // Direct Gallery Photos (33 real photos from T&S EDITED V2; varied portrait & landscape ratios first)
    galleryPhotos: [
      { src: "./assets/gallery/DSC03389_1.jpg", label: "Sumangal & Taniya · Heritage Verandah" },
      { src: "./assets/gallery/DSC03418.jpg", label: "Sumangal & Taniya · Staircase Gaze" },
      { src: "./assets/gallery/DSC03404.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03594.jpg", label: "Sumangal & Taniya · Courtyard Arches" },
      { src: "./assets/gallery/DSC03447.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03424.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03525.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03508.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03560.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03596.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03656.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03612.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03415.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03423.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03429.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03432.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03517.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03545.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03548.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03554.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03556.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03563.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03569.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03570.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03591.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03610.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03648.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03655.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03672.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03675.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03677.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03678.jpg", label: "Sumangal & Taniya" },
      { src: "./assets/gallery/DSC03680.jpg", label: "Sumangal & Taniya" }
    ],

    // Approved Best Wishes displayed on the wall + Cloudflare Pages Function (/api/wishes)
    approvedWishesEndpoint: "/api/wishes",
    submitWishEndpoint: "/api/wishes",
    wishesRecipientEmail: "",   // Optional fallback mailto address when /api/wishes secrets are not configured yet
    // Official Google reCAPTCHA v2 test key (shows 'for testing purposes only' until replaced with your live Site Key)
    recaptchaSiteKey: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI",
    approvedWishes: [
      {
        author: "Chatterjee Family",
        relation: "Kolkata",
        message: "Wishing Sumangal and Taniya a lifetime of happiness and warmth."
      },
      {
        author: "Sen & Roy Families",
        relation: "Kolkata",
        message: "May your new home always be filled with laughter, music, and blessings."
      },
      {
        author: "College Friends",
        relation: "#SumokiTani",
        message: "So excited to celebrate with both of you this January! Cheers to forever."
      },
      {
        author: "Dey Family",
        relation: "New Town",
        message: "Heartiest congratulations to Sumangal and Taniya as you begin this wonderful chapter together."
      }
    ]
  };

  /* =====================================================================
     0. Click-to-Enter Preloader (Unlocks Site & Starts Music on Click)
     ===================================================================== */
  const preloader = document.getElementById("sitePreloader");
  const preloaderBar = document.getElementById("preloaderBar");
  const enterSiteBtn = document.getElementById("enterSiteBtn");
  const audio = document.getElementById("weddingAudio");

  function markBackgroundLoaded() {
    if (preloaderBar) preloaderBar.classList.add("is-loaded");
  }

  if (document.readyState === "complete") {
    markBackgroundLoaded();
  } else {
    window.addEventListener("load", markBackgroundLoaded, { once: true });
  }

  function enterWebsite() {
    document.body.classList.remove("is-locked");
    if (preloader) preloader.classList.add("is-done");
    if (audio) {
      audio.volume = 0.72;
      audio.play().catch(() => {});
    }
  }

  if (enterSiteBtn) {
    enterSiteBtn.addEventListener("click", enterWebsite);
  }

  /* =====================================================================
     1. Cursor-Reactive Golden Monogram, Custom Cursor & Card Sheen
     ===================================================================== */
  const heroSection = document.getElementById("hero");
  const siteHeader = document.getElementById("siteHeader");
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let targetX = 0.35;
  let targetY = 0.35;
  let currentX = 0.35;
  let currentY = 0.35;
  let lastPointerTime = 0;
  let heroVisible = true;

  let mousePxX = -100;
  let mousePxY = -100;
  let ringPxX = -100;
  let ringPxY = -100;
  let lastSparkTime = 0;
  const cursorSparks = [];

  if (finePointer && cursorDot && cursorRing) {
    document.body.classList.add("has-custom-cursor");
  }

  if (heroSection && "IntersectionObserver" in window) {
    const heroObs = new IntersectionObserver((entries) => {
      heroVisible = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.05 });
    heroObs.observe(heroSection);
  }

  function setTarget(clientX, clientY, isMouseMove) {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    targetX = Math.min(1, Math.max(0, clientX / w));
    targetY = Math.min(1, Math.max(0, clientY / h));
    lastPointerTime = performance.now();

    if (finePointer && isMouseMove) {
      mousePxX = clientX;
      mousePxY = clientY;
      if (ringPxX < 0) {
        ringPxX = clientX;
        ringPxY = clientY;
      }
      document.body.classList.add("is-cursor-visible");

      // Subtle gold dust trail on pointer movement
      if (lastPointerTime - lastSparkTime > 36 && cursorSparks.length < 28) {
        lastSparkTime = lastPointerTime;
        cursorSparks.push({
          x: clientX + (Math.random() - 0.5) * 8,
          y: clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.65,
          vy: 0.3 + Math.random() * 0.55,
          size: 1.4 + Math.random() * 1.8,
          life: 1
        });
      }
    }
  }

  window.addEventListener("pointermove", (e) => {
    setTarget(e.clientX, e.clientY, e.pointerType === "mouse");
    if (finePointer && e.pointerType === "mouse" && e.target && e.target.closest) {
      const interactive = e.target.closest("a, button, .direct-photo-tile");
      const textInput = e.target.closest("input, textarea, iframe");
      document.body.classList.toggle("is-cursor-hover", Boolean(interactive));
      document.body.classList.toggle("is-cursor-input", Boolean(textInput));

      const card = e.target.closest(".glass-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--card-mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--card-my", `${(e.clientY - rect.top).toFixed(1)}px`);
      }
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("is-cursor-visible", "is-cursor-hover", "is-cursor-down");
  });

  window.addEventListener("pointerdown", (e) => {
    if (finePointer && e.pointerType === "mouse") {
      document.body.classList.add("is-cursor-down");
    }
  }, { passive: true });

  window.addEventListener("pointerup", () => {
    document.body.classList.remove("is-cursor-down");
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length > 0) {
      setTarget(e.touches[0].clientX, e.touches[0].clientY, false);
    }
  }, { passive: true });

  function animateGold(now) {
    if (heroVisible && heroSection) {
      if (now - lastPointerTime > 2500) {
        targetX = 0.28 + (Math.sin(now * 0.0005) * 0.5 + 0.5) * 0.44;
        targetY = 0.28 + (Math.cos(now * 0.0004) * 0.5 + 0.5) * 0.44;
      }

      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const dx = currentX - 0.5;
      const dy = currentY - 0.5;
      const angle = 135 + dx * 120 + dy * 70;

      heroSection.style.setProperty("--gold-angle", angle.toFixed(1) + "deg");
      heroSection.style.setProperty("--gold-shift-x", (currentX * 100).toFixed(2) + "%");
      heroSection.style.setProperty("--gold-shift-y", (currentY * 100).toFixed(2) + "%");
      heroSection.style.setProperty("--tilt-x", (-dy * 9).toFixed(2) + "deg");
      heroSection.style.setProperty("--tilt-y", (dx * 9).toFixed(2) + "deg");
    }

    if (finePointer && cursorDot && cursorRing && mousePxX >= 0) {
      ringPxX += (mousePxX - ringPxX) * 0.18;
      ringPxY += (mousePxY - ringPxY) * 0.18;
      cursorDot.style.transform = `translate3d(${mousePxX.toFixed(1)}px, ${mousePxY.toFixed(1)}px, 0)`;
      cursorRing.style.transform = `translate3d(${ringPxX.toFixed(1)}px, ${ringPxY.toFixed(1)}px, 0)`;
    }

    requestAnimationFrame(animateGold);
  }
  requestAnimationFrame(animateGold);

  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 28);
  }, { passive: true });

  /* =====================================================================
     2. Floating Petals & Gold Dust
     ===================================================================== */
  const petalCanvas = document.getElementById("petalCanvas");
  if (petalCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = petalCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = window.innerWidth < 600 ? 16 : 26;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      petalCanvas.width = Math.floor(width * dpr);
      petalCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(randomY) {
      const isGold = Math.random() > 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14,
        vx: (Math.random() - 0.5) * 0.32,
        vy: isGold ? 0.25 + Math.random() * 0.32 : 0.4 + Math.random() * 0.42,
        size: isGold ? 1.5 + Math.random() * 2 : 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        alpha: isGold ? 0.35 + Math.random() * 0.4 : 0.26 + Math.random() * 0.3,
        isGold
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(spawn(true));
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.2;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.y > height + 16) {
          particles[i] = spawn(false);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.isGold ? "#e3b857" : "#f2a2ba";
        ctx.beginPath();
        if (p.isGold) {
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        } else {
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }

      for (let i = cursorSparks.length - 1; i >= 0; i--) {
        const s = cursorSparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          cursorSparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life * 0.72;
        ctx.fillStyle = "#ebc05c";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* =====================================================================
     3. Countdown Timer & Scroll-Zoom Couple Stage
     ===================================================================== */
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");
  const dateLabel = document.getElementById("countdownDateLabel");
  const countdownFootnote = document.getElementById("countdownFootnote");

  dateLabel.textContent = WEDDING_CONFIG.targetDateLabel;

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const targetMs = new Date(WEDDING_CONFIG.targetDateISO).getTime();
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      cdDays.textContent = "00";
      cdHours.textContent = "00";
      cdMins.textContent = "00";
      cdSecs.textContent = "00";
      if (countdownFootnote) {
        countdownFootnote.textContent = "29th January 2026 (IST) · Celebration Milestone Reached";
      }
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* 3B. Gold-Foil Scratch Card (Countdown Section) */
  const dateScratchBox = document.getElementById("dateScratchBox");
  const dateScratchCanvas = document.getElementById("dateScratchCanvas");
  const scratchQuickRevealBtn = document.getElementById("scratchQuickRevealBtn");
  const scratchResetBtn = document.getElementById("scratchResetBtn");

  if (dateScratchBox && dateScratchCanvas && dateScratchCanvas.getContext) {
    const sCtx = dateScratchCanvas.getContext("2d", { willReadFrequently: true });
    let scratchW = 0;
    let scratchH = 0;
    let scratchDpr = 1;
    let scratching = false;
    let revealed = false;
    let lastPos = null;
    let strokeCount = 0;

    function paintGoldFoil() {
      const rect = dateScratchBox.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      scratchDpr = Math.min(window.devicePixelRatio || 1, 2);
      scratchW = rect.width;
      scratchH = rect.height;
      dateScratchCanvas.width = Math.round(scratchW * scratchDpr);
      dateScratchCanvas.height = Math.round(scratchH * scratchDpr);

      sCtx.setTransform(scratchDpr, 0, 0, scratchDpr, 0, 0);
      sCtx.globalCompositeOperation = "source-over";

      const foilGrad = sCtx.createLinearGradient(0, 0, scratchW, scratchH);
      foilGrad.addColorStop(0, "#b6791b");
      foilGrad.addColorStop(0.26, "#e6be63");
      foilGrad.addColorStop(0.5, "#f8e296");
      foilGrad.addColorStop(0.74, "#cfa03d");
      foilGrad.addColorStop(1, "#9a6315");
      sCtx.fillStyle = foilGrad;
      sCtx.fillRect(0, 0, scratchW, scratchH);

      // Subtle brushed foil shimmer & speckle
      sCtx.strokeStyle = "rgba(255, 250, 224, 0.2)";
      sCtx.lineWidth = 1;
      for (let x = -scratchH; x < scratchW + scratchH; x += 12) {
        sCtx.beginPath();
        sCtx.moveTo(x, 0);
        sCtx.lineTo(x + scratchH, scratchH);
        sCtx.stroke();
      }
      for (let i = 0; i < 85; i++) {
        sCtx.fillStyle = i % 2 === 0 ? "rgba(255, 250, 226, 0.35)" : "rgba(120, 74, 12, 0.16)";
        sCtx.beginPath();
        sCtx.arc(Math.random() * scratchW, Math.random() * scratchH, 0.8 + Math.random() * 1.2, 0, Math.PI * 2);
        sCtx.fill();
      }

      sCtx.fillStyle = "#5c3409";
      sCtx.font = '600 14px Poppins, "Plus Jakarta Sans", sans-serif';
      sCtx.textAlign = "center";
      sCtx.textBaseline = "middle";
      sCtx.fillText("Scratch Gold Foil to Reveal Countdown", scratchW / 2, scratchH / 2 - 10);
      sCtx.font = '500 12px "Cormorant Garamond", Georgia, serif';
      sCtx.fillStyle = "rgba(92, 52, 9, 0.82)";
      sCtx.fillText("Rub gently to uncover Days · Hours · Minutes · Seconds", scratchW / 2, scratchH / 2 + 12);
    }

    function setScratchRevealed(state) {
      revealed = state;
      dateScratchBox.classList.toggle("is-revealed", state);
      if (scratchQuickRevealBtn) scratchQuickRevealBtn.hidden = state;
      if (scratchResetBtn) scratchResetBtn.hidden = !state;
    }

    function checkClearedRatio() {
      if (revealed || !dateScratchCanvas.width || !dateScratchCanvas.height) return;
      const pixels = sCtx.getImageData(0, 0, dateScratchCanvas.width, dateScratchCanvas.height).data;
      let cleared = 0;
      let sampled = 0;
      for (let i = 3; i < pixels.length; i += 32) {
        sampled++;
        if (pixels[i] < 40) cleared++;
      }
      if (sampled && cleared / sampled >= 0.4) {
        setScratchRevealed(true);
      }
    }

    function scratchAt(clientX, clientY) {
      if (revealed) return;
      const rect = dateScratchCanvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      sCtx.save();
      sCtx.setTransform(scratchDpr, 0, 0, scratchDpr, 0, 0);
      sCtx.globalCompositeOperation = "destination-out";
      sCtx.lineCap = "round";
      sCtx.lineJoin = "round";
      sCtx.lineWidth = 36;
      sCtx.beginPath();
      if (lastPos) {
        sCtx.moveTo(lastPos.x, lastPos.y);
        sCtx.lineTo(x, y);
      } else {
        sCtx.moveTo(x - 0.1, y);
        sCtx.lineTo(x + 0.1, y);
      }
      sCtx.stroke();
      sCtx.restore();

      lastPos = { x, y };
      strokeCount++;
      if (strokeCount % 6 === 0) checkClearedRatio();
    }

    dateScratchCanvas.addEventListener("pointerdown", (e) => {
      scratching = true;
      lastPos = null;
      if (dateScratchCanvas.setPointerCapture) {
        try { dateScratchCanvas.setPointerCapture(e.pointerId); } catch {}
      }
      scratchAt(e.clientX, e.clientY);
    });

    dateScratchCanvas.addEventListener("pointermove", (e) => {
      if (scratching) scratchAt(e.clientX, e.clientY);
    });

    function stopScratch() {
      if (!scratching) return;
      scratching = false;
      lastPos = null;
      checkClearedRatio();
    }

    window.addEventListener("pointerup", stopScratch);
    window.addEventListener("pointercancel", stopScratch);

    if (scratchQuickRevealBtn) {
      scratchQuickRevealBtn.addEventListener("click", () => setScratchRevealed(true));
    }

    if (scratchResetBtn) {
      scratchResetBtn.addEventListener("click", () => {
        setScratchRevealed(false);
        strokeCount = 0;
        paintGoldFoil();
      });
    }

    paintGoldFoil();
    window.addEventListener("resize", () => {
      if (!revealed) paintGoldFoil();
    });
  }

  /* 3C. Shubho Drishti Paan-Leaf Curtain Reveal (Family Section) */
  const familyRevealStage = document.getElementById("familyRevealStage");
  const partCurtainBtn = document.getElementById("partCurtainBtn");
  const curtainResetWrap = document.getElementById("curtainResetWrap");
  const resetCurtainBtn = document.getElementById("resetCurtainBtn");

  function setFamilyCurtainParted(parted) {
    if (!familyRevealStage || !partCurtainBtn) return;
    familyRevealStage.classList.toggle("is-parted", parted);
    partCurtainBtn.setAttribute("aria-expanded", String(parted));
    if (curtainResetWrap) curtainResetWrap.hidden = !parted;
  }

  if (partCurtainBtn) {
    partCurtainBtn.addEventListener("click", () => setFamilyCurtainParted(true));
  }

  if (resetCurtainBtn) {
    resetCurtainBtn.addEventListener("click", () => setFamilyCurtainParted(false));
  }

  // Scroll-driven growth & shrinkage on #scrollZoomCard (Video Stage)
  const scrollZoomSection = document.getElementById("couple-showcase");
  const scrollZoomCard = document.getElementById("scrollZoomCard");
  const coupleVideo = document.getElementById("coupleVideo");
  const videoPlaceholder = document.getElementById("videoPlaceholder");

  if (WEDDING_CONFIG.coupleVideoUrl && coupleVideo && videoPlaceholder) {
    coupleVideo.src = WEDDING_CONFIG.coupleVideoUrl;
    coupleVideo.hidden = false;
    videoPlaceholder.hidden = true;
  }

  let targetShowcaseScale = 0.78;
  let currentShowcaseScale = 0.78;

  function computeTargetScale() {
    if (!scrollZoomSection || !scrollZoomCard) return;
    const rect = scrollZoomSection.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const sectionCenter = rect.top + rect.height * 0.5;
    const viewportCenter = vh * 0.5;
    const maxDist = vh * 0.75;
    const closeness = Math.max(0, 1 - Math.abs(sectionCenter - viewportCenter) / maxDist);
    targetShowcaseScale = 0.76 + closeness * 0.28;
  }

  function tickScrollZoom() {
    if (scrollZoomCard) {
      currentShowcaseScale += (targetShowcaseScale - currentShowcaseScale) * 0.14;
      scrollZoomCard.style.setProperty("--showcase-scale", currentShowcaseScale.toFixed(3));
    }
    requestAnimationFrame(tickScrollZoom);
  }

  computeTargetScale();
  requestAnimationFrame(tickScrollZoom);
  window.addEventListener("scroll", computeTargetScale, { passive: true });
  window.addEventListener("resize", computeTargetScale, { passive: true });

  /* =====================================================================
     4. Render Groom & Bride Families, Ceremonies & Photo Collage
     ===================================================================== */
  const coupleBioGrid = document.getElementById("coupleBioGrid");
  if (coupleBioGrid) {
    coupleBioGrid.innerHTML = (WEDDING_CONFIG.coupleDetails || []).map((person) => `
      <article class="glass-card couple-bio-card">
        <div class="couple-role" lang="bn">${person.roleBn}</div>
        <h3 class="couple-name-heading">${escapeHtml(person.name)}</h3>
        <dl class="family-list">
          ${(person.members || []).map((m) => `
            <div class="family-row">
              <dt>${escapeHtml(m.label)}</dt>
              <dd>${escapeHtml(m.value)}</dd>
            </div>
          `).join("")}
        </dl>
      </article>
    `).join("");
  }

  const eventsGrid = document.getElementById("eventsGrid");
  eventsGrid.innerHTML = WEDDING_CONFIG.events.map((ev) => `
    <article class="glass-card event-card">
      <div class="event-bengali" lang="bn">${ev.bengali}</div>
      <h3 class="event-title">${ev.title}</h3>
      <div class="event-meta">
        <span><strong>Date:</strong> ${ev.date}</span>
        <span><strong>Time:</strong> ${ev.time}</span>
        <span><strong>Venue:</strong> ${ev.venue}</span>
        ${ev.address ? `<span style="font-size:0.78rem;color:#845162;">${ev.address}</span>` : ""}
        ${ev.mapUrl ? `
          <a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="event-map-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11Z" />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
            <span>Open in Google Maps &rarr;</span>
          </a>
        ` : ""}
      </div>
      ${ev.desc ? `<p class="event-desc">${ev.desc}</p>` : ""}
      <div class="event-attire">
        <span class="swatch-dot" style="background:${ev.swatch};"></span>
        <span>${ev.attire}</span>
      </div>
    </article>
  `).join("");

  const albumsGrid = document.getElementById("albumsGrid");
  const galleryToggleWrap = document.getElementById("galleryToggleWrap");
  const toggleAllPhotosBtn = document.getElementById("toggleAllPhotosBtn");
  const directPhotos = WEDDING_CONFIG.galleryPhotos || [];
  const INITIAL_GALLERY_COUNT = 12;
  let showAllGallery = false;

  function renderGalleryGrid() {
    const visiblePhotos = showAllGallery ? directPhotos : directPhotos.slice(0, INITIAL_GALLERY_COUNT);
    albumsGrid.innerHTML = visiblePhotos.map((photo, idx) => `
      <button type="button" class="direct-photo-tile" data-photo-index="${idx}" aria-label="View photo ${idx + 1}">
        <img src="${photo.src}" alt="${escapeHtml(photo.label || "Sumangal and Taniya")}" loading="lazy" />
        <span class="tile-expand-badge">View &nearr;</span>
      </button>
    `).join("");

    albumsGrid.querySelectorAll("[data-photo-index]").forEach((tile) => {
      tile.addEventListener("click", () => openLightbox(Number(tile.dataset.photoIndex)));
    });

    if (galleryToggleWrap && toggleAllPhotosBtn) {
      galleryToggleWrap.hidden = directPhotos.length <= INITIAL_GALLERY_COUNT;
      toggleAllPhotosBtn.textContent = showAllGallery ? "Show Less" : "View All";
    }
  }

  if (toggleAllPhotosBtn) {
    toggleAllPhotosBtn.addEventListener("click", () => {
      showAllGallery = !showAllGallery;
      renderGalleryGrid();
    });
  }

  /* Interactive Lightbox Viewer */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxThumbs = document.getElementById("lightboxThumbs");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activePhotoIdx = 0;

  function renderLightbox() {
    const current = directPhotos[activePhotoIdx] || {};
    lightboxTitle.textContent = "Moments Together";
    lightboxCounter.textContent = `${activePhotoIdx + 1} / ${directPhotos.length}`;
    lightboxCaption.textContent = current.label || "";

    if (current.src) {
      lightboxMedia.innerHTML = `<img src="${current.src}" alt="${escapeHtml(current.label || "Wedding photo")}" />`;
    }

    lightboxThumbs.innerHTML = directPhotos.map((p, idx) => `
      <button type="button" class="lightbox-thumb-btn ${idx === activePhotoIdx ? "is-active" : ""}" data-thumb-idx="${idx}" aria-label="View photo ${idx + 1}">
        ${p.src ? `<img src="${p.src}" alt="" loading="lazy" />` : `<span>${idx + 1}</span>`}
      </button>
    `).join("");

    const activeThumb = lightboxThumbs.querySelector(".is-active");
    if (activeThumb && activeThumb.scrollIntoView) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    lightboxThumbs.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePhotoIdx = Number(btn.dataset.thumbIdx);
        renderLightbox();
      });
    });
  }

  function openLightbox(photoIndex) {
    if (directPhotos.length === 0) return;
    activePhotoIdx = photoIndex;
    renderLightbox();
    lightboxModal.hidden = false;
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
  }

  renderGalleryGrid();

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      activePhotoIdx = (activePhotoIdx - 1 + directPhotos.length) % directPhotos.length;
      renderLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      activePhotoIdx = (activePhotoIdx + 1) % directPhotos.length;
      renderLightbox();
    });
  }
  if (lightboxModal) {
    window.addEventListener("keydown", (e) => {
      if (lightboxModal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
      if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
    });
  }

  /* =====================================================================
     4B. Footer Privacy Policy & Guest Guidelines Modal
     ===================================================================== */
  const infoModal = document.getElementById("infoModal");
  const infoModalBackdrop = document.getElementById("infoModalBackdrop");
  const infoModalTitle = document.getElementById("infoModalTitle");
  const infoModalBody = document.getElementById("infoModalBody");
  const closeInfoModalBtn = document.getElementById("closeInfoModalBtn");
  const footerWishTrigger = document.getElementById("footerWishTrigger");

  const INFO_COPY = {
    privacy: {
      title: "Privacy Policy",
      paragraphs: [
        "This website is a private wedding portal for the guests, friends, and families of Sumangal and Taniya (#SumokiTani).",
        "Information shared through the Best Wishes pop-up (your name, relation/city, optional email address, and message) is used solely to deliver your blessing to the couple and display approved notes on the Best Wishes Wall.",
        "We use Google reCAPTCHA v2 to protect the submission form from automated spam. Submitted wishes are never sold or shared with third-party marketers."
      ]
    },
    etiquette: {
      title: "Guest Guidelines",
      paragraphs: [
        "Ceremony venues across Kolkata and New Town include Google Maps links directly inside each card in The Wedding Celebrations section.",
        "Dress codes for Engagement (Indo-Western), Groom's Haldi (Yellow & White), Bride's Haldi (Baby Pink / Light Pink), and Wedding (Eastern) are listed per ceremony.",
        "If you have travel or dietary questions, please reach out to our families directly or include a note with your Best Wishes."
      ]
    }
  };

  function openInfoModal(type) {
    const content = INFO_COPY[type];
    if (!content || !infoModal) return;
    infoModalTitle.textContent = content.title;
    infoModalBody.innerHTML = content.paragraphs.map((p) => `<p>${p}</p>`).join("");
    infoModal.hidden = false;
  }

  function closeInfoModal() {
    if (infoModal) infoModal.hidden = true;
  }

  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openInfoModal(btn.dataset.infoModal));
  });
  if (closeInfoModalBtn) closeInfoModalBtn.addEventListener("click", closeInfoModal);
  if (infoModalBackdrop) infoModalBackdrop.addEventListener("click", closeInfoModal);
  if (footerWishTrigger) {
    footerWishTrigger.addEventListener("click", () => {
      const btn = document.getElementById("openWishModalBtn");
      if (btn) btn.click();
    });
  }

  /* =====================================================================
     5. Approved Best Wishes Wall & Pop-Up Submission Modal (reCAPTCHA v2)
     ===================================================================== */
  const approvedWishesGrid = document.getElementById("approvedWishesGrid");
  const wishModal = document.getElementById("wishModal");
  const wishModalBackdrop = document.getElementById("wishModalBackdrop");
  const openWishModalBtn = document.getElementById("openWishModalBtn");
  const heroOpenWishBtn = document.getElementById("heroOpenWishBtn");
  const closeWishModalBtn = document.getElementById("closeWishModalBtn");

  const wishForm = document.getElementById("wishForm");
  const wishName = document.getElementById("wishName");
  const wishRelation = document.getElementById("wishRelation");
  const wishEmail = document.getElementById("wishEmail");
  const wishMessage = document.getElementById("wishMessage");
  const wishWebsite = document.getElementById("wishWebsite");
  const recaptchaNote = document.getElementById("recaptchaNote");
  const wishFeedback = document.getElementById("wishFeedback");
  const mailtoFallbackBtn = document.getElementById("mailtoFallbackBtn");

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderApprovedWishes(list) {
    if (!approvedWishesGrid) return;
    approvedWishesGrid.innerHTML = list.map((w) => `
      <article class="glass-card approved-wish-card">
        <p class="approved-wish-quote">“${escapeHtml(w.message)}”</p>
        <div class="approved-wish-meta">
          <span class="approved-wish-author">${escapeHtml(w.author)}</span>
          ${w.relation ? `<span class="approved-wish-relation">${escapeHtml(w.relation)}</span>` : ""}
        </div>
      </article>
    `).join("");
  }

  async function loadApprovedWishes() {
    renderApprovedWishes(WEDDING_CONFIG.approvedWishes);
    if (!WEDDING_CONFIG.approvedWishesEndpoint || window.location.port === "4174") return;
    try {
      const res = await fetch(WEDDING_CONFIG.approvedWishesEndpoint, { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        renderApprovedWishes([...data, ...WEDDING_CONFIG.approvedWishes]);
      }
    } catch {
      // Keep fallback approved wishes
    }
  }

  loadApprovedWishes();

  let recaptchaWidgetId = null;
  let recaptchaToken = "";

  function renderRecaptchaWidget() {
    if (recaptchaWidgetId !== null) return;
    if (typeof window.grecaptcha === "undefined" || !window.grecaptcha.render) return;
    try {
      recaptchaWidgetId = window.grecaptcha.render("recaptchaWidget", {
        sitekey: WEDDING_CONFIG.recaptchaSiteKey,
        theme: "light",
        callback: (token) => {
          recaptchaToken = token;
          wishFeedback.classList.remove("is-error");
          if (wishFeedback.textContent.includes("reCAPTCHA")) {
            wishFeedback.textContent = "";
          }
        },
        "expired-callback": () => {
          recaptchaToken = "";
        }
      });
      if (recaptchaNote) recaptchaNote.textContent = "";
    } catch {
      if (recaptchaNote) {
        recaptchaNote.textContent = "Google reCAPTCHA could not load in this preview.";
      }
    }
  }

  window.onRecaptchaReady = renderRecaptchaWidget;

  function openWishModal() {
    if (!wishModal) return;
    wishModal.hidden = false;
    renderRecaptchaWidget();
  }

  function closeWishModal() {
    if (!wishModal) return;
    wishModal.hidden = true;
  }

  if (openWishModalBtn) openWishModalBtn.addEventListener("click", openWishModal);
  if (heroOpenWishBtn) heroOpenWishBtn.addEventListener("click", openWishModal);
  if (closeWishModalBtn) closeWishModalBtn.addEventListener("click", closeWishModal);
  if (wishModalBackdrop) wishModalBackdrop.addEventListener("click", closeWishModal);
  window.addEventListener("keydown", (e) => {
    if (wishModal && !wishModal.hidden && e.key === "Escape") closeWishModal();
  });

  function buildMailtoHref(name, relation, senderEmail, message) {
    const to = WEDDING_CONFIG.wishesRecipientEmail || "";
    const subject = encodeURIComponent(`[#SumokiTani Wish Pending Approval] From ${name}`);
    const bodyLines = [
      `New blessing submitted for Sumangal & Taniya (reply "approved" to publish once backend email routing is connected):`,
      ``,
      `"${message}"`,
      ``,
      `From: ${name}`,
      relation ? `Relation / City: ${relation}` : "",
      senderEmail ? `Guest Email: ${senderEmail}` : ""
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join("\n"));
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }

  wishForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    wishFeedback.classList.remove("is-error");
    mailtoFallbackBtn.hidden = true;

    if (wishWebsite.value.trim() !== "") return;

    const name = wishName.value.trim();
    const relation = wishRelation.value.trim();
    const senderEmail = wishEmail.value.trim();
    const message = wishMessage.value.trim();

    if (!name || !message) {
      wishFeedback.classList.add("is-error");
      wishFeedback.textContent = "Please enter your name and your blessing message.";
      return;
    }

    const liveToken = (typeof window.grecaptcha !== "undefined" && recaptchaWidgetId !== null)
      ? window.grecaptcha.getResponse(recaptchaWidgetId)
      : recaptchaToken;

    if (!liveToken) {
      wishFeedback.classList.add("is-error");
      wishFeedback.textContent = "Please complete the Google reCAPTCHA verification first.";
      return;
    }

    if (WEDDING_CONFIG.submitWishEndpoint) {
      wishFeedback.textContent = "Sending your blessing for approval...";
      try {
        const res = await fetch(WEDDING_CONFIG.submitWishEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name,
            relation,
            email: senderEmail,
            message,
            "g-recaptcha-response": liveToken
          })
        });
        if (!res.ok) throw new Error("Send failed");
        wishForm.reset();
        recaptchaToken = "";
        if (typeof window.grecaptcha !== "undefined" && recaptchaWidgetId !== null) {
          window.grecaptcha.reset(recaptchaWidgetId);
        }
        wishFeedback.textContent = "Dhanyabaad! Your wish was emailed for review and will appear on the wall once approved.";
        return;
      } catch {
        // Fall back to mailto button below
      }
    }

    const mailtoHref = buildMailtoHref(name, relation, senderEmail, message);
    mailtoFallbackBtn.href = mailtoHref;
    mailtoFallbackBtn.hidden = false;
    wishFeedback.textContent = "reCAPTCHA verified! Click 'Send via Email App' to submit — wishes appear on the wall once approved.";
    recaptchaToken = "";
    if (typeof window.grecaptcha !== "undefined" && recaptchaWidgetId !== null) {
      window.grecaptcha.reset(recaptchaWidgetId);
    }
  });

  /* =====================================================================
     6. Scroll Reveal Observer
     ===================================================================== */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* =====================================================================
     7. Wedding MP3 Audio Player & Dark/Light Mode Toggle
     ===================================================================== */
  const THEME_KEY = "sumokitani_theme";
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {}
  }

  let initialTheme = "light";
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") initialTheme = savedTheme;
  } catch {}
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(currentlyDark ? "light" : "dark");
    });
  }

  const audioBar = document.getElementById("audioBar");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const muteBtn = document.getElementById("muteBtn");
  const audioStatus = document.getElementById("audioStatus");

  function syncAudioUI() {
    const playing = !audio.paused && !audio.ended;
    const muted = audio.muted;
    audioBar.classList.toggle("is-playing", playing);
    audioBar.classList.toggle("is-muted", muted);
    playPauseBtn.setAttribute("aria-label", playing ? "Pause wedding music" : "Play wedding music");
    muteBtn.setAttribute("aria-label", muted ? "Unmute wedding music" : "Mute wedding music");
    muteBtn.setAttribute("aria-pressed", String(muted));

    if (muted) {
      audioStatus.textContent = playing ? "Muted" : "Paused · Muted";
    } else if (playing) {
      audioStatus.textContent = "Playing";
    } else {
      audioStatus.textContent = "Paused";
    }
  }

  playPauseBtn.addEventListener("click", async () => {
    if (audio.paused) {
      try { await audio.play(); } catch {}
    } else {
      audio.pause();
    }
    syncAudioUI();
  });

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    syncAudioUI();
  });

  audio.addEventListener("play", syncAudioUI);
  audio.addEventListener("pause", syncAudioUI);
  audio.addEventListener("volumechange", syncAudioUI);

  syncAudioUI();

  /* =====================================================================
     8. Bengali Wedding Mini-Game — Boron Dala Blessings Catcher
     ===================================================================== */
  const gameCanvas = document.getElementById("weddingGameCanvas");
  const gameOverlay = document.getElementById("gameOverlay");
  const gameOverlayKicker = document.getElementById("gameOverlayKicker");
  const gameOverlayTitle = document.getElementById("gameOverlayTitle");
  const gameOverlayDesc = document.getElementById("gameOverlayDesc");
  const gameFinalStats = document.getElementById("gameFinalStats");
  const startGameBtn = document.getElementById("startGameBtn");
  const gameScoreEl = document.getElementById("gameScore");
  const gameTimerEl = document.getElementById("gameTimer");
  const gameBestEl = document.getElementById("gameBest");
  const gameStripBestEl = document.getElementById("gameStripBest");
  const gameStripHolderEl = document.getElementById("gameStripHolder");
  const gameTopScoresEl = document.getElementById("gameTopScores");
  const gamePlayerNameInput = document.getElementById("gamePlayerName");
  const gameModal = document.getElementById("gameModal");
  const gameModalBackdrop = document.getElementById("gameModalBackdrop");
  const openGameModalBtn = document.getElementById("openGameModalBtn");
  const closeGameModalBtn = document.getElementById("closeGameModalBtn");
  const navPlayLink = document.querySelector('.header-nav a[href="#game"]');
  const teamGroomBtn = document.getElementById("teamGroomBtn");
  const teamBrideBtn = document.getElementById("teamBrideBtn");

  if (gameCanvas && gameCanvas.getContext) {
    const gCtx = gameCanvas.getContext("2d");
    const BEST_KEY = "sumokitani_game_best";
    const SCORES_KEY = "sumokitani_game_scores";
    const ROUND_SECONDS = 25;

    function loadSavedScores() {
      try {
        const parsed = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
        if (Array.isArray(parsed)) {
          return parsed
            .filter((entry) => entry && typeof entry.score === "number")
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
        }
      } catch {}
      return [];
    }

    let savedScores = loadSavedScores();
    let bestScore = savedScores.length ? savedScores[0].score : 0;
    try {
      const legacyBest = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0;
      if (legacyBest > bestScore) bestScore = legacyBest;
    } catch {}

    function renderSavedScores() {
      if (gameBestEl) gameBestEl.textContent = String(bestScore);
      if (gameStripBestEl) gameStripBestEl.textContent = String(bestScore);

      if (gameStripHolderEl) {
        if (savedScores.length) {
          const top = savedScores[0];
          gameStripHolderEl.hidden = false;
          gameStripHolderEl.textContent = `· ${top.name} (${top.teamLabel})`;
        } else {
          gameStripHolderEl.hidden = true;
          gameStripHolderEl.textContent = "";
        }
      }

      if (!gameTopScoresEl) return;
      if (!savedScores.length) {
        gameTopScoresEl.innerHTML = `<span class="game-scores-empty">Play a round to save the first high score.</span>`;
        return;
      }

      gameTopScoresEl.innerHTML = "";
      savedScores.forEach((entry, idx) => {
        const chip = document.createElement("span");
        chip.className = "game-score-chip";
        const strong = document.createElement("strong");
        strong.textContent = `#${idx + 1} ${entry.score}`;
        const label = document.createElement("span");
        label.textContent = `${entry.name} · ${entry.teamLabel}`;
        chip.append(strong, label);
        gameTopScoresEl.appendChild(chip);
      });
    }

    renderSavedScores();

    const state = {
      width: 640,
      height: 360,
      dpr: 1,
      running: false,
      team: "groom",
      score: 0,
      timeLeft: ROUND_SECONDS,
      trayX: 320,
      targetX: 320,
      trayWidth: 96,
      trayWobble: 0,
      spawnTimer: 0,
      items: [],
      popups: [],
      confetti: [],
      keys: { left: false, right: false }
    };

    const ITEM_TYPES = [
      { kind: "marigold", weight: 38, points: 10, radius: 15, speed: [125, 195] },
      { kind: "shiuli",   weight: 25, points: 15, radius: 14, speed: [140, 210] },
      { kind: "paan",     weight: 18, points: 15, radius: 15, speed: [135, 205] },
      { kind: "mirchi",   weight: 13, points: -10, radius: 14, speed: [155, 235] },
      { kind: "ring",     weight: 6,  points: 50, radius: 15, speed: [195, 265] }
    ];

    function pickItemType() {
      const total = ITEM_TYPES.reduce((sum, item) => sum + item.weight, 0);
      let roll = Math.random() * total;
      for (const item of ITEM_TYPES) {
        roll -= item.weight;
        if (roll <= 0) return item;
      }
      return ITEM_TYPES[0];
    }

    function resizeGameCanvas() {
      const rect = gameCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = rect.width;
      state.height = rect.height;
      gameCanvas.width = Math.round(rect.width * state.dpr);
      gameCanvas.height = Math.round(rect.height * state.dpr);
      state.trayWidth = Math.max(78, Math.min(114, state.width * 0.16));
      state.trayX = Math.max(state.trayWidth * 0.55, Math.min(state.width - state.trayWidth * 0.55, state.trayX));
      state.targetX = Math.max(state.trayWidth * 0.55, Math.min(state.width - state.trayWidth * 0.55, state.targetX));
    }

    function setTeam(team) {
      state.team = team;
      if (teamGroomBtn) teamGroomBtn.classList.toggle("is-active", team === "groom");
      if (teamBrideBtn) teamBrideBtn.classList.toggle("is-active", team === "bride");
    }

    if (teamGroomBtn) teamGroomBtn.addEventListener("click", () => setTeam("groom"));
    if (teamBrideBtn) teamBrideBtn.addEventListener("click", () => setTeam("bride"));

    function updateHud() {
      if (gameScoreEl) gameScoreEl.textContent = String(state.score);
      if (gameTimerEl) gameTimerEl.textContent = `${Math.max(0, Math.ceil(state.timeLeft))}s`;
      renderSavedScores();
    }

    function openGameModal() {
      if (!gameModal) return;
      gameModal.hidden = false;
      requestAnimationFrame(resizeGameCanvas);
    }

    function closeGameModal() {
      if (!gameModal) return;
      state.running = false;
      state.keys.left = false;
      state.keys.right = false;
      gameModal.hidden = true;
    }

    if (openGameModalBtn) openGameModalBtn.addEventListener("click", openGameModal);
    if (closeGameModalBtn) closeGameModalBtn.addEventListener("click", closeGameModal);
    if (gameModalBackdrop) gameModalBackdrop.addEventListener("click", closeGameModal);

    if (navPlayLink) {
      navPlayLink.addEventListener("click", (e) => {
        e.preventDefault();
        openGameModal();
      });
    }

    window.addEventListener("keydown", (e) => {
      if (gameModal && !gameModal.hidden && e.key === "Escape") closeGameModal();
    });

    function spawnItem() {
      const def = pickItemType();
      const pad = 28;
      const x = pad + Math.random() * Math.max(40, state.width - pad * 2);
      const speed = def.speed[0] + Math.random() * (def.speed[1] - def.speed[0]);
      state.items.push({
        kind: def.kind,
        points: def.points,
        radius: def.radius,
        x,
        y: -22,
        vy: speed,
        vx: (Math.random() - 0.5) * 24,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 2.4
      });
    }

    function addPopup(x, y, text, positive) {
      state.popups.push({
        x,
        y,
        text,
        positive,
        life: 0.75,
        maxLife: 0.75
      });
    }

    function burstConfetti() {
      const colors = ["#e5bd6b", "#d6456b", "#f4a62a", "#fff7df", "#6c9e59"];
      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
        const spd = 90 + Math.random() * 190;
        state.confetti.push({
          x: state.width * 0.5,
          y: state.height * 0.45,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 60,
          size: 3 + Math.random() * 4,
          color: colors[i % colors.length],
          life: 1.5,
          maxLife: 1.5
        });
      }
    }

    function getRankTitle(score) {
      if (score >= 220) return "Boron Dala Champion";
      if (score >= 120) return "Biye-Bari Star";
      return "Shubho Guest";
    }

    function startRound() {
      resizeGameCanvas();
      state.running = true;
      state.score = 0;
      state.timeLeft = ROUND_SECONDS;
      state.items = [];
      state.popups = [];
      state.confetti = [];
      state.spawnTimer = 0.25;
      state.trayX = state.width * 0.5;
      state.targetX = state.width * 0.5;
      if (gameOverlay) gameOverlay.hidden = true;
      updateHud();
    }

    function finishRound() {
      state.running = false;
      state.timeLeft = 0;

      const teamName = state.team === "groom" ? "Team Sumangal" : "Team Taniya";
      const teamLabel = state.team === "groom" ? "Sumangal" : "Taniya";
      const playerName = (gamePlayerNameInput && gamePlayerNameInput.value.trim()) || "Guest";

      if (state.score > 0) {
        savedScores.push({ name: playerName, teamLabel, score: state.score });
        savedScores.sort((a, b) => b.score - a.score);
        savedScores = savedScores.slice(0, 3);
        try { localStorage.setItem(SCORES_KEY, JSON.stringify(savedScores)); } catch {}
      }

      const isNewBest = state.score > bestScore;
      if (isNewBest) {
        bestScore = state.score;
        try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch {}
      }
      updateHud();
      burstConfetti();
      const rank = getRankTitle(state.score);
      if (gameOverlayKicker) {
        gameOverlayKicker.textContent = isNewBest ? "New Best Score!" : `${teamName} · Round Complete`;
      }
      if (gameOverlayTitle) gameOverlayTitle.textContent = rank;
      if (gameOverlayDesc) {
        gameOverlayDesc.textContent = state.score >= 120
          ? `Splendid catch for ${teamName}! Ready to beat ${bestScore} points?`
          : `Lovely effort for ${teamName}! Watch out for the chillies next round.`;
      }
      if (gameFinalStats) {
        gameFinalStats.hidden = false;
        gameFinalStats.textContent = `Score: ${state.score} · Best: ${bestScore} · ${teamName}`;
      }
      if (startGameBtn) startGameBtn.textContent = "Play Again";
      if (gameOverlay) gameOverlay.hidden = false;
    }

    if (startGameBtn) startGameBtn.addEventListener("click", startRound);

    function setPointerTarget(clientX) {
      const rect = gameCanvas.getBoundingClientRect();
      if (!rect.width) return;
      const relX = clientX - rect.left;
      const margin = state.trayWidth * 0.52;
      state.targetX = Math.max(margin, Math.min(state.width - margin, relX));
    }

    gameCanvas.addEventListener("pointermove", (e) => {
      if (state.running) setPointerTarget(e.clientX);
    });

    gameCanvas.addEventListener("pointerdown", (e) => {
      if (state.running) setPointerTarget(e.clientX);
    });

    window.addEventListener("keydown", (e) => {
      if (!state.running) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keys.left = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keys.right = true;
    });

    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keys.right = false;
    });

    function drawMarigold(r) {
      gCtx.fillStyle = "#f2a922";
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10;
        gCtx.beginPath();
        gCtx.arc(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, r * 0.42, 0, Math.PI * 2);
        gCtx.fill();
      }
      gCtx.fillStyle = "#ffd66b";
      gCtx.beginPath();
      gCtx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      gCtx.fill();
    }

    function drawShiuli(r) {
      gCtx.fillStyle = "#fffdf9";
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        gCtx.beginPath();
        gCtx.ellipse(Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52, r * 0.44, r * 0.24, a, 0, Math.PI * 2);
        gCtx.fill();
      }
      gCtx.fillStyle = "#e66a2c";
      gCtx.beginPath();
      gCtx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
      gCtx.fill();
    }

    function drawPaan(r) {
      gCtx.fillStyle = "#5c9448";
      gCtx.beginPath();
      gCtx.moveTo(0, r * 0.85);
      gCtx.bezierCurveTo(r * 0.95, r * 0.2, r * 0.72, -r * 0.85, 0, -r * 0.45);
      gCtx.bezierCurveTo(-r * 0.72, -r * 0.85, -r * 0.95, r * 0.2, 0, r * 0.85);
      gCtx.fill();
      gCtx.strokeStyle = "#d9c27c";
      gCtx.lineWidth = 1.2;
      gCtx.beginPath();
      gCtx.moveTo(0, -r * 0.4);
      gCtx.lineTo(0, r * 0.7);
      gCtx.stroke();
    }

    function drawRing(r) {
      gCtx.save();
      gCtx.strokeStyle = "#f2c641";
      gCtx.lineWidth = 3.5;
      gCtx.beginPath();
      gCtx.arc(0, 2, r * 0.58, 0, Math.PI * 2);
      gCtx.stroke();
      gCtx.fillStyle = "#fff8dc";
      gCtx.beginPath();
      gCtx.moveTo(0, -r * 0.95);
      gCtx.lineTo(r * 0.34, -r * 0.45);
      gCtx.lineTo(0, -r * 0.25);
      gCtx.lineTo(-r * 0.34, -r * 0.45);
      gCtx.closePath();
      gCtx.fill();
      gCtx.restore();
    }

    function drawMirchi(r) {
      gCtx.fillStyle = "#d63646";
      gCtx.beginPath();
      gCtx.moveTo(-r * 0.15, -r * 0.55);
      gCtx.quadraticCurveTo(r * 0.55, -r * 0.1, r * 0.2, r * 0.82);
      gCtx.quadraticCurveTo(-r * 0.35, r * 0.35, -r * 0.15, -r * 0.55);
      gCtx.fill();
      gCtx.strokeStyle = "#4b7f3a";
      gCtx.lineWidth = 2.2;
      gCtx.beginPath();
      gCtx.moveTo(-r * 0.12, -r * 0.52);
      gCtx.lineTo(-r * 0.24, -r * 0.85);
      gCtx.stroke();
    }

    function drawBoronDala(x, y, w, isDark) {
      gCtx.save();
      gCtx.translate(x, y);
      if (state.trayWobble > 0) {
        gCtx.rotate(Math.sin(state.trayWobble * 40) * 0.08);
      }

      const grad = gCtx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      grad.addColorStop(0, "#b87c24");
      grad.addColorStop(0.5, "#f7dc88");
      grad.addColorStop(1, "#b87c24");

      // Brass Boron Dala platter body
      gCtx.fillStyle = grad;
      gCtx.beginPath();
      gCtx.ellipse(0, 6, w * 0.5, 11, 0, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.fillStyle = isDark ? "#3c1a2a" : "#fff5f7";
      gCtx.beginPath();
      gCtx.ellipse(0, 3, w * 0.43, 6.5, 0, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.strokeStyle = "#e5bd6b";
      gCtx.lineWidth = 1.6;
      gCtx.stroke();

      // Team color center ribbon dot + tiny lit pradip glow at edges
      gCtx.fillStyle = state.team === "groom" ? "#c78b2a" : "#d95d7a";
      gCtx.beginPath();
      gCtx.arc(0, 3, 4.5, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.fillStyle = "#ffd166";
      gCtx.beginPath();
      gCtx.arc(-w * 0.34, 1, 2.5, 0, Math.PI * 2);
      gCtx.arc(w * 0.34, 1, 2.5, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.restore();
    }

    let lastTime = performance.now();
    function tickGame(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      gCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      gCtx.clearRect(0, 0, state.width, state.height);

      // Subtle alpona floor horizon line
      gCtx.strokeStyle = isDark ? "rgba(229, 189, 107, 0.16)" : "rgba(182, 121, 27, 0.18)";
      gCtx.lineWidth = 1;
      gCtx.beginPath();
      gCtx.moveTo(24, state.height - 26);
      gCtx.lineTo(state.width - 24, state.height - 26);
      gCtx.stroke();

      if (state.running) {
        state.timeLeft -= dt;
        if (state.timeLeft <= 0) {
          finishRound();
        } else {
          const prevSec = gameTimerEl ? gameTimerEl.textContent : "";
          const nextSec = `${Math.ceil(state.timeLeft)}s`;
          if (prevSec !== nextSec && gameTimerEl) gameTimerEl.textContent = nextSec;
        }

        const keySpeed = 420 * dt;
        if (state.keys.left) state.targetX -= keySpeed;
        if (state.keys.right) state.targetX += keySpeed;
        const margin = state.trayWidth * 0.52;
        state.targetX = Math.max(margin, Math.min(state.width - margin, state.targetX));
        state.trayX += (state.targetX - state.trayX) * Math.min(1, dt * 16);

        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          spawnItem();
          state.spawnTimer = 0.42 + Math.random() * 0.34;
        }

        const trayY = state.height - 34;
        const catchHalfW = state.trayWidth * 0.54;

        for (let i = state.items.length - 1; i >= 0; i--) {
          const item = state.items[i];
          item.y += item.vy * dt;
          item.x += item.vx * dt;
          item.rot += item.vRot * dt;

          if (item.x < 18 || item.x > state.width - 18) item.vx *= -1;

          const hitY = item.y >= trayY - 12 && item.y <= trayY + 14;
          const hitX = Math.abs(item.x - state.trayX) <= catchHalfW + item.radius * 0.35;
          if (hitY && hitX) {
            state.score = Math.max(0, state.score + item.points);
            if (item.points < 0) state.trayWobble = 0.35;
            addPopup(
              item.x,
              trayY - 18,
              item.points > 0 ? `+${item.points}` : `${item.points}`,
              item.points > 0
            );
            if (gameScoreEl) gameScoreEl.textContent = String(state.score);
            state.items.splice(i, 1);
            continue;
          }

          if (item.y > state.height + 28) {
            state.items.splice(i, 1);
          }
        }
      }

      if (state.trayWobble > 0) {
        state.trayWobble = Math.max(0, state.trayWobble - dt);
      }

      // Draw falling blessings
      for (const item of state.items) {
        gCtx.save();
        gCtx.translate(item.x, item.y);
        gCtx.rotate(item.rot);
        if (item.kind === "marigold") drawMarigold(item.radius);
        else if (item.kind === "shiuli") drawShiuli(item.radius);
        else if (item.kind === "paan") drawPaan(item.radius);
        else if (item.kind === "ring") drawRing(item.radius);
        else if (item.kind === "mirchi") drawMirchi(item.radius);
        gCtx.restore();
      }

      // Draw Boron Dala tray
      drawBoronDala(state.trayX, state.height - 34, state.trayWidth, isDark);

      // Draw score popups
      for (let i = state.popups.length - 1; i >= 0; i--) {
        const pop = state.popups[i];
        pop.life -= dt;
        pop.y -= 34 * dt;
        if (pop.life <= 0) {
          state.popups.splice(i, 1);
          continue;
        }
        gCtx.save();
        gCtx.globalAlpha = Math.min(1, pop.life / pop.maxLife);
        gCtx.font = "700 15px Poppins, sans-serif";
        gCtx.textAlign = "center";
        gCtx.fillStyle = pop.positive ? (isDark ? "#f6da84" : "#8b5314") : "#d63646";
        gCtx.fillText(pop.text, pop.x, pop.y);
        gCtx.restore();
      }

      // Draw celebratory confetti
      for (let i = state.confetti.length - 1; i >= 0; i--) {
        const c = state.confetti[i];
        c.life -= dt;
        if (c.life <= 0) {
          state.confetti.splice(i, 1);
          continue;
        }
        c.vy += 260 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        gCtx.save();
        gCtx.globalAlpha = Math.min(1, c.life / c.maxLife);
        gCtx.fillStyle = c.color;
        gCtx.beginPath();
        gCtx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.restore();
      }

      requestAnimationFrame(tickGame);
    }

    resizeGameCanvas();
    if ("ResizeObserver" in window) {
      new ResizeObserver(resizeGameCanvas).observe(gameCanvas);
    } else {
      window.addEventListener("resize", resizeGameCanvas);
    }
    requestAnimationFrame(tickGame);
  }
})();
