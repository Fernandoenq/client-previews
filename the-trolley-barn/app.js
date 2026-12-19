/* ==========================================================================
   The Trolley Barn — Interactive 2D Campus Floorplan & Capacity Engine
   Scale 1:100 SVG Blueprint: Main Hall (2,700 sq. ft.), Mezzanine (700 sq. ft.),
   Herringbone Brick Garden Patio (2,500 sq. ft.), Catering Prep & 2 Suites.
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    mode: 'banquet',     // banquet | corporate | cocktail | ceremony | film
    guests: 180,         // 40..400
    patio: 'open',       // open | tented (30'x50' water-weighted)
    stage: 'stage',      // stage | max-seating
    windowRule: 'weekend' // weekend | weekday | nonprofit
  };

  // --- Portfolio Filter ---
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const venueCards = Array.from(document.querySelectorAll('.venue-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      venueCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.hidden = !match;
      });
    });
  });

  // --- Studio DOM References ---
  const svgEl = document.getElementById('floorplan-svg');
  const guestSlider = document.getElementById('guest-slider');
  const guestOutput = document.getElementById('guest-output');
  const verdictBox = document.getElementById('capacity-verdict');
  const verdictHeadline = document.getElementById('verdict-headline');
  const verdictDetail = document.getElementById('verdict-detail');
  const sheetTitle = document.getElementById('sheet-title');
  const metricTables = document.getElementById('metric-tables');
  const metricSqft = document.getElementById('metric-sqft');
  const metricCurfew = document.getElementById('metric-curfew');
  const metricLogistics = document.getElementById('metric-logistics');

  const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
  const patioBtns = Array.from(document.querySelectorAll('[data-patio]'));
  const stageBtns = Array.from(document.querySelectorAll('[data-stage]'));
  const winBtns = Array.from(document.querySelectorAll('[data-window]'));

  function syncButtons() {
    modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === state.mode));
    patioBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.patio === state.patio));
    stageBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.stage === state.stage));
    winBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.window === state.windowRule));
    guestSlider.value = String(state.guests);
    const unit = state.mode === 'film' ? 'crew / cast' : 'guests';
    guestOutput.textContent = `${state.guests} ${unit}`;
  }

  function drawRoundTable(cx, cy, r, seats) {
    let s = '';
    for (let i = 0; i < seats; i++) {
      const ang = (Math.PI * 2 * i) / seats;
      const sx = (cx + Math.cos(ang) * (r + 4.2)).toFixed(1);
      const sy = (cy + Math.sin(ang) * (r + 4.2)).toFixed(1);
      s += `<circle cx="${sx}" cy="${sy}" r="2.4" fill="#FAF7F2" stroke="#1D5B4F" stroke-width="1"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#1D5B4F" stroke-width="1.5"/>`;
    return s;
  }

  function drawHighboy(cx, cy) {
    return (
      `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#FAF7F2" stroke="#8C6D4F" stroke-width="1.3"/>` +
      `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#B84A32"/>`
    );
  }

  function renderBlueprint() {
    const g = state.guests;
    const isTented = state.patio === 'tented';
    const hasStage = state.stage === 'stage';

    const curfewLabel =
      state.windowRule === 'weekend'
        ? '85 dB Avg · 1:00 AM Close'
        : state.windowRule === 'weekday'
        ? '85 dB Avg · 12:00 AM Close'
        : '85 dB Avg · 501(c)(3) Rate';

    let modeTitle = 'SEATED RECEPTION';
    let hallSetupText = '';
    let headline = '';
    let detail = '';
    let isNotice = false;

    // SVG Coordinate Map (820 x 500):
    // Main Hall (2,700 sq ft ~ 60' x 45'): x=44..476 (w=432), y=64..388 (h=324)
    // Upper Mezzanine Overlook (700 sq ft): x=382..476 (w=94), y=64..304
    // Catering Kitchen & Suites strip: y=388..444, x=44..476
    // Brick Garden Patio (2,500 sq ft ~ 50' x 50'): x=486..776 (w=290), y=64..388 (h=324)

    let interiorSvg = '';
    let patioSvg = '';

    if (state.mode === 'banquet') {
      modeTitle = 'SEATED RECEPTION + DANCE';
      const cappedSeated = Math.min(g, 225);
      const seatsPerTable = cappedSeated > 180 ? 10 : 9;
      const numTables = Math.max(5, Math.ceil(cappedSeated / seatsPerTable));

      if (g > 225) {
        isNotice = true;
        headline = `CAPACITY NOTE · Seated receptions cap at 225 guests (showing 225 seated + ${g - 225} cocktail overflow)`;
        detail = 'Above 225 guests, switch to Cocktail Gala format (up to 400 guests across the Main Hall and Brick Patio).';
      } else {
        headline = `OPTIMAL FIT · ${g} Seated Guests across ${numTables} Round Tables (60") ${hasStage ? '+ Band Stage & Dance Floor' : '+ Extended Banquet Layout'}`;
        detail = 'Includes all house tables & chairs, prep kitchen, 2 getting-ready suites, on-site Event Attendant, and BYOB via licensed preferred caterers.';
      }

      hallSetupText = `${numTables} × 60" Rounds${hasStage ? ' + Stage' : ''}`;

      // Stage & Mesquite Dance Floor on West end if hasStage
      let minX = 76;
      const maxX = 358;
      if (hasStage) {
        interiorSvg += `
          <rect x="54" y="142" width="40" height="148" rx="3" fill="#2A2420" stroke="#1A1715" stroke-width="1.4"/>
          <text x="74" y="213" text-anchor="middle" fill="#FAF7F2" font-size="8.2" font-weight="700" transform="rotate(-90 74 213)">BAND / DJ STAGE</text>
          <rect x="100" y="142" width="76" height="148" rx="3" fill="#E5D6C3" fill-opacity="0.72" stroke="#9B7653" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="138" y="212" text-anchor="middle" fill="#5A3E28" font-size="8.2" font-weight="700">MESQUITE</text>
          <text x="138" y="224" text-anchor="middle" fill="#5A3E28" font-size="7.8" font-weight="600">DANCE FLOOR</text>
        `;
        minX = 200;
      }

      // Exact grid of 60" round tables in clear-span Main Hall (zero clipped tables)
      const cols = hasStage ? (numTables > 20 ? 5 : 4) : 6;
      const rows = Math.max(2, Math.ceil(numTables / cols));
      const tblRadius = cols >= 5 || rows >= 6 ? 10.8 : 12.4;
      const colStep = cols > 1 ? (maxX - minX) / (cols - 1) : 0;
      const rowStep = rows > 1 ? (356 - 96) / (rows - 1) : 0;

      let placed = 0;
      for (let r = 0; r < rows && placed < numTables; r++) {
        for (let c = 0; c < cols && placed < numTables; c++) {
          const cx = Math.round(minX + (cols > 1 ? c * colStep : (maxX - minX) / 2));
          const cy = Math.round(96 + (rows > 1 ? r * rowStep : 130));
          interiorSvg += drawRoundTable(cx, cy, tblRadius, Math.min(seatsPerTable, 10));
          placed++;
        }
      }

      // Patio cocktail hour highboys + Outdoor BYOB bar
      const patioHighboys = [
        [542, 138], [600, 138], [658, 138],
        [542, 206], [612, 206], [670, 206],
        [554, 276], [628, 276]
      ];
      patioHighboys.forEach(([hx, hy]) => {
        patioSvg += drawHighboy(hx, hy);
      });
    } else if (state.mode === 'corporate') {
      modeTitle = 'CORPORATE KEYNOTE & FORUM';
      const cappedCorp = Math.min(g, 225);
      const chairRows = Math.min(11, Math.max(4, Math.ceil(cappedCorp / 18)));
      const totalChairs = cappedCorp;

      if (g > 225) {
        isNotice = true;
        headline = `CAPACITY NOTE · Theater/forum seating caps at 225 inside Main Hall (use Cocktail mode up to 400)`;
        detail = 'Showing 225 theater seats in Main Hall plus outdoor breakout highboys on the Brick Garden Patio.';
      } else {
        headline = `CORPORATE FORUM · ${totalChairs} Plenary Seats + Keynote Stage, Mezzanine AV & Patio Breakouts`;
        detail = 'Two miles east of Downtown Atlanta with 64 free parking spaces, climate control, and indoor-outdoor breakout flow.';
      }

      hallSetupText = `${totalChairs} Plenary Seats + AV`;

      // Keynote Podium & Dual Screens on West end
      interiorSvg += `
        <rect x="56" y="130" width="42" height="172" rx="3" fill="#1D5B4F" stroke="#15453C" stroke-width="1.4"/>
        <text x="77" y="216" text-anchor="middle" fill="#FFFFFF" font-size="8.5" font-weight="700" transform="rotate(-90 77 216)">KEYNOTE STAGE</text>
        <line x1="104" y1="112" x2="104" y2="164" stroke="#B84A32" stroke-width="3"/>
        <line x1="104" y1="268" x2="104" y2="320" stroke="#B84A32" stroke-width="3"/>
      `;

      // Theater seating blocks (North & South banks with central aisle)
      const startX = 132;
      const rowSpacing = Math.min(21, 220 / chairRows);
      let drawn = 0;
      for (let r = 0; r < chairRows; r++) {
        const x = startX + r * rowSpacing;
        if (x > 362) break;
        for (let bank = 0; bank < 2; bank++) {
          const baseY = bank === 0 ? 104 : 238;
          for (let s = 0; s < 9 && drawn < totalChairs; s++) {
            const y = baseY + s * 11.5;
            interiorSvg += `<rect x="${(x - 3.2).toFixed(1)}" y="${y.toFixed(1)}" width="6.5" height="7.5" rx="1.4" fill="#FFFFFF" stroke="#1D5B4F" stroke-width="1.1"/>`;
            drawn++;
          }
        }
      }

      // Patio networking breakout tables
      [[548, 136], [616, 136], [684, 136], [548, 226], [616, 226], [684, 226], [582, 304], [654, 304]].forEach(([hx, hy]) => {
        patioSvg += drawHighboy(hx, hy);
      });
    } else if (state.mode === 'cocktail') {
      modeTitle = 'FULL-CAMPUS COCKTAIL GALA';
      const highboyCount = Math.max(12, Math.min(34, Math.round(g / 11)));
      headline = `INDOOR-OUTDOOR GALA · ${g} Cocktail Guests across 5,900 Sq. Ft. (Up to 400 Max)`;
      detail = 'Continuous flow across Main Hall, Mezzanine silent-auction overlook, and Brick Garden Patio with dual licensed BYOB bars.';
      hallSetupText = `${highboyCount} Highboys + Dual Bars`;

      if (hasStage) {
        interiorSvg += `
          <rect x="56" y="160" width="40" height="118" rx="3" fill="#2A2420"/>
          <text x="76" y="219" text-anchor="middle" fill="#FAF7F2" font-size="8" font-weight="700" transform="rotate(-90 76 219)">TRIO / DJ</text>
        `;
      }

      // Grazing buffet + indoor BYOB bar
      interiorSvg += `
        <rect x="132" y="76" width="118" height="18" rx="3" fill="#E5EFEA" stroke="#1D5B4F" stroke-width="1.3"/>
        <text x="191" y="88" text-anchor="middle" fill="#15453C" font-size="8" font-weight="700">LICENSED BYOB BAR #1</text>
        <rect x="132" y="356" width="136" height="18" rx="3" fill="#F6E9E4" stroke="#B84A32" stroke-width="1.2"/>
        <text x="200" y="368" text-anchor="middle" fill="#8C321E" font-size="8" font-weight="700">CHEF GRAZING STATION</text>
      `;

      const indoorHB = Math.ceil(highboyCount * 0.58);
      const patioHB = highboyCount - indoorHB;

      for (let i = 0; i < indoorHB; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const hx = 126 + col * 52 + (row % 2) * 14;
        const hy = 126 + row * 54;
        if (hx < 370 && hy < 342) interiorSvg += drawHighboy(hx, hy);
      }

      for (let i = 0; i < patioHB; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const hx = 538 + col * 68 + (row % 2) * 10;
        const hy = 128 + row * 52;
        if (hx < 735 && hy < 348) patioSvg += drawHighboy(hx, hy);
      }
    } else if (state.mode === 'ceremony') {
      modeTitle = 'PATIO CEREMONY + INDOOR DINNER';
      const capped = Math.min(g, 225);
      const dinnerTables = Math.max(5, Math.ceil(capped / 10));

      if (g > 225) {
        isNotice = true;
        headline = `CAPACITY NOTE · Patio ceremony + seated indoor dinner caps at 225 guests (1-hour rehearsal included)`;
        detail = 'Showing 225 ceremony seats on the Brick Garden Patio and 23 round dinner tables preset inside the Main Hall.';
      } else {
        headline = `CEREMONY + RECEPTION · ${capped} Guests on Brick Patio + Preset Main Hall Dinner (1-Hr Rehearsal Included)`;
        detail = isTented
          ? 'Protected by a 30\' × 50\' water-weighted patio tent (no lawn stakes permitted), followed by indoor dinner & dancing.'
          : 'Garden ceremony facing the semicircular stone stage, followed by cocktails and seated dinner under the 1889 beams.';
      }

      hallSetupText = `${dinnerTables} Rounds + Patio Chairs`;

      // Indoor dinner preset with dance floor (exact table count)
      interiorSvg += `
        <rect x="54" y="152" width="38" height="130" rx="3" fill="#2A2420"/>
        <text x="73" y="217" text-anchor="middle" fill="#FAF7F2" font-size="8" font-weight="700" transform="rotate(-90 73 217)">BAND / DJ</text>
        <rect x="98" y="152" width="72" height="130" rx="3" fill="#E5D6C3" fill-opacity="0.72" stroke="#9B7653" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="134" y="220" text-anchor="middle" fill="#5A3E28" font-size="8" font-weight="700">DANCE</text>
      `;

      const dCols = dinnerTables > 20 ? 5 : 4;
      const dRows = Math.max(2, Math.ceil(dinnerTables / dCols));
      const dRad = dCols >= 5 ? 10.8 : 12.2;
      const dStepX = (358 - 196) / (dCols - 1);
      const dStepY = (356 - 96) / (dRows - 1);
      let tPlaced = 0;
      for (let r = 0; r < dRows && tPlaced < dinnerTables; r++) {
        for (let c = 0; c < dCols && tPlaced < dinnerTables; c++) {
          const cx = Math.round(196 + c * dStepX);
          const cy = Math.round(96 + r * dStepY);
          interiorSvg += drawRoundTable(cx, cy, dRad, 9);
          tPlaced++;
        }
      }

      // Patio Ceremony Chairs facing Semicircular Garden Stage at top of patio
      const cRows = Math.min(10, Math.max(4, Math.ceil(capped / 18)));
      let cDrawn = 0;
      for (let r = 0; r < cRows; r++) {
        const y = 136 + r * 18;
        for (let side = 0; side < 2; side++) {
          const startX = side === 0 ? 520 : 636;
          for (let s = 0; s < 9 && cDrawn < capped; s++) {
            const x = startX + s * 9.8;
            patioSvg += `<rect x="${x.toFixed(1)}" y="${y}" width="6.5" height="6.5" rx="1.2" fill="#FFFFFF" stroke="#1D5B4F" stroke-width="1"/>`;
            cDrawn++;
          }
        }
      }
      // Central ceremony aisle runner
      patioSvg += `<line x1="622" y1="118" x2="622" y2="322" stroke="#B84A32" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    } else if (state.mode === 'film') {
      modeTitle = 'FILM / TV PRODUCTION HOLDING';
      const tables = Math.max(6, Math.min(18, Math.ceil(g / 10)));
      headline = `GEORGIA FILM & TV HOLD · ${g} Crew / Background Holding across 5,500+ Sq. Ft. Climate-Controlled`;
      detail = 'Inman Park location shoot base with crew catering rows, 2 private wardrobe/talent suites, patio staging, and 64 free spaces.';
      hallSetupText = `${tables} Banquet Tables · Crew Hold`;

      // Long 8-ft rectangular catering & holding tables inside Main Hall
      for (let i = 0; i < tables; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const rx = 80 + col * 96;
        const ry = 102 + row * 44;
        if (ry < 355) {
          interiorSvg += `
            <rect x="${rx}" y="${ry}" width="72" height="18" rx="2" fill="#FFFFFF" stroke="#1D5B4F" stroke-width="1.4"/>
            <text x="${rx + 36}" y="${ry + 12}" text-anchor="middle" fill="#1D5B4F" font-size="7.2" font-weight="700">HOLD / CRAFT #${i + 1}</text>
          `;
        }
      }

      // Patio grip/lighting/catering staging zones
      patioSvg += `
        <rect x="522" y="138" width="196" height="68" rx="4" fill="#FAF7F2" stroke="#1D5B4F" stroke-width="1.4" stroke-dasharray="5 3"/>
        <text x="620" y="170" text-anchor="middle" fill="#1D5B4F" font-size="9" font-weight="700">COVERED CATERING &amp; CRAFT</text>
        <text x="620" y="184" text-anchor="middle" fill="#48423C" font-size="8">2,500 SQ. FT. WALLED PATIO</text>
        <rect x="522" y="226" width="196" height="66" rx="4" fill="#FAF7F2" stroke="#8C6D4F" stroke-width="1.3" stroke-dasharray="5 3"/>
        <text x="620" y="258" text-anchor="middle" fill="#5A3E28" font-size="9" font-weight="700">EQUIPMENT &amp; PROP STAGING</text>
        <text x="620" y="272" text-anchor="middle" fill="#48423C" font-size="8">STEP-FREE GARDEN GATE ACCESS</text>
      `;
    }

    // Optional 30' x 50' Water-Weighted Patio Tent Overlay
    let tentOverlay = '';
    if (isTented) {
      tentOverlay = `
        <g aria-label="30 by 50 foot water-weighted patio tent">
          <rect x="506" y="122" width="224" height="210" rx="4" fill="#FFFFFF" fill-opacity="0.46" stroke="#B84A32" stroke-width="2" stroke-dasharray="7 4"/>
          <line x1="506" y1="122" x2="618" y2="227" stroke="#B84A32" stroke-width="0.9" stroke-opacity="0.55"/>
          <line x1="730" y1="122" x2="618" y2="227" stroke="#B84A32" stroke-width="0.9" stroke-opacity="0.55"/>
          <line x1="506" y1="332" x2="618" y2="227" stroke="#B84A32" stroke-width="0.9" stroke-opacity="0.55"/>
          <line x1="730" y1="332" x2="618" y2="227" stroke="#B84A32" stroke-width="0.9" stroke-opacity="0.55"/>
          <circle cx="506" cy="122" r="4.5" fill="#1D5B4F"/>
          <circle cx="730" cy="122" r="4.5" fill="#1D5B4F"/>
          <circle cx="506" cy="227" r="4.5" fill="#1D5B4F"/>
          <circle cx="730" cy="227" r="4.5" fill="#1D5B4F"/>
          <circle cx="506" cy="332" r="4.5" fill="#1D5B4F"/>
          <circle cx="730" cy="332" r="4.5" fill="#1D5B4F"/>
          <rect x="536" y="314" width="164" height="15" rx="3" fill="#B84A32"/>
          <text x="618" y="324.5" text-anchor="middle" fill="#FFFFFF" font-size="7.6" font-weight="700">30' × 50' TENT · WATER WEIGHTS ONLY</text>
        </g>
      `;
    }

    const svgMarkup = `
      <defs>
        <pattern id="mesquiteGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#F5EFE6"/>
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E6DDD0" stroke-width="0.8"/>
        </pattern>
        <pattern id="brickPatio" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#F2E5DC"/>
          <path d="M0 8 H8 V0 M8 16 V8 H16" fill="none" stroke="#DFC7B8" stroke-width="0.9"/>
        </pattern>
      </defs>

      <!-- Sheet Background -->
      <rect width="820" height="500" fill="#FCFBF8"/>
      <rect x="12" y="12" width="796" height="476" rx="6" fill="none" stroke="#D5CCBE" stroke-width="1.2"/>

      <!-- Top Architectural Dimension Callouts -->
      <line x1="44" y1="38" x2="476" y2="38" stroke="#6C645C" stroke-width="1"/>
      <line x1="44" y1="32" x2="44" y2="44" stroke="#6C645C" stroke-width="1.2"/>
      <line x1="476" y1="32" x2="476" y2="44" stroke="#6C645C" stroke-width="1.2"/>
      <rect x="172" y="28" width="176" height="18" fill="#FCFBF8"/>
      <text x="260" y="40.5" text-anchor="middle" fill="#1A1715" font-size="9.5" font-weight="700">MAIN HALL · 2,700 SQ. FT. (30' BEAMS)</text>

      <line x1="486" y1="38" x2="776" y2="38" stroke="#6C645C" stroke-width="1"/>
      <line x1="486" y1="32" x2="486" y2="44" stroke="#6C645C" stroke-width="1.2"/>
      <line x1="776" y1="32" x2="776" y2="44" stroke="#6C645C" stroke-width="1.2"/>
      <rect x="536" y="28" width="190" height="18" fill="#FCFBF8"/>
      <text x="631" y="40.5" text-anchor="middle" fill="#B84A32" font-size="9.5" font-weight="700">BRICK GARDEN PATIO · 2,500 SQ. FT.</text>

      <!-- MAIN HALL ENVELOPE -->
      <rect x="44" y="64" width="432" height="324" fill="url(#mesquiteGrid)" stroke="#1A1715" stroke-width="3"/>

      <!-- 1889 Timber Truss Bays (dashed structural lines) -->
      <line x1="130" y1="64" x2="130" y2="388" stroke="#CBBFA9" stroke-width="1" stroke-dasharray="5 5"/>
      <line x1="216" y1="64" x2="216" y2="388" stroke="#CBBFA9" stroke-width="1" stroke-dasharray="5 5"/>
      <line x1="302" y1="64" x2="302" y2="388" stroke="#CBBFA9" stroke-width="1" stroke-dasharray="5 5"/>

      <!-- Two Historic Arched Streetcar Entrances (Edgewood West Facade) -->
      <path d="M 44 126 H 58 A 14 14 0 0 0 44 112" fill="none" stroke="#1D5B4F" stroke-width="1.4"/>
      <path d="M 44 316 H 58 A 14 14 0 0 0 44 302" fill="none" stroke="#1D5B4F" stroke-width="1.4"/>
      <text x="27" y="226" text-anchor="middle" fill="#6C645C" font-size="8.5" font-weight="700" transform="rotate(-90 27 226)">EDGEWOOD AVE NE · ARCHED PORTALS + 2 ADA SPACES</text>

      <!-- Dynamic Main Hall Seating / Tables -->
      ${interiorSvg}

      <!-- UPPER MEZZANINE LOFT OVERLOOK (700 SQ. FT.) -->
      <rect x="382" y="67" width="91" height="242" fill="#E5EFEA" fill-opacity="0.86" stroke="#1D5B4F" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="427" y="92" text-anchor="middle" fill="#15453C" font-size="8.6" font-weight="700">UPPER MEZZANINE</text>
      <text x="427" y="104" text-anchor="middle" fill="#1D5B4F" font-size="8" font-weight="600">700 SQ. FT. LOFT</text>
      <rect x="392" y="118" width="70" height="20" rx="3" fill="#1D5B4F"/>
      <text x="427" y="131" text-anchor="middle" fill="#FFFFFF" font-size="7.6" font-weight="700">85 dB SOUND METER</text>
      <rect x="395" y="152" width="64" height="44" rx="3" fill="#FFFFFF" stroke="#1D5B4F" stroke-width="1.1"/>
      <text x="427" y="172" text-anchor="middle" fill="#1A1715" font-size="7.5" font-weight="700">LOFT SUITE #2</text>
      <text x="427" y="183" text-anchor="middle" fill="#6C645C" font-size="7">VIP / OVERLOOK</text>

      <!-- Spiral Stair Symbol -->
      <circle cx="427" cy="280" r="15" fill="#FFFFFF" stroke="#1A1715" stroke-width="1.2"/>
      <path d="M427 265 V295 M412 280 H442 M417 270 L437 290 M437 270 L417 290" stroke="#6C645C" stroke-width="0.9"/>
      <text x="427" y="304" text-anchor="middle" fill="#1A1715" font-size="7" font-weight="700">SPIRAL STAIR</text>

      <!-- CATERING KITCHEN & LOWER GETTING-READY SUITE -->
      <rect x="44" y="388" width="160" height="52" fill="#EFEBE3" stroke="#1A1715" stroke-width="1.8"/>
      <text x="124" y="412" text-anchor="middle" fill="#1A1715" font-size="8.5" font-weight="700">CATERING PREP KITCHEN</text>
      <text x="124" y="424" text-anchor="middle" fill="#6C645C" font-size="7.5">LICENSED PREFERRED CATERERS</text>

      <rect x="204" y="388" width="146" height="52" fill="#EFEBE3" stroke="#1A1715" stroke-width="1.8"/>
      <text x="277" y="412" text-anchor="middle" fill="#1A1715" font-size="8.5" font-weight="700">LOWER DRESSING SUITE #1</text>
      <text x="277" y="424" text-anchor="middle" fill="#6C645C" font-size="7.5">CLIMATE-CONTROLLED</text>

      <rect x="350" y="388" width="126" height="52" fill="#EFEBE3" stroke="#1A1715" stroke-width="1.8"/>
      <text x="413" y="412" text-anchor="middle" fill="#1A1715" font-size="8.5" font-weight="700">10 SIDE PARKING</text>
      <text x="413" y="424" text-anchor="middle" fill="#6C645C" font-size="7.5">+ 52 FREE LOT SPACES</text>

      <!-- HERRINGBONE BRICK GARDEN PATIO (2,500 SQ. FT.) -->
      <rect x="486" y="64" width="290" height="324" rx="4" fill="url(#brickPatio)" stroke="#8F553E" stroke-width="2.4"/>

      <!-- Indoor-Outdoor Passage Doors -->
      <rect x="473" y="318" width="16" height="36" fill="#FAF7F2" stroke="#1D5B4F" stroke-width="1.5"/>
      <rect x="456" y="358" width="50" height="13" rx="2.5" fill="#FCFBF8" stroke="#D5CCBE" stroke-width="0.9"/>
      <text x="481" y="367.5" text-anchor="middle" fill="#1D5B4F" font-size="6.8" font-weight="700">PATIO FLOW</text>

      <!-- Semicircular Stone Garden Stage -->
      <path d="M 574 66 A 46 28 0 0 0 666 66 Z" fill="#DCD6CC" stroke="#6C645C" stroke-width="1.4"/>
      <text x="620" y="81" text-anchor="middle" fill="#1A1715" font-size="7.4" font-weight="700">STONE GARDEN STAGE</text>

      <!-- Outdoor Garden Bar -->
      <rect x="738" y="150" width="28" height="92" rx="3" fill="#1D5B4F"/>
      <text x="752" y="196" text-anchor="middle" fill="#FFFFFF" font-size="7.6" font-weight="700" transform="rotate(-90 752 196)">OUTDOOR BYOB BAR</text>

      <!-- Dynamic Patio Layout + Optional 30x50 Tent -->
      ${patioSvg}
      ${tentOverlay}

      <!-- Historic Georgia Granite Steps & Iron Gates -->
      <g transform="translate(558, 388)">
        <rect x="0" y="0" width="124" height="38" fill="#DED9D0" stroke="#5E5850" stroke-width="1.5"/>
        <line x1="0" y1="9" x2="124" y2="9" stroke="#8C857B" stroke-width="1"/>
        <line x1="0" y1="18" x2="124" y2="18" stroke="#8C857B" stroke-width="1"/>
        <line x1="0" y1="27" x2="124" y2="27" stroke="#8C857B" stroke-width="1"/>
        <text x="62" y="49" text-anchor="middle" fill="#1A1715" font-size="8" font-weight="700">GEORGIA GRANITE STEPS &amp; IRON GATES</text>
      </g>

      <!-- Architectural Title Stamp Bottom -->
      <text x="44" y="472" fill="#48423C" font-size="8.5" font-weight="700">THE TROLLEY BARN · 963 EDGEWOOD AVE NE, ATLANTA, GA 30307 · AESRC 501(c)(3)</text>
      <text x="776" y="472" text-anchor="end" fill="#1D5B4F" font-size="8.5" font-weight="700">5,900 SQ. FT. CAMPUS · SCALE 1:100</text>
    `;

    svgEl.innerHTML = svgMarkup;

    // Update text readouts
    const patioCode = isTented ? "30'×50' WATER TENT" : 'OPEN GARDEN PATIO';
    sheetTitle.textContent = `CAMPUS PLAN 1:100 · ${modeTitle} (${g} ${state.mode === 'film' ? 'CREW' : 'GUESTS'} · ${patioCode})`;
    metricTables.textContent = hallSetupText;
    metricSqft.textContent = isTented ? '5,900 sq. ft. (+1,500 Tent)' : '5,900 sq. ft. Total';
    metricCurfew.textContent = curfewLabel;
    metricLogistics.textContent = state.mode === 'film' ? 'Hold + Craft · 64 Free Spots' : 'BYOB Licensed · 64 Free Spots';

    verdictHeadline.textContent = headline;
    verdictDetail.textContent = detail;
    verdictBox.classList.toggle('is-notice', isNotice);
  }

  // Event Listeners for Studio Controls
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      if (state.mode !== 'cocktail' && state.guests > 225) {
        state.guests = 200;
      } else if (state.mode === 'cocktail' && state.guests < 220) {
        state.guests = 280;
      }
      syncButtons();
      renderBlueprint();
    });
  });

  guestSlider.addEventListener('input', () => {
    state.guests = Number(guestSlider.value);
    syncButtons();
    renderBlueprint();
  });

  patioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.patio = btn.dataset.patio;
      syncButtons();
      renderBlueprint();
    });
  });

  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stage = btn.dataset.stage;
      syncButtons();
      renderBlueprint();
    });
  });

  winBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.windowRule = btn.dataset.window;
      syncButtons();
      renderBlueprint();
    });
  });

  // Preset Cards -> 2D Floorplan Loader
  document.querySelectorAll('[data-load-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [mode, guestsStr, patio, stage, win] = btn.dataset.loadLayout.split('|');
      state.mode = mode;
      state.guests = Number(guestsStr);
      state.patio = patio;
      state.stage = stage;
      state.windowRule = win;
      syncButtons();
      renderBlueprint();
      document.getElementById('floorplan-studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function currentSpecSummary() {
    const modeNames = {
      banquet: 'Seated Reception + Dance Floor',
      corporate: 'Corporate Keynote & Forum',
      cocktail: 'Full-Campus Cocktail Gala',
      ceremony: 'Brick Patio Ceremony + Indoor Dinner',
      film: 'Film / TV Production Holding & Catering'
    };
    const patioDesc = state.patio === 'tented' ? "30'x50' Water-Weighted Patio Tent" : 'Open Brick Garden Patio & Outdoor Bar';
    const winDesc =
      state.windowRule === 'weekend'
        ? 'Fri-Sat Window (1:00 AM Close)'
        : state.windowRule === 'weekday'
        ? 'Sun-Thu Window (12:00 AM Close)'
        : '501(c)(3) Non-Profit Event';
    return `[2D Campus Plan: ${modeNames[state.mode]} | ${state.guests} ${state.mode === 'film' ? 'Crew/Cast' : 'Guests'} | ${metricTables.textContent} | ${patioDesc} | ${winDesc}]`;
  }

  // Attach Layout to Tour Form
  document.getElementById('btn-attach-layout').addEventListener('click', () => {
    const notesEl = document.getElementById('f-notes');
    const summary = currentSpecSummary();
    const cleaned = notesEl.value.replace(/\[2D Campus Plan:[^\]]+\]\s*/g, '').trim();
    notesEl.value = cleaned ? `${summary}\n${cleaned}` : `${summary}\nWe would love to schedule an appointment walkthrough of The Trolley Barn.`;

    const typeSelect = document.getElementById('f-type');
    if (state.mode === 'corporate') typeSelect.selectedIndex = 0;
    else if (state.mode === 'banquet' || state.mode === 'ceremony') typeSelect.selectedIndex = 1;
    else if (state.windowRule === 'nonprofit' || state.mode === 'cocktail') typeSelect.selectedIndex = 2;
    else if (state.mode === 'film') typeSelect.selectedIndex = 3;

    document.getElementById('private-tour').scrollIntoView({ behavior: 'smooth', block: 'start' });
    notesEl.focus({ preventScroll: true });
  });

  // Download Standalone 2D SVG Blueprint
  document.getElementById('btn-export-svg').addEventListener('click', () => {
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '1230');
    clone.setAttribute('height', '750');
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `the-trolley-barn-2d-plan-${state.mode}-${state.guests}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  });

  // Private Tour Form Submission -> julie@thetrolleybarn.com
  const tourForm = document.getElementById('tour-form');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');
  const mailtoFallback = document.getElementById('mailto-fallback');
  const copyBtn = document.getElementById('btn-copy-brief');
  let compiledBrief = '';

  tourForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const org = document.getElementById('f-org').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const evType = document.getElementById('f-type').value;
    const evDate = document.getElementById('f-date').value.trim();
    const notes = document.getElementById('f-notes').value.trim();

    if (!name || !email || !email.includes('@')) {
      formError.textContent = 'Please enter your name and a valid email address to schedule an appointment tour.';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    const subject = `Appointment Tour & Availability Inquiry — ${evType}${evDate ? ' (' + evDate + ')' : ''}`;
    compiledBrief = [
      'Hi Julie & The Trolley Barn Team,',
      '',
      'We would like to check availability and request an appointment walkthrough at 963 Edgewood Ave NE:',
      '',
      `Name: ${name}`,
      org ? `Organization / Group: ${org}` : null,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Event Type: ${evType}`,
      evDate ? `Target Date / Season: ${evDate}` : null,
      `Configured 2D Layout: ${currentSpecSummary()}`,
      notes ? `\nNotes:\n${notes}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoHref =
      'mailto:julie@thetrolleybarn.com?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(compiledBrief);

    mailtoFallback.href = mailtoHref;
    tourForm.hidden = true;
    formSuccess.hidden = false;
    window.location.href = mailtoHref;
  });

  copyBtn.addEventListener('click', async () => {
    if (!compiledBrief) return;
    try {
      await navigator.clipboard.writeText(compiledBrief);
      copyBtn.textContent = 'Copied to Clipboard';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Inquiry Text';
      }, 2200);
    } catch (_) {
      copyBtn.textContent = 'Select & Copy Manually';
    }
  });

  // Initial Render
  syncButtons();
  renderBlueprint();
})();
