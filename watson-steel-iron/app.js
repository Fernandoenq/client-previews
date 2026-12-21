(function () {
  'use strict';

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      workCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.hidden = target !== 'all' && cat !== target;
      });
    });
  });

  // Division quick-select links
  const projectScopeSelect = document.getElementById('projectScope');
  document.querySelectorAll('[data-division]').forEach((link) => {
    link.addEventListener('click', () => {
      if (projectScopeSelect) {
        projectScopeSelect.value = 'Commercial Structural Steel & Erection';
      }
    });
  });

  // Legal Modal
  const legalDialog = document.getElementById('legalDialog');
  const openPrivacyInline = document.getElementById('openPrivacyInline');
  const openPrivacyFooter = document.getElementById('openPrivacyFooter');
  const closeLegalBtn = document.getElementById('closeLegalBtn');

  function openDialog() {
    if (legalDialog && typeof legalDialog.showModal === 'function') {
      legalDialog.showModal();
    }
  }
  if (openPrivacyInline) openPrivacyInline.addEventListener('click', openDialog);
  if (openPrivacyFooter) openPrivacyFooter.addEventListener('click', openDialog);
  if (closeLegalBtn && legalDialog) {
    closeLegalBtn.addEventListener('click', () => legalDialog.close());
    legalDialog.addEventListener('click', (e) => {
      if (e.target === legalDialog) legalDialog.close();
    });
  }

  // 2D Gate, Guardrail & Steel Stair Elevation Studio
  const state = {
    mode: 'gate', // 'gate' | 'rail' | 'stair'
    spanFt: 14,
    heightIn: 72,
    arch: 'bell',
    monogram: 'W',
    finials: true,
    infill: 'pickets',
    code: 'irc36',
    stringer: 'mc12',
    treadWidth: '44',
    finish: 'black',
    currentSummary: ''
  };

  const modeTabs = document.querySelectorAll('.mode-tab');
  const spanRange = document.getElementById('spanRange');
  const spanLabel = document.getElementById('spanLabel');
  const spanOutput = document.getElementById('spanOutput');
  const heightRange = document.getElementById('heightRange');
  const heightLabel = document.getElementById('heightLabel');
  const heightOutput = document.getElementById('heightOutput');

  const gateOptions = document.getElementById('gateOptions');
  const railOptions = document.getElementById('railOptions');
  const stairOptions = document.getElementById('stairOptions');

  const archSelect = document.getElementById('archSelect');
  const monogramInput = document.getElementById('monogramInput');
  const finialsToggle = document.getElementById('finialsToggle');
  const infillSelect = document.getElementById('infillSelect');
  const codeSelect = document.getElementById('codeSelect');
  const stringerSelect = document.getElementById('stringerSelect');
  const treadWidthSelect = document.getElementById('treadWidthSelect');
  const finishSelect = document.getElementById('finishSelect');

  const specFraming = document.getElementById('specFraming');
  const specCode = document.getElementById('specCode');
  const specMembers = document.getElementById('specMembers');
  const specMass = document.getElementById('specMass');
  const sheetTitle = document.getElementById('sheetTitle');
  const elevationSvg = document.getElementById('elevationSvg');

  function formatFtIn(feetDecimal) {
    const totalIn = Math.round(feetDecimal * 12);
    const ft = Math.floor(totalIn / 12);
    const inch = totalIn % 12;
    return ft + ' ft ' + inch + ' in';
  }

  function getStrokePalette() {
    if (state.finish === 'bronze') {
      return { metal: '#D4B48C', accent: '#E5873A', label: 'Statuary Bronze Powder-Coat' };
    }
    if (state.finish === 'primer') {
      return { metal: '#E07A68', accent: '#F2B866', label: 'Red-Oxide Structural Primer' };
    }
    return { metal: '#E2ECF7', accent: '#E5873A', label: 'Matte Forged Black Powder-Coat' };
  }

  function escapeXml(str) {
    return String(str).replace(/[<>&"']/g, (ch) => {
      const map = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' };
      return map[ch] || ch;
    });
  }

  function configureSlidersForMode(mode) {
    state.mode = mode;
    gateOptions.hidden = mode !== 'gate';
    railOptions.hidden = mode !== 'rail';
    stairOptions.hidden = mode !== 'stair';

    if (mode === 'gate') {
      spanLabel.textContent = 'Clear Opening Between Piers';
      spanRange.min = '8';
      spanRange.max = '22';
      spanRange.step = '0.5';
      state.spanFt = 14;
      spanRange.value = '14';

      heightLabel.textContent = 'Center Crest Height';
      heightRange.min = '48';
      heightRange.max = '90';
      heightRange.step = '2';
      state.heightIn = 72;
      heightRange.value = '72';
    } else if (mode === 'rail') {
      spanLabel.textContent = 'Continuous Railing Run';
      spanRange.min = '6';
      spanRange.max = '24';
      spanRange.step = '0.5';
      state.spanFt = 12;
      spanRange.value = '12';

      heightLabel.textContent = 'Top Guard Height';
      heightRange.min = '36';
      heightRange.max = '48';
      heightRange.step = '2';
      state.heightIn = state.code === 'ibc42' ? 42 : 36;
      heightRange.value = String(state.heightIn);
    } else {
      spanLabel.textContent = 'Horizontal Stair Run';
      spanRange.min = '8';
      spanRange.max = '18';
      spanRange.step = '0.5';
      state.spanFt = 11.5;
      spanRange.value = '11.5';

      heightLabel.textContent = 'Floor-to-Landing Vertical Rise';
      heightRange.min = '60';
      heightRange.max = '144';
      heightRange.step = '6';
      state.heightIn = 108;
      heightRange.value = '108';
    }
  }

  function buildGridMarkup() {
    let lines = '';
    for (let x = 40; x <= 720; x += 40) {
      lines += `<line x1="${x}" y1="30" x2="${x}" y2="420" stroke="#1E2F47" stroke-width="1"/>`;
    }
    for (let y = 30; y <= 420; y += 30) {
      lines += `<line x1="40" y1="${y}" x2="720" y2="${y}" stroke="#1E2F47" stroke-width="1"/>`;
    }
    return lines;
  }

  function renderGateSvg(palette) {
    const spanIn = state.spanFt * 12;
    const drawW = Math.min(500, Math.max(290, state.spanFt * 24));
    const baseY = 370;
    const sideRatio = state.arch === 'flat' ? 1 : 0.8;
    const crestPx = Math.min(235, Math.max(135, state.heightIn * 2.65));
    const sidePx = crestPx * sideRatio;

    const cx = 380;
    const leftX = cx - drawW / 2;
    const rightX = cx + drawW / 2;
    const gap = 5;

    function archY(xNorm) {
      // xNorm in [0, 1] across full opening (0.5 is center)
      if (state.arch === 'flat') return baseY - crestPx;
      if (state.arch === 'cathedral') {
        const dist = Math.abs(xNorm - 0.5) * 2;
        if (dist < 0.35) return baseY - crestPx + dist * 45;
        return baseY - sidePx;
      }
      // Bell-curve arch
      const bell = Math.cos((xNorm - 0.5) * Math.PI);
      return baseY - (sidePx + (crestPx - sidePx) * Math.pow(bell, 1.4));
    }

    // Masonry piers + steel hinge posts
    let svg = `
      <rect x="${leftX - 46}" y="${baseY - sidePx - 28}" width="38" height="${sidePx + 28}" fill="#19283D" stroke="#4D688A" stroke-width="1.5"/>
      <rect x="${rightX + 8}" y="${baseY - sidePx - 28}" width="38" height="${sidePx + 28}" fill="#19283D" stroke="#4D688A" stroke-width="1.5"/>
      <rect x="${leftX - 8}" y="${baseY - sidePx - 14}" width="8" height="${sidePx + 14}" fill="${palette.metal}"/>
      <rect x="${rightX}" y="${baseY - sidePx - 14}" width="8" height="${sidePx + 14}" fill="${palette.metal}"/>
      <line x1="65" y1="${baseY}" x2="695" y2="${baseY}" stroke="#59769B" stroke-width="2"/>
    `;

    // Left & Right leaves outer stiles + bottom rails
    const leafLeftEnd = cx - gap / 2;
    const leafRightStart = cx + gap / 2;
    const bottomClear = 14;
    const botY = baseY - bottomClear;
    const lockRailY = botY - 38;

    // Arch top path for left and right leaves
    let leftPath = `M ${leftX + 2} ${botY} L ${leftX + 2} ${archY(0)}`;
    const steps = 16;
    for (let i = 1; i <= steps; i++) {
      const t = (i / steps) * 0.49;
      const px = leftX + t * drawW;
      leftPath += ` L ${px.toFixed(1)} ${archY(t).toFixed(1)}`;
    }
    leftPath += ` L ${leafLeftEnd} ${archY(0.49).toFixed(1)} L ${leafLeftEnd} ${botY} Z`;

    let rightPath = `M ${leafRightStart} ${botY} L ${leafRightStart} ${archY(0.51).toFixed(1)}`;
    for (let i = 1; i <= steps; i++) {
      const t = 0.51 + (i / steps) * 0.49;
      const px = leftX + t * drawW;
      rightPath += ` L ${px.toFixed(1)} ${archY(t).toFixed(1)}`;
    }
    rightPath += ` L ${rightX - 2} ${botY} Z`;

    svg += `
      <path d="${leftPath}" fill="none" stroke="${palette.metal}" stroke-width="4"/>
      <path d="${rightPath}" fill="none" stroke="${palette.metal}" stroke-width="4"/>
      <line x1="${leftX + 2}" y1="${lockRailY}" x2="${leafLeftEnd}" y2="${lockRailY}" stroke="${palette.metal}" stroke-width="2.5"/>
      <line x1="${leafRightStart}" y1="${lockRailY}" x2="${rightX - 2}" y2="${lockRailY}" stroke="${palette.metal}" stroke-width="2.5"/>
    `;

    // Pickets (< 4" sphere spacing)
    const picketCountPerLeaf = Math.max(8, Math.round(spanIn / 2 / 4.2));
    for (let leaf = 0; leaf < 2; leaf++) {
      const x0 = leaf === 0 ? leftX + 4 : leafRightStart + 2;
      const x1 = leaf === 0 ? leafLeftEnd - 2 : rightX - 4;
      const wLeaf = x1 - x0;
      for (let p = 1; p < picketCountPerLeaf; p++) {
        const px = x0 + (p / picketCountPerLeaf) * wLeaf;
        const norm = (px - leftX) / drawW;
        const topY = archY(norm);
        svg += `<line x1="${px.toFixed(1)}" y1="${botY}" x2="${px.toFixed(1)}" y2="${topY.toFixed(1)}" stroke="${palette.metal}" stroke-width="1.6" opacity="0.92"/>`;
        if (state.finials) {
          svg += `<polygon points="${px.toFixed(1)},${(topY - 9).toFixed(1)} ${(px - 2.6).toFixed(1)},${topY.toFixed(1)} ${(px + 2.6).toFixed(1)},${topY.toFixed(1)}" fill="${palette.accent}"/>`;
          if (p % 2 === 0) {
            const collarY = (topY + lockRailY) / 2;
            svg += `<circle cx="${px.toFixed(1)}" cy="${collarY.toFixed(1)}" r="2.6" fill="${palette.accent}"/>`;
          }
        }
      }
    }

    // Optional Monogram Medallion
    const cleanMono = state.monogram.trim().toUpperCase();
    if (cleanMono) {
      const medY = (archY(0.5) + lockRailY) / 2 + 6;
      svg += `
        <ellipse cx="${cx}" cy="${medY.toFixed(1)}" rx="28" ry="22" fill="#0F1A2B" stroke="${palette.accent}" stroke-width="2.5"/>
        <text x="${cx}" y="${(medY + 6).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-weight="700" font-size="16">${escapeXml(cleanMono)}</text>
      `;
    }

    // Dimension Callouts
    const topDimY = 58;
    svg += `
      <line x1="${leftX}" y1="${topDimY}" x2="${rightX}" y2="${topDimY}" stroke="#7FA6D6" stroke-width="1.2"/>
      <line x1="${leftX}" y1="${topDimY - 6}" x2="${leftX}" y2="${topDimY + 6}" stroke="#7FA6D6" stroke-width="1.2"/>
      <line x1="${rightX}" y1="${topDimY - 6}" x2="${rightX}" y2="${topDimY + 6}" stroke="#7FA6D6" stroke-width="1.2"/>
      <text x="${cx}" y="${topDimY - 10}" text-anchor="middle" fill="#CFE0F5" font-family="Public Sans, sans-serif" font-size="12" font-weight="700">CLEAR OPENING: ${formatFtIn(state.spanFt).toUpperCase()}</text>

      <line x1="${rightX + 64}" y1="${archY(0.5).toFixed(1)}" x2="${rightX + 64}" y2="${baseY}" stroke="#7FA6D6" stroke-width="1.2"/>
      <text x="${rightX + 72}" y="${((archY(0.5) + baseY) / 2).toFixed(1)}" fill="#E5873A" font-family="Public Sans, sans-serif" font-size="11.5" font-weight="700">${state.heightIn}&quot; CREST</text>
      <text x="${cx}" y="405" text-anchor="middle" fill="#90A8C7" font-family="Public Sans, sans-serif" font-size="11">4&quot; SQ. SCH. 40 HINGE POSTS · SEALED BALL-BEARING HINGES · OPERATOR READY</text>
    `;

    const totalPickets = picketCountPerLeaf * 2;
    const estLbs = Math.round(state.spanFt * 26 + state.heightIn * 1.3);
    sheetTitle.textContent = 'SHEET WS-01 · DUAL-LEAF ESTATE DRIVEWAY GATE ELEVATION';
    specFraming.textContent = state.spanFt >= 16
      ? '2-1/2" × 2-1/2" × 11 ga HSS Frame · 6" Sq. Heavy Hinge Posts'
      : '2" × 2" × 11 ga HSS Leaf Frame · 4" Sq. Sch. 40 Posts';
    specCode.textContent = '3-3/4" max clear picket spacing (< 4" sphere rule) · 2" grade sweep';
    specMembers.textContent = `50/50 Dual Swing · ${totalPickets} forged 5/8" pickets` + (cleanMono ? ` · "${cleanMono}" center medallion` : '');
    specMass.textContent = `~${estLbs} – ${estLbs + 55} lbs (${palette.label})`;

    state.currentSummary = `Dual-Leaf Estate Gate: ${formatFtIn(state.spanFt)} clear span × ${state.heightIn}" crest (${archSelect.options[archSelect.selectedIndex].text}` + (cleanMono ? `, Monogram "${cleanMono}"` : '') + `, ${palette.label})`;
    return svg;
  }

  function renderRailSvg(palette) {
    const drawW = Math.min(540, Math.max(280, state.spanFt * 25));
    const railPx = Math.min(185, Math.max(125, state.heightIn * 3.6));
    const baseY = 355;
    const topY = baseY - railPx;
    const botRailY = baseY - 16;
    const cx = 380;
    const leftX = cx - drawW / 2;
    const rightX = cx + drawW / 2;

    const bays = Math.max(2, Math.ceil(state.spanFt / 5.5));
    const bayW = drawW / bays;

    let svg = `
      <rect x="${leftX - 30}" y="${baseY}" width="${drawW + 60}" height="24" fill="#18273B" stroke="#4C6788" stroke-width="1.5"/>
      <line x1="${leftX}" y1="${topY}" x2="${rightX}" y2="${topY}" stroke="${palette.metal}" stroke-width="5"/>
      <line x1="${leftX}" y1="${botRailY}" x2="${rightX}" y2="${botRailY}" stroke="${palette.metal}" stroke-width="3"/>
    `;

    // Posts + base flanges
    for (let b = 0; b <= bays; b++) {
      const px = leftX + b * bayW;
      svg += `
        <line x1="${px.toFixed(1)}" y1="${topY - 2}" x2="${px.toFixed(1)}" y2="${baseY}" stroke="${palette.metal}" stroke-width="5"/>
        <rect x="${(px - 8).toFixed(1)}" y="${baseY - 4}" width="16" height="5" fill="${palette.accent}"/>
      `;
    }

    // Infill
    if (state.infill === 'pickets') {
      for (let b = 0; b < bays; b++) {
        const x0 = leftX + b * bayW;
        const count = Math.max(8, Math.round((state.spanFt / bays) * 3.2));
        for (let i = 1; i < count; i++) {
          const px = x0 + (i / count) * bayW;
          svg += `<line x1="${px.toFixed(1)}" y1="${topY + 2}" x2="${px.toFixed(1)}" y2="${botRailY}" stroke="${palette.metal}" stroke-width="1.8"/>`;
        }
      }
    } else if (state.infill === 'horizontal') {
      const bars = Math.max(6, Math.round(state.heightIn / 4.2));
      for (let r = 1; r < bars; r++) {
        const ry = topY + (r / bars) * (botRailY - topY);
        svg += `<line x1="${leftX}" y1="${ry.toFixed(1)}" x2="${rightX}" y2="${ry.toFixed(1)}" stroke="${palette.metal}" stroke-width="2.4"/>`;
      }
    } else {
      const cables = Math.max(9, Math.round(state.heightIn / 3.3));
      for (let c = 1; c < cables; c++) {
        const cy = topY + (c / cables) * (botRailY - topY);
        svg += `<line x1="${leftX}" y1="${cy.toFixed(1)}" x2="${rightX}" y2="${cy.toFixed(1)}" stroke="#9CC2EC" stroke-width="1.2" stroke-dasharray="6 2"/>`;
      }
    }

    svg += `
      <line x1="${leftX}" y1="78" x2="${rightX}" y2="78" stroke="#7FA6D6" stroke-width="1.2"/>
      <text x="${cx}" y="66" text-anchor="middle" fill="#CFE0F5" font-family="Public Sans, sans-serif" font-size="12" font-weight="700">CONTINUOUS RUN: ${formatFtIn(state.spanFt).toUpperCase()} (${bays} STRUCTURAL BAYS)</text>
      <line x1="${rightX + 36}" y1="${topY}" x2="${rightX + 36}" y2="${baseY}" stroke="#7FA6D6" stroke-width="1.2"/>
      <text x="${rightX + 44}" y="${((topY + baseY) / 2).toFixed(1)}" fill="#E5873A" font-family="Public Sans, sans-serif" font-size="12" font-weight="700">${state.heightIn}&quot; GUARD</text>
      <text x="${cx}" y="410" text-anchor="middle" fill="#90A8C7" font-family="Public Sans, sans-serif" font-size="11">2&quot; SQ. WELDED POSTS · 4-BOLT ANCHOR FLANGES · 200 LB CONCENTRATED TOP-RAIL LOAD</text>
    `;

    const minReq = state.code === 'ibc42' ? 42 : 36;
    const codeStatus = state.heightIn >= minReq
      ? `Meets ${minReq}" min guard height & < 4" sphere opening rule`
      : `Note: Increase height to ${minReq}" to meet selected code standard`;

    const estLbs = Math.round(state.spanFt * 19 + bays * 16);
    sheetTitle.textContent = 'SHEET WS-02 · ARCHITECTURAL GUARDRAIL & BALCONY ELEVATION';
    specFraming.textContent = `2" × 2" Structural Posts (${bays + 1} posts) · Molded Cap & Base Flanges`;
    specCode.textContent = codeStatus;
    specMembers.textContent = `${infillSelect.options[infillSelect.selectedIndex].text} across ${bays} equal bays`;
    specMass.textContent = `~${estLbs} – ${estLbs + 35} lbs (${palette.label})`;

    state.currentSummary = `Architectural Guardrail: ${formatFtIn(state.spanFt)} run × ${state.heightIn}" height (${infillSelect.options[infillSelect.selectedIndex].text}, ${codeSelect.options[codeSelect.selectedIndex].text}, ${palette.label})`;
    return svg;
  }

  function renderStairSvg(palette) {
    const risers = Math.max(8, Math.round(state.heightIn / 7.2));
    const riserIn = (state.heightIn / risers).toFixed(2);
    const startX = 140;
    const endX = 560;
    const botY = 370;
    const topY = 150;
    const stepW = (endX - startX) / risers;
    const stepH = (botY - topY) / risers;

    let treadPath = `M ${startX} ${botY}`;
    for (let i = 0; i < risers; i++) {
      const x1 = startX + i * stepW;
      const y1 = botY - (i + 1) * stepH;
      const x2 = startX + (i + 1) * stepW;
      treadPath += ` L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y1.toFixed(1)}`;
    }

    const railOffset = 68;
    let svg = `
      <line x1="80" y1="${botY}" x2="680" y2="${botY}" stroke="#4E6A8E" stroke-width="2"/>
      <rect x="${endX}" y="${topY}" width="115" height="14" fill="#233752" stroke="${palette.metal}" stroke-width="2"/>
      <line x1="${endX + 95}" y1="${topY + 14}" x2="${endX + 95}" y2="${botY}" stroke="${palette.metal}" stroke-width="6"/>

      <!-- MC12 Stringer -->
      <polygon points="${startX},${botY} ${endX},${topY} ${endX},${topY + 24} ${startX + 34},${botY}" fill="#1A2C44" stroke="${palette.metal}" stroke-width="2.5"/>
      <path d="${treadPath}" fill="none" stroke="${palette.accent}" stroke-width="2.2"/>

      <!-- ADA 1.5" OD Pipe Handrail + 12" Landing Extensions -->
      <polyline points="${startX - 32},${botY - railOffset} ${startX},${botY - railOffset} ${endX},${topY - railOffset} ${endX + 85},${topY - railOffset}" fill="none" stroke="${palette.metal}" stroke-width="3.5"/>
      <line x1="${startX + 10}" y1="${botY - 6}" x2="${startX + 10}" y2="${botY - railOffset}" stroke="${palette.metal}" stroke-width="2.5"/>
      <line x1="${(startX + endX) / 2}" y1="${(botY + topY) / 2}" x2="${(startX + endX) / 2}" y2="${(botY + topY) / 2 - railOffset}" stroke="${palette.metal}" stroke-width="2.5"/>
      <line x1="${endX}" y1="${topY}" x2="${endX}" y2="${topY - railOffset}" stroke="${palette.metal}" stroke-width="2.5"/>
      <line x1="${endX + 85}" y1="${topY}" x2="${endX + 85}" y2="${topY - railOffset}" stroke="${palette.metal}" stroke-width="2.5"/>

      <text x="350" y="64" text-anchor="middle" fill="#CFE0F5" font-family="Public Sans, sans-serif" font-size="12" font-weight="700">COMMERCIAL STEEL PAN STAIR: ${risers} RISERS @ ${riserIn}&quot; · ${state.treadWidth}&quot; CLEAR WIDTH</text>
      <rect x="610" y="${(topY + botY) / 2 - 15}" width="112" height="22" rx="3" fill="#0D1522" stroke="#2C3D55" stroke-width="1"/>
      <text x="666" y="${(topY + botY) / 2}" text-anchor="middle" fill="#E5873A" font-family="Public Sans, sans-serif" font-size="11.5" font-weight="700">${formatFtIn(state.heightIn / 12).toUpperCase()} RISE</text>
      <text x="380" y="408" text-anchor="middle" fill="#90A8C7" font-family="Public Sans, sans-serif" font-size="11">${stringerSelect.options[stringerSelect.selectedIndex].text.toUpperCase()} · 14 GA CONCRETE-FILL STEEL PANS · 1.5&quot; OD ADA PIPE RAIL</text>
    `;

    const estLbs = Math.round(risers * 82 + Number(state.treadWidth) * 7);
    sheetTitle.textContent = 'SHEET WS-03 · COMMERCIAL STEEL PAN STAIR & ADA RAIL SECTION';
    specFraming.textContent = `${stringerSelect.options[stringerSelect.selectedIndex].text} · ${state.treadWidth}" clear tread width`;
    specCode.textContent = `${risers} risers @ ${riserIn}" (IBC <= 7" target) · 11" treads · 12" ADA horizontal rail returns`;
    specMembers.textContent = `14 ga formed steel concrete pans + welded 1.5" OD Sch. 40 pipe rails`;
    specMass.textContent = `~${estLbs} – ${estLbs + 140} lbs steel package (${palette.label})`;

    state.currentSummary = `Commercial Steel Pan Stair: ${formatFtIn(state.heightIn / 12)} rise (${risers} risers @ ${riserIn}"), ${ formatFtIn(state.spanFt) } run, ${state.treadWidth}" clear width (${stringerSelect.options[stringerSelect.selectedIndex].text}, ${palette.label})`;
    return svg;
  }

  function renderStudio() {
    spanOutput.textContent = formatFtIn(state.spanFt);
    heightOutput.textContent = `${state.heightIn} in (${formatFtIn(state.heightIn / 12)})`;

    const palette = getStrokePalette();
    let content = buildGridMarkup();
    if (state.mode === 'gate') {
      content += renderGateSvg(palette);
    } else if (state.mode === 'rail') {
      content += renderRailSvg(palette);
    } else {
      content += renderStairSvg(palette);
    }
    elevationSvg.innerHTML = content;
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      modeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      configureSlidersForMode(mode);
      renderStudio();
    });
  });

  spanRange.addEventListener('input', () => {
    state.spanFt = parseFloat(spanRange.value);
    renderStudio();
  });

  heightRange.addEventListener('input', () => {
    state.heightIn = parseInt(heightRange.value, 10);
    renderStudio();
  });

  archSelect.addEventListener('change', () => { state.arch = archSelect.value; renderStudio(); });
  monogramInput.addEventListener('input', () => { state.monogram = monogramInput.value; renderStudio(); });
  finialsToggle.addEventListener('change', () => { state.finials = finialsToggle.checked; renderStudio(); });
  infillSelect.addEventListener('change', () => { state.infill = infillSelect.value; renderStudio(); });
  codeSelect.addEventListener('change', () => {
    state.code = codeSelect.value;
    if (state.code === 'ibc42' && state.heightIn < 42) {
      state.heightIn = 42;
      heightRange.value = '42';
    }
    renderStudio();
  });
  stringerSelect.addEventListener('change', () => { state.stringer = stringerSelect.value; renderStudio(); });
  treadWidthSelect.addEventListener('change', () => { state.treadWidth = treadWidthSelect.value; renderStudio(); });
  finishSelect.addEventListener('change', () => { state.finish = finishSelect.value; renderStudio(); });

  // Download 1:25 .SVG Sheet
  const downloadSvgBtn = document.getElementById('downloadSvgBtn');
  if (downloadSvgBtn) {
    downloadSvgBtn.addEventListener('click', () => {
      const standaloneSvg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 470" width="760" height="470">\n<rect width="760" height="470" fill="#0D1522"/>\n${elevationSvg.innerHTML}\n</svg>`;
      const blob = new Blob([standaloneSvg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `watson-steel-${state.mode}-elevation.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Attach Spec to Takeoff Form
  const attachSpecBtn = document.getElementById('attachSpecBtn');
  const attachedBanner = document.getElementById('attachedBanner');
  const attachedSummary = document.getElementById('attachedSummary');
  const clearSpecBtn = document.getElementById('clearSpecBtn');
  const projectNotes = document.getElementById('projectNotes');
  let attachedText = '';

  if (attachSpecBtn) {
    attachSpecBtn.addEventListener('click', () => {
      attachedText = state.currentSummary;
      if (attachedBanner && attachedSummary) {
        attachedSummary.textContent = attachedText;
        attachedBanner.hidden = false;
      }
      if (projectScopeSelect) {
        if (state.mode === 'gate') projectScopeSelect.value = 'Custom Estate Driveway or Walk Gate';
        else if (state.mode === 'rail') projectScopeSelect.value = 'Interior / Exterior Ornamental Railings';
        else projectScopeSelect.value = 'Commercial Steel Pan Stairs & Pipe Rail';
      }
      if (projectNotes && !projectNotes.value.includes('[2D Studio Spec]')) {
        projectNotes.value = `[2D Studio Spec] ${attachedText}\n` + projectNotes.value;
      }
      const desk = document.getElementById('takeoff-desk');
      if (desk) desk.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (clearSpecBtn) {
    clearSpecBtn.addEventListener('click', () => {
      attachedText = '';
      if (attachedBanner) attachedBanner.hidden = true;
    });
  }

  // Takeoff Desk Mailto Submission
  const takeoffForm = document.getElementById('takeoffForm');
  const formFeedback = document.getElementById('formFeedback');

  if (takeoffForm) {
    takeoffForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const scope = document.getElementById('projectScope').value;
      const city = document.getElementById('jobCity').value.trim() || 'Greater Charlotte / NC';
      const notes = document.getElementById('projectNotes').value.trim();
      const consent = document.getElementById('privacyConsent').checked;

      if (!name || !phone || !email || !notes || !consent) {
        formFeedback.textContent = 'Please complete your name, phone, email, project notes, and estimating authorization.';
        formFeedback.classList.add('is-error');
        return;
      }

      formFeedback.classList.remove('is-error');
      formFeedback.textContent = 'Opening your email client addressed to sales@watsonsteelandiron.com...';

      const subject = `Takeoff / Quote Request: ${scope} (${city}) — ${name}`;
      const bodyLines = [
        'Watson Steel & Iron Works Estimating Desk,',
        '',
        `Client / Company: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Division / Scope: ${scope}`,
        `Jobsite Municipality: ${city}`,
        attachedText ? `2D Elevation Studio Spec: ${attachedText}` : '',
        '',
        'Project Details & Schedule:',
        notes,
        '',
        '(Attach any architectural PDF drawings or site photos before sending.)'
      ].filter(Boolean);

      const mailto = `mailto:sales@watsonsteelandiron.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      window.location.href = mailto;
    });
  }

  renderStudio();
})();
