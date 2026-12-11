/* ==========================================================================
   NEXO EVENTS BARCELONA — COMPLETE DUAL-MODE 1:50 CAD + 3D MAQUETTE CONTROLLER
   100% Peninsular Castellano (es-ES) default + Català (CA) + English (EN).
   ========================================================================== */
(function () {
  "use strict";

  var lang = "es";
  var viewMode = "cad"; // cad | 3d
  var maquette3D = null;

  var plan = {
    fair: "Fira Barcelona Gran Via (MWC / ISE)",
    layout: "isla", // isla | peninsula | esquina | doble
    widthM: 8,
    depthM: 8,
    addons: {
      carpinteria: true,
      tactil: true,
      led: true,
      catering: false,
      podios: true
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
        'Planificador espacial de stand y activaciones en feria. <span class="muted">Dimensione frente y fondo al metro, alterne entre el plano técnico CAD acotado 1:50 y la maqueta 3D interactiva, y envíe el desglose completo a nuestro estudio.</span>',
      pl_lbl_fair: "1. Recinto ferial o congreso",
      pl_lbl_type: "2. Implantación arquitectónica en pabellón",
      ly_isla: "Isla (4 caras abiertas)",
      ly_pen: "Península (3 caras)",
      ly_esq: "Esquina (2 caras)",
      ly_dob: "Doble Altura Mezzanine VIP",
      pl_lbl_sqm: "3. Dimensiones reales de parcela (Frente × Fondo)",
      lbl_front: "Frente pasillo",
      lbl_depth: "Fondo parcela",
      pl_lbl_addons: "4. Partidas de arquitectura y captación interactiva",
      ad_carp: "Celosía & Carpintería Taller BCN",
      ad_touch: 'Tótem Táctil 55" / Juego Leads',
      ad_led: "Videowall LED & Pórtico Rigging",
      ad_cat: "Barra Hospitality / Cata VIP",
      ad_pod: "Podios Expositores Producto",
      vw_cad: "Plano CAD Acotado 1:50",
      vw_3d: "Maqueta 3D Interactiva (360°)",
      btn_dl_svg: "Descargar Plano .SVG",
      mq_hint: "Arrastre para orbitar 360° · Maqueta arquitectónica a escala",
      cam_iso: "3/4 Iso",
      cam_front: "Acceso Pasillo",
      cam_top: "Cenital",
      zn_1: "Exposición & Flujo",
      zn_2: "Reuniones B2B / VIP",
      zn_3: "Almacén & Cuadro DB",
      zn_4: "Cuadro Eléctrico Est.",
      bs_1_dt: "Aforo operativo simultáneo",
      bs_2_dt: "Altura normativa & Rigging",
      bs_3_dt: "Cronograma Taller Barcelona",
      bp_cta: "Adjuntar esta memoria técnica y plano a la solicitud de presupuesto →",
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
        'Planificador espacial d’estand i activacions a fira. <span class="muted">Dimensioneu front i fons al metre, alterneu entre el plànol tècnic CAD acotat 1:50 i la maqueta 3D interactiva, i envieu el desglossament al nostre estudi.</span>',
      pl_lbl_fair: "1. Recinte firal o congrés",
      pl_lbl_type: "2. Implantació arquitectònica al pavelló",
      ly_isla: "Illa (4 cares obertes)",
      ly_pen: "Península (3 cares)",
      ly_esq: "Cantonada (2 cares)",
      ly_dob: "Doble Alçada Mezzanine VIP",
      pl_lbl_sqm: "3. Dimensions reals de parcel·la (Front × Fons)",
      lbl_front: "Front passadís",
      lbl_depth: "Fons parcel·la",
      pl_lbl_addons: "4. Partides d'arquitectura i captació interactiva",
      ad_carp: "Gelosia & Fusteria Taller BCN",
      ad_touch: 'Tòtem Tàctil 55" / Joc Leads',
      ad_led: "Videowall LED & Pòrtic Rigging",
      ad_cat: "Barra Hospitality / Tast VIP",
      ad_pod: "Podis Expositors Producte",
      vw_cad: "Plànol CAD Acotat 1:50",
      vw_3d: "Maqueta 3D Interactiva (360°)",
      btn_dl_svg: "Descarregar Plànol .SVG",
      mq_hint: "Arrossegueu per orbitar 360° · Maqueta arquitectònica a escala",
      cam_iso: "3/4 Iso",
      cam_front: "Accés Passadís",
      cam_top: "Zenital",
      zn_1: "Exposició & Flux",
      zn_2: "Reunions B2B / VIP",
      zn_3: "Magatzem & Quadre DB",
      zn_4: "Quadre Elèctric Est.",
      bs_1_dt: "Aforament operatiu simultani",
      bs_2_dt: "Alçada normativa & Rigging",
      bs_3_dt: "Cronograma Taller Barcelona",
      bp_cta: "Adjuntar aquesta memòria tècnica i plànol a la sol·licitud →",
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
      nav_plan: "Stand CAD & 3D Planner",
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
        'Spatial stand &amp; interactive activation planner. <span class="muted">Set exact frontage and depth in meters, toggle between the 1:50 dimensioned CAD blueprint and interactive 360° 3D maquette, and send the technical schedule to our team.</span>',
      pl_lbl_fair: "1. Exhibition venue or congress",
      pl_lbl_type: "2. Hall architectural footprint",
      ly_isla: "Island (4 open sides)",
      ly_pen: "Peninsula (3 open sides)",
      ly_esq: "Corner (2 open sides)",
      ly_dob: "Double-Deck VIP Mezzanine",
      pl_lbl_sqm: "3. Plot dimensions (Frontage × Depth)",
      lbl_front: "Aisle frontage",
      lbl_depth: "Plot depth",
      pl_lbl_addons: "4. Architecture & interactive tech packages",
      ad_carp: "Timber Slat & BCN Millwork",
      ad_touch: '55" Touch Kiosk / Lead Game',
      ad_led: "LED Video Wall & Aerial Rigging",
      ad_cat: "VIP Hospitality & Tasting Bar",
      ad_pod: "Product Display Plinths",
      vw_cad: "1:50 CAD Blueprint",
      vw_3d: "3D Architectural Maquette (360°)",
      btn_dl_svg: "Download .SVG Plan",
      mq_hint: "Drag to orbit 360° · Scaled architectural maquette",
      cam_iso: "3/4 Iso",
      cam_front: "Main Aisle",
      cam_top: "Top Plan",
      zn_1: "Exhibition & Flow",
      zn_2: "B2B Meetings / VIP",
      zn_3: "Storage & DB Room",
      zn_4: "Est. Electrical Load",
      bs_1_dt: "Simultaneous capacity",
      bs_2_dt: "Max height & Rigging",
      bs_3_dt: "Barcelona Workshop schedule",
      bp_cta: "Attach this technical schedule & CAD plan to proposal request →",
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

  function fmtDec(n, digits) {
    var s = n.toFixed(digits === undefined ? 1 : digits);
    return lang === "en" ? s : s.replace(".", ",");
  }

  function ensure3DInitialized() {
    if (!maquette3D && window.NexoStandEngine && window.NexoStandEngine.createMaquette3D) {
      maquette3D = window.NexoStandEngine.createMaquette3D(
        document.getElementById("maquette-canvas"),
        document.getElementById("pane-3d")
      );
    }
    return maquette3D;
  }

  /* ------------------------------------------------------------------------
     1. Update CAD 1:50, 3D Maquette, Zone Breakdown & Electrical Calculations
     ------------------------------------------------------------------------ */
  function updatePlanner() {
    var W = plan.widthM;
    var D = plan.depthM;
    var groundSqm = W * D;
    var upperSqm = plan.layout === "doble" ? Math.round(groundSqm * 0.45) : 0;
    var totalSqm = groundSqm + upperSqm;

    document.getElementById("w-readout").textContent = fmtDec(W, 1) + " m";
    document.getElementById("d-readout").textContent = fmtDec(D, 1) + " m";
    document.getElementById("sqm-readout").textContent = totalSqm + " m²";

    var sqmLbl = document.getElementById("sqm-breakdown-lbl");
    if (plan.layout === "doble") {
      sqmLbl.textContent =
        (lang === "en" ? "Built area (" : "Superficie construida (") +
        groundSqm +
        " m² + " +
        upperSqm +
        " m² VIP)";
    } else {
      sqmLbl.textContent =
        lang === "en"
          ? "Plot surface area"
          : lang === "ca"
          ? "Superfície de parcel·la"
          : "Superficie en planta";
    }

    // Compute exact architectural area breakdown
    var stW = Math.max(1.5, Math.min(2.6, W * 0.26));
    var stD = Math.max(1.4, Math.min(2.2, D * 0.32));
    var storeArea = stW * stD;
    var meetArea = groundSqm * 0.24 + upperSqm * 0.85;
    var hospArea = plan.addons.catering ? Math.min(10, groundSqm * 0.14) : 0;
    var expoArea = Math.max(6, groundSqm - storeArea - groundSqm * 0.24 - hospArea);

    var kw =
      3.2 +
      totalSqm * 0.06 +
      (plan.addons.led ? 3.5 : 0) +
      (plan.addons.tactil ? 0.8 : 0) +
      (plan.addons.catering ? 2.2 : 0);

    document.getElementById("zn-expo-val").textContent = fmtDec(expoArea, 1) + " m²";
    document.getElementById("zn-meet-val").textContent = fmtDec(meetArea + hospArea, 1) + " m²";
    document.getElementById("zn-store-val").textContent = fmtDec(storeArea, 1) + " m²";
    document.getElementById("zn-kw-val").textContent = fmtDec(kw, 1) + " kW · 380V";

    // Simultaneous visitor capacity, regulatory height & production timeline
    var minP = Math.max(5, Math.round(totalSqm / 3.5));
    var maxP = Math.max(8, Math.round(totalSqm / 2.4));
    document.getElementById("bs-cap").textContent =
      minP + " – " + maxP + (lang === "en" ? " people" : lang === "ca" ? " persones" : " personas");

    var maxH =
      plan.layout === "doble"
        ? lang === "en"
          ? "H 5.80 m · Mezzanine Deck"
          : "H 5,80 m · Doble Nivel"
        : plan.addons.led
        ? lang === "en"
          ? "H 4.50 m · Suspended Rigging"
          : "H 4,50 m · Pórtico Rigging"
        : lang === "en"
        ? "H 3.60 m · Standard Carpentry"
        : "H 3,60 m · Carpintería Ferial";
    document.getElementById("bs-zones").textContent = maxH;

    var buildWeeks = totalSqm > 95 || plan.layout === "doble" ? "3–4" : "2–3";
    var buildDays = totalSqm > 95 || plan.layout === "doble" ? "4–5" : "2–3";
    document.getElementById("bs-lead").textContent =
      lang === "en"
        ? "CAD 5d · BCN Shop " + buildWeeks + "w · On-site " + buildDays + "d"
        : lang === "ca"
        ? "Plànols 5d · Taller " + buildWeeks + " set. · Muntatge " + buildDays + "d"
        : "Planos 5d · Taller " + buildWeeks + " sem. · Montaje " + buildDays + "d";

    // Render 1:50 CAD SVG Blueprint
    if (window.NexoStandEngine && window.NexoStandEngine.renderCADBlueprint) {
      window.NexoStandEngine.renderCADBlueprint(
        document.getElementById("bp-svg"),
        plan,
        lang
      );
    }

    // Update 3D Maquette if initialized / visible
    if (viewMode === "3d") {
      var m3 = ensure3DInitialized();
      if (m3) m3.update(plan);
    } else if (maquette3D) {
      maquette3D.update(plan);
    }

    var layoutLabel = {
      isla: lang === "ca" ? "Illa 4 cares" : lang === "en" ? "Island (4 open sides)" : "Isla (4 caras)",
      peninsula: lang === "ca" ? "Península 3 cares" : lang === "en" ? "Peninsula (3 open sides)" : "Península (3 caras)",
      esquina: lang === "ca" ? "Cantonada 2 cares" : lang === "en" ? "Corner (2 open sides)" : "Esquina (2 caras)",
      doble: lang === "ca" ? "Doble Alçada Mezzanine VIP" : lang === "en" ? "Double-Deck VIP Mezzanine" : "Doble Altura Mezzanine VIP"
    }[plan.layout];

    var dimStr =
      fmtDec(W, 1) +
      " × " +
      fmtDec(D, 1) +
      " m (" +
      totalSqm +
      " m² · " +
      fmtDec(kw, 1) +
      " kW)";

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
      activeAddons.push(lang === "en" ? "BCN Custom Millwork" : lang === "ca" ? "Fusteria Taller BCN" : "Carpintería Taller BCN");
    if (plan.addons.tactil)
      activeAddons.push(lang === "en" ? '55" Interactive Touch Kiosk' : 'Tótem Táctil 55" Captación Leads');
    if (plan.addons.led)
      activeAddons.push(lang === "en" ? "LED Wall & Rigging" : "Videowall LED & Pórtico Aéreo");
    if (plan.addons.catering) activeAddons.push("Barra Hospitality / Cata");
    if (plan.addons.podios)
      activeAddons.push(lang === "en" ? "Product Plinths" : "Podios de Producto");

    var subject;
    var body;
    if (lang === "es") {
      subject = "Memoria Técnica & Presupuesto — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Buenos días, equipo de Nexo Events," +
        (comp ? "\nEmpresa: " + comp : "") +
        "\n\nSolicitamos valoración técnica y presupuesto para el siguiente proyecto:\n" +
        "• Alcance: " +
        need +
        "\n• Recinto / Fechas: " +
        dates +
        "\n• Implantación CAD: " +
        (layoutLabel || "Isla") +
        " — " +
        dimStr +
        "\n• Partidas seleccionadas: " +
        (activeAddons.join(", ") || " Construcción llave en mano");
    } else if (lang === "ca") {
      subject = "Memòria Tècnica & Pressupost — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Bon dia, equip de Nexo Events," +
        (comp ? "\nEmpresa: " + comp : "") +
        "\n\nSol·licitem valoració tècnica i pressupost per al següent projecte:\n" +
        "• Abast: " +
        need +
        "\n• Recinte / Dates: " +
        dates +
        "\n• Implantació CAD: " +
        (layoutLabel || "Illa") +
        " — " +
        dimStr +
        "\n• Partides seleccionades: " +
        (activeAddons.join(", ") || "Clau en mà");
    } else {
      subject = "Technical Schedule & Proposal — " + need + (comp ? " (" + comp + ")" : "");
      body =
        "Hello Nexo Events Team," +
        (comp ? "\nCompany: " + comp : "") +
        "\n\nWe would like to request a technical review and turnkey proposal:\n" +
        "• Scope: " +
        need +
        "\n• Venue / Dates: " +
        dates +
        "\n• CAD Footprint: " +
        (layoutLabel || "Island") +
        " — " +
        dimStr +
        "\n• Selected packages: " +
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
     3. Event Listeners (View Switcher, Sliders, Download .SVG, Cases, I18N)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".view-switch__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-view") || "cad";
      viewMode = target;
      document.querySelectorAll(".view-switch__btn").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });

      var cadPane = document.getElementById("pane-cad");
      var m3Pane = document.getElementById("pane-3d");
      if (target === "3d") {
        if (cadPane) cadPane.hidden = true;
        if (m3Pane) m3Pane.hidden = false;
        var m3 = ensure3DInitialized();
        if (m3) {
          m3.setActive(true);
          m3.update(plan);
        }
      } else {
        if (m3Pane) m3Pane.hidden = true;
        if (cadPane) cadPane.hidden = false;
        if (maquette3D) maquette3D.setActive(false);
      }
    });
  });

  document.querySelectorAll("[data-cam]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var preset = btn.getAttribute("data-cam");
      var m3 = ensure3DInitialized();
      if (m3 && preset) m3.setCameraPreset(preset);
    });
  });

  // Download 1:50 Scaled CAD SVG Blueprint!
  var dlBtn = document.getElementById("download-cad-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", function () {
      var svgNode = document.getElementById("bp-svg");
      if (!svgNode) return;
      var serialized =
        '<?xml version="1.0" encoding="UTF-8"?>\n' + svgNode.outerHTML;
      var blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download =
        "plano-cad-nexo-events-" +
        plan.layout +
        "-" +
        plan.widthM +
        "x" +
        plan.depthM +
        "m.svg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
    });
  }

  document.querySelectorAll("#pl-fair .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      plan.fair = btn.getAttribute("data-fair") || plan.fair;
      document.querySelectorAll("#pl-fair .p-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      updatePlanner();
    });
  });

  document.querySelectorAll("#pl-layout .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      plan.layout = btn.getAttribute("data-layout") || "isla";
      document.querySelectorAll("#pl-layout .p-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      updatePlanner();
    });
  });

  var wRange = document.getElementById("w-range");
  var dRange = document.getElementById("d-range");
  if (wRange) {
    wRange.addEventListener("input", function () {
      plan.widthM = parseInt(wRange.value, 10) || 8;
      updatePlanner();
    });
  }
  if (dRange) {
    dRange.addEventListener("input", function () {
      plan.depthM = parseInt(dRange.value, 10) || 8;
      updatePlanner();
    });
  }

  document.querySelectorAll("#pl-addons .p-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-addon");
      if (!key) return;
      plan.addons[key] = !plan.addons[key];
      btn.classList.toggle("is-active", plan.addons[key]);
      updatePlanner();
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
      updatePlanner();
    });
  });
  ["b-company", "b-date"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", updatePlanner);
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
      updatePlanner();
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

  updatePlanner();
})();
