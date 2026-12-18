/* ==========================================================================
   SOMOS CONGRESS, S.L. — BARCELONA EXHIBITION ARCHITECTURE & 3D STUDIO
   Visual World #30 · Bilingual (es-ES / EN) · Three.js WebGL 3D Configurator
   + 1:50 Vector CAD Floorplan (.SVG) Exporter
   ========================================================================== */
(function () {
  'use strict';

  var currentLang = 'es';
  var userEditedSpec = false;

  var I18N = {
    es: {
      htmlLang: 'es-ES',
      docTitle: 'SOMOS CONGRESS | Diseño 3D y Construcción de Stands para Ferias y Congresos · Barcelona',
      skip: 'Saltar al contenido principal',
      brandSub: 'Arquitectura Ferial · Barcelona',
      nav3d: 'Planificador 3D & CAD',
      navFid: 'Del 3D al Pabellón',
      navPort: 'Stands Construidos',
      navBrief: 'Diseño 3D sin Compromiso',
      navCta: 'Pedir Proyecto 3D',

      heroBadge: 'Av. Diagonal 449 · Barcelona · Fira Barcelona, IFEMA Madrid & Europa',
      heroH1: 'Arquitectura y construcción de stands a medida para ferias y congresos.',
      heroLead: 'Transformamos la identidad de su marca en arquitectura efímera llave en mano: conceptualización espacial, diseño 3D, memoria técnica, carpintería propia y montaje integral en todo el circuito ferial europeo.',
      heroCta1: 'Dimensionar Stand en 3D',
      heroCta2: 'Ver Stands Construidos',
      phCapTitle: 'Balfegó · Gastronomic Forum & Seafood Expo',
      phCapSub: 'Bóveda estructural en costillas de madera natural & restaurante interior',
      trustLabel: 'Stands construidos para líderes en Pharma, Alimentación, Biotech y Turismo:',

      stH2Strong: 'Planificador espacial 3D de stand y memoria técnica ferial.',
      stH2Muted: 'Dimensione la parcela, active rigging aéreo, doble planta o sala VIP, descargue la planta CAD 1:50 (.SVG) y envíe el briefing a nuestro equipo en Barcelona.',
      camIso: 'Perspectiva 3/4',
      camFront: 'Alzado Pasillo',
      camTop: 'Planta Cenital',
      stHint: 'Arrastre 360° para inspeccionar accesos y zonas · Rueda para acercar',
      smAreaDt: 'Superficie Útil',
      smKwDt: 'Cuadro Eléctrico Fira',
      smPaxDt: 'Aforo & Reuniones',
      smSidesDt: 'Frentes Abiertos',
      btnSvg: 'Descargar Planta CAD (.SVG)',

      spStep1: '1. Tipología de Parcela en Pabellón',
      t1Title: 'Isla + Rigging (4 Caras)',
      t1Sub: 'Corona suspendida & árbol central',
      t2Title: 'Cabecera / Península (3 Caras)',
      t2Sub: 'Costillas de madera & trasera técnica',
      t3Title: 'Esquina Modular (2 Caras)',
      t3Sub: 'Muros en L, almacén & mostrador',
      t4Title: 'Doble Planta Congreso',
      t4Sub: 'Entreplanta VIP con barandilla vidrio',

      lblFront: 'Frente',
      lblDepth: 'Fondo',
      lblHeight: 'Altura',

      spStep2: '2. Materialidad & Carpintería Efímera',
      mat1: 'Madera Natural & Blanco Cálido',
      mat2: 'Blanco Pharma & LED Corporativo',
      mat3: 'Salón Ejecutivo Grafito & Roble',

      spStep3: '3. Zonas Funcionales Incluidas',
      mod1: 'Sala Reuniones VIP',
      mod2: 'LED Wall Gran Formato',
      mod3: 'Barra Hospitality',
      attachBtn: 'Solicitar Diseño 3D + Presupuesto de este Stand',

      fidH2Strong: 'Lo que aprueba en el diseño 3D es exactamente lo que inauguramos en el pabellón.',
      fidH2Muted: 'Deslice para comparar nuestro proyecto 3D previo frente al stand real 22D10 construido llave en mano para Alkem Laboratories.',
      cmpTag3d: 'Proyecto 3D Previo',
      cmpTagReal: 'Stand Real en Pabellón (22D10)',
      tp1Title: 'Conceptualización & Vistas 3D sin Compromiso',
      tp1Desc: 'Traducimos su posicionamiento corporativo y objetivos comerciales en una propuesta arquitectónica 3D completa acompañada de memoria técnica detallada y presupuesto cerrado.',
      tp2Title: 'Carpintería Propia, Rigging & Ingeniería Ferial',
      tp2Desc: 'Fabricamos estructuras singulares en madera natural, techos textiles suspendidos, iluminación cálida indirecta e integración audiovisual gestionando permisos ante Fira Barcelona, IFEMA y recintos europeos.',
      tp3Title: 'Montaje Llave en Mano & Desmontaje Integral',
      tp3Desc: 'Coordinación en pista hasta la entrega limpia antes de la apertura del congreso, supervisión técnica durante el evento y logística inversa al cierre.',

      pfH2Strong: 'Proyectos reales construidos en ferias y congresos internacionales.',
      pfH2Muted: 'Arquitectura efímera concebida para destacar en CPHI, Alimentaria, Seafood Expo Global, MWC, ISE y congresos médicos.',
      sdArchDt: 'Arquitectura & Materiales',
      sdZonesDt: 'Programa Espacial',
      sdScopeDt: 'Alcance SOMOS CONGRESS',
      sdScopeDd: 'Diseño 3D, memoria técnica, fabricación y montaje llave en mano',

      ctH2Strong: 'Explíquenos sus necesidades y le enviamos diseño 3D, memoria técnica y presupuesto sin compromiso.',
      ctH2Muted: 'Estudio central en Av. Diagonal 449 (Barcelona) con producción y montaje en toda España y Europa.',
      dcTag1: 'Sede Central · Eixample, Barcelona',
      dcFairs: 'Recintos habituales: Fira Barcelona (Gran Via & Montjuïc), IFEMA Madrid, CCIB, Feria Valencia, Bilbao Exhibition Centre, Messe Frankfurt, París y Ámsterdam.',
      dcTag2: 'Talento & Colaboradores',
      dcTalentTitle: 'Equipo de Arquitectura & Producción',
      dcTalentPrefix: '¿Eres diseñador 3D de espacios efímeros, project manager ferial o montador especializado? Escríbenos directamente a ',

      fName: 'Nombre y Empresa Expositora *',
      fEmail: 'Correo Corporativo *',
      fPhone: 'Teléfono Directo *',
      fFair: 'Feria / Congreso y Ciudad *',
      fSpec3D: 'Configuración Espacial 3D Seleccionada',
      fNotes: 'Objetivos del Stand, Producto a Exponer y Fechas',
      fRgpd: 'He leído y acepto la Política de Privacidad. Autorizo a SOMOS CONGRESS, S.L. (CIF B09795154) a tratar mis datos para enviar la propuesta 3D, memoria técnica y presupuesto conforme al RGPD y LOPDGDD 3/2018. *',
      fSubmit: 'Solicitar Diseño 3D + Presupuesto (hello@somoscongress.com)',
      fOkTitle: 'Briefing ferial preparado para SOMOS CONGRESS.',
      fOkDesc: 'Su cliente de correo se ha abierto con las especificaciones 3D dirigidas a hello@somoscongress.com. Atención telefónica en Barcelona: +34 936 45 15 32.',

      phName: 'Ej.: Elena Vidal · Marketing Director',
      phEmail: 'nombre@empresa.com',
      phPhone: '+34 600 000 000',
      phFair: 'Ej.: MWC / Alimentaria / CPHI / FITUR Madrid',
      phNotes: 'Indique número de salas de reunión, necesidades audiovisuales, almacén, showcooking o si ya dispone de plano de ubicación del recinto...',
      errMissing: 'Por favor, complete su nombre/empresa, correo corporativo válido, teléfono, feria de destino y acepte la casilla RGPD.',

      ftSummary: 'Dedicados exclusivamente a la creación, diseño 3D, ingeniería y construcción llave en mano de stands para ferias, congresos y eventos corporativos en Barcelona, Madrid y toda Europa.',
      ftCol1: 'Estudio & Contacto',
      ftCol2: 'Cumplimiento Legal (LSSI-CE & RGPD)',
      ftAviso: 'Aviso Legal e Información Registral (Ley 34/2002)',
      ftPriv: 'Política de Privacidad (RGPD / LOPDGDD 3/2018)',
      ftCookies: 'Política de Cookies (Guía AEPD)',
      legalModalTitle: 'Aviso Legal, Privacidad (RGPD) y Política de Cookies'
    },

    en: {
      htmlLang: 'en',
      docTitle: 'SOMOS CONGRESS | Bespoke 3D Exhibition Stand Design & Turnkey Build · Barcelona & Europe',
      skip: 'Skip to main content',
      brandSub: 'Exhibition Architecture · Barcelona',
      nav3d: '3D Stand Planner & CAD',
      navFid: '3D Render to Pavilion',
      navPort: 'Built Stands',
      navBrief: 'Free 3D Design Proposal',
      navCta: 'Request 3D Proposal',

      heroBadge: 'Av. Diagonal 449 · Barcelona · Fira Barcelona, IFEMA Madrid & Europe',
      heroH1: 'Bespoke exhibition stand architecture and turnkey build across Europe.',
      heroLead: 'We turn your brand identity into high-impact exhibition architecture: spatial concept, 3D rendering, engineering dossier, in-house carpentry and full on-site installation across major European trade shows.',
      heroCta1: 'Configure Stand in 3D',
      heroCta2: 'Explore Built Stands',
      phCapTitle: 'Balfegó · Gastronomic Forum & Seafood Expo',
      phCapSub: 'Curved natural timber rib vault & private tasting restaurant',
      trustLabel: 'Turnkey stands built for leaders in Pharma, Food & Beverage, Biotech and Hospitality:',

      stH2Strong: '3D exhibition stand planner and technical CAD layout.',
      stH2Muted: 'Size your floor plot, toggle overhead rigging, double-deck mezzanine or VIP rooms, download the 1:50 CAD floorplan (.SVG) and send your brief to our Barcelona studio.',
      camIso: '3/4 Perspective',
      camFront: 'Aisle Elevation',
      camTop: 'Top Floorplan',
      stHint: 'Drag 360° to inspect aisles and zones · Scroll to zoom',
      smAreaDt: 'Usable Floor Area',
      smKwDt: 'Estimated Power Load',
      smPaxDt: 'Capacity & Meetings',
      smSidesDt: 'Open Aisles',
      btnSvg: 'Download CAD Floorplan (.SVG)',

      spStep1: '1. Pavilion Plot Topology',
      t1Title: 'Island + Rigging (4 Open Sides)',
      t1Sub: 'Suspended crown & central timber tree',
      t2Title: 'Peninsula / Head (3 Open Sides)',
      t2Sub: 'Curved timber ribs & rear tech wall',
      t3Title: 'Corner Stand (2 Open Sides)',
      t3Sub: 'L-shaped slatted walls, storage & desk',
      t4Title: 'Double-Deck Congress Stand',
      t4Sub: 'Upper VIP mezzanine with glass railing',

      lblFront: 'Frontage',
      lblDepth: 'Depth',
      lblHeight: 'Height',

      spStep2: '2. Architectural Finish & Carpentry',
      mat1: 'Natural Birch Oak & Warm White',
      mat2: 'Pharma Crisp White & Corporate LED',
      mat3: 'Executive Graphite & Roasted Oak',

      spStep3: '3. Functional Zones Included',
      mod1: 'VIP Meeting Suite',
      mod2: 'Large-Format LED Wall',
      mod3: 'Hospitality Bar',
      attachBtn: 'Request Free 3D Design + Quote for this Stand',

      fidH2Strong: 'What you approve in our 3D render is exactly what opens on the show floor.',
      fidH2Muted: 'Slide to compare our pre-show 3D architectural render against the physical 22D10 island stand built turnkey for Alkem Laboratories.',
      cmpTag3d: 'Pre-Show 3D Render',
      cmpTagReal: 'Built Pavilion Stand (22D10)',
      tp1Title: 'Spatial Concept & Obligation-Free 3D Proposal',
      tp1Desc: 'We translate your commercial goals into a complete 3D architectural proposal accompanied by a full technical specification and fixed turnkey quotation.',
      tp2Title: 'In-House Millwork, Rigging & Venue Engineering',
      tp2Desc: 'Custom natural timber structures, suspended textile canopies, indirect warm lighting and AV integration—handling all venue permits with Fira Barcelona, IFEMA and European organisers.',
      tp3Title: 'Turnkey Installation & Post-Show Dismantling',
      tp3Desc: 'Dedicated project management on the exhibition floor until clean handover prior to doors opening, live technical support and full dismantling.',

      pfH2Strong: 'Built exhibition stands across international trade shows and congresses.',
      pfH2Muted: 'Ephemeral architecture engineered to command attention at CPHI, Alimentaria, Seafood Expo Global, MWC, ISE and medical congresses.',
      sdArchDt: 'Architecture & Materials',
      sdZonesDt: 'Spatial Programme',
      sdScopeDt: 'SOMOS CONGRESS Scope',
      sdScopeDd: '3D design, technical dossier, fabrication and turnkey build',

      ctH2Strong: 'Share your exhibition brief and receive a 3D design, technical dossier and quote without obligation.',
      ctH2Muted: 'Headquartered at Av. Diagonal 449 (Barcelona) with production and installation teams across Spain and Europe.',
      dcTag1: 'Headquarters · Eixample, Barcelona',
      dcFairs: 'Key venues served: Fira Barcelona (Gran Via & Montjuïc), IFEMA Madrid, CCIB, Feria Valencia, Bilbao Exhibition Centre, Messe Frankfurt, Paris and Amsterdam.',
      dcTag2: 'Talent & Partners',
      dcTalentTitle: 'Architecture & Production Team',
      dcTalentPrefix: 'Are you an exhibition 3D designer, trade-show project manager or specialist builder? Reach out directly at ',

      fName: 'Full Name & Exhibiting Company *',
      fEmail: 'Corporate Email *',
      fPhone: 'Direct Phone *',
      fFair: 'Trade Show / Congress & City *',
      fSpec3D: 'Selected 3D Spatial Configuration',
      fNotes: 'Stand Objectives, Showcased Products & Dates',
      fRgpd: 'I have read and accept the Privacy Policy. I authorise SOMOS CONGRESS, S.L. (VAT ESB09795154) to process my details to deliver the requested 3D design proposal, technical dossier and quote under EU GDPR. *',
      fSubmit: 'Request 3D Design + Quote (hello@somoscongress.com)',
      fOkTitle: 'Exhibition brief prepared for SOMOS CONGRESS.',
      fOkDesc: 'Your email client has opened with your 3D specifications addressed to hello@somoscongress.com. Barcelona studio phone: +34 936 45 15 32.',

      phName: 'e.g. Claire Martin · Head of Events',
      phEmail: 'name@company.com',
      phPhone: '+44 20 7946 0000',
      phFair: 'e.g. MWC / CPHI / ISE / Alimentaria Barcelona',
      phNotes: 'Number of VIP meeting rooms, AV walls, storage, tasting bar or whether you already hold an assigned hall plot...',
      errMissing: 'Please enter your name/company, a valid corporate email, phone number, trade show name and accept the GDPR privacy box.',

      ftSummary: 'Exclusively dedicated to 3D design, engineering and turnkey construction of custom exhibition stands for trade shows, congresses and corporate events in Barcelona, Madrid and Europe.',
      ftCol1: 'Studio & Contact',
      ftCol2: 'Legal Compliance (LSSI-CE & GDPR)',
      ftAviso: 'Legal Notice & Corporate Registry (Spanish Law 34/2002)',
      ftPriv: 'Privacy Policy (EU GDPR / LOPDGDD 3/2018)',
      ftCookies: 'Cookie Policy (AEPD Guidelines)',
      legalModalTitle: 'Legal Notice, Privacy Policy (GDPR) & Cookies'
    }
  };

  var STAND_CASES = [
    {
      tabSector: { es: 'Pharma & Healthcare · CPHI', en: 'Pharma & Healthcare · CPHI' },
      tabClient: { es: 'ALKEM Laboratories · Isla 22D10', en: 'ALKEM Laboratories · Island 22D10' },
      title: {
        es: 'Alkem Laboratories — Espacio Corporativo Inmersivo (Isla 22D10)',
        en: 'Alkem Laboratories — Immersive Island Pavilion (Stand 22D10)'
      },
      desc: {
        es: 'Experiencia ferial inmersiva presidida por un árbol escultórico central en madera natural, tarima retroiluminada, barra de hospitality, pantalla LED panorámica y salas de reuniones VIP biofílicas con lamas acústicas.',
        en: 'Immersive island stand anchored by a sculptural natural timber tree, LED-lit perimeter platform, hospitality bar, panoramic LED video wall and biophilic VIP meeting rooms.'
      },
      arch: {
        es: 'Rigging curvo suspendido, árbol en madera natural & lamas acústicas',
        en: 'Curved suspended rigging crown, central timber tree & acoustic slats'
      },
      zones: {
        es: 'Recepción curva, plaza abierta, barra bar & 2 salas VIP biofílicas',
        en: 'Curved reception, open lounge, hospitality bar & 2 biophilic VIP suites'
      },
      photos: [
        {
          src: 'assets/alkem-built-22d10.jpg',
          altEs: 'Stand real 22D10 construido en pabellón para Alkem Laboratories por SOMOS CONGRESS',
          altEn: 'Built 22D10 island stand for Alkem Laboratories by SOMOS CONGRESS'
        },
        {
          src: 'assets/alkem-vip-room.jpg',
          altEs: 'Sala de reuniones VIP biofílica con musgo natural y lamas de madera para Alkem',
          altEn: 'Biophilic VIP meeting suite with natural moss wall and oak slats for Alkem'
        },
        {
          src: 'assets/alkem-render-3d.jpg',
          altEs: 'Proyecto arquitectónico 3D previo aprobado por Alkem Laboratories',
          altEn: 'Approved pre-show 3D architectural render for Alkem Laboratories'
        }
      ]
    },
    {
      tabSector: { es: 'Alta Gastronomía · Seafood & Forum', en: 'Fine Gastronomy · Seafood & Forum' },
      tabClient: { es: 'BALFEGÓ · Bóveda Lomo Atún Rojo', en: 'BALFEGÓ · Curved Timber Rib Pavilion' },
      title: {
        es: 'Balfegó — Arquitectura en Costillas de Madera & Espacio Gastronómico',
        en: 'Balfegó — Curved Timber Rib Vault & Gastronomic Tasting Pavilion'
      },
      desc: {
        es: 'Pabellón escultórico inspirado en la anatomía del atún rojo mediante pórticos seriados de madera laminada curvada, fachada retroiluminada de alto impacto y restaurante interior de degustación para chefs y distribuidores.',
        en: 'Sculptural pavilion crafted with serial curved laminated-timber ribs, backlit oceanic branding facade and a full interior tasting restaurant for chefs and international buyers.'
      },
      arch: {
        es: 'Pórticos seriados en madera curvada CNC & murales retroiluminados',
        en: 'CNC-milled curved timber portal ribs & backlit architectural graphics'
      },
      zones: {
        es: 'Cocina showcooking, comedor privado de degustación & recepción frontal',
        en: 'Showcooking kitchen, private tasting dining room & front reception'
      },
      photos: [
        {
          src: 'assets/balfego-arch-facade.jpg',
          altEs: 'Fachada en arco de costillas de madera natural construida para Balfegó',
          altEn: 'Curved natural timber rib facade built for Balfegó'
        },
        {
          src: 'assets/balfego-timber-ribs.jpg',
          altEs: 'Detalle constructivo de las costillas de madera laminada e iluminación cálida en el stand de Balfegó',
          altEn: 'Architectural detail of laminated timber ribs and warm lighting at Balfegó stand'
        },
        {
          src: 'assets/balfego-hospitality.jpg',
          altEs: 'Zona interior de restaurante y degustación gastronómica en el stand de Balfegó',
          altEn: 'Interior gastronomic restaurant and tasting area inside Balfegó stand'
        }
      ]
    },
    {
      tabSector: { es: 'Alimentaria · Fira Barcelona Gran Via', en: 'Alimentaria · Fira Barcelona Gran Via' },
      tabClient: { es: 'ARGAL · Techo Textil & Taller Degustación', en: 'ARGAL · Suspended Canopy & Tasting Plaza' },
      title: {
        es: 'Argal Alimentación — Gran Isla con Techo Textil Suspendido en Fira Barcelona',
        en: 'Argal Alimentación — Large-Scale Island Stand at Fira Barcelona Gran Via'
      },
      desc: {
        es: 'Gran parcela isla en Fira Barcelona resuelta con coronas textiles retroiluminadas a gran altura para máxima visibilidad desde todos los pasillos, vitrinas refrigeradas integradas en carpintería y mesas altas de cata.',
        en: 'High-visibility island plot at Fira Barcelona featuring suspended backlit textile crowns, custom millwork refrigerated displays and warm biophilic tasting lounges.'
      },
      arch: {
        es: 'Rigging textil perimetral, estructura cálida en roble & jardinería suspendida',
        en: 'Suspended backlit textile rigging, warm oak millwork & hanging greenery'
      },
      zones: {
        es: '4 frentes abiertos, mostradores de corte, plaza de mesas & despachos',
        en: '4 open aisles, carving counters, tasting plaza & private offices'
      },
      photos: [
        {
          src: 'assets/argal-island-stand.jpg',
          altEs: 'Vista general del stand isla construido para Argal en Alimentaria Fira Barcelona',
          altEn: 'Wide view of the island stand built for Argal at Alimentaria Fira Barcelona'
        },
        {
          src: 'assets/argal-canopy-lounge.jpg',
          altEs: 'Zona de mesas de reunión bajo techo textil retroiluminado en el stand de Argal',
          altEn: 'Tasting and meeting tables under backlit textile canopy at Argal stand'
        },
        {
          src: 'assets/argal-biophilic-zone.jpg',
          altEs: 'Detalle de carpintería, iluminación cálida y vegetación natural en el stand de Argal',
          altEn: 'Millwork, warm lighting and biophilic greenery detail at Argal stand'
        }
      ]
    },
    {
      tabSector: { es: 'Biotech & Alimentación Natural', en: 'Biotech & Natural Food' },
      tabClient: { es: 'ANETO Natural & Salón Interior BTI', en: 'ANETO Natural & BTI Executive Lounge' },
      title: {
        es: 'Aneto Natural & BTI Biotechnology — Identidad de Marca en Carpintería a Medida',
        en: 'Aneto Natural & BTI Biotechnology — Custom Carpentry & Congress Hospitality'
      },
      desc: {
        es: 'Desde arquitectura mediterránea abierta de mercado para Aneto Natural con barra de degustación continua, hasta salones ejecutivos de congreso médico y biotecnológico con acústica controlada para BTI.',
        en: 'From open Mediterranean market architecture with continuous tasting counters for Aneto Natural to acoustically sheltered medical-congress executive lounges for BTI.'
      },
      arch: {
        es: 'Carpintería artesanal lacada, madera alistonada & luz indirecta cálida',
        en: 'Bespoke lacquered carpentry, slatted timber & indirect architectural lighting'
      },
      zones: {
        es: 'Barras de degustación de alto flujo, exposición de producto & lounge ejecutivo',
        en: 'High-flow tasting counters, product showcases & executive congress lounge'
      },
      photos: [
        {
          src: 'assets/aneto-market-stand.jpg',
          altEs: 'Stand abierto de inspiración mediterránea construido para Aneto Natural',
          altEn: 'Mediterranean market-inspired stand built for Aneto Natural'
        },
        {
          src: 'assets/bti-salon-interior.jpg',
          altEs: 'Salón interior ejecutivo de congreso construido para BTI Biotechnology Institute',
          altEn: 'Executive congress interior lounge built for BTI Biotechnology Institute'
        },
        {
          src: 'assets/aneto-tasting-hall.jpg',
          altEs: 'Zona de degustación y exposición de producto en el stand de Aneto Natural',
          altEn: 'Tasting counter and product display zone at Aneto Natural stand'
        }
      ]
    }
  ];

  var activeCaseIdx = 0;
  var activePhotoIdx = 0;

  var standState = {
    tipo: 'isla',
    front: 12,
    depth: 8,
    height: 4.5,
    mat: 'roble_calido',
    vip: true,
    led: true,
    bar: true,
    cam: 'iso',
    autoOrbit: true
  };

  function fmtNum(val, decimals) {
    var fixed = Number(val).toFixed(decimals);
    return currentLang === 'es' ? fixed.replace('.', ',') : fixed;
  }

  /* ========================================================================
     1. ACCESSIBLE LINE-BY-LINE HERO ENTRANCE CHOREOGRAPHY
     ======================================================================== */
  function runHeroEntrance() {
    var h1 = document.getElementById('heroHeading');
    if (!h1) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('m-enter-done');
      return;
    }

    var rawText = (I18N[currentLang] && I18N[currentLang].heroH1) || h1.textContent.trim();
    var words = rawText.split(/\s+/);
    if (words.length < 3) return;

    h1.textContent = '';
    var wordSpans = [];
    words.forEach(function (w, idx) {
      var sp = document.createElement('span');
      sp.textContent = w;
      sp.style.display = 'inline-block';
      h1.appendChild(sp);
      if (idx < words.length - 1) {
        h1.appendChild(document.createTextNode(' '));
      }
      wordSpans.push(sp);
    });

    var lines = [];
    var currentTop = null;
    var bucket = [];
    wordSpans.forEach(function (sp) {
      var top = Math.round(sp.offsetTop);
      if (currentTop === null || Math.abs(top - currentTop) <= 6) {
        currentTop = currentTop === null ? top : currentTop;
        bucket.push(sp.textContent);
      } else {
        lines.push(bucket.join(' '));
        bucket = [sp.textContent];
        currentTop = top;
      }
    });
    if (bucket.length) lines.push(bucket.join(' '));

    h1.setAttribute('aria-label', rawText);
    h1.textContent = '';
    lines.forEach(function (lineStr, lineIdx) {
      var mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span');
      inner.className = 'hero-line-inner';
      inner.style.transitionDelay = (lineIdx * 75) + 'ms';
      inner.textContent = lineStr;
      mask.appendChild(inner);
      h1.appendChild(mask);
    });

    setTimeout(function () {
      h1.removeAttribute('aria-label');
      h1.textContent = I18N[currentLang].heroH1;
      document.documentElement.classList.add('m-enter-done');
    }, 980);
  }

  /* ========================================================================
     2. BILINGUAL SWITCHER (es-ES / EN)
     ======================================================================== */
  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    var dict = I18N[lang];

    document.documentElement.lang = dict.htmlLang;
    document.title = dict.docTitle;

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key === 'dcTalentDesc') {
        el.textContent = dict.dcTalentPrefix;
        var mailLink = document.createElement('a');
        mailLink.href = 'mailto:talent@somoscongress.com';
        mailLink.className = 'link-inline';
        mailLink.textContent = 'talent@somoscongress.com';
        el.appendChild(mailLink);
        el.appendChild(document.createTextNode('.'));
        return;
      }
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    var bName = document.getElementById('bName');
    var bEmail = document.getElementById('bEmail');
    var bPhone = document.getElementById('bPhone');
    var bFair = document.getElementById('bFair');
    var bNotes = document.getElementById('bNotes');
    if (bName) bName.placeholder = dict.phName;
    if (bEmail) bEmail.placeholder = dict.phEmail;
    if (bPhone) bPhone.placeholder = dict.phPhone;
    if (bFair) bFair.placeholder = dict.phFair;
    if (bNotes) bNotes.placeholder = dict.phNotes;

    var legalTitle = document.getElementById('scLegalTitle');
    if (legalTitle) legalTitle.textContent = dict.legalModalTitle;

    var langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var tabs = document.querySelectorAll('.stand-tab');
    tabs.forEach(function (tab, i) {
      var c = STAND_CASES[i];
      if (!c) return;
      var sec = tab.querySelector('.st-sector');
      var cli = tab.querySelector('.st-client');
      if (sec) sec.textContent = c.tabSector[lang];
      if (cli) cli.textContent = c.tabClient[lang];
    });

    renderStandCase(activeCaseIdx, activePhotoIdx);
    updateStudioReadouts();
  }

  function initLangSwitch() {
    var btns = document.querySelectorAll('.lang-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lang');
        if (target && target !== currentLang) {
          applyLanguage(target);
        }
      });
    });
  }

  /* ========================================================================
     3. MOBILE DRAWER & LEGAL MODAL (LSSI-CE / RGPD / AEPD)
     ======================================================================== */
  function initNavigationAndModals() {
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        drawer.hidden = open;
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }

    var modal = document.getElementById('scLegalModal');
    var closeBtn = document.getElementById('closeScLegal');
    var triggers = document.querySelectorAll('[data-legal-open]');

    function closeLegal() {
      if (modal) modal.hidden = true;
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (modal) {
          modal.hidden = false;
          if (closeBtn) closeBtn.focus();
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLegal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeLegal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeLegal();
      }
    });
  }

  /* ========================================================================
     4. 3D RENDER VS REAL BUILT PAVILION SPLIT SLIDER (ALKEM 22D10)
     ======================================================================== */
  function initComparisonSlider() {
    var slider = document.getElementById('cmpSlider');
    var beforeImg = document.getElementById('cmpBeforeImg');
    var divider = document.getElementById('cmpDivider');
    if (!slider || !beforeImg || !divider) return;

    function syncSplit() {
      var pct = Math.max(0, Math.min(100, Number(slider.value)));
      beforeImg.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      divider.style.left = pct + '%';
    }

    slider.addEventListener('input', syncSplit);
    syncSplit();
  }

  /* ========================================================================
     5. BUILT PORTFOLIO MONOGRAPH (ALKEM, BALFEGÓ, ARGAL, ANETO & BTI)
     ======================================================================== */
  function renderStandCase(caseIdx, photoIdx) {
    var c = STAND_CASES[caseIdx];
    if (!c) return;
    activeCaseIdx = caseIdx;
    activePhotoIdx = photoIdx || 0;

    var mainImg = document.getElementById('standMainImg');
    var thumbsWrap = document.getElementById('standThumbs');
    var sdTitle = document.getElementById('sdTitle');
    var sdDesc = document.getElementById('sdDesc');
    var sdArch = document.getElementById('sdArch');
    var sdZones = document.getElementById('sdZones');

    var chosenPhoto = c.photos[activePhotoIdx] || c.photos[0];
    if (mainImg && chosenPhoto) {
      mainImg.src = chosenPhoto.src;
      mainImg.alt = currentLang === 'es' ? chosenPhoto.altEs : chosenPhoto.altEn;
    }

    if (sdTitle) sdTitle.textContent = c.title[currentLang];
    if (sdDesc) sdDesc.textContent = c.desc[currentLang];
    if (sdArch) sdArch.textContent = c.arch[currentLang];
    if (sdZones) sdZones.textContent = c.zones[currentLang];

    if (thumbsWrap) {
      thumbsWrap.textContent = '';
      c.photos.forEach(function (ph, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stand-thumb-btn' + (idx === activePhotoIdx ? ' is-active' : '');
        btn.setAttribute('aria-label', (currentLang === 'es' ? 'Vista ' : 'View ') + (idx + 1));
        var img = document.createElement('img');
        img.src = ph.src;
        img.alt = currentLang === 'es' ? ph.altEs : ph.altEn;
        img.loading = 'lazy';
        btn.appendChild(img);
        btn.addEventListener('click', function () {
          renderStandCase(activeCaseIdx, idx);
        });
        thumbsWrap.appendChild(btn);
      });
    }

    var tabs = document.querySelectorAll('.stand-tab');
    tabs.forEach(function (tab, idx) {
      var isSel = idx === activeCaseIdx;
      tab.classList.toggle('is-active', isSel);
      tab.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });
  }

  function initStandsMonograph() {
    var tabs = document.querySelectorAll('.stand-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var idx = Number(tab.getAttribute('data-case') || 0);
        renderStandCase(idx, 0);
      });
    });
    renderStandCase(0, 0);
  }

  /* ========================================================================
     6. STUDIO METRICS, SPEC SUMMARY & 1:50 VECTOR CAD (.SVG) GENERATOR
     ======================================================================== */
  function computeStandEngineering() {
    var baseArea = standState.front * standState.depth;
    var upperArea = standState.tipo === 'doble' ? Math.round(baseArea * 0.44) : 0;
    var totalArea = baseArea + upperArea;

    var kw = totalArea * 0.12 + 3.0;
    if (standState.led) kw += 3.2;
    if (standState.bar) kw += 2.4;
    if (standState.vip) kw += 1.4;
    if (standState.tipo === 'isla' || standState.tipo === 'doble') kw += 1.5;

    var pax = Math.max(8, Math.round(totalArea / 3.1));

    var tipoNames = {
      es: {
        isla: 'Stand Isla 4 Caras + Rigging Aéreo',
        peninsula: 'Stand Cabecera / Península 3 Caras',
        esquina: 'Stand Esquina Modular 2 Caras',
        doble: 'Stand Doble Planta Congreso'
      },
      en: {
        isla: 'Island Stand (4 Open Sides + Overhead Rigging)',
        peninsula: 'Peninsula / Head Stand (3 Open Sides)',
        esquina: 'Modular Corner Stand (2 Open Sides)',
        doble: 'Double-Deck Congress Pavilion'
      }
    };

    var shortTipo = {
      es: { isla: 'Isla 4 Caras', peninsula: 'Península 3 Caras', esquina: 'Esquina 2 Caras', doble: 'Doble Planta' },
      en: { isla: '4-Side Island', peninsula: '3-Side Peninsula', esquina: '2-Side Corner', doble: 'Double-Deck' }
    };

    var sidesLabel = {
      es: {
        isla: '4 pasillos (Isla)',
        peninsula: '3 pasillos (Cabecera)',
        esquina: '2 pasillos (Esquina)',
        doble: '3–4 pasillos + VIP Sup.'
      },
      en: {
        isla: '4 aisles (Island)',
        peninsula: '3 aisles (Peninsula)',
        esquina: '2 aisles (Corner)',
        doble: '3–4 aisles + Upper Deck'
      }
    };

    var matNames = {
      es: {
        roble_calido: 'Madera Natural',
        blanco_pharma: 'Blanco Pharma',
        grafito_salon: 'Grafito & Roble'
      },
      en: {
        roble_calido: 'Natural Oak',
        blanco_pharma: 'Pharma White',
        grafito_salon: 'Graphite & Oak'
      }
    };

    var zones = [];
    if (standState.vip) zones.push('VIP');
    if (standState.led) zones.push('LED');
    if (standState.bar) zones.push('Bar');
    var zonesText = zones.length ? zones.join(' + ') : (currentLang === 'es' ? 'Planta Diáfana' : 'Open Plan');

    var areaText = upperArea > 0
      ? totalArea + ' m² (' + baseArea + '+' + upperArea + ')'
      : totalArea + ' m²';

    var specLine = shortTipo[currentLang][standState.tipo] +
      ' · ' + standState.front + ' × ' + standState.depth + ' m (' + areaText +
      ' · h ' + fmtNum(standState.height, 1) + ' m) · ' +
      matNames[currentLang][standState.mat] + ' · ' + zonesText +
      ' (' + fmtNum(kw, 1) + ' kW)';

    return {
      baseArea: baseArea,
      upperArea: upperArea,
      totalArea: totalArea,
      kw: kw,
      pax: pax,
      hudName: tipoNames[currentLang][standState.tipo],
      sidesText: sidesLabel[currentLang][standState.tipo],
      matText: matNames[currentLang][standState.mat],
      zonesText: zonesText,
      specLine: specLine
    };
  }

  function updateStudioReadouts() {
    var eng = computeStandEngineering();

    var hud = document.getElementById('hudStandName');
    var outFront = document.getElementById('outFront');
    var outDepth = document.getElementById('outDepth');
    var outHeight = document.getElementById('outHeight');
    var mArea = document.getElementById('mArea');
    var mKw = document.getElementById('mKw');
    var mPax = document.getElementById('mPax');
    var mSides = document.getElementById('mSides');
    var bSpec = document.getElementById('bSpec3D');

    if (hud) hud.textContent = eng.hudName;
    if (outFront) outFront.textContent = fmtNum(standState.front, 1) + ' m';
    if (outDepth) outDepth.textContent = fmtNum(standState.depth, 1) + ' m';
    if (outHeight) outHeight.textContent = fmtNum(standState.height, 1) + ' m';

    if (mArea) {
      mArea.textContent = eng.upperArea > 0
        ? eng.totalArea + ' m² (+VIP)'
        : eng.totalArea + ' m²';
    }
    if (mKw) mKw.textContent = fmtNum(eng.kw, 1) + ' kW';
    if (mPax) mPax.textContent = eng.pax + ' pax';
    if (mSides) mSides.textContent = eng.sidesText;

    if (bSpec && !userEditedSpec) {
      bSpec.value = eng.specLine;
    }
  }

  function downloadTechnicalFloorplanSVG() {
    var eng = computeStandEngineering();
    var F = standState.front;
    var D = standState.depth;

    var W = 1200;
    var H = 820;
    var planBoxX = 80;
    var planBoxY = 120;
    var planBoxW = 700;
    var planBoxH = 560;

    var scale = Math.min((planBoxW - 120) / F, (planBoxH - 120) / D);
    var pw = Math.round(F * scale);
    var ph = Math.round(D * scale);
    var px = Math.round(planBoxX + (planBoxW - pw) / 2);
    var py = Math.round(planBoxY + (planBoxH - ph) / 2);

    var gridLines = [];
    for (var gx = 1; gx < F; gx++) {
      var xLine = (px + gx * scale).toFixed(1);
      gridLines.push('<line x1="' + xLine + '" y1="' + py + '" x2="' + xLine + '" y2="' + (py + ph) + '" stroke="#D7D0C3" stroke-width="1" stroke-dasharray="4 4"/>');
    }
    for (var gy = 1; gy < D; gy++) {
      var yLine = (py + gy * scale).toFixed(1);
      gridLines.push('<line x1="' + px + '" y1="' + yLine + '" x2="' + (px + pw) + '" y2="' + yLine + '" stroke="#D7D0C3" stroke-width="1" stroke-dasharray="4 4"/>');
    }

    var wallsSvg = '';
    if (standState.tipo === 'peninsula' || standState.tipo === 'doble') {
      wallsSvg += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="10" fill="#171614"/>';
    } else if (standState.tipo === 'esquina') {
      wallsSvg += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="10" fill="#171614"/>';
      wallsSvg += '<rect x="' + (px + pw - 10) + '" y="' + py + '" width="10" height="' + ph + '" fill="#171614"/>';
    }

    var zonesSvg = '';
    if (standState.vip) {
      var vw = Math.round(Math.min(pw * 0.34, 3.6 * scale));
      var vh = Math.round(Math.min(ph * 0.44, 3.4 * scale));
      var vx = px + pw - vw - 14;
      var vy = py + 14;
      zonesSvg += '<rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="' + vh + '" fill="#EFEAE0" stroke="#9A4E14" stroke-width="2"/>';
      zonesSvg += '<circle cx="' + (vx + vw / 2).toFixed(1) + '" cy="' + (vy + vh / 2).toFixed(1) + '" r="' + Math.round(Math.min(vw, vh) * 0.24) + '" fill="#FFFFFF" stroke="#59544C" stroke-width="1.5"/>';
      zonesSvg += '<text x="' + (vx + 10) + '" y="' + (vy + 20) + '" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#171614">SALA REUNIONES VIP</text>';
    }

    if (standState.bar) {
      var bw = Math.round(Math.min(pw * 0.28, 3.2 * scale));
      var bh = Math.round(Math.min(ph * 0.26, 1.8 * scale));
      var bx = px + 18;
      var by = py + 22;
      zonesSvg += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#E8DCCB" stroke="#171614" stroke-width="1.8"/>';
      zonesSvg += '<text x="' + (bx + 10) + '" y="' + (by + bh / 2 + 4).toFixed(1) + '" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#171614">HOSPITALITY BAR</text>';
    }

    if (standState.led) {
      var lw = Math.round(Math.min(pw * 0.32, 3.5 * scale));
      var lx = Math.round(px + (pw - lw) / 2);
      var ly = py + 16;
      zonesSvg += '<rect x="' + lx + '" y="' + ly + '" width="' + lw + '" height="10" rx="2" fill="#1D5FE0"/>';
      zonesSvg += '<text x="' + (lx + lw / 2).toFixed(1) + '" y="' + (ly + 26) + '" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1D5FE0">LED VIDEO WALL AV</text>';
    }

    var recW = Math.round(Math.min(pw * 0.24, 2.4 * scale));
    var recH = Math.round(Math.max(22, 0.85 * scale));
    var recX = Math.round(px + pw * 0.16);
    var recY = Math.round(py + ph - recH - 18);
    zonesSvg += '<rect x="' + recX + '" y="' + recY + '" width="' + recW + '" height="' + recH + '" rx="8" fill="#FFFFFF" stroke="#171614" stroke-width="2"/>';
    zonesSvg += '<text x="' + (recX + recW / 2).toFixed(1) + '" y="' + (recY + recH / 2 + 4).toFixed(1) + '" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#171614">RECEPCIÓN</text>';

    if (standState.tipo === 'isla') {
      var cx = (px + pw * 0.48).toFixed(1);
      var cy = (py + ph * 0.54).toFixed(1);
      zonesSvg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(scale * 0.65) + '" fill="none" stroke="#9A4E14" stroke-width="2" stroke-dasharray="5 3"/>';
      zonesSvg += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#9A4E14"/>';
      zonesSvg += '<rect x="' + (px + 26) + '" y="' + (py + 26) + '" width="' + (pw - 52) + '" height="' + (ph - 52) + '" rx="14" fill="none" stroke="#D98332" stroke-width="1.8" stroke-dasharray="8 5"/>';
    } else if (standState.tipo === 'doble') {
      var mezH = Math.round(ph * 0.48);
      zonesSvg += '<rect x="' + (px + 12) + '" y="' + (py + 12) + '" width="' + (pw - 24) + '" height="' + mezH + '" fill="rgba(217,131,50,0.09)" stroke="#D98332" stroke-width="2" stroke-dasharray="7 4"/>';
      zonesSvg += '<text x="' + (px + 24) + '" y="' + (py + mezH - 10) + '" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#9A4E14">PROYECCIÓN ENTREPLANTA VIP (+' + eng.upperArea + ' m²)</text>';
    }

    var svg = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">',
      '  <rect width="' + W + '" height="' + H + '" fill="#F8F5EF"/>',
      '  <rect x="32" y="32" width="' + (W - 64) + '" height="' + (H - 64) + '" fill="none" stroke="#171614" stroke-width="2"/>',
      '  <text x="64" y="76" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#171614">PLANTA TÉCNICA PRELIMINAR DE STAND (RETÍCULA 1,0 × 1,0 m)</text>',
      '  <text x="64" y="98" font-family="Arial, sans-serif" font-size="12.5" fill="#59544C">' + eng.hudName + ' · Acabado: ' + eng.matText + '</text>',
      '  <rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" fill="#FFFFFF" stroke="#171614" stroke-width="2.5"/>',
      '  ' + gridLines.join('\n  '),
      '  ' + wallsSvg,
      '  ' + zonesSvg,
      '  <line x1="' + px + '" y1="' + (py + ph + 34) + '" x2="' + (px + pw) + '" y2="' + (py + ph + 34) + '" stroke="#9A4E14" stroke-width="1.8"/>',
      '  <text x="' + (px + pw / 2).toFixed(1) + '" y="' + (py + ph + 54) + '" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#9A4E14">FRENTE PASILLO PRINCIPAL: ' + fmtNum(F, 1) + ' m</text>',
      '  <line x1="' + (px - 30) + '" y1="' + py + '" x2="' + (px - 30) + '" y2="' + (py + ph) + '" stroke="#9A4E14" stroke-width="1.8"/>',
      '  <text x="' + (px - 44) + '" y="' + (py + ph / 2).toFixed(1) + '" text-anchor="middle" transform="rotate(-90 ' + (px - 44) + ' ' + (py + ph / 2).toFixed(1) + ')" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#9A4E14">FONDO PARCELA: ' + fmtNum(D, 1) + ' m</text>',
      '  <rect x="820" y="120" width="316" height="628" rx="8" fill="#FFFFFF" stroke="#171614" stroke-width="1.8"/>',
      '  <rect x="820" y="120" width="316" height="68" rx="8" fill="#171614"/>',
      '  <text x="842" y="150" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#FFFFFF">SOMOS CONGRESS, S.L.</text>',
      '  <text x="842" y="170" font-family="Arial, sans-serif" font-size="11" fill="#D98332">ARQUITECTURA FERIAL · BARCELONA</text>',
      '  <text x="842" y="222" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#59544C">TIPOLOGÍA SELECCIONADA</text>',
      '  <text x="842" y="242" font-family="Arial, sans-serif" font-size="13.5" font-weight="700" fill="#171614">' + eng.hudName + '</text>',
      '  <text x="842" y="284" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#59544C">DIMENSIONES &amp; ALTURA MÁXIMA</text>',
      '  <text x="842" y="304" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#171614">' + F + ',0 m × ' + D + ',0 m · h ' + fmtNum(standState.height, 1) + ' m</text>',
      '  <text x="842" y="346" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#59544C">SUPERFICIE ÚTIL TOTAL</text>',
      '  <text x="842" y="368" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#9A4E14">' + eng.totalArea + ' m²</text>',
      '  <text x="842" y="410" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#59544C">CUADRO ELÉCTRICO &amp; AFORO</text>',
      '  <text x="842" y="430" font-family="Arial, sans-serif" font-size="13.5" font-weight="700" fill="#171614">' + fmtNum(eng.kw, 1) + ' kW · ' + eng.pax + ' pax simultáneos</text>',
      '  <text x="842" y="472" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#59544C">ZONAS FUNCIONALES</text>',
      '  <text x="842" y="492" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#171614">Recepción + ' + eng.zonesText + '</text>',
      '  <line x1="842" y1="530" x2="1114" y2="530" stroke="#D7D0C3" stroke-width="1"/>',
      '  <text x="842" y="560" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#171614">ESTUDIO CENTRAL BARCELONA</text>',
      '  <text x="842" y="580" font-family="Arial, sans-serif" font-size="11.5" fill="#59544C">Av. Diagonal, 449, 4ª Planta</text>',
      '  <text x="842" y="598" font-family="Arial, sans-serif" font-size="11.5" fill="#59544C">08036 Barcelona · CIF B09795154</text>',
      '  <text x="842" y="624" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#9A4E14">+34 936 45 15 32</text>',
      '  <text x="842" y="644" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#171614">hello@somoscongress.com</text>',
      '  <text x="842" y="718" font-family="Arial, sans-serif" font-size="10" fill="#59544C">Escala orientativa pre-proyecto 3D sin compromiso</text>',
      '</svg>'
    ].join('\n');

    var blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'planta-tecnica-somos-congress-' + standState.tipo + '-' + F + 'x' + D + 'm.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1200);
  }

  /* ========================================================================
     7. REAL-TIME THREE.JS WEBGL 3D EXHIBITION STAND CONFIGURATOR
     ======================================================================== */
  function initStandStudio3D() {
    var wrap = document.getElementById('scWebglWrap');
    var canvas = document.getElementById('scCanvas3D');
    var fallback = document.getElementById('scFallback');

    var rebuildStandMesh = function () {};
    var snapCameraView = function () {};

    updateStudioReadouts();

    document.querySelectorAll('.tipo-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        standState.tipo = btn.getAttribute('data-tipo') || 'isla';
        document.querySelectorAll('.tipo-btn').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-checked', act ? 'true' : 'false');
        });
        updateStudioReadouts();
        rebuildStandMesh();
      });
    });

    document.querySelectorAll('.mat-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        standState.mat = btn.getAttribute('data-mat') || 'roble_calido';
        document.querySelectorAll('.mat-btn').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-checked', act ? 'true' : 'false');
        });
        updateStudioReadouts();
        rebuildStandMesh();
      });
    });

    var stFront = document.getElementById('stFront');
    var stDepth = document.getElementById('stDepth');
    var stHeight = document.getElementById('stHeight');
    if (stFront) {
      stFront.addEventListener('input', function () {
        standState.front = Number(stFront.value);
        updateStudioReadouts();
        rebuildStandMesh();
      });
    }
    if (stDepth) {
      stDepth.addEventListener('input', function () {
        standState.depth = Number(stDepth.value);
        updateStudioReadouts();
        rebuildStandMesh();
      });
    }
    if (stHeight) {
      stHeight.addEventListener('input', function () {
        standState.height = Number(stHeight.value);
        updateStudioReadouts();
        rebuildStandMesh();
      });
    }

    ['modVip', 'modLed', 'modBar'].forEach(function (id) {
      var chk = document.getElementById(id);
      if (!chk) return;
      chk.addEventListener('change', function () {
        if (id === 'modVip') standState.vip = chk.checked;
        if (id === 'modLed') standState.led = chk.checked;
        if (id === 'modBar') standState.bar = chk.checked;
        updateStudioReadouts();
        rebuildStandMesh();
      });
    });

    var svgBtn = document.getElementById('downloadSvgPlanBtn');
    if (svgBtn) svgBtn.addEventListener('click', downloadTechnicalFloorplanSVG);

    var attachBtn = document.getElementById('attachStandBtn');
    if (attachBtn) {
      attachBtn.addEventListener('click', function () {
        userEditedSpec = false;
        updateStudioReadouts();
        var sec = document.getElementById('contacto');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        setTimeout(function () {
          var bName = document.getElementById('bName');
          if (bName) bName.focus({ preventScroll: true });
        }, 450);
      });
    }

    if (!window.THREE || !canvas || !wrap) {
      if (fallback) fallback.hidden = false;
      if (canvas) canvas.hidden = true;
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      if (fallback) fallback.hidden = false;
      canvas.hidden = true;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }

    var scene = new THREE.Scene();

    var camera = new THREE.PerspectiveCamera(37, 1.5, 0.1, 140);

    var hemi = new THREE.HemisphereLight(0xFFF7EA, 0x26221D, 0.85);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xFFF3E2, 1.15);
    keyLight.position.set(14, 22, 16);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 65;
    keyLight.shadow.camera.left = -16;
    keyLight.shadow.camera.right = 16;
    keyLight.shadow.camera.top = 16;
    keyLight.shadow.camera.bottom = -16;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0xFFD6A8, 0.48);
    rimLight.position.set(-15, 11, -12);
    scene.add(rimLight);

    var hallFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 54),
      new THREE.MeshStandardMaterial({ color: 0x181614, roughness: 0.92, metalness: 0.05 })
    );
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.y = -0.02;
    hallFloor.receiveShadow = true;
    scene.add(hallFloor);

    var hallGrid = new THREE.GridHelper(32, 32, 0x524A3E, 0x2B2823);
    hallGrid.position.y = -0.01;
    scene.add(hallGrid);

    var standRoot = new THREE.Group();
    scene.add(standRoot);

    function clearGroup(grp) {
      while (grp.children.length > 0) {
        var child = grp.children[0];
        grp.remove(child);
        if (child.children && child.children.length) clearGroup(child);
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(function (m) { m.dispose(); });
          } else {
            child.material.dispose();
          }
        }
      }
    }

    function getPalette(matKey) {
      if (matKey === 'blanco_pharma') {
        return {
          deck: 0xECEEF2,
          timber: 0xCFD6E0,
          wall: 0xF8FAFD,
          darkMetal: 0x232A35,
          ledGlow: 0x2970FF,
          screen: 0x1A56DB,
          moss: 0x3D6E4C
        };
      }
      if (matKey === 'grafito_salon') {
        return {
          deck: 0x2E3036,
          timber: 0xBE844C,
          wall: 0x222429,
          darkMetal: 0x131417,
          ledGlow: 0xE69943,
          screen: 0xD98332,
          moss: 0x3E6B48
        };
      }
      return {
        deck: 0xE7DFD1,
        timber: 0xC8935B,
        wall: 0xF5F1E9,
        darkMetal: 0x201E1B,
        ledGlow: 0xEA983E,
        screen: 0xC96D1E,
        moss: 0x3F6F47
      };
    }

    function makeBox(w, h, d, mat, x, y, z, cast) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = cast !== false;
      m.receiveShadow = true;
      return m;
    }

    rebuildStandMesh = function () {
      clearGroup(standRoot);

      var F = standState.front;
      var D = standState.depth;
      var H = standState.height;
      var pal = getPalette(standState.mat);

      var matDeck = new THREE.MeshStandardMaterial({ color: pal.deck, roughness: 0.72, metalness: 0.06 });
      var matTimber = new THREE.MeshStandardMaterial({ color: pal.timber, roughness: 0.58, metalness: 0.08 });
      var matWall = new THREE.MeshStandardMaterial({ color: pal.wall, roughness: 0.65, metalness: 0.04 });
      var matDark = new THREE.MeshStandardMaterial({ color: pal.darkMetal, roughness: 0.45, metalness: 0.45 });
      var matGlow = new THREE.MeshBasicMaterial({ color: pal.ledGlow });
      var matWhiteGlow = new THREE.MeshBasicMaterial({ color: 0xFFF7E8 });
      var matGlass = new THREE.MeshPhysicalMaterial({
        color: 0xDCE8F2,
        transparent: true,
        opacity: 0.34,
        roughness: 0.12,
        metalness: 0.05
      });
      var matMoss = new THREE.MeshStandardMaterial({ color: pal.moss, roughness: 0.9 });

      var deckH = 0.15;
      standRoot.add(makeBox(F + 0.08, 0.04, D + 0.08, matGlow, 0, 0.025, 0, false));
      standRoot.add(makeBox(F, deckH - 0.03, D, matDeck, 0, 0.04 + (deckH - 0.03) / 2, 0, true));

      var topY = deckH;

      if (standState.tipo === 'isla') {
        var treeGroup = new THREE.Group();
        var trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.46, H * 0.78, 16),
          matTimber
        );
        trunk.position.set(0, topY + (H * 0.78) / 2, 0.15);
        trunk.castShadow = true;
        treeGroup.add(trunk);

        var numFins = 12;
        for (var i = 0; i < numFins; i++) {
          var ang = (i / numFins) * Math.PI * 2;
          var branch = makeBox(0.08, 0.16, Math.min(F, D) * 0.28, matTimber, 0, 0, 0, true);
          branch.position.set(
            Math.sin(ang) * (Math.min(F, D) * 0.14),
            topY + H * 0.74,
            0.15 + Math.cos(ang) * (Math.min(F, D) * 0.14)
          );
          branch.rotation.y = ang;
          branch.rotation.x = -0.22;
          treeGroup.add(branch);
        }
        standRoot.add(treeGroup);

        var crownW = F * 0.84;
        var crownD = D * 0.80;
        var crownH = 0.56;
        var crownY = topY + H - crownH / 2;
        var tThick = 0.18;

        standRoot.add(makeBox(crownW, crownH, tThick, matWall, 0, crownY, crownD / 2, true));
        standRoot.add(makeBox(crownW, crownH, tThick, matWall, 0, crownY, -crownD / 2, true));
        standRoot.add(makeBox(tThick, crownH, crownD, matWall, -crownW / 2, crownY, 0, true));
        standRoot.add(makeBox(tThick, crownH, crownD, matWall, crownW / 2, crownY, 0, true));

        standRoot.add(makeBox(crownW + 0.03, 0.08, tThick + 0.03, matGlow, 0, crownY - crownH * 0.35, crownD / 2, false));
        standRoot.add(makeBox(crownW + 0.03, 0.08, tThick + 0.03, matGlow, 0, crownY - crownH * 0.35, -crownD / 2, false));
        standRoot.add(makeBox(Math.min(2.6, crownW * 0.32), 0.24, tThick + 0.06, matDark, 0, crownY + 0.04, crownD / 2, false));
        standRoot.add(makeBox(Math.min(1.9, crownW * 0.23), 0.10, tThick + 0.08, matWhiteGlow, 0, crownY + 0.04, crownD / 2, false));

        var cableMat = new THREE.MeshBasicMaterial({ color: 0x8A8377 });
        [
          [-crownW * 0.44, -crownD * 0.44],
          [crownW * 0.44, -crownD * 0.44],
          [-crownW * 0.44, crownD * 0.44],
          [crownW * 0.44, crownD * 0.44]
        ].forEach(function (pt) {
          var cable = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.2, 6), cableMat);
          cable.position.set(pt[0], crownY + crownH / 2 + 1.1, pt[1]);
          standRoot.add(cable);
        });
      } else if (standState.tipo === 'peninsula') {
        standRoot.add(makeBox(F, H, 0.28, matWall, 0, topY + H / 2, -D / 2 + 0.14, true));
        standRoot.add(makeBox(F * 0.94, 0.1, 0.32, matGlow, 0, topY + H - 0.18, -D / 2 + 0.16, false));

        var ribCount = Math.max(5, Math.min(9, Math.round(F * 0.65)));
        var ribSpan = F * 0.88;
        for (var r = 0; r < ribCount; r++) {
          var rx = -ribSpan / 2 + (ribCount === 1 ? 0 : (r / (ribCount - 1)) * ribSpan);
          var post = makeBox(0.11, H * 0.96, 0.28, matTimber, rx, topY + (H * 0.96) / 2, -D / 2 + 0.34, true);
          standRoot.add(post);

          var cantilever = makeBox(0.11, 0.24, D * 0.72, matTimber, rx, topY + H * 0.95, -D / 2 + (D * 0.72) / 2 + 0.2, true);
          cantilever.rotation.x = 0.04;
          standRoot.add(cantilever);
        }

        standRoot.add(makeBox(ribSpan + 0.3, 0.36, 0.22, matDark, 0, topY + H * 0.92, D * 0.22, true));
        standRoot.add(makeBox(ribSpan * 0.55, 0.12, 0.25, matWhiteGlow, 0, topY + H * 0.92, D * 0.23, false));
      } else if (standState.tipo === 'esquina') {
        standRoot.add(makeBox(F, H, 0.26, matWall, 0, topY + H / 2, -D / 2 + 0.13, true));
        standRoot.add(makeBox(0.26, H, D, matWall, F / 2 - 0.13, topY + H / 2, 0, true));

        var slatN = Math.floor(F * 2.2);
        for (var s = 0; s < slatN; s++) {
          var sx = -F / 2 + 0.35 + s * 0.42;
          if (sx < F / 2 - 0.4) {
            standRoot.add(makeBox(0.07, H * 0.86, 0.08, matTimber, sx, topY + (H * 0.86) / 2, -D / 2 + 0.29, false));
          }
        }

        var totemH = H + 0.45;
        standRoot.add(makeBox(1.35, totemH, 0.45, matDark, -F / 2 + 0.72, topY + totemH / 2, -D / 2 + 0.26, true));
        standRoot.add(makeBox(0.95, 0.42, 0.48, matGlow, -F / 2 + 0.72, topY + totemH - 0.65, -D / 2 + 0.27, false));

        standRoot.add(makeBox(2.0, H * 0.86, 1.9, matWall, F / 2 - 1.15, topY + (H * 0.86) / 2, -D / 2 + 1.1, true));
      } else if (standState.tipo === 'doble') {
        var effH = Math.max(H, 4.8);
        var mezY = topY + 2.65;
        var mezD = D * 0.50;
        var mezZ = -D / 2 + mezD / 2 + 0.16;
        var mezW = F - 0.6;

        standRoot.add(makeBox(F, effH, 0.28, matWall, 0, topY + effH / 2, -D / 2 + 0.14, true));

        var colPositions = [
          [-mezW / 2 + 0.2, mezZ + mezD / 2 - 0.15],
          [0, mezZ + mezD / 2 - 0.15],
          [mezW / 2 - 0.2, mezZ + mezD / 2 - 0.15],
          [-mezW / 2 + 0.2, -D / 2 + 0.35],
          [mezW / 2 - 0.2, -D / 2 + 0.35]
        ];
        colPositions.forEach(function (cp) {
          standRoot.add(makeBox(0.22, mezY - topY, 0.22, matDark, cp[0], topY + (mezY - topY) / 2, cp[1], true));
        });

        standRoot.add(makeBox(mezW, 0.24, mezD, matTimber, 0, mezY, mezZ, true));
        standRoot.add(makeBox(mezW + 0.04, 0.06, 0.06, matGlow, 0, mezY - 0.08, mezZ + mezD / 2, false));

        var railH = 1.02;
        standRoot.add(makeBox(mezW, railH, 0.05, matGlass, 0, mezY + 0.12 + railH / 2, mezZ + mezD / 2 - 0.04, false));
        standRoot.add(makeBox(0.05, railH, mezD, matGlass, -mezW / 2 + 0.04, mezY + 0.12 + railH / 2, mezZ, false));
        standRoot.add(makeBox(0.05, railH, mezD, matGlass, mezW / 2 - 0.04, mezY + 0.12 + railH / 2, mezZ, false));
        standRoot.add(makeBox(mezW, 0.05, 0.07, matDark, 0, mezY + 0.12 + railH, mezZ + mezD / 2 - 0.04, false));

        var steps = 9;
        var stairX = -mezW / 2 + 0.75;
        for (var st = 0; st < steps; st++) {
          var sy = topY + ((st + 1) / steps) * (mezY - topY);
          var sz = mezZ + mezD / 2 + 1.85 - (st / steps) * 1.95;
          standRoot.add(makeBox(1.05, 0.08, 0.28, matTimber, stairX, sy, sz, true));
        }

        [-mezW * 0.22, mezW * 0.24].forEach(function (tx) {
          var tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 18), matWall);
          tbl.position.set(tx, mezY + 0.86, mezZ);
          standRoot.add(tbl);
          var ped = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.18, 0.74, 12), matDark);
          ped.position.set(tx, mezY + 0.49, mezZ);
          standRoot.add(ped);
        });

        standRoot.add(makeBox(mezW, 0.26, 0.24, matTimber, 0, topY + effH - 0.15, mezZ + mezD / 2 - 0.1, true));
      }

      var recX = -F * 0.26;
      var recZ = D / 2 - 0.85;
      standRoot.add(makeBox(2.1, 1.04, 0.72, matWall, recX, topY + 0.52, recZ, true));
      standRoot.add(makeBox(2.16, 0.12, 0.78, matTimber, recX, topY + 1.06, recZ, true));
      standRoot.add(makeBox(1.85, 0.07, 0.75, matGlow, recX, topY + 0.12, recZ, false));

      // Open lounge meeting cluster in front-right plaza
      var lngX = F * 0.18;
      var lngZ = D * 0.18;
      var rugMat = new THREE.MeshStandardMaterial({ color: pal.timber, roughness: 0.9, metalness: 0.02 });
      var rug = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.02, 24), rugMat);
      rug.position.set(lngX, topY + 0.012, lngZ);
      rug.receiveShadow = true;
      standRoot.add(rug);

      var cTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 18), matWall);
      cTbl.position.set(lngX, topY + 0.54, lngZ);
      cTbl.castShadow = true;
      standRoot.add(cTbl);
      var cPed = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.52, 10), matDark);
      cPed.position.set(lngX, topY + 0.27, lngZ);
      standRoot.add(cPed);

      [0, Math.PI * 0.66, Math.PI * 1.33].forEach(function (ca) {
        var cxPos = lngX + Math.cos(ca) * 0.86;
        var czPos = lngZ + Math.sin(ca) * 0.86;
        var chSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.14, 14), matDark);
        chSeat.position.set(cxPos, topY + 0.40, czPos);
        chSeat.castShadow = true;
        standRoot.add(chSeat);
        var chLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.11, 0.34, 10), matDark);
        chLeg.position.set(cxPos, topY + 0.17, czPos);
        standRoot.add(chLeg);
      });

      if (standState.vip) {
        var vw = Math.min(3.2, F * 0.31);
        var vd = Math.min(2.9, D * 0.38);
        var vh = 2.42;
        var vx = F / 2 - vw / 2 - 0.42;
        var vz = -D / 2 + vd / 2 + 0.48;

        standRoot.add(makeBox(vw, vh, 0.08, matTimber, vx, topY + vh / 2, vz - vd / 2, true));
        standRoot.add(makeBox(vw * 0.82, vh * 0.72, 0.05, matMoss, vx, topY + vh * 0.52, vz - vd / 2 + 0.06, false));
        standRoot.add(makeBox(0.08, vh, vd, matWall, vx + vw / 2, topY + vh / 2, vz, true));
        standRoot.add(makeBox(vw, vh, 0.05, matGlass, vx, topY + vh / 2, vz + vd / 2, false));
        standRoot.add(makeBox(0.05, vh, vd, matGlass, vx - vw / 2, topY + vh / 2, vz, false));
        standRoot.add(makeBox(vw + 0.08, 0.09, vd + 0.08, matDark, vx, topY + vh + 0.04, vz, true));

        var mTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 20), matTimber);
        mTbl.position.set(vx, topY + 0.76, vz);
        standRoot.add(mTbl);
        var mPed = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 0.72, 12), matDark);
        mPed.position.set(vx, topY + 0.38, vz);
        standRoot.add(mPed);
      }

      if (standState.led) {
        var lw = Math.min(3.1, F * 0.29);
        var lh = 2.05;
        var lz = standState.tipo === 'isla' ? -D / 2 + 0.65 : -D / 2 + 0.34;
        var lx = standState.vip ? -0.45 : 0;

        standRoot.add(makeBox(lw + 0.28, lh + 0.45, 0.22, matDark, lx, topY + (lh + 0.45) / 2, lz, true));
        var scrMat = new THREE.MeshBasicMaterial({ color: pal.screen });
        standRoot.add(makeBox(lw, lh * 0.78, 0.25, scrMat, lx, topY + lh * 0.62, lz + 0.02, false));
        standRoot.add(makeBox(lw * 0.68, 0.14, 0.27, matWhiteGlow, lx, topY + lh * 0.66, lz + 0.03, false));
      }

      if (standState.bar) {
        var bw = Math.min(2.6, F * 0.25);
        var bx = -F / 2 + bw / 2 + 0.55;
        var bz = -D / 2 + 1.55;
        standRoot.add(makeBox(bw, 1.06, 0.68, matTimber, bx, topY + 0.53, bz, true));
        standRoot.add(makeBox(bw + 0.08, 0.08, 0.76, matWall, bx, topY + 1.1, bz, true));

        for (var stIdx = -1; stIdx <= 1; stIdx++) {
          var sxPos = bx + stIdx * (bw * 0.30);
          var seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 14), matDark);
          seat.position.set(sxPos, topY + 0.74, bz + 0.66);
          standRoot.add(seat);
          var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.09, 0.72, 10), matDark);
          leg.position.set(sxPos, topY + 0.37, bz + 0.66);
          standRoot.add(leg);
        }
      }
    };

    var sph = { theta: 0.64, phi: 1.08, radius: 20.5 };
    var targetSph = { theta: 0.64, phi: 1.08, radius: 20.5 };
    var lookTarget = new THREE.Vector3(0, 1.9, 0);

    function baseRadiusForPlot() {
      var diag = Math.sqrt(standState.front * standState.front + standState.depth * standState.depth);
      var aspect = wrap.clientWidth / Math.max(1, wrap.clientHeight);
      var mobileBoost = aspect < 1.08 ? 1.26 : (aspect < 1.3 ? 1.12 : 1.0);
      return Math.max(15.2, diag * 1.36) * mobileBoost;
    }

    snapCameraView = function (preset) {
      standState.cam = preset;
      var r = baseRadiusForPlot();
      if (preset === 'front') {
        standState.autoOrbit = false;
        targetSph.theta = 0;
        targetSph.phi = 1.28;
        targetSph.radius = r * 0.96;
      } else if (preset === 'top') {
        standState.autoOrbit = false;
        targetSph.theta = 0.01;
        targetSph.phi = 0.22;
        targetSph.radius = r * 1.08;
      } else {
        targetSph.theta = 0.66;
        targetSph.phi = 1.06;
        targetSph.radius = r;
      }
      syncOrbitIcon();
    };

    document.querySelectorAll('.cam-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var preset = btn.getAttribute('data-cam') || 'iso';
        document.querySelectorAll('.cam-pill').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        snapCameraView(preset);
      });
    });

    var orbitBtn = document.getElementById('orbitToggleBtn');
    var svgPause = document.getElementById('svgPause');
    var svgPlay = document.getElementById('svgPlay');

    function syncOrbitIcon() {
      if (!orbitBtn) return;
      orbitBtn.setAttribute('aria-pressed', standState.autoOrbit ? 'false' : 'true');
      if (svgPause) svgPause.hidden = !standState.autoOrbit;
      if (svgPlay) svgPlay.hidden = standState.autoOrbit;
    }

    if (orbitBtn) {
      orbitBtn.addEventListener('click', function () {
        standState.autoOrbit = !standState.autoOrbit;
        syncOrbitIcon();
      });
    }

    var dragging = false;
    var lastX = 0;
    var lastY = 0;

    wrap.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      standState.autoOrbit = false;
      syncOrbitIcon();
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetSph.theta -= dx * 0.0075;
      targetSph.phi = Math.max(0.18, Math.min(1.44, targetSph.phi - dy * 0.006));
    });

    window.addEventListener('pointerup', function () {
      dragging = false;
    });

    wrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      targetSph.radius = Math.max(9.5, Math.min(36, targetSph.radius + e.deltaY * 0.014));
    }, { passive: false });

    function resizeRenderer() {
      var w = Math.max(260, wrap.clientWidth);
      var h = Math.max(260, wrap.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (standState.cam === 'iso') {
        targetSph.radius = baseRadiusForPlot();
      }
    }

    rebuildStandMesh();
    resizeRenderer();
    sph.radius = targetSph.radius;

    window.addEventListener('resize', resizeRenderer);

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      standState.autoOrbit = false;
      syncOrbitIcon();
    }

    function animate() {
      requestAnimationFrame(animate);
      if (standState.autoOrbit && !dragging) {
        targetSph.theta += 0.0022;
      }

      sph.theta += (targetSph.theta - sph.theta) * 0.09;
      sph.phi += (targetSph.phi - sph.phi) * 0.09;
      sph.radius += (targetSph.radius - sph.radius) * 0.09;

      lookTarget.y = standState.height * 0.42;

      camera.position.x = sph.radius * Math.sin(sph.phi) * Math.sin(sph.theta);
      camera.position.y = Math.max(0.8, sph.radius * Math.cos(sph.phi) + lookTarget.y * 0.45);
      camera.position.z = sph.radius * Math.sin(sph.phi) * Math.cos(sph.theta);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ========================================================================
     8. BRIEFING FORM VALIDATION & CLEAN MAILTO DISPATCH
     ======================================================================== */
  function initBriefingForm() {
    var form = document.getElementById('scBriefForm');
    var bSpec = document.getElementById('bSpec3D');
    var errEl = document.getElementById('bfError');
    var okEl = document.getElementById('bfSuccess');

    if (bSpec) {
      bSpec.addEventListener('input', function () {
        userEditedSpec = true;
      });
    }

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('bName').value || '').trim();
      var email = (document.getElementById('bEmail').value || '').trim();
      var phone = (document.getElementById('bPhone').value || '').trim();
      var fair = (document.getElementById('bFair').value || '').trim();
      var spec = (document.getElementById('bSpec3D').value || '').trim();
      var notes = (document.getElementById('bNotes').value || '').trim();
      var rgpd = document.getElementById('bRgpd').checked;

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || !phone || !fair || !rgpd) {
        if (errEl) {
          errEl.textContent = I18N[currentLang].errMissing;
          errEl.hidden = false;
        }
        if (okEl) okEl.hidden = true;
        return;
      }

      if (errEl) errEl.hidden = true;
      if (okEl) okEl.hidden = false;

      var subject = currentLang === 'es'
        ? 'Solicitud Proyecto 3D + Presupuesto Stand — ' + fair + ' (' + name + ')'
        : '3D Stand Design & Quote Request — ' + fair + ' (' + name + ')';

      var bodyLines = currentLang === 'es'
        ? [
            'Hola equipo de SOMOS CONGRESS,',
            '',
            'Nos gustaría solicitar una propuesta de diseño 3D, memoria técnica y presupuesto sin compromiso:',
            '',
            '• Contacto / Empresa: ' + name,
            '• Correo corporativo: ' + email,
            '• Teléfono directo: ' + phone,
            '• Feria / Congreso y Ciudad: ' + fair,
            '• Configuración 3D seleccionada: ' + spec,
            '• Objetivos y programa espacial: ' + (notes || 'A definir en reunión de briefing'),
            '',
            'Un cordial saludo.'
          ]
        : [
            'Hello SOMOS CONGRESS team,',
            '',
            'We would like to request an obligation-free 3D stand design proposal, technical dossier and turnkey quote:',
            '',
            '• Contact / Company: ' + name,
            '• Corporate email: ' + email,
            '• Direct phone: ' + phone,
            '• Trade show / City: ' + fair,
            '• Selected 3D configuration: ' + spec,
            '• Project objectives & notes: ' + (notes || 'To be reviewed on briefing call'),
            '',
            'Kind regards.'
          ];

      var mailto = 'mailto:hello@somoscongress.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));

      window.location.href = mailto;
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    runHeroEntrance();
    initLangSwitch();
    initNavigationAndModals();
    initComparisonSlider();
    initStandsMonograph();
    initStandStudio3D();
    initBriefingForm();
  });
})();
