/* script.js — partículas, reveal, sensibilidade, helpers */
(function () {
  "use strict";

  /* ---------- particles background (light) ---------- */
  function initParticles() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
    resize();
    window.addEventListener("resize", resize);

    const N = Math.max(40, Math.floor(window.innerWidth / 30));
    const particles = new Array(N).fill(0).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let p of particles) {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,210,240,0.06)";
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  /* ---------- reveal on scroll (data-reveal) ---------- */
  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.15 });
    items.forEach(el => io.observe(el));
  }

  /* ---------- fix content top padding so navbar doesn't cut ---------------- */
  function fixTopPadding() {
    const main = document.querySelector(".site-main");
    const nav = document.querySelector(".navbar");
    if (!main || !nav) return;
    const navH = nav.getBoundingClientRect().height || 74;
    main.style.paddingTop = `${navH + 20}px`;
  }

  /* ---------- Sensibilidade: fatores (20+) ---------- */
  const FATOR_SENS = {
    "CS2": 3.18, "Valorant": 1, "Fortnite": 2.4, "Apex Legends": 1.25,
    "Call of Duty: Warzone": 1.8, "Call of Duty: Modern Warfare": 1.8, "Overwatch 2": 0.9,
    "PUBG": 1.6, "Rainbow Six Siege": 12, "Escape from Tarkov": 0.85, "Destiny 2": 1.15,
    "Doom Eternal": 1.2, "Halo Infinite": 1.05, "Paladins": 1, "Quake Champions": 1.3,
    "Insurgency: Sandstorm": 1.1, "Gears 5": 1, "Hyperscape": 0.95, "Deep Rock Galactic": 1.2,
    "Overwatch": 1, "Battlefield 2042": 2.1, "Counter-Strike 1.6": 3.18, "Valorant Beta": 1
  };

  function populateSensitivitySelects() {
    const from = document.getElementById("gameFrom");
    const to = document.getElementById("gameTo");
    if (!from || !to) return;
    from.innerHTML = "";
    to.innerHTML = "";
    Object.keys(FATOR_SENS).forEach(name => {
      const o1 = new Option(name, name);
      const o2 = new Option(name, name);
      from.add(o1); to.add(o2);
    });
    // sensible defaults
    from.value = "CS2";
    to.value = "Valorant";
  }

  function calculateSensitivityUI() {
    const from = document.getElementById("gameFrom");
    const to = document.getElementById("gameTo");
    const inp = document.getElementById("sensInput");
    const out = document.getElementById("resultBox");
    if (!from || !to || !inp || !out) return;
    const s = parseFloat(inp.value);
    if (isNaN(s)) { out.innerHTML = `<div class="card">Insira uma sensibilidade válida.</div>`; return; }
    const base = s * FATOR_SENS[from.value];
    const converted = base / FATOR_SENS[to.value];
    out.innerHTML = `
      <h3>Resultado</h3>
      <p><strong>${from.value}</strong> → <strong>${to.value}</strong></p>
      <div style="font-size:1.2rem;color:var(--accent-2);margin-top:8px">${converted.toFixed(3)}</div>
    `;
  }

  /* ---------- wire sens page UI ---------- */
  function initSensitivityPage() {
    populateSensitivitySelects();
    const btn = document.getElementById("calcBtn");
    if (btn) btn.addEventListener("click", calculateSensitivityUI);
    const swap = document.getElementById("swapBtn");
    if (swap) swap.addEventListener("click", () => {
      const f = document.getElementById("gameFrom");
      const t = document.getElementById("gameTo");
      if (f && t) { const tmp = f.value; f.value = t.value; t.value = tmp; }
    });
  }

  /* ---------- init on DOM ready ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    fixTopPadding();
    initParticles();
    initReveal();
    initSensitivityPage();
    window.addEventListener("resize", fixTopPadding);
  });

  // export for inline usage if needed
  window.calculateSensitivityUI = calculateSensitivityUI;
})();
