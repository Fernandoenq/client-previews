/* ==========================================================================
   Logo Sign Shop — 2D Storefront & Monument CAD Elevation + MUTCD Legibility
   Specifier (Zero 3D, Zero Dollar Figures, Permit-Prep .SVG Export)
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    type: 'halo', // halo | frontlit | monument | cabinet
    text: 'APEX MEDICAL',
    facadeFt: 40,
    letterIn: 24,
    speedMph: 35,
    light: 'day' // day | night
  };

  // USSC / MUTCD minimum recommended letter height (inches) by approach speed
  const MIN_LETTER_BY_SPEED = {
    25: 12,
    35: 18,
    45: 24,
    55: 32
  };

  const TYPE_LABELS = {
    halo: 'REVERSE HALO CHANNEL',
    frontlit: 'FRONT-LIT LED CHANNEL',
    monument: 'MASONRY MONUMENT',
    cabinet: 'CNC ROUTED CABINET'
  };

  const UL_SPECS = {
    halo: 'UL 48 Halo Standoff LED',
    frontlit: 'UL 48 Acrylic Face LED',
    monument: 'Precast + UL Push-Thru',
    cabinet: 'UL Routed Aluminum Box'
  };

  const elSvg = document.getElementById('sign-elevation-svg');
  const elText = document.getElementById('inp-sign-text');
  const elFacade = document.getElementById('inp-facade');
  const elHeight = document.getElementById('inp-height');
  const outFacade = document.getElementById('out-facade');
  const outHeight = document.getElementById('out-height');
  const elSheetCode = document.getElementById('sheet-code');
  const elVerdictBox = document.getElementById('verdict-box');
  const elVerdictTitle = document.getElementById('verdict-title');
  const elVerdictDesc = document.getElementById('verdict-desc');
  const mOptDist = document.getElementById('m-opt-dist');
  const mMaxDist = document.getElementById('m-max-dist');
  const mArea = document.getElementById('m-area');
  const mUlSpec = document.getElementById('m-ul-spec');

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function computeEngineering() {
    const cleanText = (state.text || 'LOGO SIGN').trim().toUpperCase() || 'LOGO SIGN';
    const charCount = Math.max(4, cleanText.length);
    const letterFt = state.letterIn / 12;

    // Realistic proportional letter width (~0.74 * height per glyph incl. kerning)
    const rawSpanFt = charCount * letterFt * 0.72;
    const maxAllowedSpanFt = state.facadeFt * 0.82;
    const clamped = rawSpanFt > maxAllowedSpanFt;
    const signSpanFt = Math.min(rawSpanFt, maxAllowedSpanFt);

    // Envelope height includes cabinet/monument framing
    const envHeightFt =
      state.type === 'monument'
        ? Math.max(5.5, letterFt * 2.8)
        : state.type === 'cabinet'
          ? letterFt * 1.55
          : letterFt * 1.22;

    const envAreaSqFt = signSpanFt * (state.type === 'monument' ? letterFt * 1.8 : envHeightFt);
    const fasciaAreaSqFt = state.facadeFt * 6.5; // typical 6.5 ft commercial sign band
    const ratioPct = Math.min(99, (envAreaSqFt / fasciaAreaSqFt) * 100);

    // USSC viewing legibility index: 10 ft/in high-impact optimal, 28 ft/in max detection
    const optDistFt = state.letterIn * 10;
    const maxDistFt = state.letterIn * 28;
    const fps = state.speedMph * 1.467;
    const readWindowSec = optDistFt / fps;

    const minRecIn = MIN_LETTER_BY_SPEED[state.speedMph] || 18;
    const passesSpeed = state.letterIn >= minRecIn;

    return {
      cleanText,
      letterFt,
      signSpanFt,
      clamped,
      envAreaSqFt,
      ratioPct,
      optDistFt,
      maxDistFt,
      readWindowSec,
      minRecIn,
      passesSpeed
    };
  }

  function renderStudio() {
    const eng = computeEngineering();

    if (outFacade) outFacade.textContent = `${state.facadeFt} ft`;
    if (outHeight) outHeight.textContent = `${state.letterIn} in`;

    if (elSheetCode) {
      elSheetCode.textContent = `ELEVATION 1:50 · ${TYPE_LABELS[state.type]} (${state.letterIn}" LETTERS · ${state.facadeFt}' ${
        state.type === 'monument' ? 'LOT SETBACK' : 'FACADE'
      })`;
    }

    if (mOptDist) mOptDist.textContent = `${eng.optDistFt} ft`;
    if (mMaxDist) mMaxDist.textContent = `${eng.maxDistFt} ft`;
    if (mArea) mArea.textContent = `${eng.envAreaSqFt.toFixed(1)} sq. ft.`;
    if (mUlSpec) mUlSpec.textContent = UL_SPECS[state.type];

    if (elVerdictBox && elVerdictTitle && elVerdictDesc) {
      if (!eng.passesSpeed) {
        elVerdictBox.classList.add('is-warn');
        elVerdictTitle.textContent = `UNDERSIZED FOR ${state.speedMph} MPH · Increase to ${eng.minRecIn}"+ Letters (${eng.readWindowSec.toFixed(1)}s window)`;
        elVerdictDesc.textContent = `At ${state.speedMph} mph, ${state.letterIn}" letters only yield ${eng.optDistFt} ft of primary legibility. USSC guidelines recommend at least ${eng.minRecIn}" height for DFW arterial/highway speeds.`;
      } else {
        elVerdictBox.classList.remove('is-warn');
        elVerdictTitle.textContent = `PASS · ${eng.optDistFt} ft Optimal Legibility (${eng.readWindowSec.toFixed(1)} sec driver read window at ${state.speedMph} mph)`;
        elVerdictDesc.textContent =
          state.type === 'monument'
            ? `Monument face area (${eng.envAreaSqFt.toFixed(1)} sq. ft.) fits standard DFW municipal ground-sign setback allowances.`
            : `Sign envelope uses ${eng.ratioPct.toFixed(1)}% of upper storefront fascia${
                eng.clamped ? ' (auto-fitted to 82% max municipal width allowance)' : ' — compliant with typical DFW sign code limits'
              }.`;
      }
    }

    drawElevationSvg(eng);
  }

  function drawElevationSvg(eng) {
    if (!elSvg) return;
    const isNight = state.light === 'night';

    const bgFill = isNight ? '#111419' : '#FAF9F6';
    const gridStroke = isNight ? '#1D222B' : '#EAE7E0';
    const dimColor = isNight ? '#B8C0CC' : '#3C4048';
    const accentColor = isNight ? '#F0525E' : '#C41E2A';

    // Scale building/lot width inside 760x450 viewBox
    const tW = (state.facadeFt - 20) / (75 - 20);
    const bldgW = Math.round(430 + tW * 190); // 430..620 px
    const pxPerFt = bldgW / state.facadeFt;
    const x0 = Math.round((760 - bldgW) / 2);
    const x1 = x0 + bldgW;
    const groundY = 374;

    let sceneSvg = '';

    if (state.type === 'monument') {
      // Architectural Masonry & Aluminum Monument Elevation (Farmers Branch style)
      const monW = Math.min(bldgW - 50, Math.max(220, Math.round(eng.signSpanFt * pxPerFt + 56)));
      const monBaseH = 82;
      const monCabH = Math.max(66, Math.round(eng.letterFt * pxPerFt * 1.85));
      const mx0 = Math.round(380 - monW / 2);
      const myBase = groundY - monBaseH;
      const myTop = myBase - monCabH;

      const masonryFill = isNight ? '#2B2927' : '#E2DDD3';
      const masonryStroke = isNight ? '#56524C' : '#8A8479';
      const cabFill = isNight ? '#1C222B' : '#353A42';
      const fontSize = Math.max(17, Math.min(44, Math.round(eng.letterFt * pxPerFt * 0.92)));
      const textFill = isNight ? '#FFFDF7' : '#F4F3EF';

      sceneSvg = `
        <!-- Grade / Landscape Bed -->
        <line x1="48" y1="${groundY}" x2="712" y2="${groundY}" stroke="${dimColor}" stroke-width="2" />
        <rect x="${mx0 - 24}" y="${groundY - 10}" width="${monW + 48}" height="10" rx="2" fill="${isNight ? '#22262E' : '#D5D0C5'}" />

        <!-- Precast Masonry Architectural Base with Reveals -->
        <rect x="${mx0}" y="${myBase}" width="${monW}" height="${monBaseH}" fill="${masonryFill}" stroke="${masonryStroke}" stroke-width="2" />
        <line x1="${mx0}" y1="${myBase + 38}" x2="${mx0 + monW}" y2="${myBase + 38}" stroke="${masonryStroke}" stroke-width="1" />
        <line x1="${Math.round(mx0 + monW * 0.33)}" y1="${myBase}" x2="${Math.round(mx0 + monW * 0.33)}" y2="${groundY}" stroke="${masonryStroke}" stroke-width="1" />
        <line x1="${Math.round(mx0 + monW * 0.67)}" y1="${myBase}" x2="${Math.round(mx0 + monW * 0.67)}" y2="${groundY}" stroke="${masonryStroke}" stroke-width="1" />

        <!-- Upper Fabricated Aluminum Monument Cabinet -->
        <rect x="${mx0 + 16}" y="${myTop}" width="${monW - 32}" height="${monCabH}" fill="${cabFill}" stroke="${isNight ? '#7E8896' : '#141517'}" stroke-width="2.2" />

        <!-- Lettering with optional UL Halo/Push-Thru Glow -->
        <text
          x="380"
          y="${Math.round(myTop + monCabH * 0.62)}"
          text-anchor="middle"
          font-family="Space Grotesk, sans-serif"
          font-weight="700"
          font-size="${fontSize}"
          letter-spacing="0.06em"
          fill="${textFill}"
          ${isNight ? 'filter="url(#led-glow)"' : ''}
        >${escapeXml(eng.cleanText)}</text>

        <!-- Secondary Address Sub-Plaque on Masonry Base -->
        <text
          x="380"
          y="${myBase + 25}"
          text-anchor="middle"
          font-family="IBM Plex Mono, monospace"
          font-weight="600"
          font-size="10.5"
          letter-spacing="0.14em"
          fill="${isNight ? '#D4DAE3' : '#2D3036'}"
        >10720 STEMMONS CORRIDOR · DALLAS</text>

        <!-- Letter Height Right Callout -->
        <line x1="${mx0 + monW + 22}" y1="${Math.round(myTop + monCabH * 0.62 - fontSize * 0.75)}" x2="${mx0 + monW + 22}" y2="${Math.round(myTop + monCabH * 0.62)}" stroke="${accentColor}" stroke-width="1.5" />
        <line x1="${mx0 + monW + 16}" y1="${Math.round(myTop + monCabH * 0.62 - fontSize * 0.75)}" x2="${mx0 + monW + 28}" y2="${Math.round(myTop + monCabH * 0.62 - fontSize * 0.75)}" stroke="${accentColor}" stroke-width="1.5" />
        <line x1="${mx0 + monW + 16}" y1="${Math.round(myTop + monCabH * 0.62)}" x2="${mx0 + monW + 28}" y2="${Math.round(myTop + monCabH * 0.62)}" stroke="${accentColor}" stroke-width="1.5" />
        <text x="${mx0 + monW + 34}" y="${Math.round(myTop + monCabH * 0.62 - fontSize * 0.25)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="${accentColor}">${state.letterIn}" H</text>
      `;
    } else {
      // Commercial Storefront Architectural Elevation (19 ft parapet height)
      const bldgH = 266;
      const topY = groundY - bldgH;
      const fasciaBottomY = topY + 104;
      const canopyY = fasciaBottomY + 10;

      const wallFill = isNight ? '#1D2129' : '#EFECE5';
      const wallStroke = isNight ? '#5C6472' : '#2C3038';
      const fasciaFill = isNight ? '#161920' : '#E5E1D8';
      const glassFill = isNight ? '#152230' : '#DCE4EC';
      const mullionColor = isNight ? '#495668' : '#5A626E';

      const signSpanPx = Math.min(bldgW - 44, Math.max(130, Math.round(eng.signSpanFt * pxPerFt)));
      const rawFontPx = Math.round(eng.letterFt * pxPerFt * 1.18);
      const fontSize = Math.max(16, Math.min(54, rawFontPx));
      const signCenterY = Math.round(topY + 56);

      // Glazing bays along ground floor
      const bays = Math.max(3, Math.min(6, Math.round(state.facadeFt / 11)));
      const bayAreaW = bldgW - 48;
      const bayW = Math.floor((bayAreaW - (bays - 1) * 12) / bays);
      let baysSvg = '';
      for (let i = 0; i < bays; i++) {
        const bx = x0 + 24 + i * (bayW + 12);
        const isDoorBay = i === Math.floor(bays / 2);
        baysSvg += `
          <rect x="${bx}" y="${canopyY + 16}" width="${bayW}" height="${groundY - canopyY - 16}" fill="${glassFill}" stroke="${mullionColor}" stroke-width="1.6" />
          ${
            isDoorBay
              ? `<line x1="${Math.round(bx + bayW / 2)}" y1="${canopyY + 16}" x2="${Math.round(bx + bayW / 2)}" y2="${groundY}" stroke="${mullionColor}" stroke-width="1.6" />
                 <rect x="${Math.round(bx + bayW / 2 - 7)}" y="${groundY - 56}" width="4" height="18" fill="${mullionColor}" />
                 <rect x="${Math.round(bx + bayW / 2 + 3)}" y="${groundY - 56}" width="4" height="18" fill="${mullionColor}" />`
              : `<line x1="${bx}" y1="${canopyY + 46}" x2="${bx + bayW}" y2="${canopyY + 46}" stroke="${mullionColor}" stroke-width="1" />`
          }`;
      }

      // Sign Assembly Render (Halo vs Front-Lit vs CNC Cabinet)
      let signAssembly = '';
      const boxW = Math.min(bldgW - 34, Math.max(signSpanPx + 34, fontSize * eng.cleanText.length * 0.64 + 34));
      const boxH = Math.min(82, Math.max(34, Math.round(fontSize * 1.48)));
      const bx0 = Math.round(380 - boxW / 2);
      const by0 = Math.round(signCenterY - boxH / 2);

      if (state.type === 'cabinet') {
        signAssembly = `
          <rect x="${bx0}" y="${by0}" width="${boxW}" height="${boxH}" rx="2" fill="#17191D" stroke="${isNight ? '#8792A2' : '#141517'}" stroke-width="2" />
          <text
            x="380"
            y="${Math.round(signCenterY + fontSize * 0.35)}"
            text-anchor="middle"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            font-size="${fontSize}"
            letter-spacing="0.06em"
            fill="#FFFFFF"
            ${isNight ? 'filter="url(#led-glow)"' : ''}
          >${escapeXml(eng.cleanText)}</text>`;
      } else if (state.type === 'halo') {
        // Reverse-channel dark brushed aluminum face + glowing warm/white halo behind!
        signAssembly = `
          <rect x="${bx0}" y="${by0}" width="${boxW}" height="${boxH}" fill="none" stroke="${accentColor}" stroke-width="1" stroke-dasharray="4,3" />
          ${
            isNight
              ? `<text
                  x="380"
                  y="${Math.round(signCenterY + fontSize * 0.35)}"
                  text-anchor="middle"
                  font-family="Space Grotesk, sans-serif"
                  font-weight="700"
                  font-size="${fontSize}"
                  letter-spacing="0.07em"
                  fill="#FFFFFF"
                  stroke="#A9D2FF"
                  stroke-width="6"
                  filter="url(#halo-glow)"
                >${escapeXml(eng.cleanText)}</text>`
              : ''
          }
          <text
            x="380"
            y="${Math.round(signCenterY + fontSize * 0.35)}"
            text-anchor="middle"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            font-size="${fontSize}"
            letter-spacing="0.07em"
            fill="${isNight ? '#13161B' : '#1B1E24'}"
            stroke="${isNight ? '#E6F0FF' : 'none'}"
            stroke-width="${isNight ? '0.9' : '0'}"
          >${escapeXml(eng.cleanText)}</text>`;
      } else {
        // Front-Lit Acrylic Face Channel Letters on Optional Low-Profile Raceway
        signAssembly = `
          <rect x="${bx0}" y="${by0}" width="${boxW}" height="${boxH}" fill="none" stroke="${accentColor}" stroke-width="1" stroke-dasharray="4,3" />
          <line x1="${bx0 + 8}" y1="${signCenterY + 2}" x2="${bx0 + boxW - 8}" y2="${signCenterY + 2}" stroke="${isNight ? '#2B313C' : '#C8C3B8'}" stroke-width="6" />
          <text
            x="380"
            y="${Math.round(signCenterY + fontSize * 0.35)}"
            text-anchor="middle"
            font-family="Space Grotesk, sans-serif"
            font-weight="700"
            font-size="${fontSize}"
            letter-spacing="0.06em"
            fill="${isNight ? '#FFFDF8' : '#C41E2A'}"
            stroke="${isNight ? '#FFD27D' : '#141517'}"
            stroke-width="${isNight ? '0.8' : '1'}"
            ${isNight ? 'filter="url(#led-glow)"' : ''}
          >${escapeXml(eng.cleanText)}</text>`;
      }

      sceneSvg = `
        <!-- Building Parapet & Upper Sign Fascia -->
        <rect x="${x0}" y="${topY}" width="${bldgW}" height="${bldgH}" fill="${wallFill}" stroke="${wallStroke}" stroke-width="2.4" />
        <rect x="${x0}" y="${topY}" width="${bldgW}" height="${fasciaBottomY - topY}" fill="${fasciaFill}" stroke="${wallStroke}" stroke-width="2" />
        <line x1="${x0 - 6}" y1="${topY}" x2="${x1 + 6}" y2="${topY}" stroke="${wallStroke}" stroke-width="4" />

        <!-- Architectural Steel Canopy -->
        <rect x="${x0 + 12}" y="${fasciaBottomY + 2}" width="${bldgW - 24}" height="10" fill="${isNight ? '#2B313B' : '#353941'}" />

        <!-- Storefront Glazing Bays -->
        ${baysSvg}

        <!-- Ground Sidewalk Line & Scale Human Silhouette (5'10") -->
        <line x1="36" y1="${groundY}" x2="724" y2="${groundY}" stroke="${dimColor}" stroke-width="2" />
        <g fill="${isNight ? '#6E7785' : '#7C828D'}">
          <circle cx="${x0 - 20}" cy="${groundY - 58}" r="5.5" />
          <rect x="${x0 - 25}" y="${groundY - 50}" width="10" height="26" rx="3" />
          <rect x="${x0 - 24}" y="${groundY - 24}" width="3.8" height="24" />
          <rect x="${x0 - 19}" y="${groundY - 24}" width="3.8" height="24" />
        </g>

        <!-- Active Sign Elevation -->
        ${signAssembly}

        <!-- Letter Height Right Dimension Callout -->
        <line x1="${bx0 + boxW + 14}" y1="${by0 + 4}" x2="${bx0 + boxW + 14}" y2="${by0 + boxH - 4}" stroke="${accentColor}" stroke-width="1.5" />
        <line x1="${bx0 + boxW + 9}" y1="${by0 + 4}" x2="${bx0 + boxW + 19}" y2="${by0 + 4}" stroke="${accentColor}" stroke-width="1.5" />
        <line x1="${bx0 + boxW + 9}" y1="${by0 + boxH - 4}" x2="${bx0 + boxW + 19}" y2="${by0 + boxH - 4}" stroke="${accentColor}" stroke-width="1.5" />
        <text x="${bx0 + boxW + 24}" y="${signCenterY + 4}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="${accentColor}">${state.letterIn}"</text>
      `;
    }

    elSvg.innerHTML = `
      <defs>
        <pattern id="draft-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${gridStroke}" stroke-width="0.8" />
        </pattern>
        <filter id="led-glow" x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="halo-glow" x="-35%" y="-50%" width="170%" height="200%">
          <feGaussianBlur stdDeviation="6.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
          </feMerge>
        </filter>
      </defs>

      <rect width="760" height="450" fill="${bgFill}" />
      <rect width="760" height="450" fill="url(#draft-grid)" />

      <!-- Top CAD Title Strip -->
      <text x="28" y="25" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="${dimColor}">LOGO SIGN SHOP · DALLAS, TX · PERMIT SUBMITTAL PREVIEW</text>
      <text x="732" y="25" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="${accentColor}">${state.speedMph} MPH TRAFFIC · ${eng.optDistFt} FT OPTIMAL READ</text>
      <line x1="28" y1="35" x2="732" y2="35" stroke="${gridStroke}" stroke-width="1.2" />

      ${sceneSvg}

      <!-- Bottom Facade / Lot Width Dimension Line -->
      <g stroke="${dimColor}" stroke-width="1.1" fill="${dimColor}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">
        <line x1="${x0}" y1="406" x2="${x1}" y2="406" />
        <line x1="${x0}" y1="399" x2="${x0}" y2="413" />
        <line x1="${x1}" y1="399" x2="${x1}" y2="413" />
        <rect x="310" y="396" width="140" height="18" fill="${bgFill}" stroke="none" />
        <text x="380" y="410" text-anchor="middle" stroke="none">${state.facadeFt}'-0" ${state.type === 'monument' ? 'FRONTAGE' : 'FACADE WIDTH'}</text>
      </g>

      <!-- Footer Engineering Legend -->
      <text x="28" y="438" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="${isNight ? '#8D96A5' : '#6A6F78'}">SPAN: ${eng.signSpanFt.toFixed(1)} FT · AREA: ${eng.envAreaSqFt.toFixed(1)} SQ.FT. · ${UL_SPECS[state.type].toUpperCase()} · TDLR #18859</text>
    `;
  }

  /* ------------------------------------------------------------------------
     INTERACTIONS
     ------------------------------------------------------------------------ */

  // Portfolio category filter
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.project-card').forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.cat === cat);
      });
    });
  });

  // Load real DFW installation preset into 2D Elevation Studio
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parts = (btn.dataset.preset || '').split('|');
      if (parts.length >= 6) {
        state.type = parts[0];
        state.text = parts[1];
        state.facadeFt = Number(parts[2]) || 40;
        state.letterIn = Number(parts[3]) || 24;
        state.speedMph = Number(parts[4]) || 35;
        state.light = parts[5] === 'night' ? 'night' : 'day';

        if (elText) elText.value = state.text;
        if (elFacade) elFacade.value = String(state.facadeFt);
        if (elHeight) elHeight.value = String(state.letterIn);

        document.querySelectorAll('[data-sign-type]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.signType === state.type)
        );
        document.querySelectorAll('[data-speed]').forEach((b) =>
          b.classList.toggle('is-active', Number(b.dataset.speed) === state.speedMph)
        );
        document.querySelectorAll('[data-light]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.light === state.light)
        );

        renderStudio();
        const studio = document.getElementById('elevation-studio');
        if (studio) studio.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('[data-sign-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.signType;
      document.querySelectorAll('[data-sign-type]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderStudio();
    });
  });

  if (elText) {
    elText.addEventListener('input', () => {
      state.text = elText.value;
      renderStudio();
    });
  }

  if (elFacade) {
    elFacade.addEventListener('input', () => {
      state.facadeFt = Number(elFacade.value);
      renderStudio();
    });
  }

  if (elHeight) {
    elHeight.addEventListener('input', () => {
      state.letterIn = Number(elHeight.value);
      renderStudio();
    });
  }

  document.querySelectorAll('[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.speedMph = Number(btn.dataset.speed);
      document.querySelectorAll('[data-speed]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderStudio();
    });
  });

  document.querySelectorAll('[data-light]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.light = btn.dataset.light;
      document.querySelectorAll('[data-light]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderStudio();
    });
  });

  // Download standalone 2D Elevation .SVG
  const btnDownload = document.getElementById('btn-download-svg');
  if (btnDownload && elSvg) {
    btnDownload.addEventListener('click', () => {
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(elSvg);
      if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
        source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `logo-sign-shop-elevation-${state.type}-${state.letterIn}in.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  // Attach 2D Spec to DFW Site Survey Form
  const btnAttach = document.getElementById('btn-attach-spec');
  if (btnAttach) {
    btnAttach.addEventListener('click', () => {
      const eng = computeEngineering();
      const notes = document.getElementById('f-notes');
      if (notes) {
        notes.value = `2D Elevation Spec: ${TYPE_LABELS[state.type]} ("${eng.cleanText}") · ${state.letterIn}" letter height (~${eng.signSpanFt.toFixed(1)} ft span, ${eng.envAreaSqFt.toFixed(1)} sq. ft. envelope) on ${state.facadeFt} ft frontage · ${state.speedMph} mph traffic (${eng.optDistFt} ft optimal read) · ${UL_SPECS[state.type]}. DFW install address: `;
      }
      const surveySec = document.getElementById('request-survey');
      if (surveySec) surveySec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const fName = document.getElementById('f-name');
        if (fName) fName.focus();
      }, 450);
    });
  }

  // Site Survey Form Submission (mailto:sales@logosignshop.com + copy brief)
  const form = document.getElementById('survey-form');
  const formErr = document.getElementById('form-err');
  const formDone = document.getElementById('form-done');
  const doneMailto = document.getElementById('done-mailto');
  const doneCopy = document.getElementById('done-copy');
  let savedBrief = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('f-name')?.value || '').trim();
      const company = (document.getElementById('f-company')?.value || '').trim();
      const email = (document.getElementById('f-email')?.value || '').trim();
      const phone = (document.getElementById('f-phone')?.value || '').trim();
      const service = document.getElementById('f-service')?.value || '';
      const notes = (document.getElementById('f-notes')?.value || '').trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (formErr) {
          formErr.hidden = false;
          formErr.textContent = 'Please provide your name and a valid work email so our Dallas estimating desk can respond.';
        }
        return;
      }
      if (formErr) formErr.hidden = true;

      const subject = `DFW Sign Survey Request — ${company || name} (${TYPE_LABELS[state.type]})`;
      savedBrief = [
        `Contact: ${name}`,
        `Company / Property: ${company || '—'}`,
        `Email: ${email}`,
        `Phone: ${phone || '—'}`,
        `Service: ${service}`,
        `Specifications: ${notes || `${TYPE_LABELS[state.type]} · ${state.letterIn}" letters · ${state.facadeFt} ft frontage`}`
      ].join('\n');

      const href = `mailto:sales@logosignshop.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(savedBrief)}`;
      if (doneMailto) doneMailto.href = href;
      form.hidden = true;
      if (formDone) formDone.hidden = false;
      window.location.href = href;
    });
  }

  if (doneCopy) {
    doneCopy.addEventListener('click', () => {
      if (!savedBrief || !navigator.clipboard) return;
      navigator.clipboard.writeText(savedBrief).then(() => {
        const orig = doneCopy.textContent;
        doneCopy.textContent = 'Copied ✓';
        setTimeout(() => {
          doneCopy.textContent = orig;
        }, 1800);
      });
    });
  }

  renderStudio();
})();
