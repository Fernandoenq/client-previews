(function () {
  const I18N = {
    pt: {
      brand_sub: "Desde 2004 · Sintra, Lisboa & Todo o País",
      nav_rider: "Configurador Rider A/V",
      nav_work: "Eventos Produzidos",
      nav_gear: "Serviços & Aluguer",
      nav_contact: "Orçamento < 24h",
      nav_cta: "Pedir Orçamento",
      hero_h1: "Engenharia de som sem feedbacks, <span>LED Wall de alto brilho</span>, palcos e streaming chave na mão.",
      hero_lead: "Mais de 22 anos a produzir congressos internacionais, conferências híbridas, espetáculos e iluminação arquitetural City Colors na Grande Lisboa, Sintra, Cascais e em todo o território nacional — com orçamento discriminado em menos de 24 horas.",
      hero_cta1: "Dimensionar Rider A/V & LED Wall",
      cap_1: "XXII Congresso ADH · Cenografia Tripla em LED Wall & Sonorização Plenária",
      cap_2: "Randstad Employer Brand Research · LED Wall, Line-Array & Monição de Palco",
      cap_3: "Conferência Híbrida & Régie de Streaming Multi-Câmara",
      dl_1_t: "Reputação Verificada",
      dl_1_d: "5,0 ★ no Google (442 Avaliações)",
      dl_2_t: "Experiência Técnica",
      dl_2_d: "Desde 2004 (+22 Anos no Terreno)",
      dl_3_t: "Modalidades",
      dl_3_d: "Chave na Mão c/ Técnicos ou Dry-Hire",
      dl_4_t: "Compromisso de Resposta",
      dl_4_d: "Orçamento Discriminado < 24 Horas",
      sim_h2: "Configurador técnico de Rider A/V, LED Wall & cobertura acústica.",
      sim_sub: "Selecione o formato do evento, o sistema visual e a lotação do recinto para gerar o diagrama técnico de palco e pedir orçamento exato em 1 clique.",
      out_title: "Planta de Cobertura Acústica, Palco & Vídeo",
      btn_send_rider: "Enviar Rider & Pedir Orçamento (<24h) →"
    },
    en: {
      brand_sub: "Since 2004 · Lisbon, Sintra, Cascais & Portugal-Wide",
      nav_rider: "AV Rider Configurator",
      nav_work: "Live Productions",
      nav_gear: "Turnkey & Dry-Hire",
      nav_contact: "24h Quote",
      nav_cta: "Request Quote",
      hero_h1: "Feedback-free sound engineering, <span>high-nit LED Walls</span>, staging & multi-cam streaming in Lisbon.",
      hero_lead: "Over 22 years delivering international congresses, hybrid conferences, concerts, and City Colors architectural lighting across Greater Lisbon, Cascais, Sintra, and Portugal — with itemized quotes returned in under 24 hours.",
      hero_cta1: "Configure AV Rider & LED Wall",
      cap_1: "XXII ADH Congress · Panoramic Triple LED Wall & Plenary Sound",
      cap_2: "Randstad Employer Brand Research · Main LED Wall, Line-Array & Stage DSM",
      cap_3: "Hybrid Broadcast Studio & Multi-Camera Live Streaming",
      dl_1_t: "Verified Reputation",
      dl_1_d: "5.0 ★ on Google (442 Reviews)",
      dl_2_t: "Track Record",
      dl_2_d: "Est. 2004 (22+ Years in Portugal)",
      dl_3_t: "Service Modes",
      dl_3_d: "Full Turnkey Crew or Dry-Hire",
      dl_4_t: "Turnaround SLA",
      dl_4_d: "Itemized Quote in < 24 Hours",
      sim_h2: "Interactive AV Rider, LED Wall & Acoustic Coverage Planner.",
      sim_sub: "Select your event format, visual setup, and venue capacity to preview your stage schematic and dispatch a ready-to-price technical rider.",
      out_title: "Stage, LED Wall & Acoustic Coverage Schematic",
      btn_send_rider: "Email AV Rider for 24h Quote →"
    },
    fr: {
      brand_sub: "Depuis 2004 · Lisbonne, Sintra, Cascais & Portugal",
      nav_rider: "Configurateur Rider A/V",
      nav_work: "Réalisations",
      nav_gear: "Prestation & Location",
      nav_contact: "Devis < 24h",
      nav_cta: "Demander un Devis",
      hero_h1: "Sonorisation de précision, <span>murs LED haute luminosité</span>, scènes et streaming clé en main à Lisbonne.",
      hero_lead: "Plus de 22 ans d'expertise technique pour congrès internationaux, conférences hybrides, spectacles et éclairage architectural City Colors à Lisbonne, Sintra et Cascais — devis détaillé sous 24 heures.",
      hero_cta1: "Configurer Rider A/V & Mur LED",
      cap_1: "XXIIe Congrès ADH · Scénographie Triple Mur LED & Sonorisation Plénière",
      cap_2: "Randstad Employer Brand Research · Mur LED, Line-Array & Retours Scène",
      cap_3: "Plateau Hybride & Régie Streaming Multi-Caméras",
      dl_1_t: "Réputation Vérifiée",
      dl_1_d: "5,0 ★ sur Google (442 Avis)",
      dl_2_t: "Expérience Terrain",
      dl_2_d: "Depuis 2004 (+22 Ans au Portugal)",
      dl_3_t: "Formules",
      dl_3_d: "Clé en Main avec Équipe ou Dry-Hire",
      dl_4_t: "Délai de Réponse",
      dl_4_d: "Devis Détaillé en < 24 Heures",
      sim_h2: "Configurateur technique Rider A/V, Mur LED & couverture acoustique.",
      sim_sub: "Choisissez le format d'événement, la scénographie vidéo et la jauge pour générer le plan technique et recevoir un devis sous 24h.",
      out_title: "Schéma Scène, Mur LED & Couverture Acoustique",
      btn_send_rider: "Envoyer le Rider A/V (Devis <24h) →"
    }
  };

  const FORMAT_NAMES = {
    congress: "Congresso / Conferência Corporativa",
    hybrid: "Evento Híbrido & Streaming Multi-Câmara",
    concert: "Espetáculo / Gala & Concerto",
    architectural: "Iluminação Arquitetural City Colors"
  };

  const state = {
    lang: "pt",
    format: "congress",
    led: "single",
    pax: 250,
    stageW: 8
  };

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderRider() {
    const pax = state.pax;
    const sw = state.stageW;
    const sd = sw >= 10 ? 4 : 3;
    const hasPa = document.getElementById("chk-pa").checked;
    const hasStream = document.getElementById("chk-stream").checked;
    const hasStage = document.getElementById("chk-stage").checked;
    const hasInteractive = document.getElementById("chk-interactive").checked;

    // Calculate LED Wall dimensions & native P2.6 pixel resolution (384 px per meter)
    let ledLabel = "";
    let resLabel = "";
    let kva = 3.5;

    if (state.led === "single") {
      const lw = Math.max(3.0, Math.min(7.5, Math.round(sw * 0.56 * 2) / 2));
      const lh = Math.round((lw * 9 / 16) * 2) / 2;
      const pxW = Math.round(lw * 384);
      const pxH = Math.round(lh * 384);
      ledLabel = `${lw.toString().replace(".", ",")} × ${lh.toString().replace(".", ",")} m LED`;
      resLabel = `${pxW} × ${pxH} px`;
      kva += lw * lh * 0.65;
    } else if (state.led === "triple") {
      const cw = Math.max(3.5, Math.min(6.0, Math.round(sw * 0.45 * 2) / 2));
      const ww = Math.max(2.0, Math.round(cw * 0.55 * 2) / 2);
      const lh = 2.5;
      const totalW = cw + ww * 2;
      const pxW = Math.round(totalW * 384);
      ledLabel = `3× LED (${totalW.toString().replace(".", ",")} m larg.)`;
      resLabel = `${pxW} × 960 px`;
      kva += totalW * lh * 0.65;
    } else if (state.led === "tvs") {
      const count = pax > 300 ? 4 : 2;
      ledLabel = `${count}× Monitores 75" + DSM`;
      resLabel = "3840 × 2160 (4K UHD)";
      kva += 1.8;
    } else {
      ledLabel = "Backdrop + Barras Wash";
      resLabel = "Universo DMX 512 ch";
      kva += 2.8;
    }

    if (hasPa) kva += pax > 400 ? 6.0 : 2.8;
    if (hasStream) kva += 1.8;
    if (hasInteractive) kva += 1.4;

    let plug = kva <= 7 ? "Monofásico 32A" : (kva <= 20 ? "CEE 32A Trifásico" : "CEE 63A Trifásico");
    let crew = 2 + (state.led === "triple" || pax > 350 ? 1 : 0) + (hasStream ? 1 : 0) + (state.format === "concert" ? 1 : 0);

    setText("val-pax", `${pax} pax`);
    setText("val-stg", `${sw} m`);
    setText("out-badge", state.format === "architectural" ? "IP65 CITY COLORS · DMX" : `90 dB SPL UNIFORME · ${pax} PAX`);
    setText("m-led", ledLabel);
    setText("m-res", resLabel);
    setText("m-pwr", `${kva.toFixed(1).replace(".", ",")} kVA (${plug.split(" ")[0]} ${plug.split(" ")[1]})`);
    setText("m-crew", `${crew} Técnicos A/V`);

    // Build Dynamic Stage, LED Wall, PA Acoustic Cones & FOH Régie SVG (540 x 310)
    const stagePxW = Math.round(150 + ((sw - 4) / 12) * 180);
    const stagePxH = 54;
    const sx = Math.round((540 - stagePxW) / 2);
    const sy = 36;

    let svg = `
      <defs>
        <linearGradient id="paCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ED541F" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#ED541F" stop-opacity="0.02" />
        </linearGradient>
        <linearGradient id="dmxCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.30" />
          <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="540" height="310" fill="#080A0E" />
    `;

    for (let gx = 20; gx < 540; gx += 20) {
      svg += `<line x1="${gx}" y1="0" x2="${gx}" y2="310" stroke="rgba(244,246,250,0.03)" stroke-width="1" />`;
    }
    for (let gy = 20; gy < 310; gy += 20) {
      svg += `<line x1="0" y1="${gy}" x2="540" y2="${gy}" stroke="rgba(244,246,250,0.03)" stroke-width="1" />`;
    }

    // DMX Stage Lighting Beams into audience/facade
    svg += `<polygon points="${sx + 28},${sy + stagePxH} ${sx - 24},256 ${sx + 92},256" fill="url(#dmxCone)" />`;
    svg += `<polygon points="${sx + stagePxW - 28},${sy + stagePxH} ${sx + stagePxW - 92},256 ${sx + stagePxW + 24},256" fill="url(#dmxCone)" />`;

    // Left & Right PA Line-Array Acoustic Dispersion Cones
    if (hasPa) {
      const paL = sx - 16;
      const paR = sx + stagePxW + 16;
      const py = sy + stagePxH - 6;
      svg += `<polygon points="${paL},${py} ${Math.max(24, paL - 72)},265 ${paL + 88},265" fill="url(#paCone)" />`;
      svg += `<polygon points="${paR},${py} ${paR - 88},265 ${Math.min(516, paR + 72)},265" fill="url(#paCone)" />`;
      // PA Speaker hangs
      svg += `<rect x="${paL - 9}" y="${py - 10}" width="18" height="20" rx="3" fill="#ED541F" stroke="#FFFFFF" stroke-width="1" />`;
      svg += `<text x="${paL}" y="${py - 15}" text-anchor="middle" font-size="8" font-weight="700" fill="#FF9C7A" font-family="Figtree, sans-serif">PA L</text>`;
      svg += `<rect x="${paR - 9}" y="${py - 10}" width="18" height="20" rx="3" fill="#ED541F" stroke="#FFFFFF" stroke-width="1" />`;
      svg += `<text x="${paR}" y="${py - 15}" text-anchor="middle" font-size="8" font-weight="700" fill="#FF9C7A" font-family="Figtree, sans-serif">PA R</text>`;
    }

    // Stage Deck (Estrado Modular)
    svg += `<rect x="${sx}" y="${sy}" width="${stagePxW}" height="${stagePxH}" rx="4" fill="${hasStage ? "#19202E" : "rgba(25,32,46,0.35)"}" stroke="${hasStage ? "#93C5FD" : "rgba(244,246,250,0.25)"}" stroke-width="1.5" ${hasStage ? "" : 'stroke-dasharray="5 3"'} />`;
    svg += `<text x="${sx + stagePxW / 2}" y="${sy + 35}" text-anchor="middle" font-size="9.2" font-weight="700" fill="#CBD5E1" font-family="Figtree, sans-serif">PALCO / ESTRADO (${sw}m × ${sd}m)</text>`;

    // Back Visual System (Single LED, Triple LED, TVs, or Wash Backdrop)
    if (state.led === "single") {
      const lw = Math.round(stagePxW * 0.58);
      const lx = Math.round(sx + (stagePxW - lw) / 2);
      svg += `<rect x="${lx}" y="${sy + 5}" width="${lw}" height="9" rx="2" fill="#3B82F6" stroke="#E0F2FE" stroke-width="1.1" />`;
      svg += `<text x="270" y="${sy - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#93C5FD" font-family="Figtree, sans-serif">LED WALL CENTRAL P2.6 (${resLabel})</text>`;
    } else if (state.led === "triple") {
      const cw = Math.round(stagePxW * 0.42);
      const ww = Math.round(stagePxW * 0.22);
      const cx = Math.round(sx + (stagePxW - cw) / 2);
      svg += `<rect x="${cx}" y="${sy + 5}" width="${cw}" height="9" rx="2" fill="#3B82F6" stroke="#E0F2FE" stroke-width="1.1" />`;
      svg += `<rect x="${sx + 6}" y="${sy + 8}" width="${ww}" height="8" rx="2" fill="#2563EB" stroke="#BAE6FD" stroke-width="1" transform="rotate(8 ${sx + 6} ${sy + 8})" />`;
      svg += `<rect x="${sx + stagePxW - ww - 6}" y="${sy + 8}" width="${ww}" height="8" rx="2" fill="#2563EB" stroke="#BAE6FD" stroke-width="1" transform="rotate(-8 ${sx + stagePxW - 6} ${sy + 8})" />`;
      svg += `<text x="270" y="${sy - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#93C5FD" font-family="Figtree, sans-serif">CENOGRAFIA TRIPLA LED WALL (${resLabel})</text>`;
    } else if (state.led === "tvs") {
      svg += `<rect x="${sx + 18}" y="${sy + 7}" width="34" height="6" rx="1.5" fill="#38BDF8" />`;
      svg += `<rect x="${sx + stagePxW - 52}" y="${sy + 7}" width="34" height="6" rx="1.5" fill="#38BDF8" />`;
      svg += `<rect x="${sx + Math.round(stagePxW / 2) - 14}" y="${sy + stagePxH - 9}" width="28" height="5" rx="1" fill="#FBBF24" />`;
      svg += `<text x="270" y="${sy - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7DD3FC" font-family="Figtree, sans-serif">ECRÃS 4K UHD + MONITOR DSM DE PALCO</text>`;
    } else {
      for (let k = 0; k < 6; k++) {
        const ux = sx + 16 + Math.round((k * (stagePxW - 32)) / 5);
        svg += `<circle cx="${ux}" cy="${sy + 8}" r="4.5" fill="#A855F7" stroke="#F3E8FF" stroke-width="1" />`;
      }
      svg += `<text x="270" y="${sy - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#D8B4FE" font-family="Figtree, sans-serif">WASH ARQUITETURAL &amp; BACKDROP DMX</text>`;
    }

    // Audience Seating Rows scaled by pax
    const rows = pax <= 120 ? 3 : (pax <= 450 ? 4 : 5);
    const cols = pax <= 120 ? 8 : (pax <= 450 ? 11 : 14);
    const audW = Math.min(340, cols * 22);
    const audStartX = Math.round((540 - audW) / 2) + 11;
    for (let r = 0; r < rows; r++) {
      const ry = 126 + r * 22;
      for (let c = 0; c < cols; c++) {
        // Leave central camera aisle
        if (c === Math.floor(cols / 2)) continue;
        const cx = audStartX + c * Math.round(audW / cols);
        svg += `<circle cx="${cx}" cy="${ry}" r="4.2" fill="rgba(244,246,250,0.22)" />`;
      }
    }

    // Interactive 55" Touch Kiosk Zone (White-Label Event Tech Module!)
    if (hasInteractive) {
      svg += `<rect x="26" y="136" width="54" height="32" rx="5" fill="rgba(237,84,31,0.2)" stroke="#ED541F" stroke-width="1.3" />`;
      svg += `<text x="53" y="151" text-anchor="middle" font-size="7.6" font-weight="700" fill="#FF9C7A" font-family="Figtree, sans-serif">QUIOSQUES</text>`;
      svg += `<text x="53" y="161" text-anchor="middle" font-size="7.4" font-weight="700" fill="#FFFFFF" font-family="Figtree, sans-serif">TOUCH 55&quot;</text>`;
    }

    // Delay PA Towers for large audiences > 450 pax
    if (hasPa && pax > 450) {
      svg += `<rect x="64" y="186" width="14" height="14" rx="2" fill="#ED541F" />`;
      svg += `<text x="71" y="211" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FF9C7A" font-family="Figtree, sans-serif">DELAY L</text>`;
      svg += `<rect x="462" y="186" width="14" height="14" rx="2" fill="#ED541F" />`;
      svg += `<text x="469" y="211" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FF9C7A" font-family="Figtree, sans-serif">DELAY R</text>`;
    }

    // FOH Audio/Light Régie & Streaming Cameras at back of venue
    const regieW = hasStream ? 176 : 126;
    const rx = Math.round((540 - regieW) / 2);
    svg += `<rect x="${rx}" y="256" width="${regieW}" height="32" rx="6" fill="#181D28" stroke="#64748B" stroke-width="1.3" />`;
    svg += `<text x="270" y="276" text-anchor="middle" font-size="8.6" font-weight="700" fill="#E2E8F0" font-family="Figtree, sans-serif">${hasStream ? "RÉGIE FOH SOM/LUZ + STREAMING 4K" : "RÉGIE TÉCNICA FOH (SOM & DMX)"}</text>`;

    document.getElementById("av-svg").innerHTML = svg;

    // Build pre-filled mailto link to info@90db.pt
    const mods = [];
    if (hasPa) mods.push("Sonorização PA + Microfonia Shure");
    if (hasStream) mods.push("Régie Streaming Multi-Câmara");
    if (hasStage) mods.push(`Palco/Estrado ${sw}m x ${sd}m + Truss`);
    if (hasInteractive) mods.push('Quiosques Táteis 55" & Quiz Interativo LED Wall');

    const subj = `Pedido de Orçamento A/V (${FORMAT_NAMES[state.format]} · ${pax} pax)`;
    const body =
      `Bom dia equipa 90db,\n\n` +
      `Dimensionei o Rider Técnico preliminar no vosso configurador online e gostaria de solicitar um orçamento discriminado:\n\n` +
      `• Formato: ${FORMAT_NAMES[state.format]}\n` +
      `• Lotação / Palco: ~${pax} participantes · frente de palco ${sw} m\n` +
      `• Sistema Visual: ${ledLabel} (${resLabel})\n` +
      `• Módulos: ${mods.join(", ") || "A definir com a equipa técnica"}\n` +
      `• Carga Elétrica Est.: ~${kva.toFixed(1).replace(".", ",")} kVA (${plug})\n\n` +
      `Data e local previstos do evento: [indicar data e local]\n\n` +
      `Com os melhores cumprimentos,`;

    const btn = document.getElementById("btn-rider-mail");
    if (btn) {
      btn.href = `mailto:info@90db.pt?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    }
  }

  function bindOpt(groupId, attr, key) {
    document.querySelectorAll(`#${groupId} .opt-btn`).forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(`#${groupId} .opt-btn`).forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state[key] = b.dataset[attr];
        if (key === "format" && state.format === "architectural") {
          state.led = "wash";
          document.querySelectorAll("#cfg-led .opt-btn").forEach((x) => x.classList.toggle("active", x.dataset.led === "wash"));
        }
        renderRider();
      });
    });
  }

  bindOpt("cfg-format", "format", "format");
  bindOpt("cfg-led", "led", "led");

  document.getElementById("range-pax").addEventListener("input", (e) => { state.pax = Number(e.target.value); renderRider(); });
  document.getElementById("range-stg").addEventListener("input", (e) => { state.stageW = Number(e.target.value); renderRider(); });
  ["chk-pa", "chk-stream", "chk-stage", "chk-interactive"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderRider);
  });

  // Language switcher PT-PT | EN | FR
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const lg = btn.dataset.lang;
      state.lang = lg;
      document.documentElement.lang = lg === "pt" ? "pt-PT" : lg;
      const dict = I18N[lg];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const k = el.getAttribute("data-i18n");
        if (dict[k]) el.innerHTML = dict[k];
      });
    });
  });

  // Direct Quote Form -> info@90db.pt
  const qForm = document.getElementById("quote-form");
  if (qForm) {
    qForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("q-name").value.trim();
      const date = document.getElementById("q-date").value.trim();
      const mode = document.getElementById("q-mode").value;
      const msg = document.getElementById("q-msg").value.trim();
      const subj = `Pedido de Orçamento 90db: ${name} (${date})`;
      const body = `Bom dia equipa 90db,\n\nNome / Entidade: ${name}\nData & Local: ${date}\nModalidade: ${mode}\n\nDetalhes do Evento:\n${msg || "Solicito contacto para dimensionamento técnico."}`;
      window.location.href = `mailto:info@90db.pt?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    });
  }

  renderRider();
})();
