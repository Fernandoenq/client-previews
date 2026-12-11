/* ==========================================================================
   NEXO EVENTS BARCELONA — PARAMETRIC FLOORPLAN ENGINE, ES/CA/EN & B2B BRIEF
   100% Peninsular Castellano (es-ES) default + Català (CA) + English (EN).
   ========================================================================== */
(function () {
  "use strict";

  var lang = "es";
  var plan = {
    fair: "Fira Barcelona Gran Via (MWC / ISE)",
    layout: "isla", // isla | esquina | doble
    sqm: 64,
    addons: {
      carpinteria: true,
      tactil: true,
      led: false,
      catering: false
    }
  };

  var I18N = {
    es: {
      skip: "Saltar al contenido principal",
      nav_plan: "Planificador de Stand",
      nav_cases: "Proyectos Realizados",
      nav_workshop: "Taller & Red Global",
      nav_contact: "Contacto",
      nav_cta: "Solicitar Presupuesto",
      hero_h1:
        'Diseñamos y construimos stands <span class="inline-pic" aria-hidden="true"><img src="assets/case-hp-canopy.jpg" alt="" /></span> de feria y eventos <span class="inline-pic" aria-hidden="true"><img src="assets/case-gala-bcn.jpg" alt="" /></span> corporativos desde Barcelona.',
      hero_lead:
        "Más de dos décadas produciendo arquitectura efímera llave en mano con taller de carpintería propio en Barcelona y alianzas de fabricación en Europa, Sudamérica y Asia — para Fira Barcelona (MWC, ISE, Alimentaria), IFEMA Madrid y recintos internacionales.",
      hero_btn_1: "Configurar planta de stand",
      hero_btn_2: "Ver proyectos reales",
      plan_h2:
        'Planificador espacial de stand y activaciones en feria. <span class="muted">Dimensione la planta arquitectónica, añada pantallas táctiles interactivas o audiovisuales y envíe el briefing directo a nuestro equipo técnico.</span>',
      pl_lbl_fair: "1. Recinto ferial o congreso",
      pl_lbl_type: "2. Implantación arquitectónica en pabellón",
      ly_isla: "Isla (4 caras)",
      ly_esq: "Esquina (2 caras)",
      ly_dob: "Doble Altura VIP",
      pl_lbl_sqm: "3. Superficie del stand",
      pl_lbl_addons: "4. Equipamiento y captación interactiva (multiselección)",
      ad_carp: "Carpintería a medida (Taller BCN)",
      ad_touch: "Tótem Táctil / Juego Captación Leads",
      ad_led: "Pantalla LED & Iluminación Aérea",
      ad_cat: "Zona Hospitality, Catering & Azafatas",
      bs_1_dt: "Capacidad simultánea",
      bs_2_dt: "Zonas integradas",
      bs_3_dt: "Producción recomendada",
      bp_cta: "Cargar esta planta en la solicitud de presupuesto →",
      proj_h2:
        'Proyectos construidos en Fira Barcelona y recintos europeos. <span class="muted">Desde pabellones tecnológicos para HP y NVIDIA hasta escenografía corporativa en edificios históricos de Barcelona.</span>',
      c1_desc:
        "Arquitectura aérea suspendida con pórtico curvo retroiluminado en espectro RGB, exhibición de maquinaria pesada en funcionamiento y pavimento técnico perimetral.",
      c2_desc:
        "Stand en isla para estaciones de trabajo GPU Computing junto a Schlumberger y Halliburton, con videowall 2×2 integrado, carpintería a medida e iluminación perimetral LED.",
      c3_desc:
        "Espacio abierto a dos pasillos para demostración de sistemas de pesaje industrial digital, mostradores expositores reforzados, gráfica multilingüe y almacén oculto.",
      c4_desc:
        "Diseño escultórico con arco asimétrico, volumen corpóreo de botella a gran escala, tarima efecto madera noble y barra de cata profesional para comprador internacional.",
      c5_title: "Gala Corporativa & Escenografía",
      c5_desc:
        "Producción integral de eventos corporativos, cenas de gala, iluminación arquitectónica, sonido profesional, mobiliario retroiluminado, catering y logística de invitados.",
      wk_h2:
        'Control real de costes y acabados desde nuestro propio taller. <span class="muted">Sin intermediarios innecesarios en Barcelona y con capacidad de producción local en tres continentes.</span>',
      w1_h: "Taller de carpintería y almacén propio",
      w1_p:
        "Apertura de taller propio de carpintería y depósito de mobiliario en alquiler, garantizando control directo de calidad constructiva, premontaje y cumplimiento estricto de plazos feriales.",
      w2_h: "Producción internacional sostenible",
      w2_p:
        "Equipo interdisciplinar en Barcelona respaldado por alianzas productivas en Europa, Sudamérica y China para fabricar cerca del recinto, reduciendo transporte y huella de carbono.",
      w3_h: "Servicio integral para eventos y congresos",
      w3_p:
        "Más allá del stand: audiovisuales, rotulación a medida, alquiler de mobiliario, azafatas profesionales, catering personalizado, reservas de hotel y traslados con chófer.",
      cnt_h2:
        'Hablemos de su próxima feria o evento corporativo. <span class="muted">No hay una segunda oportunidad para causar una primera buena impresión.</span>',
      b_lbl_need: "Tipo de proyecto",
      bn_1: "Stand de Feria Llave en Mano",
      bn_2: "Evento Corporativo / Congreso",
      bn_3: "Escenografía & Audiovisuales",
      b_lbl_comp: "Empresa / Marca",
      b_lbl_date: "Feria y fechas previstas",
      btn_mail: "Enviar Briefing a comercial@nexoevents.com",
      btn_wa: "Atención Directa WhatsApp / Tel. (+34 666‑92‑60‑20)",
      f_bio:
        "Nexo Events Europe S.L. — Diseño y construcción de stands feriales, platós de TV, escenografía y organización integral de eventos corporativos desde Barcelona. Miembro de PIMEC · Valoración 5,0 ★ en Google.",
      f_hq_h: "Estudio en Barcelona",
      f_fairs_h: "Recintos habituales",
      f_legal:
        "Aviso Legal conforme al Art. 10 de la Ley 34/2002 (LSSI-CE) · Política de Privacidad (RGPD / LOPDGDD) · Política de Cookies",
      mob_cta: "Presupuesto"
    },
    ca: {
      skip: "Salta al contingut principal",
      nav_plan: "Planificador d'Estand",
      nav_cases: "Projectes Realitzats",
      nav_workshop: "Taller & Xarxa Global",
      nav_contact: "Contacte",
      nav_cta: "Demanar Pressupost",
      hero_h1:
        'Dissenyem i construïm estands <span class="inline-pic" aria-hidden="true"><img src="assets/case-hp-canopy.jpg" alt="" /></span> firals i esdeveniments <span class="inline-pic" aria-hidden="true"><img src="assets/case-gala-bcn.jpg" alt="" /></span> corporatius des de Barcelona.',
      hero_lead:
        "Més de dues dècades produint arquitectura efímera clau en mà amb taller de fusteria propi a Barcelona i aliances de fabricació a Europa, Sud-amèrica i Àsia — per a Fira Barcelona (MWC, ISE, Alimentaria), IFEMA i recintes internacionals.",
      hero_btn_1: "Configurar planta d'estand",
      hero_btn_2: "Veure projectes reals",
      plan_h2:
        'Planificador espacial d’estand i activacions a fira. <span class="muted">Dimensioneu la planta arquitectònica, afegiu pantalles tàctils interactives o audiovisuals i envieu el brífing directe al nostre equip tècnic.</span>',
      pl_lbl_fair: "1. Recinte firal o congrés",
      pl_lbl_type: "2. Implantació arquitectònica al pavelló",
      ly_isla: "Illa (4 cares)",
      ly_esq: "Cantonada (2 cares)",
      ly_dob: "Doble Alçada VIP",
      pl_lbl_sqm: "3. Superfície de l'estand",
      pl_lbl_addons: "4. Equipament i captació interactiva (multiselecció)",
      ad_carp: "Fusteria a mida (Taller BCN)",
      ad_touch: "Tòtem Tàctil / Joc Captació Leads",
      ad_led: "Pantalla LED & Il·luminació Aèria",
      ad_cat: "Zona Hospitality, Càtering & Hostesses",
      bs_1_dt: "Capacitat simultània",
      bs_2_dt: "Zones integrades",
      bs_3_dt: "Producció recomanada",
      bp_cta: "Carregar aquesta planta a la sol·licitud de pressupost →",
      proj_h2:
        'Projectes construïts a Fira Barcelona i recintes europeus. <span class="muted">Des de pavellons tecnològics per a HP i NVIDIA fins a escenografia corporativa a edificis històrics de Barcelona.</span>',
      c1_desc:
        "Arquitectura aèria suspesa amb pòrtic corb retroil·luminat RGB, exhibició de maquinària industrial en funcionament i paviment tècnic perimetral.",
      c2_desc:
        "Estand en illa per a estacions GPU Computing juntament amb Schlumberger i Halliburton, amb videowall 2×2 integrat i fusteria a mida.",
      c3_desc:
        "Espai obert a dos passadissos per a demostració de sistemes de pesatge digital, taulells reforçats, gràfica multilingüe i magatzem ocult.",
      c4_desc:
        "Disseny escultòric amb arc asimètric, volum corpori a gran escala, tarima de fusta noble i barra de tast professional.",
      c5_title: "Gala Corporativa & Escenografia",
      c5_desc:
        "Producció integral d’esdeveniments corporatius, sopars de gala, il·luminació arquitectònica, so, mobiliari, càtering i logística de convidats.",
      wk_h2:
        'Control real de costos i acabats des del nostre propi taller. <span class="muted">Sense intermediaris innecessaris a Barcelona i amb capacitat de producció local a tres continents.</span>',
      w1_h: "Taller de fusteria i magatzem propi",
      w1_p:
        "Taller propi des de 2005 i magatzem de lloguer de mobiliari, garantint control directe de qualitat constructiva, premuntatge i terminis firals.",
      w2_h: "Producció internacional sostenible",
      w2_p:
        "Equip interdisciplinari a Barcelona amb aliances productives a Europa, Sud-amèrica i la Xina per fabricar a prop del recinte i reduir petjada de carboni.",
      w3_h: "Servei integral per a esdeveniments",
      w3_p:
        "Més enllà de l'estand: audiovisuals, retolació a mida, lloguer de mobiliari, hostesses, càtering personalitzat, reserves d'hotel i trasllats.",
      cnt_h2:
        'Parlem de la vostra propera fira o esdeveniment corporatiu. <span class="muted">No hi ha una segona oportunitat per causar una bona primera impressió.</span>',
      b_lbl_need: "Tipus de projecte",
      bn_1: "Estand Firal Clau en Mà",
      bn_2: "Esdeveniment Corporatiu / Congrés",
      bn_3: "Escenografia & Audiovisuals",
      b_lbl_comp: "Empresa / Marca",
      b_lbl_date: "Fira i dates previstes",
      btn_mail: "Enviar Brífing a comercial@nexoevents.com",
      btn_wa: "Atenció Directa WhatsApp / Tel. (+34 666‑92‑60‑20)",
      f_bio:
        "Nexo Events Europe S.L. — Disseny i construcció d'estands firals, platós de TV, escenografia i esdeveniments corporatius des de Barcelona. Membre de PIMEC · 5,0 ★ a Google.",
      f_hq_h: "Estudi a Barcelona",
      f_fairs_h: "Recintes habituals",
      f_legal:
        "Avís Legal conforme a l'Art. 10 de la Llei 34/2002 (LSSI-CE) · Política de Privacitat (RGPD / LOPDGDD) · Política de Galetes",
      mob_cta: "Pressupost"
    },
    en: {
      skip: "Skip to main content",
      nav_plan: "Stand Floorplan Builder",
      nav_cases: "Completed Projects",
      nav_workshop: "Workshop & Global Build",
      nav_contact: "Contact",
      nav_cta: "Request Proposal",
      hero_h1:
        'We design and build custom <span class="inline-pic" aria-hidden="true"><img src="assets/case-hp-canopy.jpg" alt="" /></span> exhibition stands and corporate <span class="inline-pic" aria-hidden="true"><img src="assets/case-gala-bcn.jpg" alt="" /></span> events from Barcelona.',
      hero_lead:
        "Over two decades delivering turnkey exhibition architecture with our own Barcelona carpentry workshop (est. 2005) and manufacturing partners across Europe, South America, and Asia — serving MWC, ISE, Alimentaria, IFEMA Madrid, and global venues.",
      hero_btn_1: "Configure stand floorplan",
      hero_btn_2: "Explore built portfolio",
      plan_h2:
        'Interactive stand floorplan &amp; engagement planner. <span class="muted">Size your booth footprint, add interactive lead-capture touchscreens or LED rigging, and send the technical brief directly to our Barcelona team.</span>',
      pl_lbl_fair: "1. Exhibition venue or congress",
      pl_lbl_type: "2. Hall architectural footprint",
      ly_isla: "Island (4 open sides)",
      ly_esq: "Corner (2 open sides)",
      ly_dob: "Double-Deck VIP",
      pl_lbl_sqm: "3. Booth floor area",
      pl_lbl_addons: "4. Architecture & interactive tech modules (multi-select)",
      ad_carp: "Custom Carpentry (BCN Workshop)",
      ad_touch: "Interactive Touch Kiosk / Lead Game",
      ad_led: "LED Video Wall & Suspended Rigging",
      ad_cat: "VIP Hospitality, Catering & Hostesses",
      bs_1_dt: "Visitor capacity",
      bs_2_dt: "Integrated zones",
      bs_3_dt: "Production route",
      bp_cta: "Attach this floorplan to proposal request →",
      proj_h2:
        'Built projects at Fira Barcelona and European venues. <span class="muted">From high-tech pavilions for HP and NVIDIA to bespoke gala scenography inside Barcelona landmarks.</span>',
      c1_desc:
        "Suspended overhead RGB halftone arch canopy, heavy live printing machinery floor load integration, and raised perimeter flooring.",
      c2_desc:
        "Open island booth for GPU Computing workstations alongside Schlumberger and Halliburton, featuring an integrated 2×2 video wall and custom millwork.",
      c3_desc:
        "Two-aisle open corner stand showcasing industrial digital weighing technology, reinforced display counters, multilingual graphics, and concealed storage.",
      c4_desc:
        "Sculptural asymmetric arch, monumental bottle landmark, warm timber decking, and professional wine-tasting bar for international buyers.",
      c5_title: "Corporate Galas & Scenography",
      c5_desc:
        "Full-service corporate event production, gala dinners, architectural lighting, pro audio, illuminated furniture rental, bespoke catering, and guest logistics.",
      wk_h2:
        'Direct cost and quality control from our own Barcelona workshop. <span class="muted">In-house carpentry since 2005 paired with local manufacturing alliances across three continents.</span>',
      w1_h: "In-house carpentry & rental warehouse",
      w1_p:
        "Our own Barcelona carpentry workshop and furniture stock ensure pre-assembly inspection, finish quality, and guaranteed build deadlines on the show floor.",
      w2_h: "Low-carbon global production network",
      w2_p:
        "Barcelona design direction backed by trusted fabrication partners in Europe, South America, and China to build close to the venue and cut freight emissions.",
      w3_h: "360° exhibition & congress services",
      w3_p:
        "Beyond the booth: AV & lighting, custom signage, furniture rental, multilingual hostesses, tailored catering, hotel blocks, and chauffeur logistics.",
      cnt_h2:
        'Let’s plan your next trade show or corporate event. <span class="muted">There is no second chance to make a strong first impression.</span>',
      b_lbl_need: "Project scope",
      bn_1: "Turnkey Exhibition Stand",
      bn_2: "Corporate Event / Congress",
      bn_3: "Scenography & AV Production",
      b_lbl_comp: "Company / Brand",
      b_lbl_date: "Trade show & target dates",
      btn_mail: "Send Brief to comercial@nexoevents.com",
      btn_wa: "Direct WhatsApp / Phone (+34 666‑92‑60‑20)",
      f_bio:
        "Nexo Events Europe S.L. — Custom exhibition stands, TV sets, scenography, and corporate event management based in Barcelona. PIMEC Member · 5.0 ★ on Google.",
      f_hq_h: "Barcelona Studio",
      f_fairs_h: "Key venues",
      f_legal:
        "Legal Notice under Art. 10 of Spanish Law 34/2002 (LSSI-CE) · Privacy Policy (GDPR / LOPDGDD) · Cookie Policy",
      mob_cta: "Proposal"
    }
  };

  /* ------------------------------------------------------------------------
     1. Live Parametric 2D Architectural SVG Floorplan Renderer
     ------------------------------------------------------------------------ */
  function renderBlueprint() {
    var layer = document.getElementById("bp-dynamic-layer");
    if (!layer) return;

    var sqm = plan.sqm;
    var ratio = plan.layout === "esquina" ? 1.35 : 1.15;
    var wMeters = Math.sqrt(sqm * ratio);
    var dMeters = sqm / wMeters;

    var dimStr =
      (lang === "en" ? wMeters.toFixed(1) : wMeters.toFixed(1).replace(".", ",")) +
      " × " +
      (lang === "en" ? dMeters.toFixed(1) : dMeters.toFixed(1).replace(".", ",")) +
      " m · " +
      sqm +
      " m²";

    var layoutLabel = {
      isla: lang === "ca" ? "Illa 4 cares" : lang === "en" ? "Island 4 open sides" : "Isla 4 caras",
      esquina: lang === "ca" ? "Cantonada 2 cares" : lang === "en" ? "Corner 2 open sides" : "Esquina 2 caras",
      doble: lang === "ca" ? "Doble Alçada VIP" : lang === "en" ? "Double-Deck VIP" : "Doble Altura VIP"
    }[plan.layout];

    document.getElementById("bp-title").textContent =
      (lang === "ca" ? "Planta tècnica · " : lang === "en" ? "Technical floorplan · " : "Planta técnica · ") +
      layoutLabel;
    document.getElementById("bp-dims").textContent = dimStr;
    document.getElementById("sqm-readout").textContent = sqm + " m²";

    // Scale SVG footprint dynamically inside 480x310 canvas
    var scale = Math.min(1, 0.56 + (sqm / 180) * 0.44);
    var bw = Math.round(330 * scale);
    var bh = Math.round(212 * scale);
    var bx = Math.round((480 - bw) / 2);
    var by = Math.round((310 - bh) / 2);

    var lblStore = lang === "en" ? "STORAGE" : lang === "ca" ? "MAGATZEM" : "ALMACÉN";
    var lblMeet = lang === "en" ? "MEETING / VIP" : lang === "ca" ? "REUNIÓ VIP" : "SALA REUNIÓN";
    var lblDesk = lang === "en" ? "RECEPTION" : lang === "ca" ? "RECEPCIÓ" : "MOSTRADOR";
    var lblTouch = lang === "en" ? "TOUCH KIOSK" : "TÓTEM TÁCTIL";
    var lblDeck = lang === "en" ? "UPPER VIP DECK" : lang === "ca" ? "PLANTA SUPERIOR" : "2ª PLANTA VIP";

    var svgParts = [];

    // Main platform raised deck
    svgParts.push(
      '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#FAF8F4" stroke="#151413" stroke-width="2" />'
    );

    // Structural perimeter walls depending on Island vs Corner vs Double-Deck
    if (plan.layout === "esquina") {
      // Back wall + Left wall thick structural carpentry
      svgParts.push(
        '<line x1="' + bx + '" y1="' + by + '" x2="' + (bx + bw) + '" y2="' + by + '" stroke="#151413" stroke-width="7" />'
      );
      svgParts.push(
        '<line x1="' + bx + '" y1="' + by + '" x2="' + bx + '" y2="' + (by + bh) + '" stroke="#151413" stroke-width="7" />'
      );
    } else {
      // Island central core column & architectural corner pylons
      svgParts.push(
        '<rect x="' + (bx + 8) + '" y="' + (by + 8) + '" width="14" height="14" fill="#151413" />'
      );
      svgParts.push(
        '<rect x="' + (bx + bw - 22) + '" y="' + (by + 8) + '" width="14" height="14" fill="#151413" />'
      );
    }

    // Concealed storage / technical room top-left
    var sw = Math.max(64, Math.round(bw * 0.25));
    var sh = Math.max(46, Math.round(bh * 0.32));
    svgParts.push(
      '<rect x="' + (bx + 6) + '" y="' + (by + 6) + '" width="' + sw + '" height="' + sh + '" fill="#E4E0D7" stroke="#151413" stroke-width="1.4" />'
    );
    svgParts.push(
      '<text x="' + (bx + 6 + sw / 2) + '" y="' + (by + 10 + sh / 2) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#151413">' + lblStore + "</text>"
    );

    // Meeting / Hospitality zone top-right
    var mw = Math.max(88, Math.round(bw * 0.38));
    var mh = Math.max(58, Math.round(bh * 0.42));
    var mx = bx + bw - mw - 10;
    var my = by + 10;
    svgParts.push(
      '<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" rx="4" fill="' +
        (plan.addons.catering ? "rgba(194,23,53,0.08)" : "#EFECE6") +
        '" stroke="#8A8377" stroke-dasharray="4 3" stroke-width="1.2" />'
    );
    svgParts.push(
      '<circle cx="' + (mx + mw / 2) + '" cy="' + (my + mh / 2 - 3) + '" r="13" fill="#FFFFFF" stroke="#151413" stroke-width="1.3" />'
    );
    svgParts.push(
      '<text x="' + (mx + mw / 2) + '" y="' + (my + mh - 6) + '" text-anchor="middle" font-size="9" font-weight="600" fill="#4A4640">' + lblMeet + "</text>"
    );

    // Double-deck mezzanine overlay
    if (plan.layout === "doble") {
      svgParts.push(
        '<rect x="' + (bx + 14) + '" y="' + (by + 14) + '" width="' + Math.round(bw * 0.52) + '" height="' + Math.round(bh * 0.54) + '" fill="rgba(194,23,53,0.10)" stroke="#C21735" stroke-width="1.8" stroke-dasharray="6 3" />'
      );
      svgParts.push(
        '<text x="' + (bx + 24) + '" y="' + (by + Math.round(bh * 0.54) + 6) + '" font-size="9.5" font-weight="700" fill="#C21735">' + lblDeck + "</text>"
      );
    }

    // LED Video Wall / Suspended Canopy Rigging bar
    if (plan.addons.led) {
      svgParts.push(
        '<rect x="' + (bx + Math.round(bw * 0.22)) + '" y="' + (by - 7) + '" width="' + Math.round(bw * 0.56) + '" height="7" rx="2" fill="#C21735" />'
      );
    }

    // Front Reception Counter
    var dw = Math.max(72, Math.round(bw * 0.28));
    var dx = bx + Math.round(bw * 0.14);
    var dy = by + bh - 34;
    svgParts.push(
      '<rect x="' + dx + '" y="' + dy + '" width="' + dw + '" height="20" rx="3" fill="#151413" />'
    );
    svgParts.push(
      '<text x="' + (dx + dw / 2) + '" y="' + (dy + 13) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">' + lblDesk + "</text>"
    );

    // Interactive Touchscreen Kiosk / Lead-Capture Game Totem!
    if (plan.addons.tactil) {
      var tx = bx + bw - 88;
      var ty = by + bh - 40;
      svgParts.push(
        '<rect x="' + tx + '" y="' + ty + '" width="74" height="26" rx="4" fill="#C21735" />'
      );
      svgParts.push(
        '<text x="' + (tx + 37) + '" y="' + (ty + 16) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">' + lblTouch + "</text>"
      );
    }

    // Dimension callout line bottom
    svgParts.push(
      '<line x1="' + bx + '" y1="' + (by + bh + 16) + '" x2="' + (bx + bw) + '" y2="' + (by + bh + 16) + '" stroke="#66615A" stroke-width="1" />'
    );
    svgParts.push(
      '<text x="240" y="' + (by + bh + 29) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#2E2C29">' + dimStr + "</text>"
    );

    layer.innerHTML = svgParts.join("");

    // Update bottom 3 blueprint metrics
    var minP = Math.max(4, Math.round(sqm / 3.6));
    var maxP = Math.max(7, Math.round(sqm / 2.5));
    document.getElementById("bs-cap").textContent =
      minP + " – " + maxP + (lang === "en" ? " visitors" : lang === "ca" ? " persones" : " personas");

    var zones = [];
    zones.push(lang === "en" ? "Storage" : lang === "ca" ? "Magatzem" : "Almacén");
    zones.push("VIP");
    if (plan.addons.tactil) zones.push(lang === "en" ? "Touch Kiosk" : "Tótem Táctil");
    if (plan.addons.led) zones.push("LED");
    document.getElementById("bs-zones").textContent = zones.join(" + ");

    var prodRoute =
      plan.fair.indexOf("Europa") !== -1
        ? lang === "en"
          ? "BCN Design + EU Partner"
          : "Diseño BCN + Red Europea"
        : lang === "en"
        ? "Barcelona Workshop · Turnkey"
        : lang === "ca"
        ? "Taller Barcelona · Clau en mà"
        : "Taller Barcelona · Llave en mano";
    document.getElementById("bs-lead").textContent = prodRoute;

    updateBriefPreview(dimStr, layoutLabel);
  }

  /* ------------------------------------------------------------------------
     2. Brief Generator -> comercial@nexoevents.com & +34 666 92 60 20
     ------------------------------------------------------------------------ */
  function updateBriefPreview(dimStr, layoutLabel) {
    var needEl = document.querySelector("#b-need .b-chip.is-selected");
    var compEl = document.getElementById("b-company");
    var dateEl = document.getElementById("b-date");

    var needAttr = lang === "ca" ? "data-val-ca" : lang === "en" ? "data-val-en" : "data-val-es";
    var need = needEl ? needEl.getAttribute(needAttr) : "Stand Ferial";
    var comp = compEl && compEl.value.trim() ? compEl.value.trim() : "";
    var dates = dateEl && dateEl.value.trim() ? dateEl.value.trim() : plan.fair;

    var activeAddons = [];
    if (plan.addons.carpinteria)
      activeAddons.push(lang === "en" ? "Custom Carpentry" : lang === "ca" ? "Fusteria a mida" : "Carpintería a medida");
    if (plan.addons.tactil)
      activeAddons.push(lang === "en" ? "Interactive Touch Kiosk" : "Tótem Táctil Interactivo");
    if (plan.addons.led) activeAddons.push("LED & AV");
    if (plan.addons.catering) activeAddons.push("Hospitality & Catering");

    var subject;
    var body;
    if (lang === "es") {
      subject = "Solicitud de Presupuesto — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Buenos días, equipo de Nexo Events," +
        (comp ? "\nEmpresa: " + comp : "") +
        "\n\nNos gustaría solicitar propuesta y presupuesto para nuestro próximo proyecto:\n" +
        "• Tipo: " +
        need +
        "\n• Feria / Fechas: " +
        dates +
        "\n• Planta configurada: " +
        (layoutLabel || "Isla") +
        " — " +
        (dimStr || plan.sqm + " m²") +
        "\n• Equipamiento: " +
        (activeAddons.join(", ") || "Llave en mano");
    } else if (lang === "ca") {
      subject = "Sol·licitud de Pressupost — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Bon dia, equip de Nexo Events," +
        (comp ? "\nEmpresa: " + comp : "") +
        "\n\nEns agradaria sol·licitar proposta i pressupost per al nostre proper projecte:\n" +
        "• Tipus: " +
        need +
        "\n• Fira / Dates: " +
        dates +
        "\n• Planta configurada: " +
        (layoutLabel || "Illa") +
        " — " +
        (dimStr || plan.sqm + " m²") +
        "\n• Equipament: " +
        (activeAddons.join(", ") || "Clau en mà");
    } else {
      subject = "Proposal Request — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Hello Nexo Events Team," +
        (comp ? "\nCompany: " + comp : "") +
        "\n\nWe would like to request a design and build proposal for our upcoming event:\n" +
        "• Scope: " +
        need +
        "\n• Venue / Dates: " +
        dates +
        "\n• Configured footprint: " +
        (layoutLabel || "Island") +
        " — " +
        (dimStr || plan.sqm + " m²") +
        "\n• Modules: " +
        (activeAddons.join(", ") || "Turnkey build");
    }

    var prev = document.getElementById("brief-preview");
    var mailBtn = document.getElementById("nexo-mail-btn");
    var waBtn = document.getElementById("nexo-wa-btn");
    if (prev) prev.textContent = body;
    if (mailBtn) {
      mailBtn.setAttribute(
        "href",
        "mailto:comercial@nexoevents.com?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body)
      );
    }
    if (waBtn) {
      waBtn.setAttribute(
        "href",
        "https://wa.me/34666926020?text=" + encodeURIComponent(body)
      );
    }
  }

  /* ------------------------------------------------------------------------
     3. Event Listeners
     ------------------------------------------------------------------------ */
  document.querySelectorAll("#pl-fair .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      plan.fair = btn.getAttribute("data-fair") || plan.fair;
      document.querySelectorAll("#pl-fair .p-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderBlueprint();
    });
  });

  document.querySelectorAll("#pl-layout .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      plan.layout = btn.getAttribute("data-layout") || "isla";
      document.querySelectorAll("#pl-layout .p-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderBlueprint();
    });
  });

  var sqmRange = document.getElementById("sqm-range");
  if (sqmRange) {
    sqmRange.addEventListener("input", function () {
      plan.sqm = parseInt(sqmRange.value, 10) || 64;
      renderBlueprint();
    });
  }

  document.querySelectorAll("#pl-addons .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-addon");
      if (!key) return;
      plan.addons[key] = !plan.addons[key];
      btn.classList.toggle("is-active", plan.addons[key]);
      renderBlueprint();
    });
  });

  // Portfolio Case Switcher
  var caseImg = document.getElementById("case-stage-img");
  document.querySelectorAll("#case-list .case-item").forEach(function (item) {
    var btn = item.querySelector(".case-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var src = item.getAttribute("data-img");
      document.querySelectorAll("#case-list .case-item").forEach(function (it) {
        var active = it === item;
        it.classList.toggle("is-active", active);
        var b = it.querySelector(".case-btn");
        if (b) b.setAttribute("aria-expanded", active ? "true" : "false");
      });
      if (caseImg && src && caseImg.getAttribute("src") !== src) {
        caseImg.classList.add("is-swapping");
        setTimeout(function () {
          caseImg.setAttribute("src", src);
          caseImg.classList.remove("is-swapping");
        }, 130);
      }
    });
  });

  // Closing brief chips & inputs
  document.querySelectorAll("#b-need .b-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll("#b-need .b-chip").forEach(function (c) {
        c.classList.toggle("is-selected", c === chip);
      });
      renderBlueprint();
    });
  });
  ["b-company", "b-date"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", renderBlueprint);
  });

  // Trilingual switcher (ES / CA / EN)
  document.querySelectorAll(".tri-lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (!next || !I18N[next]) return;
      lang = next;
      document.documentElement.setAttribute("lang", lang);
      document.querySelectorAll(".tri-lang__btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      var dict = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-html");
        if (dict[k]) el.innerHTML = dict[k];
      });
      renderBlueprint();
    });
  });

  // Mobile bar
  var mobBar = document.getElementById("mob-bar");
  var heroBar = document.getElementById("hero-cta-bar");
  var cntSec = document.getElementById("contacto");
  if (mobBar && "IntersectionObserver" in window) {
    var hVis = true;
    var cVis = false;
    var sync = function () {
      mobBar.classList.toggle("is-hidden", hVis || cVis);
    };
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.target === heroBar) hVis = e.isIntersecting;
          if (e.target === cntSec) cVis = e.isIntersecting;
        });
        sync();
      },
      { threshold: 0.1 }
    );
    if (heroBar) io.observe(heroBar);
    if (cntSec) io.observe(cntSec);
  }

  renderBlueprint();
})();
