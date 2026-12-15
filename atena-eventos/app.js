(function () {
  'use strict';

  var WA_NUMBER = '5511957793114';

  var TRACKS = {
    convencao: {
      label: 'Convenção & Evento Corporativo',
      title: 'Arquitetura: Convenção & Evento Corporativo',
      desc: 'Planejamento ponta a ponta para alinhar lideranças, equipes comerciais e parceiros em uma experiência memorável de marca.',
      format: 'Plenária + Imersão',
      items: [
        'Conceito criativo, identidade visual do evento e roteiro completo de palco.',
        'Cenografia, audiovisual, credenciamento ágil e operação técnica presencial.',
        'Curadoria de gastronomia sensorial que conecta e valoriza os convidados.',
        'Dinâmicas interativas ao vivo para manter atenção máxima do início ao encerramento.'
      ]
    },
    treinamento: {
      label: 'Treinamento Corporativo & Vivencial',
      title: 'Arquitetura: Treinamento Corporativo & Soft Skills',
      desc: 'Metodologia autoral da Atena focada em desenvolvimento humano, cultura organizacional e retenção prática do aprendizado.',
      format: 'Workshop Vivencial',
      items: [
        'Diagnóstico prévio com RH / Liderança para desenhar trilhas sob medida.',
        'Dinâmicas práticas de soft skills, comunicação, liderança e integração de times.',
        'Possibilidade de quiz gamificado, totem interativo e materiais de apoio exclusivos.',
        'Fechamento com indicadores de participação e plano de continuidade interna.'
      ]
    },
    ativacao: {
      label: 'Ativação de Marca & Feiras B2B',
      title: 'Arquitetura: Ativação Sensorial & Presença em Feiras',
      desc: 'Ações promocionais e espaços de marca desenhados sob a filosofia "Se faz sentir, faz sentido!" para atrair e converter público qualificado.',
      format: 'Live Experience',
      items: [
        'Desenho da jornada do visitante, mecânica promocional e captação de leads.',
        'Integração opcional de totens touch 55", jogos interativos e experiências instagramáveis.',
        'Seleção, treinamento e coordenação completa de equipe de promotores e recepção.',
        'Gestão logística de montagem, brindes corporativos e relatório pós-ação.'
      ]
    },
    branding: {
      label: 'Branding, Arquétipos & Endomarketing',
      title: 'Arquitetura: Posicionamento de Marca & Campanhas Internas',
      desc: 'Construção ou reposicionamento estratégico fundamentado nos arquétipos da marca, conectando colaboradores e mercado.',
      format: 'Estratégia 360°',
      items: [
        'Estudo de arquétipo, tom de voz, manifesto e território visual proprietário.',
        'Campanhas de endomarketing, lançamentos internos e kits de boas-vindas.',
        'Desdobramento consistente para pontos de contato físicos, eventos e canais digitais.',
        'Guia prático de aplicação para manter unidade em toda a comunicação empresarial.'
      ]
    }
  };

  var state = {
    track: 'convencao',
    pax: 180,
    mods: {
      cenografia: true,
      interativo: true,
      gastronomia: true,
      kits: false
    },
    company: ''
  };

  var CHECK_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  var MOD_LABELS = {
    cenografia: 'Cenografia & Audiovisual',
    interativo: 'Totem Touch / Dinâmica Gamificada',
    gastronomia: 'Experiência Gastronômica',
    kits: 'Kits & Identidade Visual'
  };

  function renderPlanner() {
    var tr = TRACKS[state.track] || TRACKS.convencao;

    var paxEl = document.getElementById('pax-readout');
    if (paxEl) paxEl.textContent = state.pax + ' pessoas';

    var leadWeeks =
      state.track === 'branding'
        ? '3 a 5 semanas'
        : state.pax > 500
        ? '6 a 10 semanas'
        : state.pax > 150
        ? '4 a 6 semanas'
        : '2 a 4 semanas';

    var bpTitle = document.getElementById('bp-title');
    var bpDesc = document.getElementById('bp-desc');
    var bpLead = document.getElementById('bp-lead');
    var bpFormat = document.getElementById('bp-format');
    var bpList = document.getElementById('bp-list');

    if (bpTitle) bpTitle.textContent = tr.title;
    if (bpDesc) bpDesc.textContent = tr.desc;
    if (bpLead) bpLead.textContent = leadWeeks;
    if (bpFormat) bpFormat.textContent = tr.format;

    if (bpList) {
      bpList.innerHTML = tr.items
        .map(function (it) {
          return '<li>' + CHECK_SVG + '<span>' + it + '</span></li>';
        })
        .join('');
    }

    var activeMods = Object.keys(state.mods)
      .filter(function (k) { return state.mods[k]; })
      .map(function (k) { return MOD_LABELS[k]; });

    var intro = state.company.trim()
      ? 'Olá, equipe da Atena! Falo da empresa ' + state.company.trim() + '.'
      : 'Olá, equipe da Atena Marketing e Eventos!';

    var msgLines = [
      intro,
      'Gostaria de conversar sobre um projeto corporativo:',
      '',
      '• Frente: ' + tr.label,
      '• Público estimado: ~' + state.pax + ' participantes',
      '• Recursos desejados: ' + (activeMods.length ? activeMods.join(', ') : 'A definir com a agência')
    ];

    var waBtn = document.getElementById('planner-wa-btn');
    if (waBtn) {
      waBtn.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msgLines.join('\n')));
    }
  }

  document.querySelectorAll('.pilar-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.pilar-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      state.track = btn.getAttribute('data-track');
      renderPlanner();
    });
  });

  var paxSlider = document.getElementById('pax-slider');
  if (paxSlider) {
    paxSlider.addEventListener('input', function () {
      state.pax = parseInt(paxSlider.value, 10) || 180;
      renderPlanner();
    });
  }

  document.querySelectorAll('.mod-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-mod');
      state.mods[key] = !state.mods[key];
      chip.classList.toggle('active', state.mods[key]);
      chip.setAttribute('aria-pressed', state.mods[key] ? 'true' : 'false');
      renderPlanner();
    });
  });

  var compIn = document.getElementById('company-input');
  if (compIn) {
    compIn.addEventListener('input', function () {
      state.company = compIn.value || '';
      renderPlanner();
    });
  }

  renderPlanner();
})();
