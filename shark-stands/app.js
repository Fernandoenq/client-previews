(function () {
  'use strict';

  // 1. Portfolio category filter
  var filterBtns = document.querySelectorAll('.filter-btn');
  var workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      workCards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        if (target === 'all' || cat === target) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // 2. Architectural CAD 2D + Isometric 3D Stand Planner
  var state = {
    type: 'ilha',
    view: 'plan',
    frente: 14,
    prof: 10,
    vip: true,
    truss: true,
    led: true,
    touch: true,
    copa: true
  };

  var typeLabels = {
    ilha: { tag: 'ILHA · 4 FRENTES LIVRES', short: 'Ilha (4 frentes livres)' },
    peninsula: { tag: 'PENÍNSULA · 3 FRENTES LIVRES', short: 'Península / Ponta de Ilha (3 frentes)' },
    esquina: { tag: 'ESQUINA ESTRATÉGICA · 2 FRENTES', short: 'Esquina (2 frentes em L)' },
    doubledeck: { tag: 'DOUBLE-DECK · 2 PAVIMENTOS + MEZANINO VIP', short: 'Double-Deck (2 pisos + mezanino VIP)' }
  };

  var svgEl = document.getElementById('stand-svg');
  var inputFrente = document.getElementById('input-frente');
  var inputProf = document.getElementById('input-prof');
  var valFrente = document.getElementById('val-frente');
  var valProf = document.getElementById('val-prof');
  var outImplantacao = document.getElementById('out-implantacao');
  var outAreaTitle = document.getElementById('out-area-title');
  var outCapacidade = document.getElementById('out-capacidade');
  var outNormas = document.getElementById('out-normas');
  var outZonas = document.getElementById('out-zonas');

  var modVip = document.getElementById('mod-vip');
  var modTruss = document.getElementById('mod-truss');
  var modLed = document.getElementById('mod-led');
  var modTouch = document.getElementById('mod-touch');
  var modCopa = document.getElementById('mod-copa');

  var selectPavilhao = document.getElementById('select-pavilhao');
  var selectBudget = document.getElementById('select-budget');
  var selectPrazo = document.getElementById('select-prazo');
  var inputEmpresa = document.getElementById('input-empresa');
  var btnSendBriefing = document.getElementById('btn-send-briefing');
  var linkEmailBriefing = document.getElementById('link-email-briefing');

  function getMetrics() {
    var baseArea = state.frente * state.prof;
    var mezArea = state.type === 'doubledeck' ? Math.round(baseArea * 0.34) : 0;
    var totalArea = baseArea + mezArea;
    var vipRooms = !state.vip ? 0 : (state.frente >= 14 ? 2 : 1);
    var visitors = Math.max(18, Math.round(totalArea / 3.1));
    var activeCount = [state.vip, state.truss, state.led, state.touch, state.copa].filter(Boolean).length;
    return {
      baseArea: baseArea,
      mezArea: mezArea,
      totalArea: totalArea,
      vipRooms: vipRooms,
      visitors: visitors,
      activeCount: activeCount
    };
  }

  function renderPlan2D(m) {
    var W = 680;
    var H = 430;
    var padX = 96;
    var padY = 64;
    var maxW = W - padX * 2;
    var maxH = H - padY * 2 - 14;
    var scale = Math.min(maxW / state.frente, maxH / state.prof);
    var bw = state.frente * scale;
    var bh = state.prof * scale;
    var bx = (W - bw) / 2;
    var by = (H - bh) / 2 + 4;

    var parts = [];
    // Background blueprint subtle dot/grid
    parts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0D131A"/>');

    // Outer pavilion grid lines
    for (var gx = 20; gx < W; gx += 28) {
      parts.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke="#15202B" stroke-width="1"/>');
    }
    for (var gy = 20; gy < H; gy += 28) {
      parts.push('<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#15202B" stroke-width="1"/>');
    }

    // Elevated floor slab
    parts.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="#15222E" stroke="#3E5871" stroke-width="2"/>');

    // 1m x 1m modular floor grid inside stand
    for (var ix = 1; ix < state.frente; ix++) {
      var lx = bx + ix * scale;
      parts.push('<line x1="' + lx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (by + bh).toFixed(1) + '" stroke="#1E3142" stroke-width="0.9"/>');
    }
    for (var iy = 1; iy < state.prof; iy++) {
      var ly = by + iy * scale;
      parts.push('<line x1="' + bx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + (bx + bw).toFixed(1) + '" y2="' + ly.toFixed(1) + '" stroke="#1E3142" stroke-width="0.9"/>');
    }

    // Structural closing walls according to implantation
    if (state.type === 'peninsula' || state.type === 'esquina') {
      // Back neighbor wall (top)
      parts.push('<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (bx + bw).toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#F5F2EC" stroke-width="6"/>');
      parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 12).toFixed(1) + '" fill="#8CA0B3" font-size="10" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle" letter-spacing="1.2">DIVISA FECHADA / FUNDO ESTRUTURAL</text>');
    } else {
      parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 12).toFixed(1) + '" fill="#66B2C2" font-size="10" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle" letter-spacing="1.2">CORREDOR SECUNDÁRIO · FRENTE LIVRE</text>');
    }

    if (state.type === 'esquina') {
      // Right neighbor wall
      parts.push('<line x1="' + (bx + bw).toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (bx + bw).toFixed(1) + '" y2="' + (by + bh).toFixed(1) + '" stroke="#F5F2EC" stroke-width="6"/>');
    }

    // Main front aisle callout (bottom)
    parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by + bh + 38).toFixed(1) + '" fill="#E5653D" font-size="11" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle" letter-spacing="1.4">AVENIDA PRINCIPAL DO PAVILHÃO · ENTRADA DE FLUXO</text>');

    // Dimension lines (width bottom + depth left)
    var dimY = by + bh + 18;
    parts.push('<line x1="' + bx.toFixed(1) + '" y1="' + dimY.toFixed(1) + '" x2="' + (bx + bw).toFixed(1) + '" y2="' + dimY.toFixed(1) + '" stroke="#E5653D" stroke-width="1.3"/>');
    parts.push('<line x1="' + bx.toFixed(1) + '" y1="' + (dimY - 5).toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + (dimY + 5).toFixed(1) + '" stroke="#E5653D" stroke-width="1.5"/>');
    parts.push('<line x1="' + (bx + bw).toFixed(1) + '" y1="' + (dimY - 5).toFixed(1) + '" x2="' + (bx + bw).toFixed(1) + '" y2="' + (dimY + 5).toFixed(1) + '" stroke="#E5653D" stroke-width="1.5"/>');
    parts.push('<rect x="' + (bx + bw / 2 - 34).toFixed(1) + '" y="' + (dimY - 9).toFixed(1) + '" width="68" height="18" rx="3" fill="#0D131A"/>');
    parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (dimY + 4).toFixed(1) + '" fill="#FCFBF8" font-size="11" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">' + state.frente + ',00 m</text>');

    var dimX = bx - 22;
    parts.push('<line x1="' + dimX.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + dimX.toFixed(1) + '" y2="' + (by + bh).toFixed(1) + '" stroke="#66B2C2" stroke-width="1.3"/>');
    parts.push('<line x1="' + (dimX - 5).toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (dimX + 5).toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#66B2C2" stroke-width="1.5"/>');
    parts.push('<line x1="' + (dimX - 5).toFixed(1) + '" y1="' + (by + bh).toFixed(1) + '" x2="' + (dimX + 5).toFixed(1) + '" y2="' + (by + bh).toFixed(1) + '" stroke="#66B2C2" stroke-width="1.5"/>');
    parts.push('<text x="' + (dimX - 10).toFixed(1) + '" y="' + (by + bh / 2 + 4).toFixed(1) + '" fill="#FCFBF8" font-size="11" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="end">' + state.prof + ',00 m</text>');

    // MODULE: Copa Técnica & Depósito + Bar Lounge (top-left zone)
    var copaW = bw * 0.24;
    var copaH = bh * 0.34;
    if (state.copa) {
      parts.push('<rect x="' + (bx + 6).toFixed(1) + '" y="' + (by + 6).toFixed(1) + '" width="' + copaW.toFixed(1) + '" height="' + copaH.toFixed(1) + '" fill="#1D2E3E" stroke="#7895B2" stroke-width="1.6"/>');
      parts.push('<text x="' + (bx + 6 + copaW / 2).toFixed(1) + '" y="' + (by + 6 + copaH / 2 - 2).toFixed(1) + '" fill="#E2E8F0" font-size="9.5" font-weight="600" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">COPA &amp; DEPÓSITO</text>');
      // Bar counter right below copa
      var barY = by + 10 + copaH;
      parts.push('<rect x="' + (bx + 12).toFixed(1) + '" y="' + barY.toFixed(1) + '" width="' + (copaW * 0.88).toFixed(1) + '" height="12" rx="3" fill="#2A4458" stroke="#8FB8D0" stroke-width="1.2"/>');
      for (var s = 0; s < 3; s++) {
        var sx = bx + 22 + s * ((copaW * 0.65) / 2.2);
        parts.push('<circle cx="' + sx.toFixed(1) + '" cy="' + (barY + 20).toFixed(1) + '" r="4" fill="#8FB8D0"/>');
      }
    }

    // MODULE: Salas VIP em Vidro Acústico (top-right zone)
    if (state.vip) {
      var vipTotalW = bw * (m.vipRooms === 2 ? 0.44 : 0.26);
      var vipH = bh * 0.36;
      var vipX = bx + bw - vipTotalW - 6;
      var vipY = by + 6;
      var singleW = vipTotalW / m.vipRooms;

      for (var r = 0; r < m.vipRooms; r++) {
        var rx = vipX + r * singleW;
        parts.push('<rect x="' + rx.toFixed(1) + '" y="' + vipY.toFixed(1) + '" width="' + singleW.toFixed(1) + '" height="' + vipH.toFixed(1) + '" fill="rgba(45, 114, 143, 0.22)" stroke="#66C2DC" stroke-width="1.8"/>');
        // Meeting table inside VIP room
        var tw = singleW * 0.54;
        var th = vipH * 0.36;
        var tx = rx + (singleW - tw) / 2;
        var ty = vipY + (vipH - th) / 2;
        parts.push('<rect x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" width="' + tw.toFixed(1) + '" height="' + th.toFixed(1) + '" rx="3" fill="#254659" stroke="#9AD9EA" stroke-width="1"/>');
        parts.push('<text x="' + (rx + singleW / 2).toFixed(1) + '" y="' + (vipY + 15).toFixed(1) + '" fill="#BCEBF7" font-size="9" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">SALA VIP ' + (r + 1) + '</text>');
      }
    }

    // Double-Deck Mezzanine dashed slab + staircase
    if (state.type === 'doubledeck') {
      var mezW = bw * 0.58;
      var mezH = bh * 0.44;
      var mezX = bx + (bw - mezW) / 2;
      var mezY = by + 8;
      parts.push('<rect x="' + mezX.toFixed(1) + '" y="' + mezY.toFixed(1) + '" width="' + mezW.toFixed(1) + '" height="' + mezH.toFixed(1) + '" fill="rgba(229, 101, 61, 0.10)" stroke="#E5653D" stroke-width="1.8" stroke-dasharray="6 4"/>');
      // Staircase treads
      var stX = mezX - 24;
      var stY = mezY + mezH - 36;
      parts.push('<rect x="' + stX.toFixed(1) + '" y="' + stY.toFixed(1) + '" width="22" height="36" fill="#243445" stroke="#E5653D" stroke-width="1.2"/>');
      for (var st = 1; st < 6; st++) {
        parts.push('<line x1="' + stX.toFixed(1) + '" y1="' + (stY + st * 6).toFixed(1) + '" x2="' + (stX + 22).toFixed(1) + '" y2="' + (stY + st * 6).toFixed(1) + '" stroke="#E5653D" stroke-width="1"/>');
      }
      parts.push('<text x="' + (mezX + mezW / 2).toFixed(1) + '" y="' + (mezY + mezH - 8).toFixed(1) + '" fill="#FFB399" font-size="9.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">PROJEÇÃO MEZANINO VIP (+' + m.mezArea + ' m² · ART)</text>');
    }

    // MODULE: Painel LED de Alta Definição (central architectural focal wall)
    if (state.led) {
      var ledW = bw * 0.34;
      var ledX = bx + (bw - ledW) / 2;
      var ledY = by + bh * 0.43;
      parts.push('<polygon points="' + ledX.toFixed(1) + ',' + (ledY + 6).toFixed(1) + ' ' + (ledX + ledW).toFixed(1) + ',' + (ledY + 6).toFixed(1) + ' ' + (ledX + ledW + 22).toFixed(1) + ',' + (ledY + 54).toFixed(1) + ' ' + (ledX - 22).toFixed(1) + ',' + (ledY + 54).toFixed(1) + '" fill="rgba(229, 101, 61, 0.13)"/>');
      parts.push('<rect x="' + ledX.toFixed(1) + '" y="' + ledY.toFixed(1) + '" width="' + ledW.toFixed(1) + '" height="7" rx="3" fill="#E5653D"/>');
      parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (ledY - 5).toFixed(1) + '" fill="#FFB399" font-size="9.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">PAINEL LED ALTA DEFINIÇÃO</text>');
    }

    // Central lounge tables
    var loungeY = by + bh * 0.65;
    var tableOffsets = [-0.24, 0, 0.24];
    tableOffsets.forEach(function (off) {
      var cx = bx + bw / 2 + bw * off;
      parts.push('<circle cx="' + cx.toFixed(1) + '" cy="' + loungeY.toFixed(1) + '" r="10" fill="#1F3447" stroke="#6E8FA8" stroke-width="1.2"/>');
      parts.push('<circle cx="' + (cx - 14).toFixed(1) + '" cy="' + loungeY.toFixed(1) + '" r="3.5" fill="#6E8FA8"/>');
      parts.push('<circle cx="' + (cx + 14).toFixed(1) + '" cy="' + loungeY.toFixed(1) + '" r="3.5" fill="#6E8FA8"/>');
    });

    // Front Reception Counter
    var recW = Math.min(82, bw * 0.22);
    var recX = bx + bw / 2 - recW / 2;
    var recY = by + bh - 26;
    parts.push('<rect x="' + recX.toFixed(1) + '" y="' + recY.toFixed(1) + '" width="' + recW.toFixed(1) + '" height="14" rx="4" fill="#FCFBF8"/>');
    parts.push('<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (recY + 10).toFixed(1) + '" fill="#121519" font-size="8.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">RECEPÇÃO</text>');

    // MODULE: Totens Touch / Ativação Gamificada & Captação de Leads
    if (state.touch) {
      var t1x = bx + bw * 0.18;
      var t2x = bx + bw * 0.82;
      var tyFront = by + bh - 24;
      [t1x, t2x].forEach(function (txPos, idx) {
        parts.push('<circle cx="' + txPos.toFixed(1) + '" cy="' + tyFront.toFixed(1) + '" r="13" fill="rgba(102, 194, 220, 0.16)" stroke="#66C2DC" stroke-width="1.2" stroke-dasharray="3 2"/>');
        parts.push('<rect x="' + (txPos - 8).toFixed(1) + '" y="' + (tyFront - 5).toFixed(1) + '" width="16" height="10" rx="2" fill="#66C2DC"/>');
        parts.push('<text x="' + txPos.toFixed(1) + '" y="' + (tyFront - 17).toFixed(1) + '" fill="#9CE5F8" font-size="8.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">TOTEM TOUCH ' + (idx + 1) + '</text>');
      });
    }

    // MODULE: Testeira Suspensa / Anel Cenográfico Luminoso (dashed overhead projection)
    if (state.truss) {
      parts.push('<ellipse cx="' + (bx + bw / 2).toFixed(1) + '" cy="' + (by + bh * 0.54).toFixed(1) + '" rx="' + (bw * 0.38).toFixed(1) + '" ry="' + (bh * 0.28).toFixed(1) + '" fill="none" stroke="#F4A261" stroke-width="1.8" stroke-dasharray="7 5"/>');
    }

    // Corner structural pillars
    [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(function (pt) {
      parts.push('<rect x="' + (pt[0] - 4).toFixed(1) + '" y="' + (pt[1] - 4).toFixed(1) + '" width="8" height="8" fill="#FCFBF8"/>');
    });

    svgEl.innerHTML = parts.join('');
  }

  function renderIso3D(m) {
    var W = 680;
    var H = 430;
    var normW = state.frente;
    var normD = state.prof;
    var scale = Math.min(16.8, 232 / Math.max(normW, normD));
    var cx = W / 2;
    var cy = 270;

    function iso(x, y, z) {
      var sx = cx + (x - y) * Math.cos(Math.PI / 6) * scale;
      var sy = cy + (x + y) * Math.sin(Math.PI / 6) * scale - z * scale;
      return [sx, sy];
    }

    function poly(pts, fill, stroke, sw, dash) {
      var s = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      return '<polygon points="' + s + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 1) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
    }

    function line(p1, p2, stroke, sw, dash) {
      return '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="' + stroke + '" stroke-width="' + (sw || 1) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
    }

    var hw = normW / 2;
    var hd = normD / 2;
    var parts = [];
    parts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0D131A"/>');

    // Raised floor platform (z = 0 to 0.35)
    var pTop = [iso(-hw, -hd, 0.35), iso(hw, -hd, 0.35), iso(hw, hd, 0.35), iso(-hw, hd, 0.35)];
    var pLeft = [iso(-hw, hd, 0.35), iso(hw, hd, 0.35), iso(hw, hd, 0), iso(-hw, hd, 0)];
    var pRight = [iso(hw, -hd, 0.35), iso(hw, hd, 0.35), iso(hw, hd, 0), iso(hw, -hd, 0)];
    parts.push(poly(pTop, '#1A2A38', '#4F6E8A', 1.5));
    parts.push(poly(pLeft, '#121E28', '#E5653D', 1.6));
    parts.push(poly(pRight, '#0F1922', '#66C2DC', 1.6));

    // Subtle 2m grid on isometric deck
    for (var gx = -hw + 2; gx < hw; gx += 2) {
      parts.push(line(iso(gx, -hd, 0.35), iso(gx, hd, 0.35), '#23384A', 0.8));
    }
    for (var gy = -hd + 2; gy < hd; gy += 2) {
      parts.push(line(iso(-hw, gy, 0.35), iso(hw, gy, 0.35), '#23384A', 0.8));
    }

    // Back wall if peninsula / esquina / doubledeck
    var wallH = state.type === 'doubledeck' ? 5.6 : 4.2;
    if (state.type === 'peninsula' || state.type === 'esquina' || state.type === 'doubledeck') {
      parts.push(poly([iso(-hw, -hd, 0.35), iso(hw, -hd, 0.35), iso(hw, -hd, wallH), iso(-hw, -hd, wallH)], '#253748', '#8AA7C0', 1.4));
    }
    if (state.type === 'esquina') {
      parts.push(poly([iso(hw, -hd, 0.35), iso(hw, hd, 0.35), iso(hw, hd, wallH), iso(hw, -hd, wallH)], '#1E2E3D', '#8AA7C0', 1.4));
    }

    // Copa volume (back-left)
    if (state.copa) {
      var cw = hw * 0.45;
      var cd = hd * 0.55;
      var ch = 3.2;
      parts.push(poly([iso(-hw + 0.3, -hd + 0.3, ch), iso(-hw + 0.3 + cw, -hd + 0.3, ch), iso(-hw + 0.3 + cw, -hd + 0.3 + cd, ch), iso(-hw + 0.3, -hd + 0.3 + cd, ch)], '#2D4459', '#7EA0BC', 1));
      parts.push(poly([iso(-hw + 0.3, -hd + 0.3 + cd, 0.35), iso(-hw + 0.3 + cw, -hd + 0.3 + cd, 0.35), iso(-hw + 0.3 + cw, -hd + 0.3 + cd, ch), iso(-hw + 0.3, -hd + 0.3 + cd, ch)], '#213343', '#7EA0BC', 1));
    }

    // Glass VIP Rooms (back-right)
    if (state.vip) {
      var vw = hw * 0.78;
      var vd = hd * 0.58;
      var vh = 3.2;
      var vx0 = hw - vw - 0.3;
      var vy0 = -hd + 0.3;
      parts.push(poly([iso(vx0, vy0 + vd, 0.35), iso(vx0 + vw, vy0 + vd, 0.35), iso(vx0 + vw, vy0 + vd, vh), iso(vx0, vy0 + vd, vh)], 'rgba(102, 194, 220, 0.24)', '#66C2DC', 1.4));
      parts.push(poly([iso(vx0, vy0, 0.35), iso(vx0, vy0 + vd, 0.35), iso(vx0, vy0 + vd, vh), iso(vx0, vy0, vh)], 'rgba(102, 194, 220, 0.18)', '#66C2DC', 1.4));
      parts.push(poly([iso(vx0, vy0, vh), iso(vx0 + vw, vy0, vh), iso(vx0 + vw, vy0 + vd, vh), iso(vx0, vy0 + vd, vh)], 'rgba(102, 194, 220, 0.30)', '#9AE3F5', 1.2));
    }

    // Double-Deck 2nd floor slab + glass guardrail
    if (state.type === 'doubledeck') {
      var mzZ = 3.35;
      var mzD = -hd + normD * 0.45;
      parts.push(poly([iso(-hw * 0.65, -hd + 0.3, mzZ), iso(hw * 0.75, -hd + 0.3, mzZ), iso(hw * 0.75, mzD, mzZ), iso(-hw * 0.65, mzD, mzZ)], '#32485C', '#E5653D', 1.8));
      parts.push(poly([iso(-hw * 0.65, mzD, mzZ), iso(hw * 0.75, mzD, mzZ), iso(hw * 0.75, mzD, mzZ + 1.1), iso(-hw * 0.65, mzD, mzZ + 1.1)], 'rgba(229, 101, 61, 0.22)', '#FFB399', 1.3));
    }

    // Glowing LED Wall
    if (state.led) {
      var lw = hw * 0.65;
      parts.push(poly([iso(-lw, -0.4, 0.8), iso(lw, -0.4, 0.8), iso(lw, -0.4, 3.6), iso(-lw, -0.4, 3.6)], 'rgba(229, 101, 61, 0.85)', '#FFD0C0', 1.6));
    }

    // Front Reception & Interactive Touch Totems
    parts.push(poly([iso(-1.4, hd - 1.1, 0.35), iso(1.4, hd - 1.1, 0.35), iso(1.4, hd - 1.1, 1.45), iso(-1.4, hd - 1.1, 1.45)], '#FCFBF8', '#B83E19', 1.2));

    if (state.touch) {
      [-hw * 0.58, hw * 0.58].forEach(function (tx) {
        parts.push(poly([iso(tx - 0.45, hd - 1.2, 0.35), iso(tx + 0.45, hd - 1.2, 0.35), iso(tx + 0.45, hd - 1.2, 2.05), iso(tx - 0.45, hd - 1.2, 2.05)], '#66C2DC', '#E0FAFF', 1.2));
      });
    }

    // Suspended Overhead Illuminated Fascia / Ring
    if (state.truss) {
      var tz = state.type === 'doubledeck' ? 6.1 : 5.1;
      var tw2 = hw * 0.82;
      var td2 = hd * 0.76;
      // Rigging cables
      [[-tw2, -td2], [tw2, -td2], [tw2, td2], [-tw2, td2]].forEach(function (c) {
        parts.push(line(iso(c[0], c[1], tz + 0.7), iso(c[0], c[1], tz + 2.4), '#4E657A', 1, '3 3'));
      });
      parts.push(poly([iso(-tw2, -td2, tz), iso(tw2, -td2, tz), iso(tw2, td2, tz), iso(-tw2, td2, tz)], 'rgba(244, 162, 97, 0.12)', '#F4A261', 2));
      parts.push(poly([iso(-tw2, td2, tz), iso(tw2, td2, tz), iso(tw2, td2, tz + 0.75), iso(-tw2, td2, tz + 0.75)], 'rgba(229, 101, 61, 0.76)', '#FFD0C0', 1.4));
      parts.push(poly([iso(tw2, -td2, tz), iso(tw2, td2, tz), iso(tw2, td2, tz + 0.75), iso(tw2, -td2, tz + 0.75)], 'rgba(184, 62, 25, 0.76)', '#FFD0C0', 1.4));
    }

    parts.push('<text x="24" y="28" fill="#9DB0C2" font-size="11" font-weight="600" font-family="Schibsted Grotesk, sans-serif">VOLUMETRIA ISOMÉTRICA 3D · ' + state.frente + 'm × ' + state.prof + 'm (' + m.totalArea + ' m²)</text>');
    if (state.truss) {
      var lblTruss = iso(0, -hd * 0.76, (state.type === 'doubledeck' ? 6.1 : 5.1) + 1.1);
      parts.push('<text x="' + lblTruss[0].toFixed(1) + '" y="' + lblTruss[1].toFixed(1) + '" fill="#F4A261" font-size="9.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">TESTEIRA AÉREA ILUMINADA</text>');
    }
    var lblRec = iso(0, hd + 1.2, 0.2);
    parts.push('<text x="' + lblRec[0].toFixed(1) + '" y="' + lblRec[1].toFixed(1) + '" fill="#FCFBF8" font-size="9.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif" text-anchor="middle">RECEPÇÃO &amp; FLUXO PRINCIPAL</text>');
    parts.push('<text x="24" y="410" fill="#E5653D" font-size="10.5" font-weight="700" font-family="Schibsted Grotesk, sans-serif">PISO ELEVADO + ESTRUTURA AÉREA + ART/NR-18/NR-35</text>');

    svgEl.innerHTML = parts.join('');
  }

  function updateBriefingLinks(m) {
    var mods = [];
    if (state.vip) mods.push(m.vipRooms + ' Sala(s) VIP em vidro acústico');
    if (state.truss) mods.push('Testeira suspensa / anel cenográfico luminoso');
    if (state.led) mods.push('Painel LED de alta definição');
    if (state.touch) mods.push('Totens Touch / ativação interativa e captação de leads');
    if (state.copa) mods.push('Copa técnica, depósito e bar/buffet');

    var emp = (inputEmpresa.value || '').trim() || 'A informar no atendimento';
    var pav = selectPavilhao.value;
    var bud = selectBudget.value;
    var prz = selectPrazo.value;

    var msg = [
      'Olá equipe Shark Stands & Cenografia, configurei uma prévia técnica no site e gostaria de solicitar estudo 3D e orçamento:',
      '',
      '• Empresa / Feira: ' + emp,
      '• Implantação: ' + typeLabels[state.type].short,
      '• Dimensões: ' + state.frente + ' m x ' + state.prof + ' m (' + m.totalArea + ' m² construídos)',
      '• Pavilhão: ' + pav,
      '• Programa selecionado: ' + (mods.length ? mods.join('; ') : 'Estrutura base sob medida'),
      '• Faixa de investimento: ' + bud,
      '• Prazo até a montagem: ' + prz
    ].join('\n');

    var waUrl = 'https://wa.me/5511937257405?text=' + encodeURIComponent(msg);
    btnSendBriefing.onclick = function () {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    };

    var mailSubj = 'Briefing de Stand 3D (' + m.totalArea + ' m² - ' + pav + ')';
    linkEmailBriefing.setAttribute('href', 'mailto:contato@sharkstands.com.br?subject=' + encodeURIComponent(mailSubj) + '&body=' + encodeURIComponent(msg));
  }

  function updateAll() {
    valFrente.textContent = state.frente + ' m';
    valProf.textContent = state.prof + ' m';

    var m = getMetrics();
    outImplantacao.textContent = typeLabels[state.type].tag;
    outAreaTitle.textContent = m.mezArea > 0
      ? (m.totalArea + ' m² (' + m.baseArea + ' m² + ' + m.mezArea + ' m² mezanino)')
      : (m.baseArea + ' m² de Piso Construído');

    outCapacidade.textContent = '~' + m.visitors + ' pessoas' + (m.vipRooms > 0 ? ' + ' + m.vipRooms + ' sala(s) VIP' : '');
    outNormas.textContent = state.type === 'doubledeck'
      ? 'ART Estrutural Mezanino + NR-18/NR-35'
      : 'ART/RRT + NR-18 & NR-35 inclusas';
    outZonas.textContent = m.activeCount + ' módulo(s) cenográfico(s) ativo(s)';

    if (state.view === 'plan') {
      renderPlan2D(m);
    } else {
      renderIso3D(m);
    }
    updateBriefingLinks(m);
  }

  // Event listeners
  document.querySelectorAll('.type-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.type = btn.getAttribute('data-type');
      document.querySelectorAll('.type-btn').forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-checked', sel ? 'true' : 'false');
      });
      updateAll();
    });
  });

  document.querySelectorAll('.view-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.view = btn.getAttribute('data-view');
      document.querySelectorAll('.view-btn').forEach(function (b) {
        var act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      updateAll();
    });
  });

  inputFrente.addEventListener('input', function () {
    state.frente = parseInt(inputFrente.value, 10) || 14;
    updateAll();
  });

  inputProf.addEventListener('input', function () {
    state.prof = parseInt(inputProf.value, 10) || 10;
    updateAll();
  });

  [
    [modVip, 'vip'],
    [modTruss, 'truss'],
    [modLed, 'led'],
    [modTouch, 'touch'],
    [modCopa, 'copa']
  ].forEach(function (pair) {
    pair[0].addEventListener('change', function () {
      state[pair[1]] = pair[0].checked;
      updateAll();
    });
  });

  [selectPavilhao, selectBudget, selectPrazo, inputEmpresa].forEach(function (el) {
    el.addEventListener('input', function () {
      updateBriefingLinks(getMetrics());
    });
    el.addEventListener('change', function () {
      updateBriefingLinks(getMetrics());
    });
  });

  updateAll();
})();
