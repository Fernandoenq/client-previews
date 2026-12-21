(() => {
  const FINISH_PALETTE = {
    "matte-black": { label: "Matte Black", fill: "#1B2024", stroke: "#0E1113" },
    "satin-brass": { label: "Satin Brushed Brass", fill: "#B58E4B", stroke: "#785923" },
    "brushed-nickel": { label: "Brushed Nickel", fill: "#9FA7AD", stroke: "#697177" },
    "polished-chrome": { label: "Polished Chrome", fill: "#CEDAE3", stroke: "#778896" },
  };

  const GLASS_SPECS = {
    "lowiron-12": {
      badge: '1/2" Ultra-Clear Low-Iron + ShowerGuard®',
      density: 6.6,
      paneFill: "rgba(229, 244, 250, 0.54)",
      edgeStroke: "#8EC3D8",
    },
    "lowiron-38": {
      badge: '3/8" Ultra-Clear Low-Iron + ShowerGuard®',
      density: 5.0,
      paneFill: "rgba(233, 246, 251, 0.48)",
      edgeStroke: "#9AC8DA",
    },
    "clear-12": {
      badge: '1/2" Heavy Standard Clear Tempered',
      density: 6.6,
      paneFill: "rgba(195, 228, 217, 0.54)",
      edgeStroke: "#4C8E7A",
    },
    "clear-38": {
      badge: '3/8" Standard Clear Tempered',
      density: 5.0,
      paneFill: "rgba(202, 232, 222, 0.48)",
      edgeStroke: "#5B9B87",
    },
  };

  const ARCH_META = {
    inline: {
      title: "Inline Frameless Hinged Elevation",
      note: "Inward/outward 180° swing allows residual water to drain inside the curb; stationary panel anchored with solid brass bevel clamps.",
    },
    corner: {
      title: "90° Corner Return Frameless Enclosure",
      note: "Front hinged door + inline fixed panel meeting a 90° mitered return panel with structural glass-to-glass corner clamps.",
    },
    steam: {
      title: "Floor-to-Ceiling Steam Enclosure w/ Pivoting Transom",
      note: "Full-height moisture-sealed perimeter with operable pivoting steam transom above the door leaf for controlled vapor vent.",
    },
    slider: {
      title: "Exposed-Roller Barn-Door Bypass Slider",
      note: "304 stainless overhead cylindrical roller bar with dual smooth-glide hangers, anti-jump pins, and center floor guide.",
    },
    wine: {
      title: "Climate-Sealed Glass Wine Cellar Front",
      note: "Clear polycarbonate perimeter thermal seals, sweep gasket, and hydraulic pivot hinges engineered to hold cellar preservation temperature.",
    },
  };

  const state = {
    arch: "inline",
    widthIn: 64,
    heightIn: 80,
    doorIn: 28,
    kneeIn: 0,
    glass: "lowiron-12",
    finish: "matte-black",
    gridscape: false,
  };

  const svg = document.getElementById("elevationSvg");
  const widthRange = document.getElementById("widthRange");
  const heightRange = document.getElementById("heightRange");
  const doorRange = document.getElementById("doorRange");
  const kneeSelect = document.getElementById("kneeSelect");
  const kneeWallBlock = document.getElementById("kneeWallBlock");
  const glassSelect = document.getElementById("glassSelect");
  const gridToggle = document.getElementById("gridToggle");

  const widthOut = document.getElementById("widthOut");
  const heightOut = document.getElementById("heightOut");
  const doorOut = document.getElementById("doorOut");

  const drawingTitle = document.getElementById("drawingTitle");
  const glassBadge = document.getElementById("glassBadge");
  const statArea = document.getElementById("statArea");
  const statDoorLbs = document.getElementById("statDoorLbs");
  const statTotalLbs = document.getElementById("statTotalLbs");
  const statHardware = document.getElementById("statHardware");
  const statSealNote = document.getElementById("statSealNote");

  function clampDoor() {
    const maxDoor = Math.min(36, state.widthIn - 10);
    const minDoor = Math.min(24, maxDoor);
    doorRange.max = String(Math.max(24, maxDoor));
    if (state.doorIn > maxDoor) {
      state.doorIn = Math.max(minDoor, maxDoor);
      doorRange.value = String(state.doorIn);
    }
  }

  function renderElevation() {
    clampDoor();

    const allowKnee = state.arch !== "slider" && state.arch !== "wine";
    kneeSelect.disabled = !allowKnee;
    kneeWallBlock.style.opacity = allowKnee ? "1" : "0.52";
    const activeKnee = allowKnee ? state.kneeIn : 0;

    widthOut.textContent = `${state.widthIn}"`;
    heightOut.textContent = `${state.heightIn}"`;
    doorOut.textContent = `${state.doorIn}"`;

    const gSpec = GLASS_SPECS[state.glass];
    const fSpec = FINISH_PALETTE[state.finish];
    const meta = ARCH_META[state.arch];

    drawingTitle.textContent = meta.title;
    glassBadge.textContent = gSpec.badge;
    statSealNote.textContent = meta.note;

    // Area & weight calculations
    const returnIn = state.arch === "corner" ? 34 : 0;
    const panelIn = Math.max(8, state.widthIn - state.doorIn);
    const doorSqFt = (state.doorIn * state.heightIn) / 144;
    const fixedHeightIn = Math.max(24, state.heightIn - activeKnee);
    const panelSqFt = (panelIn * fixedHeightIn) / 144;
    const returnSqFt = (returnIn * state.heightIn) / 144;
    const netSqFt = doorSqFt + panelSqFt + returnSqFt;

    const doorLbs = Math.round(doorSqFt * gSpec.density);
    const totalLbs = Math.round(netSqFt * gSpec.density);

    let hwText = "2 × Heavy-Duty Bevel Hinges + Clamps";
    if (state.arch === "slider") {
      hwText = "Overhead 304 Roller Bar + 4 Hangers";
    } else if (state.arch === "wine") {
      hwText = "Hydraulic Pivot Hinges + Thermal Seals";
    } else if (doorLbs >= 92 || state.doorIn >= 31 || state.heightIn >= 88) {
      hwText = "3 × Heavy-Duty Bevel Hinges + Clamps";
    }

    statArea.textContent = `${netSqFt.toFixed(1)} sq. ft.`;
    statDoorLbs.textContent = `${doorLbs} lbs`;
    statTotalLbs.textContent = `${totalLbs} lbs`;
    statHardware.textContent = hwText;

    // Draw SVG 1:20 Shop Elevation
    const stageW = 680;
    const stageH = 430;
    const maxDrawW = state.arch === "corner" ? 360 : 450;
    const maxDrawH = 290;
    const scale = Math.min(maxDrawW / state.widthIn, maxDrawH / state.heightIn);

    const drawW = state.widthIn * scale;
    const drawH = state.heightIn * scale;
    const doorW = state.doorIn * scale;
    const fixedW = drawW - doorW;
    const kneeH = activeKnee * scale;

    const startX = state.arch === "corner" ? (stageW - (drawW + 86)) / 2 : (stageW - drawW) / 2;
    const floorY = 354;
    const topY = floorY - drawH;

    const parts = [];

    // Subtle drafting grid
    parts.push(`
      <defs>
        <pattern id="draftGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5EEEE" stroke-width="1"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="${stageW}" height="${stageH}" fill="url(#draftGrid)"/>
    `);

    // Wine cellar bottle rack backdrop when wine mode active
    if (state.arch === "wine") {
      parts.push(`<rect x="${startX}" y="${topY}" width="${drawW}" height="${drawH}" fill="#EFE8DC"/>`);
      const cols = Math.max(3, Math.floor(drawW / 44));
      const rows = Math.max(5, Math.floor(drawH / 24));
      for (let c = 0; c < cols; c++) {
        const rx = startX + 18 + c * ((drawW - 36) / cols);
        parts.push(`<line x1="${rx}" y1="${topY + 14}" x2="${rx}" y2="${floorY - 14}" stroke="#C9B79C" stroke-width="1.4"/>`);
        for (let r = 0; r < rows; r++) {
          const ry = topY + 22 + r * ((drawH - 36) / rows);
          parts.push(`<rect x="${rx + 4}" y="${ry}" width="20" height="5" rx="2" fill="#7D5D3B" opacity="0.55"/>`);
        }
      }
    } else {
      // Subtle tile coursework behind shower glass
      parts.push(`<rect x="${startX}" y="${topY}" width="${drawW}" height="${drawH}" fill="#F3F7F7"/>`);
      for (let ty = topY + 28; ty < floorY; ty += 28) {
        parts.push(`<line x1="${startX}" y1="${ty}" x2="${startX + drawW}" y2="${ty}" stroke="#E0E9E9" stroke-width="1"/>`);
      }
    }

    // Surrounding masonry / tile jamb lines & threshold curb
    parts.push(`
      <line x1="${startX - 28}" y1="${floorY}" x2="${startX + drawW + (state.arch === "corner" ? 112 : 28)}" y2="${floorY}" stroke="#1F2D3A" stroke-width="2.5"/>
      <rect x="${startX}" y="${floorY}" width="${drawW}" height="9" fill="#DCE4E5" stroke="#8FA2A6" stroke-width="1"/>
      <line x1="${startX}" y1="${topY - 10}" x2="${startX}" y2="${floorY + 9}" stroke="#1F2D3A" stroke-width="2.5"/>
    `);

    if (state.arch !== "corner") {
      parts.push(`<line x1="${startX + drawW}" y1="${topY - 10}" x2="${startX + drawW}" y2="${floorY + 9}" stroke="#1F2D3A" stroke-width="2.5"/>`);
    }

    // Transom split if Steam mode
    const transomH = state.arch === "steam" ? Math.round(14 * scale) : 0;
    const doorTopY = topY + transomH;
    const doorDrawH = drawH - transomH;

    // Door leaf (left)
    parts.push(`
      <rect x="${startX + 1.5}" y="${doorTopY + 1.5}" width="${doorW - 3}" height="${doorDrawH - 3}"
        fill="${gSpec.paneFill}" stroke="${gSpec.edgeStroke}" stroke-width="2"/>
    `);

    // Steam pivoting transom above door
    if (state.arch === "steam") {
      parts.push(`
        <rect x="${startX + 1.5}" y="${topY + 1.5}" width="${doorW - 3}" height="${transomH - 3}"
          fill="${gSpec.paneFill}" stroke="${gSpec.edgeStroke}" stroke-width="2"/>
        <rect x="${startX + doorW / 2 - 7}" y="${topY + 1}" width="14" height="5" fill="${fSpec.fill}"/>
        <rect x="${startX + doorW / 2 - 7}" y="${doorTopY - 6}" width="14" height="5" fill="${fSpec.fill}"/>
      `);
    }

    // Stationary right panel (with optional knee-wall / bench notch)
    const panelX = startX + doorW;
    const panelBottomY = floorY - kneeH;
    if (kneeH > 0) {
      // Draw tiled knee wall / bench block
      parts.push(`
        <rect x="${panelX}" y="${panelBottomY}" width="${fixedW}" height="${kneeH}"
          fill="#E3E8E8" stroke="#6E8085" stroke-width="1.6"/>
        <text x="${panelX + fixedW / 2}" y="${panelBottomY + kneeH / 2 + 4}" text-anchor="middle"
          font-family="Funnel Sans, sans-serif" font-size="11" font-weight="600" fill="#465862">
          ${activeKnee}" Tiled Wall / Bench
        </text>
      `);
    }

    parts.push(`
      <rect x="${panelX + 1.5}" y="${topY + 1.5}" width="${fixedW - 3}" height="${panelBottomY - topY - 3}"
        fill="${gSpec.paneFill}" stroke="${gSpec.edgeStroke}" stroke-width="2"/>
    `);

    // Optional 90-degree return panel in isometric projection on right
    if (state.arch === "corner") {
      const isoDx = 76;
      const isoDy = -34;
      const rx0 = startX + drawW;
      parts.push(`
        <polygon points="${rx0},${topY} ${rx0 + isoDx},${topY + isoDy} ${rx0 + isoDx},${floorY + isoDy} ${rx0},${floorY}"
          fill="${gSpec.paneFill}" stroke="${gSpec.edgeStroke}" stroke-width="2"/>
        <line x1="${rx0}" y1="${floorY}" x2="${rx0 + isoDx}" y2="${floorY + isoDy}" stroke="#6E8085" stroke-width="2"/>
        <rect x="${rx0 - 4}" y="${topY + 26}" width="10" height="12" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
        <rect x="${rx0 - 4}" y="${floorY - 40}" width="10" height="12" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
      `);
    }

    // Optional Grid-Scape Muntin Pattern
    if (state.gridscape) {
      const mColor = fSpec.fill;
      const rows = 3;
      for (let r = 1; r < rows; r++) {
        const gy = doorTopY + (doorDrawH / rows) * r;
        parts.push(`<line x1="${startX + 2}" y1="${gy}" x2="${startX + doorW - 2}" y2="${gy}" stroke="${mColor}" stroke-width="2.4"/>`);
        if (gy < panelBottomY - 6) {
          parts.push(`<line x1="${panelX + 2}" y1="${gy}" x2="${panelX + fixedW - 2}" y2="${gy}" stroke="${mColor}" stroke-width="2.4"/>`);
        }
      }
      parts.push(`
        <rect x="${startX + 2}" y="${topY + 2}" width="${drawW - 4}" height="${drawH - 4}" fill="none" stroke="${mColor}" stroke-width="2.8"/>
        <line x1="${panelX}" y1="${topY + 2}" x2="${panelX}" y2="${floorY - 2}" stroke="${mColor}" stroke-width="2.8"/>
      `);
    }

    // Hardware details (Barn Slider vs Hinged / Wine)
    if (state.arch === "slider") {
      const barY = topY + 14;
      parts.push(`
        <rect x="${startX - 4}" y="${barY - 3}" width="${drawW + 8}" height="6" rx="2" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
        <circle cx="${startX + 28}" cy="${barY}" r="9" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1.5"/>
        <circle cx="${startX + doorW - 28}" cy="${barY}" r="9" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1.5"/>
        <rect x="${startX + 25}" y="${barY}" width="6" height="20" fill="${fSpec.fill}"/>
        <rect x="${startX + doorW - 31}" y="${barY}" width="6" height="20" fill="${fSpec.fill}"/>
      `);
    } else if (state.arch === "wine") {
      // Hydraulic top/bottom pivot hinges + polycarbonate thermal seal highlight
      parts.push(`
        <rect x="${startX + 2}" y="${topY + 2}" width="${drawW - 4}" height="${drawH - 4}" fill="none" stroke="#6BB6D2" stroke-dasharray="5 3" stroke-width="1.6"/>
        <rect x="${startX + 6}" y="${doorTopY + 2}" width="24" height="9" fill="${fSpec.fill}" stroke="${fSpec.stroke}"/>
        <rect x="${startX + 6}" y="${floorY - 11}" width="24" height="9" fill="${fSpec.fill}" stroke="${fSpec.stroke}"/>
      `);
    } else {
      // Wall-to-glass bevel hinges (2 or 3 depending on door mass)
      const hingeCount = (doorLbs >= 92 || state.doorIn >= 31 || state.heightIn >= 88) ? 3 : 2;
      const hingeOffsets = hingeCount === 3 ? [0.16, 0.5, 0.84] : [0.18, 0.82];
      hingeOffsets.forEach((pct) => {
        const hy = doorTopY + doorDrawH * pct - 7;
        parts.push(`<rect x="${startX - 2}" y="${hy}" width="16" height="14" rx="1.5" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>`);
      });
    }

    // Stationary panel bevel clamps
    parts.push(`
      <rect x="${panelX + fixedW * 0.62}" y="${panelBottomY - 10}" width="14" height="10" rx="1" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
      <rect x="${panelX + fixedW - 12}" y="${topY + 28}" width="12" height="13" rx="1" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
      <rect x="${panelX + fixedW - 12}" y="${panelBottomY - 38}" width="12" height="13" rx="1" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
    `);

    // Door pull handle (Back-to-back D-pull or Wine ladder pull)
    const handleX = startX + doorW - 22;
    const handleH = state.arch === "wine" ? Math.min(110, doorDrawH * 0.44) : 44;
    const handleY = doorTopY + doorDrawH * 0.52 - handleH / 2;
    parts.push(`
      <rect x="${handleX}" y="${handleY}" width="5.5" height="${handleH}" rx="2.5" fill="${fSpec.fill}" stroke="${fSpec.stroke}" stroke-width="1"/>
      <rect x="${handleX - 4}" y="${handleY + 6}" width="5" height="4" fill="${fSpec.fill}"/>
      <rect x="${handleX - 4}" y="${handleY + handleH - 10}" width="5" height="4" fill="${fSpec.fill}"/>
    `);

    // Architectural Dimension Callouts
    const dimColor = "#0F2942";
    // Top total opening dimension
    const dimTopY = topY - 24;
    parts.push(`
      <line x1="${startX}" y1="${dimTopY}" x2="${startX + drawW}" y2="${dimTopY}" stroke="${dimColor}" stroke-width="1.3"/>
      <line x1="${startX}" y1="${dimTopY - 5}" x2="${startX}" y2="${dimTopY + 5}" stroke="${dimColor}" stroke-width="1.3"/>
      <line x1="${startX + drawW}" y1="${dimTopY - 5}" x2="${startX + drawW}" y2="${dimTopY + 5}" stroke="${dimColor}" stroke-width="1.3"/>
      <rect x="${startX + drawW / 2 - 44}" y="${dimTopY - 11}" width="88" height="20" rx="3" fill="#F9FCFC"/>
      <text x="${startX + drawW / 2}" y="${dimTopY + 4}" text-anchor="middle" font-family="Funnel Sans, sans-serif" font-size="12" font-weight="700" fill="${dimColor}">
        ${state.widthIn}" Opening
      </text>
    `);

    // Left height dimension
    const dimLeftX = startX - 36;
    parts.push(`
      <line x1="${dimLeftX}" y1="${topY}" x2="${dimLeftX}" y2="${floorY}" stroke="${dimColor}" stroke-width="1.3"/>
      <line x1="${dimLeftX - 5}" y1="${topY}" x2="${dimLeftX + 5}" y2="${topY}" stroke="${dimColor}" stroke-width="1.3"/>
      <line x1="${dimLeftX - 5}" y1="${floorY}" x2="${dimLeftX + 5}" y2="${floorY}" stroke="${dimColor}" stroke-width="1.3"/>
      <text x="${dimLeftX - 8}" y="${topY + drawH / 2 + 4}" text-anchor="end" font-family="Funnel Sans, sans-serif" font-size="12" font-weight="700" fill="${dimColor}">
        ${state.heightIn}" H
      </text>
    `);

    // Bottom split dimensions (Door vs Fixed Panel)
    const dimBotY = floorY + 28;
    parts.push(`
      <line x1="${startX}" y1="${dimBotY}" x2="${startX + doorW}" y2="${dimBotY}" stroke="#4A5B68" stroke-width="1.2"/>
      <line x1="${panelX}" y1="${dimBotY}" x2="${startX + drawW}" y2="${dimBotY}" stroke="#4A5B68" stroke-width="1.2"/>
      <line x1="${startX}" y1="${dimBotY - 4}" x2="${startX}" y2="${dimBotY + 4}" stroke="#4A5B68" stroke-width="1.2"/>
      <line x1="${panelX}" y1="${dimBotY - 4}" x2="${panelX}" y2="${dimBotY + 4}" stroke="#4A5B68" stroke-width="1.2"/>
      <line x1="${startX + drawW}" y1="${dimBotY - 4}" x2="${startX + drawW}" y2="${dimBotY + 4}" stroke="#4A5B68" stroke-width="1.2"/>
      <text x="${startX + doorW / 2}" y="${dimBotY + 16}" text-anchor="middle" font-family="Funnel Sans, sans-serif" font-size="11.5" font-weight="600" fill="#4A5B68">
        ${state.doorIn}" Door
      </text>
      <text x="${panelX + fixedW / 2}" y="${dimBotY + 16}" text-anchor="middle" font-family="Funnel Sans, sans-serif" font-size="11.5" font-weight="600" fill="#4A5B68">
        ${panelIn}" Panel
      </text>
    `);

    if (state.arch === "corner") {
      parts.push(`
        <text x="${startX + drawW + 46}" y="${floorY - 4}" text-anchor="middle" font-family="Funnel Sans, sans-serif" font-size="11.5" font-weight="600" fill="#0F2942">
          34" Return (90°)
        </text>
      `);
    }

    svg.innerHTML = parts.join("");
  }

  // Bind Studio Events
  document.querySelectorAll(".arch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".arch-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-checked", "true");
      state.arch = btn.dataset.arch;
      if (state.arch === "wine" && state.heightIn < 88) {
        state.heightIn = 92;
        heightRange.value = "92";
      }
      renderElevation();
    });
  });

  widthRange.addEventListener("input", () => {
    state.widthIn = Number(widthRange.value);
    renderElevation();
  });

  heightRange.addEventListener("input", () => {
    state.heightIn = Number(heightRange.value);
    renderElevation();
  });

  doorRange.addEventListener("input", () => {
    state.doorIn = Number(doorRange.value);
    renderElevation();
  });

  kneeSelect.addEventListener("change", () => {
    state.kneeIn = Number(kneeSelect.value);
    renderElevation();
  });

  glassSelect.addEventListener("change", () => {
    state.glass = glassSelect.value;
    renderElevation();
  });

  document.querySelectorAll(".finish-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".finish-chip").forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-checked", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-checked", "true");
      state.finish = chip.dataset.finish;
      renderElevation();
    });
  });

  gridToggle.addEventListener("change", () => {
    state.gridscape = gridToggle.checked;
    renderElevation();
  });

  function buildTakeoffSummary() {
    const gSpec = GLASS_SPECS[state.glass].badge;
    const fSpec = FINISH_PALETTE[state.finish].label;
    const meta = ARCH_META[state.arch].title;
    const kneeNote = (state.arch !== "slider" && state.arch !== "wine" && state.kneeIn > 0)
      ? ` · ${state.kneeIn}" Bench/Knee-Wall Notch`
      : "";
    const gridNote = state.gridscape ? " · Grid-Scape Muntin Pattern" : "";
    return `${meta} — ${state.widthIn}" W × ${state.heightIn}" H (${state.doorIn}" door leaf${kneeNote}) · ${gSpec} · ${fSpec} hardware${gridNote} · Net Area ${statArea.textContent} (${statTotalLbs.textContent} total glass mass).`;
  }

  document.getElementById("attachSpecBtn").addEventListener("click", () => {
    const specBox = document.getElementById("projectSpec");
    specBox.value = buildTakeoffSummary();
    document.getElementById("consultation").scrollIntoView({ behavior: "smooth" });
    specBox.focus({ preventScroll: true });
  });

  document.getElementById("downloadSvgBtn").addEventListener("click", () => {
    const standalone = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 430" width="1360" height="860">${svg.innerHTML}</svg>`;
    const blob = new Blob([standalone], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `shower-doors-nashville-${state.arch}-${state.widthIn}x${state.heightIn}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Optical Clarity Comparator
  const OPTIC_MODES = {
    lowiron: {
      heading: "Ultra-Clear Low-Iron Edge Transmission",
      detail: "91%+ visible light transmission with neutral crystalline clarity—recommended for white Carrara marble, light porcelain slabs, and illuminated wine displays.",
      bg: "rgba(232, 248, 252, 0.22)",
      border: "#D9F2F5",
    },
    showerguard: {
      heading: "Guardian ShowerGuard® Ion-Beam Sealed Glass",
      detail: "Permanent factory ion-beam fusion seals microscopic pores against hard-water minerals, soap residue, and humidity corrosion—backed by Guardian's lifetime warranty.",
      bg: "rgba(222, 244, 255, 0.26)",
      border: "#9BD8F4",
    },
    standard: {
      heading: "Standard Clear Float Glass (Natural Iron Content)",
      detail: "Classic slight emerald-green tint visible through heavy 3/8\" and 1/2\" polished edges—pairs naturally with warm cedar, travertine, bronze, or dark slate tile.",
      bg: "rgba(92, 168, 136, 0.28)",
      border: "#4A9A7B",
    },
  };

  document.querySelectorAll(".optical-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".optical-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      const m = OPTIC_MODES[tab.dataset.optic];
      document.getElementById("specimenHeading").textContent = m.heading;
      document.getElementById("specimenDetail").textContent = m.detail;
      const ov = document.getElementById("specimenGlassOverlay");
      ov.style.backgroundColor = m.bg;
      ov.style.borderLeftColor = m.border;
    });
  });

  // Portfolio Category Filter
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".work-card").forEach((card) => {
        card.hidden = !(cat === "all" || card.dataset.cat === cat);
      });
    });
  });

  // Consultation Form -> Direct Corporate Email Handoff
  document.getElementById("measureForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim() || "Middle Tennessee Inquiry";
    const phone = document.getElementById("clientPhone").value.trim() || "Not provided";
    const email = document.getElementById("clientEmail").value.trim() || "Not provided";
    const city = document.getElementById("clientCity").value;
    const role = document.getElementById("clientRole").value;
    const tile = document.getElementById("tileStatus").value;
    const spec = document.getElementById("projectSpec").value.trim() || buildTakeoffSummary();

    const subject = `Laser Measure & Glass Specification — ${city} (${name})`;
    const body = [
      `Name: ${name}`,
      `Role: ${role}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${city}`,
      `Opening Status: ${tile}`,
      "",
      "2D Elevation & Project Specification:",
      spec,
    ].join("\n");

    const feedback = document.getElementById("formFeedback");
    feedback.hidden = false;
    feedback.textContent = "Opening your email client addressed to Shower Doors of Nashville (steve@showerdoorsofnashville.com) with your specification attached...";

    window.location.href = `mailto:steve@showerdoorsofnashville.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  renderElevation();
})();
