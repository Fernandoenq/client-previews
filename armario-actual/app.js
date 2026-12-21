(function () {
  'use strict';

  const I18N = {
    es: {
      skip: 'Saltar al contenido principal',
      stripBadge: 'Fabricantes directos desde 1997 · Sin intermediarios',
      brandTag: 'Fábrica y Exposición en Valencia · Desde 1997',
      navCol: 'Sistemas a Medida',
      nav2d: 'Estudio 2D (.SVG)',
      navReal: 'Obras en Valencia',
      navShow: 'Exposición General Avilés',
      navBtn: 'Pedir Cita y Medición',
      heroH1: 'Armarios Empotrados y Vestidores a Medida, Directos de Fábrica en Valencia.',
      heroLead: 'Desde 1997 controlamos todo el proceso sin intermediarios: selección de tableros y herrajes, mecanizado al milímetro para salvar pilares o vigas, e instalación limpia con montadores propios en Valencia capital y toda el área metropolitana.',
      heroCta1: 'Diseñar Hueco e Interior en 2D (.SVG)',
      heroCta2: 'Solicitar Cita en Exposición',
      hl1K: 'Trayectoria',
      hl1V: 'Desde 1997 · 29 Años',
      hl2K: 'Producción',
      hl2V: 'Integración Vertical Directa',
      hl3K: 'Reputación Local',
      hl3V: '4,8 ★ (57 Reseñas Google)',
      hl4K: 'Tienda Exposición',
      colH2: 'Carpintería Interior Adaptada a Cada Hueco Real.',
      colSub: 'Aprovechamos de suelo a techo sin tapetas falsas ni huecos muertos, personalizando tanto el frente arquitectónico como el orden interior.',
      c1Title: 'Puertas Correderas y Abatibles de Suelo a Techo',
      c1Desc: 'Guías ocultas con freno amortiguado ideales para dormitorios con paso ajustado frente a la cama, o frentes abatibles con apertura 105° en lacado seda, cristal o madera.',
      c2Title: 'Vestidores Abiertos, en L, en U o Acristalados',
      c2Desc: 'Diseño ergonómico por zonas (colgado largo, doble barra, calzado y maletero continuo), salvando columnas, vigas o falsos techos de climatización al milímetro.',
      c3Title: 'Cajoneras Lino, LED Fresado y Herrajes Extraíbles',
      c3Desc: 'Cajoneras a medida con cierre suave, frentes vitrina, organizadores joyero, pantaloneros, zapateros telescópicos e iluminación LED integrada en los costados.',
      stH2: 'Estudio 2D de Hueco, Frentes y Distribución Interior.',
      stSub: 'Introduce las medidas reales de tu pared en milímetros, alterna entre puertas cerradas e interior equipado, y descarga el alzado técnico .SVG a escala 1:25.',
      stTypeLbl: 'Tipología Constructiva',
      tpCorr: 'Correderas',
      tpAbat: 'Abatibles',
      tpVest: 'Vestidor Abierto',
      stViewLbl: 'Modo de Inspección del Alzado',
      vwInt: 'Distribución Interior',
      vwExt: 'Frente Exterior Cerrado',
      lblW: 'Ancho del Hueco',
      lblH: 'Altura Suelo–Techo',
      lblD: 'Fondo Disponible',
      dep650: '650 mm — Óptimo Correderas (550 útil)',
      dep600: '600 mm — Estándar Percha Adulto',
      dep500: '500 mm — Fondo Reducido / Pasillo',
      lblFin: 'Acabado Tablero y Frentes',
      finRoble: 'Roble Natural + Interior Lino Cancún',
      finBlanco: 'Lacado Blanco Seda Mate',
      finVit: 'Frente Aspa / Cristal Traslúcido',
      lblLed: 'Integrar tiras LED verticales fresadas, joyero y pantalonero extraíble',
      tsModK: 'Modulación Simétrica',
      tsLoftK: 'Maletero Superior Continuo',
      tsEqK: 'Equipamiento Interior',
      tsErgK: 'Validación Ergonómica',
      btnAttach: 'Adjuntar Diseño a Solicitud de Cita',
      btnSvg: 'Descargar Plano .SVG (1:25)',
      cadFoot: 'MEDICIÓN LÁSER DEFINITIVA EN VIVIENDA',
      prH2: 'Montajes Reales en Viviendas de Valencia.',
      prSub: 'Instalaciones ejecutadas por nuestros propios carpinteros en Campanar, Benimaclet, Patraix, Primado Reig y área metropolitana.',
      p1T: 'Vestidor en L con Columna Central · Valencia',
      p1D: 'Aprovechamiento total bajo climatización por conductos con estantería central simétrica, doble barra de colgado y cajonera lateral.',
      p2T: 'Encuentro Esquinero y Cómoda · Campanar',
      p2D: 'Rincón accesible sin pilares ciegos que bloqueen la ropa, rematado con cajonera exterior de gran capacidad a juego con el pavimento.',
      p3T: 'Iluminación LED Vertical & Extracción Total',
      p3D: 'Perfilería LED fresada en los costados con encendido automático y guías ocultas de extracción total para ver todo el fondo del cajón.',
      shH2: 'Exposición Propia en Av. del General Avilés, 57.',
      shSub: 'Toca los tableros, comprueba la suavidad de las guías y diseña tu armario directamente con quienes lo fabrican.',
      shCopy: 'Desde 1997 trabajamos sin distribuidores externos ni franquicias. Esa integración vertical nos permite responder personalmente desde el primer boceto en nuestra tienda de Campanar hasta el ajuste final de cada puerta en tu domicilio.',
      revNum: '4,8 / 5,0 en Google (57 reseñas en Valencia)',
      revNote: 'Atención personalizada con cita previa en tienda, medición técnica en obra o vivienda habitada y montaje limpio por carpinteros propios.',
      bkH2: 'Pide Presupuesto o Cita Previa en Valencia.',
      bkSub: 'Trato directo con fábrica y ventaja exclusiva para solicitudes iniciadas desde la web.',
      bkLead: 'Envíanos las medidas aproximadas de tu hueco (o adjunta el plano que acabas de configurar en el Estudio 2D) para preparar una valoración sin compromiso o reservar cita en nuestra exposición de General Avilés.',
      stAddrK: 'Tienda & Exposición en Valencia',
      stTelK: 'Atención Directa & Cita Previa',
      stAreaK: 'Cobertura de Medición y Montaje Propio',
      stAreaV: 'Valencia capital (Campanar, Ruzafa, Pla del Real, Benimaclet, Patraix, Cortes Valencianas) y área metropolitana (Paterna, Burjassot, Mislata, Xirivella, Torrent, Rocafort).',
      btnRem: 'Quitar',
      fName: 'Nombre y Apellidos *',
      fTel: 'Teléfono / Móvil *',
      fMail: 'Correo Electrónico *',
      fType: 'Proyecto a Medida *',
      op1: 'Armario Empotrado Puertas Correderas',
      op2: 'Armario Empotrado Puertas Abatibles',
      op3: 'Vestidor a Medida (Lineal / L / U)',
      op4: 'Cajoneras e Interior de Armario',
      op5: 'Cita Previa en Exposición General Avilés, 57',
      fZone: 'Barrio o Municipio *',
      fNotes: 'Medidas Aproximadas (Ancho × Alto × Fondo) y Detalles *',
      fRgpd: 'He leído y acepto el tratamiento de mis datos por Armario Actual conforme al RGPD y la LOPDGDD 3/2018 para gestionar mi presupuesto o cita previa.',
      fSend: 'Enviar Solicitud Directa a info@armarioactual.com',
      fFoot: 'Abre tu gestor de correo dirigido a info@armarioactual.com (con referencia web para tu ventaja directa de fábrica) para que puedas adjuntar fotos del hueco si lo deseas.',
      ftAviso: 'Aviso Legal (LSSI-CE)',
      ftPriv: 'Privacidad (RGPD / LOPDGDD)',
      ftCook: 'Política de Cookies (AEPD)',
      ftMade: 'Fabricantes directos en Valencia · Sin intermediarios',
      aepdText: 'Privacidad y Cookies (Guía AEPD / RGPD): Utilizamos únicamente almacenamiento técnico local para recordar tu idioma y preferencia de privacidad, sin instalar cookies publicitarias sin tu consentimiento expreso.',
      aepdRej: 'Rechazar no esenciales',
      aepdAcc: 'Aceptar'
    },
    en: {
      skip: 'Skip to main content',
      stripBadge: 'Direct factory in Valencia since 1997 · No middlemen',
      brandTag: 'Factory & Showroom in Valencia · Est. 1997',
      navCol: 'Custom Systems',
      nav2d: '2D Studio (.SVG)',
      navReal: 'Valencia Projects',
      navShow: 'General Avilés Showroom',
      navBtn: 'Book Showroom / Survey',
      heroH1: 'Custom Built-In Wardrobes & Walk-In Closets, Factory-Direct in Valencia.',
      heroLead: 'Since 1997 we control every step without intermediaries: board and hardware selection, millimeter CNC machining around columns or beams, and clean installation by our own in-house fitters across Greater Valencia.',
      heroCta1: 'Configure 2D Opening & Interior (.SVG)',
      heroCta2: 'Book Showroom Appointment',
      hl1K: 'Heritage',
      hl1V: 'Est. 1997 · 29 Years',
      hl2K: 'Manufacturing',
      hl2V: 'Direct Vertical Integration',
      hl3K: 'Local Rating',
      hl3V: '4.8 ★ (57 Google Reviews)',
      hl4K: 'Valencia Showroom',
      colH2: 'Architectural Millwork Fitted to Every Wall.',
      colSub: 'Floor-to-ceiling precision with zero wasted dust gaps, tailoring both exterior doors and interior organization.',
      c1Title: 'Floor-to-Ceiling Sliding & Hinged Wardrobes',
      c1Desc: 'Concealed soft-close tracks ideal for bedrooms with tight clearance by the bed, or 105° hinged doors in matte lacquer, glass, or natural oak.',
      c2Title: 'Open, L-Shaped, U-Shaped & Glazed Walk-In Closets',
      c2Desc: 'Ergonomic zoning (long hang, double rails, footwear, and continuous top luggage loft), scribed around pillars and HVAC soffits.',
      c3Title: 'Linen Drawer Towers, Recessed LED & Pull-Outs',
      c3Desc: 'Custom Cancún linen drawers, glass display fronts, velvet jewelry trays, trouser racks, telescopic shoe shelves, and vertical LED channels.',
      stH2: '2D Opening, Door Front & Interior Layout Studio.',
      stSub: 'Set your exact wall opening in millimeters, toggle between closed doors and interior layout, and download a 1:25 .SVG elevation.',
      stTypeLbl: 'Wardrobe Architecture',
      tpCorr: 'Sliding Doors',
      tpAbat: 'Hinged Doors',
      tpVest: 'Open Walk-In',
      stViewLbl: 'Elevation Inspection Mode',
      vwInt: 'Interior Organization',
      vwExt: 'Closed Door Fronts',
      lblW: 'Opening Width',
      lblH: 'Floor-to-Ceiling Height',
      lblD: 'Total Depth',
      dep650: '650 mm — Optimal Sliding (550 net)',
      dep600: '600 mm — Standard Coat Hanger',
      dep500: '500 mm — Slim Depth / Hallway',
      lblFin: 'Board & Front Finish',
      finRoble: 'Natural Oak + Cancún Linen Interior',
      finBlanco: 'Matte Silk White Lacquer',
      finVit: 'X-Mullion / Frosted Glass Front',
      lblLed: 'Include recessed vertical LED strips, jewelry tray & pull-out trouser rack',
      tsModK: 'Symmetric Bays',
      tsLoftK: 'Continuous Top Loft',
      tsEqK: 'Interior Fit-Out',
      tsErgK: 'Ergonomic Clearance',
      btnAttach: 'Attach 2D Layout to Quote Request',
      btnSvg: 'Download 1:25 .SVG Sheet',
      cadFoot: 'FINAL LASER MEASUREMENT ON SITE IN VALENCIA',
      prH2: 'Completed Installations Across Valencia.',
      prSub: 'Fitted by our own in-house carpenters across Campanar, Benimaclet, Patraix, Primado Reig, and Greater Valencia.',
      p1T: 'L-Shaped Walk-In with Center Tower · Valencia',
      p1D: 'Full-height fit beneath ducted A/C with symmetric shelving column, double hanging zones, and integrated side drawers.',
      p2T: 'Accessible Corner Return & Dresser · Campanar',
      p2D: 'Open corner geometry without blind posts blocking garments, paired with a matching custom external chest of drawers.',
      p3T: 'Recessed Vertical LED & Full-Extension Drawers',
      p3D: 'Flush side-panel LED channels with automatic sensors and full-extension concealed runners.',
      shH2: 'Visit Our Showroom at Av. del General Avilés, 57.',
      shSub: 'Inspect finishes in person, test runner smoothness, and plan your layout directly with the factory team.',
      shCopy: 'Since 1997 we operate without third-party dealers or franchises. Vertical integration means personal accountability from first sketch in Campanar to final door alignment in your home.',
      revNum: '4.8 / 5.0 on Google (57 reviews in Valencia)',
      revNote: 'By-appointment showroom consultations, laser home measurements, and clean assembly by in-house carpenters.',
      bkH2: 'Request a Quote or Showroom Appointment in Valencia.',
      bkSub: 'Factory-direct pricing and web inquiry advantage.',
      bkLead: 'Send your approximate wall dimensions (or attach your 2D Studio plan) for a no-obligation estimate or book a visit to General Avilés, 57.',
      stAddrK: 'Valencia Store & Showroom',
      stTelK: 'Direct Phone & Appointments',
      stAreaK: 'In-House Measurement & Fitting Area',
      stAreaV: 'Valencia city (Campanar, Ruzafa, Pla del Real, Benimaclet, Patraix, Cortes Valencianas) and metro area (Paterna, Burjassot, Mislata, Xirivella, Torrent, Rocafort).',
      btnRem: 'Remove',
      fName: 'Full Name *',
      fTel: 'Phone / Mobile *',
      fMail: 'Email Address *',
      fType: 'Custom Project *',
      op1: 'Built-In Sliding-Door Wardrobe',
      op2: 'Built-In Hinged-Door Wardrobe',
      op3: 'Custom Walk-In Closet (Linear / L / U)',
      op4: 'Custom Drawer Towers & Interior Fit-Out',
      op5: 'Showroom Appointment — General Avilés, 57',
      fZone: 'Neighborhood or Municipality *',
      fNotes: 'Approximate Dimensions (Width × Height × Depth) & Notes *',
      fRgpd: 'I accept the processing of my data by Armario Actual under GDPR & Spanish LOPDGDD 3/2018 to handle my quote or appointment.',
      fSend: 'Send Direct Inquiry to info@armarioactual.com',
      fFoot: 'Opens your email client addressed to info@armarioactual.com (with web reference) so you can attach room photos if desired.',
      ftAviso: 'Legal Notice (LSSI-CE)',
      ftPriv: 'Privacy (GDPR / LOPDGDD)',
      ftCook: 'Cookie Policy (AEPD)',
      ftMade: 'Factory-direct in Valencia · No middlemen',
      aepdText: 'Privacy & Cookies (Spanish AEPD Guide / GDPR): We use strictly technical local storage for language and privacy preferences, with zero non-consented advertising trackers.',
      aepdRej: 'Reject non-essential',
      aepdAcc: 'Accept'
    }
  };

  let lang = 'es';

  // Mobile Menu
  const mobileBtn = document.getElementById('mobileBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Symmetric AEPD Cookie Bar
  const aepdBar = document.getElementById('aepdBar');
  const aepdReject = document.getElementById('aepdReject');
  const aepdAccept = document.getElementById('aepdAccept');
  try {
    if (!localStorage.getItem('aa_aepd_consent')) {
      aepdBar.hidden = false;
    }
  } catch (_) {
    aepdBar.hidden = false;
  }
  function saveAepd(val) {
    try { localStorage.setItem('aa_aepd_consent', val); } catch (_) {}
    aepdBar.hidden = true;
  }
  if (aepdReject) aepdReject.addEventListener('click', () => saveAepd('essential_only'));
  if (aepdAccept) aepdAccept.addEventListener('click', () => saveAepd('accepted'));

  // Legal Dialog
  const aaLegalDialog = document.getElementById('aaLegalDialog');
  const closeAaLegal = document.getElementById('closeAaLegal');
  document.querySelectorAll('[data-legal-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (aaLegalDialog && typeof aaLegalDialog.showModal === 'function') {
        aaLegalDialog.showModal();
      }
    });
  });
  if (closeAaLegal && aaLegalDialog) {
    closeAaLegal.addEventListener('click', () => aaLegalDialog.close());
    aaLegalDialog.addEventListener('click', (e) => {
      if (e.target === aaLegalDialog) aaLegalDialog.close();
    });
  }

  // 2D Millwork Opening, Fronts & Interior Studio
  const state = {
    wtype: 'corredera', // corredera | abatible | vestidor
    wview: 'interior', // interior | exterior
    widthMm: 2600,
    heightMm: 2500,
    depthMm: 600,
    finish: 'roble',
    led: true,
    summary: ''
  };

  const tpTabs = document.querySelectorAll('.tp-tab');
  const vwBtns = document.querySelectorAll('.vw-btn');
  const wWidth = document.getElementById('wWidth');
  const wHeight = document.getElementById('wHeight');
  const wWidthOut = document.getElementById('wWidthOut');
  const wHeightOut = document.getElementById('wHeightOut');
  const wDepth = document.getElementById('wDepth');
  const wFinish = document.getElementById('wFinish');
  const wLed = document.getElementById('wLed');

  const tsModules = document.getElementById('tsModules');
  const tsLoft = document.getElementById('tsLoft');
  const tsEquip = document.getElementById('tsEquip');
  const tsErgo = document.getElementById('tsErgo');
  const cadSheetTitle = document.getElementById('cadSheetTitle');
  const wardrobeSvg = document.getElementById('wardrobeSvg');

  function fmtMm(n) {
    return lang === 'es'
      ? Number(n).toLocaleString('es-ES') + ' mm'
      : Number(n).toLocaleString('en-US') + ' mm';
  }

  function getMillworkColors() {
    if (state.finish === 'blanco') {
      return { frame: '#EAE6DF', panel: '#F5F3EF', back: '#2A2523', linen: '#DCD5CA', line: '#D8CFC4' };
    }
    if (state.finish === 'vitrina') {
      return { frame: '#EFECE6', panel: '#CFE0E8', back: '#282321', linen: '#D6CEC2', line: '#DFD7CD' };
    }
    return { frame: '#C79F74', panel: '#B68B60', back: '#2C231D', linen: '#D9CFC1', line: '#D8B28A' };
  }

  function renderWardrobeStudio() {
    wWidthOut.textContent = fmtMm(state.widthMm);
    wHeightOut.textContent = fmtMm(state.heightMm);

    // Compute symmetric bays (19mm board thickness)
    let bays = 3;
    if (state.wtype === 'abatible') {
      bays = Math.max(2, Math.min(6, Math.round(state.widthMm / 520)));
      if (bays % 2 !== 0 && bays > 3) bays += 1; // symmetric pairs for hinged doors
    } else {
      bays = Math.max(2, Math.min(5, Math.round(state.widthMm / 860)));
    }

    const boardMm = 19;
    const netBayMm = Math.round((state.widthMm - (bays + 1) * boardMm) / bays);
    const plinthMm = 60;
    const loftMm = state.heightMm >= 2350 ? 420 : 340;
    const bodyMm = state.heightMm - plinthMm - loftMm - boardMm * 3;

    // Ergonomic check
    let ergoMsg = '';
    if (state.wtype === 'corredera' && state.depthMm < 600) {
      ergoMsg = lang === 'es'
        ? 'Fondo 500 mm: recomendamos perchero frontal extraíble'
        : '500 mm depth: pull-out front garment rail recommended';
    } else if (state.wtype === 'corredera') {
      ergoMsg = lang === 'es'
        ? `Guías ocultas sin invasión de paso (${state.depthMm - 90} mm fondo útil)`
        : `Zero swing clearance required (${state.depthMm - 90} mm net depth)`;
    } else if (state.wtype === 'abatible') {
      ergoMsg = lang === 'es'
        ? `Hojas abatibles 105° (requiere ~${netBayMm} mm libres frente al armario)`
        : `105° hinged leaves (~${netBayMm} mm front clearance needed)`;
    } else {
      ergoMsg = lang === 'es'
        ? 'Vestidor abierto sin puertas · Acceso directo panorámico'
        : 'Doorless walk-in · Direct panoramic garment access';
    }

    const drawerTowers = bays >= 3 ? 2 : 1;
    tsModules.textContent = lang === 'es'
      ? `${bays} cuerpos × ${netBayMm} mm útiles (tablero 19 mm)`
      : `${bays} bays × ${netBayMm} mm net (19 mm board)`;
    tsLoft.textContent = lang === 'es'
      ? `${loftMm} mm maletero · ${bodyMm} mm cuerpo principal`
      : `${loftMm} mm top loft · ${bodyMm} mm main body`;
    tsEquip.textContent = lang === 'es'
      ? `${drawerTowers} cajonera(s) Lino 4c` + (state.led ? ' + LED + joyero + pantalonero' : ' + barras y baldas')
      : `${drawerTowers} Linen 4-drawer tower(s)` + (state.led ? ' + LED + jewelry + trouser rack' : ' + rails & shelves');
    tsErgo.textContent = ergoMsg;

    const effectiveView = state.wtype === 'vestidor' ? 'interior' : state.wview;
    cadSheetTitle.textContent = effectiveView === 'interior'
      ? (lang === 'es' ? 'PLANO AA-01 · DISTRIBUCIÓN INTERIOR A MEDIDA (1:25)' : 'SHEET AA-01 · CUSTOM INTERIOR ELEVATION (1:25)')
      : (lang === 'es' ? 'PLANO AA-02 · FRENTE EXTERIOR CERRADO (1:25)' : 'SHEET AA-02 · CLOSED EXTERIOR FRONT ELEVATION (1:25)');

    // SVG Drawing
    const mc = getMillworkColors();
    const drawW = Math.min(540, Math.max(250, state.widthMm * 0.132));
    const drawH = Math.min(330, Math.max(245, state.heightMm * 0.122));
    const cx = 380;
    const x0 = cx - drawW / 2;
    const x1 = cx + drawW / 2;
    const yBot = 408;
    const yTop = yBot - drawH;
    const plinthPx = 10;
    const loftPx = Math.round((loftMm / state.heightMm) * drawH);
    const yLoftLine = yTop + loftPx;
    const yFloorLine = yBot - plinthPx;

    let grid = '';
    for (let gx = 40; gx <= 720; gx += 40) {
      grid += `<line x1="${gx}" y1="28" x2="${gx}" y2="455" stroke="#26201E" stroke-width="1"/>`;
    }
    for (let gy = 28; gy <= 455; gy += 30) {
      grid += `<line x1="40" y1="${gy}" x2="720" y2="${gy}" stroke="#26201E" stroke-width="1"/>`;
    }

    // Wall niche & outer cabinet carcass
    let svg = `
      <line x1="70" y1="${yBot}" x2="690" y2="${yBot}" stroke="#6E6058" stroke-width="2"/>
      <line x1="70" y1="${yTop}" x2="690" y2="${yTop}" stroke="#4E433E" stroke-width="1.5" stroke-dasharray="5 3"/>
      <rect x="${x0.toFixed(1)}" y="${yTop.toFixed(1)}" width="${drawW.toFixed(1)}" height="${drawH.toFixed(1)}" fill="${mc.back}" stroke="${mc.frame}" stroke-width="4"/>
      <rect x="${x0.toFixed(1)}" y="${yFloorLine.toFixed(1)}" width="${drawW.toFixed(1)}" height="${plinthPx}" fill="${mc.frame}"/>
    `;

    const bayW = drawW / bays;

    if (effectiveView === 'interior') {
      // Continuous top loft shelf
      svg += `<line x1="${x0.toFixed(1)}" y1="${yLoftLine.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${yLoftLine.toFixed(1)}" stroke="${mc.frame}" stroke-width="3.5"/>`;

      for (let b = 0; b < bays; b++) {
        const bx0 = x0 + b * bayW;
        const bx1 = bx0 + bayW;
        const midX = (bx0 + bx1) / 2;

        if (b > 0) {
          svg += `<line x1="${bx0.toFixed(1)}" y1="${yLoftLine.toFixed(1)}" x2="${bx0.toFixed(1)}" y2="${yFloorLine.toFixed(1)}" stroke="${mc.frame}" stroke-width="3"/>`;
          // Loft divider every 2 bays
          if (b % 2 === 0) {
            svg += `<line x1="${bx0.toFixed(1)}" y1="${yTop.toFixed(1)}" x2="${bx0.toFixed(1)}" y2="${yLoftLine.toFixed(1)}" stroke="${mc.frame}" stroke-width="2.5"/>`;
          }
        }

        // Recessed vertical LED strip
        if (state.led) {
          svg += `<line x1="${(bx0 + 4).toFixed(1)}" y1="${(yLoftLine + 4).toFixed(1)}" x2="${(bx0 + 4).toFixed(1)}" y2="${(yFloorLine - 4).toFixed(1)}" stroke="#FFE7B8" stroke-width="1.8" opacity="0.88"/>`;
        }

        // Interior module specialization per bay
        const bodyH = yFloorLine - yLoftLine;
        if (b === 0 || (bays >= 4 && b === bays - 1)) {
          // Hang + 4-drawer Cancún Linen tower + optional jewelry glass shelf
          const drTop = yFloorLine - bodyH * 0.42;
          const barY = yLoftLine + 16;
          svg += `<line x1="${(bx0 + 6).toFixed(1)}" y1="${barY.toFixed(1)}" x2="${(bx1 - 6).toFixed(1)}" y2="${barY.toFixed(1)}" stroke="#CBD5E1" stroke-width="2.4"/>`;

          if (state.led) {
            // Tempered glass shelf + velvet jewelry tray above drawers
            const jTop = drTop - 20;
            svg += `
              <line x1="${(bx0 + 3).toFixed(1)}" y1="${jTop.toFixed(1)}" x2="${(bx1 - 3).toFixed(1)}" y2="${jTop.toFixed(1)}" stroke="#9ED8EC" stroke-width="2"/>
              <rect x="${(bx0 + 6).toFixed(1)}" y="${(jTop + 5).toFixed(1)}" width="${(bayW - 12).toFixed(1)}" height="10" fill="#8E6A4B" stroke="${mc.line}" stroke-width="1"/>
            `;
          }

          const dH = (yFloorLine - drTop) / 4;
          for (let d = 0; d < 4; d++) {
            const dy = drTop + d * dH;
            svg += `
              <rect x="${(bx0 + 4).toFixed(1)}" y="${(dy + 1.5).toFixed(1)}" width="${(bayW - 8).toFixed(1)}" height="${(dH - 3).toFixed(1)}" fill="${mc.linen}" stroke="#594E47" stroke-width="1"/>
              <rect x="${(midX - 7).toFixed(1)}" y="${(dy + dH / 2 - 2).toFixed(1)}" width="14" height="3.5" fill="#4A403A"/>
            `;
          }
        } else if (b === 1 && bays >= 3) {
          // Shelving / Shoe & Sweater column (like their Valencia L-shaped walk-in photo!)
          const shelves = 6;
          for (let s = 1; s < shelves; s++) {
            const sy = yLoftLine + (s / shelves) * bodyH;
            svg += `<line x1="${(bx0 + 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(bx1 - 3).toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${mc.frame}" stroke-width="2.4"/>`;
          }
        } else {
          // Double hanging or Long Coat hang + Pull-out trouser/shoe rack
          const barTop = yLoftLine + 16;
          const midShelf = yLoftLine + bodyH * 0.5;
          svg += `
            <line x1="${(bx0 + 6).toFixed(1)}" y1="${barTop.toFixed(1)}" x2="${(bx1 - 6).toFixed(1)}" y2="${barTop.toFixed(1)}" stroke="#CBD5E1" stroke-width="2.4"/>
            <line x1="${(bx0 + 3).toFixed(1)}" y1="${midShelf.toFixed(1)}" x2="${(bx1 - 3).toFixed(1)}" y2="${midShelf.toFixed(1)}" stroke="${mc.frame}" stroke-width="2.5"/>
            <line x1="${(bx0 + 6).toFixed(1)}" y1="${(midShelf + 15).toFixed(1)}" x2="${(bx1 - 6).toFixed(1)}" y2="${(midShelf + 15).toFixed(1)}" stroke="#CBD5E1" stroke-width="2.4"/>
          `;
        }
      }
    } else {
      // Closed Exterior Door Fronts (Correderas or Abatibles, including X-mullion vitrina option!)
      for (let b = 0; b < bays; b++) {
        const dx = x0 + b * bayW + 2;
        const dw = bayW - 4;
        const dh = yFloorLine - yTop - 4;
        const dy = yTop + 2;

        svg += `<rect x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" fill="${mc.panel}" fill-opacity="${state.finish === 'vitrina' ? '0.78' : '0.96'}" stroke="${mc.frame}" stroke-width="2.5"/>`;

        if (state.finish === 'vitrina') {
          // Architectural X-mullion upper glazed panel (matching 02_ambiente-4.jpg!)
          const gTop = dy + 14;
          const gBot = dy + dh * 0.62;
          svg += `
            <rect x="${(dx + 10).toFixed(1)}" y="${gTop.toFixed(1)}" width="${(dw - 20).toFixed(1)}" height="${(gBot - gTop).toFixed(1)}" fill="#1E282E" fill-opacity="0.52" stroke="${mc.frame}" stroke-width="2"/>
            <line x1="${(dx + 10).toFixed(1)}" y1="${gTop.toFixed(1)}" x2="${(dx + dw - 10).toFixed(1)}" y2="${gBot.toFixed(1)}" stroke="${mc.frame}" stroke-width="2.5"/>
            <line x1="${(dx + dw - 10).toFixed(1)}" y1="${gTop.toFixed(1)}" x2="${(dx + 10).toFixed(1)}" y2="${gBot.toFixed(1)}" stroke="${mc.frame}" stroke-width="2.5"/>
          `;
        } else if (state.wtype === 'corredera') {
          // Horizontal middle aluminum profile strip
          const midP = dy + dh * 0.48;
          svg += `
            <line x1="${dx.toFixed(1)}" y1="${(midP - 14).toFixed(1)}" x2="${(dx + dw).toFixed(1)}" y2="${(midP - 14).toFixed(1)}" stroke="#8C827A" stroke-width="1.4"/>
            <line x1="${dx.toFixed(1)}" y1="${(midP + 14).toFixed(1)}" x2="${(dx + dw).toFixed(1)}" y2="${(midP + 14).toFixed(1)}" stroke="#8C827A" stroke-width="1.4"/>
          `;
        }

        // Handle detail
        const hx = state.wtype === 'abatible'
          ? (b % 2 === 0 ? dx + dw - 10 : dx + 10)
          : (b === 0 ? dx + 12 : dx + dw - 12);
        svg += `<line x1="${hx.toFixed(1)}" y1="${(dy + dh * 0.46).toFixed(1)}" x2="${hx.toFixed(1)}" y2="${(dy + dh * 0.56).toFixed(1)}" stroke="#3B332F" stroke-width="2.8" stroke-linecap="round"/>`;
      }
    }

    // Dimension lines
    svg += `
      <line x1="${x0.toFixed(1)}" y1="54" x2="${x1.toFixed(1)}" y2="54" stroke="#C8A98E" stroke-width="1.2"/>
      <line x1="${x0.toFixed(1)}" y1="48" x2="${x0.toFixed(1)}" y2="60" stroke="#C8A98E" stroke-width="1.2"/>
      <line x1="${x1.toFixed(1)}" y1="48" x2="${x1.toFixed(1)}" y2="60" stroke="#C8A98E" stroke-width="1.2"/>
      <text x="${cx}" y="43" text-anchor="middle" fill="#F5EDE4" font-family="Hanken Grotesk, sans-serif" font-size="12" font-weight="700">${lang === 'es' ? 'ANCHO HUECO: ' : 'OPENING WIDTH: '}${fmtMm(state.widthMm)} (${bays} × ${netBayMm} MM)</text>

      <line x1="${(x1 + 28).toFixed(1)}" y1="${yTop.toFixed(1)}" x2="${(x1 + 28).toFixed(1)}" y2="${yBot.toFixed(1)}" stroke="#C8A98E" stroke-width="1.2"/>
      <rect x="${(x1 + 36).toFixed(1)}" y="${((yTop + yBot) / 2 - 12).toFixed(1)}" width="84" height="22" rx="3" fill="#13100F" stroke="#453A36" stroke-width="1"/>
      <text x="${(x1 + 78).toFixed(1)}" y="${((yTop + yBot) / 2 + 3).toFixed(1)}" text-anchor="middle" fill="#D6A87C" font-family="Hanken Grotesk, sans-serif" font-size="11.5" font-weight="700">${fmtMm(state.heightMm)}</text>

      <text x="${cx}" y="444" text-anchor="middle" fill="#B5A59A" font-family="Hanken Grotesk, sans-serif" font-size="11">${lang === 'es' ? 'FONDO TOTAL: ' : 'TOTAL DEPTH: '}${state.depthMm} MM · ${wFinish.options[wFinish.selectedIndex].text.toUpperCase()}</text>
    `;

    wardrobeSvg.innerHTML = grid + svg;

    const activeTypeTxt = document.querySelector('.tp-tab.is-active').textContent.trim();
    const finTxt = wFinish.options[wFinish.selectedIndex].text;
    state.summary = `${activeTypeTxt}: ${fmtMm(state.widthMm)} × ${fmtMm(state.heightMm)} × ${state.depthMm} mm (${bays} cuerpos de ${netBayMm} mm, ${finTxt})`;
  }

  // Language switcher
  const langPills = document.querySelectorAll('.lang-pill');
  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    langPills.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-lang') === lang));
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    renderWardrobeStudio();
  }
  langPills.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  // Studio event bindings
  tpTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.wtype = tab.getAttribute('data-wtype');
      tpTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (state.wtype === 'vestidor') {
        state.wview = 'interior';
        vwBtns.forEach((v) => v.classList.toggle('is-active', v.getAttribute('data-wview') === 'interior'));
      }
      renderWardrobeStudio();
    });
  });

  vwBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.wtype === 'vestidor' && btn.getAttribute('data-wview') === 'exterior') {
        state.wtype = 'abatible';
        tpTabs.forEach((t) => {
          const active = t.getAttribute('data-wtype') === 'abatible';
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
      }
      state.wview = btn.getAttribute('data-wview');
      vwBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderWardrobeStudio();
    });
  });

  wWidth.addEventListener('input', () => { state.widthMm = parseInt(wWidth.value, 10); renderWardrobeStudio(); });
  wHeight.addEventListener('input', () => { state.heightMm = parseInt(wHeight.value, 10); renderWardrobeStudio(); });
  wDepth.addEventListener('change', () => { state.depthMm = parseInt(wDepth.value, 10); renderWardrobeStudio(); });
  wFinish.addEventListener('change', () => { state.finish = wFinish.value; renderWardrobeStudio(); });
  wLed.addEventListener('change', () => { state.led = wLed.checked; renderWardrobeStudio(); });

  // Download 1:25 .SVG
  const downloadWardrobeSvgBtn = document.getElementById('downloadWardrobeSvgBtn');
  if (downloadWardrobeSvgBtn) {
    downloadWardrobeSvgBtn.addEventListener('click', () => {
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 490" width="760" height="490">\n<rect width="760" height="490" fill="#13100F"/>\n${wardrobeSvg.innerHTML}\n</svg>`;
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `armario-actual-${state.wtype}-${state.widthMm}mm.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Attach 2D design to quote form
  const attachWardrobeBtn = document.getElementById('attachWardrobeBtn');
  const attachedTag = document.getElementById('attachedTag');
  const attachedTagText = document.getElementById('attachedTagText');
  const removeWardrobeBtn = document.getElementById('removeWardrobeBtn');
  const aaNotes = document.getElementById('aaNotes');
  const aaType = document.getElementById('aaType');
  let attachedDesign = '';

  if (attachWardrobeBtn) {
    attachWardrobeBtn.addEventListener('click', () => {
      attachedDesign = state.summary;
      if (attachedTag && attachedTagText) {
        attachedTagText.textContent = attachedDesign;
        attachedTag.hidden = false;
      }
      if (aaType) {
        if (state.wtype === 'corredera') aaType.selectedIndex = 0;
        else if (state.wtype === 'abatible') aaType.selectedIndex = 1;
        else aaType.selectedIndex = 2;
      }
      if (aaNotes && !aaNotes.value.includes('[Estudio 2D]')) {
        aaNotes.value = `[Estudio 2D] ${attachedDesign}\n` + aaNotes.value;
      }
      const booking = document.getElementById('cita-previa');
      if (booking) booking.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (removeWardrobeBtn) {
    removeWardrobeBtn.addEventListener('click', () => {
      attachedDesign = '';
      if (attachedTag) attachedTag.hidden = true;
    });
  }

  // Form submission via mailto
  const aaQuoteForm = document.getElementById('aaQuoteForm');
  const aaMsg = document.getElementById('aaMsg');
  if (aaQuoteForm) {
    aaQuoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('aaName').value.trim();
      const phone = document.getElementById('aaPhone').value.trim();
      const email = document.getElementById('aaEmail').value.trim();
      const pType = aaType.options[aaType.selectedIndex].text;
      const zone = document.getElementById('aaZone').value.trim();
      const notes = aaNotes.value.trim();
      const ok = document.getElementById('aaConsent').checked;

      if (!name || !phone || !email || !zone || !notes || !ok) {
        aaMsg.textContent = lang === 'es'
          ? 'Por favor completa tu nombre, teléfono, correo, barrio/municipio, medidas y la aceptación RGPD.'
          : 'Please complete your name, phone, email, neighborhood, dimensions, and GDPR consent.';
        return;
      }

      aaMsg.textContent = lang === 'es'
        ? 'Preparando tu solicitud en tu gestor de correo para info@armarioactual.com...'
        : 'Opening your mail client addressed to info@armarioactual.com...';

      const subject = `Presupuesto / Cita Web: ${pType} (${zone}) — ${name}`;
      const bodyLines = [
        'Hola equipo de Armario Actual (Exposición General Avilés, 57),',
        '',
        `Cliente: ${name}`,
        `Teléfono: ${phone}`,
        `Email: ${email}`,
        `Proyecto: ${pType}`,
        `Barrio / Municipio: ${zone}`,
        'Referencia: Solicitud desde Web Oficial (Ventaja Directa de Fábrica)',
        attachedDesign ? `Configuración Estudio 2D: ${attachedDesign}` : '',
        '',
        'Medidas aproximadas y detalles:',
        notes
      ].filter(Boolean);

      window.location.href = `mailto:info@armarioactual.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    });
  }

  renderWardrobeStudio();
})();
