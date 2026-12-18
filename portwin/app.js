/* ==========================================================================
   PORTWIN, LDA. (PORTO, PORTUGAL) — VISUAL WORLD #29 APPLICATION ENGINE
   - Accessible Line-by-Line Hero Entrance Choreography
   - Live PT-PT | EN Bilingual Architecture (Zero Mojibake, Pure UTF-8)
   - Real-Time Three.js WebGL 3D Finstral Modular Dual-Face (KAB) Studio
     (Oscilo-Batente, Elevadora FIN-Slide, Reabilitação Histórica, FIN-Door)
   - Multi-Angle Executed Northern Portugal Obras Monograph
   - RGPD Legal Modal & Validated Quote Intake -> info@portwin.pt
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentLang = 'pt';

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (100% AUTHENTIC PT-PT + INTERNATIONAL EN)
     ------------------------------------------------------------------------ */
  var I18N = {
    pt: {
      skip: 'Saltar para o conteúdo principal',
      nav3d: 'Configurador 3D',
      navSys: 'Núcleo Finstral',
      navWorks: 'Obras no Norte',
      navShowroom: 'Showroom Porto',
      navCta: 'Pedir Orçamento',
      tariffMobile: 'Chamada para a rede móvel nacional',
      heroBadge: 'Parceiro Especializado Finstral no Porto desde 2011 · Certificação CLASSE+',
      heroH1: 'Caixilharia modular de alta eficiência térmica e acústica instalada com rigor no Norte.',
      heroLead: 'Assessoria técnica, fornecimento e montagem própria de janelas e portas Finstral em PVC, PVC-Alumínio (KAB), PVC-Madeira e Alumínio para obra nova e reabilitação histórica no Grande Porto, Douro e Minho.',
      heroCta1: 'Simular Vão em 3D',
      heroCta2: 'Ver Obras Realizadas',
      hss1Dt: 'Showroom & Gabinete no Porto',
      hss2Dt: 'Engenharia Multi-Material',
      hss2Dd: 'PVC · Alumínio KAB · Madeira · Aço',
      hss3Dt: 'Desempenho Certificado',
      hss4Dt: 'Percurso & Reputação',
      hss4Dd: 'Desde 2011 · 4,5 / 5 no Google',
      stH2Strong: 'Estúdio 3D de sistemas Finstral e simulação CLASSE+.',
      stH2Muted: 'Teste aberturas Verão/Inverno, portas de correr niveladas, reabilitação histórica e estores monobloco antes da visita ao showroom.',
      camInt: 'Interior',
      camExt: 'Fachada Exterior',
      camSec: 'Perfil & Soleira',
      stHint: 'Arraste para rodar 360° · Aproxime para inspecionar o perfil',
      smUwDt: 'Transmitância Térmica',
      smRwDt: 'Atenuação Acústica',
      smClasseDt: 'Etiqueta Energética',
      smAreaDt: 'Área do Vão',
      spStep1: '1. Tipologia Arquitetónica Finstral',
      sys1Title: 'Oscilo-Batente (FIN-72 / 90)',
      sys1Sub: '2 folhas + ventilação Verão/Inverno',
      sys2Title: 'Elevadora de Correr (FIN-Slide)',
      sys2Sub: 'Prumo central fino & soleira nivelada',
      sys3Title: 'Reabilitação Histórica (Classic)',
      sys3Sub: 'Bandeira superior & quadrículas',
      sys4Title: 'Porta de Entrada FIN-Door',
      sys4Sub: 'Fecho multiponto & fixo lateral',
      lblW: 'Largura do Vão',
      lblH: 'Altura do Vão',
      lblOpen: 'Abertura das Folhas',
      lblBlind: 'Estore Monobloco',
      spStep2: '2. Composição Exterior / Interior (Modular Finstral)',
      core1: 'Alumínio Sablé + PVC Branco (KAB)',
      core2: 'PVC Branco Gravado Integral',
      core3: 'Alumínio Verde Património + Branco',
      core4: 'Alumínio Basalto + Carvalho Interior',
      spStep3: '3. Vidro Baixo-Emissivo & Proteção Solar',
      glass1: 'Duplo PlusValor 30 mm',
      glass2: 'Triplo Mediterran 40 mm',
      attachBtn: 'Anexar Configuração ao Pedido de Orçamento',
      sysH2Strong: 'Núcleo térmico estanque, qualquer material à vista.',
      sysH2Muted: 'Do alumínio lacado resistente à maresia da Foz e Matosinhos à réplica fiel de caixilharia oitocentista na Baixa do Porto.',
      eb1Title: 'Sistema Modular Finstral: PVC, PVC-Alumínio (KAB), Madeira e Alumínio',
      eb1Desc: 'No coração de cada janela está um perfil multicâmara soldado nos cantos sem espuma nem silicone, garantindo estanquidade total ao vento e à chuva atlântica. No exterior, o capeamento em alumínio KAB resiste décadas sem manutenção; no interior, escolhe entre PVC texturado gravado diretamente na massa (sem película adesiva que descole) ou madeira natural.',
      eb2Title: 'Reabilitação Histórica no Porto sem Perder Traça Arquitetónica',
      eb2Desc: 'Registo real em obra no centro do Porto: à esquerda, o caixilho original degradado; à direita, a nova janela Finstral FIN-72 Classic-line instalada pela equipa Portwin com bandeira superior e perfis decorativos tradicionais.',
      eb3Title: 'Montagem Certificada sem Obras Pesadas de Alvenaria',
      eb3Desc: 'Substituição limpa sobre aro existente ou montagem em obra nova por equipas próprias no Grande Porto, eliminando pontes térmicas, infiltrações nas caixas de estore e ruído urbano.',
      pfH2Strong: 'Obras reais executadas no Porto, Matosinhos, Douro e Minho.',
      pfH2Muted: 'Inspecione intervenções documentadas pela equipa técnica da Portwin em reabilitação urbana e moradias contemporâneas.',
      ob0Tab: 'Fachada Cerâmica & Cantaria com Quadrículas',
      ob1Tab: 'Moradia em Granito · FIN-72 Alumínio Sablé KAB',
      ob2Tab: 'FIN-90 Vidro Triplo 40 mm & Folha Oculta Nova-line',
      ob3Tab: 'Porta Arquitetónica & Estore Monobloco Estanque',
      odSysDt: 'Série & Perfil',
      odGlassDt: 'Vidro & Ferragem',
      odLocDt: 'Localização',
      qtH2Strong: 'Visite o nosso showroom no Porto ou peça um levantamento técnico em obra.',
      qtH2Muted: 'Teste ao vivo os perfis Finstral, amostras de vidro Mediterran e fechos de segurança na Avenida Dr.º Antunes Guimarães, n.º 876.',
      sicTag: 'Showroom & Assessoria Técnica · Desde 2011',
      tariffFull: '(Chamada para a rede móvel nacional — Lei n.º 16/2022)',
      sicAreas: 'Intervenção direta: Porto, Foz do Douro, Boavista, Matosinhos, Maia, Vila Nova de Gaia, Vila do Conde, Braga, Amarante, Douro e Alto Minho.',
      fName: 'Nome Completo / Gabinete de Arquitetura *',
      fPhone: 'Telemóvel / Telefone *',
      fEmail: 'Endereço de E-mail *',
      fCity: 'Concelho / Localidade da Obra *',
      fType: 'Tipo de Intervenção',
      optRenov: 'Renovação / Substituição de Caixilharia',
      optNew: 'Obra Nova (Moradia / Habitação)',
      optHist: 'Reabilitação Urbana / Fachada Histórica',
      optVisit: 'Marcação de Visita ao Showroom no Porto',
      fCount: 'N.º Estimado de Vãos (Janelas / Portas)',
      cnt1: '1 a 4 vãos',
      cnt2: '5 a 10 vãos (Apartamento / Moradia)',
      cnt3: 'Mais de 10 vãos / Projeto Integral',
      fSpec3D: 'Especificação Configurada no Estúdio 3D',
      fNotes: 'Notas Técnicas ou Medidas Adicionais',
      fRgpd: 'Autorizo o tratamento dos dados pela Portwin, Lda. exclusivamente para resposta a este pedido de orçamento ou marcação técnica, nos termos do RGPD (Lei n.º 58/2019). *',
      fSubmit: 'Enviar Pedido para info@portwin.pt',
      fHelper: 'Resposta técnica direta pelo gabinete do Porto (Av. Dr.º Antunes Guimarães, 876).',
      fOkTitle: 'Pedido técnico preparado para a Portwin, Lda.',
      fOkDesc: 'O seu programa de e-mail abriu com a configuração 3D endereçada a info@portwin.pt. Para atendimento imediato: +351 910 716 840.',
      ftSummary: 'Portwin, Lda. · NIF 509 935 680. Comercialização, assessoria arquitetónica e montagem certificada de sistemas de caixilharia Finstral e soluções etiquetadas CLASSE+ (ADENE) no Porto e Norte de Portugal desde 2011.',
      ftCol1: 'Contactos & Showroom',
      tariffFooter: '(Chamada para a rede móvel nacional)',
      ftCol2: 'Informação Legal & Consumidor',
      ftLivro: 'Livro de Reclamações Eletrónico (DL n.º 156/2005) ↗',
      ftRal: 'RAL: CICAP — Tribunal Arbitral de Consumo do Porto (Lei n.º 144/2015) ↗',
      ftPriv: 'Política de Privacidade, RGPD & Identificação Societária',
      ftRalNote: 'Em caso de litígio de consumo, o consumidor pode recorrer ao CICAP Porto (Rua Damião de Góis, 31, Loja 6, 4050-225 Porto · www.cicap.pt).',
      lmTitle: 'Identificação Societária, Privacidade (RGPD) & Resolução de Litígios'
    },
    en: {
      skip: 'Skip to main content',
      nav3d: '3D Configurator',
      navSys: 'Finstral Core',
      navWorks: 'Northern Works',
      navShowroom: 'Porto Showroom',
      navCta: 'Request Quote',
      tariffMobile: 'Call to Portuguese national mobile network',
      heroBadge: 'Certified Finstral Partner in Porto since 2011 · CLASSE+ Energy Label',
      heroH1: 'Modular high-efficiency thermal and acoustic glazing installed across Northern Portugal.',
      heroLead: 'Architectural advisory, supply, and certified installation of Finstral windows and entry doors in PVC, PVC-Aluminium (KAB), Wood-PVC, and Aluminium for new builds and heritage renovations in Porto, Foz, and the Douro Valley.',
      heroCta1: 'Configure Window in 3D',
      heroCta2: 'View Executed Works',
      hss1Dt: 'Porto Showroom & Technical Studio',
      hss2Dt: 'Multi-Material Engineering',
      hss2Dd: 'PVC · Aluminium KAB · Timber · Steel',
      hss3Dt: 'Certified Performance',
      hss4Dt: 'Heritage & Reputation',
      hss4Dd: 'Est. 2011 · 4.5 / 5 on Google',
      stH2Strong: '3D Finstral window studio and CLASSE+ thermal simulator.',
      stH2Muted: 'Test tilt-and-turn hardware, flush sliding doors, heritage Porto mullions, and monobloc blinds from both interior and exterior views.',
      camInt: 'Interior View',
      camExt: 'Exterior Facade',
      camSec: 'Sill & Profile',
      stHint: 'Drag 360° between interior and facade · Scroll to inspect profile',
      smUwDt: 'Thermal Transmittance',
      smRwDt: 'Acoustic Rating',
      smClasseDt: 'ADENE Energy Class',
      smAreaDt: 'Glazed Opening Area',
      spStep1: '1. Finstral Architectural System',
      sys1Title: 'Tilt & Turn (FIN-72 / 90)',
      sys1Sub: 'Double sash + Summer/Winter micro-vent',
      sys2Title: 'Lift & Slide Terrace (FIN-Slide)',
      sys2Sub: 'Slim central mullion & flush threshold',
      sys3Title: 'Heritage Porto Rehab (Classic)',
      sys3Sub: 'Upper transom & Georgian mullions',
      sys4Title: 'Architectural Entry (FIN-Door)',
      sys4Sub: 'Multi-point security & glazed sidelight',
      lblW: 'Opening Width',
      lblH: 'Opening Height',
      lblOpen: 'Sash Articulation',
      lblBlind: 'Monobloc Roller Blind',
      spStep2: '2. Exterior / Interior Dual-Material Finish',
      core1: 'Sablé Aluminium Ext. + White PVC Int.',
      core2: 'Embossed Satin White PVC Core',
      core3: 'Heritage Green Aluminium + White Int.',
      core4: 'Basalt Aluminium + Natural Oak Int.',
      spStep3: '3. Low-E Solar & Acoustic Glazing',
      glass1: 'Double PlusValor 30 mm',
      glass2: 'Triple Mediterran 40 mm',
      attachBtn: 'Attach 3D Specification to Quote Request',
      sysH2Strong: 'Airtight multi-chamber core, tailored material on every face.',
      sysH2Muted: 'From marine-grade lacquered aluminium for coastal Foz and Matosinhos to faithful 19th-century replicas in Historic Downtown Porto.',
      eb1Title: 'Finstral Modular Core: PVC, Aluminium-Clad KAB, Solid Oak & Aluminium',
      eb1Desc: 'Every frame is corner-welded around a multi-chamber thermal PVC core without foam or silicone gaps. Outside, weather-proof KAB aluminium resists Atlantic salt air; inside, choose direct-embossed PVC (zero adhesive foils that peel) or kiln-dried natural oak.',
      eb2Title: 'Historic Porto Facade Rehabilitation Without Losing Architectural Heritage',
      eb2Desc: 'Documented side-by-side in Downtown Porto: on the left, the weathered original timber casement; on the right, Portwin’s newly installed Finstral FIN-72 Classic-line window preserving the exact transom and mouldings.',
      eb3Title: 'Clean Certified Installation Without Heavy Masonry Disruption',
      eb3Desc: 'Precision replacement over existing subframes or new-build installation by Portwin’s own Porto crews—eliminating thermal bridges, roller-box drafts, and street noise.',
      pfH2Strong: 'Executed residences across Porto, Matosinhos, Douro, and Minho.',
      pfH2Muted: 'Inspect real residential and heritage interventions completed by Portwin’s installation team.',
      ob0Tab: 'Glazed Brick & Granite Heritage Facade',
      ob1Tab: 'Douro Granite Manor · FIN-72 Sablé KAB',
      ob2Tab: 'FIN-90 40 mm Triple Glass & Concealed Sash',
      ob3Tab: 'FIN-Door Entry & Airtight Monobloc Blind',
      odSysDt: 'System & Profile',
      odGlassDt: 'Glazing & Hardware',
      odLocDt: 'Location',
      qtH2Strong: 'Visit our Porto showroom or schedule an on-site technical survey.',
      qtH2Muted: 'Inspect full-scale Finstral corner sections, Mediterran solar glass, and multi-point hardware at Av. Dr.º Antunes Guimarães 876.',
      sicTag: 'Showroom & Architectural Advisory · Est. 2011',
      tariffFull: '(Call to Portuguese national mobile network — Law 16/2022)',
      sicAreas: 'Direct installation across Porto, Foz do Douro, Boavista, Matosinhos, Maia, Vila Nova de Gaia, Vila do Conde, Braga, Amarante, and the Douro Valley.',
      fName: 'Full Name / Architecture Studio *',
      fPhone: 'Mobile / Phone *',
      fEmail: 'Email Address *',
      fCity: 'Municipality / Project Location *',
      fType: 'Project Type',
      optRenov: 'Window Replacement / Renovation',
      optNew: 'New Build Villa or Apartment',
      optHist: 'Historic Facade Rehabilitation',
      optVisit: 'Book Porto Showroom Appointment',
      fCount: 'Estimated Number of Openings',
      cnt1: '1 to 4 windows / doors',
      cnt2: '5 to 10 openings (Apartment / Villa)',
      cnt3: '10+ openings / Full Architectural Project',
      fSpec3D: '3D Studio Specification',
      fNotes: 'Project Notes or Approximate Measurements',
      fRgpd: 'I consent to Portwin, Lda. processing my data solely to prepare this technical quote or showroom appointment under EU GDPR (Law 58/2019). *',
      fSubmit: 'Send Technical Request to info@portwin.pt',
      fHelper: 'Direct response from our Porto technical office (Av. Dr.º Antunes Guimarães 876).',
      fOkTitle: 'Technical brief prepared for Portwin, Lda.',
      fOkDesc: 'Your email client has opened with your 3D window specification addressed to info@portwin.pt. Direct phone: +351 910 716 840.',
      ftSummary: 'Portwin, Lda. · VAT/NIF 509 935 680. Certified supply, architectural advisory, and installation of Finstral window systems and CLASSE+ (ADENE) energy-rated glazing in Porto and Northern Portugal since 2011.',
      ftCol1: 'Contacts & Showroom',
      tariffFooter: '(Call to Portuguese national mobile network)',
      ftCol2: 'Consumer & Legal Compliance',
      ftLivro: 'Electronic Complaints Book (DL 156/2005) ↗',
      ftRal: 'ADR Entity: CICAP Porto Consumer Arbitration Court (Law 144/2015) ↗',
      ftPriv: 'Privacy Policy, GDPR & Corporate Identification',
      ftRalNote: 'For consumer disputes in Greater Porto, consumers may contact CICAP Porto (Rua Damião de Góis, 31, Loja 6, 4050-225 Porto · www.cicap.pt).',
      lmTitle: 'Corporate Identification, GDPR Privacy & Consumer Arbitration'
    }
  };

  /* ------------------------------------------------------------------------
     2. ACCESSIBLE LINE-BY-LINE HERO ENTRANCE
     ------------------------------------------------------------------------ */
  function runHeroEntrance() {
    var h1 = document.getElementById('heroHeading');
    if (!h1) return;

    if (prefersReducedMotion) {
      document.documentElement.classList.add('m-enter-done');
      return;
    }

    var originalText = (h1.textContent || '').trim().replace(/\s+/g, ' ');
    if (!originalText) return;

    h1.setAttribute('aria-label', originalText);
    var words = originalText.split(' ');
    h1.textContent = '';

    var wordSpans = [];
    for (var i = 0; i < words.length; i++) {
      var span = document.createElement('span');
      span.textContent = words[i];
      span.style.display = 'inline-block';
      span.setAttribute('aria-hidden', 'true');
      h1.appendChild(span);
      if (i < words.length - 1) {
        h1.appendChild(document.createTextNode(' '));
      }
      wordSpans.push(span);
    }

    var lines = [];
    var currentLine = [];
    var lastTop = null;

    for (var j = 0; j < wordSpans.length; j++) {
      var top = Math.round(wordSpans[j].offsetTop);
      if (lastTop === null || Math.abs(top - lastTop) <= 6) {
        currentLine.push(wordSpans[j].textContent);
        lastTop = top;
      } else {
        lines.push(currentLine.join(' '));
        currentLine = [wordSpans[j].textContent];
        lastTop = top;
      }
    }
    if (currentLine.length) lines.push(currentLine.join(' '));

    h1.textContent = '';
    for (var k = 0; k < lines.length; k++) {
      var mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.setAttribute('aria-hidden', 'true');

      var inner = document.createElement('span');
      inner.className = 'hero-line-inner';
      inner.style.transitionDelay = (k * 70) + 'ms';
      inner.textContent = lines[k];

      mask.appendChild(inner);
      h1.appendChild(mask);
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add('m-enter-done');
      });
    });

    setTimeout(function () {
      if (h1) {
        var dict = I18N[currentLang] || I18N.pt;
        h1.textContent = dict.heroH1;
        h1.removeAttribute('aria-label');
      }
    }, 980);
  }

  /* ------------------------------------------------------------------------
     3. MOBILE DRAWER & LEGAL MODAL
     ------------------------------------------------------------------------ */
  function initNavigationAndModals() {
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (toggle && drawer) {
      var closeDrawer = function () {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      };
      toggle.addEventListener('click', function () {
        var exp = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', exp ? 'false' : 'true');
        drawer.hidden = exp;
      });
      var links = drawer.querySelectorAll('a');
      for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', closeDrawer);
      }
    }

    var legalModal = document.getElementById('legalModal');
    var openLegal = document.getElementById('openLegalBtn');
    var closeLegal = document.getElementById('closeLegalBtn');

    if (legalModal && openLegal && closeLegal) {
      openLegal.addEventListener('click', function () {
        legalModal.hidden = false;
        closeLegal.focus();
      });
      closeLegal.addEventListener('click', function () {
        legalModal.hidden = true;
        openLegal.focus();
      });
      legalModal.addEventListener('click', function (e) {
        if (e.target === legalModal) legalModal.hidden = true;
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !legalModal.hidden) {
          legalModal.hidden = true;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. THREE.JS WEBGL 3D FINSTRAL MODULAR WINDOW & CLASSE+ STUDIO
     ------------------------------------------------------------------------ */
  var CORES = {
    kab_sable: {
      pt: 'Sablé + PVC',
      en: 'Sablé + PVC',
      extHex: 0x2B2F34,
      intHex: 0xF2F1EC,
      intOak: false,
      uwBonus: -0.02
    },
    pvc_branco: {
      pt: 'PVC Branco',
      en: 'White PVC',
      extHex: 0xF0EFEA,
      intHex: 0xF2F1EC,
      intOak: false,
      uwBonus: -0.04
    },
    kab_verde: {
      pt: 'Verde KAB + PVC',
      en: 'Heritage Green + PVC',
      extHex: 0x234334,
      intHex: 0xF2F1EC,
      intOak: false,
      uwBonus: -0.02
    },
    alu_madeira: {
      pt: 'Basalto + Carvalho',
      en: 'Basalt + Oak',
      extHex: 0x3A3E44,
      intHex: 0xBD8D5E,
      intOak: true,
      uwBonus: -0.03
    }
  };

  var SYSTEMS = {
    oscilo: {
      ptHud: 'FIN-72 / FIN-90 Oscilo-Batente 2 Folhas',
      enHud: 'FIN-72 / FIN-90 Double Tilt & Turn',
      ptShort: 'Oscilo-Batente FIN-72/90',
      enShort: 'Tilt & Turn FIN-72/90',
      baseUw: 1.14,
      baseRw: 42
    },
    correr: {
      ptHud: 'FIN-Slide Elevadora de Correr Nivelada',
      enHud: 'FIN-Slide Flush Lift & Slide Terrace',
      ptShort: 'Elevadora FIN-Slide',
      enShort: 'FIN-Slide Terrace Door',
      baseUw: 1.18,
      baseRw: 41
    },
    patrimonio: {
      ptHud: 'FIN-72 Classic-line Reabilitação Histórica',
      enHud: 'FIN-72 Classic-line Heritage Porto Rehab',
      ptShort: 'Reabilitação Classic-line',
      enShort: 'Heritage Classic-line',
      baseUw: 1.15,
      baseRw: 43
    },
    porta: {
      ptHud: 'Porta Arquitetónica FIN-Door + Fixo Lateral',
      enHud: 'FIN-Door Security Entry + Glazed Sidelight',
      ptShort: 'Porta Entrada FIN-Door',
      enShort: 'FIN-Door Security Entry',
      baseUw: 1.12,
      baseRw: 43
    }
  };

  function createGraniteTexture() {
    var c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#B4AEA2';
    ctx.fillRect(0, 0, 128, 128);
    for (var i = 0; i < 650; i++) {
      var x = (i * 53) % 128;
      var y = (i * 97) % 128;
      ctx.fillStyle = (i % 3 === 0) ? '#847E73' : ((i % 2 === 0) ? '#D5CFC3' : '#58534B');
      ctx.globalAlpha = 0.36;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    return tex;
  }

  var syncStudioLanguageHook = null;

  function initStudio3D() {
    var canvas = document.getElementById('pwCanvas3D');
    var wrap = document.getElementById('pwWebglWrap');
    var fallback = document.getElementById('pwFallback');
    if (!canvas || !wrap) return;

    if (typeof window.THREE === 'undefined') {
      canvas.hidden = true;
      if (fallback) fallback.hidden = false;
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      canvas.hidden = true;
      if (fallback) fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 60);

    var state = {
      sys: 'oscilo',
      wCm: 180,
      hCm: 175,
      openPct: 45,
      blindPct: 25,
      core: 'kab_sable',
      glass: 'triplo40',
      autoOrbit: !prefersReducedMotion,
      isVisible: true,
      isDragging: false,
      prevX: 0,
      prevY: 0,
      theta: 0.44,
      phi: 1.24,
      radius: 5.95,
      targetTheta: 0.44,
      targetPhi: 1.24,
      targetRadius: 5.95,
      aspectScale: 1.0,
      lookY: 1.15
    };

    /* Studio Lighting */
    var hemi = new THREE.HemisphereLight(0xF6F8FC, 0x7A746C, 0.85);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xFFF7EC, 1.08);
    keyLight.position.set(4.5, 6.8, 5.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    var sd = 4.2;
    keyLight.shadow.camera.left = -sd;
    keyLight.shadow.camera.right = sd;
    keyLight.shadow.camera.top = sd;
    keyLight.shadow.camera.bottom = -sd;
    keyLight.shadow.bias = -0.0007;
    scene.add(keyLight);

    var extSun = new THREE.DirectionalLight(0xDCEBFF, 0.72);
    extSun.position.set(-4.6, 5.2, -5.8);
    scene.add(extSun);

    var root = new THREE.Group();
    scene.add(root);

    var geoPool = [];
    var matPool = [];
    var texPool = [];
    var articulators = [];
    var blindGroupRef = null;

    function tGeo(g) { geoPool.push(g); return g; }
    function tMat(m) { matPool.push(m); return m; }
    function tTex(t) { texPool.push(t); return t; }

    function clearModel() {
      while (root.children.length > 0) root.remove(root.children[0]);
      for (var i = 0; i < geoPool.length; i++) geoPool[i].dispose();
      for (var j = 0; j < matPool.length; j++) matPool[j].dispose();
      for (var k = 0; k < texPool.length; k++) texPool[k].dispose();
      geoPool = [];
      matPool = [];
      texPool = [];
      articulators = [];
      blindGroupRef = null;
    }

    function box(w, h, d, mat, x, y, z, shadow) {
      var m = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w, h, d)), mat);
      m.position.set(x, y, z);
      m.castShadow = shadow !== false;
      m.receiveShadow = shadow !== false;
      return m;
    }

    /* Dual-Face Finstral Profile Bar (Exterior KAB Cladding on -Z, Interior PVC/Oak on +Z) */
    function makeDualBar(w, h, totalD, matExt, matInt, x, y, z) {
      var grp = new THREE.Group();
      grp.position.set(x, y, z);
      var halfD = totalD / 2;
      grp.add(box(w, h, halfD, matExt, 0, 0, -halfD / 2, true));
      grp.add(box(w, h, halfD, matInt, 0, 0, halfD / 2, true));
      return grp;
    }

    function makeRectangularFrame(outerW, outerH, barThick, depth, matExt, matInt) {
      var grp = new THREE.Group();
      var halfH = outerH / 2;
      var halfW = outerW / 2;
      /* Top & bottom rails */
      grp.add(makeDualBar(outerW, barThick, depth, matExt, matInt, 0, halfH - barThick / 2, 0));
      grp.add(makeDualBar(outerW, barThick, depth, matExt, matInt, 0, -halfH + barThick / 2, 0));
      /* Left & right stiles */
      var sideH = Math.max(0.05, outerH - barThick * 2);
      grp.add(makeDualBar(barThick, sideH, depth, matExt, matInt, -halfW + barThick / 2, 0, 0));
      grp.add(makeDualBar(barThick, sideH, depth, matExt, matInt, halfW - barThick / 2, 0, 0));
      return grp;
    }

    function makeMultiPaneGlass(glassW, glassH, isTriple, matGlass, matSpacer) {
      var grp = new THREE.Group();
      var offsets = isTriple ? [-0.016, 0, 0.016] : [-0.012, 0.012];
      for (var i = 0; i < offsets.length; i++) {
        grp.add(box(glassW, glassH, 0.005, matGlass, 0, 0, offsets[i], false));
      }
      /* Warm-edge perimeter thermal spacer bar */
      var spD = isTriple ? 0.034 : 0.024;
      grp.add(box(glassW, 0.012, spD, matSpacer, 0, glassH / 2 - 0.006, 0, false));
      grp.add(box(glassW, 0.012, spD, matSpacer, 0, -glassH / 2 + 0.006, 0, false));
      return grp;
    }

    function applyKinematics() {
      var t = state.openPct / 100;
      for (var i = 0; i < articulators.length; i++) {
        var a = articulators[i];
        if (a.type === 'swingY') {
          a.node.rotation.y = a.sign * a.maxRad * t;
        } else if (a.type === 'tiltX') {
          a.node.rotation.x = a.maxRad * t;
        } else if (a.type === 'slideX') {
          a.node.position.x = a.closedX + a.travelX * t;
        }
      }

      if (blindGroupRef) {
        var bt = state.blindPct / 100;
        var slats = blindGroupRef.children;
        var totalSlats = slats.length;
        for (var s = 0; s < totalSlats; s++) {
          var threshold = s / totalSlats;
          slats[s].visible = bt > threshold && bt > 0.01;
        }
      }
    }

    function buildWindowSystem() {
      clearModel();

      var coreCfg = CORES[state.core] || CORES.kab_sable;
      var isTriple = state.glass === 'triplo40';
      var isFloorSystem = (state.sys === 'correr' || state.sys === 'porta');

      /* Convert cm to WebGL meters (100 cm = 1.15 units for crisp architectural presence) */
      var uScale = 0.0108;
      var openW = state.wCm * uScale;
      var openH = state.hCm * uScale;
      if (isFloorSystem && openH < 1.95) {
        openH = 2.08;
      }

      var sillY = isFloorSystem ? 0.14 : 0.62;
      var centerY = sillY + openH / 2;
      state.lookY = centerY - 0.04;

      var texGranite = tTex(createGraniteTexture());

      var matExt = tMat(new THREE.MeshStandardMaterial({
        color: coreCfg.extHex,
        roughness: 0.38,
        metalness: 0.32
      }));

      var matInt = tMat(new THREE.MeshStandardMaterial({
        color: coreCfg.intHex,
        roughness: coreCfg.intOak ? 0.52 : 0.42,
        metalness: 0.04
      }));

      var matGranite = tMat(new THREE.MeshStandardMaterial({
        map: texGranite,
        roughness: 0.72
      }));

      var matWallInt = tMat(new THREE.MeshStandardMaterial({
        color: 0xF3F2EE,
        roughness: 0.86
      }));

      var matWallExt = tMat(new THREE.MeshStandardMaterial({
        color: state.sys === 'patrimonio' ? 0xA84332 : 0xE2DFD7,
        roughness: 0.78
      }));

      var matFloorInt = tMat(new THREE.MeshStandardMaterial({
        color: 0xC9A67D,
        roughness: 0.52
      }));

      var matTerraceExt = tMat(new THREE.MeshStandardMaterial({
        color: 0x9C9890,
        roughness: 0.76
      }));

      var matGlass = tMat(new THREE.MeshStandardMaterial({
        color: isTriple ? 0xCBE3F0 : 0xD8ECF6,
        transparent: true,
        opacity: isTriple ? 0.34 : 0.27,
        roughness: 0.07,
        metalness: 0.18
      }));

      var matSpacer = tMat(new THREE.MeshStandardMaterial({
        color: 0x2B2E33,
        roughness: 0.45
      }));

      var matHandle = tMat(new THREE.MeshStandardMaterial({
        color: 0xD2D6DC,
        roughness: 0.24,
        metalness: 0.86
      }));

      var matBlind = tMat(new THREE.MeshStandardMaterial({
        color: coreCfg.extHex === 0xF0EFEA ? 0xDFDDD6 : 0x35393F,
        roughness: 0.48,
        metalness: 0.25
      }));

      /* 1. Architectural Cutaway Floor Plinth (+Z = Interior Oak Floor, -Z = Exterior Terrace/Granite) */
      var wallTotalW = openW + 1.05;
      var wallTotalH = sillY + openH + 0.46;
      var wallThick = 0.30;

      root.add(box(wallTotalW + 0.16, 0.12, 1.86, tMat(new THREE.MeshStandardMaterial({
        color: 0x23262B,
        roughness: 0.8
      })), 0, 0.04, 0, false));
      root.add(box(wallTotalW, 0.04, 0.88, matFloorInt, 0, 0.12, 0.44, false));
      root.add(box(wallTotalW, 0.04, 0.88, matTerraceExt, 0, 0.12, -0.44, false));

      /* 2. Dual-Face Masonry Wall Reveal Surrounding the Window Opening (+Z plaster, -Z facade) */
      var sidePillarW = (wallTotalW - openW) / 2;
      var topLintelH = wallTotalH - (sillY + openH);

      function addWallBlock(bw, bh, bx, by) {
        if (bw <= 0.01 || bh <= 0.01) return;
        root.add(box(bw, bh, wallThick / 2, matWallExt, bx, by, -wallThick / 4, true));
        root.add(box(bw, bh, wallThick / 2, matWallInt, bx, by, wallThick / 4, true));
      }

      /* Left & Right Masonry Piers */
      addWallBlock(sidePillarW, wallTotalH - 0.14, -openW / 2 - sidePillarW / 2, 0.14 + (wallTotalH - 0.14) / 2);
      addWallBlock(sidePillarW, wallTotalH - 0.14, openW / 2 + sidePillarW / 2, 0.14 + (wallTotalH - 0.14) / 2);
      /* Top Lintel */
      addWallBlock(openW, topLintelH, 0, sillY + openH + topLintelH / 2);
      /* Bottom Breast Wall (for non-floor windows) */
      if (!isFloorSystem) {
        addWallBlock(openW, sillY - 0.14, 0, 0.14 + (sillY - 0.14) / 2);
      }

      /* 3. Traditional Porto Granite Sill (Peitoril) & Heritage Granite Cantaria Surround */
      root.add(box(openW + 0.14, 0.055, wallThick + 0.10, matGranite, 0, sillY - 0.01, -0.02, true));

      if (state.sys === 'patrimonio') {
        var cantW = 0.11;
        root.add(box(cantW, openH + 0.12, 0.05, matGranite, -openW / 2 - cantW / 2 + 0.01, centerY, -wallThick / 2 - 0.02, true));
        root.add(box(cantW, openH + 0.12, 0.05, matGranite, openW / 2 + cantW / 2 - 0.01, centerY, -wallThick / 2 - 0.02, true));
        root.add(box(openW + cantW * 2, 0.13, 0.06, matGranite, 0, sillY + openH + 0.06, -wallThick / 2 - 0.025, true));
      }

      /* 4. Outer Fixed Finstral Multi-Chamber Subframe (Aro Fixo) */
      var frameT = 0.072;
      var frameD = 0.095;
      var outerFrame = makeRectangularFrame(openW, openH, frameT, frameD, matExt, matInt);
      outerFrame.position.set(0, centerY, 0);
      root.add(outerFrame);

      var innerW = openW - frameT * 2;
      var innerH = openH - frameT * 2;

      /* 5. Build Selected Architectural System Typology */
      if (state.sys === 'oscilo') {
        /* Central Mullion + Left Swing Leaf + Right Tilt-Inward (Verão/Inverno) Leaf */
        var sashW = innerW / 2 - 0.006;
        var sashT = 0.058;
        var sashD = 0.082;

        /* Left Leaf: Hinged on Left (-X), Swings Inward (+Z) */
        var leftPivot = new THREE.Group();
        leftPivot.position.set(-innerW / 2, centerY, 0.01);
        var leftLeaf = new THREE.Group();
        leftLeaf.position.set(sashW / 2, 0, 0);
        leftLeaf.add(makeRectangularFrame(sashW, innerH, sashT, sashD, matExt, matInt));
        leftLeaf.add(makeMultiPaneGlass(sashW - sashT * 2, innerH - sashT * 2, isTriple, matGlass, matSpacer));
        /* Ergonomic interior handle */
        leftLeaf.add(box(0.022, 0.14, 0.045, matHandle, sashW / 2 - sashT * 0.5, -0.05, sashD / 2 + 0.025, false));
        leftPivot.add(leftLeaf);
        root.add(leftPivot);

        articulators.push({
          type: 'swingY',
          node: leftPivot,
          sign: 1,
          maxRad: 0.92
        });

        /* Right Leaf: Bottom-Hinged Oscilante (Tilts Inward at Top for Summer/Winter Micro-Ventilation) */
        var rightPivot = new THREE.Group();
        rightPivot.position.set(innerW / 4, centerY - innerH / 2, 0.01);
        var rightLeaf = new THREE.Group();
        rightLeaf.position.set(0, innerH / 2, 0);
        rightLeaf.add(makeRectangularFrame(sashW, innerH, sashT, sashD, matExt, matInt));
        rightLeaf.add(makeMultiPaneGlass(sashW - sashT * 2, innerH - sashT * 2, isTriple, matGlass, matSpacer));
        rightLeaf.add(box(0.022, 0.14, 0.045, matHandle, -sashW / 2 + sashT * 0.5, -0.05, sashD / 2 + 0.025, false));
        rightPivot.add(rightLeaf);
        root.add(rightPivot);

        articulators.push({
          type: 'tiltX',
          node: rightPivot,
          maxRad: 0.24
        });

      } else if (state.sys === 'correr') {
        /* FIN-Slide Panoramic Lift-and-Slide with Ultra-Slim Interlock & Flush Threshold */
        var panelW = innerW / 2 + 0.02;
        var slimT = 0.048;

        /* Right Fixed Panoramic Pane */
        var fixedPane = new THREE.Group();
        fixedPane.position.set(innerW / 4, centerY, -0.022);
        fixedPane.add(makeRectangularFrame(panelW, innerH, slimT, 0.065, matExt, matInt));
        fixedPane.add(makeMultiPaneGlass(panelW - slimT * 2, innerH - slimT * 2, isTriple, matGlass, matSpacer));
        root.add(fixedPane);

        /* Left Active Lift-and-Slide Leaf */
        var slideLeaf = new THREE.Group();
        var closedX = -innerW / 4;
        slideLeaf.position.set(closedX, centerY, 0.026);
        slideLeaf.add(makeRectangularFrame(panelW, innerH, slimT, 0.068, matExt, matInt));
        slideLeaf.add(makeMultiPaneGlass(panelW - slimT * 2, innerH - slimT * 2, isTriple, matGlass, matSpacer));
        slideLeaf.add(box(0.025, 0.26, 0.045, matHandle, -panelW / 2 + slimT * 0.65, -0.04, 0.05, false));
        root.add(slideLeaf);

        articulators.push({
          type: 'slideX',
          node: slideLeaf,
          closedX: closedX,
          travelX: panelW * 0.78
        });

      } else if (state.sys === 'patrimonio') {
        /* FIN-72 Classic-line Heritage Porto Rehab: Upper Transom (Bandeira) + Georgian Mullions (Quadrículas) */
        var transomH = innerH * 0.26;
        var casementH = innerH - transomH - 0.055;
        var transomBarY = centerY + innerH / 2 - transomH - 0.027;

        /* Horizontal Transom Bar */
        root.add(makeDualBar(innerW, 0.055, frameD, matExt, matInt, 0, transomBarY, 0));
        /* Upper Transom Glazing */
        var trGlass = makeMultiPaneGlass(innerW - 0.02, transomH - 0.01, isTriple, matGlass, matSpacer);
        trGlass.position.set(0, centerY + innerH / 2 - transomH / 2, 0);
        root.add(trGlass);
        /* Vertical Mullion in Upper Transom */
        root.add(makeDualBar(0.026, transomH, 0.045, matExt, matInt, 0, centerY + innerH / 2 - transomH / 2, 0));

        /* Dual Lower Heritage Casement Leaves with Exterior Georgian Bars */
        var hSashW = innerW / 2 - 0.005;
        var hSashT = 0.055;
        var hCenterY = sillY + frameT + casementH / 2;

        [-1, 1].forEach(function (side) {
          var piv = new THREE.Group();
          piv.position.set(side * (innerW / 2), hCenterY, 0.01);
          var lf = new THREE.Group();
          lf.position.set(-side * (hSashW / 2), 0, 0);
          lf.add(makeRectangularFrame(hSashW, casementH, hSashT, 0.078, matExt, matInt));
          lf.add(makeMultiPaneGlass(hSashW - hSashT * 2, casementH - hSashT * 2, isTriple, matGlass, matSpacer));
          /* 2 Horizontal Georgian Mullion Bars (Quadrículas) */
          lf.add(makeDualBar(hSashW - hSashT, 0.024, 0.046, matExt, matInt, 0, casementH * 0.17, 0));
          lf.add(makeDualBar(hSashW - hSashT, 0.024, 0.046, matExt, matInt, 0, -casementH * 0.17, 0));
          lf.add(box(0.02, 0.13, 0.04, matHandle, side * (hSashW / 2 - hSashT * 0.55), 0, 0.055, false));
          piv.add(lf);
          root.add(piv);

          articulators.push({
            type: 'swingY',
            node: piv,
            sign: -side,
            maxRad: 0.86
          });
        });

      } else {
        /* FIN-Door Architectural Security Entry Door + Lateral Glazed Sidelight */
        var sidelightW = Math.min(0.58, innerW * 0.32);
        var doorW = innerW - sidelightW - 0.05;
        var mullionX = innerW / 2 - sidelightW - 0.025;

        root.add(makeDualBar(0.05, innerH, frameD, matExt, matInt, mullionX, centerY, 0));

        var sideGlass = makeMultiPaneGlass(sidelightW - 0.01, innerH - 0.02, isTriple, matGlass, matSpacer);
        sideGlass.position.set(innerW / 2 - sidelightW / 2, centerY, 0);
        root.add(sideGlass);

        /* Hinged Monumental Entry Door Leaf */
        var doorPivot = new THREE.Group();
        doorPivot.position.set(-innerW / 2, centerY, 0.01);
        var doorLeaf = new THREE.Group();
        doorLeaf.position.set(doorW / 2, 0, 0);

        /* Solid Insulated Dual-Face Security Panel + Vertical Vision Glass Strip */
        doorLeaf.add(makeDualBar(doorW, innerH, 0.084, matExt, matInt, 0, 0, 0));
        /* Vertical architectural glass insert */
        doorLeaf.add(box(0.14, innerH * 0.68, 0.092, matGlass, doorW * 0.16, 0.04, 0, false));
        /* Tall Stainless Steel Pull Bar (Exterior & Interior) */
        doorLeaf.add(box(0.028, innerH * 0.62, 0.03, matHandle, doorW * 0.34, 0, -0.068, true));
        doorLeaf.add(box(0.028, 0.14, 0.045, matHandle, doorW * 0.34, -0.05, 0.062, false));

        doorPivot.add(doorLeaf);
        root.add(doorPivot);

        articulators.push({
          type: 'swingY',
          node: doorPivot,
          sign: 1,
          maxRad: 0.96
        });
      }

      /* 6. Integrated Airtight Monobloc Roller Blind (Estore Monobloco Estanque) on Exterior Face */
      if (state.sys !== 'porta') {
        root.add(makeDualBar(openW + 0.02, 0.13, frameD + 0.03, matExt, matInt, 0, sillY + openH + 0.05, -0.01));
        blindGroupRef = new THREE.Group();
        var slatCount = 20;
        var slatH = (openH - 0.06) / slatCount;
        for (var sl = 0; sl < slatCount; sl++) {
          var sy = (sillY + openH - 0.04) - (sl + 0.5) * slatH;
          var slatMesh = box(openW - 0.08, slatH * 0.88, 0.016, matBlind, 0, sy, -0.058, true);
          blindGroupRef.add(slatMesh);
        }
        root.add(blindGroupRef);
      }

      applyKinematics();
      syncMetricsAndSpec();
    }

    function formatNumPT(numStr) {
      return currentLang === 'pt' ? numStr.replace('.', ',') : numStr;
    }

    function syncMetricsAndSpec() {
      var sysCfg = SYSTEMS[state.sys] || SYSTEMS.oscilo;
      var coreCfg = CORES[state.core] || CORES.kab_sable;
      var isTriple = state.glass === 'triplo40';

      var uw = sysCfg.baseUw + (isTriple ? -0.32 : 0) + coreCfg.uwBonus;
      var rw = sysCfg.baseRw + (isTriple ? 3 : 0);
      var area = ((state.wCm / 100) * (state.hCm / 100)).toFixed(2);
      var classeLabel = uw <= 0.90 ? 'CLASSE+ A+' : 'CLASSE+ A';

      var elHud = document.getElementById('hudSysName');
      var elUw = document.getElementById('mUw');
      var elRw = document.getElementById('mRw');
      var elCl = document.getElementById('mClasse');
      var elAr = document.getElementById('mArea');
      var outW = document.getElementById('outW');
      var outH = document.getElementById('outH');
      var outO = document.getElementById('outOpen');
      var outB = document.getElementById('outBlind');
      var qSpec = document.getElementById('qSpec3D');

      if (elHud) elHud.textContent = currentLang === 'pt' ? sysCfg.ptHud : sysCfg.enHud;
      if (elUw) elUw.textContent = formatNumPT(uw.toFixed(2)) + ' W/m²K';
      if (elRw) elRw.textContent = rw + ' dB';
      if (elCl) elCl.textContent = classeLabel;
      if (elAr) elAr.textContent = formatNumPT(area) + ' m²';

      var wM = formatNumPT((state.wCm / 100).toFixed(2));
      var hM = formatNumPT((state.hCm / 100).toFixed(2));
      if (outW) outW.textContent = wM + ' m';
      if (outH) outH.textContent = hM + ' m';
      if (outO) outO.textContent = state.openPct + '%';
      if (outB) outB.textContent = state.blindPct + '%';

      if (qSpec) {
        var sName = currentLang === 'pt' ? sysCfg.ptShort : sysCfg.enShort;
        var cName = currentLang === 'pt' ? coreCfg.pt : coreCfg.en;
        var gName = isTriple
          ? (currentLang === 'pt' ? 'Triplo 40 mm' : 'Triple 40 mm')
          : (currentLang === 'pt' ? 'Duplo 30 mm' : 'Double 30 mm');
        qSpec.value =
          sName + ' · ' + wM + ' × ' + hM + ' m · ' +
          cName + ' · ' + gName + ' · Uw ' + formatNumPT(uw.toFixed(2)) + ' (' + classeLabel + ')';
      }
    }

    syncStudioLanguageHook = syncMetricsAndSpec;

    function resizeRenderer() {
      var rect = wrap.getBoundingClientRect();
      var w = Math.max(280, Math.floor(rect.width));
      var h = Math.max(260, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      state.aspectScale = camera.aspect < 1.2 ? 1.26 : (camera.aspect < 1.45 ? 1.1 : 1.0);
      camera.updateProjectionMatrix();
    }

    resizeRenderer();
    window.addEventListener('resize', resizeRenderer);

    /* Orbit Pointer & Wheel Interaction */
    wrap.addEventListener('pointerdown', function (e) {
      state.isDragging = true;
      state.prevX = e.clientX;
      state.prevY = e.clientY;
      state.autoOrbit = false;
      updateOrbitBtnUI();
      if (wrap.setPointerCapture) {
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    wrap.addEventListener('pointermove', function (e) {
      if (!state.isDragging) return;
      var dx = e.clientX - state.prevX;
      var dy = e.clientY - state.prevY;
      state.prevX = e.clientX;
      state.prevY = e.clientY;
      state.targetTheta -= dx * 0.008;
      state.targetPhi = Math.max(0.32, Math.min(1.48, state.targetPhi - dy * 0.0065));
    });

    function stopDrag() { state.isDragging = false; }
    wrap.addEventListener('pointerup', stopDrag);
    wrap.addEventListener('pointercancel', stopDrag);

    wrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      state.targetRadius = Math.max(3.6, Math.min(8.4, state.targetRadius + e.deltaY * 0.0035));
    }, { passive: false });

    /* Camera Presets (Interior +Z vs Exterior Facade -Z vs Sill Cutaway) */
    var camPills = document.querySelectorAll('.cam-pill');
    for (var cp = 0; cp < camPills.length; cp++) {
      camPills[cp].addEventListener('click', function () {
        for (var i = 0; i < camPills.length; i++) camPills[i].classList.remove('is-active');
        this.classList.add('is-active');
        var camMode = this.getAttribute('data-cam');
        state.autoOrbit = false;
        updateOrbitBtnUI();
        if (camMode === 'exterior') {
          state.targetTheta = Math.PI - 0.42;
          state.targetPhi = 1.24;
          state.targetRadius = 5.95;
        } else if (camMode === 'corte') {
          state.targetTheta = 1.18;
          state.targetPhi = 1.15;
          state.targetRadius = 4.85;
        } else {
          state.targetTheta = 0.44;
          state.targetPhi = 1.24;
          state.targetRadius = 5.95;
        }
      });
    }

    var orbitBtn = document.getElementById('orbitToggleBtn');
    var svgPause = document.getElementById('svgPause');
    var svgPlay = document.getElementById('svgPlay');

    function updateOrbitBtnUI() {
      if (!orbitBtn || !svgPause || !svgPlay) return;
      orbitBtn.setAttribute('aria-pressed', state.autoOrbit ? 'false' : 'true');
      svgPause.hidden = !state.autoOrbit;
      svgPlay.hidden = state.autoOrbit;
    }
    updateOrbitBtnUI();

    if (orbitBtn) {
      orbitBtn.addEventListener('click', function () {
        state.autoOrbit = !state.autoOrbit;
        updateOrbitBtnUI();
      });
    }

    /* Bind System, Core, Glazing & Sliders */
    var sysBtns = document.querySelectorAll('.sys-btn');
    for (var s = 0; s < sysBtns.length; s++) {
      sysBtns[s].addEventListener('click', function () {
        for (var i = 0; i < sysBtns.length; i++) {
          sysBtns[i].classList.remove('is-active');
          sysBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.sys = this.getAttribute('data-sys') || 'oscilo';
        buildWindowSystem();
      });
    }

    var coreBtns = document.querySelectorAll('.core-btn');
    for (var c = 0; c < coreBtns.length; c++) {
      coreBtns[c].addEventListener('click', function () {
        for (var i = 0; i < coreBtns.length; i++) {
          coreBtns[i].classList.remove('is-active');
          coreBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.core = this.getAttribute('data-core') || 'kab_sable';
        buildWindowSystem();
      });
    }

    var glassBtns = document.querySelectorAll('.glass-btn');
    for (var g = 0; g < glassBtns.length; g++) {
      glassBtns[g].addEventListener('click', function () {
        for (var i = 0; i < glassBtns.length; i++) {
          glassBtns[i].classList.remove('is-active');
          glassBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.glass = this.getAttribute('data-glass') || 'triplo40';
        buildWindowSystem();
      });
    }

    var elW = document.getElementById('vaoWidth');
    var elH = document.getElementById('vaoHeight');
    var elO = document.getElementById('sashOpen');
    var elB = document.getElementById('blindDrop');

    if (elW) elW.addEventListener('input', function () {
      state.wCm = parseInt(this.value, 10) || 180;
      buildWindowSystem();
    });
    if (elH) elH.addEventListener('input', function () {
      state.hCm = parseInt(this.value, 10) || 175;
      buildWindowSystem();
    });
    if (elO) elO.addEventListener('input', function () {
      state.openPct = parseInt(this.value, 10) || 0;
      applyKinematics();
      syncMetricsAndSpec();
    });
    if (elB) elB.addEventListener('input', function () {
      state.blindPct = parseInt(this.value, 10) || 0;
      applyKinematics();
      syncMetricsAndSpec();
    });

    var attachBtn = document.getElementById('attachVaoBtn');
    if (attachBtn) {
      attachBtn.addEventListener('click', function () {
        syncMetricsAndSpec();
        var sec = document.getElementById('orcamento');
        if (sec) sec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        var qName = document.getElementById('qName');
        if (qName) setTimeout(function () { qName.focus({ preventScroll: true }); }, 420);
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0]) state.isVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      io.observe(wrap);
    }

    buildWindowSystem();

    function animate() {
      requestAnimationFrame(animate);
      if (!state.isVisible || document.hidden) return;

      if (state.autoOrbit && !state.isDragging) {
        state.targetTheta = 0.44 + Math.sin(performance.now() * 0.0003) * 0.36;
      }

      state.theta += (state.targetTheta - state.theta) * 0.09;
      state.phi += (state.targetPhi - state.phi) * 0.09;
      state.radius += (state.targetRadius - state.radius) * 0.09;

      var effR = state.radius * state.aspectScale;
      var sinP = Math.sin(state.phi);
      camera.position.x = effR * sinP * Math.sin(state.theta);
      camera.position.y = effR * Math.cos(state.phi) + state.lookY * 0.65;
      camera.position.z = effR * sinP * Math.cos(state.theta);
      camera.lookAt(0, state.lookY, 0);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ------------------------------------------------------------------------
     5. MONOGRAPH OF REAL EXECUTED WORKS IN NORTHERN PORTUGAL
     ------------------------------------------------------------------------ */
  var OBRAS = [
    {
      ptTitle: 'Reabilitação na Rua Brito Capelo · Matosinhos',
      enTitle: 'Heritage Facade Rehabilitation · Rua Brito Capelo, Matosinhos',
      ptDesc: 'Fornecimento e montagem de caixilharia Finstral Classic-line na cor cinza sedoso com quadrículas exteriores e bandeira superior, respeitando integralmente a fachada histórica em cantaria de granito e revestimento cerâmico.',
      enDesc: 'Supply and certified installation of silk-grey Finstral Classic-line windows with exterior Georgian mullion bars and upper transoms, preserving a traditional glazed-brick and Porto granite heritage facade.',
      ptSys: 'Finstral FIN-72 Classic-line · Cinza Sedoso com quadrículas',
      enSys: 'Finstral FIN-72 Classic-line · Silk Grey with exterior mullions',
      ptGlass: 'Duplo baixo-emissivo, controlo solar & laminado acústico',
      enGlass: 'Low-E solar-control & acoustic laminated double glazing',
      ptLoc: 'Centro de Matosinhos · Grande Porto',
      enLoc: 'Central Matosinhos · Greater Porto',
      photos: [
        { src: 'assets/obra-matosinhos-detail.jpg', alt: 'Pormenor das janelas Finstral cinza sedoso com quadrículas exteriores em fachada cerâmica e cantaria de granito em Matosinhos' },
        { src: 'assets/obra-matosinhos-facade.jpg', alt: 'Vista geral do edifício histórico reabilitado pela Portwin na Rua Brito Capelo em Matosinhos' },
        { src: 'assets/obra-porto-azulejo-compare.jpg', alt: 'Comparação real de reabilitação histórica no Centro do Porto executada pela Portwin' }
      ]
    },
    {
      ptTitle: 'Moradia em Pedra de Granito · Paços de Gaiolo, Douro',
      enTitle: 'Granite Manor Residence · Paços de Gaiolo, Douro Valley',
      ptDesc: 'Intervenção completa em moradia tradicional de granito no Douro utilizando a série Finstral FIN-72 Slim-line capeada a Alumínio Sablé pelo exterior e PVC Branco Gravado no interior, equipada com ferragem Verão/Inverno.',
      enDesc: 'Full glazing intervention on a traditional Douro granite residence featuring Finstral FIN-72 Slim-line clad in Sablé Aluminium outside and embossed white PVC inside, with Summer/Winter ventilation hardware.',
      ptSys: 'Finstral FIN-72 Slim-line KAB (Alumínio Sablé / PVC Branco)',
      enSys: 'Finstral FIN-72 Slim-line KAB (Sablé Aluminium / White PVC)',
      ptGlass: 'Vidro duplo baixo-emissivo & laminado de segurança 30 mm',
      enGlass: '30 mm Low-E & laminated safety double glazing',
      ptLoc: 'Paços de Gaiolo · Marco de Canaveses / Douro',
      enLoc: 'Paços de Gaiolo · Douro Valley',
      photos: [
        { src: 'assets/obra-douro-granito.jpg', alt: 'Moradia em granito em Paços de Gaiolo no Douro equipada com caixilharia Finstral FIN-72 KAB pela Portwin' },
        { src: 'assets/obra-douro-interior.jpg', alt: 'Vista interior da janela Finstral FIN-72 com acabamento branco gravado sobre jardim em pedra no Douro' },
        { src: 'assets/facade-modern-white.jpg', alt: 'Arquitetura contemporânea com perfis estreitos Finstral' }
      ]
    },
    {
      ptTitle: 'Eficiência Máxima no Litoral Norte · Vila do Conde & Caminha',
      enTitle: 'Coastal Thermal Performance · Vila do Conde & Caminha',
      ptDesc: 'Soluções pensadas para exposição marítima atlântica: série FIN-90 com vidro triplo de 40 mm em Vila do Conde e série FIN-72 Nova-line KAB (folha totalmente oculta pelo exterior em alumínio verde especial) em Caminha.',
      enDesc: 'Engineered for Atlantic coastal exposure: FIN-90 frames with 40 mm triple solar glass in Vila do Conde alongside FIN-72 Nova-line KAB concealed-sash windows in special-effect green aluminium in Caminha.',
      ptSys: 'Finstral FIN-90 Classic & FIN-72 Nova-line KAB Folha Oculta',
      enSys: 'Finstral FIN-90 Classic & FIN-72 Nova-line Concealed Sash',
      ptGlass: 'Vidro triplo baixo-emissivo com proteção solar 40 mm',
      enGlass: '40 mm Low-E solar-control triple glazing',
      ptLoc: 'Vila do Conde & Seixas (Caminha)',
      enLoc: 'Vila do Conde & Caminha · Northern Coast',
      photos: [
        { src: 'assets/obra-viladoconde-fin90.jpg', alt: 'Moradia em Vila do Conde equipada com janelas Finstral FIN-90 de vidro triplo 40 mm pela Portwin' },
        { src: 'assets/obra-viladoconde-entry.jpg', alt: 'Porta de entrada e janelas Finstral instaladas pela Portwin em Vila do Conde' },
        { src: 'assets/obra-caminha-novaline.jpg', alt: 'Casa senhorial em cantaria de granito em Caminha com caixilharia Finstral FIN-72 Nova-line KAB de folha oculta' }
      ]
    },
    {
      ptTitle: 'Porta Arquitetónica & Estore Monobloco · Perafita & Rio Tinto',
      enTitle: 'Architectural Entry & Airtight Monobloc · Perafita & Rio Tinto',
      ptDesc: 'Renovação integral de moradias no Grande Porto conjugando portas de entrada de segurança Finstral e caixilharia FIN-72 Nova-line KAB com estore monobloco estanque integrado, eliminando qualquer infiltração de ar entre caixa e caixilho.',
      enDesc: 'Complete residential upgrades in Greater Porto combining Finstral multi-point security entry doors with FIN-72 Nova-line KAB windows and airtight integrated monobloc roller shutters.',
      ptSys: 'Porta Finstral + FIN-72 Nova-line KAB com Estore Monobloco',
      enSys: 'Finstral Security Door + FIN-72 Nova-line Airtight Monobloc',
      ptGlass: 'Vidro duplo baixo-emissivo + isolamento térmico de caixa',
      enGlass: 'Low-E double glazing + zero-draft insulated shutter box',
      ptLoc: 'Perafita (Matosinhos) & Rio Tinto · Grande Porto',
      enLoc: 'Perafita & Rio Tinto · Greater Porto',
      photos: [
        { src: 'assets/obra-perafita-porta.jpg', alt: 'Porta de entrada arquitetónica Finstral antracite instalada pela Portwin em Perafita, Matosinhos' },
        { src: 'assets/obra-riotinto-equipa.jpg', alt: 'Viatura e equipa técnica própria da Portwin durante montagem de caixilharia Finstral FIN-72 KAB no Grande Porto' },
        { src: 'assets/entry-door-finstral.jpg', alt: 'Porta de entrada Finstral de alta segurança e isolamento térmico' }
      ]
    }
  ];

  var activeObraIndex = 0;
  var renderObraHook = null;

  function initObrasMonograph() {
    var tabs = document.querySelectorAll('.obra-tab');
    var mainImg = document.getElementById('obraMainImg');
    var thumbsWrap = document.getElementById('obraThumbs');
    var elTitle = document.getElementById('odTitle');
    var elDesc = document.getElementById('odDesc');
    var elSys = document.getElementById('odSys');
    var elGlass = document.getElementById('odGlass');
    var elLoc = document.getElementById('odLoc');

    if (!tabs.length || !mainImg || !thumbsWrap) return;

    function renderObra(idx) {
      activeObraIndex = idx;
      var ob = OBRAS[idx] || OBRAS[0];
      var isPt = currentLang === 'pt';

      if (elTitle) elTitle.textContent = isPt ? ob.ptTitle : ob.enTitle;
      if (elDesc) elDesc.textContent = isPt ? ob.ptDesc : ob.enDesc;
      if (elSys) elSys.textContent = isPt ? ob.ptSys : ob.enSys;
      if (elGlass) elGlass.textContent = isPt ? ob.ptGlass : ob.enGlass;
      if (elLoc) elLoc.textContent = isPt ? ob.ptLoc : ob.enLoc;

      mainImg.src = ob.photos[0].src;
      mainImg.alt = ob.photos[0].alt;

      thumbsWrap.innerHTML = '';
      ob.photos.forEach(function (ph, pIdx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'obra-thumb-btn' + (pIdx === 0 ? ' is-active' : '');
        btn.setAttribute('aria-label', (isPt ? 'Ver fotografia ' : 'View photo ') + (pIdx + 1));

        var img = document.createElement('img');
        img.src = ph.src;
        img.alt = '';
        img.loading = 'lazy';
        btn.appendChild(img);

        btn.addEventListener('click', function () {
          mainImg.src = ph.src;
          mainImg.alt = ph.alt;
          var all = thumbsWrap.querySelectorAll('.obra-thumb-btn');
          for (var i = 0; i < all.length; i++) all[i].classList.remove('is-active');
          btn.classList.add('is-active');
        });

        thumbsWrap.appendChild(btn);
      });
    }

    renderObraHook = function () { renderObra(activeObraIndex); };

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].classList.remove('is-active');
          tabs[j].setAttribute('aria-selected', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-selected', 'true');
        renderObra(parseInt(this.getAttribute('data-obra'), 10) || 0);
      });
    }

    renderObra(0);
  }

  /* ------------------------------------------------------------------------
     6. LANGUAGE SWITCHER (PT-PT | EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = currentLang === 'pt' ? 'pt-PT' : 'en';

    var dict = I18N[currentLang];
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }

    var btns = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute('data-lang') === currentLang;
      btns[b].classList.toggle('is-active', active);
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    if (syncStudioLanguageHook) syncStudioLanguageHook();
    if (renderObraHook) renderObraHook();
  }

  function initLangSwitch() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyLanguage(this.getAttribute('data-lang'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. VALIDATED TECHNICAL QUOTE FORM -> mailto:info@portwin.pt
     ------------------------------------------------------------------------ */
  function initQuoteForm() {
    var form = document.getElementById('pwQuoteForm');
    var errBox = document.getElementById('qfError');
    var okBox = document.getElementById('qfSuccess');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (errBox) errBox.hidden = true;

      var name = (document.getElementById('qName').value || '').trim();
      var phone = (document.getElementById('qPhone').value || '').trim();
      var email = (document.getElementById('qEmail').value || '').trim();
      var city = (document.getElementById('qConcelho').value || '').trim();
      var workType = document.getElementById('qWorkType').value;
      var count = document.getElementById('qVaosCount').value;
      var spec3d = document.getElementById('qSpec3D').value;
      var notes = (document.getElementById('qNotes').value || '').trim();
      var rgpd = document.getElementById('qRgpd').checked;

      var isPt = currentLang === 'pt';

      if (!name || !phone || !email || !city) {
        if (errBox) {
          errBox.textContent = isPt
            ? 'Por favor, preencha o seu nome, contacto telefónico, e-mail e concelho da obra para prepararmos o orçamento.'
            : 'Please complete your name, phone number, email address, and project municipality.';
          errBox.hidden = false;
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errBox) {
          errBox.textContent = isPt
            ? 'Por favor, introduza um endereço de e-mail válido.'
            : 'Please enter a valid email address.';
          errBox.hidden = false;
        }
        return;
      }

      if (!rgpd) {
        if (errBox) {
          errBox.textContent = isPt
            ? 'Por favor, confirme a autorização RGPD para enviarmos a resposta ao seu pedido.'
            : 'Please confirm GDPR data processing consent so we can reply to your enquiry.';
          errBox.hidden = false;
        }
        return;
      }

      var subject = (isPt ? 'Pedido de Orçamento / Visita Técnica: ' : 'Technical Quote Request: ') + city + ' (' + count + ')';
      var lines = [
        isPt ? 'Exmos. Senhores — Equipa Técnica Portwin, Lda.,' : 'Dear Portwin Technical Team,',
        '',
        isPt ? 'Solicito contacto técnico / orçamento referente ao seguinte projeto:' : 'I would like to request a technical consultation / quote for the following project:',
        '',
        '- Nome / Name: ' + name,
        '- Telemóvel / Phone: ' + phone,
        '- E-mail: ' + email,
        '- Localidade / Location: ' + city,
        '- Intervenção / Scope: ' + workType,
        '- N.º de Vãos / Openings: ' + count,
        '- Configuração 3D / 3D Spec: ' + spec3d,
        notes ? ('- Notas / Notes: ' + notes) : '',
        '',
        isPt ? 'Com os melhores cumprimentos,' : 'Kind regards,',
        name
      ].filter(Boolean).join('\r\n');

      if (okBox) okBox.hidden = false;
      window.location.href =
        'mailto:info@portwin.pt?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(lines);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    runHeroEntrance();
    initNavigationAndModals();
    initStudio3D();
    initObrasMonograph();
    initLangSwitch();
    initQuoteForm();
  });
})();
