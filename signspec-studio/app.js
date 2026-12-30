(function () {
  'use strict';

  const tenant = window.getActiveSignTenant();
  const Cad = window.SignSpecCad;
  const DRAFT_KEY = `signspec_draft_v4_${tenant.slug}`;

  document.title = `${tenant.shopName} — SignSpec™ UL 48 CAD Elevation, Photo Scale & Submittal`;

  const elLogoSlot = document.getElementById('tenant-logo-slot');
  const elShopName = document.getElementById('tenant-shop-name');
  const elLicensePill = document.getElementById('tenant-license-pill');
  const elSubMeta = document.getElementById('tenant-sub-meta');
  const elSnipSub = document.getElementById('snippet-subdomain');
  const elSnipIframe = document.getElementById('snippet-iframe');

  if (elLogoSlot) elLogoSlot.innerHTML = tenant.logoSvg;
  if (elShopName) elShopName.textContent = tenant.shopName;
  if (elLicensePill) {
    elLicensePill.textContent = tenant.licenseBadge.replace('License ', '').replace(' Listed', '');
  }
  if (elSubMeta) {
    elSubMeta.textContent = `${tenant.cityState} · ${tenant.subdomainPreview}`;
  }
  if (elSnipSub) elSnipSub.textContent = `https://${tenant.subdomainPreview}`;
  if (elSnipIframe) {
    elSnipIframe.textContent = `<iframe src="https://${tenant.subdomainPreview}" style="width:100%;min-height:860px;border:0;" loading="lazy"></iframe>`;
  }

  function createDefaultConfig() {
    return {
      viewMode: 'dual',
      inspectorTab: 'type',
      showGrid: true,
      system: 'frontlit',
      line1: 'APEX MEDICAL',
      line2Enabled: true,
      line2: 'URGENT CARE & IMAGING',
      uppercaseOnly: true,
      fontId: 'sans_bold',
      tracking: 'normal',
      logoMode: 'left',
      logoWidthIn: 28,
      logoHeightIn: 28,
      logoGapIn: 8,
      logoDataUrl: '',

      fasciaWidthIn: 36 * 12,
      fasciaHeightIn: 6 * 12 + 6,
      affHeightIn: 14 * 12 + 6,

      line1HeightIn: 22,
      line2HeightIn: 9.5,
      lineGapIn: 4.5,
      widthMode: 'auto',
      lockedWidthIn: 18 * 12,
      offsetXIn: 0,
      offsetYIn: 0,

      monWidthIn: 96,
      monTotalHeightIn: 72,
      monBaseHeightIn: 24,
      monFaces: 'double',
      monAddress: '10720 N. STEMMONS FWY',

      speedMph: 35,
      mounting: 'raceway',
      returnDepthIn: 5,
      trimCapSize: '1',
      aluminumGauge: '.040',
      racewayHeightIn: 7,
      racewayDepthIn: 5,
      standoffIn: 0,
      backerMarginIn: 6,
      substrate: 'brick',
      rearAccess: 'accessible',
      obstruction: 'clear',

      faceColor: '#F8FAFC',
      pmsNote: '',
      returnColor: '#181B20',
      trimColor: '#181B20',
      wallColor: '#ACA495',
      backerColor: '#1E293B',
      racewayColor: '#1E293B',
      racewayMatchWall: true,

      lightingView: 'day',
      ledKelvin: '6500K',
      primaryVoltage: 120,
      powerStatus: 'Existing J-Box & dedicated circuit ready at sign wall',

      clientName: '',
      clientCompany: '',
      clientEmail: '',
      clientPhone: '',
      installAddress: '',
      criteriaStatus: 'Need full municipal sign permit & engineering submittal',
      notes: ''
    };
  }

  const cfg = createDefaultConfig();
  let latestEng = Cad.solveSignEngineering(cfg);
  let draftTimer = null;

  const photoCanvas = document.getElementById('photo-calibrator-canvas');
  const photoCalibrator = window.createSignPhotoCalibrator(photoCanvas, function () {
    scheduleDraftSave();
  });

  // ==========================================================================
  // COMPACT URL-SAFE PROJECT PERMALINK (#spec=...) & LOCALSTORAGE AUTO-SAVE
  // ==========================================================================

  const CODEC_MAP = [
    ['s', 'system'],
    ['l1', 'line1'],
    ['l2e', 'line2Enabled'],
    ['l2', 'line2'],
    ['uc', 'uppercaseOnly'],
    ['fn', 'fontId'],
    ['tr', 'tracking'],
    ['lm', 'logoMode'],
    ['lw', 'logoWidthIn'],
    ['lh', 'logoHeightIn'],
    ['fw', 'fasciaWidthIn'],
    ['fh', 'fasciaHeightIn'],
    ['af', 'affHeightIn'],
    ['h1', 'line1HeightIn'],
    ['h2', 'line2HeightIn'],
    ['lg', 'lineGapIn'],
    ['wm', 'widthMode'],
    ['kw', 'lockedWidthIn'],
    ['ox', 'offsetXIn'],
    ['oy', 'offsetYIn'],
    ['mw', 'monWidthIn'],
    ['mh', 'monTotalHeightIn'],
    ['mb', 'monBaseHeightIn'],
    ['mf', 'monFaces'],
    ['ma', 'monAddress'],
    ['sp', 'speedMph'],
    ['mt', 'mounting'],
    ['rd', 'returnDepthIn'],
    ['tc', 'trimCapSize'],
    ['ag', 'aluminumGauge'],
    ['rh', 'racewayHeightIn'],
    ['rw', 'racewayDepthIn'],
    ['so', 'standoffIn'],
    ['bp', 'backerMarginIn'],
    ['sb', 'substrate'],
    ['ra', 'rearAccess'],
    ['ob', 'obstruction'],
    ['fc', 'faceColor'],
    ['pm', 'pmsNote'],
    ['rc', 'returnColor'],
    ['tm', 'trimColor'],
    ['wc', 'wallColor'],
    ['bc', 'backerColor'],
    ['rm', 'racewayMatchWall'],
    ['lv', 'lightingView'],
    ['kv', 'ledKelvin'],
    ['pv', 'primaryVoltage'],
    ['ps', 'powerStatus'],
    ['cn', 'clientName'],
    ['cc', 'clientCompany'],
    ['ce', 'clientEmail'],
    ['cp', 'clientPhone'],
    ['ia', 'installAddress'],
    ['cs', 'criteriaStatus'],
    ['nt', 'notes']
  ];

  function toBase64Url(str) {
    const utf8Bytes = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (_, p1) {
      return String.fromCharCode(parseInt(p1, 16));
    });
    return btoa(utf8Bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64u) {
    let b64 = String(b64u || '').replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const pct = Array.prototype.map
      .call(bin, function (ch) {
        return '%' + ('00' + ch.charCodeAt(0).toString(16)).slice(-2);
      })
      .join('');
    return decodeURIComponent(pct);
  }

  function buildCompactSnapshot(includeDefaults) {
    const def = createDefaultConfig();
    const out = {};
    CODEC_MAP.forEach(function (pair) {
      const shortKey = pair[0];
      const fullKey = pair[1];
      if (includeDefaults || cfg[fullKey] !== def[fullKey]) {
        out[shortKey] = cfg[fullKey];
      }
    });
    out.cal = photoCalibrator.getCalibrationSnapshot();
    return out;
  }

  function applyCompactSnapshot(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const def = createDefaultConfig();
    Object.assign(cfg, def);
    CODEC_MAP.forEach(function (pair) {
      const shortKey = pair[0];
      const fullKey = pair[1];
      if (Object.prototype.hasOwnProperty.call(obj, shortKey)) {
        cfg[fullKey] = obj[shortKey];
      }
    });
    cfg.racewayColor = cfg.backerColor;
    if (obj.cal) {
      photoCalibrator.applyCalibrationSnapshot(obj.cal);
    }
    return true;
  }

  function buildShareableProjectUrl() {
    const token = toBase64Url(JSON.stringify(buildCompactSnapshot(false)));
    const base = window.location.href.split('#')[0];
    return `${base}#spec=${token}`;
  }

  function scheduleDraftSave() {
    if (draftTimer) clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(buildCompactSnapshot(true)));
      } catch (_e) {}
    }, 220);
  }

  function setFtInPairDom(ftId, inId, totalInches) {
    const total = Math.max(0, Number(totalInches) || 0);
    const ft = Math.floor(total / 12);
    const rem = Math.round((total - ft * 12) * 10) / 10;
    const ftEl = document.getElementById(ftId);
    const inEl = document.getElementById(inId);
    if (ftEl) ftEl.value = String(ft);
    if (inEl) inEl.value = String(rem);
  }

  function hydrateDomFromConfig() {
    document.querySelectorAll('#system-choices .choice-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-system') === cfg.system);
    });

    document.getElementById('inp-line1').value = cfg.line1;
    document.getElementById('chk-uppercase').checked = Boolean(cfg.uppercaseOnly);
    document.getElementById('chk-line2').checked = Boolean(cfg.line2Enabled);
    document.getElementById('inp-line2').value = cfg.line2;
    document.getElementById('sel-font').value = cfg.fontId;
    document.getElementById('sel-tracking').value = cfg.tracking;
    document.getElementById('sel-logo-mode').value = cfg.logoMode;
    document.getElementById('inp-logo-w').value = String(cfg.logoWidthIn);
    document.getElementById('inp-logo-h').value = String(cfg.logoHeightIn);

    setFtInPairDom('inp-fascia-w-ft', 'inp-fascia-w-in', cfg.fasciaWidthIn);
    setFtInPairDom('inp-fascia-h-ft', 'inp-fascia-h-in', cfg.fasciaHeightIn);
    setFtInPairDom('inp-aff-ft', 'inp-aff-in', cfg.affHeightIn);

    document.getElementById('inp-l1-h').value = String(cfg.line1HeightIn);
    document.getElementById('inp-l2-h').value = String(cfg.line2HeightIn);
    document.getElementById('inp-line-gap').value = String(cfg.lineGapIn);
    document.getElementById('sel-width-mode').value = cfg.widthMode;
    setFtInPairDom('inp-lock-w-ft', 'inp-lock-w-in', cfg.lockedWidthIn);
    document.getElementById('inp-offset-x').value = String(cfg.offsetXIn);
    document.getElementById('inp-offset-y').value = String(cfg.offsetYIn);

    document.getElementById('inp-mon-w').value = String(cfg.monWidthIn);
    document.getElementById('inp-mon-h').value = String(cfg.monTotalHeightIn);
    document.getElementById('inp-mon-base').value = String(cfg.monBaseHeightIn);
    document.getElementById('sel-mon-faces').value = cfg.monFaces;
    document.getElementById('inp-mon-addr').value = cfg.monAddress;
    document.getElementById('sel-speed').value = String(cfg.speedMph);

    document.getElementById('sel-mounting').value = cfg.mounting;
    document.getElementById('sel-return-depth').value = String(cfg.returnDepthIn);
    document.getElementById('sel-trim-size').value =
      cfg.aluminumGauge === '.050' ? '1.0_050' : String(cfg.trimCapSize);
    document.getElementById('inp-rw-h').value = String(cfg.racewayHeightIn);
    document.getElementById('inp-rw-d').value = String(cfg.racewayDepthIn);
    document.getElementById('sel-standoff').value = String(cfg.standoffIn);
    document.getElementById('inp-backer-pad').value = String(cfg.backerMarginIn);
    document.getElementById('sel-substrate').value = cfg.substrate;
    document.getElementById('sel-rear-access').value = cfg.rearAccess;
    document.getElementById('sel-obstruction').value = cfg.obstruction;

    document.getElementById('inp-face-custom').value = cfg.faceColor;
    document.getElementById('inp-pms-note').value = cfg.pmsNote;
    document.getElementById('sel-return-col').value = cfg.returnColor;
    document.getElementById('sel-trim-col').value = cfg.trimColor;
    document.getElementById('inp-wall-col').value = cfg.wallColor;
    document.getElementById('inp-backer-col').value = cfg.backerColor;
    document.getElementById('chk-rw-match').checked = Boolean(cfg.racewayMatchWall);

    document.getElementById('sel-kelvin').value = cfg.ledKelvin;
    document.getElementById('sel-voltage').value = String(cfg.primaryVoltage);
    document.getElementById('sel-power-status').value = cfg.powerStatus;

    document.getElementById('q-name').value = cfg.clientName;
    document.getElementById('q-company').value = cfg.clientCompany;
    document.getElementById('q-email').value = cfg.clientEmail;
    document.getElementById('q-phone').value = cfg.clientPhone;
    document.getElementById('q-addr').value = cfg.installAddress;
    document.getElementById('q-criteria').value = cfg.criteriaStatus;
    document.getElementById('q-notes').value = cfg.notes;

    const cal = photoCalibrator.getCalibrationSnapshot();
    setFtInPairDom('inp-ref-ft', 'inp-ref-in', cal.ri || 72);
  }

  function restoreInitialState() {
    const hash = window.location.hash || '';
    if (hash.indexOf('#spec=') === 0) {
      try {
        const raw = fromBase64Url(hash.slice(6));
        if (applyCompactSnapshot(JSON.parse(raw))) {
          hydrateDomFromConfig();
          return;
        }
      } catch (_e) {}
    }
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved && applyCompactSnapshot(JSON.parse(saved))) {
        hydrateDomFromConfig();
      }
    } catch (_e) {}
  }

  const swatchContainer = document.getElementById('face-swatches');
  function renderSwatches() {
    if (!swatchContainer) return;
    swatchContainer.innerHTML = Cad.ACRYLIC_SWATCHES.map(function (sw) {
      const active = cfg.faceColor.toUpperCase() === sw.hex.toUpperCase();
      return `<button type="button" class="swatch-btn ${
        active ? 'is-active' : ''
      }" data-swatch-hex="${sw.hex}" data-swatch-name="${sw.name}" title="${
        sw.name
      }" aria-label="${sw.name}" style="background:${sw.hex};"></button>`;
    }).join('');
  }

  function updateConditionalVisibility() {
    const isMon = cfg.system === 'monument';
    const isNonLit = cfg.system === 'dimensional';
    const hasLogo = cfg.logoMode !== 'none';
    const usesRw =
      !isMon &&
      cfg.system !== 'pushthru' &&
      (cfg.mounting === 'raceway' || cfg.mounting === 'raceway_backer');

    document.getElementById('storefront-dims-block').hidden = isMon;
    document.getElementById('monument-dims-block').hidden = !isMon;
    document.getElementById('width-mode-card').hidden = isMon;
    document.getElementById('fascia-offset-card').hidden = isMon;
    document.getElementById('locked-width-card').hidden = cfg.widthMode !== 'locked' || isMon;
    document.getElementById('logo-upload-controls').style.display = hasLogo ? 'flex' : 'none';
    document.getElementById('inp-line2').disabled = !cfg.line2Enabled;
    document.getElementById('inp-l2-h').disabled = !cfg.line2Enabled;
    document.getElementById('ul-electrical-block').hidden = isNonLit;
    document.getElementById('raceway-dims-row').hidden = !usesRw;

    const frontTitle = document.getElementById('front-card-title');
    const sideTitle = document.getElementById('side-card-title');
    if (frontTitle) {
      frontTitle.textContent = isMon
        ? 'VIEW A — SCALED GROUND MONUMENT ELEVATION'
        : 'VIEW A — SCALED FRONT ARCHITECTURAL ELEVATION (DRAG SIGN TO POSITION)';
    }
    if (sideTitle) {
      sideTitle.textContent = isMon
        ? 'VIEW B — 1:5 MONUMENT & PIER FOOTING SECTION'
        : cfg.system === 'pushthru'
        ? 'VIEW B — 1:5 CNC PUSH-THRU CABINET SECTION'
        : 'VIEW B — 1:5 WALL & UL 48 SECTION';
    }
  }

  function shortRiggingLabel(spec) {
    if (spec.indexOf('Monument') !== -1 || spec.indexOf('Pier') !== -1) return 'Crane + Pier';
    if (spec.indexOf('85ft') !== -1) return '85ft+ Sign Crane';
    if (spec.indexOf('65ft') !== -1) return '65ft Sign Crane';
    if (spec.indexOf('42ft') !== -1) return '42ft Bucket';
    return 'Step Ladders';
  }

  function updateAllViews() {
    updateConditionalVisibility();
    renderSwatches();
    latestEng = Cad.solveSignEngineering(cfg);
    const e = latestEng;

    const stageRoot = document.getElementById('cad-stage-root');
    if (stageRoot) {
      stageRoot.setAttribute('data-grid', cfg.showGrid ? 'on' : 'off');
    }
    const gridBtn = document.getElementById('btn-toggle-grid');
    if (gridBtn) {
      gridBtn.textContent = cfg.showGrid ? 'Grid: On' : 'Grid: Off';
      gridBtn.setAttribute('aria-pressed', cfg.showGrid ? 'true' : 'false');
    }

    document.getElementById('t-area').textContent = `${Cad.formatFtIn(
      e.overallWidthIn,
      true
    )} × ${Cad.formatFtIn(e.overallHeightIn, true)} · ${e.signAreaSqFt.toFixed(1)} SF`;

    document.getElementById('t-ratio').textContent = e.isMonument
      ? `${cfg.monFaces === 'double' ? 'Double' : 'Single'}-Sided Monument`
      : `${e.widthRatioPct.toFixed(1)}% span · ${e.areaRatioPct.toFixed(1)}% area`;

    document.getElementById('t-clearances').textContent = e.isMonument
      ? `Base ${Cad.formatFtIn(cfg.monBaseHeightIn)}`
      : `T ${Cad.formatInchesOnly(e.topClearanceIn)} · B ${Cad.formatInchesOnly(
          e.bottomClearanceIn
        )}`;
    document.getElementById('t-side-clear').textContent = e.isMonument
      ? '36"-42" Concrete Pier'
      : `L ${Cad.formatFtIn(e.leftClearanceIn)} · R ${Cad.formatFtIn(e.rightClearanceIn)}`;

    document.getElementById('t-elec').textContent = e.isIlluminated
      ? `${e.estWatts}W · ${e.class2Drivers60W}× 60W Class 2`
      : 'Non-Illuminated';
    document.getElementById('t-amps').textContent = e.isIlluminated
      ? `${e.primaryAmps}A @ ${e.voltage}V · 600.6 Disc.`
      : 'No circuit required';

    document.getElementById('t-legibility').textContent = `${shortRiggingLabel(
      e.equipmentSpec
    )} · ${e.optReadFt} ft`;
    document.getElementById('t-stroke').textContent = `${e.effectiveStrokeIn.toFixed(2)}" stroke (${
      e.effectiveStrokeIn >= 1.25 || !e.isIlluminated ? 'UL OK' : 'Narrow'
    })`;

    const warnBox = document.getElementById('warnings-container');
    const gateCell = document.getElementById('tele-gate-cell');
    const gateVal = document.getElementById('t-gate-val');
    gateCell.classList.remove('is-warn', 'is-danger');

    if (e.warnings.length === 0) {
      warnBox.innerHTML =
        '<span class="gate-indicator ok">UL / LEASE PASS</span>' +
        '<span class="gate-detail-text">Clearances, LED stroke width, UL Class 2 loading, and wall access compliant.</span>';
      gateVal.textContent = 'PASS · COMPLIANT';
    } else {
      const hasDanger = e.warnings.some(function (w) {
        return w.level === 'danger';
      });
      const badgeCls = hasDanger ? 'danger' : 'warn';
      const badgeTxt = hasDanger ? 'ACTION REQUIRED' : 'REVIEW NOTE';
      const joined = e.warnings
        .map(function (w) {
          return w.text;
        })
        .join(' · ');
      warnBox.innerHTML = `<span class="gate-indicator ${badgeCls}">${badgeTxt}</span><span class="gate-detail-text" title="${joined.replace(
        /"/g,
        '&quot;'
      )}">${joined}</span>`;
      gateCell.classList.add(hasDanger ? 'is-danger' : 'is-warn');
      gateVal.textContent = hasDanger
        ? `CHECK (${e.warnings.length}) · FIX SPEC`
        : `REVIEW (${e.warnings.length}) · ADVISORY`;
    }

    const isNight = cfg.lightingView === 'night';
    document.getElementById('btn-day-mode').classList.toggle('btn-ink-active', !isNight);
    document.getElementById('btn-day-mode').setAttribute('aria-pressed', !isNight ? 'true' : 'false');
    document.getElementById('btn-night-mode').classList.toggle('btn-ink-active', isNight);
    document.getElementById('btn-night-mode').setAttribute('aria-pressed', isNight ? 'true' : 'false');

    const stageCad = document.getElementById('stage-cad-views');
    const sideCard = document.getElementById('side-drawing-card');
    const stagePhoto = document.getElementById('stage-photo-view');
    const stageSub = document.getElementById('stage-submittal-view');

    stageCad.hidden = cfg.viewMode !== 'dual' && cfg.viewMode !== 'front';
    stagePhoto.hidden = cfg.viewMode !== 'photo';
    stageSub.hidden = cfg.viewMode !== 'submittal';

    if (cfg.viewMode === 'dual' || cfg.viewMode === 'front') {
      sideCard.hidden = cfg.viewMode === 'front';
      stageCad.classList.toggle('single-front', cfg.viewMode === 'front');
      document.getElementById('front-svg-holder').innerHTML = Cad.renderFrontElevationSvg(cfg, e, {
        showGrid: cfg.showGrid
      });
      if (cfg.viewMode === 'dual') {
        document.getElementById('side-svg-holder').innerHTML = Cad.renderSideSectionSvg(cfg, e, {
          showGrid: cfg.showGrid
        });
      }
      bindDirectSvgDrag();
    } else if (cfg.viewMode === 'photo') {
      photoCalibrator.setNightSimulation(isNight);
      photoCalibrator.render(cfg, e);
    } else if (cfg.viewMode === 'submittal') {
      document.getElementById('submittal-sheet-holder').innerHTML = Cad.buildCompleteSubmittalSvg(
        cfg,
        e,
        tenant
      );
    }

    document.getElementById('print-only-submittal').innerHTML = Cad.buildCompleteSubmittalSvg(
      cfg,
      e,
      tenant
    );

    scheduleDraftSave();
  }

  function bindDirectSvgDrag() {
    const holder = document.getElementById('front-svg-holder');
    const dragGroup = holder.querySelector('#cad-draggable-sign');
    const svgEl = holder.querySelector('svg');
    if (!dragGroup || !svgEl || latestEng.isMonument) return;

    let dragging = false;
    let startClientX = 0;
    let startClientY = 0;
    let startOffX = 0;
    let startOffY = 0;

    dragGroup.addEventListener('pointerdown', function (ev) {
      if (dragging) return;
      dragging = true;
      startClientX = ev.clientX;
      startClientY = ev.clientY;
      startOffX = cfg.offsetXIn;
      startOffY = cfg.offsetYIn;
      dragGroup.setPointerCapture(ev.pointerId);
    });

    dragGroup.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      const rect = svgEl.getBoundingClientRect();
      const svgUnitsPerScreenPx = 760 / Math.max(1, rect.width);
      const pxPerIn = parseFloat(dragGroup.getAttribute('data-px-per-in') || '1') || 1;

      const dxIn = ((ev.clientX - startClientX) * svgUnitsPerScreenPx) / pxPerIn;
      const dyIn = ((ev.clientY - startClientY) * svgUnitsPerScreenPx) / pxPerIn;

      cfg.offsetXIn = Math.round((startOffX + dxIn) * 2) / 2;
      cfg.offsetYIn = Math.round((startOffY + dyIn) * 2) / 2;

      document.getElementById('inp-offset-x').value = String(cfg.offsetXIn);
      document.getElementById('inp-offset-y').value = String(cfg.offsetYIn);
      updateAllViews();
    });

    dragGroup.addEventListener('pointerup', function () {
      dragging = false;
    });
  }

  function readFtInPair(ftId, inId) {
    const ft = parseFloat(document.getElementById(ftId).value || '0') || 0;
    const inch = parseFloat(document.getElementById(inId).value || '0') || 0;
    return Math.max(0, ft * 12 + inch);
  }

  document.querySelectorAll('.view-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cfg.viewMode = btn.getAttribute('data-view');
      document.querySelectorAll('.view-btn').forEach(function (b) {
        const act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      updateAllViews();
    });
  });

  function activateInspectorTab(tabId) {
    cfg.inspectorTab = tabId;
    document.querySelectorAll('.insp-tab').forEach(function (b) {
      const act = b.getAttribute('data-itab') === tabId;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    ['type', 'dims', 'wall', 'elec', 'quote'].forEach(function (id) {
      document.getElementById(`ipane-${id}`).hidden = id !== tabId;
    });
  }

  document.querySelectorAll('.insp-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateInspectorTab(btn.getAttribute('data-itab'));
    });
  });

  document.querySelectorAll('#system-choices .choice-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const prevSys = cfg.system;
      const sys = btn.getAttribute('data-system');
      cfg.system = sys;
      document.querySelectorAll('#system-choices .choice-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });

      if (sys === 'frontlit') {
        cfg.standoffIn = 0;
        document.getElementById('sel-standoff').value = '0';
        if (cfg.returnDepthIn < 3) {
          cfg.returnDepthIn = 5;
          document.getElementById('sel-return-depth').value = '5';
        }
      } else if (sys === 'halo') {
        cfg.standoffIn = 1.5;
        document.getElementById('sel-standoff').value = '1.5';
        cfg.returnDepthIn = 3;
        document.getElementById('sel-return-depth').value = '3';
        if (cfg.mounting === 'raceway') {
          const nextMount = cfg.rearAccess === 'sealed' ? 'backer' : 'flush';
          cfg.mounting = nextMount;
          document.getElementById('sel-mounting').value = nextMount;
        }
      } else if (sys === 'dual') {
        cfg.standoffIn = 1.5;
        document.getElementById('sel-standoff').value = '1.5';
        cfg.returnDepthIn = 5;
        document.getElementById('sel-return-depth').value = '5';
        if (cfg.mounting === 'raceway') {
          const nextMount = cfg.rearAccess === 'sealed' ? 'backer' : 'flush';
          cfg.mounting = nextMount;
          document.getElementById('sel-mounting').value = nextMount;
        }
      } else if (sys === 'dimensional') {
        cfg.returnDepthIn = 1;
        document.getElementById('sel-return-depth').value = '1';
        cfg.standoffIn = 0;
        document.getElementById('sel-standoff').value = '0';
        cfg.mounting = 'flush';
        document.getElementById('sel-mounting').value = 'flush';
      } else if (sys === 'pushthru') {
        cfg.returnDepthIn = 6;
        document.getElementById('sel-return-depth').value = '6';
        cfg.standoffIn = 0;
        document.getElementById('sel-standoff').value = '0';
        cfg.mounting = 'backer';
        document.getElementById('sel-mounting').value = 'backer';
      }

      if (sys === 'monument' && prevSys !== 'monument') {
        photoCalibrator.setDefaultAnchorForSystem('monument');
      } else if (sys !== 'monument' && prevSys === 'monument') {
        photoCalibrator.setDefaultAnchorForSystem('wall');
      }

      updateAllViews();
    });
  });

  if (swatchContainer) {
    swatchContainer.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-swatch-hex]');
      if (!btn) return;
      cfg.faceColor = btn.getAttribute('data-swatch-hex');
      document.getElementById('inp-face-custom').value = cfg.faceColor;
      updateAllViews();
    });
  }

  function bindInputs() {
    const syncAll = function () {
      cfg.line1 = document.getElementById('inp-line1').value;
      cfg.uppercaseOnly = document.getElementById('chk-uppercase').checked;
      cfg.line2Enabled = document.getElementById('chk-line2').checked;
      cfg.line2 = document.getElementById('inp-line2').value;
      cfg.fontId = document.getElementById('sel-font').value;
      cfg.tracking = document.getElementById('sel-tracking').value;
      cfg.logoMode = document.getElementById('sel-logo-mode').value;
      cfg.logoWidthIn = parseFloat(document.getElementById('inp-logo-w').value) || 28;
      cfg.logoHeightIn = parseFloat(document.getElementById('inp-logo-h').value) || 28;

      cfg.fasciaWidthIn = Math.max(48, readFtInPair('inp-fascia-w-ft', 'inp-fascia-w-in'));
      cfg.fasciaHeightIn = Math.max(24, readFtInPair('inp-fascia-h-ft', 'inp-fascia-h-in'));
      cfg.affHeightIn = readFtInPair('inp-aff-ft', 'inp-aff-in');

      cfg.line1HeightIn = parseFloat(document.getElementById('inp-l1-h').value) || 22;
      cfg.line2HeightIn = parseFloat(document.getElementById('inp-l2-h').value) || 9.5;
      cfg.lineGapIn = parseFloat(document.getElementById('inp-line-gap').value) || 4.5;
      cfg.widthMode = document.getElementById('sel-width-mode').value;
      cfg.lockedWidthIn = Math.max(18, readFtInPair('inp-lock-w-ft', 'inp-lock-w-in'));
      cfg.offsetXIn = parseFloat(document.getElementById('inp-offset-x').value) || 0;
      cfg.offsetYIn = parseFloat(document.getElementById('inp-offset-y').value) || 0;

      cfg.monWidthIn = parseFloat(document.getElementById('inp-mon-w').value) || 96;
      cfg.monTotalHeightIn = parseFloat(document.getElementById('inp-mon-h').value) || 72;
      cfg.monBaseHeightIn = parseFloat(document.getElementById('inp-mon-base').value) || 24;
      cfg.monFaces = document.getElementById('sel-mon-faces').value;
      cfg.monAddress = document.getElementById('inp-mon-addr').value;
      cfg.speedMph = parseInt(document.getElementById('sel-speed').value, 10) || 35;

      cfg.mounting = document.getElementById('sel-mounting').value;
      cfg.returnDepthIn = parseFloat(document.getElementById('sel-return-depth').value) || 5;
      const trimRaw = document.getElementById('sel-trim-size').value;
      if (trimRaw === '1.0_050') {
        cfg.trimCapSize = '1';
        cfg.aluminumGauge = '.050';
      } else {
        cfg.trimCapSize = trimRaw;
        cfg.aluminumGauge = '.040';
      }
      cfg.racewayHeightIn = parseFloat(document.getElementById('inp-rw-h').value) || 7;
      cfg.racewayDepthIn = parseFloat(document.getElementById('inp-rw-d').value) || 5;
      cfg.standoffIn = parseFloat(document.getElementById('sel-standoff').value) || 0;
      cfg.backerMarginIn = parseFloat(document.getElementById('inp-backer-pad').value) || 6;
      cfg.substrate = document.getElementById('sel-substrate').value;
      cfg.rearAccess = document.getElementById('sel-rear-access').value;
      cfg.obstruction = document.getElementById('sel-obstruction').value;

      cfg.pmsNote = document.getElementById('inp-pms-note').value;
      cfg.returnColor = document.getElementById('sel-return-col').value;
      cfg.trimColor = document.getElementById('sel-trim-col').value;
      cfg.wallColor = document.getElementById('inp-wall-col').value;
      cfg.backerColor = document.getElementById('inp-backer-col').value;
      cfg.racewayColor = cfg.backerColor;
      cfg.racewayMatchWall = document.getElementById('chk-rw-match').checked;

      cfg.ledKelvin = document.getElementById('sel-kelvin').value;
      cfg.primaryVoltage = parseInt(document.getElementById('sel-voltage').value, 10) || 120;
      cfg.powerStatus = document.getElementById('sel-power-status').value;

      cfg.clientName = document.getElementById('q-name').value.trim();
      cfg.clientCompany = document.getElementById('q-company').value.trim();
      cfg.clientEmail = document.getElementById('q-email').value.trim();
      cfg.clientPhone = document.getElementById('q-phone').value.trim();
      cfg.installAddress = document.getElementById('q-addr').value.trim();
      cfg.criteriaStatus = document.getElementById('q-criteria').value;
      cfg.notes = document.getElementById('q-notes').value.trim();

      updateAllViews();
    };

    document
      .querySelectorAll('.inspector input:not([type="file"]), .inspector select, .inspector textarea')
      .forEach(function (el) {
        el.addEventListener('input', syncAll);
        el.addEventListener('change', syncAll);
      });

    document.getElementById('inp-face-custom').addEventListener('input', function (ev) {
      cfg.faceColor = ev.target.value;
      updateAllViews();
    });
  }

  // Shareable Permalink Button
  const btnCopyLink = document.getElementById('btn-copy-project-link');
  if (btnCopyLink) {
    btnCopyLink.addEventListener('click', function () {
      const shareUrl = buildShareableProjectUrl();
      try {
        window.history.replaceState(null, '', shareUrl);
      } catch (_e) {}
      navigator.clipboard.writeText(shareUrl).then(function () {
        const orig = btnCopyLink.textContent;
        btnCopyLink.textContent = 'Link Copied';
        setTimeout(function () {
          btnCopyLink.textContent = orig;
        }, 1800);
      });
    });
  }

  // Reset Button
  document.getElementById('btn-reset-spec').addEventListener('click', function () {
    Object.assign(cfg, createDefaultConfig());
    try {
      localStorage.removeItem(DRAFT_KEY);
      window.history.replaceState(null, '', window.location.href.split('#')[0]);
    } catch (_e) {}
    photoCalibrator.loadSampleArchitecturalFacade();
    hydrateDomFromConfig();
    document.getElementById('dispatch-panel').hidden = true;
    document.getElementById('quote-form-msg').hidden = true;
    updateAllViews();
  });

  document.getElementById('btn-toggle-grid').addEventListener('click', function () {
    cfg.showGrid = !cfg.showGrid;
    updateAllViews();
  });

  document.getElementById('inp-logo-file').addEventListener('change', function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      cfg.logoDataUrl = String(e.target.result);
      photoCalibrator.syncLogoDataUrl(cfg.logoDataUrl);
      updateAllViews();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-clear-logo').addEventListener('click', function () {
    cfg.logoDataUrl = '';
    photoCalibrator.syncLogoDataUrl('');
    updateAllViews();
  });

  document.getElementById('btn-center-sign').addEventListener('click', function () {
    cfg.offsetXIn = 0;
    cfg.offsetYIn = 0;
    document.getElementById('inp-offset-x').value = '0';
    document.getElementById('inp-offset-y').value = '0';
    updateAllViews();
  });

  document.getElementById('btn-day-mode').addEventListener('click', function () {
    cfg.lightingView = 'day';
    updateAllViews();
  });
  document.getElementById('btn-night-mode').addEventListener('click', function () {
    cfg.lightingView = 'night';
    updateAllViews();
  });

  document.getElementById('inp-building-photo').addEventListener('change', function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (file) photoCalibrator.loadUserPhotoFile(file);
  });
  document.getElementById('btn-load-sample-photo').addEventListener('click', function () {
    photoCalibrator.loadSampleArchitecturalFacade();
  });
  document.getElementById('chk-show-ruler').addEventListener('change', function (ev) {
    photoCalibrator.setShowRuler(ev.target.checked);
  });
  function syncRefRuler() {
    const refIn = readFtInPair('inp-ref-ft', 'inp-ref-in');
    photoCalibrator.setRefInches(Math.max(6, refIn));
    scheduleDraftSave();
  }
  document.getElementById('inp-ref-ft').addEventListener('input', syncRefRuler);
  document.getElementById('inp-ref-in').addEventListener('input', syncRefRuler);

  function downloadPhotoProofPng() {
    const dataUrl = photoCalibrator.exportPngDataUrl();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${tenant.slug}-photo-scale-proof.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  document.getElementById('btn-export-photo-png').addEventListener('click', downloadPhotoProofPng);

  function downloadSubmittalSvg() {
    const svgContent = Cad.buildCompleteSubmittalSvg(cfg, latestEng, tenant);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (latestEng.line1Text || 'sign').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${tenant.slug}-submittal-${slug}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  document.getElementById('btn-download-cad-svg').addEventListener('click', downloadSubmittalSvg);
  document.getElementById('btn-sub-svg').addEventListener('click', downloadSubmittalSvg);

  function triggerPrintPdf() {
    updateAllViews();
    window.print();
  }
  document.getElementById('btn-print-submittal').addEventListener('click', triggerPrintPdf);
  document.getElementById('btn-sub-pdf').addEventListener('click', triggerPrintPdf);
  document.getElementById('btn-form-print-pdf').addEventListener('click', triggerPrintPdf);

  document.getElementById('btn-jump-submit').addEventListener('click', function () {
    activateInspectorTab('quote');
    document.getElementById('q-name').focus();
  });

  const intModal = document.getElementById('integration-modal');
  document.getElementById('btn-open-integration').addEventListener('click', function () {
    intModal.hidden = false;
  });
  document.getElementById('btn-close-integration').addEventListener('click', function () {
    intModal.hidden = true;
  });
  intModal.addEventListener('click', function (ev) {
    if (ev.target === intModal) intModal.hidden = true;
  });

  // ==========================================================================
  // PRODUCTION PACKET BUILDER + WEBHOOK + MULTI-CHANNEL DISPATCH
  // ==========================================================================

  function buildEstimatorPacketText(shareUrl, compactForUrl) {
    const e = latestEng;
    const liveUrl = shareUrl || buildShareableProjectUrl();

    if (compactForUrl) {
      return [
        `${tenant.shopName.toUpperCase()} — SIGN QUOTE & CAD SUBMITTAL`,
        `Open Interactive CAD & 11x17 Vector Drawing:`,
        liveUrl,
        ``,
        `CLIENT: ${cfg.clientName || 'N/A'} (${cfg.clientCompany || 'N/A'}) | ${cfg.clientEmail || 'N/A'} | ${cfg.clientPhone || 'N/A'}`,
        `SITE: ${cfg.installAddress || 'N/A'} (${cfg.criteriaStatus})`,
        `SYSTEM: ${e.systemLabel}`,
        `COPY: "${e.line1Text}" (${Cad.formatInchesOnly(e.l1H)})${
          e.line2Text ? ` / "${e.line2Text}" (${Cad.formatInchesOnly(e.l2H)})` : ''
        }`,
        `ENVELOPE: ${Cad.formatFtIn(e.overallWidthIn, true)} W x ${Cad.formatFtIn(
          e.overallHeightIn,
          true
        )} H (${e.signAreaSqFt.toFixed(1)} SF)`,
        e.isMonument
          ? `MONUMENT: Base ${Cad.formatFtIn(cfg.monBaseHeightIn)} | ${cfg.monFaces} | ${cfg.monAddress}`
          : `FASCIA: ${Cad.formatFtIn(e.fasciaW)}x${Cad.formatFtIn(e.fasciaH)} | AFF ${Cad.formatFtIn(
              e.affIn
            )} (${shortRiggingLabel(e.equipmentSpec)}) | ${cfg.mounting.toUpperCase()} on ${
              e.substrateSpec.label
            }`,
        e.isIlluminated
          ? `UL 48 ELEC: ${e.kelvinSpec.label} | ${e.estWatts}W (${e.class2Drivers60W}x 60W Class 2) | ${e.primaryAmps}A @ ${e.voltage}V`
          : `ELEC: Non-Illuminated (${cfg.returnDepthIn}" Plate)`,
        cfg.notes ? `NOTES: ${cfg.notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');
    }

    const lines = [
      `${tenant.shopName.toUpperCase()} — COMMERCIAL SIGN SPEC & SITE SURVEY PACKET`,
      `===================================================================`,
      `LIVE INTERACTIVE CAD & 11x17 VECTOR SUBMITTAL LINK (1-CLICK REOPEN):`,
      liveUrl,
      `===================================================================`,
      `1. CLIENT & INSTALL LOCATION`,
      `• Contact: ${cfg.clientName || 'N/A'} (${cfg.clientCompany || 'N/A'})`,
      `• Email / Phone: ${cfg.clientEmail || 'N/A'} | ${cfg.clientPhone || 'N/A'}`,
      `• Install Site Address: ${cfg.installAddress || 'N/A'}`,
      `• Permit / Landlord Criteria: ${cfg.criteriaStatus}`,
      ``,
      `2. EXACT DIMENSIONS & PLACEMENT`,
      `• Construction System: ${e.systemLabel}`,
      `• Line 1 Copy: "${e.line1Text}" — ${Cad.formatInchesOnly(e.l1H)} Letter Height (${e.fontMeta.label})`,
      `• Line 2 Copy: ${e.line2Text ? `"${e.line2Text}" — ${Cad.formatInchesOnly(e.l2H)} Height` : 'None'}`,
      `• Brand Logo Box: ${
        cfg.logoMode === 'none'
          ? 'None'
          : `${cfg.logoMode.toUpperCase()} (${cfg.logoWidthIn}" W x ${cfg.logoHeightIn}" H)`
      }`,
      `• Overall Sign Envelope: ${Cad.formatFtIn(e.overallWidthIn, true)} W x ${Cad.formatFtIn(
        e.overallHeightIn,
        true
      )} H (${e.signAreaSqFt.toFixed(1)} sq. ft.)`,
      e.isMonument
        ? `• Monument Base: ${Cad.formatFtIn(cfg.monBaseHeightIn)} H | Faces: ${cfg.monFaces.toUpperCase()} | Plaque: ${cfg.monAddress}`
        : `• Available Sign Band: ${Cad.formatFtIn(e.fasciaW)} W x ${Cad.formatFtIn(
            e.fasciaH
          )} H (${e.widthRatioPct.toFixed(1)}% Span) | Clearances T:${Cad.formatInchesOnly(
            e.topClearanceIn
          )} B:${Cad.formatInchesOnly(e.bottomClearanceIn)} L:${Cad.formatFtIn(
            e.leftClearanceIn
          )} R:${Cad.formatFtIn(e.rightClearanceIn)}`,
      ``,
      `3. WALL SUBSTRATE, MOUNTING & RIGGING`,
      `• Install Elevation (AFF): ${Cad.formatFtIn(e.affIn)} Above Grade -> ${e.equipmentSpec}`,
      `• Mounting Method: ${cfg.mounting.toUpperCase()}${
        e.usesRaceway ? ` (${e.racewayH}" H x ${e.racewayD}" D Raceway)` : ''
      } | Return Depth: ${cfg.returnDepthIn}" (${cfg.aluminumGauge} Alum) | Trim: ${cfg.trimCapSize}"`,
      `• Wall Substrate: ${e.substrateSpec.label} (${e.substrateSpec.anchorNote})`,
      `• Rear Wall Access: ${cfg.rearAccess} | Ground Access: ${cfg.obstruction}`,
      ``,
      `4. COLORS & UL 48 / NEC 600 ELECTRICAL`,
      `• Face Color: ${cfg.faceColor}${cfg.pmsNote ? ` (${cfg.pmsNote})` : ''} | Return: ${
        e.returnColorHex
      } | Trim: ${e.trimColorHex}`,
      e.isIlluminated
        ? `• LED & Power Load: ${e.kelvinSpec.label} | ~${e.estWatts}W (${e.class2Drivers60W}x 60W UL Class 2 Drivers) | ${e.primaryAmps}A @ ${e.voltage}V | ${cfg.powerStatus}`
        : `• Illumination: Non-Illuminated Dimensional`,
      cfg.notes ? `\n5. NOTES: ${cfg.notes}` : ''
    ];
    return lines.filter(Boolean).join('\n');
  }

  document.getElementById('btn-copy-spec-text').addEventListener('click', function () {
    const txt = buildEstimatorPacketText();
    navigator.clipboard.writeText(txt).then(function () {
      const msg = document.getElementById('quote-form-msg');
      msg.hidden = false;
      msg.style.color = 'var(--ok-ink)';
      msg.textContent = 'Full specification + live CAD link copied to clipboard.';
    });
  });

  document.getElementById('btn-copy-full-packet').addEventListener('click', function () {
    const txt = buildEstimatorPacketText();
    navigator.clipboard.writeText(txt).then(function () {
      const btn = document.getElementById('btn-copy-full-packet');
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(function () {
        btn.textContent = orig;
      }, 1600);
    });
  });

  document.getElementById('quote-intake-form').addEventListener('submit', async function (ev) {
    ev.preventDefault();
    const msg = document.getElementById('quote-form-msg');
    const dispatchPanel = document.getElementById('dispatch-panel');

    if (!cfg.clientName || !cfg.clientEmail || !cfg.installAddress) {
      msg.hidden = false;
      msg.style.color = 'var(--err-ink)';
      msg.textContent = 'Enter contact name, work email, and installation street address.';
      return;
    }

    const shareUrl = buildShareableProjectUrl();
    try {
      window.history.replaceState(null, '', shareUrl);
    } catch (_e) {}

    const subj = `Sign Quote & CAD Spec: ${cfg.clientCompany || latestEng.line1Text} (${Cad.formatFtIn(
      latestEng.overallWidthIn,
      true
    )} ${latestEng.systemLabel})`;
    const compactBody = buildEstimatorPacketText(shareUrl, true);
    const fullBody = buildEstimatorPacketText(shareUrl, false);

    // Populate zero-fail multi-channel web & native compose links
    const encTo = encodeURIComponent(tenant.estimatorEmail);
    const encSub = encodeURIComponent(subj);
    const encCompact = encodeURIComponent(compactBody);

    document.getElementById(
      'lnk-dispatch-gmail'
    ).href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSub}&body=${encCompact}`;
    document.getElementById(
      'lnk-dispatch-outlook'
    ).href = `https://outlook.office.com/mail/deeplink/compose?to=${encTo}&subject=${encSub}&body=${encCompact}`;
    document.getElementById(
      'lnk-dispatch-mailto'
    ).href = `mailto:${tenant.estimatorEmail}?subject=${encSub}&body=${encCompact}`;

    if (document.getElementById('chk-auto-download').checked) {
      downloadSubmittalSvg();
      if (photoCalibrator.state && photoCalibrator.state.isCustomUserPhoto) {
        setTimeout(downloadPhotoProofPng, 350);
      }
    }

    // Optional Direct HTTPS Webhook POST when configured for live production domain
    if (tenant.intakeEndpoint) {
      try {
        msg.hidden = false;
        msg.style.color = 'var(--crouwel)';
        msg.textContent = 'Transmitting submittal packet to estimating server...';
        const res = await fetch(tenant.intakeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            shop: tenant.slug,
            subject: subj,
            liveCadUrl: shareUrl,
            client: {
              name: cfg.clientName,
              company: cfg.clientCompany,
              email: cfg.clientEmail,
              phone: cfg.clientPhone,
              address: cfg.installAddress
            },
            summaryText: fullBody,
            submittalSvg: Cad.buildCompleteSubmittalSvg(cfg, latestEng, tenant)
          })
        });
        if (res.ok) {
          msg.style.color = 'var(--ok-ink)';
          msg.textContent = `Submittal delivered directly to ${tenant.shopName} (${tenant.estimatorEmail})!`;
          dispatchPanel.hidden = false;
          return;
        }
      } catch (_err) {}
    }

    dispatchPanel.hidden = false;
    msg.hidden = false;
    msg.style.color = 'var(--ok-ink)';
    msg.textContent =
      '11"×17" Vector .SVG & Live CAD Re-Open Link prepared — click your email channel below to send.';
  });

  bindInputs();
  restoreInitialState();
  updateAllViews();
})();
