(function () {
  'use strict';

  const tenant = window.getActiveSignTenant();
  const Cad = window.SignSpecCad;
  const DRAFT_KEY = `signspec_draft_v5_${tenant.slug}`;
  const IDB_NAME = 'SignSpecMediaDB';
  const IDB_STORE = 'assets';
  const IDB_LOGO_KEY = `logo_${tenant.slug}`;
  const IDB_PHOTO_KEY = `photo_${tenant.slug}`;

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

  // ==========================================================================
  // INDEXED-DB MEDIA PERSISTENCE (PRESERVES UPLOADED PHOTO & LOGO ON REFRESH)
  // ==========================================================================

  function openMediaDb() {
    return new Promise(function (resolve) {
      if (typeof indexedDB === 'undefined') {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (ev) {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = function (ev) {
          resolve(ev.target.result);
        };
        req.onerror = function () {
          resolve(null);
        };
      } catch (_e) {
        resolve(null);
      }
    });
  }

  function idbSetAsset(key, val) {
    openMediaDb().then(function (db) {
      if (!db) return;
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        if (val) tx.objectStore(IDB_STORE).put(val, key);
        else tx.objectStore(IDB_STORE).delete(key);
      } catch (_e) {}
    });
  }

  function idbGetAsset(key) {
    return openMediaDb().then(function (db) {
      if (!db) return '';
      return new Promise(function (resolve) {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = function () {
            resolve(req.result || '');
          };
          req.onerror = function () {
            resolve('');
          };
        } catch (_e) {
          resolve('');
        }
      });
    });
  }

  function createDefaultConfig() {
    const pricingEnabled =
      !tenant.pricing || tenant.pricing.enabledByDefault !== false;
    return {
      viewMode: 'dual',
      inspectorTab: 'type',
      showGrid: true,
      showBudget: pricingEnabled,
      warningsExpanded: false,

      system: 'frontlit',
      line1: 'APEX MEDICAL',
      line2Enabled: true,
      line2: 'URGENT CARE & IMAGING',
      uppercaseOnly: true,
      fontId: 'sans_bold',
      tracking: 'normal',
      logoMode: 'left',
      logoShape: 'rect',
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
      monFooting: 'pier',
      monWind: 'standard',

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
      line2SameColor: true,
      line2Color: '#F8FAFC',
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
    if (cfg.viewMode === 'submittal') {
      renderSubmittalSheetsDom();
    }
    scheduleDraftSave();
  });

  // ==========================================================================
  // COMPACT URL-SAFE PROJECT PERMALINK (#spec=...) & LOCALSTORAGE AUTO-SAVE
  // ==========================================================================

  const CODEC_MAP = [
    ['s', 'system'],
    ['bg', 'showBudget'],
    ['l1', 'line1'],
    ['l2e', 'line2Enabled'],
    ['l2', 'line2'],
    ['uc', 'uppercaseOnly'],
    ['fn', 'fontId'],
    ['tr', 'tracking'],
    ['lm', 'logoMode'],
    ['ls', 'logoShape'],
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
    ['mft', 'monFooting'],
    ['mwn', 'monWind'],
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
    ['l2s', 'line2SameColor'],
    ['l2c', 'line2Color'],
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
    document.getElementById('sel-logo-shape').value = cfg.logoShape || 'rect';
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
    document.getElementById('sel-mon-footing').value = cfg.monFooting || 'pier';
    document.getElementById('sel-mon-wind').value = cfg.monWind || 'standard';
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
    document.getElementById('chk-l2-same-color').checked = cfg.line2SameColor !== false;
    document.getElementById('inp-l2-custom').value = cfg.line2Color || '#F8FAFC';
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
    document.getElementById('inp-photo-tilt').value = String(cal.td || 0);
    document.getElementById('inp-photo-persp').value = String(cal.pp || 100);
  }

  function restoreInitialState() {
    let loadedFromUrl = false;
    const hash = window.location.hash || '';
    if (hash.indexOf('#spec=') === 0) {
      try {
        const raw = fromBase64Url(hash.slice(6));
        if (applyCompactSnapshot(JSON.parse(raw))) {
          hydrateDomFromConfig();
          loadedFromUrl = true;
        }
      } catch (_e) {}
    }

    let savedSnap = null;
    if (!loadedFromUrl) {
      try {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (saved) {
          savedSnap = JSON.parse(saved);
          if (applyCompactSnapshot(savedSnap)) {
            hydrateDomFromConfig();
          }
        }
      } catch (_e) {}
    }

    // Restore uploaded custom Logo & Building Photo from IndexedDB across F5 refreshes
    if (!loadedFromUrl) {
      idbGetAsset(IDB_LOGO_KEY).then(function (logoUrl) {
        if (logoUrl) {
          cfg.logoDataUrl = logoUrl;
          photoCalibrator.syncLogoDataUrl(logoUrl);
          updateAllViews();
        }
      });
      idbGetAsset(IDB_PHOTO_KEY).then(function (photoUrl) {
        if (photoUrl) {
          photoCalibrator.restoreCustomPhotoDataUrl(photoUrl, savedSnap && savedSnap.cal);
        }
      });
    }
  }

  const swatchContainer = document.getElementById('face-swatches');
  const l2SwatchContainer = document.getElementById('l2-swatches');

  function renderSwatches() {
    if (swatchContainer) {
      swatchContainer.innerHTML = Cad.ACRYLIC_SWATCHES.map(function (sw) {
        const active = cfg.faceColor.toUpperCase() === sw.hex.toUpperCase();
        return `<button type="button" class="swatch-btn ${
          active ? 'is-active' : ''
        }" data-swatch-hex="${sw.hex}" title="${sw.name}" aria-label="Line 1 ${
          sw.name
        }" style="background:${sw.hex};"></button>`;
      }).join('');
    }
    if (l2SwatchContainer) {
      l2SwatchContainer.innerHTML = Cad.ACRYLIC_SWATCHES.map(function (sw) {
        const active = (cfg.line2Color || '').toUpperCase() === sw.hex.toUpperCase();
        return `<button type="button" class="swatch-btn ${
          active ? 'is-active' : ''
        }" data-l2-swatch-hex="${sw.hex}" title="${sw.name}" aria-label="Line 2 ${
          sw.name
        }" style="background:${sw.hex};"></button>`;
      }).join('');
    }
  }

  function updateConditionalVisibility() {
    const isMon = cfg.system === 'monument';
    const isNonLit = cfg.system === 'dimensional';
    const isPushThru = cfg.system === 'pushthru';
    const hasLogo = cfg.logoMode !== 'none';

    // Filter Raceway options out when Non-Illuminated Dimensional Plate is selected
    const mountSel = document.getElementById('sel-mounting');
    Array.prototype.forEach.call(mountSel.options, function (opt) {
      if (opt.value === 'raceway' || opt.value === 'raceway_backer') {
        opt.disabled = isNonLit || isPushThru;
      }
    });
    if ((isNonLit || isPushThru) && (cfg.mounting === 'raceway' || cfg.mounting === 'raceway_backer')) {
      cfg.mounting = isPushThru ? 'backer' : 'flush';
      mountSel.value = cfg.mounting;
    }

    const usesRw =
      !isMon &&
      !isPushThru &&
      !isNonLit &&
      (cfg.mounting === 'raceway' || cfg.mounting === 'raceway_backer');

    document.getElementById('storefront-dims-block').hidden = isMon;
    document.getElementById('monument-dims-block').hidden = !isMon;
    document.getElementById('width-mode-card').hidden = isMon;
    document.getElementById('fascia-offset-card').hidden = isMon;
    document.getElementById('locked-width-card').hidden = cfg.widthMode !== 'locked' || isMon;

    // Context-aware Mount Tab (hides wall/trim fields when Monument, Dimensional, or Push-Thru active)
    document.getElementById('wall-mount-only-block').hidden = isMon;
    document.getElementById('monument-mount-block').hidden = !isMon;
    document.getElementById('row-trim-size').hidden = isNonLit || isPushThru || cfg.system === 'halo';
    document.getElementById('row-standoff').hidden = isPushThru;
    document.getElementById('raceway-dims-row').hidden = !usesRw;
    document.getElementById('row-backer-pad').hidden =
      !isPushThru && cfg.mounting !== 'backer' && cfg.mounting !== 'raceway_backer';

    document.getElementById('logo-upload-controls').style.display = hasLogo ? 'flex' : 'none';
    document.getElementById('inp-line2').disabled = !cfg.line2Enabled;
    document.getElementById('inp-l2-h').disabled = !cfg.line2Enabled;
    document.getElementById('line2-color-section').hidden = !cfg.line2Enabled;
    document.getElementById('l2-color-controls').hidden = cfg.line2SameColor !== false;
    document.getElementById('ul-electrical-block').hidden = isNonLit;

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
        : isPushThru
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

  function buildTwoSheetSubmittalHtml() {
    const sheet1 = Cad.buildCompleteSubmittalSvg(cfg, latestEng, tenant);
    const photoUrl = photoCalibrator.state && photoCalibrator.state.hasImage
      ? photoCalibrator.exportPngDataUrl(true)
      : '';
    const sheet2 = Cad.buildPhotoSubmittalSheetSvg(
      cfg,
      latestEng,
      tenant,
      photoUrl,
      photoCalibrator.getCalibrationSnapshot()
    );
    return {
      sheet1,
      sheet2,
      combinedPreviewHtml: `<div class="submittal-sheet-frame">${sheet1}</div><div class="submittal-sheet-frame">${sheet2}</div>`,
      combinedPrintHtml: `<div class="print-sheet-page">${sheet1}</div><div class="print-sheet-page">${sheet2}</div>`
    };
  }

  function renderSubmittalSheetsDom() {
    const sheets = buildTwoSheetSubmittalHtml();
    if (cfg.viewMode === 'submittal') {
      document.getElementById('submittal-sheet-holder').innerHTML = sheets.combinedPreviewHtml;
    }
    document.getElementById('print-only-submittal').innerHTML = sheets.combinedPrintHtml;
  }

  function updateTelemetryAndGateDom(e) {
    const budget = Cad.solveBudgetEstimate(cfg, e, tenant);
    const teleStrip = document.querySelector('.telemetry-strip');
    const budgetCell = document.getElementById('tele-budget-cell');
    const budgetBtn = document.getElementById('btn-toggle-budget');

    if (budgetCell && teleStrip) {
      budgetCell.hidden = !cfg.showBudget;
      teleStrip.classList.toggle('no-budget', !cfg.showBudget);
      document.getElementById('t-budget').textContent = budget.formattedRange;
    }
    if (budgetBtn) {
      budgetBtn.textContent = cfg.showBudget ? 'Budget: On' : 'Budget: Off';
      budgetBtn.setAttribute('aria-pressed', cfg.showBudget ? 'true' : 'false');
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
      ? cfg.monFooting === 'pad'
        ? 'Existing Concrete Pad'
        : '36"-42" Concrete Pier'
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
    const drawer = document.getElementById('warnings-drawer');
    const gateCell = document.getElementById('tele-gate-cell');
    const gateVal = document.getElementById('t-gate-val');
    gateCell.classList.remove('is-warn', 'is-danger');

    if (e.warnings.length === 0) {
      cfg.warningsExpanded = false;
      drawer.hidden = true;
      warnBox.innerHTML =
        '<span class="gate-indicator ok">UL / LEASE PASS</span>' +
        '<span class="gate-detail-text">Clearances, glyph stroke width, UL Class 2 loading, and wall access compliant.</span>';
      gateVal.textContent = 'PASS · COMPLIANT';
    } else {
      const hasDanger = e.warnings.some(function (w) {
        return w.level === 'danger';
      });
      const badgeCls = hasDanger ? 'danger' : 'warn';
      const badgeTxt = hasDanger ? 'ACTION REQUIRED' : 'REVIEW NOTE';
      const firstText = e.warnings[0].text;
      const btnText = cfg.warningsExpanded
        ? `Hide (${e.warnings.length}) ▴`
        : `Details (${e.warnings.length}) ▾`;

      warnBox.innerHTML =
        `<span class="gate-indicator ${badgeCls}">${badgeTxt}</span>` +
        `<span class="gate-detail-text">${firstText}</span>` +
        `<button type="button" class="gate-expand-btn" id="btn-toggle-warnings" aria-expanded="${
          cfg.warningsExpanded ? 'true' : 'false'
        }">${btnText}</button>`;

      drawer.innerHTML = e.warnings
        .map(function (w) {
          return `<div class="warnings-drawer-item ${w.level}"><strong>${
            w.level === 'danger' ? 'CRITICAL:' : 'ADVISORY:'
          }</strong> ${w.text}</div>`;
        })
        .join('');
      drawer.hidden = !cfg.warningsExpanded;

      gateCell.classList.add(hasDanger ? 'is-danger' : 'is-warn');
      gateVal.textContent = hasDanger
        ? `CHECK (${e.warnings.length}) · FIX SPEC`
        : `REVIEW (${e.warnings.length}) · ADVISORY`;
    }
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

    updateTelemetryAndGateDom(e);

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

    // Always keep offscreen photo calibrator synchronized for Sheet A-102 PDF/Dossier
    photoCalibrator.setNightSimulation(isNight);
    photoCalibrator.render(cfg, e);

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
    }

    renderSubmittalSheetsDom();
    scheduleDraftSave();
  }

  // Delegated Toggle for Expandable Warnings Drawer
  document.getElementById('warnings-container').addEventListener('click', function (ev) {
    if (ev.target.closest('#btn-toggle-warnings') || latestEng.warnings.length > 0) {
      if (latestEng.warnings.length === 0) return;
      cfg.warningsExpanded = !cfg.warningsExpanded;
      updateTelemetryAndGateDom(latestEng);
    }
  });

  // ==========================================================================
  // PERSISTENT 60FPS SVG DRAG-TO-POSITION ON VIEW A (NEVER DROPS POINTER CAPTURE!)
  // ==========================================================================

  (function initPersistentViewADrag() {
    const holder = document.getElementById('front-svg-holder');
    const drag = {
      active: false,
      pointerId: null,
      startClientX: 0,
      startClientY: 0,
      startOffX: 0,
      startOffY: 0,
      pxPerIn: 1,
      svgUnitsPerScreenPx: 1
    };

    holder.addEventListener('pointerdown', function (ev) {
      if (drag.active || latestEng.isMonument) return;
      const signGrp = ev.target.closest('#cad-draggable-sign');
      const svgEl = holder.querySelector('svg');
      if (!signGrp || !svgEl) return;

      const rect = svgEl.getBoundingClientRect();
      drag.active = true;
      drag.pointerId = ev.pointerId;
      drag.startClientX = ev.clientX;
      drag.startClientY = ev.clientY;
      drag.startOffX = cfg.offsetXIn;
      drag.startOffY = cfg.offsetYIn;
      drag.pxPerIn = parseFloat(signGrp.getAttribute('data-px-per-in') || '1') || 1;
      drag.svgUnitsPerScreenPx = 760 / Math.max(1, rect.width);

      // Capture on the permanent outer holder so innerHTML updates never lose pointer capture!
      holder.setPointerCapture(ev.pointerId);
      ev.preventDefault();
    });

    holder.addEventListener('pointermove', function (ev) {
      if (!drag.active || ev.pointerId !== drag.pointerId) return;
      const dxIn = ((ev.clientX - drag.startClientX) * drag.svgUnitsPerScreenPx) / drag.pxPerIn;
      const dyIn = ((ev.clientY - drag.startClientY) * drag.svgUnitsPerScreenPx) / drag.pxPerIn;

      const nextX = Math.round((drag.startOffX + dxIn) * 2) / 2;
      const nextY = Math.round((drag.startOffY + dyIn) * 2) / 2;
      if (nextX === cfg.offsetXIn && nextY === cfg.offsetYIn) return;

      cfg.offsetXIn = nextX;
      cfg.offsetYIn = nextY;
      document.getElementById('inp-offset-x').value = String(cfg.offsetXIn);
      document.getElementById('inp-offset-y').value = String(cfg.offsetYIn);

      latestEng = Cad.solveSignEngineering(cfg);
      holder.innerHTML = Cad.renderFrontElevationSvg(cfg, latestEng, { showGrid: cfg.showGrid });
      updateTelemetryAndGateDom(latestEng);
    });

    function endDrag(ev) {
      if (!drag.active || (ev && ev.pointerId !== drag.pointerId)) return;
      drag.active = false;
      drag.pointerId = null;
      updateAllViews();
    }

    holder.addEventListener('pointerup', endDrag);
    holder.addEventListener('pointercancel', endDrag);
  })();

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

  if (l2SwatchContainer) {
    l2SwatchContainer.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-l2-swatch-hex]');
      if (!btn) return;
      cfg.line2Color = btn.getAttribute('data-l2-swatch-hex');
      cfg.line2SameColor = false;
      document.getElementById('chk-l2-same-color').checked = false;
      document.getElementById('inp-l2-custom').value = cfg.line2Color;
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
      cfg.logoShape = document.getElementById('sel-logo-shape').value;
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
      cfg.monFooting = document.getElementById('sel-mon-footing').value;
      cfg.monWind = document.getElementById('sel-mon-wind').value;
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

      cfg.line2SameColor = document.getElementById('chk-l2-same-color').checked;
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

    document.getElementById('inp-l2-custom').addEventListener('input', function (ev) {
      cfg.line2Color = ev.target.value;
      cfg.line2SameColor = false;
      document.getElementById('chk-l2-same-color').checked = false;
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

  // Budget Toggle Button
  document.getElementById('btn-toggle-budget').addEventListener('click', function () {
    cfg.showBudget = !cfg.showBudget;
    updateAllViews();
  });

  // Reset Button (Clears localStorage + IndexedDB + URL Hash)
  document.getElementById('btn-reset-spec').addEventListener('click', function () {
    Object.assign(cfg, createDefaultConfig());
    try {
      localStorage.removeItem(DRAFT_KEY);
      window.history.replaceState(null, '', window.location.href.split('#')[0]);
    } catch (_e) {}
    idbSetAsset(IDB_LOGO_KEY, '');
    idbSetAsset(IDB_PHOTO_KEY, '');
    photoCalibrator.syncLogoDataUrl('');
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

  // Logo Upload (Persisted in IndexedDB!)
  document.getElementById('inp-logo-file').addEventListener('change', function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      cfg.logoDataUrl = String(e.target.result);
      idbSetAsset(IDB_LOGO_KEY, cfg.logoDataUrl);
      photoCalibrator.syncLogoDataUrl(cfg.logoDataUrl);
      updateAllViews();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-clear-logo').addEventListener('click', function () {
    cfg.logoDataUrl = '';
    idbSetAsset(IDB_LOGO_KEY, '');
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

  // Building Photo Upload (Persisted in IndexedDB!) & Perspective Controls
  document.getElementById('inp-building-photo').addEventListener('change', function (ev) {
    const file = ev.target.files && ev.target.files[0];
    if (file) {
      photoCalibrator.loadUserPhotoFile(file, function (normJpegUrl) {
        idbSetAsset(IDB_PHOTO_KEY, normJpegUrl);
        renderSubmittalSheetsDom();
      });
    }
  });
  document.getElementById('btn-load-sample-photo').addEventListener('click', function () {
    idbSetAsset(IDB_PHOTO_KEY, '');
    document.getElementById('inp-photo-tilt').value = '0';
    document.getElementById('inp-photo-persp').value = '100';
    photoCalibrator.loadSampleArchitecturalFacade();
  });
  document.getElementById('chk-show-ruler').addEventListener('change', function (ev) {
    photoCalibrator.setShowRuler(ev.target.checked);
  });

  function syncRefRuler() {
    const refIn = readFtInPair('inp-ref-ft', 'inp-ref-in');
    photoCalibrator.setRefInches(Math.max(6, refIn));
    renderSubmittalSheetsDom();
    scheduleDraftSave();
  }
  document.getElementById('inp-ref-ft').addEventListener('input', syncRefRuler);
  document.getElementById('inp-ref-in').addEventListener('input', syncRefRuler);

  function syncPhotoPerspective() {
    const tilt = parseFloat(document.getElementById('inp-photo-tilt').value || '0') || 0;
    const persp = parseFloat(document.getElementById('inp-photo-persp').value || '100') || 100;
    photoCalibrator.setPerspective(tilt, persp);
    renderSubmittalSheetsDom();
    scheduleDraftSave();
  }
  document.getElementById('inp-photo-tilt').addEventListener('input', syncPhotoPerspective);
  document.getElementById('inp-photo-persp').addEventListener('input', syncPhotoPerspective);
  document.getElementById('btn-photo-flat').addEventListener('click', function () {
    document.getElementById('inp-photo-tilt').value = '0';
    document.getElementById('inp-photo-persp').value = '100';
    syncPhotoPerspective();
  });

  function downloadPhotoProofPng() {
    const dataUrl = photoCalibrator.exportPngDataUrl(false);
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
    a.download = `${tenant.slug}-sheet-A101-${slug}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  // Self-Contained 2-Sheet Submittal Dossier (.HTML bundling CAD + Photo + Logo!)
  function downloadCompleteDossierHtml() {
    const shareUrl = buildShareableProjectUrl();
    const sheets = buildTwoSheetSubmittalHtml();
    const htmlContent = Cad.buildStandaloneDossierHtml(
      cfg,
      latestEng,
      tenant,
      sheets.sheet1,
      sheets.sheet2,
      shareUrl
    );
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (cfg.clientCompany || latestEng.line1Text || 'sign')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${tenant.slug}-submittal-dossier-${slug}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  document.getElementById('btn-download-cad-svg').addEventListener('click', downloadSubmittalSvg);
  document.getElementById('btn-sub-svg').addEventListener('click', downloadSubmittalSvg);
  document.getElementById('btn-download-dossier').addEventListener('click', downloadCompleteDossierHtml);
  document.getElementById('btn-sub-dossier').addEventListener('click', downloadCompleteDossierHtml);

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
    const budget = Cad.solveBudgetEstimate(cfg, e, tenant);
    const liveUrl = shareUrl || buildShareableProjectUrl();
    const hasCustomFiles =
      Boolean(cfg.logoDataUrl) ||
      Boolean(photoCalibrator.state && photoCalibrator.state.isCustomUserPhoto);

    if (compactForUrl) {
      return [
        `${tenant.shopName.toUpperCase()} — SIGN QUOTE & CAD SUBMITTAL`,
        `Open Interactive CAD & 11x17 Vector Drawing:`,
        liveUrl,
        ``,
        `CLIENT: ${cfg.clientName || 'N/A'} (${cfg.clientCompany || 'N/A'}) | ${cfg.clientEmail || 'N/A'} | ${cfg.clientPhone || 'N/A'}`,
        `SITE: ${cfg.installAddress || 'N/A'} (${cfg.criteriaStatus})`,
        `SYSTEM: ${e.systemLabel}`,
        `COPY: "${e.line1Text}" (${Cad.formatInchesOnly(e.l1H)}, ${e.line1ColorHex})${
          e.line2Text ? ` / "${e.line2Text}" (${Cad.formatInchesOnly(e.l2H)}, ${e.line2ColorHex})` : ''
        }`,
        `ENVELOPE: ${Cad.formatFtIn(e.overallWidthIn, true)} W x ${Cad.formatFtIn(
          e.overallHeightIn,
          true
        )} H (${e.signAreaSqFt.toFixed(1)} SF)`,
        e.isMonument
          ? `MONUMENT: Base ${Cad.formatFtIn(cfg.monBaseHeightIn)} | ${cfg.monFaces} | ${cfg.monFooting} | ${cfg.monAddress}`
          : `FASCIA: ${Cad.formatFtIn(e.fasciaW)}x${Cad.formatFtIn(e.fasciaH)} | AFF ${Cad.formatFtIn(
              e.affIn
            )} (${shortRiggingLabel(e.equipmentSpec)}) | ${cfg.mounting.toUpperCase()} on ${
              e.substrateSpec.label
            }`,
        e.isIlluminated
          ? `UL 48 ELEC: ${e.kelvinSpec.label} | ${e.estWatts}W (${e.class2Drivers60W}x 60W Class 2) | ${e.primaryAmps}A @ ${e.voltage}V`
          : `ELEC: Non-Illuminated (${cfg.returnDepthIn}" Plate)`,
        cfg.showBudget ? `PRELIM. BUDGET RANGE: ${budget.formattedRange}` : '',
        hasCustomFiles ? `ATTACHED: Complete Submittal Dossier (.HTML w/ Custom Photo & Logo)` : '',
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
      cfg.showBudget ? `• Preliminary Turnkey Budget Range: ${budget.formattedRange}` : '',
      ``,
      `2. EXACT DIMENSIONS & PLACEMENT`,
      `• Construction System: ${e.systemLabel}`,
      `• Line 1 Copy: "${e.line1Text}" — ${Cad.formatInchesOnly(e.l1H)} H (${e.fontMeta.label}, Face ${e.line1ColorHex})`,
      `• Line 2 Copy: ${
        e.line2Text
          ? `"${e.line2Text}" — ${Cad.formatInchesOnly(e.l2H)} H (Face ${e.line2ColorHex})`
          : 'None'
      }`,
      `• Brand Logo Box: ${
        cfg.logoMode === 'none'
          ? 'None'
          : `${cfg.logoMode.toUpperCase()} (${cfg.logoShape || 'rect'}, ${cfg.logoWidthIn}" W x ${cfg.logoHeightIn}" H)`
      }`,
      `• Overall Sign Envelope: ${Cad.formatFtIn(e.overallWidthIn, true)} W x ${Cad.formatFtIn(
        e.overallHeightIn,
        true
      )} H (${e.signAreaSqFt.toFixed(1)} sq. ft.)`,
      e.isMonument
        ? `• Monument Structure: Base ${Cad.formatFtIn(cfg.monBaseHeightIn)} | Faces: ${cfg.monFaces.toUpperCase()} | Footing: ${cfg.monFooting} | Wind: ${cfg.monWind} | Plaque: ${cfg.monAddress}`
        : `• Available Sign Band: ${Cad.formatFtIn(e.fasciaW)} W x ${Cad.formatFtIn(
            e.fasciaH
          )} H (${e.widthRatioPct.toFixed(1)}% Span) | Clearances T:${Cad.formatInchesOnly(
            e.topClearanceIn
          )} B:${Cad.formatInchesOnly(e.bottomClearanceIn)} L:${Cad.formatFtIn(
            e.leftClearanceIn
          )} R:${Cad.formatFtIn(e.rightClearanceIn)}`,
      ``,
      `3. SUBSTRATE, MOUNTING & RIGGING`,
      `• Install Elevation (AFF): ${Cad.formatFtIn(e.affIn)} Above Grade -> ${e.equipmentSpec}`,
      e.isMonument
        ? `• Ground Access: ${cfg.obstruction}`
        : `• Mounting Method: ${cfg.mounting.toUpperCase()}${
            e.usesRaceway ? ` (${e.racewayH}" H x ${e.racewayD}" D Raceway)` : ''
          } | Return/Plate: ${cfg.returnDepthIn}" | Substrate: ${e.substrateSpec.label}`,
      ``,
      `4. COLORS & UL 48 / NEC 600 ELECTRICAL`,
      `• Finishes: L1 ${e.line1ColorHex}${
        e.line2Text ? ` | L2 ${e.line2ColorHex}` : ''
      }${cfg.pmsNote ? ` (${cfg.pmsNote})` : ''} | Return: ${e.returnColorHex} | Trim: ${
        e.trimColorHex
      }`,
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
    const dispatchNote = document.getElementById('dispatch-title-note');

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

    const autoDl = document.getElementById('chk-auto-download').checked;
    if (autoDl) {
      downloadCompleteDossierHtml();
    }

    const hasCustomMedia =
      Boolean(cfg.logoDataUrl) ||
      Boolean(photoCalibrator.state && photoCalibrator.state.isCustomUserPhoto);

    if (tenant.intakeEndpoint) {
      try {
        msg.hidden = false;
        msg.style.color = 'var(--crouwel)';
        msg.textContent = 'Transmitting complete packet (CAD + Photo + Logo) to estimating server...';
        const sheets = buildTwoSheetSubmittalHtml();
        const res = await fetch(tenant.intakeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            shop: tenant.slug,
            subject: subj,
            liveCadUrl: shareUrl,
            budgetEstimate: Cad.solveBudgetEstimate(cfg, latestEng, tenant),
            client: {
              name: cfg.clientName,
              company: cfg.clientCompany,
              email: cfg.clientEmail,
              phone: cfg.clientPhone,
              address: cfg.installAddress
            },
            summaryText: fullBody,
            submittalA101Svg: sheets.sheet1,
            photoProofPng: photoCalibrator.exportPngDataUrl(true),
            clientLogoDataUrl: cfg.logoDataUrl || ''
          })
        });
        if (res.ok) {
          msg.style.color = 'var(--ok-ink)';
          msg.textContent = `Complete packet (CAD + Photo + Logo) delivered directly to ${tenant.shopName}!`;
          dispatchPanel.hidden = false;
          return;
        }
      } catch (_err) {}
    }

    if (dispatchNote) {
      dispatchNote.textContent =
        hasCustomMedia && autoDl
          ? 'Dossier (.HTML w/ your Photo + Logo + 2 CAD Sheets) downloaded! Attach that 1 file in your email channel below:'
          : 'Live CAD Re-Open Link & 2-Sheet Dossier ready — send via your email channel below:';
    }

    dispatchPanel.hidden = false;
    msg.hidden = false;
    msg.style.color = 'var(--ok-ink)';
    msg.textContent = autoDl
      ? '2-Sheet Submittal Dossier (.HTML) downloaded & Live CAD Link generated.'
      : 'Live CAD Re-Open Link & Submittal Packet ready.';
  });

  bindInputs();
  restoreInitialState();
  updateAllViews();
})();
