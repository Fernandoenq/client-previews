(function () {
  const I18N = {
    es: {
      brand_sub: "Arquitectos, Aparejadores & Oficios Propios · Madrid",
      nav_plan: "Planificador por m²",
      nav_proj: "Viviendas & Espacios",
      nav_trades: "Arquitectura & Oficios",
      nav_contact: "Visita Técnica",
      nav_cta: "Calcular Reforma",
      hero_h1: "Reformas integrales en Madrid dirigidas por <em>arquitectos, aparejadores</em> e interioristas propios.",
      hero_lead: "Transformamos pisos, chalets, cocinas y locales comerciales en toda la Comunidad de Madrid coordinando todos los gremios bajo un único contrato, Seguro de Responsabilidad Civil, certificación oficial de instalaciones y entrega en plazo.",
      hero_cta1: "Dimensionar Reforma por m²",
      hero_plaque: "Reforma Integral de Vivienda en Madrid · Espiga de Roble, Carpintería a Medida & Luz Natural",
      dl_1_t: "Valoración de Propietarios",
      dl_1_d: "4,8 ★ en Google (86 Reseñas)",
      dl_2_t: "Dirección Facultativa",
      dl_2_d: "Arquitectos, Aparejadores e Interioristas",
      dl_3_t: "Garantía & Cobertura",
      dl_3_d: "Seguro RC + Boletín Eléctrico Oficial",
      dl_4_t: "Ámbito de Actuación",
      dl_4_d: "Madrid Capital & Comunidad de Madrid",
      plan_h2: "Planificador técnico de reforma integral, distribución y plazos de obra.",
      plan_sub: "Ajuste la superficie útil de su inmueble en Madrid, el nivel de calidades y las partidas técnicas para visualizar la zonificación, el cronograma por fases y solicitar visita de medición gratuita.",
      out_title: "Esquema de Zonificación & Fases de Ejecución",
      btn_send_plan: "Solicitar Visita y Presupuesto Sin Compromiso →"
    },
    en: {
      brand_sub: "In-House Architects, Surveyors & Master Trades · Madrid",
      nav_plan: "Renovation Planner",
      nav_proj: "Interiors & Villas",
      nav_trades: "Architecture & Trades",
      nav_contact: "Site Visit",
      nav_cta: "Estimate Project",
      hero_h1: "Turnkey Madrid home renovations led by in-house <em>architects, quantity surveyors</em> &amp; interior designers.",
      hero_lead: "Full-scope renovations of Madrid apartments, single-family villas, bespoke kitchens, and commercial spaces under one accountable contract — backed by Civil Liability Insurance, certified utilities, and guaranteed timelines.",
      hero_cta1: "Configure m² Renovation Brief",
      hero_plaque: "Turnkey Madrid Apartment Renovation · Herringbone Oak, Custom Millwork & Daylight Zoning",
      dl_1_t: "Homeowner Rating",
      dl_1_d: "4.8 ★ on Google (86 Reviews)",
      dl_2_t: "Technical Supervision",
      dl_2_d: "In-House Architects & Interior Designers",
      dl_3_t: "Insurance & Compliance",
      dl_3_d: "Civil Liability Insured + Official REBT Cert",
      dl_4_t: "Service Coverage",
      dl_4_d: "Central Madrid & Greater Madrid Region",
      plan_h2: "Interactive Madrid Renovation Zoning, Specification & Timeline Planner.",
      plan_sub: "Set your property floor area in m², finish tier, and engineering systems to preview spatial zoning, phased execution weeks, and request a complimentary on-site measurement.",
      out_title: "Spatial Zoning & Phased Construction Schedule",
      btn_send_plan: "Request On-Site Measurement & Itemized Quote →"
    }
  };

  const SCOPES = {
    piso: { label: "Reforma Integral de Piso / Ático", baseRate: 640, weeksBase: 7 },
    chalet: { label: "Rehabilitación de Chalet + Exterior / SATE", baseRate: 710, weeksBase: 9 },
    cocinabano: { label: "Reforma de Cocina & Cuartos de Baño", baseRate: 430, weeksBase: 4 },
    local: { label: "Adecuación de Local Comercial / Oficina", baseRate: 560, weeksBase: 6 }
  };

  const TIERS = {
    esencial: { label: "Esencial Contemporáneo", mult: 0.88, irpf: "Consultar partidas" },
    arquitectura: { label: "Arquitectura & Diseño Superior", mult: 1.0, irpf: "Hasta 20% (Ventanas)" },
    aerotermia: { label: "Eco Passiv + Aerotermia & Suelo Radiante", mult: 1.2, irpf: "20% – 60% IRPF Madrid" }
  };

  const state = {
    lang: "es",
    scope: "piso",
    m2: 95,
    baths: 2,
    tier: "arquitectura"
  };

  function setText(id, txt) {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function renderPlan() {
    const sc = SCOPES[state.scope];
    const tr = TIERS[state.tier];
    const m2 = state.m2;
    const baths = state.baths;

    const hasArq = document.getElementById("tr-arq").checked;
    const hasKitchen = document.getElementById("tr-kitchen").checked;
    const hasWindows = document.getElementById("tr-windows").checked;
    const hasDomotica = document.getElementById("tr-domotica").checked;

    // Calculate realistic Madrid renovation investment & weeks
    let raw = m2 * sc.baseRate * tr.mult + baths * 3400;
    if (hasKitchen) raw += 6200;
    if (hasWindows) raw += Math.round(m2 * 52);
    if (hasDomotica) raw += 2600;
    if (hasArq) raw += 1800;

    const low = Math.round((raw * 0.93) / 500) * 500;
    const high = Math.round((raw * 1.07) / 500) * 500;

    const wMin = Math.max(4, Math.round(sc.weeksBase + (m2 - 60) / 32 + (state.tier === "aerotermia" ? 1 : 0)));
    const wMax = wMin + 2;

    const crews = 4 + (hasKitchen ? 1 : 0) + (hasWindows ? 1 : 0) + (hasDomotica || state.tier === "aerotermia" ? 1 : 0);
    const irpfText = (state.tier === "aerotermia") ? "40% – 60% IRPF" : (hasWindows ? "20% – 40% IRPF" : "Estándar Obra");

    setText("val-m2", `${m2} m²`);
    setText("val-baths", `${baths} ${baths === 1 ? "baño" : "baños"}`);
    setText("out-pill", `${m2} m² · ${state.tier === "aerotermia" ? "AEROTERMIA + RPT" : "DIRECCIÓN TÉCNICA"}`);
    setText("out-weeks", `${wMin} – ${wMax} semanas`);
    setText("out-crews", `${crews} oficios coord.`);
    setText("out-irpf", irpfText);
    setText("out-budget", `${low.toLocaleString("es-ES")} – ${high.toLocaleString("es-ES")} €`);

    // Build Architectural Zoning Floorplan + 4-Stage Gantt Bar SVG (540 x 305)
    const rooms = m2 < 65 ? 1 : (m2 < 115 ? 2 : 3);
    const isAero = state.tier === "aerotermia";

    let svg = `<rect x="0" y="0" width="540" height="305" fill="#100E17" />`;
    for (let gx = 20; gx < 540; gx += 20) {
      svg += `<line x1="${gx}" y1="0" x2="${gx}" y2="225" stroke="rgba(248,247,244,0.035)" stroke-width="1" />`;
    }
    for (let gy = 20; gy < 225; gy += 20) {
      svg += `<line x1="0" y1="${gy}" x2="540" y2="${gy}" stroke="rgba(248,247,244,0.035)" stroke-width="1" />`;
    }

    // Outer Apartment Perimeter Envelope (x=36..504, y=22..208)
    const px = 36, py = 24, pw = 468, ph = 180;
    svg += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#1A1726" stroke="${hasWindows ? "#C79DFF" : "#8E86A3"}" stroke-width="2.5" />`;

    // Top-left Open Salon + Balcones Madrid
    const salonW = Math.round(pw * 0.56);
    const salonH = Math.round(ph * 0.62);
    svg += `<rect x="${px + 3}" y="${py + 3}" width="${salonW}" height="${salonH}" fill="rgba(168,109,245,0.07)" stroke="rgba(248,247,244,0.22)" stroke-width="1.2" />`;
    svg += `<text x="${px + 14}" y="${py + 22}" font-size="9.5" font-weight="700" fill="#EAE7F2" font-family="Onest, sans-serif">${state.scope === "local" ? "ZONA PÚBLICA / OPEN OFFICE" : "SALÓN-COMEDOR EXTERIOR"}</text>`;

    // Radiant floor serpentine coils when Aerotermia is selected
    if (isAero) {
      for (let ry = py + 34; ry < py + salonH - 12; ry += 12) {
        svg += `<line x1="${px + 16}" y1="${ry}" x2="${px + salonW - 18}" y2="${ry}" stroke="rgba(235, 169, 98, 0.28)" stroke-width="1.2" stroke-dasharray="6 4" />`;
      }
      svg += `<text x="${px + 14}" y="${py + salonH - 8}" font-size="8" font-weight="700" fill="#F0B87A" font-family="Onest, sans-serif">● SUELO RADIANTE AEROTERMIA</text>`;
    }

    // Top Exterior Thermal-Break Window Indicators
    if (hasWindows) {
      for (const wx of [px + 36, px + 136]) {
        svg += `<rect x="${wx}" y="${py - 3}" width="66" height="6" rx="1.5" fill="#A86DF5" />`;
      }
      svg += `<text x="${px + 122}" y="${py - 8}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#D7B6FF" font-family="Onest, sans-serif">CERRAMIENTO RPT AISLANTE (${m2} m²)</text>`;
    }

    // Bottom-left Integrated Kitchen + Custom Island
    const kitY = py + 3 + salonH;
    const kitH = ph - salonH - 6;
    svg += `<rect x="${px + 3}" y="${kitY}" width="${salonW}" height="${kitH}" fill="${hasKitchen ? "rgba(154,107,59,0.18)" : "rgba(255,255,255,0.02)"}" stroke="rgba(248,247,244,0.22)" stroke-width="1.2" />`;
    if (hasKitchen) {
      svg += `<rect x="${px + 55}" y="${kitY + 18}" width="136" height="22" rx="3" fill="#2A2338" stroke="#E0B180" stroke-width="1.2" />`;
      svg += `<text x="${px + 123}" y="${kitY + 32}" text-anchor="middle" font-size="7.9" font-weight="700" fill="#F3D6B6" font-family="Onest, sans-serif">ISLA &amp; CARPINTERÍA A MEDIDA</text>`;
    } else {
      svg += `<text x="${px + 14}" y="${kitY + 34}" font-size="8.8" font-weight="600" fill="#9E97B0" font-family="Onest, sans-serif">COCINA EXISTENTE</text>`;
    }

    // Top-right Bedrooms / Studios scaled by m²
    const rightX = px + 3 + salonW;
    const rightW = pw - salonW - 6;
    const bedZoneH = Math.round(ph * 0.56);
    const bedW = Math.floor(rightW / rooms);
    for (let r = 0; r < rooms; r++) {
      const bx = rightX + r * bedW;
      const curW = (r === rooms - 1) ? (rightW - r * bedW) : bedW;
      svg += `<rect x="${bx}" y="${py + 3}" width="${curW}" height="${bedZoneH}" fill="rgba(255,255,255,0.025)" stroke="rgba(248,247,244,0.22)" stroke-width="1.1" />`;
      svg += `<text x="${bx + curW / 2}" y="${py + Math.round(bedZoneH / 2) + 4}" text-anchor="middle" font-size="8.2" font-weight="700" fill="#D4CEE3" font-family="Onest, sans-serif">${state.scope === "local" ? `DESPACHO ${r + 1}` : `DORM. ${r + 1}`}</text>`;
    }

    // Bottom-right Wet Zone: 1 to 4 Bathrooms
    const bathY = py + 3 + bedZoneH;
    const bathH = ph - bedZoneH - 6;
    const bw = Math.floor(rightW / baths);
    for (let b = 0; b < baths; b++) {
      const bx = rightX + b * bw;
      const curW = (b === baths - 1) ? (rightW - b * bw) : bw;
      svg += `<rect x="${bx}" y="${bathY}" width="${curW}" height="${bathH}" fill="rgba(96, 165, 250, 0.12)" stroke="#93C5FD" stroke-width="1.1" />`;
      svg += `<text x="${bx + curW / 2}" y="${bathY + Math.round(bathH / 2) + 3}" text-anchor="middle" font-size="7.8" font-weight="700" fill="#BFDBFE" font-family="Onest, sans-serif">BAÑO ${b + 1}</text>`;
    }

    // Bottom Phased Construction Gantt Timeline Bar (y=224..294)
    svg += `<line x1="24" y1="224" x2="516" y2="224" stroke="rgba(248,247,244,0.12)" stroke-width="1" />`;
    svg += `<text x="36" y="242" font-size="8.6" font-weight="700" fill="#BDB7CB" font-family="Onest, sans-serif">CRONOGRAMA SUPERVISADO (${wMin}–${wMax} SEMANAS) · ${hasDomotica ? "DOMÓTICA KNX/LED INCLUIDA" : "BOLETÍN OFICIAL INCLUIDO"}</text>`;

    const phases = [
      { name: "1. Demolición", x: 36, w: 96, c: "#4D3B6B" },
      { name: "2. Instalaciones", x: 138, w: 124, c: "#6438A0" },
      { name: "3. Solados/Carp.", x: 268, w: 128, c: "#7B46C4" },
      { name: "4. Acabados & Entrega", x: 402, w: 102, c: "#9A6B3B" }
    ];
    phases.forEach((p) => {
      svg += `<rect x="${p.x}" y="254" width="${p.w}" height="24" rx="5" fill="${p.c}" />`;
      svg += `<text x="${p.x + p.w / 2}" y="269" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF" font-family="Onest, sans-serif">${p.name}</text>`;
    });

    document.getElementById("plan-svg").innerHTML = svg;

    // Update 1-click email CTA to info@reformas-guardiolayramos.es
    const items = [];
    if (hasArq) items.push("Proyecto técnico + Aparejador");
    if (hasKitchen) items.push("Cocina y carpintería a medida");
    if (hasWindows) items.push("Ventanas PVC/Aluminio RPT");
    if (hasDomotica) items.push("Domótica e iluminación LED");

    const subj = `Solicitud de Presupuesto de Reforma (${sc.label} · ${m2} m² en Madrid)`;
    const body =
      `Hola equipo de Guardiola & Ramos,\n\n` +
      `He configurado nuestra reforma en el Planificador Técnico de la web y nos gustaría solicitar una visita de medición y presupuesto sin compromiso:\n\n` +
      `• Proyecto: ${sc.label}\n` +
      `• Superficie y Baños: ${m2} m² · ${baths} ${baths === 1 ? "baño" : "baños"}\n` +
      `• Nivel de Calidades: ${tr.label}\n` +
      `• Partidas incluidas: ${items.join(", ") || "A definir en visita técnica"}\n` +
      `• Rango orientativo / Plazo: ${low.toLocaleString("es-ES")} – ${high.toLocaleString("es-ES")} € (${wMin}–${wMax} semanas)\n\n` +
      `Zona del inmueble en Madrid y teléfono de contacto: [indicar barrio/municipio y teléfono]\n\n` +
      `Un saludo,`;

    const mailBtn = document.getElementById("btn-plan-mail");
    if (mailBtn) {
      mailBtn.href = `mailto:info@reformas-guardiolayramos.es?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    }
  }

  function bindGroup(id, attr, key) {
    document.querySelectorAll(`#${id} .sc-btn`).forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(`#${id} .sc-btn`).forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state[key] = b.dataset[attr];
        renderPlan();
      });
    });
  }

  bindGroup("cfg-scope", "scope", "scope");
  bindGroup("cfg-tier", "tier", "tier");

  document.getElementById("range-m2").addEventListener("input", (e) => { state.m2 = Number(e.target.value); renderPlan(); });
  document.getElementById("range-baths").addEventListener("input", (e) => { state.baths = Number(e.target.value); renderPlan(); });
  ["tr-arq", "tr-kitchen", "tr-windows", "tr-domotica"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderPlan);
  });

  // Language switcher ES | EN
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const lg = btn.dataset.lang;
      state.lang = lg;
      document.documentElement.lang = lg;
      const dict = I18N[lg];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const k = el.getAttribute("data-i18n");
        if (dict[k]) el.innerHTML = dict[k];
      });
    });
  });

  // Direct form -> info@reformas-guardiolayramos.es
  const form = document.getElementById("reforma-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("r-name").value.trim();
      const zone = document.getElementById("r-zone").value.trim();
      const rtype = document.getElementById("r-type").value;
      const notes = document.getElementById("r-notes").value.trim();
      const subj = `Solicitud de Presupuesto: ${rtype} (${name})`;
      const body = `Hola equipo de Guardiola & Ramos,\n\nNombre: ${name}\nTeléfono y Zona: ${zone}\nProyecto: ${rtype}\n\nDetalles:\n${notes || "Solicito visita técnica para presupuesto."}`;
      window.location.href = `mailto:info@reformas-guardiolayramos.es?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    });
  }

  renderPlan();
})();
