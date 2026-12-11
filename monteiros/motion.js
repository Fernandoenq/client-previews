/* ==========================================================================
   MONTEIROS GRUPO — THERMAL/ACOUSTIC Uw ENGINE, PT-PT/EN SWITCHER & B2B DESK
   ========================================================================== */
(function () {
  "use strict";

  var lang = "pt";
  var cfg = {
    system: "oscilo",
    material: "aluminio",
    glass: "duplo",
    finish: "antracite",
    widthCm: 160,
    heightCm: 150,
    sashOpen: true
  };

  var I18N = {
    pt: {
      skip: "Saltar para o conteúdo principal",
      nav_3d: "Configurador 3D & Térmico",
      nav_sys: "Perfis & Materiais",
      nav_ind: "Unidades Industriais",
      nav_showroom: "Showroom Porto",
      nav_cta: "Configurar Vão em 3D",
      hero_h1: "Caixilharia Classe A+ e engenharia metálica com 60 anos de fabrico.",
      hero_lead:
        "Fabricante certificado e parceiro oficial Schüco em Portugal. Concebemos, produzimos em Marco de Canaveses e instalamos sistemas em alumínio com rotura de ponte térmica, PVC reforçado a aço e fachadas estruturais.",
      hero_btn_1: "Simular janela em 3D",
      hero_btn_2: "Marcar visita ao Showroom",
      hl_1_dt: "Estatuto IAPMEI",
      hl_2_dt: "Certificação",
      hl_3_dt: "Eficiência energética",
      hl_3_dd: "Classe A+ · Fundo Ambiental",
      plate_title: "Showroom Janelas Eficientes · Porto",
      plate_addr: "Rua da Boavista, 389 · Fábrica em Marco de Canaveses",
      cfg_h2:
        'Configurador técnico 3D e cálculo térmico em tempo real. <span class="muted">Rode o modelo a 360°, teste a cinemática de abertura e compare o desempenho Uw e acústico antes de pedir orçamento.</span>',
      vp_hint: "Arraste para rodar 360° · Corte térmico visível",
      tel_uw: "Transmitância Uw",
      tel_rw: "Isolamento acústico",
      tel_cls: "Etiqueta energética",
      tel_area: "Área do vão",
      lbl_sys: "1. Sistema de abertura",
      sys_osc: "Oscilo-Batente",
      sys_cor: "Correr Minimalista",
      sys_fix: "Fixo / Fachada",
      lbl_mat: "2. Material do perfil",
      mat_alu: "Alumínio RPT (Schüco)",
      mat_pvc: "PVC + Aço Galv.",
      mat_aco: "Aço Arquitetónico",
      lbl_glass: "3. Unidade de vidro isolante",
      gl_dup: "Duplo ATR Baixo Emissivo",
      gl_tri: "Triplo Acústico Laminado",
      lbl_ral: "4. Acabamento (Termolacagem / Anodização própria)",
      fin_1: "Antracite RAL 7016",
      fin_2: "Alumínio Anodizado",
      fin_3: "Branco RAL 9016",
      fin_4: "Bronze Arquitetónico",
      lbl_w: "Largura",
      lbl_h: "Altura",
      cfg_note:
        "Valores Uw e Rw indicativos conforme combinação perfil/vidro; o estudo higrotérmico definitivo é validado pela equipa de engenharia da Monteiros consoante a zona climática e exposição solar do imóvel.",
      cfg_cta: "Incluir esta configuração no pedido de orçamento →",
      sys_h2:
        'Três matérias-primas fabricadas à medida do projeto. <span class="muted">Combinamos perfis de acordo com a orientação solar, exigência acústica e dimensão estrutural do vão.</span>',
      st_h1: "Critério técnico",
      st_h2: "Alumínio c/ Rotura Térmica",
      st_h3: "PVC Reforçado a Aço",
      st_h4: "Aço Carbono / Inox",
      st_r1_c1: "Desempenho térmico",
      st_r1_c2: "Elevado isolamento por poliamida de corte térmico (sistemas Schüco)",
      st_r1_c3: "Máxima estanquidade natural e baixíssima condutividade térmica",
      st_r1_c4: "Sistemas específicos para reabilitação e corta-fogo",
      st_r2_c1: "Expressão visual",
      st_r2_c2: "Perfis minimalistas de vista reduzida para grandes superfícies de vidro",
      st_r2_c3: "Multicâmara com ampla gama de folheados lisos e imitação madeira",
      st_r2_c4: "Esbeltez industrial clássica e resistência mecânica extrema",
      st_r3_c1: "Estrutura & vãos",
      st_r3_c2: "Grandes vãos de correr, muros-cortina e claraboias estruturais",
      st_r3_c3: "Reforço interno em aço galvanizado anticorrosivo de longa duração",
      st_r3_c4: "Vãos arquitetónicos especiais, fachadas comerciais e património",
      st_r4_c1: "Acabamento",
      st_r4_c2: "Termolacagem qualificada em linha própria (qualquer cor RAL)",
      st_r4_c3: "Baixa manutenção e resistência a ambientes marítimos",
      st_r4_c4: "Pré-tratamento anticorrosivo e lacagem industrial ou inox escovado",
      fund_h3: "Elegibilidade Classe A+ & Fundo Ambiental",
      fund_p:
        "As janelas eficientes Classe A+ fabricadas e instaladas pela Monteiros cumprem os requisitos técnicos exigidos nos programas públicos de apoio a edifícios mais sustentáveis em Portugal.",
      ind_h2:
        'Integração industrial completa dentro do Grupo Monteiros. <span class="muted">Do corte laser CNC e estruturas metálicas à termolacagem própria em Constance, Marco de Canaveses.</span>',
      d1_t: "Polo Industrial · Marco de Canaveses",
      d1_d:
        "Mais de seis décadas de capacidade fabril contínua em Portugal, distinguida consecutivamente pelo IAPMEI com o estatuto PME Líder desde 2009 até 2025.",
      d2_t: "Estruturas Metálicas & Envolventes",
      d2_m: "Engenharia civil",
      d2_d:
        "Desenvolvimento e execução de estruturas metálicas de apoio à construção civil e subestruturas complementares a fachadas e grandes sistemas de caixilharia.",
      d3_t: "Tecnologia Laser 2D & 3D (TRUMPF)",
      d3_m: "Corte sem rebarba",
      d3_d:
        "Corte laser CNC de alta precisão em múltiplas ligas e espessuras metálicas, garantindo tolerâncias rigorosas e tempos de fabrico reduzidos.",
      d4_t: "Termolacagem & Marca M.DETACH",
      d4_d:
        "Pré-tratamento anticorrosivo e pintura eletrostática em pó integrada, além da divisão M.DETACH dedicada a peças metálicas de arquitetura e design de autor.",
      orc_h2:
        'Pedido de orçamentação técnica ou visita ao Showroom do Porto. <span class="muted">A especificação selecionada no configurador 3D é anexada automaticamente ao seu pedido.</span>',
      q_lbl_type: "Tipologia de intervenção",
      qt_1: "Substituição / Reabilitação Classe A+",
      qt_2: "Moradia / Obra Nova",
      qt_3: "Fachada / Estrutura Metálica",
      q_lbl_qty: "Volume estimado do projeto",
      q_lbl_name: "Nome ou Atelier de Arquitetura",
      q_lbl_city: "Concelho da obra",
      btn_send_mail: "Enviar Pedido Técnico por E-mail (monteiros@monteiros.pt)",
      btn_send_wa: "Contacto Direto Showroom Porto (+351 915‑234‑013)",
      f_desc:
        "A inovação e a qualidade como garantia de sustentabilidade. Estruturas metálicas, janelas eficientes Classe A+, tecnologia laser 2D/3D, termolacagem e M.DETACH.",
      f_hq_h: "Sede & Fábrica",
      call_fix: "(Chamada para a rede fixa nacional)",
      f_hours: "Seg–Sex: 08h00–12h30 · 13h30–18h30",
      f_sh_h: "Showroom Porto · Janelas Eficientes",
      call_mob: "(Chamada para a rede móvel nacional)",
      ral_notice:
        "Lei n.º 144/2015 (RAL): Em caso de litígio de consumo, o consumidor pode recorrer ao CICAP — Tribunal Arbitral de Consumo do Porto (cicap.pt) · Livro de Reclamações Eletrónico.",
      mob_cta: "Orçamento"
    },
    en: {
      skip: "Skip to main content",
      nav_3d: "3D & Thermal Configurator",
      nav_sys: "Profiles & Materials",
      nav_ind: "Industrial Plants",
      nav_showroom: "Porto Showroom",
      nav_cta: "Configure in 3D",
      hero_h1: "Class A+ architectural windows and steel engineering built over 60 years.",
      hero_lead:
        "Certified manufacturer and official Schüco Partner in Portugal. Engineered in Marco de Canaveses with thermal-break aluminium, steel-reinforced PVC, and architectural metalwork.",
      hero_btn_1: "Launch 3D window configurator",
      hero_btn_2: "Book Porto Showroom visit",
      hl_1_dt: "IAPMEI Distinction",
      hl_2_dt: "Certification",
      hl_3_dt: "Energy rating",
      hl_3_dd: "Class A+ · Passive Ready",
      plate_title: "Efficient Windows Showroom · Porto",
      plate_addr: "Rua da Boavista, 389 · Plant in Marco de Canaveses",
      cfg_h2:
        'Real-time 3D technical configurator &amp; Uw thermal model. <span class="muted">Orbit 360°, test opening kinematics, and verify Uw &amp; acoustic attenuation before requesting a quote.</span>',
      vp_hint: "Drag to orbit 360° · Thermal break core shown",
      tel_uw: "Uw Transmittance",
      tel_rw: "Acoustic rating",
      tel_cls: "Energy label",
      tel_area: "Glazing area",
      lbl_sys: "1. Opening kinematics",
      sys_osc: "Tilt & Turn",
      sys_cor: "Minimalist Sliding",
      sys_fix: "Fixed / Curtain Wall",
      lbl_mat: "2. Profile material",
      mat_alu: "Thermal-Break Alu (Schüco)",
      mat_pvc: "Steel-Reinforced PVC",
      mat_aco: "Architectural Steel",
      lbl_glass: "3. Insulating glass unit",
      gl_dup: "Double Low-E Argon",
      gl_tri: "Triple Acoustic Laminated",
      lbl_ral: "4. In-house powder coating / anodizing",
      fin_1: "Anthracite RAL 7016",
      fin_2: "Natural Anodized",
      fin_3: "Satin White RAL 9016",
      fin_4: "Architectural Bronze",
      lbl_w: "Width",
      lbl_h: "Height",
      cfg_note:
        "Indicative Uw and Rw benchmarks for selected profile/glazing assembly; final hygrothermal calculations are certified by Monteiros engineering for your project's climate zone.",
      cfg_cta: "Attach this specification to quotation request →",
      sys_h2:
        'Three framing systems engineered per project. <span class="muted">We match profile physics to solar orientation, acoustic load, and structural span.</span>',
      st_h1: "Technical criterion",
      st_h2: "Thermal-Break Aluminium",
      st_h3: "Steel-Reinforced PVC",
      st_h4: "Carbon / Stainless Steel",
      st_r1_c1: "Thermal performance",
      st_r1_c2: "Polyamide thermal-break barrier (official Schüco systems)",
      st_r1_c3: "Superior natural airtightness and ultra-low thermal conductivity",
      st_r1_c4: "Specialized heritage renovation and fire-rated assemblies",
      st_r2_c1: "Sightlines",
      st_r2_c2: "Ultra-slim architectural sightlines maximizing daylight glass area",
      st_r2_c3: "Multi-chamber profiles in matte colours and architectural woodgrains",
      st_r2_c4: "Classic industrial slenderness with extreme structural rigidity",
      st_r3_c1: "Spans & structure",
      st_r3_c2: "Large-span sliding doors, curtain walls, and structural skylights",
      st_r3_c3: "Internal galvanized steel core for long-term dimensional stability",
      st_r3_c4: "Bespoke architectural spans, commercial facades, and listed buildings",
      st_r4_c1: "Surface finish",
      st_r4_c2: "In-house pre-treatment and QUALICOAT powder coating (all RAL)",
      st_r4_c3: "Zero-corrosion marine durability and minimal maintenance",
      st_r4_c4: "Anti-corrosion priming + industrial powder coat or brushed inox",
      fund_h3: "Class A+ Energy Certification",
      fund_p:
        "Monteiros Class A+ window assemblies meet strict European energy-efficiency thresholds for sustainable residential and commercial buildings.",
      ind_h2:
        'Full vertical integration across Grupo Monteiros. <span class="muted">From TRUMPF CNC laser cutting and structural steelwork to in-house powder coating in Marco de Canaveses.</span>',
      d1_t: "Industrial Complex · Marco de Canaveses",
      d1_d:
        "Over six decades of continuous manufacturing in Northern Portugal, recognized by IAPMEI as a PME Líder every year from 2009 through 2025.",
      d2_t: "Structural Steelwork & Facades",
      d2_m: "Civil engineering",
      d2_d:
        "Design, fabrication, and erection of primary steel structures and secondary sub-frames supporting complex glazing envelopes.",
      d3_t: "2D & 3D CNC Laser Cutting (TRUMPF)",
      d3_m: "Burr-free precision",
      d3_d:
        "High-speed fiber and CO2 laser cutting across diverse alloys and thicknesses with tight architectural tolerances.",
      d4_t: "Powder Coating & M.DETACH Brand",
      d4_d:
        "Integrated anti-corrosion pre-treatment and electrostatic powder coating, alongside M.DETACH bespoke architectural metalwork founded in 2013.",
      orc_h2:
        'Request technical quotation or book a Porto Showroom visit. <span class="muted">Your 3D configurator parameters are automatically included below.</span>',
      q_lbl_type: "Project scope",
      qt_1: "Window Replacement / Class A+",
      qt_2: "New Residential Build",
      qt_3: "Curtain Wall / Structural Steel",
      q_lbl_qty: "Estimated project volume",
      q_lbl_name: "Name or Architecture Studio",
      q_lbl_city: "Project municipality",
      btn_send_mail: "Send Technical Request via Email (monteiros@monteiros.pt)",
      btn_send_wa: "Direct Contact · Porto Showroom (+351 915‑234‑013)",
      f_desc:
        "Innovation and quality as a guarantee of sustainability. Structural steel, Class A+ windows, 2D/3D laser technology, powder coating, and M.DETACH.",
      f_hq_h: "Headquarters & Factory",
      call_fix: "(Portuguese national landline rate)",
      f_hours: "Mon–Fri: 08:00–12:30 · 13:30–18:30",
      f_sh_h: "Porto Showroom · Efficient Windows",
      call_mob: "(Portuguese national mobile rate)",
      ral_notice:
        "Law 144/2015 (ADR): Consumer disputes may be submitted to CICAP — Porto Consumer Arbitration Centre (cicap.pt) · Electronic Complaints Book.",
      mob_cta: "Get Quote"
    },
    fr: {
      skip: "Aller au contenu principal",
      nav_3d: "Configurateur 3D & Thermique",
      nav_sys: "Profilés & Matériaux",
      nav_ind: "Unités Industrielles",
      nav_showroom: "Showroom Porto",
      nav_cta: "Configurer en 3D",
      hero_h1: "Menuiseries Classe A+ et ingénierie métallique, 60 ans de fabrication.",
      hero_lead:
        "Fabricant certifié et partenaire officiel Schüco au Portugal. Conception et production à Marco de Canaveses de menuiseries aluminium à rupture de pont thermique, PVC renforcé acier et façades structurelles.",
      hero_btn_1: "Simuler une fenêtre en 3D",
      hero_btn_2: "Visiter le Showroom de Porto",
      hl_1_dt: "Statut IAPMEI",
      hl_2_dt: "Certification",
      hl_3_dt: "Performance énergétique",
      hl_3_dd: "Classe A+ · Haute isolation",
      plate_title: "Showroom Menuiseries Performantes · Porto",
      plate_addr: "Rua da Boavista, 389 · Usine à Marco de Canaveses",
      cfg_h2:
        'Configurateur technique 3D et calcul thermique en temps réel. <span class="muted">Faites pivoter le modèle à 360°, testez l’ouverture et comparez les performances Uw et acoustiques avant votre demande de devis.</span>',
      vp_hint: "Glisser pour pivoter à 360° · Rupture thermique visible",
      tel_uw: "Transmission Uw",
      tel_rw: "Affaiblissement acoustique",
      tel_cls: "Classe énergétique",
      tel_area: "Surface vitrée",
      lbl_sys: "1. Système d’ouverture",
      sys_osc: "Oscillo-Battant",
      sys_cor: "Coulissant Minimaliste",
      sys_fix: "Châssis Fixe / Façade",
      lbl_mat: "2. Matériau du profilé",
      mat_alu: "Alu RPT (Schüco)",
      mat_pvc: "PVC + Acier Galv.",
      mat_aco: "Acier Architectural",
      lbl_glass: "3. Vitrage isolant",
      gl_dup: "Double Bas-Émissif Argon",
      gl_tri: "Triple Acoustique Feuilleté",
      lbl_ral: "4. Finition (Thermolaquage / Anodisation intégrés)",
      fin_1: "Anthracite RAL 7016",
      fin_2: "Aluminium Anodisé",
      fin_3: "Blanc Satiné RAL 9016",
      fin_4: "Bronze Architectural",
      lbl_w: "Largeur",
      lbl_h: "Hauteur",
      cfg_note:
        "Valeurs Uw et Rw indicatives selon l’ensemble profilé/vitrage ; l’étude hygrothermique définitive est validée par le bureau d’études Monteiros selon la zone climatique du projet.",
      cfg_cta: "Joindre cette configuration à la demande de devis →",
      sys_h2:
        'Trois matériaux fabriqués sur mesure pour chaque chantier. <span class="muted">Nous adaptons les profilés selon l’exposition solaire, l’exigence acoustique et la portée structurelle.</span>',
      st_h1: "Critère technique",
      st_h2: "Aluminium Rupture Thermique",
      st_h3: "PVC Renforcé Acier",
      st_h4: "Acier Carbone / Inox",
      st_r1_c1: "Isolation thermique",
      st_r1_c2: "Barrière polyamide haute performance (systèmes officiels Schüco)",
      st_r1_c3: "Étanchéité maximale et très faible conductivité thermique",
      st_r1_c4: "Systèmes dédiés à la réhabilitation et à la protection incendie",
      st_r2_c1: "Finesse visuelle",
      st_r2_c2: "Profilés minimalistes à masse vue réduite pour grands vitrages",
      st_r2_c3: "Profilés multichambres avec large palette de teintes et aspect bois",
      st_r2_c4: "Finesse industrielle classique et rigidité mécanique extrême",
      st_r3_c1: "Structure & portées",
      st_r3_c2: "Baies coulissantes grand format, murs-rideaux et verrières",
      st_r3_c3: "Renfort interne en acier galvanisé anticorrosion longue durée",
      st_r3_c4: "Ouvrages architecturaux spéciaux, façades commerciales et patrimoine",
      st_r4_c1: "Finition de surface",
      st_r4_c2: "Pré-traitement et thermolaquage en ligne propre (nuancier RAL)",
      st_r4_c3: "Entretien minimal et haute tenue en atmosphère saline",
      st_r4_c4: "Protection anticorrosion et laquage industriel ou inox brossé",
      fund_h3: "Certification Énergétique Classe A+",
      fund_p:
        "Les menuiseries Classe A+ fabriquées par Monteiros répondent aux exigences européennes les plus strictes en matière d’efficacité énergétique et de construction durable.",
      ind_h2:
        'Intégration industrielle complète au sein du Groupe Monteiros. <span class="muted">De la découpe laser CNC TRUMPF et charpente métallique jusqu’au thermolaquage intégré à Marco de Canaveses.</span>',
      d1_t: "Pôle Industriel · Marco de Canaveses",
      d1_d:
        "Plus de six décennies de production industrielle au Nord du Portugal, distinguée chaque année par l’IAPMEI avec le statut PME Líder de 2009 à 2025.",
      d2_t: "Charpentes Métalliques & Enveloppes",
      d2_m: "Génie civil",
      d2_d:
        "Étude, fabrication et montage de structures métalliques pour le bâtiment et sous-structures de façades vitrées.",
      d3_t: "Technologie Laser 2D & 3D (TRUMPF)",
      d3_m: "Découpe sans bavure",
      d3_d:
        "Découpe laser CNC haute précision sur divers alliages et épaisseurs métalliques, avec tolérances serrées et délais maîtrisés.",
      d4_t: "Thermolaquage & Marque M.DETACH",
      d4_d:
        "Pré-traitement anticorrosion et peinture poudre électrostatique intégrés, ainsi que la marque M.DETACH dédiée au mobilier et design métallique d’auteur.",
      orc_h2:
        'Demande de chiffrage technique ou visite du Showroom de Porto. <span class="muted">La configuration choisie dans le simulateur 3D est automatiquement jointe à votre demande.</span>',
      q_lbl_type: "Type de projet",
      qt_1: "Rénovation / Menuiseries Classe A+",
      qt_2: "Construction Neuve (Architecture)",
      qt_3: "Mur-Rideau / Charpente Métallique",
      q_lbl_qty: "Volume estimé du lot",
      q_lbl_name: "Nom, Entreprise ou Cabinet d’Architecture",
      q_lbl_city: "Ville / Pays du chantier",
      btn_send_mail: "Envoyer la Demande Technique par E-mail (monteiros@monteiros.pt)",
      btn_send_wa: "Contact Direct Showroom Porto (+351 915‑234‑013)",
      f_desc:
        "L’innovation et la qualité comme garantie de durabilité. Structures métalliques, menuiseries Classe A+, découpe laser 2D/3D, thermolaquage et M.DETACH.",
      f_hq_h: "Siège & Usine",
      call_fix: "(Appel vers le réseau fixe national portugais)",
      f_hours: "Lun–Ven : 08h00–12h30 · 13h30–18h30",
      f_sh_h: "Showroom Porto · Menuiseries",
      call_mob: "(Appel vers le réseau mobile national portugais)",
      ral_notice:
        "Loi portugaise n° 144/2015 (Médiation) : CICAP — Centre d’Arbitrage de Consommation de Porto (cicap.pt) · Livre de Réclamations Électronique.",
      mob_cta: "Devis"
    }
  };

  function updateSashButtonLabel() {
    var btn = document.getElementById("toggle-sash-btn");
    if (!btn) return;
    if (cfg.system === "fixo") {
      btn.disabled = true;
      btn.textContent =
        lang === "pt"
          ? "Vão fixo (sem folha móvel)"
          : lang === "fr"
          ? "Châssis fixe"
          : "Fixed glazing";
    } else {
      btn.disabled = false;
      if (lang === "pt") {
        btn.textContent = cfg.sashOpen ? "Fechar folha 3D" : "Abrir folha 3D";
      } else if (lang === "fr") {
        btn.textContent = cfg.sashOpen ? "Fermer l’ouvrant 3D" : "Ouvrir l’ouvrant 3D";
      } else {
        btn.textContent = cfg.sashOpen ? "Close 3D sash" : "Open 3D sash";
      }
    }
  }

  function computeTelemetry() {
    // Realistic architectural thermal transmittance Uw W/(m²K) & Rw dB
    var baseUw = cfg.material === "pvc" ? 1.12 : cfg.material === "aluminio" ? 1.24 : 1.55;
    if (cfg.glass === "triplo") baseUw -= 0.31;
    if (cfg.system === "fixo") baseUw -= 0.08;
    if (cfg.system === "correr") baseUw += 0.06;
    var uw = Math.max(0.76, baseUw);

    var rw = cfg.glass === "triplo" ? 46 : 41;
    if (cfg.material === "pvc") rw += 1;
    if (cfg.system === "oscilo" || cfg.system === "fixo") rw += 1;

    var area = (cfg.widthCm / 100) * (cfg.heightCm / 100);
    var cls = uw <= 1.3 ? "Classe A+" : "Classe A";
    if (lang === "en") cls = uw <= 1.3 ? "Class A+" : "Class A";

    var useComma = lang === "pt" || lang === "fr";
    var uwStr =
      useComma
        ? uw.toFixed(2).replace(".", ",") + " W/(m²K)"
        : uw.toFixed(2) + " W/(m²K)";
    var areaStr =
      useComma
        ? area.toFixed(2).replace(".", ",") + " m²"
        : area.toFixed(2) + " m²";

    document.getElementById("val-uw").textContent = uwStr;
    document.getElementById("val-rw").textContent = rw + " dB";
    document.getElementById("val-cls").textContent = cls;
    document.getElementById("val-area").textContent = areaStr;
    document.getElementById("w-val").textContent = cfg.widthCm + " cm";
    document.getElementById("h-val").textContent = cfg.heightCm + " cm";

    updateSashButtonLabel();
    updateQuoteSheet(uwStr, rw + " dB", cls);
  }

  function sync3D(patch) {
    if (window.MonteirosWindow3D && window.MonteirosWindow3D.setConfig) {
      window.MonteirosWindow3D.setConfig(patch);
    }
  }

  function updateQuoteSheet(uwStr, rwStr, clsStr) {
    var typeEl = document.querySelector("#q-type .q-chip.is-selected");
    var qtyEl = document.querySelector("#q-qty .q-chip.is-selected");
    var finishEl = document.querySelector("#ctrl-finish .swatch-btn.is-active");
    var nameEl = document.getElementById("q-name");
    var cityEl = document.getElementById("q-city");

    var scope = typeEl
      ? typeEl.getAttribute(lang === "pt" ? "data-val-pt" : "data-val-en")
      : "Caixilharia Classe A+";
    var qty = qtyEl ? qtyEl.getAttribute("data-val") : "5 a 10 vãos";
    var finName = finishEl
      ? finishEl.getAttribute(lang === "pt" ? "data-label-pt" : "data-label-en")
      : "Antracite RAL 7016";

    var sysLabel = {
      oscilo: lang === "pt" ? "Oscilo-Batente" : lang === "fr" ? "Oscillo-Battant" : "Tilt & Turn",
      correr: lang === "pt" ? "Correr Minimalista" : lang === "fr" ? "Coulissant Minimaliste" : "Minimalist Sliding",
      fixo: lang === "pt" ? "Fixo / Fachada" : lang === "fr" ? "Châssis Fixe / Façade" : "Fixed Glazing"
    }[cfg.system];

    var matLabel = {
      aluminio:
        lang === "pt"
          ? "Alumínio c/ Rotura Térmica (Schüco)"
          : lang === "fr"
          ? "Aluminium RPT (Schüco)"
          : "Thermal-Break Aluminium (Schüco)",
      pvc:
        lang === "pt"
          ? "PVC Reforçado a Aço"
          : lang === "fr"
          ? "PVC Renforcé Acier"
          : "Steel-Reinforced PVC",
      aco:
        lang === "pt"
          ? "Aço Arquitetónico"
          : lang === "fr"
          ? "Acier Architectural"
          : "Architectural Steel"
    }[cfg.material];

    var glLabel =
      cfg.glass === "triplo"
        ? lang === "pt"
          ? "Triplo Acústico Laminado"
          : lang === "fr"
          ? "Triple Acoustique Feuilleté"
          : "Triple Acoustic Laminated"
        : lang === "pt"
        ? "Duplo ATR Baixo Emissivo"
        : lang === "fr"
        ? "Double Bas-Émissif Argon"
        : "Double Low-E Argon";

    var client = nameEl && nameEl.value.trim() ? nameEl.value.trim() : "";
    var city = cityEl && cityEl.value.trim() ? cityEl.value.trim() : "";

    var text;
    var subject;
    if (lang === "pt") {
      subject = "Pedido de Orçamento / Especificação 3D — " + scope + (city ? " (" + city + ")" : "");
      text =
        "Bom dia, equipa da Monteiros," +
        (client ? "\nContacto: " + client : "") +
        (city ? " | Local da obra: " + city : "") +
        "\n\nSolicito análise técnica e orçamentação para a seguinte especificação:\n" +
        "• Intervenção: " +
        scope +
        " (" +
        qty +
        ")\n" +
        "• Sistema 3D: " +
        sysLabel +
        " — " +
        matLabel +
        "\n• Vidro & Acabamento: " +
        glLabel +
        " · " +
        finName +
        "\n• Vão de referência: " +
        cfg.widthCm +
        " × " +
        cfg.heightCm +
        " cm (" +
        (uwStr || "1,05 W/m²K") +
        " · " +
        (rwStr || "43 dB") +
        " · " +
        (clsStr || "Classe A+") +
        ")";
    } else if (lang === "fr") {
      subject = "Demande de Devis Technique / Spécification 3D — " + scope + (city ? " (" + city + ")" : "");
      text =
        "Bonjour l’équipe Monteiros," +
        (client ? "\nContact : " + client : "") +
        (city ? " | Chantier : " + city : "") +
        "\n\nMerci de bien vouloir chiffrer la configuration suivante :\n" +
        "• Projet : " +
        scope +
        " (" +
        qty +
        ")\n" +
        "• Système 3D : " +
        sysLabel +
        " — " +
        matLabel +
        "\n• Vitrage & Finition : " +
        glLabel +
        " · " +
        finName +
        "\n• Dimensions de référence : " +
        cfg.widthCm +
        " × " +
        cfg.heightCm +
        " cm (" +
        (uwStr || "1,05 W/m²K") +
        " · " +
        (rwStr || "43 dB") +
        ")";
    } else {
      subject = "Technical Quotation Request — " + scope + (city ? " (" + city + ")" : "");
      text =
        "Hello Monteiros Engineering Team," +
        (client ? "\nContact: " + client : "") +
        (city ? " | Project location: " + city : "") +
        "\n\nPlease provide technical review and pricing for:\n" +
        "• Scope: " +
        scope +
        " (" +
        qty +
        ")\n" +
        "• 3D System: " +
        sysLabel +
        " — " +
        matLabel +
        "\n• Glazing & Finish: " +
        glLabel +
        " · " +
        finName +
        "\n• Reference opening: " +
        cfg.widthCm +
        " × " +
        cfg.heightCm +
        " cm (" +
        (uwStr || "1.05 W/m²K") +
        " · " +
        (rwStr || "43 dB") +
        ")";
    }

    var preview = document.getElementById("quote-live-text");
    var mailBtn = document.getElementById("email-send-btn");
    var waBtn = document.getElementById("wa-send-btn");
    if (preview) preview.textContent = text;
    if (mailBtn) {
      mailBtn.setAttribute(
        "href",
        "mailto:monteiros@monteiros.pt?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(text)
      );
    }
    if (waBtn) {
      waBtn.setAttribute(
        "href",
        "https://wa.me/351915234013?text=" + encodeURIComponent(text)
      );
    }
  }

  // Bind 3D configurator controls
  function bindOptGroup(containerId, attr, stateKey) {
    var box = document.getElementById(containerId);
    if (!box) return;
    box.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute(attr);
        if (!val) return;
        cfg[stateKey] = val;
        if (stateKey === "system") cfg.sashOpen = val !== "fixo";
        box.querySelectorAll("button").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        var patch = {};
        patch[stateKey] = val;
        sync3D(patch);
        computeTelemetry();
      });
    });
  }

  bindOptGroup("ctrl-system", "data-sys", "system");
  bindOptGroup("ctrl-material", "data-mat", "material");
  bindOptGroup("ctrl-glass", "data-glass", "glass");
  bindOptGroup("ctrl-finish", "data-fin", "finish");

  var wSlider = document.getElementById("w-slider");
  var hSlider = document.getElementById("h-slider");
  if (wSlider) {
    wSlider.addEventListener("input", function () {
      cfg.widthCm = parseInt(wSlider.value, 10) || 160;
      sync3D({ widthCm: cfg.widthCm });
      computeTelemetry();
    });
  }
  if (hSlider) {
    hSlider.addEventListener("input", function () {
      cfg.heightCm = parseInt(hSlider.value, 10) || 150;
      sync3D({ heightCm: cfg.heightCm });
      computeTelemetry();
    });
  }

  var toggleSashBtn = document.getElementById("toggle-sash-btn");
  if (toggleSashBtn) {
    toggleSashBtn.addEventListener("click", function () {
      if (window.MonteirosWindow3D && window.MonteirosWindow3D.toggleOpen) {
        cfg.sashOpen = window.MonteirosWindow3D.toggleOpen();
      } else {
        cfg.sashOpen = !cfg.sashOpen;
      }
      updateSashButtonLabel();
    });
  }

  // Industrial divisions interactive ledger
  var indPhoto = document.getElementById("ind-photo");
  document.querySelectorAll("#division-list .div-item").forEach(function (item) {
    var btn = item.querySelector(".div-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var imgSrc = item.getAttribute("data-img");
      document.querySelectorAll("#division-list .div-item").forEach(function (it) {
        var active = it === item;
        it.classList.toggle("is-active", active);
        var b = it.querySelector(".div-btn");
        if (b) b.setAttribute("aria-expanded", active ? "true" : "false");
      });
      if (indPhoto && imgSrc && indPhoto.getAttribute("src") !== imgSrc) {
        indPhoto.classList.add("is-swapping");
        setTimeout(function () {
          indPhoto.setAttribute("src", imgSrc);
          indPhoto.classList.remove("is-swapping");
        }, 130);
      }
    });
  });

  // Quotation form chips & inputs
  ["q-type", "q-qty"].forEach(function (id) {
    var wrap = document.getElementById(id);
    if (!wrap) return;
    wrap.querySelectorAll(".q-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        wrap.querySelectorAll(".q-chip").forEach(function (c) {
          c.classList.toggle("is-selected", c === chip);
        });
        computeTelemetry();
      });
    });
  });

  ["q-name", "q-city"].forEach(function (id) {
    var inp = document.getElementById(id);
    if (inp) inp.addEventListener("input", computeTelemetry);
  });

  // Language switcher PT-PT / EN
  document.querySelectorAll(".lang-bar__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (!next || !I18N[next]) return;
      lang = next;
      document.documentElement.setAttribute(
        "lang",
        lang === "pt" ? "pt-PT" : lang === "fr" ? "fr" : "en"
      );
      document.querySelectorAll(".lang-bar__btn").forEach(function (b) {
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
      computeTelemetry();
    });
  });

  // Smart mobile quick bar
  var mobBar = document.getElementById("mob-bar");
  var heroCtas = document.getElementById("hero-cta-row");
  var orcSec = document.getElementById("orcamento");
  if (mobBar && "IntersectionObserver" in window) {
    var hOn = true;
    var oOn = false;
    var syncMob = function () {
      mobBar.classList.toggle("is-hidden", hOn || oOn);
    };
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.target === heroCtas) hOn = e.isIntersecting;
          if (e.target === orcSec) oOn = e.isIntersecting;
        });
        syncMob();
      },
      { threshold: 0.1 }
    );
    if (heroCtas) io.observe(heroCtas);
    if (orcSec) io.observe(orcSec);
  }

  computeTelemetry();
})();
