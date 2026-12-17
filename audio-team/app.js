(function () {
  'use strict';

  var state = {
    lang: 'pt',
    purpose: 'audicao',
    len: 5.8,
    wid: 4.2,
    surface: 'mista',
    source: 'vinil'
  };

  var i18n = {
    pt: {
      skip: 'Saltar para o conteúdo principal',
      nav_spaces: 'Salas & Acústica',
      nav_sim: 'Simulador de Sala',
      nav_lab: 'Oficina Analógica',
      nav_brands: 'Marcas',
      nav_contact: 'Contactos',
      nav_cta: 'Marcar Audição',
      hero_meta: 'Santa Cruz de Benfica · Lisboa · Desde 1988 · Classificação 4,9/5 (190 avaliações Google)',
      hero_h1: 'Trinta e oito anos dedicados à alta-fidelidade, ao vinil e à acústica da sua sala em Lisboa.',
      hero_lead: 'Mais do que vender componentes, selecionamos cada gira-discos, amplificador e coluna através de audições rigorosas — combinando calibração analógica por laser, cablagem por medida e tratamento acústico residencial num espaço acolhedor onde nunca falta a música e um bom café.',
      hero_btn1: 'Simular Sala & Marcar Audição',
      hero_btn2: 'Ligar Showroom · +351 217 649 532',
      hero_tag1: 'Sala de Audição Principal · Rua Cmte. Augusto Cardoso 109, Lisboa',
      hero_tag2: 'Bancada Laser & Análise THD+N',
      hero_tag3: 'Tratamento Acústico Real · Belas',
      st1_dt: 'Tradição em Lisboa',
      st1_dd: 'No mercado desde 1988 (38 anos de curadoria Hi-Fi)',
      st2_dt: 'Confiança dos Melómanos',
      st2_dd: '4,9 ★ no Google em 190 avaliações verificadas',
      st3_dt: 'Engenharia Analógica',
      st3_dd: 'Calibração laser IEC, VTA/azimute e Oficina do Vinil',
      st4_dt: 'Acústica de Salas',
      st4_dd: 'Diagnóstico de reflexões, absorção e difusão QRD',
      sec_spaces_h2: 'O som não termina nas colunas: nasce na sinergia com a sua sala. <span class="muted">Conheça as nossas salas de audição em Benfica, o laboratório de precisão analógica e intervenções acústicas reais na Grande Lisboa.</span>',
      c1_tag: 'Audições por Marcação · Benfica',
      c1_h3: 'Escuta Comparativa sem Pressa',
      c1_p: 'Traga os seus discos de vinil ou gravações de referência. Comparamos eletrónica a válvulas e estado sólido num ambiente acusticamente controlado.',
      c2_tag: 'Engenharia Acústica Residencial',
      c2_h3: 'Controlo de Reflexões & Nuvens Acústicas',
      c2_p: 'Eliminamos ecos e ressonâncias provocados por estuque liso e vidro através de absorção seletiva de teto e paredes, preservando a estética da habitação.',
      c3_tag: 'Palco Sonoro & Naturalidade',
      c3_h3: 'Difusão Acústica em Madeira',
      c3_p: 'Difusores dimensionados à escala da sala dispersam a energia sonora sem abafar a vivacidade harmónica dos instrumentos acústicos e vozes.',
      c4_tag: 'Laboratório Exclusivo Clientes Audio Team',
      c4_h3: 'Calibração Laser de Gira-Discos',
      c4_p: 'Instalação e afinação micrométrica de cabeças MM/MC (tracking IEC, azimute, VTA e medição real de fase e distorção THD+N em osciloscópio).',
      c5_tag: 'Oficina do Vinil & Fitas Magnéticas',
      c5_h3: 'Lavagem Profissional & Edições Audiófilas',
      c5_p: 'Limpeza profunda por aspiração/ultrassons (Nessie Vinylmaster & Milty), prensagens audiófilas selecionadas e fitas magnéticas.',
      c6_tag: 'Cablagem, Energia & Desacoplamento',
      c6_h3: 'Otimização Fina de Sistemas',
      c6_p: 'Condicionamento de rede elétrica Puritan, bases antivibratórias Solid-Tech e bFly-Audio, e cabos QED terminados à medida exata do seu móvel Hi-Fi.',
      sim_h2: 'Simulador acústico de sala, triângulo estéreo e marcação de audição. <span class="muted-dark">Introduza as medidas da sua sala para calcular o posicionamento ótimo das colunas, os pontos de primeira reflexão e preparar a sua visita a Benfica.</span>',
      sim_l1: '1. Finalidade da consulta ou marcação',
      p1_t: 'Audição Privada Hi-Fi',
      p1_s: 'Escuta comparativa em showroom',
      p2_t: 'Tratamento Acústico',
      p2_s: 'Estudo de reflexões, teto e difusão',
      p3_t: 'Gira-Discos & Cabeça',
      p3_s: 'Escolha ou calibração laser IEC',
      p4_t: 'Cabos & Rede Elétrica',
      p4_s: 'Cabos por medida, Puritan & racks',
      sim_l2: '2. Comprimento da sala',
      sim_l3: '3. Largura da sala',
      sim_l4: '4. Comportamento acústico atual',
      surf_1: 'Sala viva (vidros grandes, estuque liso, eco audível)',
      surf_2: 'Sala mista (tapete, sofá e estantes de livros/vinil)',
      surf_3: 'Sala dedicada (procura refinamento de palco e graves)',
      sim_l5: '5. Preferência musical / fonte',
      src_1: 'Vinil & Analógico (Gira-discos + Phono)',
      src_2: 'Amplificação a Válvulas & Monitores',
      src_3: 'Streaming Hi-Res / Sistema Integrado',
      src_4: 'Sistema Completo + Acústica de Sala',
      sim_l6: 'O seu nome & localidade',
      sim_l7: 'Período preferencial (Ter–Sáb)',
      sch_1: 'Terça a Sexta · Tarde (15h00–19h30)',
      sch_2: 'Terça a Sexta · Manhã (10h00–13h00)',
      sch_3: 'Sábado (10h00–13h00 / 15h00–18h00)',
      m1_dt: 'Triângulo de Escuta',
      m2_dt: 'Afastamento Frontal',
      m3_dt: 'Sugestão de Audição',
      sim_call_note: 'Atendimento direto por telefone: +351 217 649 532 (Chamada para a rede fixa nacional)',
      brands_h2: 'Marcas selecionadas pelo ouvido, não por folha de cálculo. <span class="muted">Importação, distribuição e representação oficial em Portugal de construtores mundiais de referência.</span>',
      ft_desc: 'Importação, distribuição, venda especializada e engenharia acústica de sistemas de áudio e vídeo em Lisboa desde 1988. Atendimento personalizado por marcação.',
      ft_h_addr: 'Showroom & Horário — Lisboa',
      ft_hours: 'Terça a Sexta: 10h00–13h00 e 15h00–19h30<br>Sábado: 10h00–13h00 e 15h00–18h00<br>Encerrado ao Domingo e Segunda-feira',
      ft_h_contact: 'Contactos & Informação Legal (PT)',
      ft_anacom: '(Chamada para a rede fixa nacional — Lei n.º 16/2022)',
      ft_livro: 'Livro de Reclamações Eletrónico (DL n.º 156/2005) ↗',
      ft_ral: 'Entidade RAL (Lei n.º 144/2015): CACCL — Centro de Arbitragem de Conflitos de Consumo de Lisboa (centroarbitragemlisboa.pt) · Proteção de Dados em conformidade com o RGPD (UE) 2016/679.',
      ft_top: 'Voltar ao topo ↑'
    },
    en: {
      skip: 'Skip to main content',
      nav_spaces: 'Listening Rooms & Acoustics',
      nav_sim: 'Room Simulator',
      nav_lab: 'Analogue Lab',
      nav_brands: 'Brands',
      nav_contact: 'Contact',
      nav_cta: 'Book Audition',
      hero_meta: 'Santa Cruz de Benfica · Lisbon · Est. 1988 · Rated 4.9/5 (190 Google Reviews)',
      hero_h1: 'Thirty-eight years devoted to high-fidelity, analogue vinyl, and room acoustics in Lisbon.',
      hero_lead: 'More than selling components, we hand-pick every turntable, amplifier, and loudspeaker through critical listening — combining laser cartridge calibration, custom-terminated cabling, and residential acoustic treatment in a welcoming space with great coffee.',
      hero_btn1: 'Simulate Room & Book Audition',
      hero_btn2: 'Call Showroom · +351 217 649 532',
      hero_tag1: 'Main Reference Listening Room · Benfica, Lisbon',
      hero_tag2: 'Laser Turntable Bench & THD+N Lab',
      hero_tag3: 'Residential Acoustic Project · Belas',
      st1_dt: 'Lisbon Heritage',
      st1_dd: 'Serving audiophiles since 1988 (38 years in Lisbon)',
      st2_dt: 'Listener Reputation',
      st2_dd: '4.9 ★ on Google across 190 verified reviews',
      st3_dt: 'Analogue Precision',
      st3_dd: 'Laser IEC alignment, VTA/azimuth & Vinyl Workshop',
      st4_dt: 'Room Acoustics',
      st4_dd: 'Reflection control, ceiling clouds & QRD diffusion',
      sec_spaces_h2: 'Sound does not end at the speakers: it lives in synergy with your room. <span class="muted">Explore our Benfica listening rooms, analogue calibration bench, and residential acoustic installations across Greater Lisbon.</span>',
      c1_tag: 'Private Auditions by Appointment · Lisbon',
      c1_h3: 'Unhurried Comparative Listening',
      c1_p: 'Bring your own LPs or reference recordings. Compare vacuum-tube and solid-state electronics in an acoustically balanced listening room.',
      c2_tag: 'Residential Acoustic Engineering',
      c2_h3: 'Reflection Control & Ceiling Clouds',
      c2_p: 'Eliminate slap-echo and room modes caused by bare plaster and glass with architectural ceiling and wall absorption tailored to your living space.',
      c3_tag: 'Soundstage Depth & Timber',
      c3_h3: 'Solid-Wood QRD Acoustic Diffusion',
      c3_p: 'Precision wooden diffusers scatter reflected energy evenly without deadening the natural harmonic bloom of acoustic instruments and vocals.',
      c4_tag: 'Exclusive Audio Team Client Laboratory',
      c4_h3: 'Laser Turntable & Cartridge Calibration',
      c4_p: 'Micrometric MM/MC cartridge mounting (IEC tracking geometry, azimuth, VTA, and live oscilloscope phase & THD+N distortion verification).',
      c5_tag: 'Vinyl Workshop & Master Tapes',
      c5_h3: 'Ultrasonic LP Cleaning & Audiophile Pressings',
      c5_p: 'Deep record cleaning (Nessie Vinylmaster & Milty), curated audiophile vinyl pressings, and open-reel magnetic tape editions.',
      c6_tag: 'Cabling, Clean Power & Isolation',
      c6_h3: 'System Fine-Tuning & Custom Cables',
      c6_p: 'Puritan AC mains conditioning, Solid-Tech and bFly-Audio isolation platforms, and QED cables custom-terminated to your exact rack lengths.',
      sim_h2: 'Interactive listening-room acoustics, stereo triangle & audition planner. <span class="muted-dark">Enter your room dimensions to calculate optimal speaker placement, first-reflection zones, and book your visit in Lisbon.</span>',
      sim_l1: '1. Purpose of your session or inquiry',
      p1_t: 'Private Hi-Fi Audition',
      p1_s: 'Comparative showroom listening',
      p2_t: 'Room Acoustic Treatment',
      p2_s: 'Reflections, ceiling cloud & diffusion',
      p3_t: 'Turntable & Cartridge',
      p3_s: 'Analogue selection or laser setup',
      p4_t: 'Custom Cables & Power',
      p4_s: 'QED custom lengths, Puritan & racks',
      sim_l2: '2. Room length',
      sim_l3: '3. Room width',
      sim_l4: '4. Current room acoustic profile',
      surf_1: 'Lively room (large windows, bare walls, audible echo)',
      surf_2: 'Balanced living room (rug, sofa, bookshelves/vinyl)',
      surf_3: 'Dedicated listening room (seeking stage & bass precision)',
      sim_l5: '5. Primary musical source',
      src_1: 'Vinyl & Analogue (Turntable + Phono Stage)',
      src_2: 'Vacuum-Tube Amplification & Monitors',
      src_3: 'Hi-Res Streaming / Integrated System',
      src_4: 'Turnkey Hi-Fi System + Room Acoustics',
      sim_l6: 'Your name & neighborhood/city',
      sim_l7: 'Preferred slot (Tue–Sat)',
      sch_1: 'Tue–Fri · Afternoon (15:00–19:30)',
      sch_2: 'Tue–Fri · Morning (10:00–13:00)',
      sch_3: 'Saturday (10:00–13:00 / 15:00–18:00)',
      m1_dt: 'Stereo Triangle Span',
      m2_dt: 'Front-Wall Clearance',
      m3_dt: 'Suggested Brands to Hear',
      sim_call_note: 'Direct showroom telephone: +351 217 649 532 (Portuguese national landline call)',
      brands_h2: 'Brands chosen by ear, never by spreadsheet. <span class="muted">Official Portuguese importer, distributor, and specialist dealer for world-renowned audio makers.</span>',
      ft_desc: 'Specialist importer, distributor, retailer, and acoustic consultant for high-fidelity audio and video systems in Lisbon since 1988. Personal consultations by appointment.',
      ft_h_addr: 'Lisbon Showroom & Hours',
      ft_hours: 'Tuesday–Friday: 10:00–13:00 & 15:00–19:30<br>Saturday: 10:00–13:00 & 15:00–18:00<br>Closed Sunday & Monday',
      ft_h_contact: 'Contacts & Portuguese Legal Disclosures',
      ft_anacom: '(Call to Portuguese national fixed network — Law 16/2022)',
      ft_livro: 'Electronic Complaints Book (DL 156/2005) ↗',
      ft_ral: 'ADR Consumer Entity (Law 144/2015): CACCL — Lisbon Consumer Conflict Arbitration Center (centroarbitragemlisboa.pt) · GDPR (EU) 2016/679 compliant.',
      ft_top: 'Back to top ↑'
    }
  };

  var svg = document.getElementById('acoustic-svg');
  var roomLen = document.getElementById('room-len');
  var roomWid = document.getElementById('room-wid');
  var outLen = document.getElementById('out-len');
  var outWid = document.getElementById('out-wid');
  var selSurface = document.getElementById('sel-surface');
  var selSource = document.getElementById('sel-source');
  var inNome = document.getElementById('in-nome');
  var selHorario = document.getElementById('sel-horario');

  var simBadge = document.getElementById('sim-badge');
  var simAreaHeading = document.getElementById('sim-area-heading');
  var outRt60 = document.getElementById('out-rt60');
  var outTriangle = document.getElementById('out-triangle');
  var outFrontwall = document.getElementById('out-frontwall');
  var outBrands = document.getElementById('out-brands');
  var btnBook = document.getElementById('btn-book-audition');

  function fmtNum(n, dec) {
    var s = n.toFixed(dec);
    return state.lang === 'pt' ? s.replace('.', ',') : s;
  }

  function renderAcousticDiagram() {
    var W = 660;
    var H = 385;
    var padX = 88;
    var padY = 52;
    var maxW = W - padX * 2;
    var maxH = H - padY * 2 - 10;
    // Draw room horizontally (Length = X axis, Width = Y axis) or vertically (Width = X, Length = Y)
    // Vertical orientation (top = front Hi-Fi wall, bottom = rear diffuser wall) matches how listeners sit facing speakers!
    var scale = Math.min(maxW / state.wid, maxH / state.len);
    var rw = state.wid * scale;
    var rl = state.len * scale;
    var rx = (W - rw) / 2;
    var ry = (H - rl) / 2 + 2;

    var sideOffM = Math.max(0.55, state.wid * 0.22);
    var frontOffM = Math.max(0.65, Math.min(1.55, state.len * 0.18));
    var spanM = Math.max(1.4, state.wid - sideOffM * 2);
    var listenDistM = Math.min(state.len - 0.85, frontOffM + spanM * 0.88);

    var spLx = rx + sideOffM * scale;
    var spRx = rx + rw - sideOffM * scale;
    var spY = ry + frontOffM * scale;
    var listX = rx + rw / 2;
    var listY = ry + listenDistM * scale;

    var p = [];
    p.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0D0E10"/>');

    // Outer faint grid
    for (var gx = 20; gx < W; gx += 26) {
      p.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke="#15171B" stroke-width="1"/>');
    }
    for (var gy = 20; gy < H; gy += 26) {
      p.push('<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#15171B" stroke-width="1"/>');
    }

    // Room shell
    p.push('<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rl.toFixed(1) + '" fill="#14161A" stroke="#4D525D" stroke-width="2.2"/>');

    // 0.5m interior grid
    for (var mx = 1; mx < state.wid; mx += 1) {
      var lx = rx + mx * scale;
      p.push('<line x1="' + lx.toFixed(1) + '" y1="' + ry.toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (ry + rl).toFixed(1) + '" stroke="#1D2026" stroke-width="0.9"/>');
    }
    for (var my = 1; my < state.len; my += 1) {
      var ly = ry + my * scale;
      p.push('<line x1="' + rx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + (rx + rw).toFixed(1) + '" y2="' + ly.toFixed(1) + '" stroke="#1D2026" stroke-width="0.9"/>');
    }

    // Corner Bass Traps (front corners)
    var bt = Math.min(20, rw * 0.11);
    p.push('<polygon points="' + rx.toFixed(1) + ',' + ry.toFixed(1) + ' ' + (rx + bt).toFixed(1) + ',' + ry.toFixed(1) + ' ' + rx.toFixed(1) + ',' + (ry + bt).toFixed(1) + '" fill="#2E3830" stroke="#42C46E" stroke-width="1"/>');
    p.push('<polygon points="' + (rx + rw).toFixed(1) + ',' + ry.toFixed(1) + ' ' + (rx + rw - bt).toFixed(1) + ',' + ry.toFixed(1) + ' ' + (rx + rw).toFixed(1) + ',' + (ry + bt).toFixed(1) + '" fill="#2E3830" stroke="#42C46E" stroke-width="1"/>');

    // Front Hi-Fi Rack (Turntable + VTL / Rega)
    var rackW = Math.min(80, rw * 0.32);
    p.push('<rect x="' + (listX - rackW / 2).toFixed(1) + '" y="' + (ry + 7).toFixed(1) + '" width="' + rackW.toFixed(1) + '" height="14" rx="2" fill="#2A2622" stroke="#C98A4B" stroke-width="1.3"/>');

    // Ceiling Acoustic Cloud (between speakers and listener, like Belas project)
    var cloudW = rw * 0.56;
    var cloudH = Math.max(36, (listY - spY) * 0.56);
    var cloudX = listX - cloudW / 2;
    var cloudY = spY + (listY - spY) * 0.2;
    p.push('<rect x="' + cloudX.toFixed(1) + '" y="' + cloudY.toFixed(1) + '" width="' + cloudW.toFixed(1) + '" height="' + cloudH.toFixed(1) + '" rx="4" fill="rgba(66, 196, 110, 0.06)" stroke="#3D6B4C" stroke-width="1.2" stroke-dasharray="5 4"/>');

    // 1st-Reflection Wall Points & Rays (amber-cognac rays)
    var refY = spY + (listY - spY) * 0.46;
    var showHeavyPanels = state.surface === 'viva' || state.purpose === 'acustica';
    var panelColor = showHeavyPanels ? '#E09F5A' : '#8A6B4E';

    // Left 1st reflection ray
    p.push('<polyline points="' + spLx.toFixed(1) + ',' + spY.toFixed(1) + ' ' + (rx + 4).toFixed(1) + ',' + refY.toFixed(1) + ' ' + listX.toFixed(1) + ',' + listY.toFixed(1) + '" fill="none" stroke="' + panelColor + '" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.85"/>');
    // Right 1st reflection ray
    p.push('<polyline points="' + spRx.toFixed(1) + ',' + spY.toFixed(1) + ' ' + (rx + rw - 4).toFixed(1) + ',' + refY.toFixed(1) + ' ' + listX.toFixed(1) + ',' + listY.toFixed(1) + '" fill="none" stroke="' + panelColor + '" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.85"/>');

    // Side-wall 1st-reflection acoustic absorber panels
    p.push('<rect x="' + (rx - 2).toFixed(1) + '" y="' + (refY - 22).toFixed(1) + '" width="6" height="44" rx="2" fill="#E09F5A"/>');
    p.push('<rect x="' + (rx + rw - 4).toFixed(1) + '" y="' + (refY - 22).toFixed(1) + '" width="6" height="44" rx="2" fill="#E09F5A"/>');

    // Direct Equidistant Stereo Triangle (Glowing Emerald)
    p.push('<polygon points="' + spLx.toFixed(1) + ',' + spY.toFixed(1) + ' ' + spRx.toFixed(1) + ',' + spY.toFixed(1) + ' ' + listX.toFixed(1) + ',' + listY.toFixed(1) + '" fill="rgba(66, 196, 110, 0.11)" stroke="#42C46E" stroke-width="1.8"/>');

    // Left & Right Loudspeakers (angled with toe-in)
    p.push('<rect x="' + (spLx - 8).toFixed(1) + '" y="' + (spY - 8).toFixed(1) + '" width="16" height="16" rx="2" fill="#F6F2EB" stroke="#42C46E" stroke-width="2" transform="rotate(-14 ' + spLx.toFixed(1) + ' ' + spY.toFixed(1) + ')"/>');
    p.push('<rect x="' + (spRx - 8).toFixed(1) + '" y="' + (spY - 8).toFixed(1) + '" width="16" height="16" rx="2" fill="#F6F2EB" stroke="#42C46E" stroke-width="2" transform="rotate(14 ' + spRx.toFixed(1) + ' ' + spY.toFixed(1) + ')"/>');

    // Listening Sofa / Sweet Spot
    var sofaW = Math.min(76, rw * 0.34);
    p.push('<rect x="' + (listX - sofaW / 2).toFixed(1) + '" y="' + (listY + 4).toFixed(1) + '" width="' + sofaW.toFixed(1) + '" height="18" rx="5" fill="#7C4B27" stroke="#E09F5A" stroke-width="1.3"/>');
    p.push('<circle cx="' + listX.toFixed(1) + '" cy="' + listY.toFixed(1) + '" r="6" fill="#42C46E"/>');

    // Rear-Wall QRD Wood Diffuser Array
    var diffW = rw * 0.48;
    p.push('<rect x="' + (listX - diffW / 2).toFixed(1) + '" y="' + (ry + rl - 7).toFixed(1) + '" width="' + diffW.toFixed(1) + '" height="7" fill="#C98A4B"/>');

    // Labels
    var lblRear = state.lang === 'pt' ? 'DIFUSOR QRD TRASEIRO' : 'REAR WOOD QRD DIFFUSER';
    var lblSweet = state.lang === 'pt' ? 'PONTO DE ESCUTA' : 'SWEET SPOT';
    var lblRef = state.lang === 'pt' ? '1.ª REFLEXÃO' : '1ST REFLECTION';
    p.push('<text x="' + listX.toFixed(1) + '" y="' + (ry - 12).toFixed(1) + '" fill="#ACA79E" font-size="10" font-weight="700" font-family="DM Sans, sans-serif" text-anchor="middle" letter-spacing="1">' + fmtNum(state.wid, 1) + ' m</text>');
    p.push('<text x="' + (rx - 12).toFixed(1) + '" y="' + (ry + rl / 2 + 4).toFixed(1) + '" fill="#ACA79E" font-size="10" font-weight="700" font-family="DM Sans, sans-serif" text-anchor="end">' + fmtNum(state.len, 1) + ' m</text>');
    p.push('<text x="' + listX.toFixed(1) + '" y="' + (listY + 34).toFixed(1) + '" fill="#F6F2EB" font-size="9.5" font-weight="700" font-family="DM Sans, sans-serif" text-anchor="middle">' + lblSweet + '</text>');
    p.push('<text x="' + listX.toFixed(1) + '" y="' + (ry + rl + 18).toFixed(1) + '" fill="#E09F5A" font-size="9.5" font-weight="700" font-family="DM Sans, sans-serif" text-anchor="middle" letter-spacing="1">' + lblRear + '</text>');
    p.push('<text x="' + (rx + rw + 10).toFixed(1) + '" y="' + (refY + 3).toFixed(1) + '" fill="#E09F5A" font-size="9" font-weight="600" font-family="DM Sans, sans-serif">' + lblRef + '</text>');

    svg.innerHTML = p.join('');

    return {
      spanM: spanM,
      frontOffM: frontOffM
    };
  }

  function updateSimulator() {
    outLen.textContent = fmtNum(state.len, 1) + ' m';
    outWid.textContent = fmtNum(state.wid, 1) + ' m';

    var area = state.len * state.wid;
    var geom = renderAcousticDiagram();

    if (state.lang === 'pt') {
      simBadge.textContent = state.purpose === 'acustica'
        ? 'DIAGNÓSTICO DE REFLEXÕES & TRATAMENTO ACÚSTICO'
        : 'GEOMETRIA ESTÉREO & PRIMEIRAS REFLEXÕES';
      simAreaHeading.textContent = 'Sala de ' + fmtNum(area, 1) + ' m² (' + fmtNum(state.len, 1) + ' m × ' + fmtNum(state.wid, 1) + ' m)';
      outTriangle.textContent = fmtNum(geom.spanM, 2) + ' m entre colunas';
      outFrontwall.textContent = fmtNum(geom.frontOffM, 2) + ' m da parede frontal';
    } else {
      simBadge.textContent = state.purpose === 'acustica'
        ? 'REFLECTION CONTROL & ACOUSTIC TREATMENT STUDY'
        : 'STEREO TRIANGLE & FIRST-REFLECTION GEOMETRY';
      simAreaHeading.textContent = fmtNum(area, 1) + ' m² Room (' + fmtNum(state.len, 1) + ' m × ' + fmtNum(state.wid, 1) + ' m)';
      outTriangle.textContent = fmtNum(geom.spanM, 2) + ' m speaker span';
      outFrontwall.textContent = fmtNum(geom.frontOffM, 2) + ' m from front wall';
    }

    var rtTarget = area > 34 ? 0.42 : (area > 20 ? 0.38 : 0.34);
    outRt60.textContent = (state.lang === 'pt' ? 'RT60 alvo: ' : 'Target RT60: ') + fmtNum(rtTarget, 2) + ' s';

    var brandMap = {
      vinil: 'Rega · Graham Audio · Goldring',
      valvulas: 'VTL · Graham Audio · Totem',
      compacto: 'Ruark Audio · Q Acoustics · Violectric',
      completo: 'Rega · VTL · Puritan · QED'
    };
    outBrands.textContent = brandMap[state.source] || 'Rega · Graham Audio · Q Acoustics';

    var nome = (inNome.value || '').trim() || (state.lang === 'pt' ? 'Cliente Audio Team' : 'Audio Team Guest');
    var slot = selHorario.options[selHorario.selectedIndex].text;
    var surfTxt = selSurface.options[selSurface.selectedIndex].text;
    var srcTxt = selSource.options[selSource.selectedIndex].text;

    var subj, body;
    if (state.lang === 'pt') {
      btnBook.textContent = 'Pedir Marcação de Audição / Estudo Acústico (at@audioteam.pt)';
      subj = 'Pedido de Marcação Audio Team (' + fmtNum(area, 1) + ' m² — ' + nome + ')';
      body = [
        'Exma. Equipa da Audio Team (Lisboa),',
        '',
        'Simulei as características da minha sala no vosso website e gostaria de agendar uma sessão / aconselhamento:',
        '',
        '- Nome / Localidade: ' + nome,
        '- Finalidade: ' + state.purpose.toUpperCase(),
        '- Dimensões da sala: ' + fmtNum(state.len, 1) + ' m x ' + fmtNum(state.wid, 1) + ' m (' + fmtNum(area, 1) + ' m²)',
        '- Perfil acústico atual: ' + surfTxt,
        '- Preferência / Fonte: ' + srcTxt,
        '- Horário preferencial: ' + slot,
        '',
        'Com os melhores cumprimentos,'
      ].join('\n');
    } else {
      btnBook.textContent = 'Request Private Audition / Acoustic Study (at@audioteam.pt)';
      subj = 'Audio Team Lisbon Appointment Request (' + fmtNum(area, 1) + ' m² — ' + nome + ')';
      body = [
        'Dear Audio Team (Lisbon),',
        '',
        'I configured my listening room parameters on your website and would like to book an appointment:',
        '',
        '- Name / Location: ' + nome,
        '- Session Purpose: ' + state.purpose.toUpperCase(),
        '- Room Dimensions: ' + fmtNum(state.len, 1) + ' m x ' + fmtNum(state.wid, 1) + ' m (' + fmtNum(area, 1) + ' m²)',
        '- Acoustic Profile: ' + surfTxt,
        '- Source / System Interest: ' + srcTxt,
        '- Preferred Slot: ' + slot,
        '',
        'Kind regards,'
      ].join('\n');
    }

    btnBook.setAttribute('href', 'mailto:at@audioteam.pt?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body));
  }

  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    var dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) {
        if (dict[k].indexOf('<') !== -1) {
          el.innerHTML = dict[k];
        } else {
          el.textContent = dict[k];
        }
      }
    });
    inNome.setAttribute('placeholder', lang === 'pt' ? 'Ex.: Henrique Soares — Lisboa / Cascais' : 'e.g., James Sterling — Lisbon / Cascais');
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
    updateSimulator();
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  document.querySelectorAll('.purpose-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.purpose = btn.getAttribute('data-purpose');
      document.querySelectorAll('.purpose-btn').forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-checked', sel ? 'true' : 'false');
      });
      updateSimulator();
    });
  });

  roomLen.addEventListener('input', function () {
    state.len = parseFloat(roomLen.value) || 5.8;
    updateSimulator();
  });

  roomWid.addEventListener('input', function () {
    state.wid = parseFloat(roomWid.value) || 4.2;
    updateSimulator();
  });

  selSurface.addEventListener('change', function () {
    state.surface = selSurface.value;
    updateSimulator();
  });

  selSource.addEventListener('change', function () {
    state.source = selSource.value;
    updateSimulator();
  });

  inNome.addEventListener('input', updateSimulator);
  selHorario.addEventListener('change', updateSimulator);

  updateSimulator();
})();
