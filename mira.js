/* mira.js — desenha crosshair e gera/copia código */
(function () {
  "use strict";

  function $id(id) { return document.getElementById(id); }

  document.addEventListener("DOMContentLoaded", () => {
    const preview = $id("previewBox");
    if (!preview) return; // página pode não conter editor

    const cor = $id("corMira");
    const esp = $id("espessura");
    const comp = $id("comprimento");
    const gap = $id("gap");
    const dot = $id("dot");
    const outline = $id("outline");
    const gerarBtn = $id("gerarBtn");
    const copiarBtn = $id("copiarBtn");
    const out = $id("codigoOutput");
    const jogo = $id("jogoMira");

    // helper: clear and draw centered lines
    function drawCrosshair() {
      preview.innerHTML = "";
      const color = cor ? cor.value : "#00ffae";
      const thickness = esp ? parseInt(esp.value, 10) : 2;
      const length = comp ? parseInt(comp.value, 10) : 18;
      const gapV = gap ? parseInt(gap.value, 10) : 6;
      const showDot = dot ? dot.checked : false;
      const showOutline = outline ? outline.checked : true;

      // create line element factory
      function makeLine(w, h, left, top, transform) {
        const el = document.createElement("div");
        el.className = "ch-line";
        el.style.width = w + "px";
        el.style.height = h + "px";
        el.style.left = left;
        el.style.top = top;
        if (transform) el.style.transform = transform;
        el.style.background = color;
        el.style.position = "absolute";
        el.style.borderRadius = "3px";
        if (showOutline) el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.6), 0 0 8px rgba(0,0,0,0.2)";
        return el;
      }

      const centerX = 50;
      const centerY = 50;

      // top line: centered horizontally, positioned above center by gap + length/2
      const topY = `calc(${centerY}% - ${gapV + length}px)`;
      const bottomY = `calc(${centerY}% + ${gapV}px)`;
      const leftX = `calc(${centerX}% - ${gapV + length}px)`;
      const rightX = `calc(${centerX}% + ${gapV}px)`;

      // Vertical lines (top & bottom)
      const vW = thickness;
      const vH = length;
      const topLine = makeLine(vW, vH, `calc(50% - ${thickness/2}px)`, topY, "");
      const bottomLine = makeLine(vW, vH, `calc(50% - ${thickness/2}px)`, bottomY, "");

      // Horizontal lines (left & right) — rotate by 90deg or swap dims
      const hW = length;
      const hH = thickness;
      const leftLine = makeLine(hW, hH, leftX, `calc(50% - ${thickness/2}px)`, "");
      const rightLine = makeLine(hW, hH, rightX, `calc(50% - ${thickness/2}px)`, "");

      preview.appendChild(topLine);
      preview.appendChild(bottomLine);
      preview.appendChild(leftLine);
      preview.appendChild(rightLine);

      if (showDot) {
        const dotSize = Math.max(2, thickness + 2);
        const d = document.createElement("div");
        d.style.width = dotSize + "px";
        d.style.height = dotSize + "px";
        d.style.background = color;
        d.style.position = "absolute";
        d.style.left = "50%";
        d.style.top = "50%";
        d.style.transform = "translate(-50%,-50%)";
        d.style.borderRadius = "50%";
        if (showOutline) d.style.boxShadow = "0 4px 20px rgba(0,0,0,0.6)";
        preview.appendChild(d);
      }
    }

    // wire inputs
    [cor, esp, comp, gap, dot, outline].forEach(el => {
      if (!el) return;
      el.addEventListener("input", drawCrosshair);
      el.addEventListener("change", drawCrosshair);
    });

    // initial draw
    drawCrosshair();

    // generate code
    function gerarCodigo() {
      const color = cor ? cor.value : "#00ffae";
      const thickness = esp ? esp.value : "2";
      const length = comp ? comp.value : "18";
      const gapV = gap ? gap.value : "6";
      const dotOn = dot && dot.checked ? 1 : 0;
      const outlineOn = outline && outline.checked ? 1 : 0;
      const target = jogo ? jogo.value : "cs2";
      let code = "";
      if (target.toLowerCase().includes("cs2")) {
        code = `// CS2 (exemplo informativo)\ncl_crosshair_thickness ${thickness}\ncl_crosshair_size ${length}\ncl_crosshair_gap ${gapV}\ncl_crosshair_dot ${dotOn}\ncl_crosshair_drawoutline ${outlineOn}\n// cor hex: ${color}`;
      } else if (target.toLowerCase().includes("valorant")) {
        code = `// Valorant (informativo)\nColor: ${color}\nThickness: ${thickness}\nLength: ${length}\nGap: ${gapV}\nDot: ${dotOn}`;
      } else {
        code = `// Crosshair for ${target}\nColor: ${color}\nThickness: ${thickness}\nLength: ${length}\nGap: ${gapV}\nDot: ${dotOn}`;
      }
      out.textContent = code;
    }

    // copy code
    function copiarCodigo() {
      const txt = out.textContent || "";
      if (!txt) { alert("Gere o código antes de copiar."); return; }
      navigator.clipboard.writeText(txt).then(() => {
        const prev = copiarBtn.textContent;
        copiarBtn.textContent = "Copiado!";
        setTimeout(() => { copiarBtn.textContent = prev; }, 1200);
      }).catch(() => alert("Falha ao copiar."));
    }

    // wire buttons
    if (gerarBtn) gerarBtn.addEventListener("click", gerarCodigo);
    if (copiarBtn) copiarBtn.addEventListener("click", copiarCodigo);

    // expose functions (optional)
    window.gerarCodigoMira = gerarCodigo;
    window.copiarCodigo = copiarCodigo;
  });
})();
