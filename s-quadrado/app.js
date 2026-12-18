/* ==========================================================================
   S-Quadrado, Lda. — Dual-View 2D Portal Frame Cross-Section + Structural Bay
   Grid Specifier (Eurocode 3 Pre-Selection · PT-PT | EN · Zero Prices)
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    pt: {
      skip: 'Saltar para o conteúdo principal',
      brand_tag: 'Estruturas Metálicas · Maia',
      nav_works: 'Obras Portugal & França',
      nav_calc: 'Dimensionador 2D',
      nav_plant: 'Parque Fabril Maia',
      nav_quote: 'Caderno & Contacto',
      cta_header: 'Pedir Orçamento',
      hero_h1: 'Estruturas metálicas, pavilhões industriais e fachadas chave na mão desde 1998.',
      hero_lead:
        'Concebemos, fabricamos na Zona Industrial da Maia e montamos em obra naves industriais, silos, passadiços técnicos, escadas metálicas e fachadas cortina Technal para a indústria em Portugal e em França.',
      hero_btn_2d: 'Dimensionar Estrutura em 2D',
      hero_btn_quote: 'Submeter Projeto / Caderno',
      st1_dt: 'Desde 1998',
      st1_dd: 'Mais de 27 anos de fabrico metalomecânico e montagem industrial a partir de Moreira da Maia',
      st2_dt: 'Portugal & França',
      st2_dd: 'Equipas próprias de montagem certificada em estaleiros industriais nacionais e europeus',
      st3_dt: 'CNC, Quinagem & Calandra',
      st3_dd: 'Produção interna de protótipos e pequenas, médias ou grandes séries metálicas',
      st4_dt: 'Aço & Technal',
      st4_dd: 'Serralharia pesada integrada com caixilharia de alumínio e fachadas envidraçadas',
      wk_h2: 'Obras industriais e arquitetónicas executadas pela S-Quadrado.',
      wk_sub: 'Registo real de estruturas pesadas, silos, passadiços e envolventes em alumínio e vidro.',
      fl_all: 'Todas as Obras',
      fl_ind: 'Indústria & Silos',
      fl_arch: 'Fachadas & Coberturas',
      fl_exp: 'Exportação França',
      tag_facade: 'Fachada Estrutural',
      tag_fr: 'Exportação & Montagem',
      tag_arch: 'Estrutura & Envolvente',
      tag_silo: 'Silos & Tremonhas',
      tag_stairs: 'Acessos & Emergência',
      tag_alu: 'Alumínio RPT',
      p2_title: 'Unidade Industrial · França',
      p5_title: 'Torre de Escada Exterior · FERESPE',
      p6_title: 'Coberturas & Caixilharia Technal',
      p1_desc: 'Pilares metálicos tubulares ramificados à medida e fachada cortina envidraçada curva de duplo pé-direito com pala perimetral.',
      p2_desc: 'Fabrico na Maia e montagem em altura de passadiços técnicos galvanizados, guarda-corpos normalizados e escadas de acesso entre naves de betão.',
      p3_desc: 'Grelha metálica autoportante sobre pilares de betão com fachada modular translúcida de grande altura, remates de alumínio e serralharia exterior.',
      p4_desc: 'Conceção, quinagem reforçada por anéis periféricos, contraventamento tubular e montagem em plataforma elevatória para indústria de fundição.',
      p5_desc: 'Estrutura vertical autoportante de quatro patamares com degraus em gradil antiderrapante galvanizado e ancoragem estrutural a fachada industrial.',
      p6_desc: 'Estruturas de cobertura zenital, claraboias motorizadas, janelas e fachadas em perfis de alumínio de rutura térmica de elevada estanquidade.',
      btn_sim_2d: 'Carregar geometria no 2D →',
      c_h2: 'Dimensionador 2D de pórtico metálico, pé-direito e modulação.',
      c_sub: 'Pré-dimensione a geometria do seu pavilhão, mezzanine ou fachada industrial para anexar diretamente ao pedido de orçamento técnico.',
      lbl_struct: 'Sistema estrutural principal',
      st_pav: 'Pavilhão Duas Águas',
      st_crane: 'Nave c/ Ponte Rolante',
      st_mezz: 'Nave + Mezzanine / Passadiço',
      st_fac: 'Estrutura + Fachada Vidro',
      lbl_span: 'Vão livre transversal',
      lbl_len: 'Comprimento longitudinal (módulos 6 m)',
      lbl_eave: 'Pé-direito útil aos beirais',
      lbl_coat: 'Proteção anticorrosiva e revestimento',
      ct_epoxi: 'Decapagem Sa 2½ + Esquema Epóxi C3/C4 + Painel Sandwich',
      ct_galva: 'Galvanização a Quente EN ISO 1461 (Ambientes Húmidos / ETAR)',
      ct_tech: 'Aço Estrutural + Fachada Cortina de Alumínio RPT Technal',
      btn_use_cad: 'Enviar Este Esquema p/ Orçamento',
      btn_dl_svg: 'Descarregar Corte & Planta (.SVG)',
      rd_area: 'Área Coberta',
      rd_frames: 'Modulação',
      rd_ridge: 'Cota de Cumeada',
      rd_prof: 'Perfis Indicativos',
      pl_h2: 'Parque de máquinas próprio na Zona Industrial da Maia.',
      pl_sub: 'Transformação de aço e alumínio a partir de desenhos técnicos do cliente, desde o protótipo à série industrial.',
      m1_h: 'Corte CNC Dupla Cabeça, Quinagem & Guilhotina',
      m1_p: 'Centros de corte informatizados Emmegi, quinadoras e guilhotinas industriais Adira e calandras de perfis e chapas para geometrias curvas de alta precisão.',
      m2_h: 'Soldadura Certificada, ETARs, Hidráulica & Manutenção',
      m2_p: 'Fabrico de cabines de descontaminação, misturadoras, tubagens, estruturas de suporte para ETARs e assistência de manutenção industrial programada.',
      m3_h: 'Engenharia & Montagem Chave na Mão',
      m3_p: 'Preparação técnica em gabinete na Maia, logística própria e montagem segura em obra por equipas especializadas em Portugal e no mercado francês.',
      ct_h2: 'Fale diretamente com o departamento técnico na Maia.',
      ct_sub: 'Envie as dimensões preliminares ou solicite visita técnica à obra para levantamento e orçamentação.',
      hq_title: 'Sede & Unidade Industrial — Moreira da Maia',
      anacom_note: '(Chamada para a rede fixa nacional)',
      lbl_direct_mail: 'E-mail técnico:',
      hr_title: 'Recrutamento Engenharia Civil & Serralharia',
      hr_desc: 'Candidaturas espontâneas e envio de CV para integração na equipa técnica da Maia através de geral@s-quadrado.com.',
      fm_h3: 'Pedido de Orçamento & Estudo Estrutural',
      fm_name: 'Nome / Responsável',
      fm_comp: 'Empresa / Entidade',
      fm_email: 'E-mail profissional',
      fm_phone: 'Telefone / Telemóvel',
      fm_scope: 'Especialidade pretendida',
      op1: 'Pavilhão Industrial / Estrutura Metálica Chave na Mão',
      op2: 'Passadiços, Mezzanines, Escadas ou Silos Industriais',
      op3: 'Fachada Cortina, Cobertura ou Caixilharia Technal',
      op4: 'Fabrico por Desenho (CNC, Quinagem, Calandragem) / ETAR',
      fm_notes: 'Local da obra e especificações técnicas',
      fm_submit: 'Enviar Pedido para geral@s-quadrado.com',
      fm_rgpd:
        'Responsável pelo tratamento: S-Quadrado - Trabalhos em Tensão, Hidráulicos e Serralharia, Lda. (NIPC 504 603 710). Dados tratados exclusivamente para resposta ao seu pedido técnico (RGPD / Lei n.º 58/2019).',
      dn_title: 'Pedido técnico preparado para a S-Quadrado.',
      dn_desc: 'A sua aplicação de e-mail foi aberta com o resumo endereçado a geral@s-quadrado.com. Pode também copiar os dados abaixo.',
      dn_mail: 'Abrir E-mail',
      dn_copy: 'Copiar Resumo',
      ft_company_p:
        'NIPC / NIF: 504 603 710 · Zona Industrial da Maia, Setor IV, Rua Carlos Alberto Taipa Menezes, n.º 50, Lote 57 · 4470-459 Moreira da Maia\nTel.: +351 22 982 6120 (Chamada para a rede fixa nacional — Lei n.º 16/2022 ANACOM) · geral@s-quadrado.com',
      ft_livro: 'Livro de Reclamações Eletrónico (DL 156/2005)',
      ft_ral: 'RAL: CICAP Porto (Lei n.º 144/2015)',
      ft_priv: 'Política de Privacidade (RGPD)',
      ft_cookies: 'Preferências de Cookies (CNPD)',
      btn_close: 'Fechar',
      ck_msg:
        'Utilizamos apenas armazenamento técnico estritamente necessário ao funcionamento do dimensionador 2D. Não ativamos cookies publicitários nem analíticos sem o seu consentimento prévio (CNPD / RGPD Lei n.º 58/2019).',
      ck_rej: 'Rejeitar',
      ck_acc: 'Aceitar'
    },
    en: {
      skip: 'Skip to main content',
      brand_tag: 'Structural Steelwork · Porto',
      nav_works: 'Portugal & France Projects',
      nav_calc: '2D Frame Specifier',
      nav_plant: 'Maia Manufacturing Plant',
      nav_quote: 'RFQ & Contact',
      cta_header: 'Request Quote',
      hero_h1: 'Turnkey structural steelwork, industrial warehouses and curtain walls since 1998.',
      hero_lead:
        'We engineer, fabricate at our Maia Industrial Zone plant (Porto), and erect industrial steel buildings, silos, galvanized technical catwalks, access stairs and Technal curtain-wall facades across Portugal and France.',
      hero_btn_2d: 'Size Steel Frame in 2D',
      hero_btn_quote: 'Submit Drawings / RFQ',
      st1_dt: 'Since 1998',
      st1_dd: 'Over 27 years of heavy steel fabrication and industrial site erection out of Moreira da Maia',
      st2_dt: 'Portugal & France',
      st2_dd: 'In-house certified erection crews operating across Portuguese and French industrial sites',
      st3_dt: 'CNC, Press Brake & Rolling',
      st3_dd: 'In-house prototyping and small, medium or high-volume structural steel production',
      st4_dt: 'Steel & Technal Glazing',
      st4_dd: 'Heavy structural steelwork integrated with thermal-break aluminium facades and skylights',
      wk_h2: 'Industrial and architectural projects delivered by S-Quadrado.',
      wk_sub: 'Completed structural steelwork, foundry silos, catwalks, and architectural glass envelopes.',
      fl_all: 'All Projects',
      fl_ind: 'Industry & Silos',
      fl_arch: 'Facades & Skylights',
      fl_exp: 'France Export',
      tag_facade: 'Structural Facade',
      tag_fr: 'France Site Erection',
      tag_arch: 'Steel & Envelope',
      tag_silo: 'Silos & Hoppers',
      tag_stairs: 'Industrial Access',
      tag_alu: 'Thermal Aluminium',
      p2_title: 'Industrial Plant · France',
      p5_title: '4-Storey Exterior Stair Tower · FERESPE',
      p6_title: 'Skylights & Technal Curtain Walls',
      p1_desc: 'Custom tree-branch tubular steel columns supporting a double-height curved glazed curtain wall with cantilevered perimeter soffit.',
      p2_desc: 'Fabricated in Maia and erected at height in France: galvanized steel catwalks, safety handrails, and access stairs spanning concrete bays.',
      p3_desc: 'Self-supporting structural steel cage on concrete pilotis clad in translucent cellular panels with precision aluminium trims.',
      p4_desc: 'Engineered bolted steel silo hopper with peripheral stiffening rings and tubular X-bracing erected for FERESPE foundry.',
      p5_desc: 'Four-flight galvanized industrial access and emergency stair tower with anti-slip grating treads anchored to plant facade.',
      p6_desc: 'Structural glazed roofs, motorised skylights, and high-performance Technal thermal-break aluminium facades.',
      btn_sim_2d: 'Load geometry in 2D →',
      c_h2: '2D portal-frame cross-section & structural bay specifier.',
      c_sub: 'Configure clear span, eave height, and 6 m bay modulation for your warehouse, mezzanine or facade RFQ.',
      lbl_struct: 'Primary structural system',
      st_pav: 'Dual-Pitch Portal Warehouse',
      st_crane: 'Crane-Bay Industrial Hall',
      st_mezz: 'Hall + Mezzanine / Catwalk',
      st_fac: 'Architectural Steel + Glass',
      lbl_span: 'Transverse clear span',
      lbl_len: 'Total building length (6 m bays)',
      lbl_eave: 'Clear eave height',
      lbl_coat: 'Corrosion protection & envelope',
      ct_epoxi: 'Sa 2½ Shot-Blast + C3/C4 Epoxy Primer + Insulated Sandwich Panels',
      ct_galva: 'Hot-Dip Galvanized EN ISO 1461 (Humid / Wastewater / France Export)',
      ct_tech: 'Structural Steel + Technal Thermal-Break Glazed Curtain Wall',
      btn_use_cad: 'Attach 2D Spec to RFQ Form',
      btn_dl_svg: 'Download Section & Plan (.SVG)',
      rd_area: 'Gross Footprint',
      rd_frames: 'Bay Modulation',
      rd_ridge: 'Apex Ridge Height',
      rd_prof: 'Indicative Sections',
      pl_h2: 'In-house CNC and steel-forming plant in Maia Industrial Zone.',
      pl_sub: 'Direct execution from client CAD drawings—from single custom prototypes to serial production.',
      m1_h: 'Dual-Head CNC Sawing, Press Brakes & Plate Rolling',
      m1_p: 'Computerised Emmegi twin-head machining centres, Adira hydraulic shears and press brakes, and section/plate rollers for curved steelwork.',
      m2_h: 'Certified Welding, WWTPs, Hydraulics & Maintenance',
      m2_p: 'Fabrication of decontamination cabins, industrial mixers, process piping, wastewater plant steelwork, and scheduled factory maintenance.',
      m3_h: 'Turnkey Engineering & European Site Erection',
      m3_p: 'Shop-drawing preparation in Maia, dedicated transport logistics, and certified site erection teams across Portugal and France.',
      ct_h2: 'Speak directly with our engineering desk in Maia.',
      ct_sub: 'Submit preliminary dimensions or book an on-site industrial survey.',
      hq_title: 'Headquarters & Plant — Moreira da Maia (Porto)',
      anacom_note: '(Call to Portuguese national fixed network)',
      lbl_direct_mail: 'Engineering desk:',
      hr_title: 'Civil Engineering & Steelwork Careers',
      hr_desc: 'Send your CV to join our Maia engineering and fabrication team at geral@s-quadrado.com.',
      fm_h3: 'Request Structural Quotation & Technical Study',
      fm_name: 'Contact name',
      fm_comp: 'Company / Organisation',
      fm_email: 'Work email',
      fm_phone: 'Phone / Mobile',
      fm_scope: 'Required discipline',
      op1: 'Turnkey Industrial Steel Warehouse / Portal Building',
      op2: 'Industrial Catwalks, Mezzanines, Stairs or Silos',
      op3: 'Technal Curtain Wall, Glazed Roof or Aluminium Joinery',
      op4: 'Build-to-Print Fabrication (CNC, Bending, Rolling) / WWTP',
      fm_notes: 'Project location (Portugal / France) & technical specs',
      fm_submit: 'Send RFQ to geral@s-quadrado.com',
      fm_rgpd:
        'Data Controller: S-Quadrado - Trabalhos em Tensão, Hidráulicos e Serralharia, Lda. (Tax ID / NIPC 504 603 710). Processed exclusively to handle your technical inquiry under EU GDPR.',
      dn_title: 'Technical RFQ prepared for S-Quadrado.',
      dn_desc: 'Your email client has opened addressed to geral@s-quadrado.com. You may also copy the summary below.',
      dn_mail: 'Open Email App',
      dn_copy: 'Copy Summary',
      ft_company_p:
        'Tax ID (NIPC): 504 603 710 · Zona Industrial da Maia, Setor IV, Rua Carlos Alberto Taipa Menezes, 50, Lote 57 · 4470-459 Moreira da Maia, Portugal\nTel.: +351 22 982 6120 (Portuguese national fixed network) · geral@s-quadrado.com',
      ft_livro: 'Electronic Complaints Book (DL 156/2005)',
      ft_ral: 'ADR Entity: CICAP Porto (Law 144/2015)',
      ft_priv: 'Privacy Policy (GDPR)',
      ft_cookies: 'Cookie Preferences (CNPD)',
      btn_close: 'Close',
      ck_msg:
        'We only use strictly necessary technical storage for the 2D structural specifier. No advertising or analytics cookies run without your prior consent (CNPD / EU GDPR).',
      ck_rej: 'Reject',
      ck_acc: 'Accept'
    }
  };

  const LEGAL_DRAWER = {
    pt: {
      ral:
        'RESOLUÇÃO ALTERNATIVA DE LITÍGIOS (Lei n.º 144/2015): Em caso de litígio de consumo, o consumidor pode recorrer ao CICAP — Centro de Informação de Consumo e Arbitragem do Porto (Rua Damião de Góis, 31, Loja 6, 4050-225 Porto · www.cicap.pt). Mais informações no Portal do Consumidor (www.consumidor.gov.pt).',
      rgpd:
        'POLÍTICA DE PRIVACIDADE (RGPD UE 2016/679 e Lei n.º 58/2019): Responsável: S-Quadrado - Trabalhos em Tensão, Hidráulicos e Serralharia, Lda. (NIPC 504 603 710), com sede na Z.I. da Maia, Setor IV, Lote 57, 4470-459 Moreira da Maia. Os dados submetidos destinam-se exclusivamente à elaboração de propostas técnicas e orçamentos, podendo exercer os direitos de acesso, retificação ou apagamento através de geral@s-quadrado.com.'
    },
    en: {
      ral:
        'ALTERNATIVE DISPUTE RESOLUTION (Portuguese Law 144/2015): Applicable consumer disputes may be referred to CICAP — Porto Consumer Information and Arbitration Centre (Rua Damião de Góis, 31, Loja 6, 4050-225 Porto · www.cicap.pt).',
      rgpd:
        'PRIVACY POLICY (EU GDPR 2016/679 & Portuguese Law 58/2019): Controller: S-Quadrado - Trabalhos em Tensão, Hidráulicos e Serralharia, Lda. (NIPC 504 603 710), Moreira da Maia, Portugal. Submitted project data is used solely to prepare engineering quotations. Contact geral@s-quadrado.com to exercise data rights.'
    }
  };

  const state = {
    lang: 'pt',
    struct: 'pavilhao', // pavilhao | ponte | mezzanine | fachada
    spanM: 20,
    lenM: 48,
    eaveM: 7.5,
    coat: 'epoxi',
    refName: 'S-QUADRADO · MAIA'
  };

  const elSvg = document.getElementById('steel-cad-svg');
  const inpSpan = document.getElementById('inp-span');
  const inpLen = document.getElementById('inp-len');
  const inpEave = document.getElementById('inp-eave');
  const outSpan = document.getElementById('out-span');
  const outLen = document.getElementById('out-len');
  const outEave = document.getElementById('out-eave');
  const cadTitle = document.getElementById('cad-title');
  const cadRef = document.getElementById('cad-ref');
  const ec3Title = document.getElementById('ec3-title');
  const ec3Desc = document.getElementById('ec3-desc');
  const rdArea = document.getElementById('rd-area');
  const rdFrames = document.getElementById('rd-frames');
  const rdRidge = document.getElementById('rd-ridge');
  const rdProf = document.getElementById('rd-prof');

  function fmtNum(val, dec = 1) {
    const s = val.toFixed(dec);
    return state.lang === 'en' ? s : s.replace('.', ',');
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'pt-PT';
    document.documentElement.setAttribute('data-lang', state.lang);

    document.querySelectorAll('.lang-pill').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.setLang === state.lang);
    });

    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const k = node.getAttribute('data-i18n');
      if (!dict[k]) return;
      if (k === 'ft_company_p') {
        node.innerHTML = dict[k].replace(/\n/g, '<br />');
      } else {
        node.textContent = dict[k];
      }
    });

    const qNotes = document.getElementById('q-notes');
    if (qNotes && !qNotes.dataset.prefilled) {
      qNotes.placeholder =
        state.lang === 'en'
          ? 'Site municipality/country (Portugal or France), approximate dimensions, or tender reference.'
          : 'Indique concelho/país da obra, medidas aproximadas ou referências do caderno de encargos.';
    }

    renderCad();
  }

  function computeSteel() {
    const isEn = state.lang === 'en';
    const areaSqM = state.spanM * state.lenM;
    const bays = Math.round(state.lenM / 6);
    const frames = bays + 1;
    const slope = state.struct === 'fachada' ? 0.05 : 0.14; // 5% slight pitch vs 14% dual-slope roof
    const ridgeM = state.eaveM + (state.spanM / 2) * slope;

    // Indicative Eurocode 3 steel section pre-selection by span & crane/mezzanine load
    let rafter = 'IPE 300';
    let col = 'HEB 200';
    if (state.spanM <= 16) {
      rafter = 'IPE 300';
      col = state.struct === 'ponte' ? 'HEB 240' : 'IPE 330';
    } else if (state.spanM <= 22) {
      rafter = 'IPE 360';
      col = state.struct === 'ponte' ? 'HEB 280' : 'HEB 220';
    } else if (state.spanM <= 28) {
      rafter = 'IPE 450';
      col = state.struct === 'ponte' ? 'HEB 320' : 'HEB 260';
    } else {
      rafter = 'IPE 500';
      col = state.struct === 'ponte' ? 'HEB 360' : 'HEB 300';
    }

    const structLabel = {
      pavilhao: isEn ? 'DUAL-PITCH PORTAL' : 'PAVILHÃO DUAS ÁGUAS',
      ponte: isEn ? 'CRANE-BAY HALL' : 'NAVE C/ PONTE ROLANTE',
      mezzanine: isEn ? 'HALL + MEZZANINE' : 'NAVE + MEZZANINE',
      fachada: isEn ? 'STEEL + CURTAIN WALL' : 'ESTRUTURA + FACHADA'
    }[state.struct];

    const coatShort = {
      epoxi: isEn ? 'Sa 2½ + Epoxy C3/C4' : 'Sa 2½ + Epóxi C3/C4',
      galva: 'HDG EN ISO 1461',
      technal: 'Aço + Technal RPT'
    }[state.coat];

    return { areaSqM, bays, frames, ridgeM, rafter, col, structLabel, coatShort };
  }

  function renderCad() {
    const isEn = state.lang === 'en';
    const st = computeSteel();

    if (outSpan) outSpan.textContent = `${state.spanM} m`;
    if (outLen) outLen.textContent = `${state.lenM} m`;
    if (outEave) outEave.textContent = `${fmtNum(state.eaveM, 1)} m`;

    if (cadTitle) {
      cadTitle.textContent = `${isEn ? 'SECTION & BAY PLAN' : 'CORTE & MODULAÇÃO'} · ${st.structLabel} (${state.spanM} × ${state.lenM} m · H ${fmtNum(state.eaveM, 1)} m)`;
    }
    if (cadRef) cadRef.textContent = state.refName.toUpperCase();

    if (rdArea) rdArea.textContent = `${st.areaSqM} m²`;
    if (rdFrames) rdFrames.textContent = isEn ? `${st.frames} frames (6 m)` : `${st.frames} pórticos (6 m)`;
    if (rdRidge) rdRidge.textContent = `${fmtNum(st.ridgeM, 2)} m`;
    if (rdProf) rdProf.textContent = `${st.rafter} / ${st.col}`;

    if (ec3Title && ec3Desc) {
      ec3Title.textContent = isEn
        ? `Eurocode 3 Pre-Sizing · S275JR / S355JR · ${st.coatShort}`
        : `Pré-dimensionamento Eurocódigo 3 · Aço S275JR / S355JR · ${st.coatShort}`;
      ec3Desc.textContent = isEn
        ? `${st.areaSqM} m² covered footprint across ${st.frames} portal frames (${st.bays} × 6.0 m bays) with St. Andrew wind X-bracing.`
        : `${st.areaSqM} m² de área coberta distribuídos por ${st.frames} pórticos (${st.bays} tramos de 6,0 m) com contraventamento em cruz de S. André.`;
    }

    drawDualSteelSvg(st, isEn);
  }

  function drawDualSteelSvg(st, isEn) {
    if (!elSvg) return;

    // ----------------------------------------------------------------------
    // TOP VIEWPORT (y: 36..248): TRANSVERSE PORTAL CROSS-SECTION ELEVATION
    // ----------------------------------------------------------------------
    const tSpan = (state.spanM - 12) / (36 - 12);
    const secW = Math.round(310 + tSpan * 240); // 310..550 px
    const sx0 = Math.round(380 - secW / 2);
    const sx1 = sx0 + secW;
    const slabY = 216;

    const tEave = (state.eaveM - 5.5) / (11.5 - 5.5);
    const eavePx = Math.round(78 + tEave * 52); // 78..130 px
    const eaveY = slabY - eavePx;
    const apexRisePx = state.struct === 'fachada' ? 12 : Math.round(18 + tSpan * 20);
    const apexY = eaveY - apexRisePx;

    // Optional internal elements by structural mode
    let interiorSecSvg = '';
    if (state.struct === 'ponte') {
      const craneY = eaveY + 26;
      interiorSecSvg = `
        <!-- Crane Corbels & Bridge Girder -->
        <polygon points="${sx0 + 4},${craneY} ${sx0 + 22},${craneY} ${sx0 + 4},${craneY + 14}" fill="#C2591B" />
        <polygon points="${sx1 - 4},${craneY} ${sx1 - 22},${craneY} ${sx1 - 4},${craneY + 14}" fill="#C2591B" />
        <line x1="${sx0 + 16}" y1="${craneY - 4}" x2="${sx1 - 16}" y2="${craneY - 4}" stroke="#C2591B" stroke-width="4.5" />
        <rect x="366" y="${craneY - 10}" width="28" height="10" rx="2" fill="#12171C" />
        <line x1="380" y1="${craneY}" x2="380" y2="${craneY + 22}" stroke="#12171C" stroke-width="1.5" />
        <path d="M 376 ${craneY + 22} A 4 4 0 1 0 384 ${craneY + 24}" fill="none" stroke="#C2591B" stroke-width="1.8" />
        <text x="380" y="${craneY + 40}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.2" font-weight="600" fill="#C2591B">${
          isEn ? 'OVERHEAD CRANE GIRDER + CORBELS' : 'VIGA DE ROLAMENTO + CONSOLAS PONTE ROLANTE'
        }</text>`;
    } else if (state.struct === 'mezzanine') {
      const mezzY = Math.round(slabY - eavePx * 0.5);
      const mezzEnd = Math.round(sx0 + secW * 0.62);
      const midColX = Math.round(sx0 + secW * 0.31);
      interiorSecSvg = `
        <!-- Intermediate Industrial Mezzanine / Galvanized Catwalk -->
        <line x1="${sx0 + 4}" y1="${mezzY}" x2="${mezzEnd}" y2="${mezzY}" stroke="#1F4E5F" stroke-width="4.5" />
        <line x1="${midColX}" y1="${mezzY}" x2="${midColX}" y2="${slabY}" stroke="#1F4E5F" stroke-width="3.5" />
        <line x1="${mezzEnd}" y1="${mezzY}" x2="${mezzEnd}" y2="${slabY}" stroke="#1F4E5F" stroke-width="3.5" />
        <!-- Safety Handrail -->
        <line x1="${sx0 + 8}" y1="${mezzY - 12}" x2="${mezzEnd}" y2="${mezzY - 12}" stroke="#D48817" stroke-width="1.5" />
        <line x1="${mezzEnd}" y1="${mezzY - 12}" x2="${mezzEnd}" y2="${mezzY}" stroke="#D48817" stroke-width="1.8" />
        <text x="${Math.round((sx0 + mezzEnd) / 2)}" y="${mezzY - 17}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#1F4E5F">${
          isEn ? 'MEZZANINE & GALVANIZED CATWALK' : 'MEZZANINE & PASSADIÇO TÉCNICO'
        }</text>`;
    } else if (state.struct === 'fachada') {
      // Curtain wall vertical mullions across full elevation
      const mCount = 6;
      let mullions = '';
      for (let i = 1; i < mCount; i++) {
        const mx = Math.round(sx0 + (secW / mCount) * i);
        const topAtM =
          mx <= 380
            ? eaveY - Math.round(((mx - sx0) / (secW / 2)) * apexRisePx)
            : eaveY - Math.round(((sx1 - mx) / (secW / 2)) * apexRisePx);
        mullions += `<line x1="${mx}" y1="${topAtM}" x2="${mx}" y2="${slabY}" stroke="#567C94" stroke-width="1.3" />`;
      }
      const midGlassY = Math.round((eaveY + slabY) / 2);
      interiorSecSvg = `
        <rect x="${sx0 + 4}" y="${eaveY}" width="${secW - 8}" height="${slabY - eaveY}" fill="rgba(130, 178, 208, 0.14)" />
        ${mullions}
        <line x1="${sx0 + 4}" y1="${midGlassY}" x2="${sx1 - 4}" y2="${midGlassY}" stroke="#567C94" stroke-width="1.2" />
        <text x="380" y="${midGlassY - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.2" font-weight="600" fill="#1F4E5F">${
          isEn ? 'TECHNAL THERMAL-BREAK CURTAIN WALL' : 'FACHADA CORTINA TECHNAL RPT'
        }</text>`;
    }

    // ----------------------------------------------------------------------
    // BOTTOM VIEWPORT (y: 274..438): STRUCTURAL BAY MODULATION PLAN (6m BAYS)
    // ----------------------------------------------------------------------
    const tLen = (state.lenM - 24) / (84 - 24);
    const planW = Math.round(350 + tLen * 250); // 350..600 px
    const planH = Math.round(74 + tSpan * 30); // 74..104 px
    const px0 = Math.round(380 - planW / 2);
    const px1 = px0 + planW;
    const py0 = 304;
    const py1 = py0 + planH;
    const bayStep = planW / st.bays;

    let framesPlanSvg = '';
    for (let i = 0; i <= st.bays; i++) {
      const fx = Math.round(px0 + i * bayStep);
      framesPlanSvg += `
        <line x1="${fx}" y1="${py0}" x2="${fx}" y2="${py1}" stroke="#1F4E5F" stroke-width="${i === 0 || i === st.bays ? '2.4' : '1.5'}" />
        <rect x="${fx - 3}" y="${py0 - 3}" width="6" height="6" fill="#12171C" />
        <rect x="${fx - 3}" y="${py1 - 3}" width="6" height="6" fill="#12171C" />`;
    }

    // St. Andrew wind X-bracing in first and last structural bays
    const xb1End = Math.round(px0 + bayStep);
    const xb2Start = Math.round(px1 - bayStep);
    const xBracingSvg = `
      <g stroke="#C2591B" stroke-width="1.2" stroke-dasharray="3,2">
        <line x1="${px0}" y1="${py0}" x2="${xb1End}" y2="${py1}" />
        <line x1="${xb1End}" y1="${py0}" x2="${px0}" y2="${py1}" />
        <line x1="${xb2Start}" y1="${py0}" x2="${px1}" y2="${py1}" />
        <line x1="${px1}" y1="${py0}" x2="${xb2Start}" y2="${py1}" />
      </g>`;

    elSvg.innerHTML = `
      <defs>
        <pattern id="ec3-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E7ECEF" stroke-width="0.8" />
        </pattern>
      </defs>

      <rect width="760" height="470" fill="#F9FAFB" />
      <rect width="760" height="470" fill="url(#ec3-grid)" />

      <!-- Sheet Header1 -->
      <text x="26" y="23" font-family="JetBrains Mono, monospace" font-size="9.8" font-weight="600" fill="#1F4E5F">${
        isEn ? '1. TRANSVERSE PORTAL CROSS-SECTION (EC3)' : '1. CORTE TRANSVERSAL DO PÓRTICO TIPO (EC3)'
      }</text>
      <text x="734" y="23" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.8" font-weight="600" fill="#45505B">${st.rafter} · ${st.col}</text>
      <line x1="26" y1="31" x2="734" y2="31" stroke="#D2DAE1" stroke-width="1" />

      <!-- Concrete Footings & Industrial Slab -->
      <line x1="46" y1="${slabY}" x2="714" y2="${slabY}" stroke="#5A6672" stroke-width="2" />
      <rect x="${sx0 - 14}" y="${slabY}" width="28" height="16" fill="#D5DCE2" stroke="#5A6672" stroke-width="1.3" />
      <rect x="${sx1 - 14}" y="${slabY}" width="28" height="16" fill="#D5DCE2" stroke="#5A6672" stroke-width="1.3" />

      ${interiorSecSvg}

      <!-- Steel Portal Columns, Haunches & Dual-Slope Rafters -->
      <g stroke="#12171C" stroke-width="5.2" stroke-linecap="square" stroke-linejoin="miter" fill="none">
        <path d="M ${sx0} ${slabY} L ${sx0} ${eaveY} L 380 ${apexY} L ${sx1} ${eaveY} L ${sx1} ${slabY}" />
      </g>
      <!-- Eave & Apex Haunches (Esquadros de Reforço) -->
      <polygon points="${sx0 + 2},${eaveY + 18} ${sx0 + 2},${eaveY + 1} ${sx0 + 24},${eaveY - 4}" fill="#1F4E5F" />
      <polygon points="${sx1 - 2},${eaveY + 18} ${sx1 - 2},${eaveY + 1} ${sx1 - 24},${eaveY - 4}" fill="#1F4E5F" />
      <polygon points="362,${apexY + 5} 380,${apexY + 1} 398,${apexY + 5} 380,${apexY + 13}" fill="#1F4E5F" />

      <!-- Cross-Section Dimension Callouts -->
      <g font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#1F4E5F" stroke="#5A6672" stroke-width="1">
        <!-- Span Bottom -->
        <line x1="${sx0}" y1="${slabY + 30}" x2="${sx1}" y2="${slabY + 30}" />
        <line x1="${sx0}" y1="${slabY + 24}" x2="${sx0}" y2="${slabY + 36}" />
        <line x1="${sx1}" y1="${slabY + 24}" x2="${sx1}" y2="${slabY + 36}" />
        <rect x="332" y="${slabY + 21}" width="96" height="16" fill="#F9FAFB" stroke="none" />
        <text x="380" y="${slabY + 34}" text-anchor="middle" stroke="none">${isEn ? 'SPAN ' : 'VÃO '}${state.spanM} m</text>

        <!-- Eave Height Left -->
        <line x1="${sx0 - 26}" y1="${eaveY}" x2="${sx0 - 26}" y2="${slabY}" />
        <line x1="${sx0 - 32}" y1="${eaveY}" x2="${sx0 - 20}" y2="${eaveY}" />
        <line x1="${sx0 - 32}" y1="${slabY}" x2="${sx0 - 20}" y2="${slabY}" />
        <text x="${sx0 - 34}" y="${Math.round((eaveY + slabY) / 2) + 4}" text-anchor="end" stroke="none">${fmtNum(state.eaveM, 1)} m</text>

        <!-- Apex Height Right -->
        <line x1="${sx1 + 26}" y1="${apexY}" x2="${sx1 + 26}" y2="${slabY}" stroke="#C2591B" />
        <line x1="${sx1 + 20}" y1="${apexY}" x2="${sx1 + 32}" y2="${apexY}" stroke="#C2591B" />
        <line x1="${sx1 + 20}" y1="${slabY}" x2="${sx1 + 32}" y2="${slabY}" stroke="#C2591B" />
        <text x="${sx1 + 36}" y="${Math.round((apexY + slabY) / 2) + 4}" fill="#C2591B" stroke="none">${fmtNum(st.ridgeM, 2)} m</text>
      </g>

      <!-- Divider to Bottom Plan -->
      <line x1="26" y1="266" x2="734" y2="266" stroke="#D2DAE1" stroke-width="1" />
      <text x="26" y="285" font-family="JetBrains Mono, monospace" font-size="9.8" font-weight="600" fill="#1F4E5F">${
        isEn
          ? `2. STRUCTURAL ROOF & BAY PLAN (${st.bays} × 6.0 m BAYS = ${state.lenM} m)`
          : `2. PLANTA DE MODULAÇÃO & CONTRAVENTAMENTO (${st.bays} × 6,0 m = ${state.lenM} m)`
      }</text>

      <!-- Plan Footprint -->
      <rect x="${px0}" y="${py0}" width="${planW}" height="${planH}" fill="#FFFFFF" stroke="#12171C" stroke-width="2" />
      <!-- Ridge Centerline -->
      <line x1="${px0 - 10}" y1="${Math.round((py0 + py1) / 2)}" x2="${px1 + 10}" y2="${Math.round((py0 + py1) / 2)}" stroke="#8B98A5" stroke-width="1" stroke-dasharray="6,3" />
      ${xBracingSvg}
      ${framesPlanSvg}

      <!-- Plan Total Length Dimension -->
      <g font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#12171C" stroke="#5A6672" stroke-width="1">
        <line x1="${px0}" y1="${py1 + 22}" x2="${px1}" y2="${py1 + 22}" />
        <line x1="${px0}" y1="${py1 + 16}" x2="${px0}" y2="${py1 + 28}" />
        <line x1="${px1}" y1="${py1 + 16}" x2="${px1}" y2="${py1 + 28}" />
        <rect x="310" y="${py1 + 13}" width="140" height="16" fill="#F9FAFB" stroke="none" />
        <text x="380" y="${py1 + 26}" text-anchor="middle" stroke="none">${state.lenM} m (${st.areaSqM} m²)</text>
      </g>

      <!-- Bottom Engineering Legend -->
      <text x="26" y="456" font-family="JetBrains Mono, monospace" font-size="9" fill="#65727F">${
        isEn
          ? `S-QUADRADO, LDA. · NIPC 504 603 710 · MAIA INDUSTRIAL ZONE · ${st.coatShort.toUpperCase()}`
          : `S-QUADRADO, LDA. · NIPC 504 603 710 · Z.I. DA MAIA · ${st.coatShort.toUpperCase()}`
      }</text>
    `;
  }

  /* ------------------------------------------------------------------------
     INTERACTIONS
     ------------------------------------------------------------------------ */

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.work-item').forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.cat === cat);
      });
    });
  });

  document.querySelectorAll('[data-load-spec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = (btn.dataset.loadSpec || '').split('|');
      if (p.length >= 6) {
        state.struct = p[0];
        state.spanM = Number(p[1]) || 20;
        state.lenM = Number(p[2]) || 48;
        state.eaveM = Number(p[3]) || 7.5;
        state.coat = p[4];
        state.refName = p[5];

        if (inpSpan) inpSpan.value = String(state.spanM);
        if (inpLen) inpLen.value = String(state.lenM);
        if (inpEave) inpEave.value = String(state.eaveM);

        document.querySelectorAll('.struct-btn').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.struct === state.struct)
        );
        document.querySelectorAll('.coat-btn').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.coat === state.coat)
        );

        renderCad();
        const sec = document.getElementById('dimensionador-2d');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('.struct-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.struct = btn.dataset.struct;
      document.querySelectorAll('.struct-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCad();
    });
  });

  if (inpSpan) {
    inpSpan.addEventListener('input', () => {
      state.spanM = Number(inpSpan.value);
      renderCad();
    });
  }
  if (inpLen) {
    inpLen.addEventListener('input', () => {
      state.lenM = Number(inpLen.value);
      renderCad();
    });
  }
  if (inpEave) {
    inpEave.addEventListener('input', () => {
      state.eaveM = Number(inpEave.value);
      renderCad();
    });
  }

  document.querySelectorAll('.coat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.coat = btn.dataset.coat;
      document.querySelectorAll('.coat-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCad();
    });
  });

  // Download standalone 2D SVG CAD sheet
  const btnDlSvg = document.getElementById('btn-dl-svg');
  if (btnDlSvg && elSvg) {
    btnDlSvg.addEventListener('click', () => {
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(elSvg);
      if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
        source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `s-quadrado-portico-2d-${state.spanM}x${state.lenM}m.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  // Send 2D structural study into quote form
  const btnUseCad = document.getElementById('btn-use-cad');
  if (btnUseCad) {
    btnUseCad.addEventListener('click', () => {
      const st = computeSteel();
      const qNotes = document.getElementById('q-notes');
      const isEn = state.lang === 'en';
      if (qNotes) {
        qNotes.dataset.prefilled = '1';
        qNotes.value = isEn
          ? `2D Structural Study: ${st.structLabel} · Clear span ${state.spanM} m × Length ${state.lenM} m (${st.areaSqM} m², ${st.frames} frames @ 6 m) · Eave height ${fmtNum(state.eaveM, 1)} m (ridge ${fmtNum(st.ridgeM, 2)} m) · Pre-sized sections: ${st.rafter} / ${st.col} · Coating: ${st.coatShort}. Site location: `
          : `Estudo Estrutural 2D: ${st.structLabel} · Vão livre ${state.spanM} m × Comprimento ${state.lenM} m (${st.areaSqM} m², ${st.frames} pórticos a 6 m) · Pé-direito ${fmtNum(state.eaveM, 1)} m (cumeada ${fmtNum(st.ridgeM, 2)} m) · Perfis indicativos: ${st.rafter} / ${st.col} · Proteção: ${st.coatShort}. Local da obra: `;
      }
      const target = document.getElementById('orcamento');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const qName = document.getElementById('q-name');
        if (qName) qName.focus();
      }, 450);
    });
  }

  // Quote Form Submission
  const form = document.getElementById('sq-quote-form');
  const fErr = document.getElementById('f-error');
  const fDone = document.getElementById('f-done');
  const dnMail = document.getElementById('dn-mailto');
  const dnCopy = document.getElementById('dn-copy');
  let lastSummary = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isEn = state.lang === 'en';
      const name = (document.getElementById('q-name')?.value || '').trim();
      const comp = (document.getElementById('q-company')?.value || '').trim();
      const email = (document.getElementById('q-email')?.value || '').trim();
      const phone = (document.getElementById('q-phone')?.value || '').trim();
      const scope = document.getElementById('q-scope')?.value || '';
      const notes = (document.getElementById('q-notes')?.value || '').trim();

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (fErr) {
          fErr.hidden = false;
          fErr.textContent = isEn
            ? 'Please enter your name and a valid work email so our Maia engineering desk can reply.'
            : 'Por favor, indique o seu nome e um endereço de e-mail válido para resposta do departamento técnico.';
        }
        return;
      }
      if (fErr) fErr.hidden = true;

      const subject = isEn
        ? `Structural RFQ — ${comp || name} (${state.spanM}x${state.lenM}m)`
        : `Pedido de Orçamento Técnico — ${comp || name} (${state.spanM}x${state.lenM}m)`;

      lastSummary = [
        `Responsável / Contact: ${name}`,
        `Empresa / Company: ${comp || '—'}`,
        `E-mail: ${email}`,
        `Telefone: ${phone || '—'}`,
        `Especialidade: ${scope}`,
        `Especificações: ${notes || `${state.spanM} × ${state.lenM} m · H ${state.eaveM} m`}`
      ].join('\n');

      const href = `mailto:geral@s-quadrado.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastSummary)}`;
      if (dnMail) dnMail.href = href;
      form.hidden = true;
      if (fDone) fDone.hidden = false;
      window.location.href = href;
    });
  }

  if (dnCopy) {
    dnCopy.addEventListener('click', () => {
      if (!lastSummary || !navigator.clipboard) return;
      navigator.clipboard.writeText(lastSummary).then(() => {
        const orig = dnCopy.textContent;
        dnCopy.textContent = state.lang === 'en' ? 'Copied ✓' : 'Copiado ✓';
        setTimeout(() => {
          dnCopy.textContent = orig;
        }, 1800);
      });
    });
  }

  // Legal drawer (RAL CICAP & RGPD)
  const drawer = document.getElementById('ft-drawer');
  const drawerText = document.getElementById('ft-drawer-text');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.legal;
      if (!drawer || !drawerText) return;
      drawerText.textContent = LEGAL_DRAWER[state.lang][k] || '';
      drawer.hidden = false;
      drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  if (btnCloseDrawer && drawer) {
    btnCloseDrawer.addEventListener('click', () => {
      drawer.hidden = true;
    });
  }

  // Symmetric CNPD Cookie Bar
  const cookieBar = document.getElementById('cookie-bar');
  const ckRej = document.getElementById('ck-reject');
  const ckAcc = document.getElementById('ck-accept');
  const btnOpenCookies = document.getElementById('btn-open-cookies');
  const CK_KEY = 'squadrado_cnpd_cookies_v1';

  try {
    if (cookieBar && !localStorage.getItem(CK_KEY)) {
      cookieBar.hidden = false;
    }
  } catch (_) {
    if (cookieBar) cookieBar.hidden = false;
  }

  function saveCk(val) {
    try {
      localStorage.setItem(CK_KEY, val);
    } catch (_) {}
    if (cookieBar) cookieBar.hidden = true;
  }

  if (ckRej) ckRej.addEventListener('click', () => saveCk('rejected'));
  if (ckAcc) ckAcc.addEventListener('click', () => saveCk('accepted'));
  if (btnOpenCookies && cookieBar) {
    btnOpenCookies.addEventListener('click', () => {
      cookieBar.hidden = false;
    });
  }

  renderCad();
})();
