/* ==========================================================================
   TJ STANDS & CENOGRAFIA — MOTION & INTERACTIVE ENGINE
   - Sole smooth-scroll engine: Lenis connected to GSAP ScrollTrigger
   - Accessible word-by-word masked reveals (preserves aria-label)
   - Interactive 4-Case Real Video Console (@TJSTANDS real cases)
   - Interactive Turnkey vs. Fragmented Build Comparator
   - Chip-based Live Stand Briefing Builder → WhatsApp +55 11 97787-6716
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TJ_WHATSAPP = '5511977876716';

  // ------------------------------------------------------------------------
  // 1. INTERACTIVE REAL CASES & VIDEO CONSOLE
  // ------------------------------------------------------------------------
  const CHANNELS = {
    ch1: {
      code: 'CASE 01 · ASSINATURA DE STANDS CORPORATIVOS',
      videoId: '5nZl37eFMEE',
      title: 'TJ Stands & Cenografia — Assinatura de Stands',
      poster: 'assets/case-assinatura.jpg',
      caption: 'Corredor de estandes construídos sob medida com marcenaria fina, iluminação cênica e balcões personalizados (Grupo ICA, EliteClub).',
      specs: 'Arquitetura Promocional · Marcenaria & Iluminação Própria',
    },
    ch2: {
      code: 'CASE 02 · GRANDES EVENTOS · RIO DE JANEIRO',
      videoId: 'IBD90rCH9p0',
      title: 'TJ Stands, Neymar Pai & O Poder do Network RJ',
      poster: 'assets/case-neymar-pai.jpg',
      caption: 'Execução cenográfica de alto padrão e presença nos maiores encontros empresariais do país, com participação de Neymar Pai no RJ.',
      specs: 'Cenografia de Grande Porte · Operação Interestadual SP → RJ',
    },
    ch3: {
      code: 'CASE 03 · PALCO MONUMENTAL & PAINÉIS LED',
      videoId: 'yMHfXUDndvE',
      title: 'Cenografia Oficial O Poder do Network — Bruno Avelar',
      poster: 'assets/case-palco-led.jpg',
      caption: 'Palco imersivo, integração de painéis de LED e ambientação completa para congressos de milhares de empresários.',
      specs: 'Palcos & Congressos · Bruno Avelar · O Poder do Network',
    },
    ch4: {
      code: 'CASE 04 · DEPOIMENTO REAL DE CLIENTE',
      videoId: 'uD26lrQgmjw',
      title: 'Depoimento Grupo ICA — Acabamento e Entrega no Prazo',
      poster: 'assets/case-grupo-ica.jpg',
      caption: 'Relato real de cliente destacando a tranquilidade na montagem, rigor nos acabamentos e impacto gerado na feira.',
      specs: 'Nota ★ 5.0 no Google (68 avaliações) · Entrega Chave na Mão',
    },
  };

  const screenEl = document.getElementById('monitorScreen');
  const codeEl = document.getElementById('monitorCode');
  const specsEl = document.getElementById('monitorSpecs');
  const channelBtns = document.querySelectorAll('[data-channel]');
  let activeKey = 'ch1';

  function renderCase(chKey, autoplay) {
    const ch = CHANNELS[chKey];
    if (!ch || !screenEl) return;
    activeKey = chKey;

    channelBtns.forEach((b) => {
      const match = b.getAttribute('data-channel') === chKey;
      b.classList.toggle('is-active', match);
      b.setAttribute('aria-selected', match ? 'true' : 'false');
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
        '<img src="' + ch.poster + '" alt="' + ch.title.replace(/"/g, '') + '" width="1120" height="700">' +
        '<div class="monitor-stage__overlay">' +
        '<button class="big-play-btn" type="button" id="playActiveChannel">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
        '<span>Assistir case em vídeo</span>' +
        '</button>' +
        '<p class="monitor-stage__caption">' + ch.caption + '</p>' +
        '</div>' +
        '</div>';

      const playBtn = document.getElementById('playActiveChannel');
      if (playBtn) {
        playBtn.addEventListener('click', () => renderCase(activeKey, true));
      }
    }
  }

  channelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderCase(btn.getAttribute('data-channel'), false);
    });
  });

  const initialPlay = document.getElementById('playActiveChannel');
  if (initialPlay) {
    initialPlay.addEventListener('click', () => renderCase(activeKey, true));
  }

  // ------------------------------------------------------------------------
  // 2. INTERACTIVE COMPARATOR (TURNKEY TJ STANDS vs. MONTAGEM FRAGMENTADA)
  // ------------------------------------------------------------------------
  const COMP_DATA = {
    tj: [
      {
        label: 'Projeto & Execução',
        val: 'Chave na mão',
        note: 'Do render 3D executivo à marcenaria, elétrica, comunicação visual e desmontagem.',
      },
      {
        label: 'Localização Estratégica',
        val: 'Zona Norte SP',
        note: 'Matriz na Av. Água Fria, a poucos minutos do Expo Center Norte e Distrito Anhembi.',
      },
      {
        label: 'Segurança de Prazo',
        val: '★ 5.0 (68 reviews)',
        note: 'Mais de 12 anos entregando estandes prontos e limpos antes da abertura dos portões.',
      },
      {
        label: 'Alcance Operacional',
        val: 'Todo o Brasil',
        note: 'Frota e equipe própria uniformizada operando em SP, RJ, BH e grandes capitais.',
      },
    ],
    frag: [
      {
        label: 'Projeto & Execução',
        val: 'Vários fornecedores',
        note: 'Arquiteto desenha algo que o marceneiro terceirizado altera na última hora.',
      },
      {
        label: 'Risco no Pavilhão',
        val: 'Atraso na véspera',
        note: 'Falta de pré-montagem gera retrabalho de madrugada e estande inacabado na abertura.',
      },
      {
        label: 'Acabamento Visual',
        val: 'Emendas aparentes',
        note: 'Pintura às pressas, iluminação mal dimensionada e lonas desalinhadas.',
      },
      {
        label: 'Pós-Evento & Suporte',
        val: 'Sem plantão técnico',
        note: 'Se uma tela ou circuito falhar durante a feira, ninguém atende a equipe do expositor.',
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
    btn.addEventListener('click', () => setCompMode(btn.getAttribute('data-comp-mode')));
  });

  // ------------------------------------------------------------------------
  // 3. INTERACTIVE CHIP STAND BRIEFING BUILDER → LIVE WHATSAPP BUBBLE
  // ------------------------------------------------------------------------
  const chips = document.querySelectorAll('.service-chip');
  const nameInput = document.getElementById('clientName');
  const eventInput = document.getElementById('eventFair');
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
    return selected.length ? selected : ['Stand Construído Sob Medida'];
  }

  function composeMessage() {
    const name = (nameInput && nameInput.value.trim()) || 'Seu nome / Empresa';
    const fair = (eventInput && eventInput.value.trim()) || '';
    const goal = (goalInput && goalInput.value.trim()) || '';
    const items = getSelectedChips();

    const lines = [
      'Olá equipe da *TJ Stands & Cenografia*! Vim pelo site oficial e gostaria de solicitar projeto e orçamento:',
      '',
      '• *Empresa/Contato:* ' + name,
      '• *Escopo:* ' + items.join(', '),
    ];
    if (fair) {
      lines.push('• *Feira / Cidade / Data:* ' + fair);
    }
    if (goal) {
      lines.push('• *Metragem & Detalhes:* ' + goal);
    }
    return lines.join('\n');
  }

  function updateLiveBubble() {
    if (bubbleEl) bubbleEl.textContent = composeMessage();
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const current = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', current ? 'false' : 'true');
      updateLiveBubble();
    });
  });

  [nameInput, eventInput, goalInput].forEach((el) => {
    if (el) el.addEventListener('input', updateLiveBubble);
  });

  updateLiveBubble();

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = 'https://wa.me/' + TJ_WHATSAPP + '?text=' + encodeURIComponent(composeMessage());
      window.open(url, '_blank', 'noopener');
    });
  }

  // ------------------------------------------------------------------------
  // 4. SMART MOBILE DOCK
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
  // 5. LENIS SMOOTH SCROLL + GSAP CHOREOGRAPHY
  // ------------------------------------------------------------------------
  if (prefersReduced || !window.gsap || !window.ScrollTrigger) return;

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

  function splitHeadingWords(el) {
    const plain = el.textContent.replace(/\s+/g, ' ').trim();
    if (!plain) return [];
    el.setAttribute('aria-label', plain);

    const nodes = Array.from(el.childNodes);
    el.innerHTML = '';
    const inners = [];

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach((part) => {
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

  const heroHeading = document.querySelector('.hero__title');
  if (heroHeading) {
    const heroWords = splitHeadingWords(heroHeading);
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from(heroWords, {
      yPercent: 112,
      duration: 0.85,
      stagger: 0.03,
    })
      .from(
        ['.hero__lead', '.hero__ctas', '.hero__metrics'],
        { opacity: 0, y: 18, duration: 0.65, stagger: 0.08 },
        '-=0.52'
      )
      .from(
        '.cad-viewer',
        { opacity: 0, y: 24, scale: 0.965, duration: 0.82 },
        '-=0.65'
      );
  }

  document.querySelectorAll('.section-header h2').forEach((h2) => {
    const words = splitHeadingWords(h2);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 108,
      duration: 0.78,
      stagger: 0.028,
      ease: 'power3.out',
      scrollTrigger: { trigger: h2, start: 'top 86%', once: true },
    });
  });

  gsap.utils.toArray('.pillar-feature, .duo-card, .director-console, .comparator-box, .studio-brief').forEach((block) => {
    gsap.from(block, {
      opacity: 0,
      y: 26,
      scale: 0.985,
      duration: 0.72,
      ease: 'power3.out',
      scrollTrigger: { trigger: block, start: 'top 87%', once: true },
    });
  });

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
