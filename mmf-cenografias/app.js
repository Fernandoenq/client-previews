(function () {
  const LAYOUTS = {
    esquina: {
      label: "Esquina (2 Lados Abertos)",
      height: "4,20 m",
      walls: { top: true, right: true, bottom: false, left: false },
      mezz: false
    },
    peninsula: {
      label: "Ponta de Ilha (3 Lados Abertos)",
      height: "4,50 m",
      walls: { top: true, right: false, bottom: false, left: false },
      mezz: false
    },
    ilha: {
      label: "Ilha Central 360° (4 Lados Abertos)",
      height: "4,80 m",
      walls: { top: false, right: false, bottom: false, left: false },
      mezz: false
    },
    mezanino: {
      label: "Mezanino Duplo VIP (2 Pavimentos)",
      height: "6,00 m",
      walls: { top: true, right: true, bottom: false, left: false },
      mezz: true
    }
  };

  let state = {
    layout: "esquina",
    w: 8,
    d: 6
  };

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  function renderCAD() {
    const lay = LAYOUTS[state.layout];
    const w = state.w;
    const d = state.d;
    const hasVip = document.getElementById("mod-vip").checked;
    const hasLed = document.getElementById("mod-led").checked;
    const hasTotem = document.getElementById("mod-totem").checked;
    const hasCopa = document.getElementById("mod-copa").checked;

    const floorArea = w * d;
    const mezzArea = lay.mezz ? Math.round(floorArea * 0.42) : 0;
    const totalArea = floorArea + mezzArea;

    // Electrical kVA calculation
    let kva = floorArea * 0.18;
    if (lay.mezz) kva += 6.5;
    if (hasVip) kva += 3.0; // AC split + lighting
    if (hasLed) kva += 4.5; // High-brightness LED cabinet array
    if (hasTotem) kva += 1.2;
    if (hasCopa) kva += 2.0; // Fridge + coffee machine

    const tablesCount = Math.max(2, Math.min(6, Math.floor(floorArea / 14)));
    const seats = tablesCount * 4 + (hasVip ? 6 : 0) + (lay.mezz ? 8 : 0);

    setText("val-fw", `${w} m`);
    setText("val-fd", `${d} m`);
    setText("cad-scale-tag", lay.mezz ? `ESCALA 1:50 · ${floorArea} + ${mezzArea} m² MEZ.` : `ESCALA 1:50 · ${floorArea} m²`);
    setText("cr-area", `${totalArea} m²`);
    setText("cr-height", lay.height);
    setText("cr-kva", `${kva.toFixed(1).replace(".", ",")} kVA`);
    setText("cr-seats", `${seats} lugares`);

    // Build detailed 1:50 Architectural Blueprint SVG (540 x 330)
    const maxBoxW = 370;
    const maxBoxH = 216;
    const pxPerM = Math.min(maxBoxW / w, maxBoxH / d);
    const bw = Math.round(w * pxPerM);
    const bh = Math.round(d * pxPerM);
    const bx = Math.round((540 - bw) / 2);
    const by = Math.round((310 - bh) / 2) + 6;

    let svg = `
      <defs>
        <pattern id="mezzHatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,135,77,0.32)" stroke-width="1.5" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="540" height="330" fill="#111316" />
    `;

    // Subtle CAD outer blueprint grid
    for (let gx = 20; gx < 540; gx += 20) {
      svg += `<line x1="${gx}" y1="0" x2="${gx}" y2="330" stroke="rgba(255,255,255,0.03)" stroke-width="1" />`;
    }
    for (let gy = 20; gy < 330; gy += 20) {
      svg += `<line x1="0" y1="${gy}" x2="540" y2="${gy}" stroke="rgba(255,255,255,0.03)" stroke-width="1" />`;
    }

    // Elevated platform base
    svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#191D23" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" />`;

    // 1m x 1m modular floor tiles inside stand
    for (let i = 1; i < w; i++) {
      const lx = Math.round(bx + i * pxPerM);
      svg += `<line x1="${lx}" y1="${by}" x2="${lx}" y2="${by + bh}" stroke="rgba(255,255,255,0.07)" stroke-width="1" />`;
    }
    for (let j = 1; j < d; j++) {
      const ly = Math.round(by + j * pxPerM);
      svg += `<line x1="${bx}" y1="${ly}" x2="${bx + bw}" y2="${ly}" stroke="rgba(255,255,255,0.07)" stroke-width="1" />`;
    }

    // Back / Side Copa & Depósito (top-right or center core for Ilha)
    let copaLeft = bx + bw - 4;
    if (hasCopa) {
      const cw = Math.max(46, Math.round(pxPerM * 1.85));
      const ch = Math.max(38, Math.round(pxPerM * 1.65));
      const cx = lay.walls.top ? (bx + bw - cw - 4) : Math.round(bx + (bw - cw) / 2);
      const cy = lay.walls.top ? (by + 4) : Math.round(by + (bh - ch) / 2);
      if (lay.walls.top) copaLeft = cx;
      svg += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="#232830" stroke="#9FA6B2" stroke-width="1.4" />`;
      // Architectural door swing arc
      svg += `<path d="M ${cx + 8} ${cy + ch} A 14 14 0 0 0 ${cx + 22} ${cy + ch + 14} L ${cx + 22} ${cy + ch}" fill="none" stroke="#9FA6B2" stroke-width="1" stroke-dasharray="2 2" />`;
      svg += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 3}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#D1D5DB" font-family="Public Sans, sans-serif">COPA / DEP.</text>`;
    }

    // Glazed VIP Meeting Room (top-left)
    let vipRight = bx + 4;
    if (hasVip) {
      const vw = Math.max(68, Math.round(bw * 0.31));
      const vh = Math.max(52, Math.round(bh * 0.42));
      const vx = bx + 4;
      const vy = by + 4;
      vipRight = vx + vw;
      svg += `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="rgba(56, 189, 248, 0.08)" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="5 3" />`;
      // Conference table inside VIP room
      const tw = Math.round(vw * 0.54);
      const th = Math.round(vh * 0.34);
      svg += `<rect x="${Math.round(vx + (vw - tw) / 2)}" y="${Math.round(vy + (vh - th) / 2) + 4}" width="${tw}" height="${th}" rx="3" fill="#2A323D" stroke="#93C5FD" stroke-width="1" />`;
      svg += `<text x="${vx + vw / 2}" y="${vy + 13}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#93C5FD" font-family="Public Sans, sans-serif">SALA VIP VIDRO</text>`;
    }

    // Double-Deck Mezzanine Slab Overlay + Staircase
    if (lay.mezz) {
      const mx = hasVip ? (vipRight + 6) : (bx + Math.round(bw * 0.26));
      const mw = Math.max(96, (bx + bw - 4) - mx);
      const mh = Math.round(bh * 0.44);
      const my = by + 4;
      svg += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="url(#mezzHatch)" stroke="#FF874D" stroke-width="1.6" />`;
      // Staircase treads on right
      const sx = mx + mw - 22;
      const sy = my + mh;
      svg += `<rect x="${sx}" y="${sy}" width="18" height="34" fill="#262B33" stroke="#FF874D" stroke-width="1.2" />`;
      for (let st = 5; st < 34; st += 6) {
        svg += `<line x1="${sx}" y1="${sy + st}" x2="${sx + 18}" y2="${sy + st}" stroke="#FF874D" stroke-width="1" />`;
      }
      svg += `<text x="${mx + mw / 2}" y="${my + mh - 7}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#FFAB80" font-family="Public Sans, sans-serif">LAJE MEZANINO +${mezzArea} m²</text>`;
    }

    // LED Video Wall Span (centered in available back span so it never collides with VIP or Copa)
    if (hasLed) {
      const spanStart = lay.walls.top ? (vipRight + 6) : (bx + Math.round(bw * 0.25));
      const spanEnd = lay.walls.top ? (copaLeft - 6) : (bx + Math.round(bw * 0.75));
      const avail = Math.max(54, spanEnd - spanStart);
      const lw = Math.min(116, Math.max(50, avail - 8));
      const lx = Math.round(spanStart + (avail - lw) / 2);
      const ly = lay.walls.top ? (by + 7) : (by + 16);
      svg += `<rect x="${lx}" y="${ly}" width="${lw}" height="6" rx="2" fill="#FF5D12" />`;
      svg += `<text x="${lx + lw / 2}" y="${ly + 17}" text-anchor="middle" font-size="8.3" font-weight="700" fill="#FF874D" font-family="Public Sans, sans-serif">PAINEL LED P2.6</text>`;
    }

    // B2B Round Meeting Tables in open lounge area
    const loungeY = Math.round(by + bh * 0.66);
    const showTables = Math.min(3, tablesCount);
    const startTx = Math.round(bx + bw * 0.24);
    const stepTx = showTables > 1 ? Math.round((bw * 0.52) / (showTables - 1)) : 0;
    for (let t = 0; t < showTables; t++) {
      const cx = showTables === 1 ? Math.round(bx + bw * 0.48) : (startTx + t * stepTx);
      svg += `<circle cx="${cx}" cy="${loungeY}" r="11" fill="#232830" stroke="#CBD5E1" stroke-width="1.2" />`;
      svg += `<circle cx="${cx - 15}" cy="${loungeY}" r="3" fill="#94A3B8" />`;
      svg += `<circle cx="${cx + 15}" cy="${loungeY}" r="3" fill="#94A3B8" />`;
      svg += `<circle cx="${cx}" cy="${loungeY - 15}" r="3" fill="#94A3B8" />`;
      svg += `<circle cx="${cx}" cy="${loungeY + 15}" r="3" fill="#94A3B8" />`;
    }

    // Front Reception Counter (Balcão)
    const recW = Math.min(76, Math.round(bw * 0.24));
    const recX = bx + 16;
    const recY = by + bh - 20;
    svg += `<rect x="${recX}" y="${recY}" width="${recW}" height="14" rx="2" fill="#ECE9E0" stroke="#151719" stroke-width="1" />`;
    svg += `<text x="${recX + recW / 2}" y="${recY + 10}" text-anchor="middle" font-size="7.8" font-weight="700" fill="#151719" font-family="Public Sans, sans-serif">RECEPÇÃO</text>`;

    // Interactive Touch 55" Totem Station
    if (hasTotem) {
      const tx = bx + bw - 48;
      const ty = by + bh - 24;
      svg += `<rect x="${tx}" y="${ty}" width="32" height="16" rx="3" fill="#FF5D12" stroke="#FFFFFF" stroke-width="1.2" />`;
      svg += `<text x="${tx + 16}" y="${ty + 11}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF" font-family="Public Sans, sans-serif">TOTEM</text>`;
    }

    // Structural Perimeter Walls (thick white architectural CAD bars on closed sides)
    if (lay.walls.top) {
      svg += `<rect x="${bx - 2}" y="${by - 4}" width="${bw + 4}" height="6" fill="#F3F1EC" />`;
    }
    if (lay.walls.right) {
      svg += `<rect x="${bx + bw - 2}" y="${by - 4}" width="6" height="${bh + 6}" fill="#F3F1EC" />`;
    }

    // Open Aisle Indicators ("RUA / CORREDOR ABERTO")
    svg += `<text x="${bx + bw / 2}" y="${by + bh + 18}" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#9FA6B2" font-family="Public Sans, sans-serif">▲ FRENTE ABERTA · CORREDOR PRINCIPAL (${w},00 m) ▲</text>`;
    if (!lay.walls.left) {
      svg += `<text x="${bx - 14}" y="${by + bh / 2}" text-anchor="middle" transform="rotate(-90 ${bx - 14} ${by + bh / 2})" font-size="8.8" font-weight="700" letter-spacing="1.2" fill="#9FA6B2" font-family="Public Sans, sans-serif">RUA LATERAL (${d},00 m)</text>`;
    }

    // Architectural Cota Dimension Lines (Top & Right)
    svg += `
      <line x1="${bx}" y1="${by - 16}" x2="${bx + bw}" y2="${by - 16}" stroke="#FF5D12" stroke-width="1.3" />
      <line x1="${bx}" y1="${by - 21}" x2="${bx}" y2="${by - 11}" stroke="#FF5D12" stroke-width="1.3" />
      <line x1="${bx + bw}" y1="${by - 21}" x2="${bx + bw}" y2="${by - 11}" stroke="#FF5D12" stroke-width="1.3" />
      <text x="${bx + bw / 2}" y="${by - 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FF874D" font-family="Public Sans, sans-serif">${w},00 m</text>

      <line x1="${bx + bw + 16}" y1="${by}" x2="${bx + bw + 16}" y2="${by + bh}" stroke="#FF5D12" stroke-width="1.3" />
      <line x1="${bx + bw + 11}" y1="${by}" x2="${bx + bw + 21}" y2="${by}" stroke="#FF5D12" stroke-width="1.3" />
      <line x1="${bx + bw + 11}" y1="${by + bh}" x2="${bx + bw + 21}" y2="${by + bh}" stroke="#FF5D12" stroke-width="1.3" />
      <text x="${bx + bw + 28}" y="${by + bh / 2 + 4}" font-size="10.5" font-weight="700" fill="#FF874D" font-family="Public Sans, sans-serif">${d},00 m</text>
    `;

    document.getElementById("cad-svg").innerHTML = svg;

    // Build structured WhatsApp briefing to +55 11 95944-0244
    const mods = [];
    if (hasVip) mods.push("Sala VIP Vidro");
    if (hasLed) mods.push("Painel LED");
    if (hasTotem) mods.push('Totem Touch 55" Interativo');
    if (hasCopa) mods.push("Copa/Depósito");

    const msg =
      `Olá Fernando e equipe da MMF Cenografias! Montei o briefing preliminar do nosso stand na Planta 1:50 do site:\n\n` +
      `• Configuração: ${lay.label}\n` +
      `• Medidas de Piso: ${w}m × ${d}m (${floorArea} m²${mezzArea ? ` + ${mezzArea} m² mezanino = ${totalArea} m²` : ""})\n` +
      `• Pé-Direito / Carga Est.: ${lay.height} · ~${kva.toFixed(1).replace(".", ",")} kVA\n` +
      `• Ambientes: ${mods.length ? mods.join(", ") : "Piso livre + Recepção"}\n\n` +
      `Gostaria de solicitar um estudo 3D e orçamento para nossa próxima feira.`;

    const waBtn = document.getElementById("btn-wa-cad");
    if (waBtn) {
      waBtn.href = "https://wa.me/5511959440244?text=" + encodeURIComponent(msg);
    }
  }

  document.querySelectorAll("#cfg-type .isl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cfg-type .isl-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.layout = btn.dataset.layout;
      renderCAD();
    });
  });

  const rfw = document.getElementById("range-fw");
  const rfd = document.getElementById("range-fd");
  if (rfw) rfw.addEventListener("input", () => { state.w = Number(rfw.value); renderCAD(); });
  if (rfd) rfd.addEventListener("input", () => { state.d = Number(rfd.value); renderCAD(); });

  ["mod-vip", "mod-led", "mod-totem", "mod-copa"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", renderCAD);
  });

  renderCAD();
})();
