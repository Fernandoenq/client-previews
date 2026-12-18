/* ==========================================================================
   Estudio T27 · Cerramientos T27 — 2D Bioclimatic Pergola, Solar Orientation
   & Solarlux Glass Curtain Specifier (ES | EN · Zero 3D · Zero Prices)
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    es: {
      skip: 'Saltar al contenido principal',
      brand_sub: 'Cerramientos · Madrid',
      nav_proj: 'Áticos & Rooftops',
      nav_2d: 'Estudio Solar 2D',
      nav_brands: 'Solarlux & Renson',
      nav_showroom: 'C/ Téllez, 27',
      cta_header: 'Cita en Estudio',
      hero_h1: 'Pérgolas bioclimáticas, cortinas de cristal y jardines de invierno para vivir Madrid todo el año.',
      hero_lead:
        'Proyectamos e instalamos cerramientos arquitectónicos para áticos privados, chalets y rooftops de alta hostelería (como Picos Pardos en BLESS Hotel Madrid) como distribuidores oficiales de Solarlux, Renson, KE, K-Line y Gandia Blasco.',
      hero_btn_2d: 'Diseñar Terraza en 2D',
      hero_btn_visit: 'Visitar Exposición C/ Téllez 27',
      pt_lbl: 'Firmas oficiales en nuestro showroom de Retiro:',
      pr_h2: 'Terrazas, áticos y espacios gastronómicos ejecutados en Madrid.',
      pr_sub: 'Ingeniería ligera sin obra invasiva adaptada a normativa comunitaria y ordenanzas de Madrid.',
      f_all: 'Todos los Espacios',
      f_perg: 'Pérgolas Bioclimáticas',
      f_glass: 'Cortinas & Plegables',
      f_hor: 'Rooftops & Hostelería',
      tg_rooftop: 'Rooftop 5★ Salamanca',
      tg_bio: 'Pérgola & Celosías',
      tg_winter: 'Jardín de Invierno',
      tg_renson: 'Lamas Orientables',
      tg_solarlux: '100% Apertura Libre',
      tg_roof: 'Techo Acristalado',
      s2_t: 'Ático Madrid · Junto a Backsteen',
      s3_t: 'Invernadero Gastronómico',
      s4_t: 'Pérgola Renson + Vidrio Sin Perfiles',
      s5_t: 'Cortina de Cristal Solarlux',
      s6_t: 'Techo Móvil & Patio Jardín',
      s1_p: 'Cerramiento panorámico retráctil para terraza de alta hostelería en Calle Velázquez, garantizando vistas limpias al skyline madrileño los 365 días.',
      s2_p: 'Estructura bioclimática a medida con paneles correderos de lamas de madera natural, tiras LED cálidas perimetrales y drenaje oculto en pilares.',
      s3_p: 'Ampliación de comedor exterior con techo fijo de vidrio de control solar, cerramientos plegables perimetrales y climatización sin pérdida térmica.',
      s4_p: 'Lamas motorizadas orientables hasta 135°, estores verticales cortavientos Fixscreen integrados en viga y hojas correderas de vidrio templado.',
      s5_p: 'Hojas deslizantes y giratorias sin montantes verticales que se pliegan en un extremo sin alterar la estética de fachada de la comunidad.',
      s6_p: 'Cubierta telescópica motorizada con vidrio laminar de seguridad y guía inferior enrasada en pavimento de madera exterior sin tropiezos.',
      btn_load_2d: 'Simular en Estudio Solar 2D →',
      pl_h2: 'Estudio 2D de pérgola bioclimática, orientación solar y acristalamiento.',
      pl_sub: 'Dimensione su terraza privada o espacio de hostelería en Madrid para obtener la planta técnica 1:50, el número de hojas Solarlux y el confort solar.',
      lbl_space: 'Tipología de cerramiento',
      sp_atico: 'Ático Bioclimático',
      sp_hor: 'Terraza Hostelería / Hotel',
      sp_cort: 'Cortina Cristal Solarlux',
      sp_inv: 'Jardín de Invierno',
      lbl_w: 'Línea de fachada (ancho)',
      lbl_d: 'Salida / proyección exterior',
      lbl_louver: 'Apertura de lamas bioclimáticas / cubierta',
      lv_0: '0° Lluvia',
      lv_45: '45° Brisa',
      lv_90: '90° Cenital',
      lv_135: '135° Invierno',
      lbl_orient: 'Orientación solar en Madrid (40,4° N)',
      or_s: 'Sur',
      or_w: 'Oeste',
      or_e: 'Este',
      or_n: 'Norte',
      btn_send_t27: 'Solicitar Cita con Este Estudio',
      btn_svg_t27: 'Descargar Planta 2D (.SVG)',
      m1_dt: 'Superficie Útil',
      m2_dt: 'Hojas Solarlux',
      m3_dt: 'Estructura',
      m4_dt: 'Aforo Confort',
      br_h2: 'Ingeniería europea ensayada frente a viento, lluvia y sol de poniente.',
      br_sub: 'Selección exclusiva de sistemas certificados en nuestro estudio de la calle Téllez 27.',
      b1_h: 'Solarlux (Alemania) — Cortinas de Cristal y Jardines de Invierno',
      b1_p: 'Sistemas deslizantes-giratorios y plegables bifold con aislamiento acústico certificado, perfiles minimalistas y estanqueidad total frente a tormentas.',
      b2_h: 'Renson & KE Outdoor — Pérgolas Bioclimáticas y Fixscreen',
      b2_p: 'Cubiertas de lamas retráctiles y orientables con sensores de lluvia y viento, calefacción radiante integrada, sonido oculto y estores ZIP resistentes hasta 130 km/h.',
      b3_h: 'K-Line & Gandia Blasco — Ventanal Minimalista y Mobiliario',
      b3_p: 'Carpintería de hoja oculta de máxima entrada lumínica combinada con proyectos integrales de mobiliario exterior arquitectónico para áticos y hoteles.',
      sh_h2: 'Exposición y estudio técnico en el distrito de Retiro.',
      sh_sub: 'Pruebe en persona el deslizamiento de nuestras pérgolas y cortinas de cristal en C/ Téllez, 27.',
      sh_hours: 'Lunes a Viernes: 10:00 – 19:00 h · Sábados con cita previa',
      cv_title: 'Instalación Propia en Toda la Comunidad de Madrid',
      cv_desc: 'Madrid Centro, Salamanca, Retiro, Chamberí, Pozuelo, Majadahonda, Las Rozas, La Moraleja, Alcobendas, Boadilla y Rivas.',
      fm_title: 'Solicitar Cita en Showroom o Medición en Terraza',
      fm_name: 'Nombre y apellidos',
      fm_phone: 'Teléfono',
      fm_email: 'Correo electrónico',
      fm_profile: 'Tipo de proyecto',
      tp_1: 'Ático o Terraza Particular',
      tp_2: 'Porche o Jardín de Chalet',
      tp_3: 'Hostelería / Rooftop Hotel',
      tp_4: 'Estudio de Arquitectura / Interiorismo',
      fm_notes: 'Zona de Madrid, medidas aproximadas y sistema de interés',
      fm_submit: 'Enviar Solicitud a t27@comercialt27.com',
      fm_rgpd:
        'Responsable: Cerramientos T27, S.L. (CIF B86154960 · C/ Téllez, 27, 28007 Madrid). Finalidad: gestionar su cita técnica y presupuesto conforme al RGPD (UE) 2016/679 y la LOPDGDD 3/2018 española.',
      ok_h4: 'Solicitud técnica preparada para Estudio T27.',
      ok_p: 'Se ha abierto su aplicación de correo con el estudio dirigido a t27@comercialt27.com. También puede copiar el resumen a continuación.',
      ok_btn_m: 'Abrir Correo',
      ok_btn_c: 'Copiar Resumen',
      ft_entity:
        'CIF: B86154960 · Inscrita en el Registro Mercantil de Madrid (Legislación Española LSSI-CE Ley 34/2002)\nExposición y Oficinas: Calle Téllez, 27 · 28007 Madrid · Tel.: +34 91 434 10 40 · t27@comercialt27.com',
      ft_lssi: 'Aviso Legal (LSSI-CE España)',
      ft_priv: 'Política de Privacidad (RGPD / LOPDGDD)',
      ft_cook: 'Preferencias de Cookies (Guía AEPD)',
      btn_close: 'Cerrar',
      ck_text:
        'Utilizamos únicamente almacenamiento técnico necesario para el Estudio Solar 2D. No cargamos cookies analíticas ni publicitarias sin su consentimiento expreso (Guía AEPD / LOPDGDD 3/2018).',
      ck_rej: 'Rechazar',
      ck_acc: 'Aceptar'
    },
    en: {
      skip: 'Skip to main content',
      brand_sub: 'Outdoor Architecture · Madrid',
      nav_proj: 'Penthouses & Rooftops',
      nav_2d: '2D Solar & Glass Studio',
      nav_brands: 'Solarlux & Renson',
      nav_showroom: 'C/ Téllez, 27',
      cta_header: 'Book Showroom',
      hero_h1: 'Bioclimatic pergolas, frameless glass curtains and winter gardens for year-round Madrid living.',
      hero_lead:
        'We engineer and install architectural outdoor enclosures for private Madrid penthouses, villas, and 5-star hotel rooftops (including Picos Pardos at BLESS Hotel Madrid) as official partners of Solarlux, Renson, KE, K-Line and Gandia Blasco.',
      hero_btn_2d: 'Design Terrace in 2D',
      hero_btn_visit: 'Visit C/ Téllez 27 Showroom',
      pt_lbl: 'Official European brands at our Retiro showroom:',
      pr_h2: 'Terraces, penthouses and hospitality rooftops delivered across Madrid.',
      pr_sub: 'Clean architectural installations tailored to Madrid HOA facade rules and hospitality ordinances.',
      f_all: 'All Projects',
      f_perg: 'Bioclimatic Pergolas',
      f_glass: 'Frameless & Bifold Glass',
      f_hor: 'Rooftops & Hospitality',
      tg_rooftop: '5★ Salamanca Rooftop',
      tg_bio: 'Pergola & Louvers',
      tg_winter: 'Winter Garden',
      tg_renson: 'Rotating Louvers',
      tg_solarlux: '100% Clear Opening',
      tg_roof: 'Retractable Glass Roof',
      s2_t: 'Madrid Penthouse · With Backsteen',
      s3_t: 'Fine-Dining Glass Conservatory',
      s4_t: 'Renson Pergola + Frameless Glass',
      s5_t: 'Solarlux Slide-and-Turn Glass',
      s6_t: 'Motorised Glass Roof & Courtyard',
      s1_p: 'Retractable panoramic glazing for the 5-star rooftop lounge on Calle Velázquez, preserving unobstructed Madrid skyline views 365 days a year.',
      s2_p: 'Custom bioclimatic pergola with sliding natural timber louver shutters, warm perimeter LED strips, and concealed column drainage.',
      s3_p: 'All-season restaurant conservatory with solar-control glass roof, perimeter bifold doors, and thermal comfort.',
      s4_p: 'Motorised 135° rotating roof blades, windproof Fixscreen ZIP blinds integrated into the beam, and tempered glass panels.',
      s5_p: 'Frameless slide-and-turn panels stacking neatly to one side without altering community building facade sightlines.',
      s6_p: 'Telescopic laminated safety-glass roof paired with flush zero-step floor tracks over exterior timber decking.',
      btn_load_2d: 'Load in 2D Solar Studio →',
      pl_h2: '2D bioclimatic pergola, solar orientation & glazing studio.',
      pl_sub: 'Size your private Madrid terrace or hospitality rooftop to generate a 1:50 technical plan, Solarlux panel count, and solar comfort recommendation.',
      lbl_space: 'Enclosure typology',
      sp_atico: 'Bioclimatic Penthouse',
      sp_hor: 'Hotel / Restaurant Terrace',
      sp_cort: 'Solarlux Glass Curtain',
      sp_inv: 'Glazed Winter Garden',
      lbl_w: 'Facade line (width)',
      lbl_d: 'Exterior projection (depth)',
      lbl_louver: 'Bioclimatic louver / roof aperture',
      lv_0: '0° Rain Seal',
      lv_45: '45° Breeze',
      lv_90: '90° Zenith',
      lv_135: '135° Winter',
      lbl_orient: 'Madrid solar orientation (40.4° N)',
      or_s: 'South',
      or_w: 'West',
      or_e: 'East',
      or_n: 'North',
      btn_send_t27: 'Book Appointment with This Study',
      btn_svg_t27: 'Download 2D Plan (.SVG)',
      m1_dt: 'Covered Area',
      m2_dt: 'Solarlux Panels',
      m3_dt: 'Structure',
      m4_dt: 'Seated Capacity',
      br_h2: 'European outdoor engineering tested against wind, rain and western sun.',
      br_sub: 'Full-scale working systems ready to test at our Calle Téllez 27 studio in Madrid.',
      b1_h: 'Solarlux (Germany) — Frameless Glass Curtains & Winter Gardens',
      b1_p: 'Slide-and-turn and bifold glazing systems with certified acoustic reduction, slim sightlines, and storm-grade weather sealing.',
      b2_h: 'Renson & KE Outdoor — Bioclimatic Pergolas & Fixscreen',
      b2_p: 'Rotating and retractable louvered roofs with rain/wind sensors, integrated radiant heating, hidden audio, and 130 km/h windproof ZIP screens.',
      b3_h: 'K-Line & Gandia Blasco — Minimalist Glazing & Outdoor Furniture',
      b3_p: 'Concealed-sash thermal aluminium windows paired with complete architectural outdoor furniture curation for penthouses and hotels.',
      sh_h2: 'Showroom and technical studio in Retiro, Madrid.',
      sh_sub: 'Experience the smooth glide of our pergolas and glass curtains in person at C/ Téllez, 27.',
      sh_hours: 'Monday to Friday: 10:00 – 19:00 · Saturdays by appointment',
      cv_title: 'In-House Installation Across Greater Madrid',
      cv_desc: 'Madrid Centro, Salamanca, Retiro, Chamberí, Pozuelo, Majadahonda, Las Rozas, La Moraleja, Alcobendas, Boadilla and Rivas.',
      fm_title: 'Book Showroom Visit or On-Site Terrace Survey',
      fm_name: 'Full name',
      fm_phone: 'Phone number',
      fm_email: 'Email address',
      fm_profile: 'Project category',
      tp_1: 'Private Penthouse or Terrace',
      tp_2: 'Villa Porch or Garden',
      tp_3: 'Restaurant / Hotel Rooftop',
      tp_4: 'Architecture / Interior Design Studio',
      fm_notes: 'Madrid district, approximate dimensions & preferred system',
      fm_submit: 'Send Request to t27@comercialt27.com',
      fm_rgpd:
        'Controller: Cerramientos T27, S.L. (Tax ID B86154960 · C/ Téllez, 27, 28007 Madrid). Processed solely to manage your technical appointment and quotation under EU GDPR & Spanish LOPDGDD 3/2018.',
      ok_h4: 'Technical request ready for Estudio T27.',
      ok_p: 'Your email client has opened addressed to t27@comercialt27.com. You may also copy the summary below.',
      ok_btn_m: 'Open Email App',
      ok_btn_c: 'Copy Summary',
      ft_entity:
        'Tax ID (CIF): B86154960 · Registered at Registro Mercantil de Madrid (Spanish LSSI-CE Act 34/2002)\nShowroom & Studio: Calle Téllez, 27 · 28007 Madrid · Tel.: +34 91 434 10 40 · t27@comercialt27.com',
      ft_lssi: 'Legal Notice (Spanish LSSI-CE)',
      ft_priv: 'Privacy Policy (GDPR / LOPDGDD)',
      ft_cook: 'Cookie Preferences (AEPD Guide)',
      btn_close: 'Close',
      ck_text:
        'We only use strictly necessary technical storage for the 2D Solar Studio. No analytics or advertising cookies run without your explicit consent (Spanish AEPD Guide / LOPDGDD 3/2018).',
      ck_rej: 'Reject',
      ck_acc: 'Accept'
    }
  };

  const LEGAL_TEXTS = {
    es: {
      lssi:
        'AVISO LEGAL (Ley Española 34/2002 LSSI-CE, Art. 10): Titular del sitio web: Cerramientos T27, S.L. · CIF: B86154960 · Domicilio social y exposición en Calle Téllez, 27, 28007 Madrid (España), inscrita en el Registro Mercantil de Madrid. Contacto: t27@comercialt27.com · Tel. +34 91 434 10 40. Propiedad intelectual sujeta a la legislación española (RDL 1/1996).',
      rgpd:
        'POLÍTICA DE PRIVACIDAD (RGPD UE 2016/679 y LOPDGDD Española 3/2018): Responsable del tratamiento: Cerramientos T27, S.L. (CIF B86154960). Los datos facilitados se emplean únicamente para agendar citas en nuestro estudio de C/ Téllez 27 o visitas técnicas de medición, sin cesión a terceros. Puede ejercer sus derechos de acceso, rectificación, supresión y oposición en t27@comercialt27.com.'
    },
    en: {
      lssi:
        'LEGAL NOTICE (Spanish LSSI-CE Act 34/2002, Art. 10): Website owner: Cerramientos T27, S.L. · Tax ID (CIF): B86154960 · Showroom & registered office at Calle Téllez, 27, 28007 Madrid, Spain. Registered at Registro Mercantil de Madrid. Contact: t27@comercialt27.com · Tel. +34 91 434 10 40. Governed by Spanish law.',
      rgpd:
        'PRIVACY POLICY (EU GDPR 2016/679 & Spanish LOPDGDD 3/2018): Data Controller: Cerramientos T27, S.L. (CIF B86154960). Contact data is processed exclusively to schedule showroom appointments or terrace measurements in Madrid. Exercise data rights via t27@comercialt27.com.'
    }
  };

  const state = {
    lang: 'es',
    space: 'atico', // atico | horeca | cortina | invierno
    widthM: 6.0,
    depthM: 4.0,
    angle: 45, // 0 | 45 | 90 | 135
    orient: 'sur', // sur | oeste | este | norte
    refLabel: 'Estudio T27 · Madrid'
  };

  const elSvg = document.getElementById('t27-plan-svg');
  const inpW = document.getElementById('t-width');
  const inpD = document.getElementById('t-depth');
  const outW = document.getElementById('out-t-width');
  const outD = document.getElementById('out-t-depth');
  const elCode = document.getElementById('ts-code');
  const elRef = document.getElementById('ts-ref');
  const elClimT = document.getElementById('clim-title');
  const elClimD = document.getElementById('clim-desc');
  const mSurf = document.getElementById('m-surf');
  const mPanels = document.getElementById('m-panels');
  const mCols = document.getElementById('m-cols');
  const mCap = document.getElementById('m-cap');

  function fmt(n, dec = 1) {
    const s = n.toFixed(dec);
    return state.lang === 'en' ? s : s.replace('.', ',');
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-lang', state.lang);

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.setLang === state.lang);
    });

    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const k = node.getAttribute('data-i18n');
      if (!dict[k]) return;
      if (k === 'ft_entity') {
        node.innerHTML = dict[k].replace(/\n/g, '<br />');
      } else {
        node.textContent = dict[k];
      }
    });

    const cNotes = document.getElementById('c-notes');
    if (cNotes && !cNotes.dataset.prefilled) {
      cNotes.placeholder =
        state.lang === 'en'
          ? 'Madrid district or municipality, approximate terrace dimensions, and preferred system (bioclimatic pergola, glass curtain or winter garden).'
          : 'Indique municipio o barrio de Madrid, dimensiones aproximadas y si desea pérgola bioclimática, cortina de cristal o techo móvil.';
    }

    renderTerrace();
  }

  function computeTerrace() {
    const isEn = state.lang === 'en';
    const area = state.widthM * state.depthM;

    // Renson single-span max ~6.2m before adding coupled module & center post
    const modules = state.widthM <= 6.0 ? 1 : 2;
    const frontPosts = modules + 1;

    // Solarlux glass panels (~0.75m nominal leaf width along front line)
    const frontLeaves = Math.max(4, Math.round(state.widthM / 0.75));
    const leafCm = Math.round((state.widthM * 100) / frontLeaves);

    // Comfort capacity: HoReCa tables (1.8 m2/guest) vs Private lounge/dining
    let capText = '';
    if (state.space === 'horeca') {
      const tables = Math.max(4, Math.floor(area / 3.1));
      const guests = tables * 2;
      capText = isEn ? `${guests} – ${guests + 6} guests` : `${guests} – ${guests + 6} comensales`;
    } else {
      const seats = Math.max(4, Math.min(18, Math.round(area / 2.4)));
      capText = isEn ? `${seats} – ${seats + 2} seats` : `${seats} – ${seats + 2} plazas`;
    }

    const spaceName = {
      atico: isEn ? 'BIOCLIMATIC PENTHOUSE' : 'ÁTICO BIOCLIMÁTICO',
      horeca: isEn ? 'HOSPITALITY TERRACE' : 'TERRAZA HOSTELERÍA',
      cortina: isEn ? 'SOLARLUX GLASS CURTAIN' : 'CORTINA CRISTAL SOLARLUX',
      invierno: isEn ? 'WINTER GARDEN' : 'JARDÍN DE INVIERNO'
    }[state.space];

    const orientAdvice = {
      sur: isEn
        ? 'South orientation in Madrid: 45° louvers block high summer sun while 135° captures low winter warmth.'
        : 'Orientación Sur en Madrid: lamas a 45° bloquean la radiación estival de mediodía y a 135° captan calor solar en invierno.',
      oeste: isEn
        ? 'West afternoon sun (poniente): we recommend adding a motorized vertical Fixscreen ZIP blind on the west beam.'
        : 'Sol de poniente (Oeste): recomendamos integrar estor vertical cortavientos Fixscreen ZIP en el frontal oeste.',
      este: isEn
        ? 'East morning sun: gentle morning light with frameless Solarlux panels folded open for natural cross-breeze.'
        : 'Orientación Este: sol suave de mañana con apertura total de hojas Solarlux plegadas en un extremo.',
      norte: isEn
        ? 'North orientation: 90° zenith louver aperture or Solarlux glass roof maximises year-round natural daylight.'
        : 'Orientación Norte: lamas a 90° o cubierta acristalada Solarlux para maximizar la luz cenital natural.'
    }[state.orient];

    return { area, modules, frontPosts, frontLeaves, leafCm, capText, spaceName, orientAdvice };
  }

  function renderTerrace() {
    const isEn = state.lang === 'en';
    const tr = computeTerrace();

    if (outW) outW.textContent = `${fmt(state.widthM)} m`;
    if (outD) outD.textContent = `${fmt(state.depthM)} m`;

    if (elCode) {
      elCode.textContent = `${isEn ? '2D PLAN 1:50' : 'PLANTA 1:50'} · ${tr.spaceName} (${fmt(state.widthM)} × ${fmt(state.depthM)} m · ${state.angle}°)`;
    }
    if (elRef) elRef.textContent = state.refLabel;

    if (mSurf) mSurf.textContent = `${fmt(tr.area)} m²`;
    if (mPanels) mPanels.textContent = isEn ? `${tr.frontLeaves} panels (${tr.leafCm} cm)` : `${tr.frontLeaves} hojas (${tr.leafCm} cm)`;
    if (mCols) {
      mCols.textContent = isEn
        ? `${tr.modules} bay${tr.modules > 1 ? 's' : ''} · ${tr.frontPosts} posts`
        : `${tr.modules} módulo${tr.modules > 1 ? 's' : ''} · ${tr.frontPosts} pilares`;
    }
    if (mCap) mCap.textContent = tr.capText;

    if (elClimT && elClimD) {
      const orWord = {
        sur: isEn ? 'South' : 'Sur',
        oeste: isEn ? 'West' : 'Oeste',
        este: isEn ? 'East' : 'Este',
        norte: isEn ? 'North' : 'Norte'
      }[state.orient];
      elClimT.textContent = isEn
        ? `Madrid Microclimate Spec (${orWord} · ${fmt(tr.area)} m²)`
        : `Especificación Climática Madrid (${orWord} · ${fmt(tr.area)} m²)`;
      elClimD.textContent = tr.orientAdvice;
    }

    drawTerraceSvg(tr, isEn);
  }

  function drawTerraceSvg(tr, isEn) {
    if (!elSvg) return;

    // Scaled terrace footprint inside 760x465 viewBox (clear of right-hand compass & louver badges)
    const tW = (state.widthM - 3.0) / (12.0 - 3.0);
    const tD = (state.depthM - 2.0) / (6.5 - 2.0);
    const W = Math.round(300 + tW * 214); // 300..514 px
    const H = Math.round(168 + tD * 140); // 168..308 px
    const xCenter = 342;
    const x0 = Math.round(xCenter - W / 2);
    const x1 = x0 + W;
    const y0 = 78; // Top host building facade wall
    const y1 = y0 + H; // Outer terrace glass curtain / beam line

    // Louver / Roof Visual Texture inside [x0..x1, y0..y1]
    let roofOverlaySvg = '';
    if (state.space === 'invierno' || state.space === 'cortina') {
      // Glazed safety-glass rafters
      const rafters = Math.max(4, Math.round(state.widthM * 1.1));
      const rStep = W / rafters;
      for (let i = 1; i < rafters; i++) {
        const rx = Math.round(x0 + i * rStep);
        roofOverlaySvg += `<line x1="${rx}" y1="${y0}" x2="${rx}" y2="${y1}" stroke="#B8C8D4" stroke-width="1.4" />`;
      }
    } else {
      // Bioclimatic rotating louvers rendered according to angle (0, 45, 90, 135)
      const bladeCount = Math.max(7, Math.round(H / 18));
      const bStep = (H - 16) / bladeCount;
      const strokeW = state.angle === 0 ? 4.2 : state.angle === 90 ? 1.3 : 2.6;
      const bladeOpacity = state.angle === 0 ? '0.22' : state.angle === 90 ? '0.10' : '0.16';
      for (let b = 0; b < bladeCount; b++) {
        const by = Math.round(y0 + 10 + b * bStep);
        roofOverlaySvg += `<line x1="${x0 + 6}" y1="${by}" x2="${x1 - 6}" y2="${by}" stroke="#4D592B" stroke-width="${strokeW}" stroke-opacity="${bladeOpacity}" />`;
      }
    }

    // Interior Furniture Layout: HoReCa Tables vs Penthouse Dining + Lounge
    let furnitureSvg = '';
    if (state.space === 'horeca') {
      const cols = Math.max(2, Math.min(6, Math.floor((W - 40) / 86)));
      const rows = Math.max(1, Math.min(3, Math.floor((H - 44) / 82)));
      const cellW = (W - 36) / cols;
      const cellH = (H - 40) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const tx = Math.round(x0 + 18 + cellW * (c + 0.5) - 16);
          const ty = Math.round(y0 + 20 + cellH * (r + 0.5) - 16);
          furnitureSvg += `
            <g stroke="#7A8072" stroke-width="1.1" fill="#FFFFFF">
              <rect x="${tx}" y="${ty}" width="32" height="32" rx="3" />
              <rect x="${tx + 8}" y="${ty - 7}" width="16" height="5" rx="1.5" />
              <rect x="${tx + 8}" y="${ty + 34}" width="16" height="5" rx="1.5" />
            </g>`;
        }
      }
    } else {
      // Penthouse outdoor dining table on left + Gandia Blasco L-lounge on right
      const tblW = Math.min(108, Math.round(W * 0.34));
      const tblH = 44;
      const tblX = x0 + 28;
      const tblY = Math.round(y0 + (H - tblH) / 2);

      const lngW = Math.min(96, Math.round(W * 0.28));
      const lngH = Math.min(72, Math.round(H * 0.42));
      const lngX = x1 - lngW - 28;
      const lngY = Math.round(y0 + (H - lngH) / 2);

      furnitureSvg = `
        <g stroke="#7A8072" stroke-width="1.2" fill="#FFFFFF">
          <rect x="${tblX}" y="${tblY}" width="${tblW}" height="${tblH}" rx="3" />
          <rect x="${lngX}" y="${lngY}" width="${lngW}" height="22" rx="2" />
          <rect x="${lngX + lngW - 22}" y="${lngY}" width="22" height="${lngH}" rx="2" />
          <rect x="${lngX + 14}" y="${lngY + 32}" width="${Math.max(24, lngW - 46)}" height="24" rx="2" fill="#F6F4EE" />
        </g>`;
    }

    // Solarlux Frameless Glass Panels along outer edge y1 + Folded Parking Stack on Left
    const leafW = W / tr.frontLeaves;
    let glassPanelsSvg = '';
    for (let i = 0; i < tr.frontLeaves; i++) {
      const lx = Math.round(x0 + i * leafW);
      glassPanelsSvg += `
        <line x1="${lx + 2}" y1="${y1}" x2="${Math.round(lx + leafW - 2)}" y2="${y1}" stroke="#2F6F8F" stroke-width="3.2" />
        <circle cx="${lx + 2}" cy="${y1}" r="1.8" fill="#191B17" />`;
    }
    // Folded glass stack indicator at left post (Solarlux slide-and-turn parking bundle)
    glassPanelsSvg += `
      <g stroke="#2F6F8F" stroke-width="1.6">
        <line x1="${x0 + 6}" y1="${y1 - 4}" x2="${x0 + 6}" y2="${y1 - 24}" />
        <line x1="${x0 + 10}" y1="${y1 - 4}" x2="${x0 + 10}" y2="${y1 - 24}" />
        <line x1="${x0 + 14}" y1="${y1 - 4}" x2="${x0 + 14}" y2="${y1 - 24}" />
      </g>`;

    // Structural Extruded Aluminum Posts (2 corner posts + optional mid post if > 6.0m)
    let postsSvg = `
      <rect x="${x0 - 5}" y="${y1 - 5}" width="10" height="10" fill="#191B17" />
      <rect x="${x1 - 5}" y="${y1 - 5}" width="10" height="10" fill="#191B17" />`;
    if (tr.modules > 1) {
      const xm = Math.round((x0 + x1) / 2);
      postsSvg += `
        <line x1="${xm}" y1="${y0}" x2="${xm}" y2="${y1}" stroke="#191B17" stroke-width="3.5" />
        <rect x="${xm - 5}" y="${y1 - 5}" width="10" height="10" fill="#191B17" />`;
    }

    // West wind/sun Fixscreen ZIP highlight when orient === 'oeste'
    const westFixscreenSvg =
      state.orient === 'oeste'
        ? `<line x1="${x0}" y1="${y0 + 6}" x2="${x0}" y2="${y1 - 6}" stroke="#C47D2B" stroke-width="4" stroke-dasharray="6,3" />`
        : '';

    // Solar Compass & Louver Angle Mini Cross-Section Badge (Top-Right corner of CAD sheet)
    const sunAngles = { sur: 90, oeste: 180, este: 0, norte: 270 };
    const angRad = ((sunAngles[state.orient] || 90) * Math.PI) / 180;
    const cx = 696;
    const cy = 96;
    const sx = Math.round(cx + Math.cos(angRad) * 24);
    const sy = Math.round(cy + Math.sin(angRad) * 24);

    // Mini Louver Blade angle preview (3 blades at bottom-right badge)
    const lvRad = ((state.angle - 15) * Math.PI) / 180;
    const dx = Math.round(Math.cos(lvRad) * 9);
    const dy = Math.round(Math.sin(lvRad) * 9);
    let miniBlades = '';
    for (let k = 0; k < 3; k++) {
      const bx = 676 + k * 20;
      const by = 374;
      miniBlades += `<line x1="${bx - dx}" y1="${by + dy}" x2="${bx + dx}" y2="${by - dy}" stroke="#4D592B" stroke-width="3" stroke-linecap="round" />`;
    }

    elSvg.innerHTML = `
      <defs>
        <pattern id="t27-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ECE9DF" stroke-width="0.8" />
        </pattern>
      </defs>

      <rect width="760" height="465" fill="#FAF9F5" />
      <rect width="760" height="465" fill="url(#t27-grid)" />

      <!-- Top CAD Header -->
      <text x="26" y="24" font-family="DM Sans, sans-serif" font-size="10.5" font-weight="700" fill="#4D592B" letter-spacing="0.06em">${
        isEn ? 'ESTUDIO T27 MADRID · 1:50 OUTDOOR ENCLOSURE PLAN' : 'ESTUDIO T27 MADRID · PLANTA TÉCNICA EXTERIOR 1:50'
      }</text>
      <text x="734" y="24" text-anchor="end" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#4C5046">SOLARLUX · RENSON · K-LINE</text>
      <line x1="26" y1="34" x2="734" y2="34" stroke="#DAD5C7" stroke-width="1" />

      <!-- Existing Building Host Wall -->
      <rect x="${x0 - 18}" y="${y0 - 16}" width="${W + 36}" height="16" fill="#2A2D27" />
      <text x="${xCenter}" y="${y0 - 4}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#F6F4EE" letter-spacing="0.08em">${
        isEn ? 'EXISTING BUILDING FACADE WALL' : 'MURO FACHADA VIVIENDA / LOCAL'
      }</text>

      <!-- Terrace Decking & Structure -->
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#FFFDF8" stroke="#191B17" stroke-width="3" />
      ${furnitureSvg}
      ${roofOverlaySvg}
      ${westFixscreenSvg}
      ${glassPanelsSvg}
      ${postsSvg}

      <!-- Center Zone Stamp -->
      <rect x="${xCenter - 78}" y="${y1 + 12}" width="156" height="20" rx="4" fill="#EDF0E3" />
      <text x="${xCenter}" y="${y1 + 25}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="700" fill="#39431F">${
        isEn ? `${tr.frontLeaves} SOLARLUX PANELS` : `${tr.frontLeaves} HOJAS SOLARLUX SIN PERFIL`
      }</text>

      <!-- Dimension Lines (Meters) -->
      <g stroke="#4C5046" stroke-width="1.1" fill="#191B17" font-family="DM Sans, sans-serif" font-size="10.5" font-weight="700">
        <!-- Width Bottom -->
        <line x1="${x0}" y1="${y1 + 48}" x2="${x1}" y2="${y1 + 48}" />
        <line x1="${x0}" y1="${y1 + 42}" x2="${x0}" y2="${y1 + 54}" />
        <line x1="${x1}" y1="${y1 + 42}" x2="${x1}" y2="${y1 + 54}" />
        <rect x="${xCenter - 40}" y="${y1 + 39}" width="80" height="17" fill="#FAF9F5" stroke="none" />
        <text x="${xCenter}" y="${y1 + 52}" text-anchor="middle" stroke="none">${fmt(state.widthM)} m</text>

        <!-- Projection Left -->
        <line x1="${x0 - 24}" y1="${y0}" x2="${x0 - 24}" y2="${y1}" />
        <line x1="${x0 - 30}" y1="${y0}" x2="${x0 - 18}" y2="${y0}" />
        <line x1="${x0 - 30}" y1="${y1}" x2="${x0 - 18}" y2="${y1}" />
        <text x="${x0 - 32}" y="${Math.round((y0 + y1) / 2) + 4}" text-anchor="end" stroke="none">${fmt(state.depthM)} m</text>
      </g>

      <!-- Right Solar Azimuth Compass Widget -->
      <g>
        <circle cx="${cx}" cy="${cy}" r="24" fill="#FFFFFF" stroke="#BFB9A9" stroke-width="1.2" />
        <text x="${cx}" y="${cy - 12}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="700" fill="#6E7367">N</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="700" fill="#6E7367">S</text>
        <line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" stroke="#C47D2B" stroke-width="2" />
        <circle cx="${sx}" cy="${sy}" r="5" fill="#C47D2B" />
        <text x="${cx}" y="${cy + 40}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8.8" font-weight="700" fill="#4C5046">${
          isEn ? { sur: 'SOUTH', oeste: 'WEST', este: 'EAST', norte: 'NORTH' }[state.orient] : state.orient.toUpperCase()
        }</text>
      </g>

      <!-- Bottom-Right Louver Cross-Section Detail -->
      <g>
        <rect x="656" y="348" width="80" height="46" rx="5" fill="#FFFFFF" stroke="#BFB9A9" stroke-width="1" />
        <text x="696" y="360" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" font-weight="700" fill="#6E7367">${
          isEn ? 'LOUVERS' : 'LAMAS'
        } ${state.angle}°</text>
        ${miniBlades}
      </g>

      <!-- Footer Legend -->
      <text x="26" y="448" font-family="DM Sans, sans-serif" font-size="9.2" font-weight="600" fill="#6E7367">${
        isEn
          ? `AREA: ${fmt(tr.area)} SQ.M · HIDDEN DRAINAGE IN POSTS · C/ TÉLLEZ 27, MADRID (CIF B86154960)`
          : `SUPERFICIE: ${fmt(tr.area)} M² · DRENAJE OCULTO EN PILARES · C/ TÉLLEZ 27, MADRID (CIF B86154960)`
      }</text>
    `;
  }

  /* ------------------------------------------------------------------------
     INTERACTIONS
     ------------------------------------------------------------------------ */

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.space-card').forEach((c) => {
        c.hidden = !(cat === 'all' || c.dataset.cat === cat);
      });
    });
  });

  document.querySelectorAll('[data-load-terrace]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = (btn.dataset.loadTerrace || '').split('|');
      if (p.length >= 6) {
        state.space = p[0];
        state.widthM = Number(p[1]) || 6.0;
        state.depthM = Number(p[2]) || 4.0;
        state.angle = Number(p[3]) || 45;
        state.orient = p[4];
        state.refLabel = p[5];

        if (inpW) inpW.value = String(state.widthM);
        if (inpD) inpD.value = String(state.depthM);

        document.querySelectorAll('[data-space]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.space === state.space)
        );
        document.querySelectorAll('[data-angle]').forEach((b) =>
          b.classList.toggle('is-active', Number(b.dataset.angle) === state.angle)
        );
        document.querySelectorAll('[data-orient]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.orient === state.orient)
        );

        renderTerrace();
        const sec = document.getElementById('estudio-terraza-2d');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('[data-space]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.space = btn.dataset.space;
      document.querySelectorAll('[data-space]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderTerrace();
    });
  });

  if (inpW) {
    inpW.addEventListener('input', () => {
      state.widthM = Number(inpW.value);
      renderTerrace();
    });
  }
  if (inpD) {
    inpD.addEventListener('input', () => {
      state.depthM = Number(inpD.value);
      renderTerrace();
    });
  }

  document.querySelectorAll('[data-angle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.angle = Number(btn.dataset.angle);
      document.querySelectorAll('[data-angle]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderTerrace();
    });
  });

  document.querySelectorAll('[data-orient]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.orient = btn.dataset.orient;
      document.querySelectorAll('[data-orient]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderTerrace();
    });
  });

  // Download standalone 2D SVG Plan
  const btnSvg = document.getElementById('btn-svg-t27');
  if (btnSvg && elSvg) {
    btnSvg.addEventListener('click', () => {
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(elSvg);
      if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
        source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `estudio-t27-terraza-2d-${state.widthM}x${state.depthM}m.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  // Send 2D Solar Study into C/ Téllez 27 Appointment Form
  const btnSend = document.getElementById('btn-send-t27');
  if (btnSend) {
    btnSend.addEventListener('click', () => {
      const tr = computeTerrace();
      const cNotes = document.getElementById('c-notes');
      const isEn = state.lang === 'en';
      if (cNotes) {
        cNotes.dataset.prefilled = '1';
        cNotes.value = isEn
          ? `2D Terrace Study: ${tr.spaceName} · ${fmt(state.widthM)} × ${fmt(state.depthM)} m (${fmt(tr.area)} m²) · ${tr.frontLeaves} Solarlux panels · Louvers ${state.angle}° · Orientation: ${state.orient.toUpperCase()} · Capacity: ${tr.capText}. Madrid district / street: `
          : `Estudio Solar 2D: ${tr.spaceName} · ${fmt(state.widthM)} × ${fmt(state.depthM)} m (${fmt(tr.area)} m²) · ${tr.frontLeaves} hojas Solarlux · Lamas ${state.angle}° · Orientación: ${state.orient.toUpperCase()} · Aforo: ${tr.capText}. Barrio o municipio en Madrid: `;
      }
      const expo = document.getElementById('exposicion');
      if (expo) expo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const cName = document.getElementById('c-name');
        if (cName) cName.focus();
      }, 450);
    });
  }

  // Form Submission
  const form = document.getElementById('t27-form');
  const fmErr = document.getElementById('fm-err');
  const fmOk = document.getElementById('fm-ok');
  const okMail = document.getElementById('ok-mail');
  const okCopy = document.getElementById('ok-copy');
  let savedSummary = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isEn = state.lang === 'en';
      const name = (document.getElementById('c-name')?.value || '').trim();
      const phone = (document.getElementById('c-phone')?.value || '').trim();
      const email = (document.getElementById('c-email')?.value || '').trim();
      const type = document.getElementById('c-type')?.value || '';
      const notes = (document.getElementById('c-notes')?.value || '').trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fmErr) {
          fmErr.hidden = false;
          fmErr.textContent = isEn
            ? 'Please enter your name and a valid email address so Estudio T27 can confirm your appointment.'
            : 'Por favor, indique su nombre y un correo electrónico válido para confirmar su cita en Estudio T27.';
        }
        return;
      }
      if (fmErr) fmErr.hidden = true;

      const subject = isEn
        ? `Showroom / Terrace Survey — ${name} (${fmt(state.widthM)}x${fmt(state.depthM)}m Madrid)`
        : `Solicitud Cita Estudio T27 — ${name} (${fmt(state.widthM)}x${fmt(state.depthM)}m Madrid)`;

      savedSummary = [
        `Nombre / Contact: ${name}`,
        `Teléfono: ${phone || '—'}`,
        `Email: ${email}`,
        `Proyecto: ${type}`,
        `Detalle: ${notes || `${state.space} · ${state.widthM} × ${state.depthM} m`}`
      ].join('\n');

      const href = `mailto:t27@comercialt27.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(savedSummary)}`;
      if (okMail) okMail.href = href;
      form.hidden = true;
      if (fmOk) fmOk.hidden = false;
      window.location.href = href;
    });
  }

  if (okCopy) {
    okCopy.addEventListener('click', () => {
      if (!savedSummary || !navigator.clipboard) return;
      navigator.clipboard.writeText(savedSummary).then(() => {
        const orig = okCopy.textContent;
        okCopy.textContent = state.lang === 'en' ? 'Copied ✓' : 'Copiado ✓';
        setTimeout(() => {
          okCopy.textContent = orig;
        }, 1800);
      });
    });
  }

  // Legal Drawer (Spanish LSSI-CE & RGPD)
  const legalBox = document.getElementById('legal-box');
  const legalText = document.getElementById('legal-box-text');
  const btnLegalClose = document.getElementById('btn-legal-close');

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.legal;
      if (!legalBox || !legalText) return;
      legalText.textContent = LEGAL_TEXTS[state.lang][k] || '';
      legalBox.hidden = false;
      legalBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  if (btnLegalClose && legalBox) {
    btnLegalClose.addEventListener('click', () => {
      legalBox.hidden = true;
    });
  }

  // Symmetric AEPD Cookie Bar
  const ckBar = document.getElementById('cookie-bar');
  const ckRej = document.getElementById('ck-reject');
  const ckAcc = document.getElementById('ck-accept');
  const btnCkOpen = document.getElementById('btn-cookies-open');
  const CK_KEY = 't27_aepd_cookies_v1';

  try {
    if (ckBar && !localStorage.getItem(CK_KEY)) {
      ckBar.hidden = false;
    }
  } catch (_) {
    if (ckBar) ckBar.hidden = false;
  }

  function saveCk(val) {
    try {
      localStorage.setItem(CK_KEY, val);
    } catch (_) {}
    if (ckBar) ckBar.hidden = true;
  }

  if (ckRej) ckRej.addEventListener('click', () => saveCk('rejected'));
  if (ckAcc) ckAcc.addEventListener('click', () => saveCk('accepted'));
  if (btnCkOpen && ckBar) {
    btnCkOpen.addEventListener('click', () => {
      ckBar.hidden = false;
    });
  }

  renderTerrace();
})();
