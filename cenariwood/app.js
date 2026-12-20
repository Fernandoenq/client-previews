/* ==========================================================================
   Cenariwood® — Trilingual (PT-PT / EN / FR) & 2D Millwork Elevation Engine
   Scale 1:25 SVG Blueprint in Millimeters (mm): Custom Wardrobes, Kitchens,
   Sloped-Ceiling Attic Closets & Non-Standard Interior Doors.
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    pt: {
      skip: 'Saltar para o conteúdo principal',
      brand_sub: 'Roupeiros & Cozinhas · Palmela',
      nav_works: 'Obras & Fabrico',
      nav_2d: 'Configurador 2D (mm)',
      nav_factory: 'Fábrica & Garantias',
      nav_quote: 'Orçamentos & Exposições',
      cta_header: 'Pedir Orçamento',
      hero_h1: 'Cozinhas, roupeiros e portas de interior fabricados ao milímetro em Palmela.',
      hero_lead:
        'Desde 2009 que concebemos, produzimos na nossa unidade industrial em Quinta do Anjo e instalamos com equipas próprias mobiliário por medida com continuidade total de acabamentos entre cozinha, suites, closets e portas de interior.',
      hero_btn_2d: 'Desenhar Alçado em 2D',
      hero_btn_quote: 'Solicitar Projeto & Orçamento',
      c1_dt: 'PME Líder 2024 & Top 5%',
      c1_dd: 'Distinguida entre as melhores PME de Portugal (2022–2024) pela solidez e capacidade fabril',
      c2_dt: 'Fabrico Próprio · Desde 2009',
      c2_dd: 'Gabinete técnico e maquinaria CNC de precisão em Quinta do Anjo — Palmela (Grande Lisboa)',
      c3_dt: '5 Anos de Garantia',
      c3_dd: 'Montagem assegurada por equipas próprias de instalação e assistência pós-venda dedicada',
      c4_dt: 'Continuidade Arquitetónica',
      c4_dd: 'Portas de interior, roupeiros e móveis de banho executados exatamente no mesmo material',
      rev_lbl_closed: 'Roupeiro 4 portas à face · Vista exterior',
      rev_lbl_open: 'Roupeiro 4 portas · Organização interior em Linho Cancún',
      rev_closed: 'Fechado',
      rev_open: 'Interior',
      pf_h2: 'Quatro linhas de fabrico próprio com rigor técnico de fábrica.',
      pf_sub: 'Projetos reais instalados em moradias, apartamentos e empreendimentos em Portugal.',
      f_all: 'Todas as Linhas',
      f_kit: 'Cozinhas por Medida',
      f_ward: 'Roupeiros & Closets',
      f_door: 'Portas & Complementar',
      btn_load_2d: 'Simular medidas no Configurador 2D →',
      st_h2: 'Configurador 2D de alçado técnico e modulação ao milímetro.',
      st_sub: 'Ensaie largura, pé-direito, tetos inclinados e divisão interior antes da medição técnica em obra.',
      lbl_line: 'Linha de fabrico por medida',
      ln_ward: 'Roupeiro Embutido',
      ln_kit: 'Cozinha por Medida',
      ln_closet: 'Closet / Estante Sótão',
      ln_door: 'Porta de Interior',
      lbl_w: 'Largura do vão',
      lbl_h: 'Pé-direito / altura',
      lbl_roof: 'Geometria superior',
      rf_flat: 'Teto Direito',
      rf_slope: 'Sótão Inclinado',
      lbl_view: 'Modo de desenho 2D',
      vw_ext: 'Frentes / Portas',
      vw_int: 'Interior / Módulos',
      lbl_finish: 'Família de acabamento coordenado',
      fn_lac: 'Lacado Branco Mate',
      fn_wal: 'Nogueira & Grafite',
      fn_tau: 'Taupe & Carvalho',
      btn_attach: 'Anexar Alçado ao Orçamento',
      btn_svg: 'Descarregar Alçado (.SVG)',
      m1_dt: 'Divisão de Módulos',
      m2_dt: 'Área Frontal Útil',
      m3_dt: 'Cota & Remate',
      m4_dt: 'Fabrico & Garantia',
      fc_h2: 'Somos fabricantes: gabinete técnico, CNC e montagem sob o mesmo teto.',
      fc_sub: 'Controlo integral desde o projeto 3D/CAD em Palmela até à afinação final das ferragens na sua casa ou empreendimento.',
      ct_h2: 'Peça o seu orçamento sem compromisso ou visite as exposições.',
      ct_sub: 'Atendimento técnico personalizado em Português, Inglês e Francês para particulares e profissionais.',
      anacom_fixo: '(Chamada para a rede fixa nacional)',
      anacom_movel: '(Chamada para a rede móvel nacional)',
      fm_title: 'Pedido de Orçamento & Estudo Técnico',
      fm_submit: 'Enviar Pedido para info@cenariwood.pt',
      ck_text: 'Utilizamos apenas cookies técnicos essenciais ao funcionamento desta página. Cookies analíticos opcionais só são ativados mediante consentimento explícito (CNPD / RGPD).',
      ck_rej: 'Rejeitar Opcionais',
      ck_acc: 'Aceitar Cookies'
    },
    en: {
      skip: 'Skip to main content',
      brand_sub: 'Custom Wardrobes & Kitchens · Lisbon South',
      nav_works: 'Portfolio & Lines',
      nav_2d: '2D Elevation Studio (mm)',
      nav_factory: 'Factory & 5-Yr Warranty',
      nav_quote: 'Quotes & Showrooms',
      cta_header: 'Request Quote',
      hero_h1: 'Custom kitchens, wardrobes, and interior doors manufactured to the millimeter in Portugal.',
      hero_lead:
        'Since 2009, we design, CNC-manufacture at our Palmela industrial plant (Greater Lisbon), and install with in-house crews bespoke cabinetry matching finishes seamlessly across kitchens, closets, bathrooms, and interior doors.',
      hero_btn_2d: 'Design 2D Elevation',
      hero_btn_quote: 'Request Project & Quote',
      c1_dt: 'PME Líder 2024 & Top 5%',
      c1_dd: 'Ranked among Portugal’s Top 5% / Top 10% performing SMEs (2022–2024) for industrial reliability',
      c2_dt: 'In-House Plant · Est. 2009',
      c2_dd: 'Dedicated technical engineering office and CNC millwork lines in Quinta do Anjo — Palmela',
      c3_dt: '5-Year Written Warranty',
      c3_dd: 'Installed exclusively by our own factory-trained fitting teams with full after-sales support',
      c4_dt: 'Unified Architectural Finishes',
      c4_dd: 'Interior doors, wardrobes, and bath vanities crafted in the exact same lacquer or wood veneer',
      rev_lbl_closed: 'Flush 4-door built-in wardrobe · Exterior view',
      rev_lbl_open: '4-door wardrobe · Cancún Linen interior organization',
      rev_closed: 'Closed',
      rev_open: 'Interior',
      pf_h2: 'Four in-house manufacturing lines built with factory precision.',
      pf_sub: 'Real residential and multi-unit installations across Greater Lisbon, Setúbal, and Portugal.',
      f_all: 'All Product Lines',
      f_kit: 'Custom Kitchens',
      f_ward: 'Wardrobes & Closets',
      f_door: 'Interior Doors & Bath',
      btn_load_2d: 'Load dimensions in 2D Studio →',
      st_h2: '2D millimeter elevation & interior module configurator.',
      st_sub: 'Test opening width, ceiling height, sloped attic pitches, and internal layout before our site survey.',
      lbl_line: 'Custom manufacturing line',
      ln_ward: 'Built-In Wardrobe',
      ln_kit: 'Bespoke Kitchen',
      ln_closet: 'Walk-In / Attic Wall',
      ln_door: 'Custom Interior Door',
      lbl_w: 'Opening width',
      lbl_h: 'Ceiling / total height',
      lbl_roof: 'Ceiling geometry',
      rf_flat: 'Flat Ceiling',
      rf_slope: 'Sloped Attic',
      lbl_view: '2D drawing mode',
      vw_ext: 'Exterior Fronts',
      vw_int: 'Interior Modules',
      lbl_finish: 'Coordinated finish family',
      fn_lac: 'Matte White Lacquer',
      fn_wal: 'Walnut & Graphite',
      fn_tau: 'Taupe & Smoked Oak',
      btn_attach: 'Attach 2D Spec to Quote',
      btn_svg: 'Download 2D Elevation (.SVG)',
      m1_dt: 'Module Division',
      m2_dt: 'Front Surface Area',
      m3_dt: 'Trim & Geometry',
      m4_dt: 'Plant & Warranty',
      fc_h2: 'True manufacturers: technical office, CNC production, and fitting under one roof.',
      fc_sub: 'End-to-end quality control from CAD shop drawings in Palmela to final hinge alignment on site.',
      ct_h2: 'Request a no-obligation quote or visit our showrooms.',
      ct_sub: 'Personalized technical service in Portuguese, English, and French for homeowners, architects, and trade partners.',
      anacom_fixo: '(Call to Portuguese national fixed network)',
      anacom_movel: '(Call to Portuguese national mobile network)',
      fm_title: 'Request a Quote & Technical Study',
      fm_submit: 'Send Request to info@cenariwood.pt',
      ck_text: 'We only use strictly necessary technical cookies. Optional analytics cookies require explicit opt-in consent (GDPR / CNPD).',
      ck_rej: 'Reject Optional',
      ck_acc: 'Accept Cookies'
    },
    fr: {
      skip: 'Aller au contenu principal',
      brand_sub: 'Placards & Cuisines sur Mesure · Palmela',
      nav_works: 'Réalisations',
      nav_2d: 'Configurateur 2D (mm)',
      nav_factory: 'Usine & Garantie 5 Ans',
      nav_quote: 'Devis & Expositions',
      cta_header: 'Demander un Devis',
      hero_h1: 'Cuisines, placards et portes intérieures fabriqués au millimètre près au Portugal.',
      hero_lead:
        'Depuis 2009, nous concevons, fabriquons dans notre usine de Quinta do Anjo (Palmela — Grand Lisbonne) et posons avec nos propres équipes vos menuiseries sur mesure en parfaite continuité de finitions.',
      hero_btn_2d: 'Dessiner Élévation 2D',
      hero_btn_quote: 'Demander Projet & Devis',
      c1_dt: 'PME Líder 2024 & Top 5%',
      c1_dd: 'Classée parmi les 5 % meilleures PME du Portugal (2022–2024) pour sa solidité industrielle',
      c2_dt: 'Fabricant · Depuis 2009',
      c2_dd: 'Bureau d’études technique et usinage CNC de précision à Quinta do Anjo — Palmela',
      c3_dt: 'Garantie 5 Ans',
      c3_dd: 'Pose assurée par nos propres équipes internes d’installation et service après-vente dédié',
      c4_dt: 'Harmonie des Finitions',
      c4_dd: 'Portes intérieures, dressings et meubles de bain réalisés exactement dans le même matériau',
      rev_lbl_closed: 'Placard 4 portes affleurantes · Vue extérieure',
      rev_lbl_open: 'Placard 4 portes · Aménagement intérieur Lin Cancún',
      rev_closed: 'Fermé',
      rev_open: 'Intérieur',
      pf_h2: 'Quatre lignes de fabrication interne à la précision industrielle.',
      pf_sub: 'Projets réels installés dans des villas, appartements et programmes neufs au Portugal.',
      f_all: 'Toutes les Lignes',
      f_kit: 'Cuisines sur Mesure',
      f_ward: 'Placards & Dressings',
      f_door: 'Portes & Mobilier',
      btn_load_2d: 'Simuler dans le Configurateur 2D →',
      st_h2: 'Configurateur 2D d’élévation technique au millimètre.',
      st_sub: 'Testez largeur, hauteur sous plafond, combles inclinés et aménagement intérieur avant relevé sur place.',
      lbl_line: 'Ligne de fabrication sur mesure',
      ln_ward: 'Placard Intégré',
      ln_kit: 'Cuisine sur Mesure',
      ln_closet: 'Dressing / Sous-Pente',
      ln_door: 'Porte Intérieure',
      lbl_w: 'Largeur de baie',
      lbl_h: 'Hauteur sous plafond',
      lbl_roof: 'Géométrie plafond',
      rf_flat: 'Plafond Droit',
      rf_slope: 'Combles Inclinés',
      lbl_view: 'Vue du plan 2D',
      vw_ext: 'Façades / Portes',
      vw_int: 'Intérieur / Modules',
      lbl_finish: 'Famille de finitions coordonnées',
      fn_lac: 'Laqué Blanc Mat',
      fn_wal: 'Noyer & Graphite',
      fn_tau: 'Taupe & Chêne Fumé',
      btn_attach: 'Joindre le Plan 2D au Devis',
      btn_svg: 'Télécharger Plan 2D (.SVG)',
      m1_dt: 'Division Modules',
      m2_dt: 'Surface Frontale',
      m3_dt: 'Finition & Plafond',
      m4_dt: 'Usine & Garantie',
      fc_h2: 'Nous sommes fabricants : bureau technique, CNC et pose sous le même toit.',
      fc_sub: 'Maîtrise complète depuis les plans d’exécution à Palmela jusqu’au réglage final chez vous.',
      ct_h2: 'Demandez votre devis gratuit ou visitez nos expositions.',
      ct_sub: 'Accompagnement personnalisé en portugais, anglais et français pour particuliers, architectes et distributeurs.',
      anacom_fixo: '(Appel vers le réseau fixe national portugais)',
      anacom_movel: '(Appel vers le réseau mobile national portugais)',
      fm_title: 'Demande de Devis & Étude Technique',
      fm_submit: 'Envoyer la Demande à info@cenariwood.pt',
      ck_text: 'Nous utilisons uniquement des cookies techniques essentiels. Les cookies analytiques optionnels nécessitent votre accord explicite (RGPD / CNPD).',
      ck_rej: 'Refuser Optionnels',
      ck_acc: 'Accepter'
    }
  };

  const state = {
    lang: 'pt',
    wardrobeHero: 'closed', // closed | open
    line: 'roupeiro',       // roupeiro | cozinha | closet | porta
    widthMm: 2800,
    heightMm: 2550,
    roof: 'straight',       // straight | sloped
    view: 'interior',       // exterior | interior
    finish: 'lacquer'       // lacquer | walnut | taupe
  };

  // --- Cookie Bar (CNPD / RGPD Symmetric Choice) ---
  const cookieBar = document.getElementById('cookie-bar');
  try {
    if (localStorage.getItem('cw_cookie_pref')) {
      cookieBar.hidden = true;
    }
  } catch (_) {}

  document.getElementById('ck-reject').addEventListener('click', () => {
    cookieBar.hidden = true;
    try { localStorage.setItem('cw_cookie_pref', 'essential_only'); } catch (_) {}
  });
  document.getElementById('ck-accept').addEventListener('click', () => {
    cookieBar.hidden = true;
    try { localStorage.setItem('cw_cookie_pref', 'accepted'); } catch (_) {}
  });
  document.getElementById('btn-open-cookies').addEventListener('click', () => {
    cookieBar.hidden = false;
  });

  // --- Hero Closed / Interior Wardrobe Reveal ---
  const heroWardImg = document.getElementById('hero-wardrobe-img');
  const revCap = document.getElementById('reveal-caption');
  const revBtns = Array.from(document.querySelectorAll('[data-wardrobe-view]'));

  function updateHeroReveal() {
    const dict = I18N[state.lang];
    if (state.wardrobeHero === 'open') {
      heroWardImg.src = 'assets/roupeiro-quatro-portas-aberto.jpg';
      revCap.textContent = dict.rev_lbl_open;
    } else {
      heroWardImg.src = 'assets/roupeiro-quatro-portas-fechado.jpg';
      revCap.textContent = dict.rev_lbl_closed;
    }
    revBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.wardrobeView === state.wardrobeHero));
  }

  revBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wardrobeHero = btn.dataset.wardrobeView;
      updateHeroReveal();
    });
  });

  // --- Language Switcher (PT | EN | FR) ---
  const langBtns = Array.from(document.querySelectorAll('[data-set-lang]'));
  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : lang;
    document.documentElement.dataset.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    langBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.setLang === lang));
    updateHeroReveal();
    renderElevation();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  // --- Portfolio Filter ---
  const pills = Array.from(document.querySelectorAll('.pill'));
  const cards = Array.from(document.querySelectorAll('.work-card'));

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const f = pill.dataset.filter;
      pills.forEach((p) => p.classList.toggle('is-active', p === pill));
      cards.forEach((c) => {
        c.hidden = !(f === 'all' || c.dataset.cat === f);
      });
    });
  });

  // --- 2D Elevation & Millimeter Millwork Studio ---
  const svgEl = document.getElementById('millwork-svg');
  const inpW = document.getElementById('inp-width');
  const inpH = document.getElementById('inp-height');
  const outW = document.getElementById('out-width');
  const outH = document.getElementById('out-height');
  const sheetCode = document.getElementById('sheet-code');
  const specHead = document.getElementById('spec-headline');
  const specDet = document.getElementById('spec-detail');
  const mModules = document.getElementById('m-modules');
  const mArea = document.getElementById('m-area');
  const mTrim = document.getElementById('m-trim');
  const mWarranty = document.getElementById('m-warranty');

  const lineBtns = Array.from(document.querySelectorAll('[data-line]'));
  const roofBtns = Array.from(document.querySelectorAll('[data-roof]'));
  const viewBtns = Array.from(document.querySelectorAll('[data-view]'));
  const finBtns = Array.from(document.querySelectorAll('[data-finish]'));

  const FINISH_PALETTES = {
    lacquer: {
      front: '#F4F4F0',
      frontAlt: '#EAEAE3',
      stroke: '#3D423A',
      carcass: '#E6E1D6',
      counter: '#222422',
      label: { pt: 'Lacado Branco Mate', en: 'Matte White Lacquer', fr: 'Laqué Blanc Mat' }
    },
    walnut: {
      front: '#8B6547',
      frontAlt: '#383B38',
      stroke: '#241B14',
      carcass: '#E3DCD1',
      counter: '#EFECE6',
      label: { pt: 'Nogueira & Grafite Mate', en: 'Walnut & Matte Graphite', fr: 'Noyer & Graphite Mat' }
    },
    taupe: {
      front: '#B8AFA3',
      frontAlt: '#695748',
      stroke: '#362F2A',
      carcass: '#E7E1D6',
      counter: '#FAF8F5',
      label: { pt: 'Taupe Mate & Carvalho Fumado', en: 'Matte Taupe & Smoked Oak', fr: 'Taupe & Chêne Fumé' }
    }
  };

  function syncStudioControls() {
    if (state.line === 'porta') {
      inpW.min = '700';
      inpW.max = '1600';
      inpW.step = '50';
      if (state.widthMm > 1600) state.widthMm = 950;
    } else {
      inpW.min = '1200';
      inpW.max = '4600';
      inpW.step = '100';
      if (state.widthMm < 1200) state.widthMm = 2800;
    }
    inpW.value = String(state.widthMm);
    inpH.value = String(state.heightMm);
    outW.textContent = `${state.widthMm} mm`;
    outH.textContent = `${state.heightMm} mm`;

    lineBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.line === state.line));
    roofBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.roof === state.roof));
    viewBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.view === state.view));
    finBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.finish === state.finish));
  }

  function renderElevation() {
    const W = state.widthMm;
    const H = state.heightMm;
    const isSloped = state.roof === 'sloped';
    const isInterior = state.view === 'interior';
    const pal = FINISH_PALETTES[state.finish];

    // Map physical dimensions onto SVG drawing stage (max box: x=120..710, y=72..406)
    const maxPxW = 550;
    const maxPxH = 316;
    const drawW = state.line === 'porta'
      ? Math.round(160 + ((W - 700) / 900) * 170)
      : Math.round(250 + ((W - 1200) / 3400) * (maxPxW - 250));
    const drawH = Math.round(235 + ((H - 2000) / 900) * (maxPxH - 235));

    const x0 = Math.round((820 - drawW) / 2);
    const x1 = x0 + drawW;
    const yBottom = 404;
    const yTop = yBottom - drawH;

    // Sloped ceiling drops right side starting at 48% of width
    const kneeDropPx = isSloped ? Math.round(drawH * 0.34) : 0;
    const slopeStartX = Math.round(x0 + drawW * 0.46);

    function roofYAt(x) {
      if (!isSloped || x <= slopeStartX) return yTop;
      const t = (x - slopeStartX) / Math.max(1, x1 - slopeStartX);
      return Math.round(yTop + t * kneeDropPx);
    }

    const plinthH = state.line === 'porta' ? 0 : 14;
    const trimH = 8;
    const yWorkBottom = yBottom - plinthH;

    // Polygon path for outer cabinet/door boundary
    const polyPts = isSloped
      ? `${x0},${yBottom} ${x0},${yTop} ${slopeStartX},${yTop} ${x1},${yTop + kneeDropPx} ${x1},${yBottom}`
      : `${x0},${yBottom} ${x0},${yTop} ${x1},${yTop} ${x1},${yBottom}`;

    let bodySvg = '';
    let modSummary = '';
    let headline = '';
    let detail = '';

    if (state.line === 'roupeiro' || state.line === 'closet') {
      const targetModMm = state.line === 'closet' ? 680 : 560;
      const numMods = Math.max(2, Math.min(8, Math.round(W / targetModMm)));
      const modMm = Math.round(W / numMods);
      const modPx = drawW / numMods;
      modSummary = `${numMods} × ${modMm} mm`;

      // Base carcass fill clipped to sloped roof polygon
      bodySvg += `
        <defs>
          <clipPath id="unitClip">
            <polygon points="${polyPts}" />
          </clipPath>
        </defs>
        <g clip-path="url(#unitClip)">
          <rect x="${x0}" y="${yTop}" width="${drawW}" height="${drawH}" fill="${isInterior ? pal.carcass : pal.front}" />
      `;

      // Plinth & ceiling trim
      bodySvg += `<rect x="${x0}" y="${yWorkBottom}" width="${drawW}" height="${plinthH}" fill="#D6D2C7" stroke="${pal.stroke}" stroke-width="1"/>`;

      for (let i = 0; i < numMods; i++) {
        const mx = x0 + i * modPx;
        const mxNext = mx + modPx;
        const localTop = Math.max(roofYAt(mx), roofYAt(mxNext)) + trimH;

        if (!isInterior && state.line === 'roupeiro') {
          // Flush exterior doors with vertical recessed handle groove
          const fillCol = i % 2 === 0 ? pal.front : pal.front;
          bodySvg += `
            <rect x="${mx.toFixed(1)}" y="${yTop}" width="${modPx.toFixed(1)}" height="${drawH - plinthH}" fill="${fillCol}" stroke="${pal.stroke}" stroke-width="1.2"/>
            <line x1="${(i % 2 === 0 ? mxNext - 7 : mx + 7).toFixed(1)}" y1="${yWorkBottom - 135}" x2="${(i % 2 === 0 ? mxNext - 7 : mx + 7).toFixed(1)}" y2="${yWorkBottom - 78}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linecap="round"/>
          `;
        } else {
          // Interior organization: upper luggage shelf + alternating hanging rail / 4-drawer tower / shelves
          const shelfY = Math.min(yWorkBottom - 120, localTop + 36);
          bodySvg += `<line x1="${mx.toFixed(1)}" y1="${shelfY}" x2="${mxNext.toFixed(1)}" y2="${shelfY}" stroke="${pal.stroke}" stroke-width="1.8"/>`;

          if (i % 3 === 1) {
            // 4-drawer soft-close chest + upper shelves
            const drTop = yWorkBottom - 96;
            for (let d = 0; d < 4; d++) {
              const dy = drTop + d * 24;
              bodySvg += `
                <rect x="${(mx + 3).toFixed(1)}" y="${dy}" width="${(modPx - 6).toFixed(1)}" height="22" fill="${pal.front}" stroke="${pal.stroke}" stroke-width="1"/>
                <line x1="${(mx + modPx * 0.36).toFixed(1)}" y1="${dy + 7}" x2="${(mx + modPx * 0.64).toFixed(1)}" y2="${dy + 7}" stroke="${pal.stroke}" stroke-width="1.4"/>
              `;
            }
            // Mid shelves above drawers
            const midCount = Math.max(1, Math.floor((drTop - shelfY) / 34));
            for (let s = 1; s <= midCount; s++) {
              const sy = shelfY + s * ((drTop - shelfY) / (midCount + 1));
              bodySvg += `<line x1="${(mx + 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(mxNext - 3).toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${pal.stroke}" stroke-width="1.3"/>`;
            }
          } else if (i % 3 === 2 && numMods >= 4) {
            // Full shelving stack (linen / shoe organizer)
            const sCount = Math.max(3, Math.floor((yWorkBottom - shelfY) / 36));
            for (let s = 1; s < sCount; s++) {
              const sy = shelfY + (s * (yWorkBottom - shelfY)) / sCount;
              bodySvg += `<line x1="${(mx + 3).toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(mxNext - 3).toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${pal.stroke}" stroke-width="1.3"/>`;
            }
          } else {
            // Chrome hanging rail + stylized coat hangers
            const railY = shelfY + 14;
            bodySvg += `<line x1="${(mx + 4).toFixed(1)}" y1="${railY}" x2="${(mxNext - 4).toFixed(1)}" y2="${railY}" stroke="#5F685A" stroke-width="2.2"/>`;
            for (let h = 0; h < 3; h++) {
              const hx = mx + modPx * (0.26 + h * 0.24);
              bodySvg += `
                <line x1="${hx.toFixed(1)}" y1="${railY}" x2="${hx.toFixed(1)}" y2="${railY + 8}" stroke="#6B7366" stroke-width="1.1"/>
                <path d="M ${(hx - 8).toFixed(1)} ${railY + 16} L ${hx.toFixed(1)} ${railY + 8} L ${(hx + 8).toFixed(1)} ${railY + 16} V ${railY + 58} H ${(hx - 8).toFixed(1)} Z" fill="#F9F8F4" fill-opacity="0.78" stroke="#8C897E" stroke-width="0.9"/>
              `;
            }
            // Lower shoe shelf
            bodySvg += `<line x1="${(mx + 3).toFixed(1)}" y1="${yWorkBottom - 28}" x2="${(mxNext - 3).toFixed(1)}" y2="${yWorkBottom - 28}" stroke="${pal.stroke}" stroke-width="1.4"/>`;
          }
        }

        // Vertical structural divider (19mm panel) + bottom module width label
        if (i > 0) {
          bodySvg += `<line x1="${mx.toFixed(1)}" y1="${yTop}" x2="${mx.toFixed(1)}" y2="${yWorkBottom}" stroke="${pal.stroke}" stroke-width="2"/>`;
        }
      }

      bodySvg += `</g>`;
      bodySvg += `<polygon points="${polyPts}" fill="none" stroke="#171A16" stroke-width="2.6" stroke-linejoin="round"/>`;

      // Individual module width ticks below unit
      for (let i = 0; i < numMods; i++) {
        const cx = x0 + (i + 0.5) * modPx;
        bodySvg += `<text x="${cx.toFixed(1)}" y="${yBottom + 18}" text-anchor="middle" fill="#464A42" font-size="8.2" font-weight="700">${modMm}</text>`;
      }

      const lineTitle = state.line === 'closet'
        ? (state.lang === 'en' ? 'WALK-IN / ATTIC MILLWORK' : state.lang === 'fr' ? 'DRESSING SOUS-PENTE' : 'CLOSET / ESTANTE SÓTÃO')
        : (state.lang === 'en' ? 'BUILT-IN WARDROBE' : state.lang === 'fr' ? 'PLACARD INTÉGRÉ' : 'ROUPEIRO EMBUTIDO');

      headline = state.lang === 'en'
        ? `${lineTitle} · ${numMods} Symmetrical Bays (${modMm} mm each) · ${pal.label.en}`
        : state.lang === 'fr'
        ? `${lineTitle} · ${numMods} Modules (${modMm} mm/module) · ${pal.label.fr}`
        : `${lineTitle} · ${numMods} Corpos à Medida (${modMm} mm/módulo) · ${pal.label.pt}`;

      detail = state.lang === 'en'
        ? 'Includes 80 mm technical plinth, ceiling scribe filler, soft-close drawer chests, and installation by Cenariwood’s in-house team (5-Year Warranty).'
        : state.lang === 'fr'
        ? 'Inclut plinthe de 80 mm, fileur d’ajustement au plafond, tiroirs amortis et pose par nos propres équipes Cenariwood (Garantie 5 Ans).'
        : 'Inclui rodapé técnico de 80 mm, remate superior de selagem ao teto, gavetões amortecidos e montagem por equipa própria Cenariwood (Garantia 5 Anos).';
    } else if (state.line === 'cozinha') {
      const numMods = Math.max(3, Math.min(7, Math.round(W / 600)));
      const modMm = Math.round(W / numMods);
      const modPx = drawW / numMods;
      modSummary = `${numMods} mód. · ~${modMm} mm`;

      const counterY = yWorkBottom - 102;
      const upperBottomY = counterY - 68;

      bodySvg += `
        <defs><clipPath id="kitClip"><polygon points="${polyPts}" /></clipPath></defs>
        <g clip-path="url(#kitClip)">
          <rect x="${x0}" y="${yTop}" width="${drawW}" height="${drawH}" fill="#F6F5F0"/>
          <rect x="${x0}" y="${yWorkBottom}" width="${drawW}" height="${plinthH}" fill="#2B2E29"/>
      `;

      for (let i = 0; i < numMods; i++) {
        const mx = x0 + i * modPx;
        const isTallTower = i === 0 || (numMods >= 5 && i === 1);

        if (isTallTower) {
          // Tall 600mm Fridge / Oven Column to ceiling
          bodySvg += `<rect x="${mx.toFixed(1)}" y="${yTop}" width="${modPx.toFixed(1)}" height="${drawH - plinthH}" fill="${pal.frontAlt}" stroke="${pal.stroke}" stroke-width="1.4"/>`;
          if (i === 1 || numMods < 5) {
            // Built-in eye-level oven + microwave
            bodySvg += `
              <rect x="${(mx + 7).toFixed(1)}" y="${counterY - 52}" width="${(modPx - 14).toFixed(1)}" height="46" rx="2" fill="#171A16" stroke="#8C9188" stroke-width="1.1"/>
              <rect x="${(mx + 12).toFixed(1)}" y="${counterY - 38}" width="${(modPx - 24).toFixed(1)}" height="24" fill="#2A2F2B"/>
              <rect x="${(mx + 7).toFixed(1)}" y="${counterY - 88}" width="${(modPx - 14).toFixed(1)}" height="30" rx="2" fill="#171A16" stroke="#8C9188" stroke-width="1.1"/>
            `;
          } else if (isInterior) {
            // Integrated fridge shelves indicator
            for (let fs = 1; fs <= 4; fs++) {
              const fy = yTop + fs * 52;
              bodySvg += `<line x1="${(mx + 8).toFixed(1)}" y1="${fy}" x2="${(mx + modPx - 8).toFixed(1)}" y2="${fy}" stroke="#ECEAE3" stroke-width="1.1" stroke-dasharray="3 2"/>`;
            }
          }
        } else {
          // Base cabinet + Stone Countertop + Upper wall cabinet to ceiling
          bodySvg += `
            <rect x="${mx.toFixed(1)}" y="${counterY}" width="${modPx.toFixed(1)}" height="${yWorkBottom - counterY}" fill="${isInterior ? pal.carcass : pal.front}" stroke="${pal.stroke}" stroke-width="1.3"/>
            <line x1="${mx.toFixed(1)}" y1="${counterY + 34}" x2="${(mx + modPx).toFixed(1)}" y2="${counterY + 34}" stroke="${pal.stroke}" stroke-width="1"/>
            <line x1="${mx.toFixed(1)}" y1="${counterY + 68}" x2="${(mx + modPx).toFixed(1)}" y2="${counterY + 68}" stroke="${pal.stroke}" stroke-width="1"/>
            <rect x="${mx.toFixed(1)}" y="${yTop}" width="${modPx.toFixed(1)}" height="${upperBottomY - yTop}" fill="${isInterior ? pal.carcass : pal.front}" stroke="${pal.stroke}" stroke-width="1.3"/>
          `;
          if (isInterior) {
            bodySvg += `<line x1="${(mx + 4).toFixed(1)}" y1="${yTop + (upperBottomY - yTop) * 0.52}" x2="${(mx + modPx - 4).toFixed(1)}" y2="${yTop + (upperBottomY - yTop) * 0.52}" stroke="${pal.stroke}" stroke-width="1.2"/>`;
          }
          // Sink on module 2, Induction Hob + Extractor on last-1 module
          if (i === (numMods >= 5 ? 2 : 1)) {
            const sx = mx + modPx * 0.5;
            bodySvg += `
              <path d="M ${sx} ${counterY - 4} V ${counterY - 22} A 7 7 0 0 1 ${sx + 12} ${counterY - 22} V ${counterY - 16}" fill="none" stroke="#3F4D14" stroke-width="2"/>
              <rect x="${(sx - 16).toFixed(1)}" y="${counterY + 2}" width="32" height="14" rx="2" fill="none" stroke="#5A6058" stroke-width="1.2" stroke-dasharray="3 2"/>
            `;
          } else if (i === numMods - 2 || (numMods === 3 && i === 2)) {
            const hx = mx + modPx * 0.5;
            bodySvg += `
              <rect x="${(hx - 20).toFixed(1)}" y="${counterY - 4.5}" width="40" height="3.5" fill="#171A16"/>
              <path d="M ${(hx - 22).toFixed(1)} ${upperBottomY + 14} H ${(hx + 22).toFixed(1)} L ${(hx + 10).toFixed(1)} ${upperBottomY} H ${(hx - 10).toFixed(1)} Z" fill="#636860"/>
            `;
          }
        }
      }

      // Continuous stone countertop across work zone
      const workStart = x0 + (numMods >= 5 ? 2 : 1) * modPx;
      bodySvg += `<rect x="${workStart.toFixed(1)}" y="${counterY - 5}" width="${(x1 - workStart).toFixed(1)}" height="6" fill="${pal.counter}" stroke="#171A16" stroke-width="0.9"/>`;
      bodySvg += `</g>`;
      bodySvg += `<polygon points="${polyPts}" fill="none" stroke="#171A16" stroke-width="2.6" stroke-linejoin="round"/>`;

      for (let i = 0; i < numMods; i++) {
        const cx = x0 + (i + 0.5) * modPx;
        bodySvg += `<text x="${cx.toFixed(1)}" y="${yBottom + 18}" text-anchor="middle" fill="#464A42" font-size="8.2" font-weight="700">${modMm}</text>`;
      }

      headline = state.lang === 'en'
        ? `CUSTOM KITCHEN · ${numMods} Ergonomic Modules (${numMods >= 5 ? '2 Tall Towers + ' : '1 Tower + '}Work Zone) · ${pal.label.en}`
        : state.lang === 'fr'
        ? `CUISINE SUR MESURE · ${numMods} Modules Ergonomiques · ${pal.label.fr}`
        : `COZINHA POR MEDIDA · ${numMods} Módulos (${numMods >= 5 ? '2 Colunas Técnicas + ' : '1 Coluna + '}Bancada) · ${pal.label.pt}`;

      detail = state.lang === 'en'
        ? 'Full-height upper cabinetry to ceiling, soft-close pan drawers, technical plumbing/electrical validation, and 5-year factory warranty.'
        : state.lang === 'fr'
        ? 'Meubles hauts toute hauteur, casseroliers à extraction totale, validation technique en usine et garantie 5 ans.'
        : 'Armários superiores até ao teto, gavetões de extração total, validação pelo gabinete técnico de Palmela e 5 anos de garantia.';
    } else if (state.line === 'porta') {
      modSummary = `1 folha · ${W} × ${H} mm`;
      const archW = 14;
      const leafX0 = x0 + archW;
      const leafW = drawW - archW * 2;
      const leafPts = isSloped
        ? `${leafX0},${yBottom} ${leafX0},${yTop + archW} ${slopeStartX},${yTop + archW} ${x1 - archW},${yTop + kneeDropPx + archW} ${x1 - archW},${yBottom}`
        : `${leafX0},${yBottom} ${leafX0},${yTop + archW} ${x1 - archW},${yTop + archW} ${x1 - archW},${yBottom}`;

      // Outer architrave (aduela por medida) + door leaf
      bodySvg += `
        <polygon points="${polyPts}" fill="${pal.frontAlt}" stroke="#171A16" stroke-width="2.4"/>
        <polygon points="${leafPts}" fill="${pal.front}" stroke="${pal.stroke}" stroke-width="1.8"/>
      `;

      // Lever handle at ~1020 mm ergonomic height
      const handleY = Math.round(yBottom - drawH * 0.42);
      const handleX = x1 - archW - 22;
      bodySvg += `
        <circle cx="${handleX}" cy="${handleY}" r="4.5" fill="#464A42"/>
        <rect x="${handleX - 18}" y="${handleY - 2}" width="20" height="4" rx="2" fill="#2A2D28"/>
        <circle cx="${handleX}" cy="${handleY + 14}" r="3" fill="none" stroke="#5A5F56" stroke-width="1.2"/>
      `;

      if (isInterior) {
        // Show 3 concealed 3D hinges + acoustic perimeter seal + solid core axis
        [0.16, 0.5, 0.84].forEach((ratio) => {
          const hy = Math.round(yTop + archW + (drawH - archW) * ratio);
          bodySvg += `
            <rect x="${leafX0 - 4}" y="${hy - 8}" width="8" height="16" rx="1.5" fill="#3F4D14"/>
            <text x="${leafX0 + 14}" y="${hy + 3}" fill="#3F4D14" font-size="7.5" font-weight="700">3D HINGE</text>
          `;
        });
        // Opening swing projection dashed lines
        bodySvg += `<path d="M ${leafX0} ${yTop + archW} L ${x1 - archW} ${(yTop + yBottom) / 2} L ${leafX0} ${yBottom}" fill="none" stroke="#7F9821" stroke-width="1.2" stroke-dasharray="5 4"/>`;
      }

      bodySvg += `<text x="${(x0 + x1) / 2}" y="${yBottom + 18}" text-anchor="middle" fill="#464A42" font-size="8.4" font-weight="700">ADUELA + FOLHA À MEDIDA (${W} mm)</text>`;

      headline = state.lang === 'en'
        ? `CUSTOM INTERIOR DOOR · Non-Standard Size ${W} × ${H} mm · ${pal.label.en}`
        : state.lang === 'fr'
        ? `PORTE INTÉRIEURE SUR MESURE · Cotes ${W} × ${H} mm · ${pal.label.fr}`
        : `PORTA DE INTERIOR À MEDIDA · Cota Especial ${W} × ${H} mm · ${pal.label.pt}`;

      detail = state.lang === 'en'
        ? 'Manufactured in the exact same lacquer or wood veneer as your wardrobes, with slim or wide architraves and optional sloped attic top.'
        : state.lang === 'fr'
        ? 'Fabriquée dans la même finition que vos placards, avec chambranle fin ou large et découpe possible pour combles.'
        : 'Executada exatamente no mesmo acabamento dos roupeiros, com aduela fina ou larga, dobradiças ocultas e opção inclinada para sótão.';
    }

    // Surrounding Architectural Dimension Arrows (Width top, Height left, Knee-wall right if sloped)
    const rightH = isSloped ? Math.round(H * 0.66) : H;

    const fullSvg = `
      <rect width="820" height="490" fill="#FCFCFA"/>
      <rect x="12" y="12" width="796" height="466" rx="6" fill="none" stroke="#DAD8CF" stroke-width="1.2"/>

      <!-- Floor slab reference line -->
      <line x1="48" y1="${yBottom}" x2="772" y2="${yBottom}" stroke="#8B8D84" stroke-width="1.4"/>

      <!-- Top Total Width Dimension (mm) -->
      <line x1="${x0}" y1="${yTop - 26}" x2="${x1}" y2="${yTop - 26}" stroke="#3F4D14" stroke-width="1.3"/>
      <line x1="${x0}" y1="${yTop - 33}" x2="${x0}" y2="${yTop - 10}" stroke="#3F4D14" stroke-width="1.1"/>
      <line x1="${x1}" y1="${yTop - 33}" x2="${x1}" y2="${yTop + kneeDropPx - 8}" stroke="#3F4D14" stroke-width="1.1" stroke-dasharray="3 2"/>
      <rect x="${(x0 + x1) / 2 - 54}" y="${yTop - 36}" width="108" height="19" rx="3" fill="#3F4D14"/>
      <text x="${(x0 + x1) / 2}" y="${yTop - 23.5}" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">${W} mm</text>

      <!-- Left Total Ceiling Height Dimension (mm) -->
      <line x1="${x0 - 30}" y1="${yTop}" x2="${x0 - 30}" y2="${yBottom}" stroke="#171A16" stroke-width="1.2"/>
      <line x1="${x0 - 37}" y1="${yTop}" x2="${x0 - 10}" y2="${yTop}" stroke="#171A16" stroke-width="1.1"/>
      <line x1="${x0 - 37}" y1="${yBottom}" x2="${x0 - 10}" y2="${yBottom}" stroke="#171A16" stroke-width="1.1"/>
      <rect x="${x0 - 44}" y="${(yTop + yBottom) / 2 - 30}" width="28" height="60" rx="3" fill="#171A16"/>
      <text x="${x0 - 27}" y="${(yTop + yBottom) / 2}" text-anchor="middle" fill="#FFFFFF" font-size="9" font-weight="700" transform="rotate(-90 ${x0 - 27} ${(yTop + yBottom) / 2})">${H} mm</text>

      ${isSloped ? `
        <!-- Right Attic Knee-Wall Dimension -->
        <line x1="${x1 + 26}" y1="${yTop + kneeDropPx}" x2="${x1 + 26}" y2="${yBottom}" stroke="#6E5038" stroke-width="1.2"/>
        <line x1="${x1 + 8}" y1="${yTop + kneeDropPx}" x2="${x1 + 33}" y2="${yTop + kneeDropPx}" stroke="#6E5038" stroke-width="1.1"/>
        <line x1="${x1 + 8}" y1="${yBottom}" x2="${x1 + 33}" y2="${yBottom}" stroke="#6E5038" stroke-width="1.1"/>
        <text x="${x1 + 40}" y="${(yTop + kneeDropPx + yBottom) / 2}" text-anchor="middle" fill="#6E5038" font-size="8.6" font-weight="700" transform="rotate(90 ${x1 + 40} ${(yTop + kneeDropPx + yBottom) / 2})">ESCONSO ${rightH} mm</text>
      ` : ''}

      <!-- Main Carpentry Unit -->
      ${bodySvg}

      <!-- Official Technical Sheet Title Stamp -->
      <text x="36" y="458" fill="#464A42" font-size="8.5" font-weight="700">CENARIWOOD® – ROUPEIROS E COZINHAS, LDA. · NIPC 509 037 895 · QUINTA DO ANJO, PALMELA</text>
      <text x="784" y="458" text-anchor="end" fill="#3F4D14" font-size="8.5" font-weight="700">ESCALA 1:25 · COTA EM MILÍMETROS (mm)</text>
    `;

    svgEl.innerHTML = fullSvg;

    // Calculate front area in m² (accounting for sloped triangle if sloped)
    const fullArea = (W / 1000) * (H / 1000);
    const netArea = isSloped ? fullArea * 0.89 : fullArea;

    const lineCodeMap = {
      roupeiro: 'ROUPEIRO EMBUTIDO',
      cozinha: 'COZINHA POR MEDIDA',
      closet: 'CLOSET / ESTANTE SÓTÃO',
      porta: 'PORTA DE INTERIOR À MEDIDA'
    };

    sheetCode.textContent = `ALÇADO TÉCNICO 1:25 · ${lineCodeMap[state.line]} (${W} × ${H} mm)`;
    mModules.textContent = modSummary;
    mArea.textContent = `${netArea.toFixed(2).replace('.', ',')} m²`;
    mTrim.textContent = isSloped
      ? (state.lang === 'en' ? 'Sloped Attic Fit' : state.lang === 'fr' ? 'Sous-pente sur mesure' : 'Recorte Sótão à Medida')
      : (state.lang === 'en' ? 'Flush Floor-to-Ceiling' : state.lang === 'fr' ? 'Toute hauteur' : 'À face · Teto direito');
    mWarranty.textContent = state.lang === 'en' ? 'Palmela · 5 Years' : state.lang === 'fr' ? 'Palmela · 5 Ans' : 'Palmela · 5 Anos';

    specHead.textContent = headline;
    specDet.textContent = detail;
  }

  // Controls Event Listeners
  lineBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.line = btn.dataset.line;
      if (state.line === 'closet') state.view = 'interior';
      if (state.line === 'porta') {
        state.widthMm = 950;
        state.heightMm = 2400;
      } else if (state.widthMm < 1600) {
        state.widthMm = 2800;
      }
      syncStudioControls();
      renderElevation();
    });
  });

  inpW.addEventListener('input', () => {
    state.widthMm = Number(inpW.value);
    outW.textContent = `${state.widthMm} mm`;
    renderElevation();
  });

  inpH.addEventListener('input', () => {
    state.heightMm = Number(inpH.value);
    outH.textContent = `${state.heightMm} mm`;
    renderElevation();
  });

  roofBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.roof = btn.dataset.roof;
      syncStudioControls();
      renderElevation();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      syncStudioControls();
      renderElevation();
    });
  });

  finBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.finish = btn.dataset.finish;
      syncStudioControls();
      renderElevation();
    });
  });

  // Portfolio Card Presets -> 2D Configurator
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [ln, w, h, rf, vw, fn] = btn.dataset.preset.split('|');
      state.line = ln;
      state.widthMm = Number(w);
      state.heightMm = Number(h);
      state.roof = rf;
      state.view = vw;
      state.finish = fn;
      syncStudioControls();
      renderElevation();
      document.getElementById('configurador-2d').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function build2DSpecTag() {
    const palName = FINISH_PALETTES[state.finish].label[state.lang];
    const roofName = state.roof === 'sloped' ? 'Sótão Inclinado' : 'Teto Direito';
    return `[Alçado 2D Cenariwood: ${state.line.toUpperCase()} | ${state.widthMm} x ${state.heightMm} mm | ${mModules.textContent} | ${roofName} | ${palName}]`;
  }

  document.getElementById('btn-attach-2d').addEventListener('click', () => {
    const notes = document.getElementById('f-notes');
    const tag = build2DSpecTag();
    const cleaned = notes.value.replace(/\[Alçado 2D Cenariwood:[^\]]+\]\s*/g, '').trim();
    notes.value = cleaned ? `${tag}\n${cleaned}` : `${tag}\nSolicito orçamento e agendamento de medição técnica para estas dimensões.`;

    const scopeSel = document.getElementById('f-scope');
    if (state.line === 'roupeiro' || state.line === 'closet') scopeSel.selectedIndex = 0;
    else if (state.line === 'cozinha') scopeSel.selectedIndex = 1;
    else if (state.line === 'porta') scopeSel.selectedIndex = 2;

    document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth', block: 'start' });
    notes.focus({ preventScroll: true });
  });

  document.getElementById('btn-download-2d').addEventListener('click', () => {
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '1230');
    clone.setAttribute('height', '735');
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cenariwood-alcado-2d-${state.line}-${state.widthMm}x${state.heightMm}mm.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  });

  // Quote Form -> info@cenariwood.pt
  const form = document.getElementById('quote-form');
  const formErr = document.getElementById('form-err');
  const formDone = document.getElementById('form-done');
  const doneMailto = document.getElementById('done-mailto');
  const doneCopy = document.getElementById('done-copy');
  let compiledText = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const prof = document.getElementById('f-profile').value;
    const email = document.getElementById('f-email').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const city = document.getElementById('f-city').value.trim();
    const scope = document.getElementById('f-scope').value;
    const notes = document.getElementById('f-notes').value.trim();
    const rgpd = document.getElementById('f-rgpd').checked;

    if (!name || !email || !email.includes('@') || !rgpd) {
      formErr.textContent =
        state.lang === 'en'
          ? 'Please enter your name, a valid email address, and confirm GDPR processing.'
          : state.lang === 'fr'
          ? 'Veuillez indiquer votre nom, un e-mail valide et accepter la politique RGPD.'
          : 'Por favor preencha o seu nome, um e-mail válido e confirme a autorização RGPD.';
      formErr.hidden = false;
      return;
    }
    formErr.hidden = true;

    const subject = `Pedido de Orçamento Cenariwood — ${scope}${city ? ' (' + city + ')' : ''}`;
    compiledText = [
      'Bom dia equipa técnica da Cenariwood,',
      '',
      'Solicito estudo e orçamento para fabrico e instalação por medida:',
      '',
      `Nome: ${name}`,
      `Perfil: ${prof}`,
      `E-mail: ${email}`,
      phone ? `Telefone: ${phone}` : null,
      city ? `Localidade / Obra: ${city}` : null,
      `Âmbito: ${scope}`,
      `Configuração 2D: ${build2DSpecTag()}`,
      notes ? `\nObservações:\n${notes}` : null
    ]
      .filter(Boolean)
      .join('\n');

    const href = 'mailto:info@cenariwood.pt?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compiledText);
    doneMailto.href = href;
    form.hidden = true;
    formDone.hidden = false;
    window.location.href = href;
  });

  doneCopy.addEventListener('click', async () => {
    if (!compiledText) return;
    try {
      await navigator.clipboard.writeText(compiledText);
      doneCopy.textContent = state.lang === 'en' ? 'Copied' : state.lang === 'fr' ? 'Copié' : 'Copiado';
    } catch (_) {}
  });

  // Initial Render
  syncStudioControls();
  renderElevation();
})();
