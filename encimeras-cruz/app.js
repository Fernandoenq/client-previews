/* ==========================================================================
   Encimeras Cruz, S.L.U. — Bilingual (es-ES / EN) & 2D Stone Despiece Engine
   Scale 1:25 Top-Down Countertop Blueprint + 1:5 Mitre Edge Section (.SVG)
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    es: {
      skip: 'Saltar al contenido principal',
      brand_sub: 'Desde 1952 · Fábrica & Showroom Las Rozas',
      nav_works: 'Proyectos & Superficies',
      nav_2d: 'Despiece Técnico 2D',
      nav_plant: 'Macael 1952 & Fábrica CNC',
      nav_visit: 'Európolis · Las Rozas',
      cta_header: 'Cita en Showroom',
      hero_h1: 'Encimeras de autor, islas a inglete y piedra natural directo de nuestra fábrica en Madrid.',
      hero_lead:
        'Nacidos en las canteras de Macael en 1952 y establecidos en Európolis (Las Rozas), combinamos un showroom de tres plantas con nuestra propia planta CNC de 1.500 m² para elaborar e instalar encimeras de porcelánico, mármol, cuarcita, granito y cuarzo sin intermediarios.',
      hero_btn_2d: 'Configurar Encimera en 2D',
      hero_btn_visit: 'Agendar Visita C/ Mónaco 23',
      lg1_dt: 'Macael 1952 · 2ª Generación',
      lg1_dd: 'Más de 70 años de oficio marmolista iniciado por Don Paco Cruz y dirigido en Madrid por Javier Cruz',
      lg2_dt: '1.500 m² de Fábrica CNC',
      lg2_dd: 'Corte por control numérico, ingletes a 45° y almacén de tablas XXL en C/ Módena 3 (Las Rozas)',
      lg3_dt: 'Showroom de 3 Plantas',
      lg3_dd: 'Exposición de tablas completas en C/ Mónaco 23 (Európolis): Dekton, Neolith, Silestone, Compac e Inalco',
      lg4_dt: '4,8 ★ en Google (676 Reseñas)',
      lg4_dd: 'Valoración real verificada por particulares, arquitectos y estudios de cocina en toda la Comunidad de Madrid',
      pr_h2: 'Cocinas, islas en cascada, baños y exteriores elaborados a medida.',
      pr_sub: 'Trabajamos tablas de gran formato de las firmas líderes mundiales y piedra natural seleccionada.',
      f_all: 'Todos los Trabajos',
      f_isl: 'Islas & Cascadas 45°',
      f_kit: 'Cocinas & Exterior',
      f_shw: 'Showroom & Nave CNC',
      btn_load_2d: 'Cargar despiece en Estudio 2D →',
      br_lbl: 'Superficies elaboradas en nuestra planta de Las Rozas:',
      st_h2: 'Estudio 2D de despiece técnico, isla en cascada y canto a inglete.',
      st_sub: 'Configure medidas en centímetros, mecanizados CNC y sección de canto antes de pedir presupuesto directo de fábrica.',
      lbl_shape: 'Distribución de la encimera',
      sh_isl: 'Frente + Isla Cascada',
      sh_l: 'Cocina en L',
      sh_pen: 'Península c/ Vuelo',
      sh_lin: 'Tramo Lineal + Frente',
      lbl_len_a: 'Frente principal (A)',
      lbl_len_b: 'Isla / Retorno (B)',
      lbl_mat: 'Familia de piedra / superficie',
      mt_porc: 'Porcelánico Calacatta',
      mt_lau: 'Dekton Laurent Oscuro',
      mt_mac: 'Mármol Blanco Macael',
      mt_cua: 'Cuarzo Silestone / Compac',
      lbl_edge: 'Sección de canto (1:5)',
      ed_mitre: 'Faldón Inglete 45° (50 mm)',
      ed_20: 'Recto Pulido (20 mm)',
      ed_12: 'Ultracompacto (12 mm)',
      lbl_sink: 'Mecanizado CNC fregadero',
      sk_int: 'Seno Integrado en Piedra',
      sk_und: 'Bajo Encimera Pulido',
      sk_apr: 'Frente Visto / Cerámico',
      btn_attach: 'Adjuntar Despiece al Presupuesto',
      btn_svg: 'Descargar Plano 2D (.SVG)',
      m1_dt: 'Superficie Piedra',
      m2_dt: 'Canto Visto / Inglete',
      m3_dt: 'Tablas XXL (320×160)',
      m4_dt: 'Elaboración',
      lg_h2: 'De las canteras de Macael en 1952 a nuestra planta CNC de Las Rozas.',
      lg_sub: 'Dos generaciones de oficio marmolista uniendo artesanía manual y corte por control numérico a precio directo de fábrica.',
      ct_h2: 'Visite nuestro Showroom de 3 plantas en Európolis o pida presupuesto.',
      ct_sub: 'Atendemos a particulares, estudios de cocina, arquitectos e interioristas en toda la Comunidad de Madrid.',
      fm_title: 'Solicitar Presupuesto de Fábrica o Cita en Showroom',
      fm_submit: 'Enviar Solicitud a encimeras@encimerascruz.com',
      ck_msg:
        'Utilizamos cookies técnicas necesarias para el funcionamiento del sitio. Las cookies analíticas opcionales permanecen desactivadas salvo aceptación expresa conforme a la Guía de Cookies de la AEPD.',
      ck_rej: 'Rechazar Opcionales',
      ck_acc: 'Aceptar Cookies'
    },
    en: {
      skip: 'Skip to main content',
      brand_sub: 'Est. 1952 · CNC Stone Plant & Showroom Madrid',
      nav_works: 'Projects & Surfaces',
      nav_2d: '2D Countertop Planner',
      nav_plant: 'Macael 1952 & CNC Plant',
      nav_visit: 'Las Rozas Showroom',
      cta_header: 'Book Showroom Visit',
      hero_h1: 'Bespoke stone countertops, mitered waterfall islands, and natural marble direct from our Madrid factory.',
      hero_lead:
        'Born in the marble quarries of Macael in 1952 and established in Európolis (Las Rozas, Madrid), we pair a three-story slab showroom with our own 1,500 m² CNC fabrication plant to craft porcelain, marble, quartzite, granite, and quartz countertops without middlemen.',
      hero_btn_2d: 'Plan Countertop in 2D',
      hero_btn_visit: 'Visit C/ Mónaco 23 Showroom',
      lg1_dt: 'Macael 1952 · 2nd Generation',
      lg1_dd: 'Over 70 years of stone masonry founded by Don Paco Cruz and led in Madrid by Javier Cruz',
      lg2_dt: '1,500 m² In-House CNC Plant',
      lg2_dd: 'CNC waterjet & bridge cutting, 45° mitered aprons, and XXL slab warehouse at C/ Módena 3',
      lg3_dt: '3-Floor Flagship Showroom',
      lg3_dd: 'Full-slab gallery at C/ Mónaco 23 (Las Rozas): Dekton, Neolith, Silestone, Compac & Inalco',
      lg4_dt: '4.8 ★ on Google (676 Reviews)',
      lg4_dd: 'Verified client rating from homeowners, architects, and kitchen studios across Greater Madrid',
      pr_h2: 'Custom kitchens, waterfall islands, bathrooms, and outdoor kitchens.',
      pr_sub: 'Fabricating large-format sintered slabs from leading global brands alongside hand-selected natural stone.',
      f_all: 'All Installations',
      f_isl: 'Waterfall Islands 45°',
      f_kit: 'Kitchens & Outdoor',
      f_shw: 'Showroom & CNC Plant',
      btn_load_2d: 'Load layout in 2D Planner →',
      br_lbl: 'Surfaces fabricated in-house at our Las Rozas plant:',
      st_h2: '2D countertop cut-out, waterfall island & mitre edge planner.',
      st_sub: 'Configure dimensions in centimeters, CNC sink/hob cutouts, and 1:5 edge profile before requesting a factory-direct quote.',
      lbl_shape: 'Countertop geometry',
      sh_isl: 'Wall Run + Waterfall Island',
      sh_l: 'L-Shaped Kitchen',
      sh_pen: 'Peninsula + Overhang',
      sh_lin: 'Single Run + Backsplash',
      lbl_len_a: 'Primary run (A)',
      lbl_len_b: 'Island / Return (B)',
      lbl_mat: 'Stone / surface family',
      mt_porc: 'Calacatta Porcelain',
      mt_lau: 'Dekton Laurent Dark',
      mt_mac: 'Blanco Macael Marble',
      mt_cua: 'Silestone / Compac Quartz',
      lbl_edge: 'Edge profile section (1:5)',
      ed_mitre: '45° Mitered Apron (50 mm)',
      ed_20: 'Polished Straight (20 mm)',
      ed_12: 'Ultra-Slim (12 mm)',
      lbl_sink: 'CNC sink cutout type',
      sk_int: 'Integrated Mitered Stone Sink',
      sk_und: 'Polished Undermount Cutout',
      sk_apr: 'Apron-Front / Ceramic Cutout',
      btn_attach: 'Attach 2D Layout to Quote',
      btn_svg: 'Download 2D Plan (.SVG)',
      m1_dt: 'Net Stone Area',
      m2_dt: 'Visible / Mitered Edge',
      m3_dt: 'XXL Slabs (320×160)',
      m4_dt: 'Fabrication',
      lg_h2: 'From the Macael quarries in 1952 to our Las Rozas CNC facility.',
      lg_sub: 'Two generations of stone craftsmanship uniting hand-finishing with CNC precision at factory-direct pricing.',
      ct_h2: 'Visit our 3-story Showroom in Európolis or request a factory quote.',
      ct_sub: 'Serving homeowners, kitchen studios, architects, and interior designers across the Community of Madrid.',
      fm_title: 'Request Factory Quote or Showroom Appointment',
      fm_submit: 'Send Request to encimeras@encimerascruz.com',
      ck_msg:
        'We use strictly necessary technical cookies. Optional analytics cookies remain disabled unless explicitly accepted in compliance with Spanish AEPD Cookie Guidelines.',
      ck_rej: 'Reject Optional',
      ck_acc: 'Accept Cookies'
    }
  };

  const state = {
    lang: 'es',
    shape: 'island',        // island | lshape | peninsula | linear
    lenA: 340,              // 200..460 cm
    lenB: 240,              // 140..320 cm
    material: 'porcelanico', // porcelanico | laurent | macael | cuarzo
    edge: 'mitre50',        // mitre50 | straight20 | slim12
    sink: 'integrated'      // integrated | undermount | apron
  };

  // --- Symmetric Cookie Banner (Guía AEPD 2024) ---
  const cookieBanner = document.getElementById('cookie-banner');
  try {
    if (localStorage.getItem('ec_aepd_cookie')) {
      cookieBanner.hidden = true;
    }
  } catch (_) {}

  document.getElementById('ck-reject').addEventListener('click', () => {
    cookieBanner.hidden = true;
    try { localStorage.setItem('ec_aepd_cookie', 'rejected'); } catch (_) {}
  });
  document.getElementById('ck-accept').addEventListener('click', () => {
    cookieBanner.hidden = true;
    try { localStorage.setItem('ec_aepd_cookie', 'accepted'); } catch (_) {}
  });
  document.getElementById('btn-cookie-prefs').addEventListener('click', () => {
    cookieBanner.hidden = false;
  });

  // --- Language Switcher (ES | EN) ---
  const langBtns = Array.from(document.querySelectorAll('[data-set-lang]'));
  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    langBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.setLang === lang));
    renderDespiece();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  // --- Portfolio Filter ---
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const cards = Array.from(document.querySelectorAll('.stone-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      cards.forEach((c) => {
        c.hidden = !(cat === 'all' || c.dataset.cat === cat);
      });
    });
  });

  // --- 2D Countertop & Waterfall Mitre Cut-Out Planner ---
  const svgEl = document.getElementById('countertop-svg');
  const inpA = document.getElementById('inp-main-len');
  const inpB = document.getElementById('inp-sec-len');
  const outA = document.getElementById('out-main-len');
  const outB = document.getElementById('out-sec-len');
  const bpCode = document.getElementById('bp-code');
  const vTitle = document.getElementById('verdict-title');
  const vDesc = document.getElementById('verdict-desc');
  const mSurface = document.getElementById('m-surface');
  const mEdgeMl = document.getElementById('m-edge-ml');
  const mSlabs = document.getElementById('m-slabs');
  const mOrigin = document.getElementById('m-origin');

  const shapeBtns = Array.from(document.querySelectorAll('[data-shape]'));
  const matBtns = Array.from(document.querySelectorAll('[data-mat]'));
  const edgeBtns = Array.from(document.querySelectorAll('[data-edge]'));
  const sinkBtns = Array.from(document.querySelectorAll('[data-sink]'));

  const MATERIALS = {
    porcelanico: {
      base: '#F6F4EF',
      vein1: '#D5CFC3',
      vein2: '#B69D74',
      stroke: '#262729',
      sinkFill: '#ECE9E1',
      nameEs: 'Porcelánico Gran Formato (Dekton / Neolith / Coverlam)',
      nameEn: 'Large-Format Sintered Porcelain (Dekton / Neolith / Coverlam)',
      noteEs: 'Resistencia extrema al calor directo, rayado y rayos UV. Apto para interior y barbacoas exteriores.',
      noteEn: 'Extreme resistance to hot cookware, scratching, and UV exposure. Ideal for indoor kitchens and outdoor BBQs.'
    },
    laurent: {
      base: '#222428',
      vein1: '#B37A3C',
      vein2: '#6E5338',
      stroke: '#111214',
      sinkFill: '#1A1C1F',
      nameEs: 'Porcelánico Oscuro Veteado (Dekton Laurent / Neolith)',
      nameEn: 'Dark Copper-Veined Sintered Stone (Dekton Laurent / Neolith)',
      noteEs: 'Acabado arquitectónico mate con vetas cobrizas continuas casadas a 45° en faldón e isla en cascada.',
      noteEn: 'Matte architectural finish with copper-gold veining bookmatched across 45° mitered waterfall drops.'
    },
    macael: {
      base: '#FAF9F6',
      vein1: '#CBD0D6',
      vein2: '#AEB5BE',
      stroke: '#2D3136',
      sinkFill: '#EFF0F2',
      nameEs: 'Mármol Blanco Macael & Piedra Natural Seleccionada',
      nameEn: 'Authentic Blanco Macael Marble & Natural Stone',
      noteEs: 'Piedra natural genuina de nuestra tradición almeriense desde 1952 con tratamiento hidrofugante de fábrica.',
      noteEn: 'Genuine Spanish marble from our 1952 Macael quarry heritage, factory-sealed against moisture.'
    },
    cuarzo: {
      base: '#EFECE6',
      vein1: '#D7D2C8',
      vein2: '#BFB8AA',
      stroke: '#33322F',
      sinkFill: '#E5E1D9',
      nameEs: 'Cuarzo Técnico (Silestone / Compac)',
      nameEn: 'Engineered Quartz (Silestone / Compac)',
      noteEs: 'Porosidad nula y alta resistencia al impacto diario para encimeras familiares de uso intensivo.',
      noteEn: 'Zero porosity and high impact resistance engineered for busy residential kitchen worktops.'
    }
  };

  function syncControls() {
    inpA.value = String(state.lenA);
    inpB.value = String(state.lenB);
    outA.textContent = `${state.lenA} cm`;
    outB.textContent = state.shape === 'linear' ? `${Math.round(state.lenB * 0.25)} cm alto` : `${state.lenB} cm`;

    shapeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.shape === state.shape));
    matBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mat === state.material));
    edgeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.edge === state.edge));
    sinkBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.sink === state.sink));
  }

  function drawSinkCutout(cx, cy, mat, sinkType, isDark) {
    const labelCol = isDark ? '#F5EFE4' : '#161719';
    if (sinkType === 'integrated') {
      // Mitered stone sink with 4 diagonal drainage grooves
      return `
        <rect x="${cx - 34}" y="${cy - 19}" width="68" height="38" rx="2" fill="${mat.sinkFill}" stroke="${isDark ? '#C5964B' : '#161719'}" stroke-width="1.6"/>
        <line x1="${cx - 34}" y1="${cy - 19}" x2="${cx - 4}" y2="${cy}" stroke="${isDark ? '#9E773B' : '#8A8479'}" stroke-width="0.9"/>
        <line x1="${cx + 34}" y1="${cy - 19}" x2="${cx + 4}" y2="${cy}" stroke="${isDark ? '#9E773B' : '#8A8479'}" stroke-width="0.9"/>
        <line x1="${cx - 34}" y1="${cy + 19}" x2="${cx - 4}" y2="${cy}" stroke="${isDark ? '#9E773B' : '#8A8479'}" stroke-width="0.9"/>
        <line x1="${cx + 34}" y1="${cy + 19}" x2="${cx + 4}" y2="${cy}" stroke="${isDark ? '#9E773B' : '#8A8479'}" stroke-width="0.9"/>
        <circle cx="${cx}" cy="${cy}" r="3.5" fill="none" stroke="${labelCol}" stroke-width="1.2"/>
        <circle cx="${cx}" cy="${cy - 25}" r="2.8" fill="${labelCol}"/>
      `;
    } else if (sinkType === 'apron') {
      return `
        <rect x="${cx - 32}" y="${cy - 17}" width="64" height="41" rx="3" fill="#FFFFFF" stroke="#161719" stroke-width="1.7"/>
        <circle cx="${cx}" cy="${cy + 2}" r="3.5" fill="none" stroke="#161719" stroke-width="1.2"/>
        <circle cx="${cx}" cy="${cy - 23}" r="2.8" fill="${labelCol}"/>
      `;
    }
    // Polished undermount cutout + milled drainer grooves
    return `
      <rect x="${cx - 31}" y="${cy - 18}" width="62" height="36" rx="6" fill="${mat.sinkFill}" stroke="${isDark ? '#D5C7B2' : '#161719'}" stroke-width="1.5" stroke-dasharray="4 2"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="none" stroke="${labelCol}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy - 24}" r="2.8" fill="${labelCol}"/>
      <line x1="${cx + 38}" y1="${cy - 11}" x2="${cx + 62}" y2="${cy - 11}" stroke="${labelCol}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="${cx + 38}" y1="${cy}" x2="${cx + 62}" y2="${cy}" stroke="${labelCol}" stroke-width="0.9" stroke-opacity="0.6"/>
      <line x1="${cx + 38}" y1="${cy + 11}" x2="${cx + 62}" y2="${cy + 11}" stroke="${labelCol}" stroke-width="0.9" stroke-opacity="0.6"/>
    `;
  }

  function drawInductionHob(cx, cy) {
    return `
      <rect x="${cx - 36}" y="${cy - 19}" width="72" height="38" rx="2.5" fill="#121316" stroke="#8E6A2F" stroke-width="1.2"/>
      <circle cx="${cx - 17}" cy="${cy - 8}" r="7.5" fill="none" stroke="#7A7E85" stroke-width="1"/>
      <circle cx="${cx - 17}" cy="${cy + 9}" r="6" fill="none" stroke="#7A7E85" stroke-width="1"/>
      <circle cx="${cx + 16}" cy="${cy - 7}" r="6.5" fill="none" stroke="#7A7E85" stroke-width="1"/>
      <circle cx="${cx + 16}" cy="${cy + 9}" r="8" fill="none" stroke="#7A7E85" stroke-width="1"/>
    `;
  }

  function renderDespiece() {
    const A = state.lenA; // cm
    const B = state.lenB; // cm
    const mat = MATERIALS[state.material];
    const isDark = state.material === 'laurent';
    const pxPerCm = 0.98; // scale so 460 cm -> ~450 px on left stage (x=48..520)

    const wA = Math.round(A * pxPerCm);
    const dWall = 62; // 63 cm standard depth
    const x0 = 56;
    const y0 = 76;

    let planSvg = '';
    let areaM2 = 0;
    let edgeMl = 0;

    // Wall hatch line behind primary run
    planSvg += `
      <rect x="${x0}" y="${y0 - 10}" width="${wA}" height="10" fill="#DCD7CC"/>
      <line x1="${x0}" y1="${y0}" x2="${x0 + wA}" y2="${y0}" stroke="#161719" stroke-width="2.4"/>
    `;

    // Primary run slab (depth 63 cm)
    planSvg += `<rect x="${x0}" y="${y0}" width="${wA}" height="${dWall}" fill="url(#stonePat)" stroke="${mat.stroke}" stroke-width="2"/>`;

    // Top dimension A
    planSvg += `
      <line x1="${x0}" y1="${y0 - 26}" x2="${x0 + wA}" y2="${y0 - 26}" stroke="#785720" stroke-width="1.2"/>
      <line x1="${x0}" y1="${y0 - 32}" x2="${x0}" y2="${y0 - 14}" stroke="#785720" stroke-width="1.1"/>
      <line x1="${x0 + wA}" y1="${y0 - 32}" x2="${x0 + wA}" y2="${y0 - 14}" stroke="#785720" stroke-width="1.1"/>
      <rect x="${x0 + wA / 2 - 48}" y="${y0 - 35}" width="96" height="18" rx="3" fill="#161719"/>
      <text x="${x0 + wA / 2}" y="${y0 - 23}" text-anchor="middle" fill="#FFFFFF" font-size="9.2" font-weight="700">${A} cm × 63 cm</text>
    `;

    if (state.shape === 'island') {
      const wIsl = Math.round(Math.min(B, A) * pxPerCm);
      const dIsl = 96; // 100 cm deep island
      const ix = Math.round(x0 + (wA - wIsl) / 2);
      const iy = y0 + dWall + 92; // 95 cm ergonomic passage!

      // Primary wall has sink, Island has Induction Hob + 2 Waterfall legs + 3 Bar stools
      planSvg += drawSinkCutout(Math.round(x0 + wA * 0.5), y0 + 31, mat, state.sink, isDark);

      // Ergonomic passage dimension (95 cm)
      planSvg += `
        <line x1="${ix + wIsl / 2}" y1="${y0 + dWall + 6}" x2="${ix + wIsl / 2}" y2="${iy - 6}" stroke="#6A665F" stroke-width="1" stroke-dasharray="3 3"/>
        <rect x="${ix + wIsl / 2 - 48}" y="${y0 + dWall + 36}" width="96" height="17" rx="3" fill="#F3EDE1" stroke="#C5964B" stroke-width="0.9"/>
        <text x="${ix + wIsl / 2}" y="${y0 + dWall + 47.5}" text-anchor="middle" fill="#785720" font-size="8" font-weight="700">PASO LIBRE 95 cm</text>
      `;

      // Island slab + Left/Right 90 cm Waterfall Drops (Cascadas a inglete 45°)
      planSvg += `
        <rect x="${ix}" y="${iy}" width="${wIsl}" height="${dIsl}" fill="url(#stonePat)" stroke="${mat.stroke}" stroke-width="2.2"/>
        <rect x="${ix - 9}" y="${iy}" width="9" height="${dIsl}" fill="#C5964B" stroke="#161719" stroke-width="1.2"/>
        <rect x="${ix + wIsl}" y="${iy}" width="9" height="${dIsl}" fill="#C5964B" stroke="#161719" stroke-width="1.2"/>
        <text x="${ix - 14}" y="${iy + dIsl / 2}" text-anchor="middle" fill="#785720" font-size="7.5" font-weight="700" transform="rotate(-90 ${ix - 14} ${iy + dIsl / 2})">CASCADA 90 cm</text>
        <text x="${ix + wIsl + 16}" y="${iy + dIsl / 2}" text-anchor="middle" fill="#785720" font-size="7.5" font-weight="700" transform="rotate(90 ${ix + wIsl + 16} ${iy + dIsl / 2})">CASCADA 90 cm</text>
      `;

      planSvg += drawInductionHob(Math.round(ix + wIsl * 0.5), iy + 34);

      // Overhang dashed line + stools along bottom of island
      planSvg += `<line x1="${ix + 6}" y1="${iy + dIsl - 26}" x2="${ix + wIsl - 6}" y2="${iy + dIsl - 26}" stroke="${isDark ? '#EBC98D' : '#785720'}" stroke-width="1.1" stroke-dasharray="5 3"/>`;
      const numStools = Math.max(2, Math.min(4, Math.floor(B / 65)));
      for (let s = 0; s < numStools; s++) {
        const sx = ix + (wIsl / (numStools + 1)) * (s + 1);
        planSvg += `<rect x="${(sx - 13).toFixed(1)}" y="${iy + dIsl + 6}" width="26" height="14" rx="5" fill="#FAF8F4" stroke="#8A8479" stroke-width="1.2"/>`;
      }

      // Island dimension B
      planSvg += `
        <text x="${ix + wIsl / 2}" y="${iy + dIsl + 36}" text-anchor="middle" fill="#161719" font-size="9" font-weight="700">ISLA ${B} × 100 cm (+2 CASCADAS A INGLETE)</text>
      `;

      // Area = wall (A*0.63) + backsplash (A*0.55) + island (B*1.00) + 2 waterfalls (2*0.90*1.00)
      areaM2 = (A / 100) * 0.63 + (A / 100) * 0.55 + (B / 100) * 1.0 + 1.8;
      edgeMl = A / 100 + (B / 100) * 2 + 2.0 + 1.8;
    } else if (state.shape === 'lshape') {
      const hRet = Math.round(B * pxPerCm);
      // L-return along left wall with clean 45-deg seam or L-joint
      planSvg += `
        <rect x="${x0 - 10}" y="${y0 - 10}" width="10" height="${hRet + 10}" fill="#DCD7CC"/>
        <rect x="${x0}" y="${y0 + dWall}" width="${dWall}" height="${hRet - dWall}" fill="url(#stonePat)" stroke="${mat.stroke}" stroke-width="2"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + dWall}" y2="${y0 + dWall}" stroke="${isDark ? '#C5964B' : '#8A8479'}" stroke-width="1.1" stroke-dasharray="4 3"/>
      `;
      planSvg += drawSinkCutout(Math.round(x0 + dWall + (wA - dWall) * 0.34), y0 + 31, mat, state.sink, isDark);
      planSvg += drawInductionHob(Math.round(x0 + dWall + (wA - dWall) * 0.76), y0 + 31);

      planSvg += `
        <text x="${x0 + dWall + 14}" y="${y0 + dWall + (hRet - dWall) / 2}" fill="#785720" font-size="8.8" font-weight="700">RETORNO EN L · ${B} cm</text>
      `;

      areaM2 = (A / 100) * 0.63 + ((B - 63) / 100) * 0.63 + ((A + B) / 100) * 0.08;
      edgeMl = (A + B) / 100 + 0.63;
    } else if (state.shape === 'peninsula') {
      const hPen = Math.round(Math.min(230, B) * pxPerCm);
      const penX = x0 + wA - 86;
      planSvg += `
        <rect x="${penX}" y="${y0 + dWall}" width="86" height="${hPen - dWall}" fill="url(#stonePat)" stroke="${mat.stroke}" stroke-width="2"/>
        <rect x="${penX}" y="${y0 + hPen}" width="86" height="9" fill="#C5964B" stroke="#161719" stroke-width="1.1"/>
        <line x1="${penX + 58}" y1="${y0 + dWall + 8}" x2="${penX + 58}" y2="${y0 + hPen - 8}" stroke="${isDark ? '#EBC98D' : '#785720'}" stroke-width="1.1" stroke-dasharray="4 3"/>
      `;
      planSvg += drawSinkCutout(Math.round(x0 + (wA - 86) * 0.35), y0 + 31, mat, state.sink, isDark);
      planSvg += drawInductionHob(Math.round(x0 + (wA - 86) * 0.76), y0 + 31);

      for (let s = 0; s < 3; s++) {
        const sy = y0 + dWall + 24 + s * 42;
        if (sy + 24 < y0 + hPen) {
          planSvg += `<rect x="${penX + 92}" y="${sy}" width="14" height="24" rx="4" fill="#FAF8F4" stroke="#8A8479" stroke-width="1.2"/>`;
        }
      }
      planSvg += `<text x="${penX - 10}" y="${y0 + hPen - 12}" text-anchor="end" fill="#161719" font-size="8.6" font-weight="700">PENÍNSULA ${B} × 90 cm + CASCADA</text>`;

      areaM2 = (A / 100) * 0.63 + ((B - 63) / 100) * 0.9 + 0.81 + (A / 100) * 0.45;
      edgeMl = A / 100 + (B / 100) * 2 + 0.9;
    } else {
      // Linear + Full-Height Front Backsplash elevation drawn right below!
      const splashCm = Math.round(B * 0.25);
      planSvg += drawSinkCutout(Math.round(x0 + wA * 0.32), y0 + 31, mat, state.sink, isDark);
      planSvg += drawInductionHob(Math.round(x0 + wA * 0.73), y0 + 31);

      const elevY = y0 + dWall + 76;
      const elevH = Math.max(46, Math.round(splashCm * 1.05));
      planSvg += `
        <text x="${x0}" y="${elevY - 10}" fill="#785720" font-size="8.5" font-weight="700">ALZADO FRONTAL · APLACADO SIN JUNTAS (${A} × ${splashCm} cm)</text>
        <rect x="${x0}" y="${elevY}" width="${wA}" height="${elevH}" fill="url(#stonePat)" stroke="${mat.stroke}" stroke-width="1.8"/>
        <rect x="${x0}" y="${elevY + elevH}" width="${wA}" height="10" fill="${isDark ? '#161719' : '#D5CFC3'}" stroke="#161719" stroke-width="1.4"/>
      `;

      areaM2 = (A / 100) * (0.63 + splashCm / 100);
      edgeMl = A / 100 + 1.26;
    }

    // Right Detail Box (x=554..790, y=52..430): Scale 1:5 Cross-Section of Chosen Edge & Mitre Joint!
    let edgeDetailSvg = '';
    if (state.edge === 'mitre50') {
      edgeDetailSvg = `
        <!-- 45-degree Mitered Apron (Inglete 45° · 50 mm) -->
        <polygon points="584,150 742,150 722,170 584,170" fill="url(#stonePat)" stroke="#161719" stroke-width="1.8"/>
        <polygon points="742,150 742,232 722,232 722,170" fill="url(#stonePat)" stroke="#161719" stroke-width="1.8"/>
        <line x1="742" y1="150" x2="722" y2="170" stroke="#C5964B" stroke-width="2.2"/>
        <!-- Structural epoxy & hidden aluminum support block -->
        <rect x="584" y="170" width="138" height="34" fill="#EAE6DD" stroke="#9A9386" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="652" y="191" text-anchor="middle" fill="#5A564F" font-size="7.6" font-weight="700">SOPORTE / MUEBLE</text>
        <text x="764" y="195" text-anchor="middle" fill="#785720" font-size="8.5" font-weight="700" transform="rotate(90 764 195)">50 mm INGLETE 45°</text>
        <text x="672" y="256" text-anchor="middle" fill="#161719" font-size="8.2" font-weight="700">UNIÓN A 45° CON VETA CONTINUA</text>
      `;
    } else if (state.edge === 'straight20') {
      edgeDetailSvg = `
        <!-- Straight 20mm Polished Edge with Micro-Bevel -->
        <rect x="584" y="160" width="156" height="32" rx="2" fill="url(#stonePat)" stroke="#161719" stroke-width="1.8"/>
        <rect x="584" y="192" width="134" height="38" fill="#EAE6DD" stroke="#9A9386" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="650" y="215" text-anchor="middle" fill="#5A564F" font-size="7.6" font-weight="700">MUEBLE + VUELO 25 mm</text>
        <text x="762" y="180" text-anchor="middle" fill="#785720" font-size="8.5" font-weight="700">20 mm</text>
        <text x="672" y="256" text-anchor="middle" fill="#161719" font-size="8.2" font-weight="700">CANTO RECTO PULIDO + MICROBISEL</text>
      `;
    } else {
      edgeDetailSvg = `
        <!-- Ultra-Slim 12mm Architectural Porcelain -->
        <rect x="584" y="168" width="156" height="19" rx="1.5" fill="url(#stonePat)" stroke="#161719" stroke-width="1.8"/>
        <rect x="584" y="187" width="136" height="42" fill="#EAE6DD" stroke="#9A9386" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="650" y="212" text-anchor="middle" fill="#5A564F" font-size="7.6" font-weight="700">MUEBLE + LÍNEA MINIMALISTA</text>
        <text x="762" y="181" text-anchor="middle" fill="#785720" font-size="8.5" font-weight="700">12 mm</text>
        <text x="672" y="256" text-anchor="middle" fill="#161719" font-size="8.2" font-weight="700">PORCELÁNICO ULTRACOMPACTO 12 mm</text>
      `;
    }

    const slabsNeeded = Math.max(1, Math.ceil(areaM2 / 4.35)); // ~4.35 m2 usable per 320x160 XXL slab after kerf/vein matching

    const svgContent = `
      <defs>
        <pattern id="stonePat" width="90" height="90" patternUnits="userSpaceOnUse">
          <rect width="90" height="90" fill="${mat.base}"/>
          <path d="M -10 22 Q 28 8 54 34 T 100 58" fill="none" stroke="${mat.vein1}" stroke-width="2.1" stroke-opacity="0.72"/>
          <path d="M 12 78 Q 42 56 76 68 T 98 20" fill="none" stroke="${mat.vein2}" stroke-width="1.2" stroke-opacity="0.65"/>
        </pattern>
      </defs>

      <rect width="820" height="500" fill="#FCFCFA"/>
      <rect x="12" y="12" width="796" height="476" rx="6" fill="none" stroke="#DCD7CC" stroke-width="1.2"/>

      <!-- Left Top-Down Plan Stage -->
      ${planSvg}

      <!-- Right Detail Callout Panel: 1:5 Edge Section + CNC Checklist -->
      <rect x="556" y="42" width="236" height="402" rx="5" fill="#F8F7F4" stroke="#C2BAAA" stroke-width="1.2"/>
      <rect x="556" y="42" width="236" height="28" rx="4" fill="#161719"/>
      <text x="674" y="60" text-anchor="middle" fill="#EBC98D" font-size="8.6" font-weight="700">DETALLE DE CANTO · ESCALA 1:5</text>

      ${edgeDetailSvg}

      <line x1="574" y1="280" x2="774" y2="280" stroke="#DCD7CC" stroke-width="1"/>
      <text x="574" y="302" fill="#161719" font-size="8.5" font-weight="700">FICHA DE ELABORACIÓN CNC:</text>
      <text x="574" y="322" fill="#484642" font-size="8">• Corte puente CNC con agua</text>
      <text x="574" y="340" fill="#484642" font-size="8">• Hueco inducción + varillas refuerzo</text>
      <text x="574" y="358" fill="#484642" font-size="8">• Taladro grifería Ø 35 mm incluido</text>
      <text x="574" y="376" fill="#484642" font-size="8">• Medición en obra en toda Madrid</text>
      <rect x="574" y="394" width="200" height="32" rx="3" fill="#F3EDE1" stroke="#C5964B" stroke-width="1"/>
      <text x="674" y="408" text-anchor="middle" fill="#785720" font-size="7.8" font-weight="700">PRECIO DIRECTO DE FÁBRICA</text>
      <text x="674" y="419" text-anchor="middle" fill="#161719" font-size="7.4" font-weight="600">C/ MÓDENA 3 &amp; C/ MÓNACO 23 · LAS ROZAS</text>

      <!-- Architectural Title Stamp Bottom -->
      <text x="36" y="470" fill="#484642" font-size="8.4" font-weight="700">ENCIMERAS CRUZ, S.L.U. · CIF B87709796 · MARMOLISTAS DESDE 1952 (MACAEL &amp; LAS ROZAS)</text>
      <text x="786" y="470" text-anchor="end" fill="#785720" font-size="8.4" font-weight="700">PLANTA 1:25 · COTAS EN CENTÍMETROS (cm)</text>
    `;

    svgEl.innerHTML = svgContent;

    const shapeMapEs = {
      island: 'FRENTE + ISLA CASCADA',
      lshape: 'COCINA EN L',
      peninsula: 'PENÍNSULA C/ VUELO',
      linear: 'TRAMO LINEAL + APLACADO'
    };

    bpCode.textContent = `PLANO DE DESPIECE 1:25 · ${shapeMapEs[state.shape]} (${A} + ${B} cm)`;
    mSurface.textContent = `${areaM2.toFixed(2).replace('.', ',')} m² netos`;
    mEdgeMl.textContent = `${edgeMl.toFixed(2).replace('.', ',')} m lineales`;
    mSlabs.textContent = state.lang === 'en'
      ? `${slabsNeeded} XXL ${slabsNeeded === 1 ? 'slab' : 'slabs'}`
      : `${slabsNeeded} ${slabsNeeded === 1 ? 'tabla XXL' : 'tablas XXL'}`;
    mOrigin.textContent = state.lang === 'en' ? 'Factory-Direct Madrid' : 'Directo Fábrica Madrid';

    vTitle.textContent = state.lang === 'en'
      ? `CNC SPEC · ${areaM2.toFixed(2)} m² Net Stone (${slabsNeeded} XXL Slabs) · ${mat.nameEn}`
      : `DESPIECE CNC · ${areaM2.toFixed(2).replace('.', ',')} m² Netos (${slabsNeeded} ${slabsNeeded === 1 ? 'Tabla XXL' : 'Tablas XXL'}) · ${mat.nameEs}`;
    vDesc.textContent = state.lang === 'en' ? mat.noteEn : mat.noteEs;
  }

  // Control Listeners
  shapeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.shape = btn.dataset.shape;
      syncControls();
      renderDespiece();
    });
  });

  inpA.addEventListener('input', () => {
    state.lenA = Number(inpA.value);
    syncControls();
    renderDespiece();
  });

  inpB.addEventListener('input', () => {
    state.lenB = Number(inpB.value);
    syncControls();
    renderDespiece();
  });

  matBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.material = btn.dataset.mat;
      syncControls();
      renderDespiece();
    });
  });

  edgeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.edge = btn.dataset.edge;
      syncControls();
      renderDespiece();
    });
  });

  sinkBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sink = btn.dataset.sink;
      syncControls();
      renderDespiece();
    });
  });

  // Project Card Presets -> 2D Planner
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [sh, la, lb, mt, ed, sk] = btn.dataset.preset.split('|');
      state.shape = sh;
      state.lenA = Number(la);
      state.lenB = Number(lb);
      state.material = mt;
      state.edge = ed;
      state.sink = sk;
      syncControls();
      renderDespiece();
      document.getElementById('despiece-2d').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function currentDespieceTag() {
    const mat = MATERIALS[state.material];
    const edgeLabels = { mitre50: 'Inglete 45° (50 mm)', straight20: 'Recto Pulido 20 mm', slim12: 'Ultracompacto 12 mm' };
    const sinkLabels = { integrated: 'Seno Integrado en Piedra', undermount: 'Bajo Encimera', apron: 'Frente Visto' };
    return `[Despiece 2D Encimeras Cruz: ${state.shape.toUpperCase()} | ${state.lenA} + ${state.lenB} cm | ${mSurface.textContent} | ${mat.nameEs} | ${edgeLabels[state.edge]} | ${sinkLabels[state.sink]}]`;
  }

  document.getElementById('btn-attach-plan').addEventListener('click', () => {
    const notes = document.getElementById('f-notes');
    const tag = currentDespieceTag();
    const cleaned = notes.value.replace(/\[Despiece 2D Encimeras Cruz:[^\]]+\]\s*/g, '').trim();
    notes.value = cleaned
      ? `${tag}\n${cleaned}`
      : `${tag}\nSolicito presupuesto directo de fábrica y disponibilidad para ver tablas completas en el showroom de C/ Mónaco 23.`;

    const brandSel = document.getElementById('f-brand');
    if (state.material === 'porcelanico' || state.material === 'laurent') brandSel.selectedIndex = 0;
    else if (state.material === 'macael') brandSel.selectedIndex = 1;
    else if (state.material === 'cuarzo') brandSel.selectedIndex = 2;

    document.getElementById('cita-showroom').scrollIntoView({ behavior: 'smooth', block: 'start' });
    notes.focus({ preventScroll: true });
  });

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
    a.download = `encimeras-cruz-despiece-2d-${state.shape}-${state.lenA}x${state.lenB}cm.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  });

  // Form Submission -> encimeras@encimerascruz.com
  const form = document.getElementById('stone-form');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');
  const okMailto = document.getElementById('ok-mailto');
  const okCopy = document.getElementById('ok-copy');
  let compiledBody = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const role = document.getElementById('f-role').value;
    const email = document.getElementById('f-email').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const zone = document.getElementById('f-zone').value.trim();
    const brand = document.getElementById('f-brand').value;
    const notes = document.getElementById('f-notes').value.trim();
    const rgpd = document.getElementById('f-rgpd').checked;

    if (!name || !email || !email.includes('@') || !rgpd) {
      formError.textContent =
        state.lang === 'en'
          ? 'Please enter your name, a valid email address, and accept the GDPR privacy policy.'
          : 'Por favor indique su nombre, un correo electrónico válido y acepte la cláusula RGPD / LOPDGDD.';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    const subject = `Solicitud de Presupuesto / Cita Showroom — ${brand}${zone ? ' (' + zone + ')' : ''}`;
    compiledBody = [
      'Hola Javier y equipo de Encimeras Cruz,',
      '',
      'Solicito presupuesto directo de fábrica / cita en el Showroom de Európolis (C/ Mónaco, 23):',
      '',
      `Nombre: ${name}`,
      `Tipo: ${role}`,
      `Correo: ${email}`,
      phone ? `Teléfono: ${phone}` : null,
      zone ? `Zona / Municipio: ${zone}` : null,
      `Superficie preferente: ${brand}`,
      `Despiece 2D configurado: ${currentDespieceTag()}`,
      notes ? `\nDetalles adicionales:\n${notes}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const href = 'mailto:encimeras@encimerascruz.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compiledBody);
    okMailto.href = href;
    form.hidden = true;
    formSuccess.hidden = false;
    window.location.href = href;
  });

  okCopy.addEventListener('click', async () => {
    if (!compiledBody) return;
    try {
      await navigator.clipboard.writeText(compiledBody);
      okCopy.textContent = state.lang === 'en' ? 'Copied' : 'Copiado';
    } catch (_) {}
  });

  // Initial Render
  syncControls();
  renderDespiece();
})();
