/* ==========================================================================
   OCTOSÓLIDO — Interactive 2D Scale Floorplan Planner, Material Filter & PT/EN
   Zero 3D / Zero External Dependencies — Pure Precision Vector CAD Geometry
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    pt: {
      skip: "Saltar para o conteúdo principal",
      nav_galleries: "Galerias 7.000 m²",
      nav_collection: "Coleção",
      nav_planner: "Planeador 2D",
      nav_atelier: "Atelier & História",
      nav_visit: "Showroom",
      cta_book: "Marcar Projeto",
      hero_h1: "Mobiliário, iluminação e projetos de interiores na Grande Lisboa.",
      hero_lead:
        "Três galerias contínuas com mais de 7.000 m² ao longo da Estrada Nacional 10, no Casal do Marco. Quarenta anos a mobilar salas, quartos e espaços exteriores com acompanhamento desde a planta 2D até à montagem final.",
      hero_cta_secondary: "Dimensionar Divisão em 2D",
      fact_1: "Três lojas interligadas de mobiliário, decoração e iluminação no Seixal",
      fact_2_dt: "40 anos",
      fact_2: "Negócio familiar português nascido em Lisboa e unificado em 2003",
      fact_3_dt: "7 dias/sem.",
      fact_3: "Showroom aberto de segunda a sexta até às 20h00, sábados, domingos e feriados",
      hero_note_title: "Casal do Marco · Estrada Nacional 10",
      hero_note_meta: "201 avaliações verificadas no Google · Entrega e montagem própria",
      gal_h2_main: "Três galerias contínuas na Estrada Nacional 10.",
      gal_h2_muted: "Experimente proporções reais, madeira natural e luz quente sem pressa.",
      gal_1_title: "Mobiliário & Estofos à Medida",
      gal_1_desc:
        "Mesas extensíveis em folha de nogueira e pedra, aparadores em carvalho ou lacado mate, sofás personalizáveis em bouclé, linho ou veludo e camas estofadas com arrumação.",
      gal_2_title: "Iluminação Arquitetónica",
      gal_2_desc:
        "Suspensões esculturais para pés-direitos duplos e mesas de jantar, candeeiros de pé e iluminação indireta quente calibrada para valorizar texturas de madeira e pedra.",
      gal_3_title: "Suites, Decoração & Exterior",
      gal_3_desc:
        "Composição integral de quartos principais, tapetes, espelhos e mobiliário exterior em madeira de eucalipto e corda náutica preparada para o sol da Margem Sul e Lisboa.",
      col_h2_main: "Madeiras nobres, metal escovado e vidro fumado.",
      col_h2_muted: "Filtre por família de material e envie uma peça diretamente para a planta 2D.",
      filter_all: "Todas as Peças",
      filter_walnut: "Folha de Nogueira",
      filter_ash: "Freixo & Latão",
      filter_light: "Iluminação & Exterior",
      p1_title: "Aparador Ripado 3 Portas",
      p1_desc: "Frente ripada horizontal em folha de nogueira natural sobre estrutura metálica recuada em grafite mate.",
      p2_title: "Mesa Extensível Nogueira Radial",
      p2_desc: "Tampo com marchetaria radial em folha de nogueira e base central escultórica que liberta espaço para 8 a 10 lugares.",
      p3_title: "Aparador Vitrine LED Quente",
      p3_desc: "Veio contínuo a 45° em nogueira com módulo central vitrinado e iluminação linear embutida de 2700K.",
      p4_title: "Aparador Freixo & Latão Escovado",
      p4_desc: "Combinação arquitetónica de folha de freixo fumado, porta de correr perfurada a preto e travessas em latão.",
      p5_title: "Suspensão Cascata 14 Esferas",
      p5_desc: "Catorze esferas bicolores em metal espelhado e difusor texturado para mesas de jantar ou vãos de escada.",
      p6_title: "Sofá Exterior Corda & Eucalipto",
      p6_desc: "Estrutura maciça em eucalipto tratado com encosto trançado em corda bege resistente a UV e almofadas hidro-repelentes.",
      btn_test_2d: "Testar na planta 2D →",
      plan_h2_main: "Planeador 2D de divisão, circulação e acabamentos.",
      plan_h2_muted: "Ajuste as medidas reais da sua sala ou quarto para validar zonas de passagem antes de visitar o showroom.",
      lbl_room_type: "Divisão a mobilar",
      room_dining: "Sala de Jantar",
      room_living: "Sala de Estar",
      room_bedroom: "Quarto Principal",
      room_outdoor: "Terraço Exterior",
      lbl_width: "Largura útil da divisão",
      lbl_length: "Comprimento útil da divisão",
      lbl_palette: "Paleta de materiais e tecidos",
      sw_walnut: "Nogueira, Veludo Ocre & Vidro",
      sw_oak: "Carvalho Natural & Bouclé Cru",
      sw_ash: "Freixo Fumado, Lacado Mate & Latão",
      lbl_sun: "Entrada principal de luz natural",
      sun_south: "Sul / Poente (Luz Quente)",
      sun_east: "Nascente (Manhã)",
      sun_north: "Norte (Luz Difusa)",
      btn_send_measures: "Enviar estas medidas ao Atelier",
      btn_download_svg: "Descarregar Planta 2D (.SVG)",
      spec_area_lbl: "Área Útil",
      spec_main_lbl: "Peça Central Recomendada",
      spec_side_lbl: "Apoio & Arrumação",
      spec_light_lbl: "Iluminação Sugerida",
      at_h2_main: "Quarenta anos de história familiar e projetos à medida.",
      at_h2_muted: "Oito fundadores unidos pela palavra sólido: relações duradouras desde Lisboa até ao Casal do Marco.",
      at_p1:
        "A Octosólido nasceu do trabalho de uma família portuguesa regressada de Moçambique que, ao longo de décadas, abriu e consolidou várias lojas de mobiliário em Lisboa. Em 2003, com a inauguração do grande espaço no Casal do Marco, os oito membros originais unificaram todas as insígnias num único nome — Octo + Sólido.",
      at_p2:
        "No nosso gabinete de decoração de interiores, cada projeto começa por ouvir a rotina real de quem habita a casa. Levantamos as medidas no local ou trabalhamos sobre a sua planta arquitetónica, apresentamos o estudo completo de disposição, tecidos e iluminação, e asseguramos a entrega e montagem com equipa própria.",
      m1_title: "Briefing de Vivência & Amostras",
      m1_desc: "Escolha presencial de folhas de madeira, lacados, pedras e mostruários têxteis nas 3 galerias.",
      m2_title: "Estudo de Planta & Medição em Casa",
      m2_desc: "Desenho rigoroso de implantação, pontos de luz e circulação adaptado à arquitetura da sua habitação.",
      m3_title: "Fabrico, Entrega & Montagem Própria",
      m3_desc: "Acompanhamento pós-venda dedicado pela equipa técnica da Octosólido na Grande Lisboa e Margem Sul.",
      vis_h2_main: "Visite as galerias no Seixal ou agende sessão de projeto.",
      vis_h2_muted: "Estacionamento próprio junto à Estrada Nacional 10, a 20 minutos de Lisboa.",
      vis_addr_dt: "Morada do Showroom (7.000 m²)",
      vis_hours_dt: "Horário Contínuo (7 Dias por Semana)",
      vis_hours_dd: "Segunda a Sexta: 10h00 – 20h00\nSábados, Domingos e Feriados: 10h00 – 13h30 e 15h00 – 20h00",
      vis_tel_dt: "Atendimento & Gabinete de Projetos",
      tariff_note: "(chamada para a rede fixa nacional)",
      form_title: "Pedido de Sessão de Projeto ou Orçamento",
      f_name_lbl: "Nome",
      f_phone_lbl: "Contacto telefónico",
      f_email_lbl: "E-mail",
      f_mod_lbl: "Modalidade pretendida",
      mod_1: "Sessão presencial no Showroom (Seixal)",
      mod_2: "Projeto de Interiores com Planta",
      mod_3: "Orçamento de Mobiliário ou Iluminação",
      f_notes_lbl: "Divisões, medidas e acabamentos pretendidos",
      f_submit: "Enviar Pedido para geral@octosolido.com",
      f_privacy_note:
        "Os dados enviados destinam-se exclusivamente ao agendamento ou orçamentação pela Octosólido 2, Lda., nos termos do RGPD (Lei n.º 58/2019).",
      conf_title: "Resumo preparado para o Atelier Octosólido.",
      conf_desc:
        "O seu cliente de e-mail foi aberto com as medidas e especificações para geral@octosolido.com. Se preferir, copie o resumo abaixo.",
      conf_open_mail: "Abrir E-mail Direto",
      conf_copy: "Copiar Resumo",
      foot_corp:
        "Octosólido 2, Lda. · NIPC 513 579 559\nSede social: Rua Fernando Vicente Mendes, n.º 3, 10.º Dto, 1600-880 Lisboa\nShowroom: Av. 1.º de Dezembro de 1640, n.º 479, Casal do Marco, 2840-068 Seixal",
      foot_livro: "Livro de Reclamações Eletrónico (DL n.º 156/2005)",
      foot_ral: "Entidade RAL: CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa (Lei n.º 144/2015)",
      foot_rgpd: "Privacidade & Preferências de Cookies (RGPD)",
      cookie_text:
        "Utilizamos apenas cookies técnicos essenciais ao funcionamento do planeador 2D. Cookies estatísticos ou publicitários só são ativados mediante autorização expressa (RGPD / Lei n.º 58/2019).",
      cookie_reject: "Apenas Essenciais",
      cookie_accept: "Aceitar Todos",
    },
    en: {
      skip: "Skip to main content",
      nav_galleries: "7,000 m² Galleries",
      nav_collection: "Collection",
      nav_planner: "2D Room Planner",
      nav_atelier: "Atelier & Heritage",
      nav_visit: "Showroom",
      cta_book: "Book Design Session",
      hero_h1: "Bespoke furniture, lighting and interior architecture in Greater Lisbon.",
      hero_lead:
        "Three interconnected galleries spanning over 7,000 m² along National Road EN10 in Casal do Marco, Seixal. Forty years furnishing homes across Lisbon and the South Bay, from 2D floorplan study to white-glove installation.",
      hero_cta_secondary: "Size Your Room in 2D",
      fact_1: "Three connected furniture, decor and lighting galleries in Seixal",
      fact_2_dt: "40 years",
      fact_2: "Portuguese family house founded in Lisbon and unified in 2003",
      fact_3_dt: "7 days/wk",
      fact_3: "Open weekdays until 20:00, plus Saturdays, Sundays and public holidays",
      hero_note_title: "Casal do Marco · National Road EN10",
      hero_note_meta: "201 verified Google reviews · In-house delivery & installation",
      gal_h2_main: "Three connected galleries along National Road EN10.",
      gal_h2_muted: "Experience true room proportions, natural timber veneers and warm light at your own pace.",
      gal_1_title: "Custom Furniture & Upholstery",
      gal_1_desc:
        "Extendable walnut and stone dining tables, natural oak or matte lacquer sideboards, bespoke bouclé, linen or velvet sofas, and upholstered storage beds.",
      gal_2_title: "Architectural & Decorative Lighting",
      gal_2_desc:
        "Sculptural chandeliers for double-height atriums and dining rooms, floor lamps and warm indirect fixtures tuned to highlight wood and stone grain.",
      gal_3_title: "Bedroom Suites, Decor & Outdoor",
      gal_3_desc:
        "Complete master bedrooms, rugs, mirrors and weather-resistant eucalyptus and woven-rope outdoor lounges built for the Lisbon and Setúbal coast.",
      col_h2_main: "Fine wood veneers, brushed brass and smoked glass.",
      col_h2_muted: "Filter by material family and load any piece directly into the 2D floorplan.",
      filter_all: "All Pieces",
      filter_walnut: "Walnut Veneer",
      filter_ash: "Smoked Ash & Brass",
      filter_light: "Lighting & Outdoor",
      p1_title: "Slatted 3-Door Walnut Sideboard",
      p1_desc: "Horizontal slatted natural walnut front over a recessed matte graphite steel frame.",
      p2_title: "Sunburst Walnut Extendable Table",
      p2_desc: "Radial walnut marquetry top on a sculptural central pedestal seating 8 to 10 guests comfortably.",
      p3_title: "Walnut Warm-LED Vitrine Sideboard",
      p3_desc: "Continuous 45° walnut grain with smoked glass display cabinet and integrated 2700K linear lighting.",
      p4_title: "Smoked Ash & Brushed Brass Sideboard",
      p4_desc: "Architectural pairing of dark smoked ash veneer, perforated black steel sliding door and brass stretchers.",
      p5_title: "14-Sphere Cascade Chandelier",
      p5_desc: "Fourteen two-tone smoked chrome and textured crystal spheres for dining tables or stairwells.",
      p6_title: "Woven Rope & Eucalyptus Outdoor Sofa",
      p6_desc: "Solid treated eucalyptus frame with UV-resistant hand-woven beige rope backrest and quick-dry cushions.",
      btn_test_2d: "Test in 2D floorplan →",
      plan_h2_main: "2D room scale, walkway & finish planner.",
      plan_h2_muted: "Enter your exact room dimensions to verify ergonomic clearances before visiting our showroom.",
      lbl_room_type: "Room typology",
      room_dining: "Dining Room",
      room_living: "Living Room",
      room_bedroom: "Primary Bedroom",
      room_outdoor: "Outdoor Terrace",
      lbl_width: "Room usable width",
      lbl_length: "Room usable length",
      lbl_palette: "Material & upholstery palette",
      sw_walnut: "American Walnut, Ochre Velvet & Glass",
      sw_oak: "Natural Oak & Raw Bouclé",
      sw_ash: "Smoked Ash, Matte Lacquer & Brass",
      lbl_sun: "Primary natural daylight orientation",
      sun_south: "South / West (Warm Sun)",
      sun_east: "East (Morning Light)",
      sun_north: "North (Soft Diffused)",
      btn_send_measures: "Send These Dimensions to Atelier",
      btn_download_svg: "Download 2D Plan (.SVG)",
      spec_area_lbl: "Net Floor Area",
      spec_main_lbl: "Recommended Anchor Piece",
      spec_side_lbl: "Storage & Support",
      spec_light_lbl: "Suggested Lighting",
      at_h2_main: "Forty years of family craft and tailored interiors.",
      at_h2_muted: "Eight founders united by the word solid: enduring relationships from Lisbon to Casal do Marco.",
      at_p1:
        "Octosólido began with a Portuguese family returning from Mozambique who opened and grew several neighbourhood furniture stores across Lisbon. In 2003, upon opening the flagship complex in Casal do Marco, the eight founding members united every store under one name — Octo + Sólido.",
      at_p2:
        "Inside our interior design studio, every project begins by listening to how you actually live at home. We survey your space on site or work from your architectural drawings, present the complete 2D layout, fabric and lighting curation, and handle delivery and assembly with our own team.",
      m1_title: "Lifestyle Briefing & Material Swatches",
      m1_desc: "Hands-on selection of wood veneers, lacquers, stone tops and upholstery books across all 3 galleries.",
      m2_title: "2D Floorplan Study & Home Survey",
      m2_desc: "Exact furniture placement, lighting axes and circulation clearances tailored to your architecture.",
      m3_title: "Production, Delivery & In-House Assembly",
      m3_desc: "Dedicated after-sales care by Octosólido's own technical crew across Greater Lisbon and Setúbal.",
      vis_h2_main: "Visit our Seixal galleries or book a private design session.",
      vis_h2_muted: "Private customer parking along National Road EN10, 20 minutes south of Lisbon.",
      vis_addr_dt: "Showroom Address (7,000 m²)",
      vis_hours_dt: "Continuous Opening Hours (7 Days a Week)",
      vis_hours_dd: "Monday to Friday: 10:00 – 20:00\nSaturdays, Sundays & Public Holidays: 10:00 – 13:30 and 15:00 – 20:00",
      vis_tel_dt: "Showroom Desk & Design Studio",
      tariff_note: "(call to Portuguese national fixed network)",
      form_title: "Request a Design Session or Piece Quote",
      f_name_lbl: "Full name",
      f_phone_lbl: "Phone number",
      f_email_lbl: "Email address",
      f_mod_lbl: "Preferred service",
      mod_1: "In-person Showroom Session (Seixal)",
      mod_2: "Interior Design Project with Floorplan",
      mod_3: "Furniture or Lighting Quote",
      f_notes_lbl: "Rooms, dimensions and preferred finishes",
      f_submit: "Send Request to geral@octosolido.com",
      f_privacy_note:
        "Submitted details are used solely for appointment scheduling or quoting by Octosólido 2, Lda., under EU GDPR (Law 58/2019).",
      conf_title: "Briefing ready for Atelier Octosólido.",
      conf_desc:
        "Your email client was opened with your room dimensions and notes addressed to geral@octosolido.com. You may also copy the summary below.",
      conf_open_mail: "Open Direct Email",
      conf_copy: "Copy Summary",
      foot_corp:
        "Octosólido 2, Lda. · VAT/NIPC 513 579 559\nRegistered office: Rua Fernando Vicente Mendes, n.º 3, 10.º Dto, 1600-880 Lisboa\nShowroom: Av. 1.º de Dezembro de 1640, n.º 479, Casal do Marco, 2840-068 Seixal",
      foot_livro: "Electronic Complaints Book (DL 156/2005)",
      foot_ral: "ADR Entity: CACCL — Lisbon Consumer Conflict Arbitration Centre (Law 144/2015)",
      foot_rgpd: "Privacy & Cookie Preferences (GDPR)",
      cookie_text:
        "We use strictly necessary technical cookies for the 2D room planner. Analytics or advertising cookies require explicit opt-in consent (GDPR / Law 58/2019).",
      cookie_reject: "Essential Only",
      cookie_accept: "Accept All",
    },
  };

  const FINISH_PALETTES = {
    nogueira: {
      woodFill: "#6B462E",
      woodStroke: "#3F2717",
      fabricFill: "#C58F44",
      fabricStroke: "#835A21",
      rugFill: "#EAE3D8",
      rugStroke: "#CBBFB0",
      metalStroke: "#4C4642",
      labelPt: "Nogueira, Veludo Ocre & Vidro",
      labelEn: "American Walnut, Ochre Velvet & Glass",
    },
    carvalho: {
      woodFill: "#BA956B",
      woodStroke: "#7A5C3C",
      fabricFill: "#EFEAE1",
      fabricStroke: "#A79B8C",
      rugFill: "#E5DFD6",
      rugStroke: "#C6BCB0",
      metalStroke: "#7A6F64",
      labelPt: "Carvalho Natural & Bouclé Cru",
      labelEn: "Natural Oak & Raw Bouclé",
    },
    freixo: {
      woodFill: "#3B3531",
      woodStroke: "#1C1815",
      fabricFill: "#A39C93",
      fabricStroke: "#665F57",
      rugFill: "#E6E2DC",
      rugStroke: "#BEB8B0",
      metalStroke: "#B0863B",
      labelPt: "Freixo Fumado, Lacado Mate & Latão",
      labelEn: "Smoked Ash, Matte Lacquer & Brass",
    },
  };

  const state = {
    lang: "pt",
    room: "jantar",
    widthM: 4.4,
    lengthM: 5.2,
    finish: "nogueira",
    sun: "sul",
    featuredPieceNote: "",
    lastMailSummary: "",
  };

  /* ------------------------------------------------------------------------
     1. LANGUAGE SWITCHER (PT-PT | EN)
     ------------------------------------------------------------------------ */
  function formatNum(num, decimals = 2) {
    const fixed = num.toFixed(decimals);
    return state.lang === "pt" ? fixed.replace(".", ",") : fixed;
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "pt";
    document.documentElement.lang = state.lang === "pt" ? "pt-PT" : "en";
    document.documentElement.dataset.lang = state.lang;

    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (dict[key].includes("\n")) {
        el.innerHTML = dict[key]
          .split("\n")
          .map((line) => line.replace(/</g, "&lt;").replace(/>/g, "&gt;"))
          .join("<br />");
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setLang === state.lang);
    });

    renderFloorplan();
  }

  /* ------------------------------------------------------------------------
     2. COLLECTION MATERIAL FILTER & "TEST IN 2D PLAN" BRIDGE
     ------------------------------------------------------------------------ */
  function initCollectionFilter() {
    const chips = document.querySelectorAll(".chip-btn[data-filter]");
    const items = document.querySelectorAll(".piece-item");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.dataset.filter;
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        items.forEach((item) => {
          const match = target === "all" || item.dataset.category === target;
          item.hidden = !match;
        });
      });
    });

    document.querySelectorAll("[data-load-planner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parts = (btn.dataset.loadPlanner || "").split("|");
        if (parts[0]) state.room = parts[0];
        if (parts[1] && FINISH_PALETTES[parts[1]]) state.finish = parts[1];
        state.featuredPieceNote = parts[2] || "";

        syncPlannerControls();
        renderFloorplan();
        const section = document.getElementById("planeador");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. 2D ARCHITECTURAL FLOORPLAN ENGINE (SCALE 1:50 SVG)
     ------------------------------------------------------------------------ */
  function computeRoomProgram() {
    const W = state.widthM;
    const L = state.lengthM;
    const area = W * L;
    const isPt = state.lang === "pt";

    if (state.room === "jantar") {
      const tableL = L >= 5.5 ? 2.4 : L >= 4.5 ? 2.0 : 1.75;
      const tableW = W >= 4.0 ? 1.05 : 0.95;
      const hasSideboard = W >= 3.6;
      const sbDepth = hasSideboard ? 0.48 : 0;
      const seats = tableL >= 2.35 ? "8–10" : tableL >= 1.95 ? "6–8" : "6";
      const clearSideCm = Math.round(((W - tableW - sbDepth) / 2) * 100);
      const clearEndCm = Math.round(((L - tableL) / 2) * 100);
      const minClear = Math.min(clearSideCm, clearEndCm);

      return {
        roomLabel: isPt ? "SALA DE JANTAR" : "DINING ROOM",
        area,
        minClear,
        tableL,
        tableW,
        hasSideboard,
        sbDepth,
        mainSpec: isPt
          ? `Mesa ${Math.round(tableL * 100)} × ${Math.round(tableW * 100)} cm (${seats} lug.)`
          : `Table ${Math.round(tableL * 100)} × ${Math.round(tableW * 100)} cm (${seats} seats)`,
        sideSpec: hasSideboard
          ? isPt
            ? "Aparador 3 Portas 200 × 48 cm"
            : "3-Door Sideboard 200 × 48 cm"
          : isPt
          ? "Consola estreita 140 × 35 cm"
          : "Slim Console 140 × 35 cm",
        lightSpec: isPt ? "Suspensão Cascata Ø 65 cm · 2700K" : "14-Sphere Cascade Ø 65 cm · 2700K",
        okMsg: isPt
          ? `Passagem livre de ${minClear} cm em redor das cadeiras e abertura integral do aparador (mínimo ergonómico: 80 cm).`
          : `${minClear} cm clear walkway around pulled-out dining chairs and sideboard doors (80 cm ergonomic minimum).`,
        warnMsg: isPt
          ? `Folga mínima de ${minClear} cm. Recomendamos tampo oval ou mesa extensível fechada a 160 cm para libertar circulação.`
          : `${minClear} cm tight walkway. We recommend an oval top or 160 cm closed extendable table to open circulation.`,
      };
    }

    if (state.room === "estar") {
      const sofaL = L >= 5.2 ? 2.85 : L >= 4.2 ? 2.4 : 2.05;
      const sofaD = 0.98;
      const tvDepth = 0.46;
      const coffeeD = 0.7;
      const clearPassCm = Math.round(((W - sofaD - tvDepth - coffeeD) / 2) * 100);
      const minClear = Math.max(42, clearPassCm);

      return {
        roomLabel: isPt ? "SALA DE ESTAR" : "LIVING ROOM",
        area,
        minClear,
        sofaL,
        sofaD,
        tvDepth,
        coffeeD,
        mainSpec: isPt
          ? `Sofá ${Math.round(sofaL * 100)} × 98 cm + Cadeirão`
          : `Sofa ${Math.round(sofaL * 100)} × 98 cm + Lounge Chair`,
        sideSpec: isPt ? "Módulo Vitrine TV 210 × 46 cm" : "Media Vitrine 210 × 46 cm",
        lightSpec: isPt ? "Candeeiro de Pé Arco + Luz Indireta" : "Arc Floor Lamp + Cove 2700K",
        okMsg: isPt
          ? `Zona de conversação equilibrada com ${minClear} cm livres entre sofá, mesa de centro e móvel multimédia.`
          : `Balanced conversation zone with ${minClear} cm clear passage between sofa, coffee table and media console.`,
        warnMsg: isPt
          ? `Passagem central de ${minClear} cm. Sugerimos mesa de centro redonda Ø 80 cm e sofá sem chaise fixa.`
          : `${minClear} cm central passage. We suggest an Ø 80 cm round coffee table and linear sofa without fixed chaise.`,
      };
    }

    if (state.room === "quarto") {
      const bedW = W >= 3.8 ? 1.8 : 1.6;
      const bedL = 2.08;
      const hasBench = L >= 4.2;
      const benchD = hasBench ? 0.44 : 0;
      const sideClearCm = Math.round(((W - bedW) / 2) * 100);
      const footClearCm = Math.round((L - bedL - benchD - 0.6) * 100);
      const minClear = Math.min(sideClearCm, Math.max(45, footClearCm));

      return {
        roomLabel: isPt ? "QUARTO PRINCIPAL" : "PRIMARY BEDROOM",
        area,
        minClear,
        bedW,
        bedL,
        hasBench,
        mainSpec: isPt
          ? `Cama Estofada ${Math.round(bedW * 100)} × 200 cm`
          : `Upholstered Bed ${Math.round(bedW * 100)} × 200 cm`,
        sideSpec: hasBench
          ? isPt
            ? "2 Mesas Cabeceira + Banqueta 135 cm"
            : "2 Nightstands + 135 cm Foot Bench"
          : isPt
          ? "2 Mesas de Cabeceira Suspensas 50 cm"
          : "2 Floating Nightstands 50 cm",
        lightSpec: isPt ? "Par de Candeeiros de Cabeceira 2700K" : "Twin Bedside Lamps 2700K",
        okMsg: isPt
          ? `Circulação lateral de ${sideClearCm} cm de cada lado da cama e frente livre para roupeiro.`
          : `${sideClearCm} cm clear bedside access on each side plus full wardrobe door clearance.`,
        warnMsg: isPt
          ? `Folga de ${minClear} cm nos acessos. Recomendamos cama 160 cm sem banqueta de pés e roupeiro de portas de correr.`
          : `${minClear} cm clearance. We recommend a 160 cm bed without foot bench and sliding wardrobe doors.`,
      };
    }

    // Terraço Exterior
    const sofaL = L >= 4.6 ? 2.1 : 1.86;
    const sofaD = 0.84;
    const minClear = Math.round(Math.min((W - sofaD - 0.95) * 100, (L - sofaL) * 50));

    return {
      roomLabel: isPt ? "TERRAÇO & EXTERIOR" : "OUTDOOR TERRACE",
      area,
      minClear: Math.max(48, minClear),
      sofaL,
      sofaD,
      mainSpec: isPt
        ? `Sofá Corda & Eucalipto ${Math.round(sofaL * 100)} × 84 cm`
        : `Rope & Eucalyptus Sofa ${Math.round(sofaL * 100)} × 84 cm`,
      sideSpec: isPt ? "Mesa Centro Eucalipto + 2 Poltronas" : "Eucalyptus Coffee Table + 2 Armchairs",
      lightSpec: isPt ? "Lanternas Exteriores IP65 Quentes" : "Warm IP65 Floor Lanterns",
      okMsg: isPt
        ? `Implantação fluida com ${Math.max(48, minClear)} cm de circulação entre lounge exterior e guarda-corpo.`
        : `Open outdoor lounge flow with ${Math.max(48, minClear)} cm circulation toward terrace balustrade.`,
      warnMsg: isPt
        ? `Espaço compacto (${Math.max(48, minClear)} cm livres). Sugerimos 1 sofá de 2 lugares + mesa lateral em eucalipto.`
        : `Compact terrace (${Math.max(48, minClear)} cm clear). We suggest a 2-seat rope loveseat + eucalyptus side table.`,
    };
  }

  function renderFloorplan() {
    const svg = document.getElementById("floorplan-svg");
    if (!svg) return;

    const W = state.widthM;
    const L = state.lengthM;
    const pal = FINISH_PALETTES[state.finish] || FINISH_PALETTES.nogueira;
    const prog = computeRoomProgram();
    const isPt = state.lang === "pt";

    // Update UI outputs & specs
    document.getElementById("width-out").textContent = `${formatNum(W, 2)} m`;
    document.getElementById("length-out").textContent = `${formatNum(L, 2)} m`;
    document.getElementById("bp-sheet-title").textContent = isPt
      ? `PLANTA COTADA 1:50 · ${prog.roomLabel} (${formatNum(prog.area, 1)} m²)`
      : `1:50 SCALE FLOORPLAN · ${prog.roomLabel} (${formatNum(prog.area, 1)} m²)`;
    document.getElementById("bp-piece-focus").textContent = state.featuredPieceNote
      ? state.featuredPieceNote
      : isPt
      ? pal.labelPt
      : pal.labelEn;

    document.getElementById("spec-area-val").textContent = `${formatNum(prog.area, 1)} m²`;
    document.getElementById("spec-main-val").textContent = prog.mainSpec;
    document.getElementById("spec-side-val").textContent = prog.sideSpec;
    document.getElementById("spec-light-val").textContent = prog.lightSpec;

    const banner = document.getElementById("clearance-banner");
    const cTitle = document.getElementById("clearance-title");
    const cDetail = document.getElementById("clearance-detail");
    const isTight = prog.minClear < 78;
    banner.classList.toggle("is-tight", isTight);
    cTitle.textContent = isTight
      ? isPt
        ? `Atenção à passagem livre: ${prog.minClear} cm`
        : `Tight walkway notice: ${prog.minClear} cm`
      : isPt
      ? `Circulação livre confortável: ${prog.minClear} cm`
      : `Comfortable clear walkway: ${prog.minClear} cm`;
    cDetail.textContent = isTight ? prog.warnMsg : prog.okMsg;

    // SVG Coordinate System (720 x 490)
    // Length L along X-axis, Width W along Y-axis
    const padX = 92;
    const padY = 66;
    const maxDrawW = 720 - padX * 2;
    const maxDrawH = 490 - padY * 2;
    const scale = Math.min(maxDrawW / L, maxDrawH / W);

    const roomPxX = L * scale;
    const roomPxY = W * scale;
    const ox = (720 - roomPxX) / 2;
    const oy = (490 - roomPxY) / 2;
    const cx = ox + roomPxX / 2;
    const cy = oy + roomPxY / 2;
    const wallT = 10;

    // Grid lines every 0.5m
    let gridLines = "";
    const stepPx = 0.5 * scale;
    for (let gx = ox; gx <= ox + roomPxX + 0.5; gx += stepPx) {
      gridLines += `<line x1="${gx.toFixed(1)}" y1="${oy}" x2="${gx.toFixed(1)}" y2="${(oy + roomPxY).toFixed(1)}" stroke="#E4DDD3" stroke-width="0.8" />`;
    }
    for (let gy = oy; gy <= oy + roomPxY + 0.5; gy += stepPx) {
      gridLines += `<line x1="${ox}" y1="${gy.toFixed(1)}" x2="${(ox + roomPxX).toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#E4DDD3" stroke-width="0.8" />`;
    }

    // Natural Daylight Wash from Window
    const sunColor =
      state.sun === "sul"
        ? "rgba(227, 173, 98, 0.17)"
        : state.sun === "nascente"
        ? "rgba(235, 200, 132, 0.14)"
        : "rgba(182, 198, 210, 0.14)";

    const winLen = Math.min(roomPxY * 0.48, 1.8 * scale);
    const winY = cy - winLen / 2;

    // Architectural furniture pieces in top-down plan
    let furnitureSvg = "";

    if (state.room === "jantar") {
      const tL = prog.tableL * scale;
      const tW = prog.tableW * scale;
      const rugL = Math.min(roomPxX * 0.84, tL + 1.1 * scale);
      const rugW = Math.min(roomPxY * 0.8, tW + 1.05 * scale);
      const tableCenterY = prog.hasSideboard ? cy + 0.16 * scale : cy;

      // Rug
      furnitureSvg += `<rect x="${(cx - rugL / 2).toFixed(1)}" y="${(tableCenterY - rugW / 2).toFixed(1)}" width="${rugL.toFixed(1)}" height="${rugW.toFixed(1)}" rx="4" fill="${pal.rugFill}" stroke="${pal.rugStroke}" stroke-width="1.2" />`;

      // Sideboard along top wall
      if (prog.hasSideboard) {
        const sbL = Math.min(2.0 * scale, roomPxX * 0.58);
        const sbD = 0.48 * scale;
        const sbX = cx - sbL / 2;
        const sbY = oy + 6;
        furnitureSvg += `
          <rect x="${sbX.toFixed(1)}" y="${sbY.toFixed(1)}" width="${sbL.toFixed(1)}" height="${sbD.toFixed(1)}" rx="2" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.5" />
          <line x1="${(sbX + sbL / 3).toFixed(1)}" y1="${sbY}" x2="${(sbX + sbL / 3).toFixed(1)}" y2="${(sbY + sbD).toFixed(1)}" stroke="${pal.woodStroke}" stroke-width="1" />
          <line x1="${(sbX + (2 * sbL) / 3).toFixed(1)}" y1="${sbY}" x2="${(sbX + (2 * sbL) / 3).toFixed(1)}" y2="${(sbY + sbD).toFixed(1)}" stroke="${pal.woodStroke}" stroke-width="1" />
        `;
      }

      // Dining Chairs (3 or 4 per long side + 2 head chairs)
      const sideCount = prog.tableL >= 2.3 ? 4 : 3;
      const chW = 0.46 * scale;
      const chD = 0.42 * scale;
      for (let i = 0; i < sideCount; i++) {
        const frac = (i + 0.5) / sideCount;
        const chX = cx - tL / 2 + frac * tL - chW / 2;
        // Top chairs
        furnitureSvg += `<rect x="${chX.toFixed(1)}" y="${(tableCenterY - tW / 2 - chD - 4).toFixed(1)}" width="${chW.toFixed(1)}" height="${chD.toFixed(1)}" rx="6" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.3" />`;
        // Bottom chairs
        furnitureSvg += `<rect x="${chX.toFixed(1)}" y="${(tableCenterY + tW / 2 + 4).toFixed(1)}" width="${chW.toFixed(1)}" height="${chD.toFixed(1)}" rx="6" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.3" />`;
      }
      // Head armchairs
      furnitureSvg += `<rect x="${(cx - tL / 2 - chD - 5).toFixed(1)}" y="${(tableCenterY - chW / 2).toFixed(1)}" width="${chD.toFixed(1)}" height="${chW.toFixed(1)}" rx="6" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.3" />`;
      furnitureSvg += `<rect x="${(cx + tL / 2 + 5).toFixed(1)}" y="${(tableCenterY - chW / 2).toFixed(1)}" width="${chD.toFixed(1)}" height="${chW.toFixed(1)}" rx="6" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.3" />`;

      // Dining Table + Radial Veneer Lines + Overhead Chandelier Symbol
      const tx = cx - tL / 2;
      const ty = tableCenterY - tW / 2;
      furnitureSvg += `
        <rect x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" width="${tL.toFixed(1)}" height="${tW.toFixed(1)}" rx="5" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.8" />
        <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(tx + tL).toFixed(1)}" y2="${(ty + tW).toFixed(1)}" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
        <line x1="${(tx + tL).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${(ty + tW).toFixed(1)}" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
        <circle cx="${cx.toFixed(1)}" cy="${tableCenterY.toFixed(1)}" r="${(0.32 * scale).toFixed(1)}" fill="rgba(255,248,235,0.28)" stroke="${pal.metalStroke}" stroke-dasharray="3 2" stroke-width="1.3" />
        <circle cx="${cx.toFixed(1)}" cy="${tableCenterY.toFixed(1)}" r="3.5" fill="${pal.metalStroke}" />
      `;
    } else if (state.room === "estar") {
      const sL = prog.sofaL * scale;
      const sD = prog.sofaD * scale;
      const rugL = Math.min(roomPxX * 0.78, sL + 0.8 * scale);
      const rugW = Math.min(roomPxY * 0.76, 2.5 * scale);

      furnitureSvg += `<rect x="${(cx - rugL / 2).toFixed(1)}" y="${(cy - rugW / 2).toFixed(1)}" width="${rugL.toFixed(1)}" height="${rugW.toFixed(1)}" rx="4" fill="${pal.rugFill}" stroke="${pal.rugStroke}" stroke-width="1.2" />`;

      // Media Vitrine along top wall
      const tvL = Math.min(2.1 * scale, roomPxX * 0.6);
      const tvD = 0.45 * scale;
      furnitureSvg += `<rect x="${(cx - tvL / 2).toFixed(1)}" y="${(oy + 6).toFixed(1)}" width="${tvL.toFixed(1)}" height="${tvD.toFixed(1)}" rx="2" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.5" />`;

      // Sofa along bottom zone
      const sx = cx - sL / 2;
      const sy = oy + roomPxY - sD - 0.32 * scale;
      const backT = 0.22 * scale;
      furnitureSvg += `
        <rect x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" width="${sL.toFixed(1)}" height="${sD.toFixed(1)}" rx="6" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.6" />
        <rect x="${sx.toFixed(1)}" y="${(sy + sD - backT).toFixed(1)}" width="${sL.toFixed(1)}" height="${backT.toFixed(1)}" rx="4" fill="rgba(0,0,0,0.08)" />
        <line x1="${(sx + sL / 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + sL / 3).toFixed(1)}" y2="${(sy + sD - backT).toFixed(1)}" stroke="${pal.fabricStroke}" stroke-width="1" />
        <line x1="${(sx + (2 * sL) / 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + (2 * sL) / 3).toFixed(1)}" y2="${(sy + sD - backT).toFixed(1)}" stroke="${pal.fabricStroke}" stroke-width="1" />
      `;

      // Coffee table
      const ctL = 1.25 * scale;
      const ctW = 0.68 * scale;
      furnitureSvg += `<rect x="${(cx - ctL / 2).toFixed(1)}" y="${(cy - ctW / 2 - 4).toFixed(1)}" width="${ctL.toFixed(1)}" height="${ctW.toFixed(1)}" rx="4" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.5" />`;

      // Angled Shell Armchair + Floor Lamp
      const ac = 0.76 * scale;
      const ax = Math.min(ox + roomPxX - ac - 16, cx + ctL / 2 + 0.32 * scale);
      furnitureSvg += `
        <g transform="rotate(-18 ${(ax + ac / 2).toFixed(1)} ${cy.toFixed(1)})">
          <rect x="${ax.toFixed(1)}" y="${(cy - ac / 2).toFixed(1)}" width="${ac.toFixed(1)}" height="${ac.toFixed(1)}" rx="14" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.4" />
        </g>
        <circle cx="${(sx - 0.24 * scale).toFixed(1)}" cy="${(sy + sD * 0.5).toFixed(1)}" r="${(0.22 * scale).toFixed(1)}" fill="rgba(235,186,105,0.28)" stroke="${pal.metalStroke}" stroke-width="1.3" />
      `;
    } else if (state.room === "quarto") {
      // Headboard against left wall, facing right
      const bL = Math.min(prog.bedL * scale, roomPxX * 0.62);
      const bW = Math.min(prog.bedW * scale, roomPxY * 0.56);
      const bx = ox + 8;
      const by = cy - bW / 2;

      // Bedroom Rug
      const rL = Math.min(roomPxX * 0.68, bL + 0.55 * scale);
      const rW = Math.min(roomPxY * 0.84, bW + 1.1 * scale);
      furnitureSvg += `<rect x="${(bx + 0.35 * scale).toFixed(1)}" y="${(cy - rW / 2).toFixed(1)}" width="${rL.toFixed(1)}" height="${rW.toFixed(1)}" rx="4" fill="${pal.rugFill}" stroke="${pal.rugStroke}" stroke-width="1.2" />`;

      // Bed frame + Pillows + Blanket fold
      const pW = 0.38 * scale;
      const pH = bW * 0.38;
      furnitureSvg += `
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bL.toFixed(1)}" height="${bW.toFixed(1)}" rx="5" fill="#FBF9F5" stroke="${pal.fabricStroke}" stroke-width="1.7" />
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(0.14 * scale).toFixed(1)}" height="${bW.toFixed(1)}" fill="${pal.fabricFill}" stroke="${pal.fabricStroke}" stroke-width="1.4" />
        <rect x="${(bx + 0.2 * scale).toFixed(1)}" y="${(by + bW * 0.08).toFixed(1)}" width="${pW.toFixed(1)}" height="${pH.toFixed(1)}" rx="4" fill="${pal.rugFill}" stroke="${pal.fabricStroke}" stroke-width="1.1" />
        <rect x="${(bx + 0.2 * scale).toFixed(1)}" y="${(by + bW * 0.54).toFixed(1)}" width="${pW.toFixed(1)}" height="${pH.toFixed(1)}" rx="4" fill="${pal.rugFill}" stroke="${pal.fabricStroke}" stroke-width="1.1" />
        <rect x="${(bx + bL * 0.58).toFixed(1)}" y="${(by + 3).toFixed(1)}" width="${(bL * 0.4).toFixed(1)}" height="${(bW - 6).toFixed(1)}" rx="3" fill="${pal.fabricFill}" opacity="0.82" />
      `;

      // Twin Nightstands + Lamps
      const ns = 0.48 * scale;
      if (by - ns - 6 > oy) {
        furnitureSvg += `<rect x="${(bx + 6).toFixed(1)}" y="${(by - ns - 6).toFixed(1)}" width="${ns.toFixed(1)}" height="${ns.toFixed(1)}" rx="2" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.4" />`;
        furnitureSvg += `<circle cx="${(bx + 6 + ns / 2).toFixed(1)}" cy="${(by - 6 - ns / 2).toFixed(1)}" r="${(0.13 * scale).toFixed(1)}" fill="rgba(245,210,140,0.45)" stroke="${pal.metalStroke}" stroke-width="1.1" />`;
      }
      if (by + bW + ns + 6 < oy + roomPxY) {
        furnitureSvg += `<rect x="${(bx + 6).toFixed(1)}" y="${(by + bW + 6).toFixed(1)}" width="${ns.toFixed(1)}" height="${ns.toFixed(1)}" rx="2" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.4" />`;
        furnitureSvg += `<circle cx="${(bx + 6 + ns / 2).toFixed(1)}" cy="${(by + bW + 6 + ns / 2).toFixed(1)}" r="${(0.13 * scale).toFixed(1)}" fill="rgba(245,210,140,0.45)" stroke="${pal.metalStroke}" stroke-width="1.1" />`;
      }

      // End-of-bed Bench + Top-wall Built-in Wardrobe (clear of right-wall window)
      if (prog.hasBench && bx + bL + 0.52 * scale < ox + roomPxX - 0.35 * scale) {
        const bnD = 0.42 * scale;
        const bnW = bW * 0.76;
        furnitureSvg += `<rect x="${(bx + bL + 8).toFixed(1)}" y="${(cy - bnW / 2).toFixed(1)}" width="${bnD.toFixed(1)}" height="${bnW.toFixed(1)}" rx="4" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.4" />`;
      }
      const wdL = Math.min(2.1 * scale, roomPxX * 0.44);
      const wdD = 0.52 * scale;
      const wdX = Math.max(bx + 0.65 * scale, ox + roomPxX - wdL - 12);
      furnitureSvg += `<rect x="${wdX.toFixed(1)}" y="${(oy + 5).toFixed(1)}" width="${wdL.toFixed(1)}" height="${wdD.toFixed(1)}" rx="2" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.4" opacity="0.92" />`;
    } else {
      // Outdoor Terrace Deck Planks + Woven Rope Sofa + Eucalyptus Coffee Table
      for (let py = oy + 14; py < oy + roomPxY; py += 16) {
        furnitureSvg += `<line x1="${ox}" y1="${py.toFixed(1)}" x2="${(ox + roomPxX).toFixed(1)}" y2="${py.toFixed(1)}" stroke="#DFD5C7" stroke-width="1" />`;
      }
      const sL = Math.min(prog.sofaL * scale, roomPxX * 0.64);
      const sD = 0.84 * scale;
      const sx = cx - sL / 2;
      const sy = oy + 16;
      furnitureSvg += `
        <rect x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" width="${sL.toFixed(1)}" height="${sD.toFixed(1)}" rx="8" fill="${pal.fabricFill}" stroke="${pal.woodStroke}" stroke-width="1.8" />
        <rect x="${(cx - 0.55 * scale).toFixed(1)}" y="${(cy + 0.08 * scale).toFixed(1)}" width="${(1.1 * scale).toFixed(1)}" height="${(0.62 * scale).toFixed(1)}" rx="4" fill="${pal.woodFill}" stroke="${pal.woodStroke}" stroke-width="1.5" />
        <circle cx="${(ox + 26).toFixed(1)}" cy="${(oy + 26).toFixed(1)}" r="14" fill="#6E825B" stroke="#48573B" stroke-width="1.3" />
        <circle cx="${(ox + roomPxX - 26).toFixed(1)}" cy="${(oy + 26).toFixed(1)}" r="14" fill="#6E825B" stroke="#48573B" stroke-width="1.3" />
      `;
    }

    // Architectural Outer Dimension Lines (Top X = Length, Left Y = Width)
    const dimTopY = oy - 26;
    const dimLeftX = ox - 30;
    const doorLen = Math.min(0.84 * scale, roomPxX * 0.22);
    const doorX = state.room === "quarto" ? ox + roomPxX * 0.56 : ox + 18;
    const doorY = oy + roomPxY;

    svg.innerHTML = `
      <defs>
        <linearGradient id="sunWash" x1="100%" y1="50%" x2="0%" y2="50%">
          <stop offset="0%" stop-color="${sunColor}" />
          <stop offset="100%" stop-color="rgba(246,242,236,0)" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="720" height="490" fill="#F6F2EC" />

      <!-- Room Floor & 50cm Architectural Grid -->
      <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${roomPxX.toFixed(1)}" height="${roomPxY.toFixed(1)}" fill="#FCF9F4" />
      ${gridLines}

      <!-- Natural Daylight Cone from Glazed Window -->
      <polygon points="${(ox + roomPxX).toFixed(1)},${winY.toFixed(1)} ${(ox + roomPxX).toFixed(1)},${(winY + winLen).toFixed(1)} ${(cx - 30).toFixed(1)},${(oy + roomPxY - 12).toFixed(1)} ${(cx - 30).toFixed(1)},${(oy + 12).toFixed(1)}" fill="url(#sunWash)" />

      <!-- Scaled Furniture Implantation -->
      ${furnitureSvg}

      <!-- Double-Line Architectural Perimeter Walls -->
      <rect x="${(ox - wallT).toFixed(1)}" y="${(oy - wallT).toFixed(1)}" width="${(roomPxX + wallT * 2).toFixed(1)}" height="${(roomPxY + wallT * 2).toFixed(1)}" fill="none" stroke="#2B241F" stroke-width="2" />
      <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${roomPxX.toFixed(1)}" height="${roomPxY.toFixed(1)}" fill="none" stroke="#2B241F" stroke-width="1.6" />

      <!-- Glazed Window Opening on Right Wall -->
      <rect x="${(ox + roomPxX - 2).toFixed(1)}" y="${winY.toFixed(1)}" width="${(wallT + 4).toFixed(1)}" height="${winLen.toFixed(1)}" fill="#E7EEF2" stroke="#2B241F" stroke-width="1.4" />
      <line x1="${(ox + roomPxX + wallT / 2).toFixed(1)}" y1="${winY.toFixed(1)}" x2="${(ox + roomPxX + wallT / 2).toFixed(1)}" y2="${(winY + winLen).toFixed(1)}" stroke="#5A7688" stroke-width="1.4" />

      <!-- Door Opening & 90° Swing Arc on Bottom Wall -->
      <rect x="${doorX.toFixed(1)}" y="${(doorY - 2).toFixed(1)}" width="${doorLen.toFixed(1)}" height="${(wallT + 5).toFixed(1)}" fill="#FCF9F4" />
      <line x1="${doorX.toFixed(1)}" y1="${doorY.toFixed(1)}" x2="${doorX.toFixed(1)}" y2="${(doorY - doorLen).toFixed(1)}" stroke="#2B241F" stroke-width="2" />
      <path d="M ${doorX.toFixed(1)} ${(doorY - doorLen).toFixed(1)} A ${doorLen.toFixed(1)} ${doorLen.toFixed(1)} 0 0 1 ${(doorX + doorLen).toFixed(1)} ${doorY.toFixed(1)}" fill="none" stroke="#8C7E70" stroke-width="1.1" stroke-dasharray="4 3" />

      <!-- Top Length Dimension Line (m / cm) -->
      <line x1="${ox.toFixed(1)}" y1="${dimTopY}" x2="${(ox + roomPxX).toFixed(1)}" y2="${dimTopY}" stroke="#594F46" stroke-width="1.1" />
      <line x1="${(ox - 4).toFixed(1)}" y1="${dimTopY + 4}" x2="${(ox + 4).toFixed(1)}" y2="${dimTopY - 4}" stroke="#2B241F" stroke-width="1.5" />
      <line x1="${(ox + roomPxX - 4).toFixed(1)}" y1="${dimTopY + 4}" x2="${(ox + roomPxX + 4).toFixed(1)}" y2="${dimTopY - 4}" stroke="#2B241F" stroke-width="1.5" />
      <text x="${cx.toFixed(1)}" y="${dimTopY - 8}" text-anchor="middle" fill="#1C1815" font-family="Figtree, sans-serif" font-size="12" font-weight="600">
        ${formatNum(L, 2)} m (${Math.round(L * 100)} cm)
      </text>

      <!-- Left Width Dimension Line (m / cm) -->
      <line x1="${dimLeftX}" y1="${oy.toFixed(1)}" x2="${dimLeftX}" y2="${(oy + roomPxY).toFixed(1)}" stroke="#594F46" stroke-width="1.1" />
      <line x1="${dimLeftX - 4}" y1="${(oy + 4).toFixed(1)}" x2="${dimLeftX + 4}" y2="${(oy - 4).toFixed(1)}" stroke="#2B241F" stroke-width="1.5" />
      <line x1="${dimLeftX - 4}" y1="${(oy + roomPxY + 4).toFixed(1)}" x2="${dimLeftX + 4}" y2="${(oy + roomPxY - 4).toFixed(1)}" stroke="#2B241F" stroke-width="1.5" />
      <text x="${dimLeftX - 12}" y="${cy.toFixed(1)}" text-anchor="middle" transform="rotate(-90 ${dimLeftX - 12} ${cy.toFixed(1)})" fill="#1C1815" font-family="Figtree, sans-serif" font-size="12" font-weight="600">
        ${formatNum(W, 2)} m (${Math.round(W * 100)} cm)
      </text>

      <!-- Clearance Callout Badge Inside Sheet -->
      <g transform="translate(${(ox + roomPxX - 178).toFixed(1)}, ${(oy + roomPxY + 20).toFixed(1)})">
        <text x="178" y="10" text-anchor="end" fill="${isTight ? "#704214" : "#1F4E37"}" font-family="Figtree, sans-serif" font-size="11.5" font-weight="600">
          ${isPt ? "Passagem mín.:" : "Min. walkway:"} ${prog.minClear} cm · OCTOSÓLIDO 1:50
        </text>
      </g>
    `;
  }

  function syncPlannerControls() {
    document.querySelectorAll(".room-tab").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.room === state.room);
    });
    document.querySelectorAll(".swatch-card").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.finish === state.finish);
    });
    document.querySelectorAll(".sun-pill").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.sun === state.sun);
    });
    document.getElementById("room-width").value = String(state.widthM);
    document.getElementById("room-length").value = String(state.lengthM);
  }

  function initPlanner() {
    document.querySelectorAll(".room-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.room = btn.dataset.room;
        state.featuredPieceNote = "";
        syncPlannerControls();
        renderFloorplan();
      });
    });

    document.querySelectorAll(".swatch-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.finish = btn.dataset.finish;
        syncPlannerControls();
        renderFloorplan();
      });
    });

    document.querySelectorAll(".sun-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sun = btn.dataset.sun;
        syncPlannerControls();
        renderFloorplan();
      });
    });

    const wInput = document.getElementById("room-width");
    const lInput = document.getElementById("room-length");
    wInput.addEventListener("input", () => {
      state.widthM = parseFloat(wInput.value);
      renderFloorplan();
    });
    lInput.addEventListener("input", () => {
      state.lengthM = parseFloat(lInput.value);
      renderFloorplan();
    });

    // Bridge Planner -> Consultation Form (#marcar)
    document.getElementById("btn-apply-briefing").addEventListener("click", () => {
      const prog = computeRoomProgram();
      const pal = FINISH_PALETTES[state.finish];
      const isPt = state.lang === "pt";
      const finishLbl = isPt ? pal.labelPt : pal.labelEn;

      const summary = isPt
        ? `Divisão: ${prog.roomLabel} (${formatNum(state.widthM, 2)} m × ${formatNum(state.lengthM, 2)} m · ${formatNum(prog.area, 1)} m²)\n` +
          `Paleta: ${finishLbl}${state.featuredPieceNote ? " | Peça: " + state.featuredPieceNote : ""}\n` +
          `Estudo 2D: ${prog.mainSpec} + ${prog.sideSpec} (folga livre mín. ${prog.minClear} cm).`
        : `Room: ${prog.roomLabel} (${formatNum(state.widthM, 2)} m × ${formatNum(state.lengthM, 2)} m · ${formatNum(prog.area, 1)} m²)\n` +
          `Palette: ${finishLbl}${state.featuredPieceNote ? " | Piece: " + state.featuredPieceNote : ""}\n` +
          `2D Layout: ${prog.mainSpec} + ${prog.sideSpec} (min. walkway ${prog.minClear} cm).`;

      const notes = document.getElementById("f-notes");
      const mod = document.getElementById("f-modality");
      if (notes) notes.value = summary;
      if (mod) mod.selectedIndex = 1;

      const target = document.getElementById("marcar");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (notes) notes.focus({ preventScroll: true });
    });

    // Download 2D Vector SVG Blueprint Sheet
    document.getElementById("btn-download-svg").addEventListener("click", () => {
      const svgEl = document.getElementById("floorplan-svg");
      if (!svgEl) return;
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svgEl);
      if (!source.includes("xmlns=")) {
        source = source.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `octosolido-planta-2d-${state.room}-${state.widthM}x${state.lengthM}m.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    });
  }

  /* ------------------------------------------------------------------------
     4. CONSULTATION FORM & RGPD COOKIE PREFERENCES
     ------------------------------------------------------------------------ */
  function initFormAndCompliance() {
    const form = document.getElementById("project-form");
    const errEl = document.getElementById("form-error");
    const confEl = document.getElementById("form-confirm");
    const mailLink = document.getElementById("confirm-mailto");
    const copyBtn = document.getElementById("btn-copy-summary");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const phone = document.getElementById("f-phone").value.trim();
      const email = document.getElementById("f-email").value.trim();
      const mod = document.getElementById("f-modality").value;
      const notes = document.getElementById("f-notes").value.trim();
      const isPt = state.lang === "pt";

      if (!name || !email || !email.includes("@")) {
        errEl.hidden = false;
        errEl.textContent = isPt
          ? "Indique o seu nome e um endereço de e-mail válido para agendar."
          : "Please enter your name and a valid email address to book.";
        return;
      }
      errEl.hidden = true;

      const subject = isPt
        ? `Pedido de Projeto / Showroom — ${name}`
        : `Design Session / Quote Request — ${name}`;
      const body =
        `${isPt ? "Nome" : "Name"}: ${name}\n` +
        `${isPt ? "Telefone" : "Phone"}: ${phone || "-"}\n` +
        `E-mail: ${email}\n` +
        `${isPt ? "Modalidade" : "Service"}: ${mod}\n\n` +
        `${isPt ? "Especificações / Medidas:" : "Specifications / Dimensions:"}\n${notes || "-"}`;

      state.lastMailSummary = body;
      const href = `mailto:geral@octosolido.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      mailLink.href = href;
      form.hidden = true;
      confEl.hidden = false;
      window.location.href = href;
    });

    copyBtn.addEventListener("click", async () => {
      if (!state.lastMailSummary) return;
      try {
        await navigator.clipboard.writeText(state.lastMailSummary);
        copyBtn.textContent = state.lang === "pt" ? "Resumo Copiado ✓" : "Summary Copied ✓";
      } catch (_err) {
        copyBtn.textContent = "geral@octosolido.com";
      }
    });

    const cookieBar = document.getElementById("cookie-bar");
    const savedConsent = localStorage.getItem("octosolido_rgpd_consent");
    if (!savedConsent) {
      cookieBar.hidden = false;
    }

    document.getElementById("cookie-reject").addEventListener("click", () => {
      localStorage.setItem("octosolido_rgpd_consent", "essential");
      cookieBar.hidden = true;
    });
    document.getElementById("cookie-accept").addEventListener("click", () => {
      localStorage.setItem("octosolido_rgpd_consent", "all");
      cookieBar.hidden = true;
    });
    document.getElementById("btn-open-privacy").addEventListener("click", () => {
      cookieBar.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.setLang));
  });

  initCollectionFilter();
  initPlanner();
  initFormAndCompliance();
  renderFloorplan();
})();
