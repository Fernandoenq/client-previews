/* ==========================================================================
   MKT PRA TI — MOTION & INTERACTIVE STUDIO ENGINE
   - Sole smooth-scroll engine: Lenis connected to GSAP ScrollTrigger
   - Accessible word-by-word masked reveals (preserves aria-label)
   - Interactive Broadcast Showreel Switcher (Ariane's 3 real videos)
   - Interactive "Venda Mais, Grave Menos" Mode Comparator
   - Chip-based Live WhatsApp Briefing Configurator
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. INTERACTIVE DIRECTOR'S SHOWREEL CONSOLE (Real YouTube Productions)
  // ------------------------------------------------------------------------
  const CHANNELS = {
    ch1: {
      code: 'CH 01 · 2D & 3D LIP-SYNC',
      videoId: 'gNLOY4E6jLM',
      title: 'Comerciais Animados — Venda mais, grave menos',
      poster: 'assets/case-2d-3d.jpg',
      caption: 'Personagens animados com sincronia labial para apresentar produtos e serviços sem precisar gravar em estúdio.',
      specs: 'Formato 16:9 & 9:16 · Roteiro + Locução + Animação',
    },
    ch2: {
      code: 'CH 02 · PUBLICIDADE 3D SAÚDE & FITNESS',
      videoId: 'fvqZdpSiSk4',
      title: 'Campanha 3D para Academias, Clínicas e Estúdios',
      poster: 'assets/case-fitness.jpg',
      caption: 'Peça comercial 3D pensada para manter frequência de anúncios e captação de alunos e pacientes o ano inteiro.',
      specs: 'Animação 3D · Ideal para Clínicas, Pilates e Assessorias',
    },
    ch3: {
      code: 'CH 03 · REPORTAGEM & TRADUÇÃO EM CAMPO',
      videoId: 'uhAkhYxrxJY',
      title: 'Entrevista Bilíngue: Bicampeão da São Silvestre',
      poster: 'assets/case-saosilvestre.jpg',
      caption: 'Apuração jornalística presencial, entrevista internacional em inglês e legendagem em português por Ariane Pratti.',
      specs: 'Jornalismo Esportivo · Entrevista & Legendagem EN → PT',
    },
  };

  const screenEl = document.getElementById('monitorScreen');
  const codeEl = document.getElementById('monitorCode');
  const specsEl = document.getElementById('monitorSpecs');
  const channelBtns = document.querySelectorAll('[data-channel]');
  let activeChannelKey = 'ch1';

  function renderPoster(chKey, autoplay) {
    const ch = CHANNELS[chKey];
    if (!ch || !screenEl) return;
    activeChannelKey = chKey;

    channelBtns.forEach((b) => {
      const isMatch = b.getAttribute('data-channel') === chKey;
      b.classList.toggle('is-active', isMatch);
      b.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    if (codeEl) codeEl.textContent = ch.code;
    if (specsEl) specsEl.textContent = ch.specs;

    if (autoplay) {
      screenEl.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(ch.videoId) +
        '?autoplay=1&rel=0" title="' +
        ch.title.replace(/"/g, '') +
        '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    } else {
      screenEl.innerHTML =
        '<div class="monitor-stage__poster">' +
        '<img src="' + ch.poster + '" alt="' + ch.title.replace(/"/g, '') + '" width="800" height="500">' +
        '<div class="monitor-stage__overlay">' +
        '<button class="big-play-btn" type="button" id="playActiveChannel">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
        '<span>Reproduzir no palco</span>' +
        '</button>' +
        '<p class="monitor-stage__caption">' + ch.caption + '</p>' +
        '</div>' +
        '</div>';

      const playBtn = document.getElementById('playActiveChannel');
      if (playBtn) {
        playBtn.addEventListener('click', function () {
          renderPoster(activeChannelKey, true);
        });
      }
    }
  }

  channelBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-channel');
      renderPoster(key, false);
    });
  });

  const heroQuickPlay = document.getElementById('heroPlayShowreel');
  if (heroQuickPlay) {
    heroQuickPlay.addEventListener('click', function () {
      const target = document.getElementById('palco');
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      setTimeout(function () {
        renderPoster('ch1', true);
      }, 420);
    });
  }

  // Bind initial play button
  const initialPlayBtn = document.getElementById('playActiveChannel');
  if (initialPlayBtn) {
    initialPlayBtn.addEventListener('click', function () {
      renderPoster(activeChannelKey, true);
    });
  }

  // ------------------------------------------------------------------------
  // 2. INTERACTIVE COMPARATOR ("VENDA MAIS, GRAVE MENOS")
  // ------------------------------------------------------------------------
  const COMP_DATA = {
    mkt: [
      {
        label: 'Exposição na Câmera',
        val: 'Zero estresse',
        note: 'Avatares 2D/3D com sincronia labial vendem por você sem precisar gravar.',
      },
      {
        label: 'Estrutura Física',
        val: '100% Remoto',
        note: 'Sem aluguel de estúdio, iluminação, microfone de lapela ou deslocamento.',
      },
      {
        label: 'Ajustes de Roteiro',
        val: 'Edição rápida',
        note: 'Mudou preço ou condição? Ajustamos a fala e a cena sem regravar do zero.',
      },
      {
        label: 'Faturamento PJ',
        val: 'Nota Fiscal',
        note: 'Roteiro jornalístico + Canva Pro + vídeo pronto para Reels, Shorts e anúncios.',
      },
    ],
    trad: [
      {
        label: 'Exposição na Câmera',
        val: 'Horas gravando',
        note: 'Exige destravar na frente da lente, decorar texto e repetir dezenas de takes.',
      },
      {
        label: 'Estrutura Física',
        val: 'Custo elevado',
        note: 'Depende de agenda de cinegrafista, luz, áudio limpo e locação silenciosa.',
      },
      {
        label: 'Ajustes de Roteiro',
        val: 'Nova diária',
        note: 'Qualquer erro ou atualização de oferta obriga a montar cenário e regravar.',
      },
      {
        label: 'Constância Mensal',
        val: 'Gargalo na rotina',
        note: 'Médicos, gestores e donos de academia travam o marketing por falta de tempo.',
      },
    ],
  };

  const compBox = document.getElementById('comparatorBox');
  const compGrid = document.getElementById('comparisonGrid');
  const modeBtns = document.querySelectorAll('[data-comp-mode]');

  function setCompMode(mode) {
    if (!compBox || !compGrid || !COMP_DATA[mode]) return;
    compBox.setAttribute('data-mode', mode);
    modeBtns.forEach((b) => {
      const active = b.getAttribute('data-comp-mode') === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    compGrid.innerHTML = COMP_DATA[mode]
      .map(
        (item) =>
          '<div class="comp-metric">' +
          '<span class="comp-metric__label">' + item.label + '</span>' +
          '<span class="comp-metric__val">' + item.val + '</span>' +
          '<p class="comp-metric__note">' + item.note + '</p>' +
          '</div>'
      )
      .join('');

    if (!prefersReduced && window.gsap) {
      window.gsap.fromTo(
        '#comparisonGrid .comp-metric',
        { opacity: 0, y: 10, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.28, stagger: 0.04, ease: 'power3.out' }
      );
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      setCompMode(btn.getAttribute('data-comp-mode'));
    });
  });

  // ------------------------------------------------------------------------
  // 3. INTERACTIVE CHIP BRIEFING BUILDER → LIVE WHATSAPP PREVIEW
  // ------------------------------------------------------------------------
  const chips = document.querySelectorAll('.service-chip');
  const nameInput = document.getElementById('clientName');
  const companyInput = document.getElementById('clientSegment');
  const goalInput = document.getElementById('projectGoal');
  const bubbleEl = document.getElementById('waLiveBubble');
  const briefForm = document.getElementById('whatsappBriefForm');

  function getSelectedChips() {
    const selected = [];
    chips.forEach((c) => {
      if (c.getAttribute('aria-pressed') === 'true') {
        selected.push(c.getAttribute('data-chip-value'));
      }
    });
    return selected.length ? selected : ['Vídeo animado 2D/3D com sincronia labial'];
  }

  function composeMessage() {
    const name = (nameInput && nameInput.value.trim()) || 'Seu nome';
    const seg = (companyInput && companyInput.value.trim()) || '';
    const goal = (goalInput && goalInput.value.trim()) || '';
    const items = getSelectedChips();

    const lines = [
      'Olá Ariane! Acessei o novo site da *Mkt Pra ti* e quero solicitar um orçamento:',
      '',
      '• *Contato:* ' + name + (seg ? ' (' + seg + ')' : ''),
      '• *Frentes:* ' + items.join(', '),
    ];
    if (goal) {
      lines.push('• *Objetivo:* ' + goal);
    }
    return lines.join('\n');
  }

  function updateLiveBubble() {
    if (bubbleEl) bubbleEl.textContent = composeMessage();
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', function () {
      const current = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', current ? 'false' : 'true');
      updateLiveBubble();
    });
  });

  [nameInput, companyInput, goalInput].forEach((el) => {
    if (el) el.addEventListener('input', updateLiveBubble);
  });

  updateLiveBubble();

  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = composeMessage();
      const url = 'https://wa.me/5511985003667?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener');
    });
  }

  // ------------------------------------------------------------------------
  // 4. SMART MOBILE DOCK (Avoids duplicate CTA on Hero or Form screens)
  // ------------------------------------------------------------------------
  const mobileDock = document.querySelector('.mobile-dock');
  const heroPrimary = document.querySelector('.hero .btn--primary');
  const briefSection = document.getElementById('orcamento');
  if (mobileDock && 'IntersectionObserver' in window && heroPrimary) {
    const activeSet = new Set();
    mobileDock.classList.add('is-hidden');
    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeSet.add(entry.target);
          else activeSet.delete(entry.target);
        });
        mobileDock.classList.toggle('is-hidden', activeSet.size > 0);
      },
      { threshold: 0.15 }
    );
    dockObserver.observe(heroPrimary);
    if (briefSection) dockObserver.observe(briefSection);
  }

  // ------------------------------------------------------------------------
  // 5. LENIS SMOOTH SCROLL + GSAP CHOREOGRAPHY (Bypassed on Reduced Motion)
  // ------------------------------------------------------------------------
  if (prefersReduced || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  document.documentElement.classList.add('js-motion');
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Accessible word-by-word split helper (keeps aria-label on heading, skips inline tags if complex)
  function splitHeadingWords(el) {
    const plain = el.textContent.replace(/\s+/g, ' ').trim();
    if (!plain) return [];
    el.setAttribute('aria-label', plain);

    const nodes = Array.from(el.childNodes);
    el.innerHTML = '';
    const inners = [];

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            el.appendChild(document.createTextNode(' '));
          } else {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            mask.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.textContent = part;
            mask.appendChild(inner);
            el.appendChild(mask);
            inners.push(inner);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        mask.setAttribute('aria-hidden', 'true');
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.appendChild(node.cloneNode(true));
        mask.appendChild(inner);
        el.appendChild(mask);
        inners.push(inner);
      }
    });
    return inners;
  }

  // Composed Hero Entrance
  const heroHeading = document.querySelector('.hero__title');
  if (heroHeading) {
    const heroWords = splitHeadingWords(heroHeading);
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from(heroWords, {
      yPercent: 112,
      duration: 0.85,
      stagger: 0.032,
    })
      .from(
        ['.hero__lead', '.hero__ctas', '.hero__metrics'],
        {
          opacity: 0,
          y: 18,
          duration: 0.65,
          stagger: 0.08,
        },
        '-=0.52'
      )
      .from(
        ['.hero-stage__frame', '.founder-dock'],
        {
          opacity: 0,
          y: 24,
          scale: 0.96,
          duration: 0.8,
          stagger: 0.12,
        },
        '-=0.65'
      );
  }

  // Section Headings Word Stagger + Supporting Reveal
  document.querySelectorAll('.section-header h2').forEach((h2) => {
    const words = splitHeadingWords(h2);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 108,
      duration: 0.78,
      stagger: 0.028,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: h2,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Reveal cards & media blocks cleanly (never from scale(0) — minimum scale 0.96)
  gsap.utils.toArray('.pillar-feature, .duo-card, .chronicle__item, .director-console, .comparator-box, .studio-brief').forEach((block) => {
    gsap.from(block, {
      opacity: 0,
      y: 26,
      scale: 0.985,
      duration: 0.72,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: block,
        start: 'top 87%',
        once: true,
      },
    });
  });

  // Subtle scrubbed depth parallax on studio pillar imagery
  gsap.utils.toArray('.pillar-feature__media img').forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.07, yPercent: -4 },
      {
        scale: 1.07,
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  window.addEventListener(
    'pagehide',
    () => {
      if (lenis) lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    },
    { once: true }
  );
})();
