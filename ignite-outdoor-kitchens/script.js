(() => {
  const FINISHES = {
    matte: { label: "Matte-Black Powder + Waterfall Stone", counter: "#2B2D30", stone: "#ECEAE4", tube: "#555A60" },
    limestone: { label: "Texas Limestone + Leathered Granite", counter: "#D8CFB8", stone: "#3B3A38", tube: "#7A7366" },
    stucco: { label: "Crisp White Stucco + Honed Slab", counter: "#F2F0EB", stone: "#DCD9D0", tube: "#8C8982" },
  };

  const GRILLS = {
    "36-hestan": { label: '36" Hestan / Coyote', wFt: 3.0 },
    "42-lynx": { label: '42" Lynx / Hestan Pro', wFt: 3.5 },
    "32-blaze": { label: '32" Blaze 304SS', wFt: 2.67 },
  };

  const SHAPES = {
    lshape: "L-Shape Welded-Aluminum Island + Bar Return",
    straight: "Straight-Run Welded-Aluminum Chef Wall",
    galley: "Dual-Island Galley (Cooking Wall + Waterfall Bar)",
    ushape: "U-Shape Pavilion Culinary & Bar Suite",
  };

  const state = {
    shape: "lshape",
    runFt: 12,
    retFt: 8,
    grill: "36-hestan",
    module: "pizza",
    overhangIn: 12,
    finish: "matte",
    cover: true,
  };

  const svg = document.getElementById("islandSvg");
  const runRange = document.getElementById("runRange");
  const retRange = document.getElementById("retRange");
  const returnBlock = document.getElementById("returnBlock");
  const grillSelect = document.getElementById("grillSelect");
  const moduleSelect = document.getElementById("moduleSelect");
  const barSelect = document.getElementById("barSelect");
  const finishSelect = document.getElementById("finishSelect");
  const coverToggle = document.getElementById("coverToggle");

  const runOut = document.getElementById("runOut");
  const retOut = document.getElementById("retOut");
  const bpHeading = document.getElementById("bpHeading");
  const finishBadge = document.getElementById("finishBadge");
  const statSqFt = document.getElementById("statSqFt");
  const statStools = document.getElementById("statStools");
  const statSlab = document.getElementById("statSlab");
  const statUtils = document.getElementById("statUtils");

  function renderIsland() {
    runOut.textContent = `${state.runFt}\u2032`;
    retOut.textContent = `${state.retFt}\u2032`;

    const hasReturn = state.shape !== "straight";
    retRange.disabled = !hasReturn;
    returnBlock.style.opacity = hasReturn ? "1" : "0.48";

    const fin = FINISHES[state.finish];
    const gr = GRILLS[state.grill];
    bpHeading.textContent = `${SHAPES[state.shape]} (1:24 Plan)`;
    finishBadge.textContent = fin.label;

    const baseDepthFt = 2.5; // 30" welded aluminum base
    const barDepthFt = state.overhangIn === 12 ? 3.5 : 2.5; // 42" with 12" overhang

    let counterSqFt = state.runFt * (state.shape === "straight" ? barDepthFt : baseDepthFt);
    let barLenFt = state.shape === "straight" ? state.runFt : state.retFt;

    if (state.shape === "lshape") {
      counterSqFt += Math.max(2, state.retFt - baseDepthFt) * barDepthFt;
    } else if (state.shape === "galley") {
      counterSqFt += state.retFt * barDepthFt;
    } else if (state.shape === "ushape") {
      counterSqFt += Math.max(2, state.retFt - baseDepthFt) * baseDepthFt + Math.max(2, state.retFt - baseDepthFt) * barDepthFt;
    }

    const stools = state.overhangIn === 12 ? Math.max(2, Math.floor(barLenFt / 2)) : 0;
    const slabWFt = state.runFt + 4;
    const slabDFt = state.shape === "straight"
      ? Math.ceil(barDepthFt + 5)
      : state.shape === "galley"
      ? Math.ceil(baseDepthFt + 4 + barDepthFt + 3)
      : Math.ceil(state.retFt + 5);

    statSqFt.textContent = `${counterSqFt.toFixed(1)} sq. ft.`;
    statStools.textContent = stools > 0 ? `${stools} Stools (24" O.C.)` : "Flush Counter (0)";
    statSlab.textContent = `${slabWFt}\u2032 × ${slabDFt}\u2032 Min.`;
    statUtils.textContent = state.module === "dualcold"
      ? "Gas + Water/Drain + 2×20A"
      : "Gas Stub + Dual 20A GFCI";

    // Draw 1:24 Top-Down Architectural Plan
    const W = 680;
    const H = 420;
    const pxPerFt = Math.min(34, 420 / Math.max(state.runFt + 4, 14), 270 / Math.max(slabDFt, 10));

    const runPx = state.runFt * pxPerFt;
    const retPx = state.retFt * pxPerFt;
    const baseD = baseDepthFt * pxPerFt;
    const barD = barDepthFt * pxPerFt;

    const totalDrawH = state.shape === "straight"
      ? barD
      : state.shape === "galley"
      ? baseD + 3.8 * pxPerFt + barD
      : retPx;

    const x0 = (W - runPx) / 2;
    const y0 = (H - totalDrawH) / 2 - 6;

    const parts = [];
    parts.push(`
      <defs>
        <pattern id="patioGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#EBE7DE" stroke-width="1"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#patioGrid)"/>
    `);

    // Optional Overhead Patio Cover / Pergola Roof Drip-Line + Posts + Ceiling Fan
    if (state.cover) {
      const padX = 36;
      const padY = 28;
      const cx0 = x0 - padX;
      const cy0 = y0 - padY;
      const cw = runPx + padX * 2;
      const ch = totalDrawH + padY * 2 + (state.overhangIn === 12 ? 18 : 0);

      parts.push(`
        <rect x="${cx0}" y="${cy0}" width="${cw}" height="${ch}" fill="rgba(78, 88, 66, 0.05)" stroke="#4E5842" stroke-width="1.8" stroke-dasharray="7 4"/>
        <text x="${cx0 + 10}" y="${cy0 + 15}" font-family="Hanken Grotesk, sans-serif" font-size="10.5" font-weight="700" fill="#4E5842">
          Overhead Patio Cover / Pergola Roof Line
        </text>
      `);
      // 4 structural 6x6 posts
      for (const [px, py] of [[cx0, cy0], [cx0 + cw - 10, cy0], [cx0, cy0 + ch - 10], [cx0 + cw - 10, cy0 + ch - 10]]) {
        parts.push(`<rect x="${px}" y="${py}" width="10" height="10" fill="#18191B"/>`);
      }
      // Subtle ceiling fan symbol in center
      const fx = cx0 + cw / 2;
      const fy = cy0 + ch / 2 + 12;
      parts.push(`
        <circle cx="${fx}" cy="${fy}" r="22" fill="none" stroke="#B9B2A3" stroke-dasharray="3 3" stroke-width="1.2"/>
        <circle cx="${fx}" cy="${fy}" r="3.5" fill="#8E887B"/>
      `);
    }

    // Helper to draw welded aluminum tube sub-frame lines inside an island rect
    function drawIslandBox(ix, iy, iw, ih, isBarHorizontal, isBarRight) {
      parts.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${fin.stone}" stroke="#18191B" stroke-width="2.2"/>`);
      // Internal 2x2 welded aluminum cross-tubes (dashed blueprint lines)
      const step = 1.5 * pxPerFt;
      if (iw >= ih) {
        for (let tx = ix + step; tx < ix + iw - 6; tx += step) {
          parts.push(`<line x1="${tx}" y1="${iy + 3}" x2="${tx}" y2="${iy + ih - 3}" stroke="${fin.tube}" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>`);
        }
      } else {
        for (let ty = iy + step; ty < iy + ih - 6; ty += step) {
          parts.push(`<line x1="${ix + 3}" y1="${ty}" x2="${ix + iw - 3}" y2="${ty}" stroke="${fin.tube}" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>`);
        }
      }
      if (isBarHorizontal && state.overhangIn === 12) {
        const ledgeY = iy + ih - (1.0 * pxPerFt);
        parts.push(`<line x1="${ix + 2}" y1="${ledgeY}" x2="${ix + iw - 2}" y2="${ledgeY}" stroke="#C84324" stroke-width="1.3" stroke-dasharray="4 3"/>`);
      }
      if (isBarRight && state.overhangIn === 12) {
        const ledgeX = ix + iw - (1.0 * pxPerFt);
        parts.push(`<line x1="${ledgeX}" y1="${iy + 2}" x2="${ledgeX}" y2="${iy + ih - 2}" stroke="#C84324" stroke-width="1.3" stroke-dasharray="4 3"/>`);
      }
    }

    // Draw Island Geometry + Barstools
    if (state.shape === "straight") {
      drawIslandBox(x0, y0, runPx, barD, true, false);
      if (stools > 0) {
        for (let s = 0; s < stools; s++) {
          const sx = x0 + (runPx / (stools + 1)) * (s + 1);
          parts.push(`<circle cx="${sx}" cy="${y0 + barD + 13}" r="9" fill="#FFFFFF" stroke="#18191B" stroke-width="1.8"/>`);
        }
      }
    } else if (state.shape === "lshape") {
      drawIslandBox(x0, y0, runPx, baseD, false, false);
      const retX = x0 + runPx - barD;
      drawIslandBox(retX, y0 + baseD, barD, retPx - baseD, false, true);
      if (stools > 0) {
        const availH = retPx - baseD;
        for (let s = 0; s < stools; s++) {
          const sy = y0 + baseD + (availH / (stools + 1)) * (s + 1);
          parts.push(`<circle cx="${retX + barD + 13}" cy="${sy}" r="9" fill="#FFFFFF" stroke="#18191B" stroke-width="1.8"/>`);
        }
      }
    } else if (state.shape === "galley") {
      drawIslandBox(x0, y0, runPx, baseD, false, false);
      const barW = Math.min(runPx, retPx);
      const barX = x0 + (runPx - barW) / 2;
      const barY = y0 + baseD + 3.8 * pxPerFt;
      drawIslandBox(barX, barY, barW, barD, true, false);
      parts.push(`
        <text x="${W / 2}" y="${y0 + baseD + 2.1 * pxPerFt}" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="10.5" font-weight="700" fill="#52514C">
          46" Chef Aisle Clearance
        </text>
      `);
      if (stools > 0) {
        for (let s = 0; s < stools; s++) {
          const sx = barX + (barW / (stools + 1)) * (s + 1);
          parts.push(`<circle cx="${sx}" cy="${barY + barD + 13}" r="9" fill="#FFFFFF" stroke="#18191B" stroke-width="1.8"/>`);
        }
      }
    } else if (state.shape === "ushape") {
      drawIslandBox(x0, y0, runPx, baseD, false, false);
      drawIslandBox(x0, y0 + baseD, baseD, retPx - baseD, false, false);
      const rightX = x0 + runPx - barD;
      drawIslandBox(rightX, y0 + baseD, barD, retPx - baseD, false, true);
      if (stools > 0) {
        const availH = retPx - baseD;
        for (let s = 0; s < stools; s++) {
          const sy = y0 + baseD + (availH / (stools + 1)) * (s + 1);
          parts.push(`<circle cx="${rightX + barD + 13}" cy="${sy}" r="9" fill="#FFFFFF" stroke="#18191B" stroke-width="1.8"/>`);
        }
      }
    }

    // Draw Built-In 304SS Grill Cutout on Primary Run
    const grillW = gr.wFt * pxPerFt;
    const grillH = baseD * 0.64;
    const gx = x0 + runPx * 0.43 - grillW / 2;
    const gy = y0 + 5;
    parts.push(`
      <rect x="${gx}" y="${gy}" width="${grillW}" height="${grillH}" rx="2" fill="#D5D8DC" stroke="#18191B" stroke-width="1.8"/>
    `);
    for (let lx = gx + 6; lx < gx + grillW - 4; lx += 6) {
      parts.push(`<line x1="${lx}" y1="${gy + 4}" x2="${lx}" y2="${gy + grillH - 4}" stroke="#5C6268" stroke-width="1.2"/>`);
    }
    const gLabelY = y0 + baseD + 14;
    parts.push(`
      <rect x="${gx + grillW / 2 - 52}" y="${gLabelY - 10}" width="104" height="14" rx="3" fill="#FAF9F6" opacity="0.95"/>
      <text x="${gx + grillW / 2}" y="${gLabelY}" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="9.5" font-weight="700" fill="#C84324">
        ${gr.label}
      </text>
    `);

    // Draw Secondary Live-Fire / Cold Module
    const modX = x0 + runPx * 0.78;
    if (state.module === "pizza") {
      const rOven = Math.min(baseD * 0.4, 22);
      parts.push(`
        <path d="M ${modX - rOven} ${y0 + baseD - 6} A ${rOven} ${rOven} 0 1 1 ${modX + rOven} ${y0 + baseD - 6} Z"
          fill="#C84324" stroke="#18191B" stroke-width="1.6"/>
        <text x="${modX}" y="${y0 + baseD - 9}" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">
          PIZZA
        </text>
      `);
    } else if (state.module === "kamado") {
      const rKam = Math.min(baseD * 0.34, 17);
      parts.push(`
        <circle cx="${modX}" cy="${y0 + baseD / 2}" r="${rKam}" fill="#4E5842" stroke="#18191B" stroke-width="1.8"/>
        <circle cx="${modX}" cy="${y0 + baseD / 2}" r="4" fill="#18191B"/>
      `);
    } else {
      parts.push(`
        <rect x="${modX - 18}" y="${y0 + 7}" width="32" height="${baseD * 0.56}" rx="2" fill="#E4E9EC" stroke="#18191B" stroke-width="1.5"/>
        <circle cx="${modX - 2}" cy="${y0 + 7 + baseD * 0.28}" r="3" fill="#5C6268"/>
      `);
    }

    // Undercounter 24" Outdoor Fridge callout on left side of primary run
    const fridgeInk = state.finish === "limestone" ? "#F6F3EC" : "#52514C";
    const fridgeStroke = state.finish === "limestone" ? "#D8CFB8" : "#5C6268";
    parts.push(`
      <rect x="${x0 + 10}" y="${y0 + 6}" width="${Math.min(2.0 * pxPerFt, gx - x0 - 14)}" height="${baseD - 12}"
        fill="none" stroke="${fridgeStroke}" stroke-dasharray="3 2" stroke-width="1.3"/>
      <text x="${x0 + 14}" y="${y0 + baseD / 2 + 3}" font-family="Hanken Grotesk, sans-serif" font-size="8.5" font-weight="700" fill="${fridgeInk}">
        24" FRIDGE
      </text>
    `);

    // Top & Left Dimension Callouts
    const dimTopY = (state.cover ? y0 - 38 : y0 - 16);
    parts.push(`
      <line x1="${x0}" y1="${dimTopY}" x2="${x0 + runPx}" y2="${dimTopY}" stroke="#18191B" stroke-width="1.3"/>
      <line x1="${x0}" y1="${dimTopY - 4}" x2="${x0}" y2="${dimTopY + 4}" stroke="#18191B" stroke-width="1.3"/>
      <line x1="${x0 + runPx}" y1="${dimTopY - 4}" x2="${x0 + runPx}" y2="${dimTopY + 4}" stroke="#18191B" stroke-width="1.3"/>
      <rect x="${x0 + runPx / 2 - 48}" y="${dimTopY - 9}" width="96" height="17" fill="#FAF9F6"/>
      <text x="${x0 + runPx / 2}" y="${dimTopY + 4}" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="11.5" font-weight="700" fill="#18191B">
        ${state.runFt}\u2032-0" Run
      </text>
    `);

    if (hasReturn && state.shape !== "galley") {
      const dimLeftX = (state.cover ? x0 - 46 : x0 - 20);
      parts.push(`
        <line x1="${dimLeftX}" y1="${y0}" x2="${dimLeftX}" y2="${y0 + retPx}" stroke="#18191B" stroke-width="1.3"/>
        <line x1="${dimLeftX - 4}" y1="${y0}" x2="${dimLeftX + 4}" y2="${y0}" stroke="#18191B" stroke-width="1.3"/>
        <line x1="${dimLeftX - 4}" y1="${y0 + retPx}" x2="${dimLeftX + 4}" y2="${y0 + retPx}" stroke="#18191B" stroke-width="1.3"/>
        <text x="${dimLeftX - 7}" y="${y0 + retPx / 2 + 4}" text-anchor="end" font-family="Hanken Grotesk, sans-serif" font-size="11.5" font-weight="700" fill="#18191B">
          ${state.retFt}\u2032-0"
        </text>
      `);
    }

    svg.innerHTML = parts.join("");
  }

  // Controls binding
  document.querySelectorAll(".shape-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".shape-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-checked", "true");
      state.shape = btn.dataset.shape;
      renderIsland();
    });
  });

  runRange.addEventListener("input", () => {
    state.runFt = Number(runRange.value);
    renderIsland();
  });
  retRange.addEventListener("input", () => {
    state.retFt = Number(retRange.value);
    renderIsland();
  });
  grillSelect.addEventListener("change", () => {
    state.grill = grillSelect.value;
    renderIsland();
  });
  moduleSelect.addEventListener("change", () => {
    state.module = moduleSelect.value;
    renderIsland();
  });
  barSelect.addEventListener("change", () => {
    state.overhangIn = Number(barSelect.value);
    renderIsland();
  });
  finishSelect.addEventListener("change", () => {
    state.finish = finishSelect.value;
    renderIsland();
  });
  coverToggle.addEventListener("change", () => {
    state.cover = coverToggle.checked;
    renderIsland();
  });

  function buildSpecSummary() {
    const gr = GRILLS[state.grill].label;
    const modTxt = moduleSelect.options[moduleSelect.selectedIndex].textContent.trim();
    const fin = FINISHES[state.finish].label;
    const retTxt = state.shape === "straight" ? "" : ` × ${state.retFt}' return/bar`;
    const covTxt = state.cover ? " · Matching Overhead Patio Cover / Pergola" : "";
    return `${SHAPES[state.shape]} — ${state.runFt}' primary run${retTxt} (${statSqFt.textContent} counter, ${statStools.textContent}) · ${gr} + ${modTxt} · ${fin}${covTxt} · Min. slab ${statSlab.textContent}.`;
  }

  document.getElementById("attachLayoutBtn").addEventListener("click", () => {
    const box = document.getElementById("qSpec");
    box.value = buildSpecSummary();
    document.getElementById("estimate").scrollIntoView({ behavior: "smooth" });
    box.focus({ preventScroll: true });
  });

  document.getElementById("downloadLayoutBtn").addEventListener("click", () => {
    const raw = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 420" width="1360" height="840">${svg.innerHTML}</svg>`;
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = `ignite-outdoor-kitchen-${state.shape}-${state.runFt}ft.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(u);
  });

  // Portfolio Filter
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".work-card").forEach((c) => {
        c.hidden = !(cat === "all" || c.dataset.cat === cat);
      });
    });
  });

  // Quote Form -> luke@igniteoutdoorkitchens.com
  document.getElementById("igniteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("qName").value.trim() || "Austin Outdoor Kitchen Inquiry";
    const phone = document.getElementById("qPhone").value.trim() || "Not provided";
    const email = document.getElementById("qEmail").value.trim() || "Not provided";
    const area = document.getElementById("qArea").value;
    const spec = document.getElementById("qSpec").value.trim() || buildSpecSummary();

    const subject = `Outdoor Kitchen / Patio Cover Estimate — ${area} (${name})`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${area}`,
      "",
      "2D Island Footprint & Project Notes:",
      spec,
    ].join("\n");

    const fb = document.getElementById("quoteFeedback");
    fb.hidden = false;
    fb.textContent = "Opening your email client addressed directly to Luke Campbell (luke@igniteoutdoorkitchens.com)...";

    window.location.href = `mailto:luke@igniteoutdoorkitchens.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  renderIsland();
})();
