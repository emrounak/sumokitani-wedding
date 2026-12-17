(() => {
  const root = document.documentElement;
  const pageShell = document.getElementById("pageShell");
  const audio = document.getElementById("weddingAudio");
  const audioBar = document.getElementById("audioBar");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const muteBtn = document.getElementById("muteBtn");
  const audioStatus = document.getElementById("audioStatus");
  const petalCanvas = document.getElementById("petalCanvas");

  /* ===========================================================
     1. Mouse & Touch Cursor-Reactive Golden Gradient
     =========================================================== */
  let targetX = 0.5;
  let targetY = 0.45;
  let currentX = 0.5;
  let currentY = 0.45;
  let lastPointerTime = 0;

  function setTargetFromPoint(clientX, clientY) {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    targetX = Math.min(1, Math.max(0, clientX / w));
    targetY = Math.min(1, Math.max(0, clientY / h));
    lastPointerTime = performance.now();
  }

  window.addEventListener("pointermove", (e) => {
    setTargetFromPoint(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length > 0) {
      setTargetFromPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  function animateGoldGradient(now) {
    // Gentle ambient shimmer along a rich diagonal when pointer is idle (> 2.5s)
    if (now - lastPointerTime > 2500) {
      targetX = 0.28 + (Math.sin(now * 0.0005) * 0.5 + 0.5) * 0.44;
      targetY = 0.28 + (Math.cos(now * 0.0004) * 0.5 + 0.5) * 0.44;
    }

    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;

    const pctX = (currentX * 100).toFixed(2) + "%";
    const pctY = (currentY * 100).toFixed(2) + "%";

    // Shift gradient angle & stops dramatically with cursor vector
    const dx = currentX - 0.5;
    const dy = currentY - 0.5;
    const angle = 135 + dx * 120 + dy * 70;

    // Gold background-position spans 0%..100% smoothly with cursor
    const shiftX = Math.min(100, Math.max(0, currentX * 100)).toFixed(2) + "%";
    const shiftY = Math.min(100, Math.max(0, currentY * 100)).toFixed(2) + "%";

    // Subtle 3D tilt following cursor
    const tiltY = (dx * 10).toFixed(2) + "deg";
    const tiltX = (-dy * 10).toFixed(2) + "deg";

    root.style.setProperty("--mx", pctX);
    root.style.setProperty("--my", pctY);
    root.style.setProperty("--gold-angle", angle.toFixed(1) + "deg");
    root.style.setProperty("--gold-shift-x", shiftX);
    root.style.setProperty("--gold-shift-y", shiftY);
    root.style.setProperty("--tilt-x", tiltX);
    root.style.setProperty("--tilt-y", tiltY);

    requestAnimationFrame(animateGoldGradient);
  }
  requestAnimationFrame(animateGoldGradient);

  /* ===========================================================
     2. Floating Rose Petals & Golden Dust Particles
     =========================================================== */
  if (petalCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = petalCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = window.innerWidth < 600 ? 18 : 28;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = pageShell.clientWidth;
      height = pageShell.clientHeight;
      petalCanvas.width = Math.floor(width * dpr);
      petalCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticle(randomY = false) {
      const isGoldDust = Math.random() > 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -15,
        vx: (Math.random() - 0.5) * 0.35,
        vy: isGoldDust ? 0.25 + Math.random() * 0.35 : 0.4 + Math.random() * 0.45,
        size: isGoldDust ? 1.5 + Math.random() * 2.2 : 4 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        alpha: isGoldDust ? 0.35 + Math.random() * 0.45 : 0.28 + Math.random() * 0.32,
        isGoldDust
      };
    }

    resizeCanvas();
    for (let i = 0; i < COUNT; i++) {
      particles.push(createParticle(true));
    }
    window.addEventListener("resize", resizeCanvas);

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.22;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        if (p.y > height + 16) {
          particles[i] = createParticle(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;

        if (p.isGoldDust) {
          ctx.fillStyle = "#e3b857";
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#f2a2ba";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(drawParticles);
    }
    requestAnimationFrame(drawParticles);
  }

  /* ===========================================================
     3. Wedding MP3 Audio Player (Autoplay + Pause / Mute)
     =========================================================== */
  let userPausedExplicitly = false;
  let awaitingGesture = false;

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
    } else if (awaitingGesture) {
      audioStatus.textContent = "Tap to play music";
    } else {
      audioStatus.textContent = "Paused";
    }
  }

  async function tryAutoPlay() {
    try {
      audio.volume = 0.72;
      await audio.play();
      awaitingGesture = false;
      syncAudioUI();
    } catch {
      // Browser blocked unmuted autoplay until first interaction
      awaitingGesture = true;
      syncAudioUI();
    }
  }

  function unlockAudioOnFirstGesture(e) {
    if (!awaitingGesture || userPausedExplicitly) return;
    // Ignore if the user specifically clicked the play/pause button (handled separately)
    if (e.target && e.target.closest && e.target.closest("#playPauseBtn")) return;
    audio.play().then(() => {
      awaitingGesture = false;
      syncAudioUI();
    }).catch(() => {});
  }

  window.addEventListener("pointerdown", unlockAudioOnFirstGesture, { passive: true });
  window.addEventListener("keydown", unlockAudioOnFirstGesture, { passive: true });

  playPauseBtn.addEventListener("click", async () => {
    if (audio.paused) {
      userPausedExplicitly = false;
      awaitingGesture = false;
      try {
        await audio.play();
      } catch {
        // Ignore play failure
      }
    } else {
      userPausedExplicitly = true;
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

  tryAutoPlay();
})();
