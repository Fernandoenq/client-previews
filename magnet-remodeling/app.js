(function () {
  'use strict';

  // 1. Project gallery filter
  var filterPills = document.querySelectorAll('.filter-pill');
  var projectCards = document.querySelectorAll('.project-card');

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var cat = pill.getAttribute('data-filter');
      filterPills.forEach(function (p) {
        var active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      projectCards.forEach(function (card) {
        var c = card.getAttribute('data-category');
        if (cat === 'all' || c === cat) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // 2. Interactive Footprint, Structural & Permitting Scope Planner
  var state = {
    scope: 'addition',
    width: 22,
    depth: 18,
    impact: true,
    beam: true,
    mep: true,
    schluter: true
  };

  var scopeMeta = {
    addition: {
      tag: 'STRUCTURAL HOME ADDITION · CBC1268057',
      noun: 'Addition Footprint',
      permit: 'Engineered plans + slab/framing permit',
      baseWeeks: [10, 14],
      defaultW: 22,
      defaultD: 18
    },
    kitchen: {
      tag: 'OPEN-CONCEPT KITCHEN & LVL BEAM · CBC1268057',
      noun: 'Kitchen & Dining Zone',
      permit: 'Structural header + MEP rough-in permit',
      baseWeeks: [6, 9],
      defaultW: 20,
      defaultD: 16
    },
    bath: {
      tag: 'SCHLUTER® SPA WET ROOM & PRIMARY BATH',
      noun: 'Primary Bath Envelope',
      permit: 'Plumbing/electrical + flood-test sign-off',
      baseWeeks: [4, 7],
      defaultW: 14,
      defaultD: 12
    },
    commercial: {
      tag: 'COMMERCIAL TENANT BUILD-OUT · SBA 8(a) / SAM.GOV',
      noun: 'Commercial Suite Area',
      permit: 'Commercial FBC, ADA & Life-Safety permit',
      baseWeeks: [8, 12],
      defaultW: 32,
      defaultD: 24
    }
  };

  var svg = document.getElementById('blueprint-svg');
  var inWidth = document.getElementById('in-width');
  var inDepth = document.getElementById('in-depth');
  var lblWidth = document.getElementById('lbl-width');
  var lblDepth = document.getElementById('lbl-depth');
  var bpTag = document.getElementById('bp-tag');
  var bpTitle = document.getElementById('bp-title');
  var bpPermit = document.getElementById('bp-permit');
  var bpWeeks = document.getElementById('bp-weeks');
  var bpSpecsCount = document.getElementById('bp-specs-count');
  var btnEmailScope = document.getElementById('btn-email-scope');

  var chkImpact = document.getElementById('chk-impact');
  var chkBeam = document.getElementById('chk-beam');
  var chkMep = document.getElementById('chk-mep');
  var chkSchluter = document.getElementById('chk-schluter');

  var selCity = document.getElementById('sel-city');
  var selTimeline = document.getElementById('sel-timeline');
  var selTier = document.getElementById('sel-tier');
  var inClient = document.getElementById('in-client');

  function renderBlueprint() {
    var W = 660;
    var H = 390;
    var padX = 95;
    var padY = 58;
    var maxW = W - padX * 2;
    var maxH = H - padY * 2 - 10;
    var scale = Math.min(maxW / state.width, maxH / state.depth);
    var fw = state.width * scale;
    var fh = state.depth * scale;
    var fx = (W - fw) / 2;
    var fy = (H - fh) / 2 + 2;

    var p = [];
    p.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0F1714"/>');

    // Architectural grid
    for (var gx = 22; gx < W; gx += 26) {
      p.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke="#172420" stroke-width="1"/>');
    }
    for (var gy = 22; gy < H; gy += 26) {
      p.push('<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#172420" stroke-width="1"/>');
    }

    // 2-ft interior grid
    p.push('<rect x="' + fx.toFixed(1) + '" y="' + fy.toFixed(1) + '" width="' + fw.toFixed(1) + '" height="' + fh.toFixed(1) + '" fill="#16241F" stroke="#53786B" stroke-width="2.2"/>');
    for (var ix = 2; ix < state.width; ix += 2) {
      var lx = fx + ix * scale;
      p.push('<line x1="' + lx.toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (fy + fh).toFixed(1) + '" stroke="#1E312B" stroke-width="0.9"/>');
    }
    for (var iy = 2; iy < state.depth; iy += 2) {
      var ly = fy + iy * scale;
      p.push('<line x1="' + fx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + ly.toFixed(1) + '" stroke="#1E312B" stroke-width="0.9"/>');
    }

    // Dimension callouts (US feet & inches)
    var dimY = fy + fh + 22;
    p.push('<line x1="' + fx.toFixed(1) + '" y1="' + dimY.toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + dimY.toFixed(1) + '" stroke="#F0B432" stroke-width="1.3"/>');
    p.push('<line x1="' + fx.toFixed(1) + '" y1="' + (dimY - 5).toFixed(1) + '" x2="' + fx.toFixed(1) + '" y2="' + (dimY + 5).toFixed(1) + '" stroke="#F0B432" stroke-width="1.5"/>');
    p.push('<line x1="' + (fx + fw).toFixed(1) + '" y1="' + (dimY - 5).toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + (dimY + 5).toFixed(1) + '" stroke="#F0B432" stroke-width="1.5"/>');
    p.push('<rect x="' + (fx + fw / 2 - 34).toFixed(1) + '" y="' + (dimY - 9).toFixed(1) + '" width="68" height="18" rx="3" fill="#0F1714"/>');
    p.push('<text x="' + (fx + fw / 2).toFixed(1) + '" y="' + (dimY + 4).toFixed(1) + '" fill="#FBF9F4" font-size="11" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">' + state.width + '\'-0"</text>');

    var dimX = fx - 20;
    p.push('<line x1="' + dimX.toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + dimX.toFixed(1) + '" y2="' + (fy + fh).toFixed(1) + '" stroke="#7EC4A8" stroke-width="1.3"/>');
    p.push('<line x1="' + (dimX - 5).toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + (dimX + 5).toFixed(1) + '" y2="' + fy.toFixed(1) + '" stroke="#7EC4A8" stroke-width="1.5"/>');
    p.push('<line x1="' + (dimX - 5).toFixed(1) + '" y1="' + (fy + fh).toFixed(1) + '" x2="' + (dimX + 5).toFixed(1) + '" y2="' + (fy + fh).toFixed(1) + '" stroke="#7EC4A8" stroke-width="1.5"/>');
    p.push('<text x="' + (dimX - 8).toFixed(1) + '" y="' + (fy + fh / 2 + 4).toFixed(1) + '" fill="#FBF9F4" font-size="11" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="end">' + state.depth + '\'-0"</text>');

    if (state.scope === 'addition') {
      // Roof overhang dashed perimeter
      p.push('<rect x="' + (fx - 10).toFixed(1) + '" y="' + (fy - 6).toFixed(1) + '" width="' + (fw + 20).toFixed(1) + '" height="' + (fh + 16).toFixed(1) + '" fill="none" stroke="#45655A" stroke-width="1.2" stroke-dasharray="6 4"/>');
      // Existing residence tie-in wall at top
      p.push('<line x1="' + fx.toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + fy.toFixed(1) + '" stroke="' + (state.beam ? '#F0B432' : '#FBF9F4') + '" stroke-width="6"/>');
      p.push('<text x="' + (fx + fw / 2).toFixed(1) + '" y="' + (fy - 14).toFixed(1) + '" fill="#F0B432" font-size="10" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle" letter-spacing="1.1">EXISTING RESIDENCE TIE-IN · CMU / ENGINEERED HEADER</text>');

      // Interior bath & walk-in closet partition
      var partX = fx + fw * 0.64;
      var partY = fy + fh * 0.52;
      p.push('<line x1="' + partX.toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + partX.toFixed(1) + '" y2="' + (fy + fh).toFixed(1) + '" stroke="#6E9485" stroke-width="1.8"/>');
      p.push('<line x1="' + partX.toFixed(1) + '" y1="' + partY.toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + partY.toFixed(1) + '" stroke="#6E9485" stroke-width="1.8"/>');

      if (state.schluter) {
        p.push('<rect x="' + (partX + 4).toFixed(1) + '" y="' + (fy + 5).toFixed(1) + '" width="' + (fw * 0.36 - 8).toFixed(1) + '" height="' + (fh * 0.52 - 9).toFixed(1) + '" fill="rgba(126, 196, 168, 0.16)" stroke="#7EC4A8" stroke-width="1.2"/>');
      }
      p.push('<text x="' + (fx + fw * 0.32).toFixed(1) + '" y="' + (fy + fh * 0.5).toFixed(1) + '" fill="#FBF9F4" font-size="11" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">PRIMARY SUITE / EXPANSION</text>');
      p.push('<text x="' + (fx + fw * 0.82).toFixed(1) + '" y="' + (fy + fh * 0.28).toFixed(1) + '" fill="#A9DFC8" font-size="9.5" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">EN-SUITE BATH</text>');
      p.push('<text x="' + (fx + fw * 0.82).toFixed(1) + '" y="' + (fy + fh * 0.77).toFixed(1) + '" fill="#C7D4CE" font-size="9.5" font-weight="600" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">WALK-IN CLOSET</text>');
    } else if (state.scope === 'kitchen') {
      // Top cabinet wall + range + fridge
      p.push('<rect x="' + (fx + 6).toFixed(1) + '" y="' + (fy + 6).toFixed(1) + '" width="' + (fw - 12).toFixed(1) + '" height="22" fill="#233931" stroke="#7EC4A8" stroke-width="1.3"/>');
      // Center Waterfall Island
      var iw = fw * 0.54;
      var ih = fh * 0.28;
      var ix0 = fx + (fw - iw) / 2;
      var iy0 = fy + fh * 0.44;
      p.push('<rect x="' + ix0.toFixed(1) + '" y="' + iy0.toFixed(1) + '" width="' + iw.toFixed(1) + '" height="' + ih.toFixed(1) + '" rx="3" fill="#FBF9F4" stroke="#F0B432" stroke-width="2"/>');
      p.push('<text x="' + (ix0 + iw / 2).toFixed(1) + '" y="' + (iy0 + ih / 2 + 4).toFixed(1) + '" fill="#161A18" font-size="9.5" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">WATERFALL QUARTZ ISLAND</text>');
      for (var s = 0; s < 4; s++) {
        var sx = ix0 + iw * (0.16 + s * 0.225);
        p.push('<circle cx="' + sx.toFixed(1) + '" cy="' + (iy0 + ih + 11).toFixed(1) + '" r="5" fill="#7EC4A8"/>');
      }
      if (state.beam) {
        var byBeam = fy + fh - 16;
        p.push('<line x1="' + fx.toFixed(1) + '" y1="' + byBeam.toFixed(1) + '" x2="' + (fx + fw).toFixed(1) + '" y2="' + byBeam.toFixed(1) + '" stroke="#F0B432" stroke-width="3.2" stroke-dasharray="8 5"/>');
        p.push('<text x="' + (fx + fw / 2).toFixed(1) + '" y="' + (byBeam - 6).toFixed(1) + '" fill="#F0B432" font-size="9" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">ENGINEERED LVL / STEEL HEADER · OPEN SIGHTLINE</text>');
      }
    } else if (state.scope === 'bath') {
      // Curbless Schluter wet room zone on left
      var ww = fw * 0.42;
      p.push('<rect x="' + (fx + 5).toFixed(1) + '" y="' + (fy + 5).toFixed(1) + '" width="' + ww.toFixed(1) + '" height="' + (fh - 10).toFixed(1) + '" fill="rgba(126, 196, 168, 0.20)" stroke="#7EC4A8" stroke-width="1.8"/>');
      p.push('<line x1="' + (fx + 14).toFixed(1) + '" y1="' + (fy + 14).toFixed(1) + '" x2="' + (fx + 14).toFixed(1) + '" y2="' + (fy + fh * 0.45).toFixed(1) + '" stroke="#F0B432" stroke-width="3"/>');
      p.push('<ellipse cx="' + (fx + 5 + ww * 0.55).toFixed(1) + '" cy="' + (fy + fh * 0.72).toFixed(1) + '" rx="' + (ww * 0.32).toFixed(1) + '" ry="' + (fh * 0.16).toFixed(1) + '" fill="#FBF9F4" stroke="#7EC4A8" stroke-width="1.4"/>');
      p.push('<text x="' + (fx + 5 + ww / 2).toFixed(1) + '" y="' + (fy + 26).toFixed(1) + '" fill="#B5EBD4" font-size="9" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">SCHLUTER® WET ZONE</text>');
      // Dual floating vanity top-right
      var vx = fx + ww + 18;
      var vw = fw - ww - 26;
      p.push('<rect x="' + vx.toFixed(1) + '" y="' + (fy + 8).toFixed(1) + '" width="' + vw.toFixed(1) + '" height="24" rx="2" fill="#273E36" stroke="#F0B432" stroke-width="1.4"/>');
      p.push('<text x="' + (vx + vw / 2).toFixed(1) + '" y="' + (fy + 24).toFixed(1) + '" fill="#FBF9F4" font-size="9" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">DUAL FLOATING VANITY</text>');
    } else {
      // Commercial Tenant Build-Out
      var confW = fw * 0.38;
      var confH = fh * 0.46;
      p.push('<rect x="' + (fx + 6).toFixed(1) + '" y="' + (fy + 6).toFixed(1) + '" width="' + confW.toFixed(1) + '" height="' + confH.toFixed(1) + '" fill="rgba(240, 180, 50, 0.12)" stroke="#F0B432" stroke-width="1.8"/>');
      p.push('<text x="' + (fx + 6 + confW / 2).toFixed(1) + '" y="' + (fy + 6 + confH / 2 + 3).toFixed(1) + '" fill="#F8D27C" font-size="9.5" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">GLASS CONFERENCE</text>');
      // ADA 60" turning circle
      var adaX = fx + fw * 0.74;
      var adaY = fy + fh * 0.66;
      p.push('<circle cx="' + adaX.toFixed(1) + '" cy="' + adaY.toFixed(1) + '" r="22" fill="none" stroke="#7EC4A8" stroke-width="1.4" stroke-dasharray="4 3"/>');
      p.push('<text x="' + adaX.toFixed(1) + '" y="' + (adaY + 3).toFixed(1) + '" fill="#A9DFC8" font-size="8.5" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">60" Ø ADA</text>');
      p.push('<text x="' + (fx + fw * 0.68).toFixed(1) + '" y="' + (fy + fh * 0.28).toFixed(1) + '" fill="#FBF9F4" font-size="10" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">COMMERCIAL SUITE FLOOR</text>');
    }

    // Impact-rated window markers along exterior bottom wall
    if (state.impact) {
      var w1 = fx + fw * 0.14;
      var w2 = fx + fw * 0.56;
      var winLen = fw * 0.24;
      [w1, w2].forEach(function (wx) {
        p.push('<rect x="' + wx.toFixed(1) + '" y="' + (fy + fh - 3.5).toFixed(1) + '" width="' + winLen.toFixed(1) + '" height="7" rx="2" fill="#7EC4A8"/>');
      });
    }

    // MEP Sub-panel marker
    if (state.mep) {
      p.push('<rect x="' + (fx + 6).toFixed(1) + '" y="' + (fy + fh - 20).toFixed(1) + '" width="26" height="12" rx="2" fill="#F0B432"/>');
      p.push('<text x="' + (fx + 19).toFixed(1) + '" y="' + (fy + fh - 11).toFixed(1) + '" fill="#161A18" font-size="7.5" font-weight="700" font-family="Hanken Grotesk, sans-serif" text-anchor="middle">MEP</text>');
    }

    svg.innerHTML = p.join('');
  }

  function refreshAll() {
    lblWidth.textContent = state.width + ' ft';
    lblDepth.textContent = state.depth + ' ft';

    var sqft = state.width * state.depth;
    var meta = scopeMeta[state.scope];
    bpTag.textContent = meta.tag;
    bpTitle.textContent = sqft.toLocaleString('en-US') + ' sq. ft. ' + meta.noun + ' (' + state.width + '\'-0" × ' + state.depth + '\'-0")';
    bpPermit.textContent = meta.permit;

    var sizeFactor = sqft > 550 ? 3 : (sqft > 320 ? 1 : 0);
    bpWeeks.textContent = (meta.baseWeeks[0] + sizeFactor) + '–' + (meta.baseWeeks[1] + sizeFactor + 1) + ' weeks post-permit';

    var selectedSpecs = [];
    if (state.impact) selectedSpecs.push('FBC Impact-Rated Low-E Windows/Doors');
    if (state.beam) selectedSpecs.push('Engineered Structural Header / Tie-Beam');
    if (state.mep) selectedSpecs.push('Dedicated HVAC & Electrical Rough-In');
    if (state.schluter) selectedSpecs.push('Schluter-KERDI Waterproofing & Porcelain Package');

    bpSpecsCount.textContent = selectedSpecs.length + ' engineered package(s) active';

    renderBlueprint();

    var client = (inClient.value || '').trim() || 'Prospective Central Florida Client';
    var city = selCity.value;
    var timeline = selTimeline.value;
    var tier = selTier.value;

    var subj = 'Project Consultation Request: ' + sqft + ' sq. ft. ' + meta.noun + ' (' + city + ')';
    var body = [
      'Hello Adrián, Claudia, and the Magnet Remodeling Team,',
      '',
      'I configured a preliminary project scope on your website and would like to schedule an on-site consultation and estimate:',
      '',
      '- Client / Organization: ' + client,
      '- Project Scope: ' + meta.noun + ' (' + tier + ')',
      '- Dimensions & Area: ' + state.width + ' ft x ' + state.depth + ' ft (' + sqft + ' sq. ft.)',
      '- Permitting Jurisdiction: ' + city,
      '- Selected Assemblies: ' + (selectedSpecs.length ? selectedSpecs.join('; ') : 'Base turnkey build'),
      '- Target Start Window: ' + timeline,
      '',
      'Please let me know your availability for a walkthrough.',
      '',
      'Thank you!'
    ].join('\n');

    btnEmailScope.setAttribute('href', 'mailto:contactus@magnetremodeling.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body));
  }

  document.querySelectorAll('.scope-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sc = btn.getAttribute('data-scope');
      state.scope = sc;
      state.width = scopeMeta[sc].defaultW;
      state.depth = scopeMeta[sc].defaultD;
      inWidth.value = String(state.width);
      inDepth.value = String(state.depth);
      document.querySelectorAll('.scope-btn').forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-checked', sel ? 'true' : 'false');
      });
      refreshAll();
    });
  });

  inWidth.addEventListener('input', function () {
    state.width = parseInt(inWidth.value, 10) || 22;
    refreshAll();
  });

  inDepth.addEventListener('input', function () {
    state.depth = parseInt(inDepth.value, 10) || 18;
    refreshAll();
  });

  [
    [chkImpact, 'impact'],
    [chkBeam, 'beam'],
    [chkMep, 'mep'],
    [chkSchluter, 'schluter']
  ].forEach(function (pair) {
    pair[0].addEventListener('change', function () {
      state[pair[1]] = pair[0].checked;
      refreshAll();
    });
  });

  [selCity, selTimeline, selTier, inClient].forEach(function (el) {
    el.addEventListener('input', refreshAll);
    el.addEventListener('change', refreshAll);
  });

  refreshAll();
})();
