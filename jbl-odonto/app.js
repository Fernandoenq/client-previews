(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5516988243264';

  var CLINICAL_ROUTES = {
    unitario: {
      label: 'Implante Dentário Unitário',
      title: 'Roteiro clínico: Implante Dentário Unitário',
      explain:
        'Indicado para repor um ou mais dentes ausentes de forma individual, preservando os dentes vizinhos naturais sem desgastes desnecessários.',
      stages: [
        'Consulta inicial presencial com o Dr. João Baptista de Lima e exame clínico intrabucal completo.',
        'Solicitação ou análise de tomografia computadorizada para medir volume e densidade óssea com precisão.',
        'Planejamento cirúrgico guiado para instalação do implante de titânio e definição da coroa definitiva.'
      ]
    },
    protocolo: {
      label: 'Protocolo Fixo sobre Implantes',
      title: 'Roteiro clínico: Prótese Fixa tipo Protocolo',
      explain:
        'Indicado para pacientes que utilizam prótese móvel total ou perderam a arcada e buscam segurança mastigatória com dentes fixos sobre implantes.',
      stages: [
        'Avaliação clínica detalhada da estrutura óssea maxilar ou mandibular e histórico de saúde geral.',
        'Estudo tomográfico tridimensional para distribuir estrategicamente os pontos de ancoragem.',
        'Planejamento funcional e estético da prótese fixa aparafusada, devolvendo firmeza na mastigação e na fala.'
      ]
    },
    reabilitacao: {
      label: 'Reabilitação Oral e Prótese',
      title: 'Roteiro clínico: Reabilitação Oral e Prótese',
      explain:
        'Indicado para restaurar dentes fraturados, desgastados ou próteses antigas que perderam adaptação, equilíbrio de mordida ou naturalidade.',
      stages: [
        'Diagnóstico oclusal e avaliação individual de cada elemento dentário e suporte gengival.',
        'Planejamento integrado de coroas, próteses sobre implantes ou restaurações cerâmicas sob medida.',
        'Ajuste fino de mordida, proporção facial e tonalidade natural alinhada ao sorriso do paciente.'
      ]
    },
    clinica: {
      label: 'Consulta Clínica e Prevenção',
      title: 'Roteiro clínico: Avaliação Geral, Dor ou Prevenção',
      explain:
        'Indicado para check-up odontológico periódico, profilaxia, sensibilidade, desconforto mastigatório ou segunda opinião especializada.',
      stages: [
        'Anamnese cuidadosa e inspeção clínica completa de dentes, gengivas e articulação.',
        'Levantamento radiográfico direcionado apenas quando necessário para diagnóstico seguro.',
        'Apresentação clara das opções terapêuticas e organização tranquila das etapas de atendimento.'
      ]
    }
  };

  var state = {
    need: 'unitario',
    exams: 'Ainda não fiz exames recentes',
    shift: 'Manhã',
    patientName: ''
  };

  var gsTitle = document.getElementById('gs-title');
  var gsExplain = document.getElementById('gs-explain');
  var gsStages = document.getElementById('gs-stages');
  var triageDispatchBtn = document.getElementById('triage-whatsapp-btn');
  var nameInput = document.getElementById('patient-name');

  var CHECK_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function buildWhatsAppUrl() {
    var route = CLINICAL_ROUTES[state.need] || CLINICAL_ROUTES.unitario;
    var greeting = state.patientName.trim()
      ? 'Olá, meu nome é ' + state.patientName.trim() + '.'
      : 'Olá, equipe da JBL Odonto Implantes!';

    var lines = [
      greeting,
      'Gostaria de agendar uma avaliação presencial com o Dr. João Baptista de Lima em Franca.',
      '',
      '• Motivo principal: ' + route.label,
      '• Exames de imagem: ' + state.exams,
      '• Período de preferência: ' + state.shift
    ];

    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function renderGuidance() {
    var route = CLINICAL_ROUTES[state.need] || CLINICAL_ROUTES.unitario;
    if (gsTitle) gsTitle.textContent = route.title;
    if (gsExplain) gsExplain.textContent = route.explain;

    if (gsStages) {
      gsStages.innerHTML = route.stages
        .map(function (item) {
          return '<li>' + CHECK_SVG + '<span>' + item + '</span></li>';
        })
        .join('');
    }

    if (triageDispatchBtn) {
      triageDispatchBtn.setAttribute('href', buildWhatsAppUrl());
    }
  }

  function bindChoiceGroup(groupId, stateKey) {
    var container = document.getElementById(groupId);
    if (!container) return;

    var buttons = container.querySelectorAll('.choice-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state[stateKey] = btn.getAttribute('data-value') || '';
        renderGuidance();
      });
    });
  }

  bindChoiceGroup('choice-need', 'need');
  bindChoiceGroup('choice-exams', 'exams');
  bindChoiceGroup('choice-shift', 'shift');

  if (nameInput) {
    nameInput.addEventListener('input', function () {
      state.patientName = nameInput.value || '';
      if (triageDispatchBtn) {
        triageDispatchBtn.setAttribute('href', buildWhatsAppUrl());
      }
    });
  }

  renderGuidance();
})();
