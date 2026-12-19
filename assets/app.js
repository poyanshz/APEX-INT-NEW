(() => {
  const head = document.getElementById("siteHead");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const hero = document.getElementById("home");
  const slabWrap = document.getElementById("slabWrap");
  const slab = document.getElementById("slab");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeInCubic = (t) => t * t * t;
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  /* ---------- header / menu ---------- */
  const closeMenu = () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.innerHTML = '<svg class="ic"><use href="#i-menu"/></svg>';
  };
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.innerHTML = `<svg class="ic"><use href="#i-${open ? "x" : "menu"}"/></svg>`;
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- hero shards : outward vectors ---------- */
  const shards = [...document.querySelectorAll(".shard")];
  shards.forEach((g, i) => {
    const poly = g.querySelector("polygon");
    const pts = poly
      .getAttribute("points")
      .trim()
      .split(/\s+/)
      .map((p) => p.split(",").map(Number));
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    let dx = cx - 50;
    let dy = cy - 50;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const mag = 0.55 + 0.45 * clamp(len / 34);
    g.style.setProperty("--ox", (dx * mag).toFixed(3));
    g.style.setProperty("--oy", (dy * mag).toFixed(3));
    const rot = (i % 2 ? 1 : -1) * (9 + i * 2.4) + dx * 8;
    g.style.setProperty("--rot", rot.toFixed(2));
  });

  /* ---------- owner of scroll ---------- */
  let lastY = window.scrollY;
  let raf = 0;

  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    const y = window.scrollY;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - vh;
    head.style.setProperty("--prog", maxScroll > 0 ? (y / maxScroll).toFixed(4) : "0");

    if (!reduce) {
      const total = hero.offsetHeight - vh;
      const top = hero.getBoundingClientRect().top;
      const p = clamp(-top / total);
      const cleave = clamp((p - 0.04) / 0.78);
      hero.style.setProperty("--cleave", cleave.toFixed(4));
      shards.forEach((g, i) => {
        const c = easeInCubic(clamp((cleave - 0.03 * i) / 0.64));
        g.style.setProperty("--c", c.toFixed(4));
      });
      hero.style.setProperty("--textfade", clamp(cleave / 0.32).toFixed(4));
      hero.style.setProperty("--after", smoothstep(0.34, 0.88, cleave).toFixed(4));
      hero.classList.toggle("is-cleaving", cleave > 0.2);
    }

    const arrived = y > (hero.offsetHeight - vh) * 0.6;
    if (arrived) {
      head.classList.add("show");
      if (!nav.classList.contains("open") && y > lastY + 4 && y > vh * 0.4) {
        head.classList.add("hide");
      } else if (y < lastY - 4) {
        head.classList.remove("hide");
      }
    } else {
      head.classList.remove("show");
      head.classList.remove("hide");
    }
    lastY = y;
  };
  const requestUpdate = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();

  /* ---------- pointer tilt + bg parallax ---------- */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        const rx = e.clientX / window.innerWidth - 0.5;
        const ry = e.clientY / window.innerHeight - 0.5;
        if (slab && y_ok(e)) {
          slab.style.setProperty("--rx", (rx * 2).toFixed(3));
          slab.style.setProperty("--ry", (ry * 2).toFixed(3));
        }
        const bg = document.querySelector(".bg-inner");
        if (bg) bg.style.transform = `translate3d(${(rx * -14).toFixed(1)}px,${(ry * -12).toFixed(1)}px,0)`;
      },
      { passive: true }
    );
  }
  function y_ok() {
    return window.scrollY < hero.offsetHeight - window.innerHeight;
  }

  /* ---------- services rail ---------- */
  const rail = document.getElementById("svcRail");
  const pill = document.getElementById("railPill");
  const panel = document.getElementById("svcPanel");
  const btns = [...rail.querySelectorAll(".rail-btn")];
  const titles = btns.map((b) => b.querySelector(".r-tx").textContent);
  const icons = ["i-nfc", "i-ads", "i-code", "i-ai", "i-card", "i-layer", "i-qr", "i-cart", "i-app", "i-bot", "i-cut", "i-game"];
  const descs = [
    "اطلاعات تماس و شبکه‌های اجتماعی‌ات با یک لمس روی هر گوشی باز می‌شود؛ بدون اپ اضافه.",
    "طراحی پست، استوری و کمپین تبلیغاتی که دیده شود و مشتری بیاورد.",
    "سایت سریع و موبایل‌فرندلی برای معرفی کسب‌وکارت.",
    "اکانت ChatGPT و سرویس‌های هوش مصنوعی، فعال و تضمینی.",
    "ویزا کارت معتبر برای پرداخت‌های بین‌المللی و اشتراک سرویس‌های خارجی.",
    "صفحه فرود سبک و کم‌حجم که بازدیدکننده را به مشتری تبدیل می‌کند.",
    "کیوآرکد با طرح برند تو، قابل چاپ روی هر رسانه‌ای.",
    "فروشگاه آنلاین با سبد خرید، درگاه پرداخت و پنل مدیریت ساده.",
    "اپ اندروید و iOS با طراحی اختصاصی برای برند تو.",
    "چت‌بات و دستیار هوشمند که ۲۴ ساعته به مشتری‌هایت جواب می‌دهد.",
    "اکانت و اشتراک CapCut Pro برای ادیت ویدیو بدون محدودیت.",
    "اکانت و شارژ GTA و دیگر بازی‌های محبوب، سریع و مطمئن."
  ];
  const faNum = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const spNo = document.getElementById("spNo");
  const spIc = document.getElementById("spIc");
  const spTitle = document.getElementById("spTitle");
  const spDesc = document.getElementById("spDesc");

  const movePill = () => {
    const active = rail.querySelector(".rail-btn.is-active");
    if (!active) return;
    const li = active.parentElement;
    pill.style.setProperty("--pill-y", li.offsetTop + "px");
    pill.style.setProperty("--pill-h", li.offsetHeight + "px");
  };

  let swapTimer = 0;
  const select = (i, focus = false) => {
    btns.forEach((b, j) => {
      const on = i === j;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    if (focus) btns[i].focus();
    movePill();
    panel.classList.add("swap");
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      spTitle.textContent = titles[i];
      spNo.textContent = faNum(i + 1) + " / " + faNum(titles.length);
      spIc.innerHTML = `<svg class="ic"><use href="#${icons[i]}"/></svg>`;
      spDesc.textContent = descs[i] || "";
      requestAnimationFrame(() => panel.classList.remove("swap"));
    }, 160);
  };

  btns.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const next = (i + (e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length;
      select(next, true);
    });
  });
  movePill();
  window.addEventListener("resize", movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);

  /* ---------- scroll reveal ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  /* ---------- PWA install ---------- */
  const strip = document.getElementById("installStrip");
  if (strip) {
    const instBtn = strip.querySelector("button");
    const instHint = strip.querySelector(".inst-hint");
    let deferredPrompt = null;
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      strip.hidden = false;
      instHint.hidden = false;
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      strip.hidden = false;
      instBtn.hidden = false;
    });
    instBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      strip.hidden = true;
    });
  }

  /* ---------- ambient music (generative, Web Audio) ---------- */
  const musicBtn = document.getElementById("musicBtn");
  if (musicBtn) {
    const playIc = musicBtn.querySelector(".ic-play");
    const pauseIc = musicBtn.querySelector(".ic-pause");
    const CHORDS = [
      [220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66],
      [174.61, 220.0, 261.63],
      [164.81, 207.65, 246.94]
    ];
    const PINGS = [659.26, 587.33, 523.25, 493.88, 440.0];
    let actx = null, master = null, chordTimer = null, pingTimer = null;
    let chordIndex = 0, playing = false, userMuted = false;

    function scheduleChord() {
      const t = actx.currentTime;
      const old = actx._voices || [];
      actx._voices = [];
      CHORDS[chordIndex % CHORDS.length].forEach((freq, i) => {
        const o = actx.createOscillator();
        o.type = i === 0 ? "triangle" : "sine";
        o.frequency.value = freq;
        o.detune.value = (i - 1) * 5;
        const g = actx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.14, t + 3.5);
        g.gain.linearRampToValueAtTime(0.1, t + 7.5);
        g.gain.linearRampToValueAtTime(0.0001, t + 12);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + 12.2);
        actx._voices.push(o);
      });
      old.forEach((o) => { try { o.stop(t + 12.4); } catch (e) {} });
      chordIndex++;
    }

    function schedulePing() {
      const t = actx.currentTime;
      const o = actx.createOscillator();
      o.type = "sine";
      o.frequency.value = PINGS[Math.floor(Math.random() * PINGS.length)] * 2;
      const g = actx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.035, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 1.7);
    }

    function startMusic() {
      if (playing) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      actx.resume();
      master = actx.createGain();
      master.gain.setValueAtTime(0.0001, actx.currentTime);
      const lp = actx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 1100; lp.Q.value = 0.4;
      master.connect(lp); lp.connect(actx.destination);
      const lfo = actx.createOscillator(); lfo.frequency.value = 0.06;
      const lfoGain = actx.createGain(); lfoGain.gain.value = 260;
      lfo.connect(lfoGain); lfoGain.connect(lp.frequency); lfo.start();
      master.gain.linearRampToValueAtTime(0.1, actx.currentTime + 2.5);
      scheduleChord();
      chordTimer = setInterval(scheduleChord, 9000);
      pingTimer = setInterval(schedulePing, 5200);
      playing = true;
      setIcon(true);
    }

    function stopMusic() {
      if (!playing) return;
      clearInterval(chordTimer); clearInterval(pingTimer);
      master.gain.linearRampToValueAtTime(0.0001, actx.currentTime + 0.8);
      const dead = actx;
      setTimeout(() => { dead.close().catch(() => {}); }, 1000);
      actx = null; master = null;
      playing = false;
      setIcon(false);
    }

    function setIcon(on) {
      playIc.hidden = on;
      pauseIc.hidden = !on;
      musicBtn.setAttribute("aria-pressed", String(on));
      musicBtn.classList.toggle("is-playing", on);
    }

    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (playing) { userMuted = true; stopMusic(); }
      else { userMuted = false; startMusic(); }
    });
    window.addEventListener("pointerdown", (e) => {
      if (!playing && !userMuted && !musicBtn.contains(e.target)) startMusic();
    });
  }

  /* ---------- service worker (PWA) ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
