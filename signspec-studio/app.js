/* ==========================================================================
   SignSpec Studio — Main Application Controller
   ========================================================================== */

(function () {
  'use strict';

  const tenant = window.getActiveSignTenant();
  const Cad = window.SignSpecCad;

  // Apply White-Label Tenant Branding
  document.documentElement.style.setProperty('--brand', tenant.brandAccent);
  document.title = `${tenant.shopName} — SignSpec™ UL 48 CAD Elevation, Photo Scale & Quote Module`;

  const elLogoSlot = document.getElementById('tenant-logo-slot');
  const elShopName = document.getElementById('tenant-shop-name');
  const elLicensePill = document.getElementById('tenant-license-pill');
  const elSubMeta = document.getElementById('tenant-sub-meta');
  const elSnipSub = document.getElementById('snippet-subdomain');
  const elSnipIframe = document.getElementById('snippet-iframe');

  if (elLogoSlot) elLogoSlot.innerHTML = tenant.logoSvg;
  if (elShopName) elShopName.textContent = tenant.shopName;
  if (elLicensePill) elLicensePill.textContent = tenant.licenseBadge;
  if (elSubMeta) {
    elSubMeta.textContent = `${tenant.cityState} · Standalone Sign CAD & Estimator Module (${tenant.subdomainPreview})`;
  }
  if (elSnipSub) elSnipSub.textContent = `https://${tenant.subdomainPreview}`;
  if (elSnipIframe) {
    elSnipIframe.textContent = `<iframe src="https://${tenant.subdomainPreview}" style="width:100%;min-height:860px;border:0;border-radius:10px;" loading="lazy"></iframe>`;
  }

  // Application State
  const cfg = {
    viewMode: 'dual', // dual | front | photo | submittal
    inspectorTab: 'type', // type | dims | wall | elec | quote
    system: 'frontlit',
    line1: 'APEX MEDICAL',
    line2Enabled: true,
    line2: 'URGENT CARE & IMAGING',
    uppercaseOnly: true,
    fontId: 'sans_bold',
    tracking: 'normal',
    logoMode: 'left', // none | left | above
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
    widthMode: 'auto', // auto | locked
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

    lightingView: 'day', // day | night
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

  let latestEng = Cad.solveSignEngineering(cfg);

  // Initialize Photo Calibrator
  const photoCanvas = document.getElementById('photo-calibrator-canvas');
  const photoCalibrator = window.createSignPhotoCalibrator(photoCanvas);

  // Build Acrylic Pigment Swatch Buttons
  const swatchContainer = document.getElementById('face-swatches');
  function renderSwatches() {
    if (!swatchContainer) return;
    swatchContainer.innerHTML = Cad.ACRYLIC_SWATCHES.map(function (sw) {
      const active = cfg.faceColor.toUpperCase() === sw.hex.toUpperCase();
      return `<button type="button" class="swatch-btn ${
        active ? 'is-active' : ''
      }" data-swatch-hex="${sw.hex}" data-swatch-name="${sw.name}" title="${
        sw.name
      }" style="background:${sw.hex};"></button>`;
    }).join('');
  }

  function updateConditionalVisibility() {
    const isMon = cfg.system === 'monument';
    const isNonLit = cfg.system === 'dimensional';
    const hasLogo = cfg.logoMode !== 'none';
    const usesRw = !isMon && cfg.system !== 'pushthru' && (cfg.mounting === 'raceway' || cfg.mounting === 'raceway_backer');

    document.getElementById('storefront-dims-block').hidden = isMon;
    document.getElementById('monument-dims-block').hidden = !isMon;
    document.getElementById('width-mode-card').hidden = isMon;
    document.getElementById('fascia-offset-card').hidden = isMon;
    document.getElementById('locked-width-card').hidden = cfg.widthMode !== 'locked' || isMon;
    document.getElementById('logo-upload-controls').style.display = hasLogo ? 'flex' : 'none';
    document.getElementById('inp-line2').disabled = !cfg.line2Enabled;
    document.getElementById('inp-l2-h').disabled = !cfg.line2Enabled;
    document.getElementById('ul-electrical-block').hidden = isNonLit;
    document.getElementById('raceway-dims-row').style.display = usesRw ? 'grid' : 'none';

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

  function updateAllViews() {
    updateConditionalVisibility();
    renderSwatches();
    latestEng = Cad.solveSignEngineering(cfg);
    const e = latestEng;

    // Top Telemetry Chips
    document.getElementById('chip-overall-dim').textContent = `SIGN: ${Cad.formatFtIn(
      e.overallWidthIn,
      true
    )} × ${Cad.formatFtIn(e.overallHeightIn, true)}`;
    document.getElementById('chip-sq-ft').textContent = `${e.signAreaSqFt.toFixed(1)} sq. ft.`;
    document.getElementById('chip-rigging').textContent = e.equipmentSpec.split('(')[0].trim();

    // Bottom 4 Cards
    document.getElementById('t-area').textContent = `${e.signAreaSqFt.toFixed(1)} sq. ft.`;
    document.getElementById('t-ratio').textContent = e.isMonument
      ? `${cfg.monFaces === 'double' ? 'Double-Sided' : 'Single-Sided'} Ground Monument`
      : `${e.widthRatioPct.toFixed(1)}% width · ${e.areaRatioPct.toFixed(1)}% fascia area`;

    document.getElementById('t-clearances').textContent = e.isMonument
      ? `Base ${Cad.formatFtIn(cfg.monBaseHeightIn)}`
      : `T ${Cad.formatInchesOnly(e.topClearanceIn)} · B ${Cad.formatInchesOnly(e.bottomClearanceIn)}`;
    document.getElementById('t-side-clear').textContent = e.isMonument
      ? 'Concrete Pier Footing Required'
      : `L ${Cad.formatFtIn(e.leftClearanceIn)} · R ${Cad.formatFtIn(e.rightClearanceIn)}`;

    document.getElementById('t-elec').textContent = e.isIlluminated
      ? `${e.estWatts}W · ${e.class2Drivers60W}× 60W Class 2`
      : 'Non-Illuminated';
    document.getElementById('t-amps').textContent = e.isIlluminated
      ? `${e.primaryAmps}A @ ${e.voltage}V · NEC 600.6 Disc.`
      : 'No electrical circuit required';

    document.getElementById('t-legibility').textContent = `${e.optReadFt} ft (${e.readSeconds.toFixed(
      1
    )}s @ ${cfg.speedMph} mph)`;
    document.getElementById('t-stroke').textContent = `Est. stroke: ${e.effectiveStrokeIn.toFixed(
      2
    )}" (${e.effectiveStrokeIn >= 1.25 || !e.isIlluminated ? 'UL LED OK' : 'Narrow'})`;

    // Warnings Stack
    const warnBox = document.getElementById('warnings-container');
    if (e.warnings.length === 0) {
      warnBox.innerHTML = `<div class="eng-alert ok"><strong>PASS · Pre-Permit Engineering Check:</strong> Clearances, LED stroke width, UL Class 2 loading, and mounting access are all compliant.</div>`;
    } else {
      warnBox.innerHTML = e.warnings
        .map(function (w) {
          return `<div class="eng-alert ${w.level}">${w.text}</div>`;
        })
        .join('');
    }

    // Lighting buttons state
    const isNight = cfg.lightingView === 'night';
    document.getElementById('btn-day-mode').classList.toggle('btn-brand', !isNight);
    document.getElementById('btn-night-mode').classList.toggle('btn-brand', isNight);

    // View Routing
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
      document.getElementById('front-svg-holder').innerHTML = Cad.renderFrontElevationSvg(cfg, e);
      if (cfg.viewMode === 'dual') {
        document.getElementById('side-svg-holder').innerHTML = Cad.renderSideSectionSvg(cfg, e);
      }
      bindDirectSvgDrag();
    } else if (cfg.viewMode === 'photo') {
      photoCalibrator.setNightSimulation(isNight);
      photoCalibrator.render(cfg, e);
    } else if (cfg.viewMode === 'submittal') {
      const sheetSvg = Cad.buildCompleteSubmittalSvg(cfg, e, tenant);
      document.getElementById('submittal-sheet-holder').innerHTML = sheetSvg;
    }

    // Keep print-only ANSI B sheet synchronized at all times
    document.getElementById('print-only-submittal').innerHTML = Cad.buildCompleteSubmittalSvg(
      cfg,
      e,
      tenant
    );
  }

  // Direct Drag-to-Position Sign on 2D Front Elevation SVG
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

  // Helper to read Ft + In inputs
  function readFtInPair(ftId, inId) {
    const ft = parseFloat(document.getElementById(ftId).value || '0') || 0;
    const inch = parseFloat(document.getElementById(inId).value || '0') || 0;
    return Math.max(0, ft * 12 + inch);
  }

  // Wire Top View Switcher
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

  // Wire Inspector Category Tabs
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

  // Wire Sign System Choices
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

  // Wire Swatch Clicks
  if (swatchContainer) {
    swatchContainer.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-swatch-hex]');
      if (!btn) return;
      cfg.faceColor = btn.getAttribute('data-swatch-hex');
      document.getElementById('inp-face-custom').value = cfg.faceColor;
      updateAllViews();
    });
  }

  // Bind All Form Inputs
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

  // Logo Upload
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

  // Day / Night Toggle
  document.getElementById('btn-day-mode').addEventListener('click', function () {
    cfg.lightingView = 'day';
    updateAllViews();
  });
  document.getElementById('btn-night-mode').addEventListener('click', function () {
    cfg.lightingView = 'night';
    updateAllViews();
  });

  // Photo Calibrator Controls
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
  }
  document.getElementById('inp-ref-ft').addEventListener('input', syncRefRuler);
  document.getElementById('inp-ref-in').addEventListener('input', syncRefRuler);

  document.getElementById('btn-export-photo-png').addEventListener('click', function () {
    const dataUrl = photoCalibrator.exportPngDataUrl();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `storefront-scaled-proof-${Date.now()}.png`;
    a.click();
  });

  // Vector CAD .SVG Download & 11x17 PDF Print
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

  // Integration Modal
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

  // Build Complete Estimator Intake Summary Text
  function buildEstimatorPacketText() {
    const e = latestEng;
    const lines = [
      `${tenant.shopName.toUpperCase()} — COMMERCIAL SIGN SPEC & SITE SURVEY PACKET`,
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
      msg.style.color = 'var(--ok-text)';
      msg.textContent = 'Specification summary copied to clipboard!';
    });
  });

  document.getElementById('quote-intake-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    const msg = document.getElementById('quote-form-msg');
    if (!cfg.clientName || !cfg.clientEmail || !cfg.installAddress) {
      msg.hidden = false;
      msg.style.color = 'var(--err-text)';
      msg.textContent = 'Please enter contact name, work email, and installation street address.';
      return;
    }

    const body = buildEstimatorPacketText();
    const subj = `Sign Quote & Submittal Spec: ${
      cfg.clientCompany || latestEng.line1Text
    } (${Cad.formatFtIn(latestEng.overallWidthIn, true)} ${latestEng.systemLabel})`;
    const mailto = `mailto:${tenant.estimatorEmail}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(body)}`;

    msg.hidden = false;
    msg.style.color = 'var(--ok-text)';
    msg.textContent = `Opening email to ${tenant.estimatorEmail} with full specification packet... (Tip: attach your downloaded .SVG or PDF Submittal Sheet!)`;
    window.location.href = mailto;
  });

  bindInputs();
  updateAllViews();
})();
