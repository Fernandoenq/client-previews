(function () {
  "use strict";

  const I18N = {
    pt: {
      skip: "Saltar para o conteúdo principal",
      nav_systems: "Sistemas Representados",
      nav_spec: "Caderno de Encargos",
      nav_apps: "Arquitetura & Armazém",
      nav_offices: "Porto & Lisboa",
      nav_cta: "Pedir Cotação",
      hero_heritage: "Fundada em 1962 · Sede no Porto & Filial em Lisboa · NIF 500 017 620",
      hero_h1: "Soluções técnicas em alumínio, ventilação e reabilitação arquitetónica há mais de sessenta anos.",
      hero_lead: "A Aluplasto acompanha gabinetes de arquitetura, engenharia e construtoras em todo o território nacional com sistemas europeus certificados — proteção solar e ventilação acústica Renson, soleiras magnéticas de cota zero Alumat, estruturas modulares Porsa, atuadores Ultraflex, tapetes técnicos Basmat e stock próprio de perfis em alumínio, latão e aço inox.",
      hero_cta_primary: "Configurar Especificação Técnica",
      hero_cta_secondary: "Balcões Porto & Lisboa",
      stat1_dt: "Longevidade em Portugal",
      stat1_dd: "Desde 1962 (+64 anos de engenharia)",
      stat2_dt: "Presença física e stock",
      stat2_dd: "Rua do Paraíso (Porto) & Benfica (Lisboa)",
      stat3_dt: "Marcas europeias de referência",
      stat3_dd: "Renson · Alumat · Porsa · Ultraflex · Basmat",
      stat4_dt: "Perfis técnicos em armazém",
      stat4_dd: "Alumínio anodizado, latão maciço e inox",
      sys_h2: "Seis gamas técnicas para obra nova, restauro e museologia.",
      sys_h2_muted: "Apoio direto à pormenorização em projeto e fornecimento imediato em obra.",
      sys1_h3: "Proteção Solar & Ventilação Acústica",
      sys1_p: "Lâminas arquitetónicas fixas ou orientáveis em alumínio extrudido (Icarus, Linius, Sunclips) e grelhas autorreguláveis de ventilação natural com atenuação acústica (Sonovent, Transivent, THM90).",
      sys2_h3: "Soleiras Magnéticas de Cota Zero",
      sys2_p: "Perfis magnéticos estanques à chuva batida, vento e ruído sem qualquer ressalto no pavimento (0 mm), garantindo acessibilidade integral (DL n.º 163/2006) em portas exteriores e varandas.",
      sys3_h3: "Sistemas Modulares & Museologia",
      sys3_p: "Construção modular de precisão em perfis de alumínio anodizado para vitrines museológicas, balcões técnicos, mobiliário comercial, divisórias e estruturas expositivas por medida.",
      sys4_h3: "Abertura de Claraboias & Janelas Altas",
      sys4_p: "Atuadores elétricos a cadeia ou fuso, comandos manuais à distância e centrais de ventilação zenital e desenfumagem para vãos elevados, cúpulas e fachadas cortina.",
      sys5_h3: "Tapetes Técnicos em Alumínio Embutido",
      sys5_p: "Tapetes de entrada estruturais por medida com perfis de alumínio anodizado e acabamento têxtil, borracha estriada ou escova para hotéis, hospitais, centros comerciais e edifícios públicos.",
      sys6_h3: "Perfis de Remate, Suspensão & Proteção",
      sys6_p: "Perfis de remate, transição e escada em alumínio, latão e aço inox, calhas de suspensão e quadros Tahuma, sistemas anti-empoleiramento de aves Birdban e proteção perimetral Prikka-Strip.",
      spec_h2: "Especificador técnico para caderno de encargos e orçamentação.",
      spec_h2_muted: "Configure o sistema construtivo, visualize o pormenor em corte e envie à delegação do Porto ou de Lisboa.",
      lbl_family: "1. Família técnica a especificar",
      tab_renson_sub: "Sombreamento Icarus / Linius & Sonovent",
      tab_alumat_sub: "Soleira magnética estanque sem ressalto",
      tab_porsa_sub: "Vitrines museológicas & estruturas",
      tab_basmat_sub: "Caixa de pavimento em alumínio & latão",
      lbl_finish: "4. Acabamento superficial / liga",
      lbl_branch: "5. Delegação Aluplasto para acompanhamento",
      lbl_studio: "Atelier, construtora ou cliente",
      lbl_city: "Localização da obra",
      dt_perf: "Desempenho & geometria",
      dt_norm: "Enquadramento técnico",
      dt_desk: "Balcão técnico destinatário",
      btn_send_quote: "Solicitar Cotação & Ficha Técnica por E-mail",
      gal_h2: "Da pormenorização museológica ao stock próprio de perfis no Porto.",
      gal_h2_muted: "Capacidade de resposta imediata para reabilitação, equipamento cultural e comércio.",
      gal1_h3: "Museologia Porsa®, Remates Nobres & Tapetes Basmat®",
      gal1_p: "Estruturas expositivas de junta oculta por medida para museus, galerias, óticas e espaços institucionais, conjugadas com perfis de transição pavimento-a-pavimento e tapetes de entrada embutidos.",
      gal2_h3: "Stock Permanente de Perfis na Rua do Paraíso (Porto)",
      gal2_p: "Armazém próprio com centenas de referências em perfis tubulares, cantoneiras, calhas, perfis de escada e remates técnicos em alumínio natural, anodizado, latão e aço inoxidável prontos para levantamento ou expedição.",
      off_h2: "Duas delegações próprias ao serviço da arquitetura nacional.",
      off_h2_muted: "Atendimento técnico presencial, mostruário físico e levantamento em armazém no Porto e em Lisboa.",
      legal_h3: "Informação Legal & Resolução de Litígios (Portugal)",
      back_top: "Voltar ao topo ↑"
    },
    en: {
      skip: "Skip to main content",
      nav_systems: "Architectural Systems",
      nav_spec: "Technical Specifier",
      nav_apps: "Projects & Warehouse",
      nav_offices: "Porto & Lisbon",
      nav_cta: "Request Quote",
      hero_heritage: "Established 1962 · Porto HQ & Lisbon Branch · VAT PT 500 017 620",
      hero_h1: "Architectural aluminum, solar shading, and building rehabilitation systems in Portugal for over sixty years.",
      hero_lead: "Aluplasto partners with architectural practices, engineers, and contractors across Portugal with certified European technical systems—Renson solar shading and acoustic ventilation, Alumat zero-threshold magnetic sills, Porsa modular aluminum structures, Ultraflex window actuators, Basmat entrance matwells, and in-stock aluminum, brass, and stainless trim profiles.",
      hero_cta_primary: "Configure Technical Specification",
      hero_cta_secondary: "Porto & Lisbon Showrooms",
      stat1_dt: "Heritage in Portugal",
      stat1_dd: "Since 1962 (64+ years in architectural supply)",
      stat2_dt: "Showrooms & warehouses",
      stat2_dd: "Rua do Paraíso (Porto) & Benfica (Lisbon)",
      stat3_dt: "Represented European brands",
      stat3_dd: "Renson · Alumat · Porsa · Ultraflex · Basmat",
      stat4_dt: "In-stock architectural profiles",
      stat4_dd: "Anodized aluminum, solid brass & stainless",
      sys_h2: "Six technical product families for new builds, heritage restoration, and museums.",
      sys_h2_muted: "Direct specification support for architects and immediate stock dispatch.",
      sys1_h3: "Solar Shading & Acoustic Ventilation",
      sys1_p: "Extruded aluminum architectural louvre blades (Icarus, Linius, Sunclips) and self-regulating acoustic natural ventilation grilles (Sonovent, Transivent, THM90).",
      sys2_h3: "Zero-Threshold Magnetic Door Sills",
      sys2_p: "Barrier-free (0 mm) magnetic weatherseal thresholds certified against driving rain, wind, and noise for accessible exterior doors and terraces.",
      sys3_h3: "Modular Aluminum & Museum Vitrines",
      sys3_p: "Precision anodized aluminum framing systems for museum display cases, retail counters, technical enclosures, and bespoke exhibition structures.",
      sys4_h3: "Skylight & High-Window Actuators",
      sys4_p: "Electric chain and spindle actuators, remote manual controls, and smoke/natural zenithal ventilation units for clerestory windows and skylights.",
      sys5_h3: "Recessed Aluminum Entrance Matwells",
      sys5_p: "Custom heavy-traffic aluminum entrance matting systems with textile, ribbed rubber, or brush inserts for hotels, hospitals, and public buildings.",
      sys6_h3: "Architectural Trim, Hanging & Protection",
      sys6_p: "Stair nosings and transition profiles in aluminum, solid brass, and stainless steel, Tahuma gallery hanging rails, and Birdban architectural bird deterrence.",
      spec_h2: "Technical specifier for architectural schedules and quoting.",
      spec_h2_muted: "Configure dimensions, inspect the section detail, and send to our Porto or Lisbon technical desk.",
      lbl_family: "1. Architectural system family",
      tab_renson_sub: "Icarus / Linius shading & Sonovent acoustic",
      tab_alumat_sub: "Barrier-free 0 mm magnetic door sill",
      tab_porsa_sub: "Museum vitrines & modular framing",
      tab_basmat_sub: "Recessed aluminum matwell & brass trim",
      lbl_finish: "4. Surface finish / alloy",
      lbl_branch: "5. Aluplasto branch for technical follow-up",
      lbl_studio: "Architectural studio, contractor, or client",
      lbl_city: "Project city in Portugal",
      dt_perf: "Geometry & performance",
      dt_norm: "Technical specification",
      dt_desk: "Assigned technical desk",
      btn_send_quote: "Request Quotation & Datasheet by Email",
      gal_h2: "From museum-grade modular vitrines to our Porto profile warehouse.",
      gal_h2_muted: "Immediate stock availability for urban rehabilitation, cultural venues, and commercial interiors.",
      gal1_h3: "Porsa® Museum Vitrines, Brass Trim & Basmat® Matwells",
      gal1_p: "Concealed-joint modular aluminum vitrines built to measure for museums and galleries, paired with noble metal floor transitions and recessed entrance mats.",
      gal2_h3: "Permanent Profile Warehouse on Rua do Paraíso (Porto)",
      gal2_p: "Hundreds of extruded aluminum tubes, angles, stair nosings, channels, and solid brass or stainless steel trim profiles stocked for pickup or nationwide delivery.",
      off_h2: "Two dedicated branches serving architectural projects across Portugal.",
      off_h2_muted: "In-person technical advisory, physical samples, and warehouse pickup in Porto and Lisbon.",
      legal_h3: "Legal Information & Consumer Dispute Resolution (Portugal)",
      back_top: "Back to top ↑"
    },
    fr: {
      skip: "Aller au contenu principal",
      nav_systems: "Systèmes Représentés",
      nav_spec: "Cahier des Charges",
      nav_apps: "Architecture & Stock",
      nav_offices: "Porto & Lisbonne",
      nav_cta: "Demander un Devis",
      hero_heritage: "Fondée en 1962 · Siège à Porto & Agence à Lisbonne · TVA PT 500 017 620",
      hero_h1: "Solutions techniques en aluminium, ventilation et réhabilitation architecturale au Portugal depuis plus de soixante ans.",
      hero_lead: "Aluplasto accompagne les ateliers d'architecture, bureaux d'études et entreprises générales au Portugal avec des systèmes européens certifiés — brise-soleil et ventilation acoustique Renson, seuils magnétiques sans ressaut Alumat, structures modulaires Porsa, vérins Ultraflex, tapis techniques Basmat et profilés en stock (aluminium, laiton et inox).",
      hero_cta_primary: "Configurer une Spécification",
      hero_cta_secondary: "Agences Porto & Lisbonne",
      stat1_dt: "Présence au Portugal",
      stat1_dd: "Depuis 1962 (+64 ans d'expertise)",
      stat2_dt: "Showrooms & entrepôts",
      stat2_dd: "Rua do Paraíso (Porto) & Benfica (Lisbonne)",
      stat3_dt: "Marques européennes représentées",
      stat3_dd: "Renson · Alumat · Porsa · Ultraflex · Basmat",
      stat4_dt: "Profilés techniques en stock",
      stat4_dd: "Aluminium anodisé, laiton massif et inox",
      sys_h2: "Six gammes techniques pour la construction neuve, la réhabilitation et la muséographie.",
      sys_h2_muted: "Assistance à la prescription architecturale et livraison rapide sur chantier.",
      sys1_h3: "Protection Solaire & Ventilation Acoustique",
      sys1_p: "Lames brise-soleil en aluminium extrudé (Icarus, Linius, Sunclips) et grilles d'entrée d'air autoréglables à affaiblissement acoustique (Sonovent, Transivent, THM90).",
      sys2_h3: "Seuils Magnétiques à Ressaut Nul (0 mm)",
      sys2_p: "Seuils magnétiques étanches à la pluie battante, au vent et au bruit sans aucun ressaut au sol (PMR 0 mm) pour portes extérieures et terrasses.",
      sys3_h3: "Systèmes Modulaires & Muséographie",
      sys3_p: "Structures modulaires de précision en aluminium anodisé pour vitrines de musées, comptoirs techniques, agencement commercial et expositions sur mesure.",
      sys4_h3: "Ouverture de Lanterneaux & Châssis Hauts",
      sys4_p: "Actionneurs électriques à chaîne ou à tige, commandes à distance et systèmes de ventilation zénithale et désenfumage.",
      sys5_h3: "Tapis d'Entrée Techniques Encastrés",
      sys5_p: "Tapis structuraux sur mesure en profilés d'aluminium anodisé avec inserts textiles, caoutchouc ou brosse pour hôtels, hôpitaux et bâtiments publics.",
      sys6_h3: "Profilés de Finition, Cimaises & Protection",
      sys6_p: "Profilés de transition et nez de marche en aluminium, laiton et inox, cimaises Tahuma et dispositifs anti-pigeons Birdban.",
      spec_h2: "Configurateur technique pour cahier des charges et chiffrage.",
      spec_h2_muted: "Dimensionnez l'ouvrage, visualisez la coupe technique et transmettez à Porto ou Lisbonne.",
      lbl_family: "1. Famille technique à prescrire",
      tab_renson_sub: "Brise-soleil Icarus / Linius & Sonovent",
      tab_alumat_sub: "Seuil magnétique PMR 0 mm étanche",
      tab_porsa_sub: "Vitrines muséales & structures modulaires",
      tab_basmat_sub: "Tapis encastré aluminium & profilés laiton",
      lbl_finish: "4. Finition de surface / alliage",
      lbl_branch: "5. Agence Aluplasto de suivi",
      lbl_studio: "Atelier d'architecture, entreprise ou client",
      lbl_city: "Ville du chantier au Portugal",
      dt_perf: "Géométrie & performance",
      dt_norm: "Référentiel technique",
      dt_desk: "Bureau technique destinataire",
      btn_send_quote: "Demander Devis & Fiche Technique par E-mail",
      gal_h2: "De la vitrine muséographique à notre stock permanent de profilés à Porto.",
      gal_h2_muted: "Disponibilité immédiate pour la réhabilitation urbaine, les équipements culturels et le tertiaire.",
      gal1_h3: "Muséographie Porsa®, Finitions Laiton & Tapis Basmat®",
      gal1_p: "Vitrines modulaires à assemblage dissimulé sur mesure pour musées et galeries, associées aux profilés de jonction en laiton massif et tapis d'entrée encastrés.",
      gal2_h3: "Entrepôt Permanent de Profilés Rua do Paraíso (Porto)",
      gal2_p: "Des centaines de références de tubes, cornières, nez de marche et profilés de finition en aluminium anodisé, laiton et acier inoxydable disponibles au comptoir ou par expédition.",
      off_h2: "Deux agences en propre au service des architectes au Portugal.",
      off_h2_muted: "Conseil technique sur place, échantillons et retrait comptoir à Porto et à Lisbonne.",
      legal_h3: "Mentions Légales & Médiation de la Consommation (Portugal)",
      back_top: "Haut de page ↑"
    }
  };

  const SYSTEMS = {
    renson: {
      tag: "RENSON® · CORTE DE FACHADA",
      title: {
        pt: "Lâminas Icarus / Linius & Grelha Acústica",
        en: "Icarus / Linius Louvres & Acoustic Grille",
        fr: "Brise-Soleil Icarus / Linius & Grille Acoustique"
      },
      badge: "EN AW-6063 T66",
      dimA: { label: { pt: "2. Largura do vão de fachada", en: "2. Facade span width", fr: "2. Largeur de travée" }, min: 1000, max: 6000, step: 200, val: 2400, unit: "mm" },
      dimB: { label: { pt: "3. Inclinação das lâminas", en: "3. Louvre blade pitch", fr: "3. Inclinaison des lames" }, min: 0, max: 45, step: 15, val: 30, unit: "°" },
      norm: "Alumínio extrudido EN AW-6063 T66 · Atenuação acústica Sonovent até 42–51 dB(A)"
    },
    alumat: {
      tag: "ALUMAT® · SOLEIRA MAGNÉTICA COTA 0 MM",
      title: {
        pt: "Soleira Magnética Dupla sem Ressalto (PMR)",
        en: "Zero-Threshold Dual Magnetic Door Sill",
        fr: "Seuil Magnétique Double à Ressaut Nul (PMR)"
      },
      badge: "Cota 0 mm · Classe 9A",
      dimA: { label: { pt: "2. Largura útil de passagem", en: "2. Clear door opening width", fr: "2. Largeur de passage porte" }, min: 800, max: 3000, step: 100, val: 1200, unit: "mm" },
      dimB: { label: { pt: "3. Espessura da folha da porta", en: "3. Door leaf thickness", fr: "3. Épaisseur de l'ouvrant" }, min: 40, max: 90, step: 10, val: 60, unit: "mm" },
      norm: "Acessibilidade integral DL n.º 163/2006 (0 mm) · Estanquidade à chuva batida Classe 9A (EN 12208)"
    },
    porsa: {
      tag: "ALUPLASTO | PORSA® · NÓ MODULAR",
      title: {
        pt: "Vitrine Museológica & Estrutura em Alumínio",
        en: "Museum Vitrine & Modular Aluminum Frame",
        fr: "Vitrine Muséale & Structure Modulaire Aluminium"
      },
      badge: "Perfil 25×25 mm",
      dimA: { label: { pt: "2. Comprimento do módulo", en: "2. Vitrine module length", fr: "2. Longueur du module" }, min: 600, max: 2400, step: 100, val: 1400, unit: "mm" },
      dimB: { label: { pt: "3. Altura total da vitrine", en: "3. Total vitrine height", fr: "3. Hauteur totale vitrine" }, min: 900, max: 2200, step: 100, val: 1900, unit: "mm" },
      norm: "Perfis quadrados anodizados c/ conetores internos ocultos e calha para vidro laminado/temperado"
    },
    basmat: {
      tag: "BASMAT® · CAIXA DE PAVIMENTO EMBUTIDA",
      title: {
        pt: "Tapete Técnico Estrutural & Remates Metálicos",
        en: "Recessed Aluminum Matwell & Metal Trim",
        fr: "Tapis Technique Encastré & Profilés Laiton/Alu"
      },
      badge: "Tráfego Intenso",
      dimA: { label: { pt: "2. Largura da entrada", en: "2. Entrance matwell width", fr: "2. Largeur du tapis d'entrée" }, min: 900, max: 4000, step: 100, val: 1800, unit: "mm" },
      dimB: { label: { pt: "3. Altura de encastre na caixa", en: "3. Floor recess depth", fr: "3. Profondeur d'encastrement" }, min: 12, max: 22, step: 5, val: 17, unit: "mm" },
      norm: "Perfis de alumínio anodizado c/ drenagem inferior e aro perimetral de remate nivelado"
    }
  };

  let state = {
    lang: "pt",
    sysKey: "renson",
    valA: 2400,
    valB: 30,
    finish: "Anodizado Natural Prata (E6/EV1)",
    branch: "porto",
    studio: "",
    city: ""
  };

  const langBtns = document.querySelectorAll(".lang-btn");
  const familyTabs = document.querySelectorAll(".family-tab");
  const sliderA = document.getElementById("dim-width");
  const sliderB = document.getElementById("dim-param");
  const lblA = document.getElementById("lbl-dim-a");
  const lblB = document.getElementById("lbl-dim-b");
  const outA = document.getElementById("out-dim-a");
  const outB = document.getElementById("out-dim-b");
  const finishChips = document.querySelectorAll(".finish-chip");
  const branchBtns = document.querySelectorAll(".branch-btn");
  const studioInput = document.getElementById("spec-studio");
  const cityInput = document.getElementById("spec-city");

  const drawTag = document.getElementById("draw-tag");
  const drawTitle = document.getElementById("draw-title");
  const drawBadge = document.getElementById("draw-badge");
  const detailSvg = document.getElementById("detail-svg");
  const metricPerf = document.getElementById("metric-perf");
  const metricNorm = document.getElementById("metric-norm");
  const metricDesk = document.getElementById("metric-desk");
  const dispatchPreview = document.getElementById("dispatch-preview");
  const mailBtn = document.getElementById("mail-quote-btn");
  const phoneBtn = document.getElementById("phone-branch-btn");

  function drawSectionSvg() {
    const ink = "#191B18";
    const accent = "#1F5447";
    const brass = "#8A6421";
    const muted = "#4A5049";
    const line = "#B3BAB0";

    if (state.sysKey === "renson") {
      const angle = state.valB;
      let blades = "";
      for (let i = 0; i < 4; i++) {
        const cy = 76 + i * 44;
        blades += `
          <g transform="translate(250, ${cy}) rotate(${-angle})">
            <ellipse cx="0" cy="0" rx="64" ry="10" fill="#DFEAE6" stroke="${accent}" stroke-width="2.2"/>
            <line x1="-48" y1="0" x2="48" y2="0" stroke="${accent}" stroke-width="1.2"/>
          </g>
          <circle cx="250" cy="${cy}" r="3.5" fill="${ink}"/>
        `;
      }
      detailSvg.innerHTML = `
        <rect x="10" y="10" width="540" height="256" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
        <text x="26" y="32" fill="${ink}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">CORTE VERTICAL · LÂMINAS EXTRUDIDAS RENSON ICARUS (${angle}°)</text>
        <!-- Mullion vertical carrier -->
        <rect x="242" y="48" width="16" height="196" rx="2" fill="#E6E8E3" stroke="${ink}" stroke-width="1.5"/>
        <!-- Glazing behind -->
        <rect x="372" y="48" width="14" height="196" fill="#DCE9EE" stroke="${accent}" stroke-width="1.4"/>
        <text x="400" y="146" fill="${muted}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="600">CAIXILHARIA</text>
        <text x="400" y="162" fill="${muted}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="600">&amp; SONOVENT</text>
        ${blades}
        <!-- Solar rays -->
        <line x1="56" y1="56" x2="170" y2="108" stroke="${brass}" stroke-width="1.6" stroke-dasharray="5 3"/>
        <line x1="56" y1="102" x2="170" y2="154" stroke="${brass}" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="42" y="48" fill="${brass}" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">RADIAÇÃO SOLAR</text>
        <text x="26" y="252" fill="${accent}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">VÃO: ${state.valA} MM · ${state.finish.toUpperCase()}</text>
      `;
      return;
    }

    if (state.sysKey === "alumat") {
      detailSvg.innerHTML = `
        <rect x="10" y="10" width="540" height="256" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
        <text x="26" y="32" fill="${ink}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">CORTE DE SOLEIRA · ALUMAT COTA ZERO (0 MM SEM RESSALTO)</text>
        <!-- Exterior & Interior flush floor -->
        <rect x="34" y="182" width="176" height="44" fill="#E6E8E3" stroke="${ink}" stroke-width="1.3"/>
        <text x="122" y="208" text-anchor="middle" fill="${muted}" font-size="10.5" font-weight="700">EXTERIOR (COTA 0,00)</text>
        <rect x="350" y="182" width="176" height="44" fill="#F5EFE2" stroke="${ink}" stroke-width="1.3"/>
        <text x="438" y="208" text-anchor="middle" fill="${muted}" font-size="10.5" font-weight="700">INTERIOR (COTA 0,00)</text>
        <!-- Recessed Alumat magnetic aluminum housing -->
        <rect x="210" y="182" width="140" height="48" fill="#DFEAE6" stroke="${accent}" stroke-width="2"/>
        <rect x="242" y="176" width="28" height="14" rx="2" fill="${brass}"/>
        <rect x="290" y="176" width="28" height="14" rx="2" fill="${brass}"/>
        <!-- Door leaf above -->
        <rect x="234" y="54" width="92" height="120" rx="3" fill="#F2F3F0" stroke="${ink}" stroke-width="2"/>
        <text x="280" y="114" text-anchor="middle" fill="${ink}" font-size="11" font-weight="700">FOLHA ${state.valB} MM</text>
        <text x="280" y="132" text-anchor="middle" fill="${accent}" font-size="9.5" font-weight="700">ÍMANES DUPLOS</text>
        <text x="280" y="252" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700">PASSAGEM LIVRE: ${state.valA} MM · DRENAGEM INTEGRADA CLASSE 9A</text>
      `;
      return;
    }

    if (state.sysKey === "porsa") {
      detailSvg.innerHTML = `
        <rect x="10" y="10" width="540" height="256" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
        <text x="26" y="32" fill="${ink}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">ELEVAÇÃO ISOMÉTRICA · VITRINE MODULAR ALUPLASTO | PORSA 25×25 MM</text>
        <!-- Modular vitrine frame -->
        <rect x="150" y="52" width="260" height="172" fill="#F7FAF9" stroke="${ink}" stroke-width="3"/>
        <line x1="150" y1="162" x2="410" y2="162" stroke="${ink}" stroke-width="3"/>
        <rect x="158" y="60" width="244" height="96" fill="#E5EFF2" opacity="0.65" stroke="${accent}" stroke-width="1.2"/>
        <!-- Corner internal friction connectors -->
        <rect x="146" y="48" width="10" height="10" fill="${brass}"/>
        <rect x="404" y="48" width="10" height="10" fill="${brass}"/>
        <rect x="146" y="157" width="10" height="10" fill="${brass}"/>
        <rect x="404" y="157" width="10" height="10" fill="${brass}"/>
        <text x="280" y="112" text-anchor="middle" fill="${ink}" font-size="11" font-weight="700">CÂMARA EXPOSITIVA EM VIDRO</text>
        <text x="280" y="196" text-anchor="middle" fill="${muted}" font-size="10.5" font-weight="600">BASE TÉCNICA / ILUMINAÇÃO &amp; FECHADURA</text>
        <text x="280" y="250" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700">MÓDULO: ${state.valA} × ${state.valB} MM · CONETORES OCULTOS PORSA</text>
      `;
      return;
    }

    // basmat
    let rails = "";
    for (let i = 0; i < 8; i++) {
      const rx = 104 + i * 46;
      rails += `
        <rect x="${rx}" y="140" width="34" height="32" rx="2" fill="#D5DBD2" stroke="${ink}" stroke-width="1.4"/>
        <rect x="${rx + 4}" y="132" width="26" height="10" rx="2" fill="${accent}"/>
      `;
    }
    detailSvg.innerHTML = `
      <rect x="10" y="10" width="540" height="256" rx="6" fill="#FFFFFF" stroke="${line}" stroke-width="1.4"/>
      <text x="26" y="32" fill="${ink}" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">CORTE DE CAIXA DE PAVIMENTO · TAPETE TÉCNICO BASMAT (${state.valB} MM)</text>
      <!-- Recessed concrete well + brass/aluminum edge frame -->
      <path d="M 44 132 L 94 132 L 94 176 L 466 176 L 466 132 L 516 132 L 516 208 L 44 208 Z" fill="#E6E8E3" stroke="${ink}" stroke-width="1.5"/>
      <rect x="88" y="128" width="6" height="48" fill="${brass}"/>
      <rect x="466" y="128" width="6" height="48" fill="${brass}"/>
      ${rails}
      <text x="280" y="232" text-anchor="middle" fill="${muted}" font-size="10.5" font-weight="700">ARO PERIMETRAL NIVELADO + CANAIS DE RETENÇÃO DE SUJIDADE</text>
      <text x="280" y="252" text-anchor="middle" fill="${accent}" font-size="10.5" font-weight="700">LARGURA: ${state.valA} MM · ALTURA DE ENCASTRE: ${state.valB} MM</text>
    `;
  }

  function applyLanguage() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === "pt" ? "pt-PT" : state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    langBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.lang === state.lang));
  }

  function updateSpecifier() {
    const sys = SYSTEMS[state.sysKey];
    lblA.textContent = sys.dimA.label[state.lang];
    lblB.textContent = sys.dimB.label[state.lang];
    outA.textContent = `${state.valA} ${sys.dimA.unit}`;
    outB.textContent = `${state.valB}${sys.dimB.unit === "°" ? "°" : " " + sys.dimB.unit}`;

    drawTag.textContent = sys.tag;
    drawTitle.textContent = sys.title[state.lang];
    drawBadge.textContent = sys.badge;

    familyTabs.forEach((b) => {
      const active = b.dataset.sys === state.sysKey;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (state.sysKey === "renson") {
      const shadePct = state.valB === 0 ? 48 : state.valB === 15 ? 64 : state.valB === 30 ? 78 : 91;
      metricPerf.textContent = `Vão ${state.valA} mm · Inclinação ${state.valB}° · Fator de sombreamento solar direto ~${shadePct}%`;
    } else if (state.sysKey === "alumat") {
      metricPerf.textContent = `Passagem útil ${state.valA} mm · Folha de ${state.valB} mm · Ressalto no pavimento: 0,0 mm`;
    } else if (state.sysKey === "porsa") {
      metricPerf.textContent = `Módulo ${state.valA} × ${state.valB} mm · Estrutura autoportante em alumínio anodizado`;
    } else {
      metricPerf.textContent = `Largura ${state.valA} mm · Altura de caixa ${state.valB} mm · Tráfego comercial/público intenso`;
    }

    metricNorm.textContent = `${sys.norm} · ${state.finish}`;

    const isPorto = state.branch === "porto";
    const deskMail = isPorto ? "lojaporto@aluplasto.pt" : "lojalisboa@aluplasto.pt";
    const deskPhone = isPorto ? "+351225090505" : "+351217142604";
    const deskLabel = isPorto
      ? "Sede & Armazém Porto (Rua do Paraíso, 303–311) · aluplasto@aluplasto.pt / lojaporto@aluplasto.pt"
      : "Filial Lisboa (Estrada de Benfica, 462-B) · aluplasto@aluplasto.pt / lojalisboa@aluplasto.pt";
    metricDesk.textContent = deskLabel;

    phoneBtn.href = `tel:${deskPhone}`;
    phoneBtn.textContent = isPorto
      ? "Ligar Sede Porto · +351 225 090 505"
      : "Ligar Filial Lisboa · +351 217 142 604";

    drawSectionSvg();

    const studioPart = state.studio.trim() ? ` · Entidade: ${state.studio.trim()}` : "";
    const cityPart = state.city.trim() ? ` · Obra: ${state.city.trim()}` : "";
    const summaryStr = `${sys.title[state.lang]} (${state.valA} ${sys.dimA.unit} / ${state.valB} ${sys.dimB.unit}) · ${state.finish} · ${isPorto ? "Delegação Porto" : "Filial Lisboa"}${studioPart}${cityPart}.`;
    dispatchPreview.textContent = summaryStr;

    const subj = `Pedido de Cotação Técnica — ${sys.title.pt} (${state.valA} ${sys.dimA.unit})`;
    const body = [
      `Exmos. Senhores — Aluplasto (${isPorto ? "Sede Porto" : "Filial Lisboa"}),`,
      "",
      "Solicitamos cotação e documentação técnica para apoio a projeto/obra:",
      `- Sistema: ${sys.title.pt}`,
      `- Dimensões / Parâmetros: ${state.valA} ${sys.dimA.unit} | ${state.valB} ${sys.dimB.unit}`,
      `- Acabamento pretendido: ${state.finish}`,
      state.studio.trim() ? `- Atelier / Empresa: ${state.studio.trim()}` : null,
      state.city.trim() ? `- Localização da Obra: ${state.city.trim()}` : null,
      "",
      "Com os melhores cumprimentos,"
    ]
      .filter((x) => x !== null)
      .join("\n");

    mailBtn.href = `mailto:aluplasto@aluplasto.pt,${deskMail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  }

  function selectSystem(key) {
    const sys = SYSTEMS[key];
    if (!sys) return;
    state.sysKey = key;
    sliderA.min = String(sys.dimA.min);
    sliderA.max = String(sys.dimA.max);
    sliderA.step = String(sys.dimA.step);
    sliderA.value = String(sys.dimA.val);
    state.valA = sys.dimA.val;

    sliderB.min = String(sys.dimB.min);
    sliderB.max = String(sys.dimB.max);
    sliderB.step = String(sys.dimB.step);
    sliderB.value = String(sys.dimB.val);
    state.valB = sys.dimB.val;

    updateSpecifier();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      applyLanguage();
      updateSpecifier();
    });
  });

  familyTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectSystem(btn.dataset.sys);
    });
  });

  sliderA.addEventListener("input", () => {
    state.valA = Number(sliderA.value);
    updateSpecifier();
  });

  sliderB.addEventListener("input", () => {
    state.valB = Number(sliderB.value);
    updateSpecifier();
  });

  finishChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.finish = btn.dataset.finish;
      finishChips.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateSpecifier();
    });
  });

  branchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.branch = btn.dataset.branch;
      branchBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateSpecifier();
    });
  });

  studioInput.addEventListener("input", () => {
    state.studio = studioInput.value;
    updateSpecifier();
  });

  cityInput.addEventListener("input", () => {
    state.city = cityInput.value;
    updateSpecifier();
  });

  applyLanguage();
  selectSystem("renson");
})();
