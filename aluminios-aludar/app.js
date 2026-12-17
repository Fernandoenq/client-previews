(function () {
  "use strict";

  const I18N = {
    es: {
      skip: "Saltar al contenido principal",
      nav_sys: "Fabricación Propia",
      nav_sim: "Simulador Térmico y PDLC",
      nav_proj: "Exposición y Obras",
      nav_hq: "Getafe y Fuenlabrada",
      nav_cta: "Pedir Presupuesto",
      hero_meta: "Desde 1996 en Madrid Sur · 4,9/5 en Google (229 reseñas) · CIF B-81442576",
      hero_h1: "Fábrica propia de carpintería de aluminio RPT, cortinas de cristal y vidrio inteligente en Madrid.",
      hero_lead: "Con taller de fabricación en el Polígono Industrial Acedinos (Fuenlabrada) y exposición abierta al público en Calle Leganés 39 (Getafe), Aluminios Aludar diseña, mecaniza e instala a medida cerramientos de alta eficiencia energética sin intermediarios en toda la Comunidad de Madrid.",
      hero_btn1: "Simular Cerramiento y Ahorro",
      st1_dt: "Trayectoria industrial",
      st1_dd: "Constituida en 1996 (30 años en Madrid)",
      st2_dt: "Reputación verificada",
      st2_dd: "4,9 sobre 5 · 229 reseñas reales",
      st3_dt: "Doble sede en Madrid Sur",
      st3_dd: "Exposición Getafe + Fábrica Fuenlabrada",
      st4_dt: "Fiscalidad energética",
      st4_dd: "Apta deducción IRPF 20%–40% (CTE D3)",
      sys_h2: "Cinco líneas fabricadas e instaladas por nuestro propio equipo.",
      sys_muted: "Control directo desde el corte de perfilería en taller hasta el sellado final en vivienda o local.",
      s1_h3: "Aluminio con Rotura de Puente Térmico (RPT)",
      s1_p: "Perfilería de aluminio intercalada con poliamida aislante que elimina la transmisión frío-calor y la condensación interior. Aperturas oscilobatientes, practicables, osciloparalelas, pivotantes y plegables en cualquier acabado RAL o bicolor.",
      s2_h3: "Cortinas de Cristal sin Perfiles Verticales",
      s2_p: "Cerramientos panorámicos de hojas independientes en vidrio templado de alta resistencia sobre guías de aluminio para áticos, terrazas, porches y hostelería, permitiendo apertura total o ventilación parcial todo el año.",
      s3_h3: "Cristales Inteligentes Conmutables (PDLC)",
      s3_p: "Vidrio laminado electro-óptico con polímero activo que alterna al instante entre transparencia total y privacidad opaca mate mediante interruptor o domótica, bloqueando deslumbramiento y rayos UV sin cortinas.",
      s4_h3: "Ventanas de PVC Multicámara",
      s4_p: "Sistemas herméticos de máxima eficiencia energética y aislamiento acústico frente al ruido urbano, resistentes a la humedad y de nulo mantenimiento para reformas de piso y chalets en Madrid.",
      s5_h3: "Motorización y Domótica de Persianas",
      s5_p: "Automatización de persianas térmicas nuevas o existentes mediante motores tubulares silenciosos, mando a distancia multicanal y programación horaria para grandes ventanales y seguridad residencial.",
      s6_h3: "Techos Móviles y Cerrajería Metálica",
      s6_p: "Cubiertas acristaladas telescópicas fijas o motorizadas para patios y áticos, puertas de portal, barandillas y cerramientos comerciales fabricados a medida en nuestro taller del Polígono Acedinos.",
      sim_h2: "Simulador técnico de cerramiento, apertura y cristal inteligente.",
      sim_muted: "Pruebe en vivo la opacidad eléctrica PDLC, el plegado de hojas y calcule prestaciones térmicas CTE Zona D3 Madrid.",
      lbl_sys: "1. Sistema a presupuestar",
      lbl_w: "2. Ancho total del hueco",
      lbl_h: "3. Altura del cerramiento",
      lbl_pdlc: "5. Ensayo óptico de Cristal Inteligente / Vidrio",
      lbl_zone: "Municipio o barrio (Madrid)",
      lbl_units: "N.º de ventanas o terrazas",
      sp1_dt: "Aislamiento térmico y acústico estimado",
      sp2_dt: "Superficie total del lote",
      sp3_dt: "Deducción fiscal orientativa (Madrid)",
      btn_mail: "Enviar Medición a Exposición Getafe (exposicion@aluminiosaludar.com)",
      proj_h2: "Innovación en vidrio conmutable y exposición física en Getafe.",
      proj_muted: "Venga a probar herrajes, perfiles RPT y muestras reales antes de fabricar su obra.",
      w1_h3: "Cristales Inteligentes PDLC para Vivienda, Despachos y Clínicas",
      w1_p: "Privacidad instantánea mediante conmutación eléctrica: de vidrio transparente a pantalla mate translúcida en milisegundos, fabricado a medida en perfilería minimalista de aluminio.",
      w2_h3: "Exposición en C/ Leganés, 39 (Getafe)",
      w2_p: "Muestrario permanente de secciones RPT, PVC, cajones térmicos de persiana y acabados lacados o foliados madera en el centro de Getafe.",
      w3_h3: "Cerramientos Telescópicos y Techos Acristalados",
      w3_p: "Estructuras de aluminio y vidrio laminar de seguridad ejecutadas a medida para áticos, patios interiores y terrazas durante todo el año.",
      hq_h2: "Trato directo con fábrica y exposición en el sur de Madrid.",
      hq_muted: "Sin franquicias ni revendedores: medición técnica en su domicilio y fabricación propia.",
      back_top: "Volver arriba ↑"
    },
    en: {
      skip: "Skip to main content",
      nav_sys: "In-House Factory",
      nav_sim: "Thermal & Smart Glass Lab",
      nav_proj: "Showroom & Projects",
      nav_hq: "Getafe & Fuenlabrada",
      nav_cta: "Request Quote",
      hero_meta: "Est. 1996 in Madrid South · 4.9/5 on Google (229 reviews) · VAT ES-B81442576",
      hero_h1: "Factory-direct thermal-break aluminum windows, frameless glass curtains, and PDLC smart glass in Madrid.",
      hero_lead: "With our own manufacturing plant at Polígono Industrial Acedinos (Fuenlabrada) and a public showroom at Calle Leganés 39 (Getafe), Aluminios Aludar engineers and installs bespoke high-efficiency glazing systems with no middlemen across Greater Madrid.",
      hero_btn1: "Simulate Glazing & Thermal Savings",
      st1_dt: "Industrial heritage",
      st1_dd: "Incorporated 1996 (30 years in Madrid)",
      st2_dt: "Verified client rating",
      st2_dd: "4.9 out of 5 · 229 Google reviews",
      st3_dt: "Dual facilities in Madrid South",
      st3_dd: "Getafe Showroom + Fuenlabrada Plant",
      st4_dt: "Energy tax incentive",
      st4_dd: "Eligible for 20%–40% IRPF deduction",
      sys_h2: "Five architectural glazing lines manufactured and installed by our own team.",
      sys_muted: "End-to-end quality control from profile machining in Fuenlabrada to final sealing on site.",
      s1_h3: "Thermal-Break Aluminum Windows (RPT)",
      s1_p: "Extruded aluminum frames with insulating polyamide thermal barriers eliminating condensation and heat loss. Tilt-and-turn, casement, pivot, and bi-fold openings in any RAL or dual-color finish.",
      s2_h3: "Frameless Glass Terrace Curtains",
      s2_p: "Panoramic tempered-glass sliding-folding panels with zero vertical mullions for penthouses, terraces, porches, and hospitality spaces.",
      s3_h3: "Switchable Smart Privacy Glass (PDLC)",
      s3_p: "Electro-optic laminated glass that switches instantaneously between crystal-clear transparency and frosted matte privacy via wall switch or smart home.",
      s4_h3: "Multi-Chamber PVC Windows",
      s4_p: "High-insulation hermetic PVC window systems providing superior urban noise reduction and zero-maintenance durability.",
      s5_h3: "Motorized Roller Shutters",
      s5_p: "Quiet tubular motor automation, remote multi-channel controls, and scheduled solar shading for new or existing roller shutters.",
      s6_h3: "Telescoping Glass Roofs & Metalwork",
      s6_p: "Fixed or motorized sliding glass roofs for courtyards and penthouses, entrance doors, and architectural metalwork built at Polígono Acedinos.",
      sim_h2: "Interactive glazing, folding-panel, and PDLC smart glass simulator.",
      sim_muted: "Test live 24V PDLC frosted privacy, panel folding, and CTE Zone D3 Madrid thermal performance.",
      lbl_sys: "1. Glazing system to configure",
      lbl_w: "2. Opening width",
      lbl_h: "3. Opening height",
      lbl_pdlc: "5. Smart Glass PDLC / Glazing optical test",
      lbl_zone: "District or municipality (Madrid)",
      lbl_units: "Number of windows / terraces",
      sp1_dt: "Estimated thermal & acoustic rating",
      sp2_dt: "Total batch glazing area",
      sp3_dt: "Madrid energy tax eligibility",
      btn_mail: "Send Measurements to Getafe Showroom (exposicion@aluminiosaludar.com)",
      proj_h2: "Switchable smart glass innovation and physical showroom in Getafe.",
      proj_muted: "Inspect thermal-break profiles, hardware, and glass samples in person before fabrication.",
      w1_h3: "PDLC Smart Glass for Homes, Offices & Clinics",
      w1_p: "Instant electro-optic privacy switching from clear glass to translucent matte screen in milliseconds, custom-built in slim aluminum frames.",
      w2_h3: "Public Showroom at C/ Leganés, 39 (Getafe)",
      w2_p: "Full-scale RPT aluminum, PVC, thermal shutter boxes, and wood-grain or lacquered RAL finishes on display in central Getafe.",
      w3_h3: "Telescoping & Skylight Glass Enclosures",
      w3_p: "Custom aluminum and laminated safety-glass roof structures installed across Madrid penthouses and patios.",
      hq_h2: "Direct factory and showroom service in southern Madrid.",
      hq_muted: "No franchises or resellers: in-home technical measurement and in-house fabrication.",
      back_top: "Back to top ↑"
    }
  };

  const MODES = {
    rpt: {
      title: { es: "Aluminio RPT Oscilobatiente", en: "Thermal-Break (RPT) Tilt & Turn" },
      uw: "1,3 W/m²K",
      db: "-42 dB",
      actionLabel: { es: "4. Apertura de persiana térmica motorizada", en: "4. Motorized thermal shutter closure" }
    },
    cortina: {
      title: { es: "Cortina de Cristal sin Perfiles Verticales", en: "Frameless Folding Glass Terrace Curtain" },
      uw: "Vidrio templado 10 mm",
      db: "-32 dB",
      actionLabel: { es: "4. Plegado lateral de hojas de cristal", en: "4. Folding glass panels opening (%)" }
    },
    pdlc: {
      title: { es: "Divisoria / Ventanal Cristal Inteligente PDLC", en: "Switchable PDLC Smart Privacy Glazing" },
      uw: "1,4 W/m²K · Filtro UV 99%",
      db: "-40 dB",
      actionLabel: { es: "4. Hojas conmutadas a modo privacidad opaca", en: "4. Panels switched to frosted privacy (%)" }
    },
    pvc: {
      title: { es: "Ventana PVC Multicámara + Persiana Motorizada", en: "Multi-Chamber PVC + Motorized Shutter" },
      uw: "1,1 W/m²K",
      db: "-45 dB",
      actionLabel: { es: "4. Descenso de persiana motorizada", en: "4. Motorized roller shutter drop (%)" }
    }
  };

  let state = {
    lang: "es",
    mode: "rpt",
    w: 2.4,
    h: 2.1,
    actionPct: 25,
    glass: "Bajo Emisivo + Control Solar Argón",
    zone: "",
    units: 4
  };

  const langPills = document.querySelectorAll(".lang-pill");
  const sysTabs = document.querySelectorAll(".sys-tab");
  const winW = document.getElementById("win-w");
  const winH = document.getElementById("win-h");
  const outW = document.getElementById("out-w");
  const outH = document.getElementById("out-h");
  const actionSlider = document.getElementById("action-slider");
  const lblAction = document.getElementById("lbl-action");
  const outAction = document.getElementById("out-action");
  const optBtns = document.querySelectorAll(".opt-btn");
  const zoneInput = document.getElementById("client-zone");
  const unitsInput = document.getElementById("units-qty");

  const elevTitle = document.getElementById("elev-title");
  const elevArea = document.getElementById("elev-area");
  const windowSvg = document.getElementById("window-svg");
  const specThermal = document.getElementById("spec-thermal");
  const specTotal = document.getElementById("spec-total");
  const specTax = document.getElementById("spec-tax");
  const quoteSummary = document.getElementById("quote-summary");
  const mailExposicion = document.getElementById("mail-exposicion");

  function drawWindowSvg() {
    const ral = "#16181D";
    const crimson = "#C41933";
    const blue = "#1E4D6B";
    const line = "#C2BDB0";

    const frameW = Math.round(210 + ((state.w - 1.0) / 5.0) * 250); // 210..460px
    const frameH = Math.round(115 + ((state.h - 1.0) / 2.0) * 85);  // 115..200px
    const fx = Math.round(280 - frameW / 2);
    const fy = Math.round(138 - frameH / 2);

    const isFrostedAll = state.glass.includes("OFF");
    const panels = state.mode === "cortina" ? 5 : state.mode === "pdlc" ? 4 : state.w >= 2.2 ? 3 : 2;
    const innerW = frameW - 16;
    const innerH = frameH - 16;
    const ix = fx + 8;
    const iy = fy + 8;
    const pw = innerW / panels;

    let panelsSvg = "";
    for (let i = 0; i < panels; i++) {
      let px = ix + i * pw;
      let curW = pw;

      if (state.mode === "cortina") {
        // Fold open panels toward left according to actionPct
        const foldRatio = state.actionPct / 100;
        px = ix + i * pw * (1 - foldRatio * 0.78);
        curW = pw * (1 - foldRatio * 0.62);
      }

      const panelFrosted =
        isFrostedAll ||
        (state.mode === "pdlc" && (i + 1) / panels <= state.actionPct / 100 && !state.glass.includes("ON"));

      const glassFill = panelFrosted ? "#EAECEF" : "#D6E8F2";
      const glassOpacity = panelFrosted ? "0.96" : "0.72";
      const mullionStroke = state.mode === "cortina" ? "#9BB6C7" : ral;
      const mullionWidth = state.mode === "cortina" ? "1" : "3.5";

      panelsSvg += `
        <rect x="${px.toFixed(1)}" y="${iy}" width="${curW.toFixed(1)}" height="${innerH}" fill="${glassFill}" fill-opacity="${glassOpacity}" stroke="${mullionStroke}" stroke-width="${mullionWidth}"/>
      `;

      // Tilt-and-turn dashed triangle on central leaf for RPT/PVC
      if ((state.mode === "rpt" || state.mode === "pvc") && i === 0) {
        panelsSvg += `
          <polyline points="${px.toFixed(1)},${iy + innerH} ${(px + curW).toFixed(1)},${iy + innerH / 2} ${px.toFixed(1)},${iy}" fill="none" stroke="${blue}" stroke-width="1" stroke-dasharray="4 3"/>
          <polyline points="${px.toFixed(1)},${iy + innerH} ${(px + curW / 2).toFixed(1)},${iy} ${(px + curW).toFixed(1)},${iy + innerH}" fill="none" stroke="${crimson}" stroke-width="1" stroke-dasharray="3 3"/>
        `;
      }
    }

    // Motorized roller shutter drop for RPT & PVC
    let shutterSvg = "";
    if ((state.mode === "rpt" || state.mode === "pvc") && state.actionPct > 0) {
      const shH = Math.round((innerH * state.actionPct) / 100);
      shutterSvg += `<rect x="${ix}" y="${iy}" width="${innerW}" height="${shH}" fill="#323741" opacity="0.88"/>`;
      for (let sy = iy + 7; sy < iy + shH; sy += 7) {
        shutterSvg += `<line x1="${ix}" y1="${sy}" x2="${ix + innerW}" y2="${sy}" stroke="#59606E" stroke-width="1"/>`;
      }
    }

    const frameColor = state.mode === "pvc" ? "#464B53" : ral;
    const statusText = isFrostedAll
      ? "ESTADO PDLC: OPACO PRIVACIDAD (24V OFF)"
      : state.glass.includes("ON")
      ? "ESTADO PDLC: TRANSPARENTE CRISTALINO (24V ON)"
      : state.glass.toUpperCase();

    windowSvg.innerHTML = `
      <rect x="10" y="10" width="540" height="260" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
      <text x="24" y="30" fill="${ral}" font-family="Lexend, sans-serif" font-size="10" font-weight="600">${statusText}</text>

      <!-- Warm Madrid terrace horizon visible behind transparent panels -->
      <rect x="${ix}" y="${iy}" width="${innerW}" height="${innerH}" fill="#F6EFE2"/>
      <rect x="${ix}" y="${iy + innerH * 0.62}" width="${innerW}" height="${innerH * 0.38}" fill="#E5DEC9"/>

      <!-- Outer Aluminum RPT / Guide Frame -->
      <rect x="${fx}" y="${fy}" width="${frameW}" height="${frameH}" rx="2" fill="none" stroke="${frameColor}" stroke-width="7"/>

      ${panelsSvg}
      ${shutterSvg}

      <!-- Dimension lines -->
      <line x1="${fx}" y1="${fy + frameH + 18}" x2="${fx + frameW}" y2="${fy + frameH + 18}" stroke="${crimson}" stroke-width="1.3"/>
      <text x="280" y="${fy + frameH + 33}" text-anchor="middle" fill="${crimson}" font-family="Lexend, sans-serif" font-size="11" font-weight="600">${state.w.toFixed(2).replace(".", ",")} m (${panels} HOJAS) × ${state.h.toFixed(2).replace(".", ",")} m</text>
    `;
  }

  function applyLang() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === "es" ? "es-ES" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    langPills.forEach((b) => b.classList.toggle("is-active", b.dataset.lang === state.lang));
  }

  function render() {
    const m = MODES[state.mode];
    const unitArea = state.w * state.h;
    const qty = Math.max(1, Number(state.units) || 1);
    const totalArea = unitArea * qty;

    sysTabs.forEach((b) => {
      const active = b.dataset.mode === state.mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    lblAction.textContent = m.actionLabel[state.lang];
    outW.textContent = `${state.w.toFixed(2).replace(".", ",")} m`;
    outH.textContent = `${state.h.toFixed(2).replace(".", ",")} m`;
    outAction.textContent = `${state.actionPct}%`;

    elevTitle.textContent = m.title[state.lang];
    elevArea.textContent = `${unitArea.toFixed(2).replace(".", ",")} m² / ud.`;

    specThermal.textContent = `Uw ≈ ${m.uw} · Atenuación acústica hasta ${m.db} · ${state.glass}`;
    specTotal.textContent = `${qty} ud(s). · ${totalArea.toFixed(2).replace(".", ",")} m² totales de fabricación propia en Pol. Acedinos`;
    specTax.textContent =
      state.mode === "cortina"
        ? "Cerramiento panorámico sin obra pesada · revalorización directa de terraza o ático"
        : "Apto para deducción estatal/autonómica IRPF del 20% al 40% por mejora de envolvente térmica en Madrid";

    drawWindowSvg();

    const zonePart = state.zone.trim() ? ` · Zona: ${state.zone.trim()}` : "";
    quoteSummary.textContent = `${qty}× ${m.title[state.lang]} (${state.w.toFixed(2).replace(".", ",")} × ${state.h.toFixed(2).replace(".", ",")} m = ${totalArea.toFixed(2).replace(".", ",")} m²) · ${state.glass}${zonePart}.`;

    const subj = `Solicitud de presupuesto — ${qty}x ${m.title.es} (${totalArea.toFixed(1)} m2)`;
    const body = [
      "Hola equipo de Aluminios Aludar (Exposición Getafe),",
      "",
      "He configurado la siguiente medición orientativa en la web:",
      `- Sistema: ${m.title.es}`,
      `- Dimensiones por hueco: ${state.w.toFixed(2)} m × ${state.h.toFixed(2)} m (${qty} unidades = ${totalArea.toFixed(2)} m² totales)`,
      `- Acristalamiento: ${state.glass}`,
      state.zone.trim() ? `- Municipio / Barrio: ${state.zone.trim()}` : null,
      "",
      "Quedo a la espera de su valoración o cita para medición técnica."
    ]
      .filter((x) => x !== null)
      .join("\n");

    mailExposicion.href = `mailto:exposicion@aluminiosaludar.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  }

  langPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      applyLang();
      render();
    });
  });

  sysTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      if (state.mode === "pdlc") {
        state.actionPct = 50;
        actionSlider.value = "50";
      } else if (state.mode === "cortina") {
        state.actionPct = 50;
        actionSlider.value = "50";
      } else {
        state.actionPct = 25;
        actionSlider.value = "25";
      }
      render();
    });
  });

  winW.addEventListener("input", () => {
    state.w = Number(winW.value);
    render();
  });

  winH.addEventListener("input", () => {
    state.h = Number(winH.value);
    render();
  });

  actionSlider.addEventListener("input", () => {
    state.actionPct = Number(actionSlider.value);
    render();
  });

  optBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.glass = btn.dataset.glass;
      optBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  zoneInput.addEventListener("input", () => {
    state.zone = zoneInput.value;
    render();
  });

  unitsInput.addEventListener("input", () => {
    state.units = Number(unitsInput.value) || 1;
    render();
  });

  applyLang();
  render();
})();
