(function () {
  'use strict';

  // Bilingual Dictionary (PT-PT | EN)
  const I18N = {
    pt: {
      skip: 'Saltar para o conteúdo principal',
      hoursTop: 'Seg–Sex 09:00–18:00 · NIPC 507 782 755',
      brandSub: 'Engenharia de Piscinas · Desde 2006',
      navEng: 'Sistemas & Betão',
      navStudio: 'Estúdio 2D Hidráulico',
      navWork: 'Obras em Portugal',
      navEquip: 'Marcas & Requalificação',
      navCta: 'Agendar Visita Técnica',
      heroTitle: 'Arquitetura da Água em Betão Projetado & Bordo Infinito de Norte a Sul.',
      heroLead: 'Há 20 anos a projetar, executar e equipar piscinas à medida a partir de Matosinhos: estruturas monolíticas em betão projetado para encostas do Douro e moradias no Porto, sistemas de caleira transbordante, coberturas submersas e assistência técnica própria.',
      heroBtn1: 'Dimensionar Piscina em 2D (.SVG)',
      heroBtn2: 'Pedir Visita ao Terreno',
      heroCaptionLoc: 'Obra Executada · Pinhão, Vale do Douro',
      heroCaptionSpec: 'Betão projetado armado · Bordo infinito sobre o Rio Douro · Bordadura em travertino',
      fact1K: 'Constituição',
      fact1V: 'Julho de 2006 · 20 Anos',
      fact2K: 'Método Construtivo',
      fact2V: 'Betão Projetado Monolítico',
      fact3K: 'Tecnologia Hidráulica',
      fact3V: 'AstralPool · Zodiac · Maytronics',
      fact4K: 'Sede & Gabinete Técnico',
      fact4V: 'Matosinhos · Grande Porto',
      sysH2: 'Engenharia Estrutural Adaptada à Topografia Real.',
      sysSub: 'Da contenção em encostas de xisto e granito às piscinas interiores climatizadas durante todo o ano.',
      sys1Title: 'Betão Projetado, Bordo Infinito & Caleira',
      sys1Desc: 'Execução monolítica sem juntas frágeis para geometrias livres, consolas elevadas com parede acrílica/vidro, caleira finlandesa 360° e bordos infinitos integrados na paisagem.',
      sys2Title: 'Piscinas Interiores & Climatização Inverter',
      sys2Desc: 'Dimensionamento térmico completo com bombas de calor de alta eficiência, desumidificação dedicada, tratamento automático sem odor a cloro e integração arquitetónica.',
      sys3Title: 'Coberturas Automáticas & Segurança',
      sys3Desc: 'Coberturas de lâminas submersas que reduzem até 75% a evaporação noturna, coberturas telescópicas e vedações em vidro temperado para proteção integral de crianças e animais.',
      stH2: 'Estúdio 2D de Implantação, Transbordo & Hidráulica.',
      stSub: 'Simule planta e corte longitudinal à escala 1:50, valide volume, caudal de filtração e bomba de calor, e descarregue a folha técnica .SVG.',
      stModeLbl: 'Sistema Hidráulico de Transbordo',
      tabInf: 'Bordo Infinito',
      tabCal: 'Caleira 360°',
      tabSkim: 'Skimmer Linha Alta',
      tabInt: 'Interior Aquecida',
      lblLen: 'Comprimento',
      lblWid: 'Largura',
      lblDep: 'Prof. Máxima',
      lblCover: 'Cobertura & Proteção',
      covSub: 'Cobertura Automática Submersa (Caixa Rolos)',
      covTel: 'Cobertura Telescópica Translúcida',
      covGlass: 'Vedação Perimetral em Vidro Temperado',
      covNone: 'Espelho Aberto (Sem Cobertura)',
      lblFinish: 'Acabamento do Vaso',
      finAtl: 'Revestimento Vítreo Azul Atlântico',
      finTrav: 'Pedra / Travertino Areia Natural',
      finXisto: 'Cinza Xisto do Douro (Água Esmeralda)',
      lblBeach: 'Incluir zona de praia submersa (0,35 m) e escada romana em betão',
      mAreaK: 'Plano de Água & Volume',
      mFlowK: 'Filtração (Ciclo 5 h)',
      mTankK: 'Compensação / Retorno',
      mHeatK: 'Bomba de Calor Inverter',
      btnAttach: 'Anexar Estudo ao Pedido de Orçamento',
      btnSvg: 'Descarregar Planta .SVG (1:50)',
      bpNote: 'LEVANTAMENTO TOPOGRÁFICO VALIDADO EM OBRA',
      wkH2: 'Obras Selecionadas em Portugal.',
      wkSub: 'Execuções reais no Grande Porto, Vale do Douro, Minho, Cascais e Alentejo.',
      wfAll: 'Todas',
      wfInf: 'Bordo Infinito',
      wfArq: 'Porto & Minho',
      wfCov: 'Coberturas & Interior',
      wk1Desc: 'Vaso monolítico em encosta com bordo infinito virado à serra, degraus embutidos no canto e cais perimetral em granito bujardado.',
      wk2Desc: 'Implantação sobre plataforma de xisto tradicional com escada romana integral, bordadura clara atérmica e filtração de alta eficiência.',
      wk3Desc: 'Geometria retangular limpa com patamar de praia submerso para descanso, degraus integrados e transição entre granito e deck de madeira.',
      wk4Desc: 'Transbordo frontal sobre o vale com caleira de recolha inferior invisível, murete curvo em alvenaria de pedra e solário em madeira.',
      wk5Desc: 'Construção costeira dimensionada para resistência à salinidade atlântica, enquadrada por muros de granito minhoto e deck natural.',
      wk6Desc: 'Integração de cobertura automática motorizada junto a pavilhão contemporâneo em pedra, retendo calor solar e protegendo a água fora de época.',
      wk7Desc: 'Tanque estrutural elevado em pedra clara com lâmina de água alinhada com a albufeira privada, projetado para mínima perda por evaporação sob clima seco alentejano.',
      eqH2: 'Requalificação Técnica, Casa das Máquinas & Assistência Própria.',
      eqSub: 'Recuperamos estruturas antigas com fugas ou hidráulica obsoleta e instalamos tecnologia oficial das marcas líderes mundiais.',
      eqLead: 'Para além da construção raiz em betão projetado, a equipa técnica da Portonda em Matosinhos executa a remodelação integral de piscinas residenciais e coletivas — substituição de tubagens e revestimentos, conversão para eletrólise de sal, bombas de velocidade variável, iluminação LED subaquática e contratos de manutenção.',
      rp1T: 'Requalificação Estrutural & Estanqueidade',
      rp1D: 'Diagnóstico de perdas de água, renovação de skimmers, ralos de fundo e impermeabilização, devolvendo durabilidade e eficiência energética a piscinas com 15 ou 25 anos.',
      rp2T: 'Compromisso Regional · Patrocinador Oficial CDUP Rugby',
      rp2D: 'Enraizada no Grande Porto desde 2006, a Portonda apoia o desporto universitário portuense como patrocinadora do CDUP Rugby e assegura assistência pós-obra rápida e direta.',
      brTitle: 'Equipamento Certificado & Peças de Origem',
      brSub: 'Trabalhamos exclusivamente com fabricantes homologados na União Europeia para filtração, bombas de calor, robôs autónomos e tratamento químico:',
      ctH2: 'Agende Deslocação Técnica ao Terreno ou Peça Orçamento.',
      ctSub: 'Aconselhamento direto pela nossa equipa de engenharia em Matosinhos.',
      ctLead: 'Deslocamo-nos ao local da obra no Grande Porto, Douro, Minho ou resto do país para avaliar acessos, cotas topográficas, exposição solar e localização ideal da casa das máquinas.',
      ofAddrK: 'Sede, Armazém Técnico & Atendimento',
      ofHoursK: 'Horário de Funcionamento',
      ofHoursV: 'Segunda a Sexta-feira: 09:00 às 18:00',
      ofTelK: 'Contactos Telefónicos (ANACOM Lei n.º 16/2022)',
      fixNote: '(*Chamada para a rede fixa nacional)',
      mobNote: '(**Chamada para a rede móvel nacional)',
      btnRemove: 'Remover',
      fNameLbl: 'Nome ou Gabinete de Arquitetura *',
      fPhoneLbl: 'Telemóvel / Telefone *',
      fEmailLbl: 'Endereço de E-mail *',
      fSubjLbl: 'Natureza do Pedido *',
      optNew: 'Construção Nova em Betão Projetado',
      optInf: 'Piscina de Bordo Infinito / Caleira',
      optRehab: 'Requalificação de Piscina Existente',
      optCov: 'Cobertura Automática / Bomba de Calor',
      optMaint: 'Assistência Técnica & Equipamentos',
      fLocLbl: 'Concelho da Obra *',
      fMsgLbl: 'Notas do Terreno, Cota, Plantas ou Prazo Pretendido *',
      rgpdTxt: 'Autorizo o tratamento dos dados pela Portonda, Lda. exclusivamente para resposta a este pedido de orçamento, nos termos do RGPD.',
      fSubmit: 'Preparar Pedido para geral@portonda.pt',
      fHint: 'Abre o seu cliente de e-mail endereçado a geral@portonda.pt, permitindo anexar plantas DWG/PDF ou fotografias do terreno.',
      anacomFoot: '* +351 229 963 835: Custo de uma chamada para a rede fixa nacional · ** +351 937 262 050 / +351 916 156 845: Custo de uma chamada para a rede móvel nacional (Lei n.º 16/2022 — ANACOM).',
      btnLegal: 'Política de Privacidade & RGPD',
      cookieTxt: 'Privacidade & Cookies (RGPD / CNPD): Este portal técnico funciona sem cookies publicitários de terceiros. Guardamos apenas localmente a sua preferência de idioma e aviso de privacidade.',
      ckRej: 'Rejeitar não essenciais',
      ckAcc: 'Aceitar'
    },
    en: {
      skip: 'Skip to main content',
      hoursTop: 'Mon–Fri 09:00–18:00 · Tax ID (NIPC) 507 782 755',
      brandSub: 'Shotcrete Pool Engineering · Est. 2006',
      navEng: 'Systems & Concrete',
      navStudio: '2D Hydraulic Studio',
      navWork: 'Projects in Portugal',
      navEquip: 'Brands & Renovation',
      navCta: 'Schedule Site Survey',
      heroTitle: 'Architectural Shotcrete & Infinity-Edge Pools Across Portugal.',
      heroLead: 'For 20 years out of Matosinhos (Porto), we engineer, build, and equip custom pools: monolithic reinforced shotcrete shells for Douro Valley hillsides and coastal villas, perimeter overflow channels, submerged covers, and direct after-sales service.',
      heroBtn1: 'Configure 2D Pool & Hydraulics (.SVG)',
      heroBtn2: 'Request On-Site Engineering Visit',
      heroCaptionLoc: 'Completed Project · Pinhão, Douro Valley',
      heroCaptionSpec: 'Reinforced shotcrete · Infinity edge overlooking the Douro River · Travertine coping',
      fact1K: 'Incorporated',
      fact1V: 'July 2006 · 20 Years',
      fact2K: 'Structural Method',
      fact2V: 'Monolithic Shotcrete (Gunite)',
      fact3K: 'Hydraulic Partners',
      fact3V: 'AstralPool · Zodiac · Maytronics',
      fact4K: 'HQ & Technical Desk',
      fact4V: 'Matosinhos · Greater Porto',
      sysH2: 'Structural Engineering Built for Real Topography.',
      sysSub: 'From hillside schist and granite retaining shells to year-round heated indoor pools.',
      sys1Title: 'Shotcrete, Infinity Edge & Perimeter Overflow',
      sys1Desc: 'Joint-free monolithic concrete construction for custom geometries, elevated structural glass walls, 360° Finnish overflow gutters, and horizon infinity edges.',
      sys2Title: 'Heated Indoor Pools & Inverter Climate Control',
      sys2Desc: 'Full thermal sizing with Full-Inverter heat pumps, dedicated dehumidification, low-odor salt electrolysis automation, and seamless architectural glazing.',
      sys3Title: 'Submerged Automatic Covers & Safety',
      sys3Desc: 'Motorized submerged slatted covers cutting nighttime evaporation by up to 75%, telescopic enclosures, and frameless tempered glass safety barriers.',
      stH2: '2D Pool Layout, Overflow & Hydraulic Studio.',
      stSub: 'Simulate 1:50 top plan and longitudinal shotcrete section, verify water volume, filtration flow, and heat pump sizing, and download the .SVG sheet.',
      stModeLbl: 'Hydraulic Overflow Architecture',
      tabInf: 'Infinity Edge',
      tabCal: '360° Overflow',
      tabSkim: 'High-Line Skimmer',
      tabInt: 'Heated Indoor',
      lblLen: 'Water Length',
      lblWid: 'Water Width',
      lblDep: 'Max Depth',
      lblCover: 'Cover & Safety Protection',
      covSub: 'Submerged Automatic Slatted Cover',
      covTel: 'Translucent Telescopic Enclosure',
      covGlass: 'Tempered Glass Safety Perimeter',
      covNone: 'Open Water Mirror (No Cover)',
      lblFinish: 'Shell Interior Finish',
      finAtl: 'Atlantic Blue Vitreous Mosaic',
      finTrav: 'Natural Travertine Sand Stone',
      finXisto: 'Douro Schist Grey (Emerald Water)',
      lblBeach: 'Include submerged sun-shelf (0.35 m) & concrete Roman steps',
      mAreaK: 'Water Area & Net Volume',
      mFlowK: 'Filtration (5 h Turnover)',
      mTankK: 'Balance Tank / Return',
      mHeatK: 'Inverter Heat Pump',
      btnAttach: 'Attach Hydraulic Study to Quote Request',
      btnSvg: 'Download 1:50 .SVG Sheet',
      bpNote: 'TOPOGRAPHIC LEVELS VERIFIED ON SITE',
      wkH2: 'Selected Projects Across Portugal.',
      wkSub: 'Completed builds across Greater Porto, Douro Valley, Minho, Cascais, and Alentejo.',
      wfAll: 'All Projects',
      wfInf: 'Infinity Edge',
      wfArq: 'Porto & Minho',
      wfCov: 'Covers & Indoor',
      wk1Desc: 'Hillside monolithic concrete shell with mountain-facing infinity weir, corner steps, and bush-hammered granite coping.',
      wk2Desc: 'Built onto a traditional Douro schist terrace overlooking vineyards, featuring full-width Roman steps and cool-touch stone coping.',
      wk3Desc: 'Clean rectangular Porto residence pool with submerged lounging sun-shelf, integrated steps, and granite-to-timber deck transition.',
      wk4Desc: 'Valley-facing infinity edge with concealed lower catch basin, curved stone masonry retaining wall, and exotic hardwood deck.',
      wk5Desc: 'Coastal construction engineered for Atlantic marine durability, framed by traditional Minho granite walls and natural timber.',
      wk6Desc: 'Motorized thermal cover integrated beside a contemporary stone pavilion, retaining solar heat and protecting water off-season.',
      wk7Desc: 'Elevated light-stone infinity tank aligned with a private Alentejo reservoir, engineered for minimal evaporation in dry summers.',
      eqH2: 'Pool Renovation, Plant Rooms & Direct After-Sales Service.',
      eqSub: 'We modernize aging shells with leaks or outdated plumbing and install certified equipment from global manufacturers.',
      eqLead: 'Beyond ground-up shotcrete construction, Portonda’s Matosinhos team executes full residential and commercial pool refurbishments — re-piping, resurfacing, salt electrolysis upgrades, variable-speed pumps, LED lighting, and scheduled maintenance.',
      rp1T: 'Structural Rehabilitation & Waterproofing',
      rp1D: 'Leak diagnostics, skimmer and main-drain replacement, and structural waterproofing that restore 20-year-old pools to modern efficiency.',
      rp2T: 'Regional Commitment · Official CDUP Rugby Sponsor',
      rp2D: 'Rooted in Greater Porto since 2006, Portonda proudly sponsors CDUP Rugby and provides responsive, direct technical support.',
      brTitle: 'Certified Equipment & OEM Spare Parts',
      brSub: 'We specify EU-certified hydraulic, heating, robotic cleaning, and water-treatment systems:',
      ctH2: 'Schedule an On-Site Technical Visit or Request a Quote.',
      ctSub: 'Direct engineering consultation from our Matosinhos headquarters.',
      ctLead: 'We visit sites across Greater Porto, Douro Valley, Minho, and nationwide to assess machinery access, elevations, solar exposure, and plant-room placement.',
      ofAddrK: 'Headquarters, Warehouse & Technical Desk',
      ofHoursK: 'Business Hours',
      ofHoursV: 'Monday to Friday: 09:00 – 18:00',
      ofTelK: 'Telephone Contacts (ANACOM Law 16/2022)',
      fixNote: '(*Standard national landline tariff)',
      mobNote: '(**Standard national mobile tariff)',
      btnRemove: 'Remove',
      fNameLbl: 'Your Name or Architecture Studio *',
      fPhoneLbl: 'Mobile / Telephone *',
      fEmailLbl: 'Email Address *',
      fSubjLbl: 'Project Scope *',
      optNew: 'New Custom Shotcrete Pool Construction',
      optInf: 'Infinity Edge / Perimeter Overflow Pool',
      optRehab: 'Renovation of Existing Pool',
      optCov: 'Automatic Cover / Heat Pump Upgrade',
      optMaint: 'Maintenance & Equipment Supply',
      fLocLbl: 'Project Municipality *',
      fMsgLbl: 'Site Topography, Approximate Size, Plans, or Target Timeline *',
      rgpdTxt: 'I authorize Portonda, Lda. to process these details solely to reply to this quote inquiry under GDPR.',
      fSubmit: 'Prepare Quote Email to geral@portonda.pt',
      fHint: 'Opens your default mail client addressed to geral@portonda.pt so you can attach architectural PDFs/DWGs or site photos.',
      anacomFoot: '* +351 229 963 835: National landline call tariff · ** +351 937 262 050 / +351 916 156 845: National mobile call tariff (ANACOM Law 16/2022).',
      btnLegal: 'Privacy Policy & GDPR / RAL',
      cookieTxt: 'Privacy & Cookies (GDPR / CNPD): This engineering portal runs without third-party ad trackers. Only your language and notice preference are stored locally.',
      ckRej: 'Reject non-essential',
      ckAcc: 'Accept'
    }
  };

  let currentLang = 'pt';

  // Mobile menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      const open = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        burgerBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Symmetric CNPD Cookie Bar
  const cookieBar = document.getElementById('cookieBar');
  const ckReject = document.getElementById('ckReject');
  const ckAccept = document.getElementById('ckAccept');
  try {
    if (!localStorage.getItem('portonda_cnpd_choice')) {
      cookieBar.hidden = false;
    }
  } catch (_) {
    cookieBar.hidden = false;
  }
  function saveCookieChoice(val) {
    try { localStorage.setItem('portonda_cnpd_choice', val); } catch (_) {}
    cookieBar.hidden = true;
  }
  if (ckReject) ckReject.addEventListener('click', () => saveCookieChoice('essential_only'));
  if (ckAccept) ckAccept.addEventListener('click', () => saveCookieChoice('accepted'));

  // Legal Modal
  const legalModal = document.getElementById('legalModal');
  const openLegalModal = document.getElementById('openLegalModal');
  const closeLegalModal = document.getElementById('closeLegalModal');
  if (openLegalModal && legalModal) {
    openLegalModal.addEventListener('click', () => {
      if (typeof legalModal.showModal === 'function') legalModal.showModal();
    });
  }
  if (closeLegalModal && legalModal) {
    closeLegalModal.addEventListener('click', () => legalModal.close());
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) legalModal.close();
    });
  }

  // Portfolio Filter
  const wfBtns = document.querySelectorAll('.wf-btn');
  const wkCards = document.querySelectorAll('.wk-card');
  wfBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-wf');
      wfBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      wkCards.forEach((card) => {
        card.hidden = cat !== 'all' && card.getAttribute('data-wcat') !== cat;
      });
    });
  });

  // 2D Pool Layout, Overflow & Hydraulic Studio
  const state = {
    overflow: 'infinito', // infinito | caleira | skimmer | interior
    len: 10.5,
    wid: 4.5,
    dep: 1.65,
    cover: 'submersa',
    finish: 'atlantico',
    beach: true,
    summary: ''
  };

  const ovTabs = document.querySelectorAll('.ov-tab');
  const lenRange = document.getElementById('lenRange');
  const widRange = document.getElementById('widRange');
  const depRange = document.getElementById('depRange');
  const lenOut = document.getElementById('lenOut');
  const widOut = document.getElementById('widOut');
  const depOut = document.getElementById('depOut');
  const coverSelect = document.getElementById('coverSelect');
  const finishSelect = document.getElementById('finishSelect');
  const beachToggle = document.getElementById('beachToggle');

  const hydVolume = document.getElementById('hydVolume');
  const hydFlow = document.getElementById('hydFlow');
  const hydTank = document.getElementById('hydTank');
  const hydHeat = document.getElementById('hydHeat');
  const bpSheetCode = document.getElementById('bpSheetCode');
  const poolSvg = document.getElementById('poolSvg');

  function fmtNum(n, dec) {
    const s = Number(n).toFixed(dec);
    return currentLang === 'pt' ? s.replace('.', ',') : s;
  }

  function getWaterColors() {
    if (state.finish === 'travertino') {
      return { fill: '#1E7A8C', light: '#47B5C9', wall: '#D9D2C0' };
    }
    if (state.finish === 'xisto') {
      return { fill: '#145E63', light: '#2F9E9B', wall: '#8F9EA8' };
    }
    return { fill: '#0C65A6', light: '#3AB4E5', wall: '#DCECF8' };
  }

  function renderHydraulicStudio() {
    lenOut.textContent = `${fmtNum(state.len, 1)} m`;
    widOut.textContent = `${fmtNum(state.wid, 1)} m`;
    depOut.textContent = `${fmtNum(state.dep, 2)} m`;

    const area = state.len * state.wid;
    const minDep = 1.15;
    const avgDep = (minDep + state.dep) / 2;
    const beachFactor = state.beach ? 0.91 : 0.97;
    const volume = area * avgDep * beachFactor;

    // 5h residential turnover cycle
    const turnoverHours = state.overflow === 'caleira' || state.overflow === 'infinito' ? 4.5 : 5.0;
    const flowRate = volume / turnoverHours;
    let filterDiam = 600;
    if (flowRate > 15 && flowRate <= 21) filterDiam = 750;
    else if (flowRate > 21) filterDiam = 900;
    else if (flowRate > 11.5) filterDiam = 650;

    // Thermal kW sizing (Inverter heat pump)
    const coverFactor = (state.cover === 'submersa' || state.cover === 'telescopica' || state.overflow === 'interior') ? 0.23 : 0.32;
    const kwLow = Math.max(9, Math.round(volume * coverFactor));
    const kwHigh = kwLow + 3;

    // Balance tank / return
    let tankText = '';
    if (state.overflow === 'infinito') {
      const surge = (area * 0.095).toFixed(1);
      tankText = currentLang === 'pt'
        ? `Caleira Infinita + Tanque ~${surge.replace('.', ',')} m³`
        : `Infinity Catch Basin ~${surge} m³`;
    } else if (state.overflow === 'caleira') {
      const surge = (area * 0.11).toFixed(1);
      tankText = currentLang === 'pt'
        ? `Caleira 360° + Tanque ~${surge.replace('.', ',')} m³`
        : `360° Gutter + Balance Tank ~${surge} m³`;
    } else if (state.overflow === 'interior') {
      tankText = currentLang === 'pt'
        ? 'Skimmer Inox + Desumidificação Dedicada'
        : 'Stainless Skimmer + Dehumidification';
    } else {
      const skimmers = Math.max(2, Math.ceil(area / 24));
      tankText = currentLang === 'pt'
        ? `${skimmers} Skimmers Linha Alta + 3 Bicos`
        : `${skimmers} High-Line Skimmers + 3 Inlets`;
    }

    hydVolume.textContent = currentLang === 'pt'
      ? `${fmtNum(area, 1)} m² · ~${Math.round(volume)} m³ úteis`
      : `${fmtNum(area, 1)} m² · ~${Math.round(volume)} m³ net`;
    hydFlow.textContent = `${fmtNum(flowRate, 1)} m³/h · AstralPool Ø ${filterDiam} mm`;
    hydTank.textContent = tankText;
    hydHeat.textContent = currentLang === 'pt'
      ? `${kwLow} – ${kwHigh} kW + Eletrólise Sal`
      : `${kwLow} – ${kwHigh} kW + Salt Electrolysis`;

    const sheetLabelMap = {
      infinito: currentLang === 'pt' ? 'FOLHA PO-01 · BORDO INFINITO (PLANTA & CORTE 1:50)' : 'SHEET PO-01 · INFINITY EDGE (PLAN & SECTION 1:50)',
      caleira: currentLang === 'pt' ? 'FOLHA PO-02 · CALEIRA TRANSBORDANTE 360° (1:50)' : 'SHEET PO-02 · 360° PERIMETER OVERFLOW (1:50)',
      skimmer: currentLang === 'pt' ? 'FOLHA PO-03 · SKIMMER ARQUITETÓNICO LINHA ALTA (1:50)' : 'SHEET PO-03 · HIGH-LINE ARCHITECTURAL SKIMMER (1:50)',
      interior: currentLang === 'pt' ? 'FOLHA PO-04 · PISCINA INTERIOR CLIMATIZADA (1:50)' : 'SHEET PO-04 · HEATED INDOOR POOL (1:50)'
    };
    bpSheetCode.textContent = sheetLabelMap[state.overflow];

    // Draw Dual-View 2D CAD SVG (Top Plan View + Bottom Longitudinal Shotcrete Section)
    const wc = getWaterColors();
    const scaleX = Math.min(430, Math.max(240, state.len * 29));
    const scaleY = Math.min(155, Math.max(88, state.wid * 24));
    const cx = 375;
    const planTop = 64;
    const x0 = cx - scaleX / 2;
    const x1 = cx + scaleX / 2;
    const y0 = planTop;
    const y1 = planTop + scaleY;
    const wallT = 10;

    let grid = '';
    for (let gx = 35; gx <= 725; gx += 35) {
      grid += `<line x1="${gx}" y1="24" x2="${gx}" y2="476" stroke="#11384D" stroke-width="1"/>`;
    }
    for (let gy = 24; gy <= 476; gy += 28) {
      grid += `<line x1="35" y1="${gy}" x2="725" y2="${gy}" stroke="#11384D" stroke-width="1"/>`;
    }

    // Top Plan View
    let planSvg = `
      <text x="48" y="44" fill="#9BC3DC" font-family="Schibsted Grotesk, sans-serif" font-size="11" font-weight="700">${currentLang === 'pt' ? '1. PLANTA TÉCNICA SUPERIOR (ESCALA 1:50)' : '1. TOP ARCHITECTURAL PLAN (SCALE 1:50)'}</text>
      <!-- Concrete coping -->
      <rect x="${(x0 - wallT).toFixed(1)}" y="${(y0 - wallT).toFixed(1)}" width="${(scaleX + wallT * 2).toFixed(1)}" height="${(scaleY + wallT * 2).toFixed(1)}" rx="2" fill="#173D52" stroke="${wc.wall}" stroke-width="2"/>
      <!-- Water mirror -->
      <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${scaleX.toFixed(1)}" height="${scaleY.toFixed(1)}" fill="${wc.fill}" stroke="${wc.light}" stroke-width="1.8"/>
    `;

    // Submerged beach + Roman steps on left end
    const beachW = state.beach ? Math.min(72, scaleX * 0.19) : 0;
    if (state.beach) {
      planSvg += `
        <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${beachW.toFixed(1)}" height="${scaleY.toFixed(1)}" fill="${wc.light}" fill-opacity="0.28" stroke="${wc.light}" stroke-width="1.2"/>
        <line x1="${(x0 + beachW + 10).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 + beachW + 10).toFixed(1)}" y2="${(y0 + scaleY * 0.45).toFixed(1)}" stroke="#CFEAF7" stroke-width="1.2"/>
        <line x1="${(x0 + beachW + 20).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 + beachW + 20).toFixed(1)}" y2="${(y0 + scaleY * 0.45).toFixed(1)}" stroke="#CFEAF7" stroke-width="1.2"/>
        <line x1="${(x0 + beachW + 30).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 + beachW + 30).toFixed(1)}" y2="${(y0 + scaleY * 0.45).toFixed(1)}" stroke="#CFEAF7" stroke-width="1.2"/>
      `;
    }

    // Overflow / Caleira / Cover details on Plan View
    if (state.overflow === 'infinito') {
      planSvg += `
        <rect x="${(x1 + wallT).toFixed(1)}" y="${(y0 - 4).toFixed(1)}" width="14" height="${(scaleY + 8).toFixed(1)}" fill="#092433" stroke="#3AB4E5" stroke-width="1.5" stroke-dasharray="4 2"/>
        <text x="${(x1 + wallT + 22).toFixed(1)}" y="${(y0 + scaleY / 2 + 4).toFixed(1)}" fill="#3AB4E5" font-family="Schibsted Grotesk, sans-serif" font-size="10.5" font-weight="700">${currentLang === 'pt' ? 'BORDO INFINITO' : 'INFINITY WEIR'}</text>
      `;
    } else if (state.overflow === 'caleira') {
      planSvg += `
        <rect x="${(x0 - wallT - 7).toFixed(1)}" y="${(y0 - wallT - 7).toFixed(1)}" width="${(scaleX + (wallT + 7) * 2).toFixed(1)}" height="${(scaleY + (wallT + 7) * 2).toFixed(1)}" fill="none" stroke="#3AB4E5" stroke-width="1.4" stroke-dasharray="3 3"/>
      `;
    }

    if (state.cover === 'submersa') {
      planSvg += `
        <rect x="${(x1 - 22).toFixed(1)}" y="${y0.toFixed(1)}" width="22" height="${scaleY.toFixed(1)}" fill="#0A2838" fill-opacity="0.72" stroke="#9ED8F5" stroke-width="1.3"/>
      `;
    } else if (state.cover === 'telescopica') {
      for (let s = 1; s <= 3; s++) {
        const sx = x0 + (s / 4) * scaleX;
        planSvg += `<line x1="${sx.toFixed(1)}" y1="${(y0 - 14).toFixed(1)}" x2="${sx.toFixed(1)}" y2="${(y1 + 14).toFixed(1)}" stroke="#A8D4EB" stroke-width="1.5" stroke-dasharray="5 3"/>`;
      }
    }

    // Plan dimensions
    planSvg += `
      <line x1="${x0.toFixed(1)}" y1="${(y1 + 26).toFixed(1)}" x2="${x1.toFixed(1)}" y2="${(y1 + 26).toFixed(1)}" stroke="#84B5D1" stroke-width="1.2"/>
      <text x="${cx}" y="${(y1 + 42).toFixed(1)}" text-anchor="middle" fill="#E3F2FA" font-family="Schibsted Grotesk, sans-serif" font-size="11.5" font-weight="700">${fmtNum(state.len, 1)} m × ${fmtNum(state.wid, 1)} m (${fmtNum(area, 1)} m²)</text>
      <text x="${(x0 - 20).toFixed(1)}" y="${(y0 + scaleY / 2 + 4).toFixed(1)}" text-anchor="end" fill="#9BC3DC" font-family="Schibsted Grotesk, sans-serif" font-size="11" font-weight="700">${fmtNum(state.wid, 1)} m</text>
    `;

    // Bottom Longitudinal Shotcrete Section View
    const secTop = 306;
    const shallowPx = 46;
    const deepPx = Math.min(108, Math.max(66, state.dep * 52));
    const guniteT = 14;
    const waterY = secTop + 8;

    let innerBottom = '';
    if (state.beach) {
      innerBottom = `${x0.toFixed(1)},${(secTop + 20).toFixed(1)} ${(x0 + beachW).toFixed(1)},${(secTop + 20).toFixed(1)} ${(x0 + beachW + 28).toFixed(1)},${(secTop + shallowPx).toFixed(1)} ${(x0 + scaleX * 0.42).toFixed(1)},${(secTop + shallowPx).toFixed(1)} ${x1.toFixed(1)},${(secTop + deepPx).toFixed(1)}`;
    } else {
      innerBottom = `${x0.toFixed(1)},${(secTop + shallowPx).toFixed(1)} ${(x0 + scaleX * 0.35).toFixed(1)},${(secTop + shallowPx).toFixed(1)} ${x1.toFixed(1)},${(secTop + deepPx).toFixed(1)}`;
    }

    const outerShell = `${(x0 - guniteT).toFixed(1)},${secTop} ${x0.toFixed(1)},${secTop} ${innerBottom} ${x1.toFixed(1)},${secTop} ${(x1 + guniteT).toFixed(1)},${secTop} ${(x1 + guniteT).toFixed(1)},${(secTop + deepPx + guniteT).toFixed(1)} ${(x0 + scaleX * 0.35).toFixed(1)},${(secTop + shallowPx + guniteT).toFixed(1)} ${(x0 - guniteT).toFixed(1)},${(secTop + shallowPx + guniteT).toFixed(1)}`;

    let secSvg = `
      <text x="48" y="286" fill="#9BC3DC" font-family="Schibsted Grotesk, sans-serif" font-size="11" font-weight="700">${currentLang === 'pt' ? '2. CORTE LONGITUDINAL EM BETÃO PROJETADO ARMADO' : '2. REINFORCED SHOTCRETE LONGITUDINAL SECTION'}</text>
      <line x1="65" y1="${secTop}" x2="695" y2="${secTop}" stroke="#46728C" stroke-width="1.5"/>
      <!-- Water volume polygon -->
      <polygon points="${x0.toFixed(1)},${waterY} ${innerBottom} ${x1.toFixed(1)},${waterY}" fill="${wc.fill}" fill-opacity="0.82"/>
      <line x1="${x0.toFixed(1)}" y1="${waterY}" x2="${x1.toFixed(1)}" y2="${waterY}" stroke="${wc.light}" stroke-width="2"/>
      <!-- Monolithic Shotcrete Shell -->
      <polygon points="${outerShell}" fill="#274759" stroke="${wc.wall}" stroke-width="2"/>
    `;

    // Infinity catch gutter on right side of section
    if (state.overflow === 'infinito') {
      secSvg += `
        <polyline points="${(x1 + guniteT).toFixed(1)},${secTop + 18} ${(x1 + guniteT + 26).toFixed(1)},${secTop + 18} ${(x1 + guniteT + 26).toFixed(1)},${secTop + 4}" fill="none" stroke="#3AB4E5" stroke-width="2.5"/>
        <path d="M ${x1.toFixed(1)} ${waterY} Q ${(x1 + 16).toFixed(1)} ${waterY + 2} ${(x1 + 20).toFixed(1)} ${secTop + 16}" fill="none" stroke="#7AD3F7" stroke-width="2"/>
      `;
    }

    // Main drain + depth callouts
    secSvg += `
      <rect x="${(x1 - 24).toFixed(1)}" y="${(secTop + deepPx - 3).toFixed(1)}" width="14" height="4" fill="#E89C52"/>
      <text x="${(x0 + 10).toFixed(1)}" y="${(secTop + shallowPx + 30).toFixed(1)}" fill="#B6D5E8" font-family="Schibsted Grotesk, sans-serif" font-size="10.5" font-weight="600">${state.beach ? (currentLang === 'pt' ? 'PRAIA 0,35 m → 1,15 m' : 'SHELF 0.35 m → 1.15 m') : '1,15 m'}</text>
      <text x="${(x1 + 34).toFixed(1)}" y="${(secTop + deepPx / 2 + 12).toFixed(1)}" fill="#3AB4E5" font-family="Schibsted Grotesk, sans-serif" font-size="11.5" font-weight="700">PROF. ${fmtNum(state.dep, 2)} m</text>
      <text x="${cx}" y="462" text-anchor="middle" fill="#8FB5CC" font-family="Schibsted Grotesk, sans-serif" font-size="10.5">${currentLang === 'pt' ? 'BETÃO PROJETADO ARMADO · TUBAGEM PN16 · FILTRAÇÃO ASTRALPOOL Ø ' : 'REINFORCED SHOTCRETE · PN16 HYDRAULICS · ASTRALPOOL FILTER Ø '}${filterDiam} MM · ${kwLow}–${kwHigh} KW INVERTER</text>
    `;

    poolSvg.innerHTML = grid + planSvg + secSvg;

    const ovText = document.querySelector('.ov-tab.is-active').textContent.trim();
    const covText = coverSelect.options[coverSelect.selectedIndex].text;
    state.summary = `${ovText}: ${fmtNum(state.len, 1)} m × ${fmtNum(state.wid, 1)} m × ${fmtNum(state.dep, 2)} m (~${Math.round(volume)} m³, ${fmtNum(flowRate, 1)} m³/h, Ø${filterDiam} mm, ${kwLow}–${kwHigh} kW, ${covText})`;
  }

  // Language switcher handler
  const langBtns = document.querySelectorAll('.lang-btn');
  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    langBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-lang') === lang));
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    renderHydraulicStudio();
  }
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  // Studio controls bindings
  ovTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.overflow = tab.getAttribute('data-overflow');
      ovTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderHydraulicStudio();
    });
  });

  lenRange.addEventListener('input', () => { state.len = parseFloat(lenRange.value); renderHydraulicStudio(); });
  widRange.addEventListener('input', () => { state.wid = parseFloat(widRange.value); renderHydraulicStudio(); });
  depRange.addEventListener('input', () => { state.dep = parseFloat(depRange.value); renderHydraulicStudio(); });
  coverSelect.addEventListener('change', () => { state.cover = coverSelect.value; renderHydraulicStudio(); });
  finishSelect.addEventListener('change', () => { state.finish = finishSelect.value; renderHydraulicStudio(); });
  beachToggle.addEventListener('change', () => { state.beach = beachToggle.checked; renderHydraulicStudio(); });

  // Download 1:50 .SVG Sheet
  const downloadPoolSvgBtn = document.getElementById('downloadPoolSvgBtn');
  if (downloadPoolSvgBtn) {
    downloadPoolSvgBtn.addEventListener('click', () => {
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 500" width="760" height="500">\n<rect width="760" height="500" fill="#071A26"/>\n${poolSvg.innerHTML}\n</svg>`;
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portonda-estudo-2d-${state.overflow}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Attach study to quote form
  const attachPoolBtn = document.getElementById('attachPoolBtn');
  const specChip = document.getElementById('specChip');
  const specChipText = document.getElementById('specChipText');
  const removeSpecBtn = document.getElementById('removeSpecBtn');
  const fMessage = document.getElementById('fMessage');
  const fSubject = document.getElementById('fSubject');
  let attachedStudy = '';

  if (attachPoolBtn) {
    attachPoolBtn.addEventListener('click', () => {
      attachedStudy = state.summary;
      if (specChip && specChipText) {
        specChipText.textContent = attachedStudy;
        specChip.hidden = false;
      }
      if (fSubject) {
        fSubject.selectedIndex = state.overflow === 'infinito' || state.overflow === 'caleira' ? 1 : 0;
      }
      if (fMessage && !fMessage.value.includes('[Estudo 2D]')) {
        fMessage.value = `[Estudo 2D] ${attachedStudy}\n` + fMessage.value;
      }
      const target = document.getElementById('orcamento');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (removeSpecBtn) {
    removeSpecBtn.addEventListener('click', () => {
      attachedStudy = '';
      if (specChip) specChip.hidden = true;
    });
  }

  // Mailto Quote Form
  const portondaForm = document.getElementById('portondaForm');
  const fStatus = document.getElementById('fStatus');
  if (portondaForm) {
    portondaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const phone = document.getElementById('fPhone').value.trim();
      const email = document.getElementById('fEmail').value.trim();
      const subj = fSubject.options[fSubject.selectedIndex].text;
      const loc = document.getElementById('fLocation').value.trim();
      const msg = fMessage.value.trim();
      const rgpd = document.getElementById('fRgpd').checked;

      if (!name || !phone || !email || !loc || !msg || !rgpd) {
        fStatus.textContent = currentLang === 'pt'
          ? 'Por favor preencha o nome, contacto telefónico, e-mail, concelho da obra, descrição e autorização RGPD.'
          : 'Please complete your name, phone, email, municipality, project notes, and GDPR consent.';
        fStatus.classList.add('is-err');
        return;
      }

      fStatus.classList.remove('is-err');
      fStatus.textContent = currentLang === 'pt'
        ? 'A preparar o seu pedido de orçamento para geral@portonda.pt...'
        : 'Opening your email client addressed to geral@portonda.pt...';

      const mailSubj = `Pedido de Orçamento / Visita Técnica: ${subj} (${loc}) — ${name}`;
      const lines = [
        'Exma. Equipa Técnica Portonda,',
        '',
        `Cliente / Gabinete: ${name}`,
        `Telefone / Telemóvel: ${phone}`,
        `E-mail: ${email}`,
        `Natureza do Pedido: ${subj}`,
        `Concelho da Obra: ${loc}`,
        attachedStudy ? `Estudo 2D Hidráulico: ${attachedStudy}` : '',
        '',
        'Detalhes do Terreno / Projeto:',
        msg
      ].filter(Boolean);

      window.location.href = `mailto:geral@portonda.pt?subject=${encodeURIComponent(mailSubj)}&body=${encodeURIComponent(lines.join('\n'))}`;
    });
  }

  renderHydraulicStudio();
})();
