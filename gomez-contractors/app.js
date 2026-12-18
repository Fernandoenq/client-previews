/* ==========================================================================
   GOMEZ CONTRACTORS — CENTRAL FLORIDA ARCHITECTURAL REMODELING & OUTDOOR LIVING
   Visual World #31 · 100% en-US · Three.js WebGL 3D Lanai & Whole-Home Studio
   FL Certified General Contractor #CGC1539347 · Longwood, Winter Park & Windermere
   ========================================================================== */
(function () {
  'use strict';

  var userEditedScope = false;
  var activeResIdx = 0;
  var activePhotoIdx = 0;

  var RESIDENCES = [
    {
      title: 'Rivera Residence — Covered Outdoor Living & Summer Kitchen',
      desc: 'Designed for year-round alfresco entertaining in Winter Park: tongue-and-groove cypress beam ceiling, painted brick masonry fireplace, Wolf stainless grill station with stone prep island, and suspended porch swings.',
      scope: 'Winter Park, FL · Covered Lanai, Masonry Hearth & Summer Kitchen',
      partner: 'Gomez Contractors (CGC1539347) + Kardinia Interior Design',
      materials: 'Natural cypress soffit, limewash brick, honed travertine & Wolf stainless',
      photos: [
        {
          src: 'assets/rivera-outdoor-3.jpg',
          alt: 'Rivera Residence covered outdoor living lanai in Winter Park, FL with porch swings, travertine stone patio and cypress ceiling'
        },
        {
          src: 'assets/rivera-outdoor-1.jpg',
          alt: 'Rivera Residence outdoor living room and painted brick fireplace in Winter Park, FL'
        },
        {
          src: 'assets/rivera-outdoor-7.jpg',
          alt: 'Rivera Residence custom outdoor summer kitchen with Wolf grill, stone island and cypress hood'
        },
        {
          src: 'assets/rivera-outdoor-5.jpg',
          alt: 'Rivera Residence tongue-and-groove cypress beam soffit and outdoor lounge seating'
        }
      ]
    },
    {
      title: 'Greene Residence — Full-Home Architectural Remodel',
      desc: 'Modern Windermere whole-home transformation pairing mushroom-gray perimeter cabinetry, custom bronze range hood, dramatic veined marble backsplash, dark stained oak waterfall island, and a porcelain primary spa bath with soaking tub and makeup vanity.',
      scope: 'Windermere, FL · Whole-Home Remodel, Chef\'s Kitchen & Primary Spa',
      partner: 'Gomez Contractors (CGC1539347) + Crystal Design Co.',
      materials: 'Veined marble slab, patinated bronze hood, dark oak island & porcelain spa walls',
      photos: [
        {
          src: 'assets/greene-windermere-30.jpg',
          alt: 'Greene Residence full-home kitchen remodel in Windermere, FL with bronze hood and waterfall island'
        },
        {
          src: 'assets/greene-windermere-27.jpg',
          alt: 'Greene Residence frontal elevation of dark oak waterfall island, woven pendants and veined marble backsplash in Windermere, FL'
        },
        {
          src: 'assets/greene-windermere-16.jpg',
          alt: 'Greene Residence primary suite bathroom in Windermere, FL with freestanding soaking tub and double vanity'
        }
      ]
    },
    {
      title: 'McCarley Residence — Vaulted Zellige Kitchen, Staircase & Mudroom',
      desc: 'Sunlit Winter Park full-home renovation anchored by a barrel-vaulted glazed Zellige-tile ceiling, curved reeded white-oak island, brass pot-filler over a Wolf range, sculptural curved white-oak staircase, and custom mudroom millwork.',
      scope: 'Winter Park, FL · Full-Home Remodel, Kitchen, Curved Stair & Mudroom',
      partner: 'Gomez Contractors (CGC1539347) + Kardinia Interior Design',
      materials: 'Barrel-vaulted Zellige tile, reeded white oak, curved oak handrail & custom millwork',
      photos: [
        {
          src: 'assets/mccarley-winterpark-22.jpg',
          alt: 'McCarley Residence kitchen in Winter Park, FL with barrel-vaulted Zellige tile ceiling and reeded white-oak island'
        },
        {
          src: 'assets/mccarley-winterpark-39.jpg',
          alt: 'McCarley Residence custom mudroom and laundry cabinetry in Winter Park, FL'
        },
        {
          src: 'assets/mccarley-winterpark-24.jpg',
          alt: 'Sculptural curved white-oak and wrought-iron staircase in Winter Park, FL'
        }
      ]
    },
    {
      title: 'Briand & Morgan St. Residences — Primary Bath & Structural Open Plan',
      desc: 'From bespoke reeded-walnut double vanities and vertical Zellige wet rooms in the Briand Residence to full structural beam conversions opening compartmentalized Orlando kitchens into bright entertaining spaces.',
      scope: 'Orlando, FL · Primary Wet-Room Suite & Structural Open-Plan Kitchen',
      partner: 'Gomez Contractors (CGC1539347) + Kardinia Interior Design / SKÖN Designs',
      materials: 'Reeded walnut vanity, vertical Zellige tile, brushed brass & engineered quartz',
      photos: [
        {
          src: 'assets/briand-bath-8.jpg',
          alt: 'Briand Residence bathroom remodel in Orlando, FL with reeded walnut double vanity and brass mirrors'
        },
        {
          src: 'assets/briand-bath-3.jpg',
          alt: 'Briand Residence freestanding soaking tub against vertical Zellige tile wall in Orlando, FL'
        },
        {
          src: 'assets/morgan-after-13.jpg',
          alt: 'Completed Morgan Street structural open-concept kitchen remodel in Orlando, FL'
        }
      ]
    }
  ];

  var studioState = {
    scene: 'outdoor_lanai',
    width: 24,
    depth: 22,
    kinematics: 65,
    pal: 'winter_park',
    night: false,
    cam: 'iso',
    autoOrbit: true
  };

  /* ========================================================================
     1. ACCESSIBLE LINE-BY-LINE HERO ENTRANCE CHOREOGRAPHY
     ======================================================================== */
  function runHeroEntrance() {
    var h1 = document.getElementById('heroHeading');
    if (!h1) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('m-enter-done');
      return;
    }

    var rawText = h1.textContent.trim();
    var words = rawText.split(/\s+/);
    if (words.length < 3) return;

    h1.textContent = '';
    var spans = [];
    words.forEach(function (w, idx) {
      var sp = document.createElement('span');
      sp.textContent = w;
      sp.style.display = 'inline-block';
      h1.appendChild(sp);
      if (idx < words.length - 1) h1.appendChild(document.createTextNode(' '));
      spans.push(sp);
    });

    var lines = [];
    var currentTop = null;
    var bucket = [];
    spans.forEach(function (sp) {
      var top = Math.round(sp.offsetTop);
      if (currentTop === null || Math.abs(top - currentTop) <= 6) {
        currentTop = currentTop === null ? top : currentTop;
        bucket.push(sp.textContent);
      } else {
        lines.push(bucket.join(' '));
        bucket = [sp.textContent];
        currentTop = top;
      }
    });
    if (bucket.length) lines.push(bucket.join(' '));

    h1.setAttribute('aria-label', rawText);
    h1.textContent = '';
    lines.forEach(function (lineStr, lineIdx) {
      var mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span');
      inner.className = 'hero-line-inner';
      inner.style.transitionDelay = (lineIdx * 75) + 'ms';
      inner.textContent = lineStr;
      mask.appendChild(inner);
      h1.appendChild(mask);
    });

    setTimeout(function () {
      h1.removeAttribute('aria-label');
      h1.textContent = rawText;
      document.documentElement.classList.add('m-enter-done');
    }, 980);
  }

  /* ========================================================================
     2. MOBILE DRAWER & FLORIDA LICENSING MODAL
     ======================================================================== */
  function initNavigationAndModal() {
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        drawer.hidden = open;
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }

    var modal = document.getElementById('gcLegalModal');
    var openBtn = document.getElementById('openLegalBtn');
    var closeBtn = document.getElementById('closeGcLegal');

    function closeLegal() {
      if (modal) modal.hidden = true;
    }

    if (openBtn && modal) {
      openBtn.addEventListener('click', function () {
        modal.hidden = false;
        if (closeBtn) closeBtn.focus();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeLegal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeLegal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) closeLegal();
    });
  }

  /* ========================================================================
     3. COMPLETED RESIDENCES MONOGRAPH
     ======================================================================== */
  function renderResidence(caseIdx, photoIdx) {
    var c = RESIDENCES[caseIdx];
    if (!c) return;
    activeResIdx = caseIdx;
    activePhotoIdx = photoIdx || 0;

    var mainImg = document.getElementById('resMainImg');
    var thumbsWrap = document.getElementById('resThumbs');
    var rdTitle = document.getElementById('rdTitle');
    var rdDesc = document.getElementById('rdDesc');
    var rdScope = document.getElementById('rdScope');
    var rdPartner = document.getElementById('rdPartner');
    var rdMaterials = document.getElementById('rdMaterials');

    var chosen = c.photos[activePhotoIdx] || c.photos[0];
    if (mainImg && chosen) {
      mainImg.src = chosen.src;
      mainImg.alt = chosen.alt;
    }
    if (rdTitle) rdTitle.textContent = c.title;
    if (rdDesc) rdDesc.textContent = c.desc;
    if (rdScope) rdScope.textContent = c.scope;
    if (rdPartner) rdPartner.textContent = c.partner;
    if (rdMaterials) rdMaterials.textContent = c.materials;

    if (thumbsWrap) {
      thumbsWrap.textContent = '';
      c.photos.forEach(function (ph, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'res-thumb-btn' + (idx === activePhotoIdx ? ' is-active' : '');
        btn.setAttribute('aria-label', 'Photograph ' + (idx + 1));
        var img = document.createElement('img');
        img.src = ph.src;
        img.alt = ph.alt;
        img.loading = 'lazy';
        btn.appendChild(img);
        btn.addEventListener('click', function () {
          renderResidence(activeResIdx, idx);
        });
        thumbsWrap.appendChild(btn);
      });
    }

    document.querySelectorAll('.res-tab').forEach(function (tab, idx) {
      var sel = idx === activeResIdx;
      tab.classList.toggle('is-active', sel);
      tab.setAttribute('aria-selected', sel ? 'true' : 'false');
    });
  }

  function initResidencesMonograph() {
    document.querySelectorAll('.res-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var idx = Number(tab.getAttribute('data-case') || 0);
        renderResidence(idx, 0);
      });
    });
    renderResidence(0, 0);
  }

  /* ========================================================================
     4. STRUCTURAL BEFORE VS AFTER SPLIT SLIDER (MORGAN STREET ORLANDO)
     ======================================================================== */
  function initComparisonSlider() {
    var slider = document.getElementById('cmpSlider');
    var beforeImg = document.getElementById('cmpBeforeImg');
    var divider = document.getElementById('cmpDivider');
    if (!slider || !beforeImg || !divider) return;

    function syncSplit() {
      var pct = Math.max(0, Math.min(100, Number(slider.value)));
      beforeImg.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      divider.style.left = pct + '%';
    }

    slider.addEventListener('input', syncSplit);
    syncSplit();
  }

  /* ========================================================================
     5. 3D ARCHITECTURAL SCOPE READOUTS & IMPERIAL ENGINEERING CALCULATOR
     ======================================================================== */
  function computeArchitecturalScope() {
    var sqft = studioState.width * studioState.depth;

    var sceneMeta = {
      outdoor_lanai: {
        hud: 'Covered Florida Lanai, Fireplace & Summer Kitchen',
        short: 'Covered Lanai & Summer Kitchen',
        kinLabel: 'Pocket Sliding Glass & Grill Hood Opening',
        eng: 'Wind-Rated Tie-Beam & Masonry Flue',
        weeks: sqft > 560 ? '11–14 weeks' : '9–12 weeks'
      },
      open_concept: {
        hud: 'Open-Concept Great Room & Chef\'s Kitchen',
        short: 'Open-Concept Kitchen & Beam Span',
        kinLabel: 'Island Drawers & Walk-In Pantry Opening',
        eng: 'Engineered Flush LVL / Steel Beam',
        weeks: sqft > 600 ? '12–16 weeks' : '10–13 weeks'
      },
      primary_spa: {
        hud: 'Marble & Zellige Primary Wet-Room Suite',
        short: 'Primary Wet-Room & Double Vanity',
        kinLabel: 'Frameless Wet-Room Door & Vanity Drawers',
        eng: 'Zero-Threshold Waterproof Membrane',
        weeks: sqft > 380 ? '8–11 weeks' : '7–9 weeks'
      }
    };

    var palShort = {
      winter_park: 'Winter Park Cypress & Travertine',
      windermere: 'Windermere Smoked Walnut & Bronze',
      zellige_oak: 'Vaulted Zellige White & White Oak'
    };

    var m = sceneMeta[studioState.scene];
    var scopeLine = m.short + ' · ' + studioState.width + ' × ' + studioState.depth +
      ' ft (' + sqft + ' sq. ft.) · ' + palShort[studioState.pal] + ' · Est. ' + m.weeks;

    return {
      sqft: sqft,
      hud: m.hud,
      kinLabel: m.kinLabel,
      eng: m.eng,
      weeks: m.weeks,
      scopeLine: scopeLine
    };
  }

  function updateStudioReadouts() {
    var info = computeArchitecturalScope();

    var hud = document.getElementById('hudSceneName');
    var outW = document.getElementById('outWidth');
    var outD = document.getElementById('outDepth');
    var outK = document.getElementById('outKinematics');
    var lblK = document.getElementById('lblKinematics');
    var mSqft = document.getElementById('mSqft');
    var mEng = document.getElementById('mEng');
    var mWeeks = document.getElementById('mWeeks');
    var cScope = document.getElementById('cScope3D');

    if (hud) hud.textContent = info.hud;
    if (outW) outW.textContent = studioState.width + ' ft';
    if (outD) outD.textContent = studioState.depth + ' ft';
    if (outK) outK.textContent = studioState.kinematics + '%';
    if (lblK) lblK.textContent = info.kinLabel;
    if (mSqft) mSqft.textContent = info.sqft + ' sq. ft.';
    if (mEng) mEng.textContent = info.eng;
    if (mWeeks) mWeeks.textContent = info.weeks;

    if (cScope && !userEditedScope) {
      cScope.value = info.scopeLine;
    }
  }

  /* ========================================================================
     6. REAL-TIME THREE.JS WEBGL 3D LANAI & WHOLE-HOME STUDIO
     ======================================================================== */
  function initArchitecturalStudio3D() {
    var wrap = document.getElementById('gcWebglWrap');
    var canvas = document.getElementById('gcCanvas3D');
    var fallback = document.getElementById('gcFallback');

    var rebuildScene3D = function () {};
    var applyLighting3D = function () {};

    updateStudioReadouts();

    document.querySelectorAll('.scene-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sc = btn.getAttribute('data-scene') || 'outdoor_lanai';
        studioState.scene = sc;

        var wInput = document.getElementById('rmWidth');
        var dInput = document.getElementById('rmDepth');
        if (sc === 'primary_spa') {
          if (wInput && Number(wInput.value) > 24) { wInput.value = '20'; studioState.width = 20; }
          if (dInput && Number(dInput.value) > 18) { dInput.value = '16'; studioState.depth = 16; }
        } else if (sc === 'open_concept') {
          if (wInput && Number(wInput.value) < 22) { wInput.value = '26'; studioState.width = 26; }
          if (dInput && Number(dInput.value) < 18) { dInput.value = '20'; studioState.depth = 20; }
        } else {
          if (wInput) { wInput.value = '24'; studioState.width = 24; }
          if (dInput) { dInput.value = '22'; studioState.depth = 22; }
        }

        document.querySelectorAll('.scene-btn').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-checked', act ? 'true' : 'false');
        });
        updateStudioReadouts();
        rebuildScene3D();
      });
    });

    document.querySelectorAll('.pal-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        studioState.pal = btn.getAttribute('data-pal') || 'winter_park';
        document.querySelectorAll('.pal-btn').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-checked', act ? 'true' : 'false');
        });
        updateStudioReadouts();
        rebuildScene3D();
      });
    });

    var rmWidth = document.getElementById('rmWidth');
    var rmDepth = document.getElementById('rmDepth');
    var rmKin = document.getElementById('rmKinematics');

    if (rmWidth) {
      rmWidth.addEventListener('input', function () {
        studioState.width = Number(rmWidth.value);
        updateStudioReadouts();
        rebuildScene3D();
      });
    }
    if (rmDepth) {
      rmDepth.addEventListener('input', function () {
        studioState.depth = Number(rmDepth.value);
        updateStudioReadouts();
        rebuildScene3D();
      });
    }
    if (rmKin) {
      rmKin.addEventListener('input', function () {
        studioState.kinematics = Number(rmKin.value);
        updateStudioReadouts();
        rebuildScene3D();
      });
    }

    var lightBtn = document.getElementById('lightModeBtn');
    if (lightBtn) {
      lightBtn.addEventListener('click', function () {
        studioState.night = !studioState.night;
        lightBtn.setAttribute('data-night', studioState.night ? '1' : '0');
        lightBtn.textContent = studioState.night ? 'Daylight Sun' : 'Evening LEDs';
        applyLighting3D();
        rebuildScene3D();
      });
    }

    var attachBtn = document.getElementById('attachScopeBtn');
    if (attachBtn) {
      attachBtn.addEventListener('click', function () {
        userEditedScope = false;
        updateStudioReadouts();
        var sec = document.getElementById('contact');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        setTimeout(function () {
          var cName = document.getElementById('cName');
          if (cName) cName.focus({ preventScroll: true });
        }, 450);
      });
    }

    if (!window.THREE || !canvas || !wrap) {
      if (fallback) fallback.hidden = false;
      if (canvas) canvas.hidden = true;
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      if (fallback) fallback.hidden = false;
      canvas.hidden = true;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(36, 1.5, 0.1, 160);

    var hemi = new THREE.HemisphereLight(0xFFF9EE, 0x2B2D28, 0.88);
    scene.add(hemi);

    var sunLight = new THREE.DirectionalLight(0xFFF4E2, 1.18);
    sunLight.position.set(16, 24, 18);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 75;
    sunLight.shadow.camera.left = -18;
    sunLight.shadow.camera.right = 18;
    sunLight.shadow.camera.top = 18;
    sunLight.shadow.camera.bottom = -18;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    var warmPoint = new THREE.PointLight(0xFFB35C, 0.25, 28);
    warmPoint.position.set(0, 3.2, 0);
    scene.add(warmPoint);

    var siteGrid = new THREE.GridHelper(34, 34, 0x484F47, 0x272C27);
    siteGrid.position.y = -0.02;
    scene.add(siteGrid);

    var archRoot = new THREE.Group();
    scene.add(archRoot);

    applyLighting3D = function () {
      if (studioState.night) {
        hemi.intensity = 0.34;
        sunLight.intensity = 0.32;
        sunLight.color.setHex(0x8CA6C8);
        warmPoint.intensity = 1.35;
        wrap.style.background = 'radial-gradient(circle at 50% 35%, #1D2528 0%, #0D1110 85%)';
      } else {
        hemi.intensity = 0.88;
        sunLight.intensity = 1.18;
        sunLight.color.setHex(0xFFF4E2);
        warmPoint.intensity = 0.25;
        wrap.style.background = 'radial-gradient(circle at 50% 35%, #2B332D 0%, #131714 82%)';
      }
    };

    function clearGroup(grp) {
      while (grp.children.length > 0) {
        var child = grp.children[0];
        grp.remove(child);
        if (child.children && child.children.length) clearGroup(child);
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(function (m) { m.dispose(); });
          } else {
            child.material.dispose();
          }
        }
      }
    }

    function getPaletteColors(key) {
      if (key === 'windermere') {
        return {
          floor: 0xDDD3C3,
          wall: 0xEFECE6,
          wood: 0x4E3D32,
          cabinet: 0xBFB8AE,
          stone: 0xF5F3EF,
          metal: 0x5C4332,
          trim: 0x262422
        };
      }
      if (key === 'zellige_oak') {
        return {
          floor: 0xE7DEC9,
          wall: 0xF8F7F3,
          wood: 0xC9A272,
          cabinet: 0xF5F3ED,
          stone: 0xFFFFFF,
          metal: 0xC59B57,
          trim: 0x2E2C28
        };
      }
      return {
        floor: 0xE4DDD0,
        wall: 0xF2EEE4,
        wood: 0xB67943,
        cabinet: 0xD8DCE0,
        stone: 0xF7F5F0,
        metal: 0x2A2927,
        trim: 0xFFFFFF
      };
    }

    function box(w, h, d, mat, x, y, z, cast) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = cast !== false;
      m.receiveShadow = true;
      return m;
    }

    // Scale: 1 Three.js unit = 2 feet (so 24 ft = 12 units)
    rebuildScene3D = function () {
      clearGroup(archRoot);

      var W = studioState.width * 0.45;
      var D = studioState.depth * 0.45;
      var openRatio = studioState.kinematics / 100;
      var pal = getPaletteColors(studioState.pal);

      var matFloor = new THREE.MeshStandardMaterial({ color: pal.floor, roughness: 0.72, metalness: 0.04 });
      var matWall = new THREE.MeshStandardMaterial({ color: pal.wall, roughness: 0.76, metalness: 0.02 });
      var matWood = new THREE.MeshStandardMaterial({ color: pal.wood, roughness: 0.56, metalness: 0.06 });
      var matCab = new THREE.MeshStandardMaterial({ color: pal.cabinet, roughness: 0.52, metalness: 0.05 });
      var matStone = new THREE.MeshStandardMaterial({ color: pal.stone, roughness: 0.32, metalness: 0.06 });
      var matMetal = new THREE.MeshStandardMaterial({ color: pal.metal, roughness: 0.35, metalness: 0.62 });
      var matSteel = new THREE.MeshStandardMaterial({ color: 0xBCC2C7, roughness: 0.28, metalness: 0.78 });
      var matTrim = new THREE.MeshStandardMaterial({ color: pal.trim, roughness: 0.5, metalness: 0.1 });
      var matGlass = new THREE.MeshPhysicalMaterial({
        color: 0xD7E8F2,
        transparent: true,
        opacity: 0.34,
        roughness: 0.1,
        metalness: 0.05
      });
      var matWarmLed = new THREE.MeshBasicMaterial({ color: studioState.night ? 0xFFC57A : 0xFFF5E4 });
      var matEmber = new THREE.MeshBasicMaterial({ color: studioState.night ? 0xFF7B29 : 0x9C4A1A });

      if (studioState.scene === 'outdoor_lanai') {
        var H = 4.6;
        // Travertine patio slab + turquoise Florida pool edge in front
        archRoot.add(box(W, 0.22, D, matFloor, 0, 0.11, 0, true));
        var poolMat = new THREE.MeshStandardMaterial({
          color: studioState.night ? 0x188CA8 : 0x299BB8,
          roughness: 0.18,
          metalness: 0.12
        });
        archRoot.add(box(W + 0.8, 0.14, 2.2, matStone, 0, 0.08, D / 2 + 1.1, false));
        archRoot.add(box(W + 0.4, 0.16, 1.85, poolMat, 0, 0.09, D / 2 + 1.2, false));
        if (studioState.night) {
          var poolLed = new THREE.MeshBasicMaterial({ color: 0x5CE1FF });
          archRoot.add(box(W * 0.9, 0.05, 0.06, poolLed, 0, 0.16, D / 2 + 0.3, false));
        }

        // Rear house facade wall with large pocket sliding glass opening
        var openW = W * 0.56;
        var sideW = (W - openW) / 2;
        archRoot.add(box(sideW, H, 0.28, matWall, -W / 2 + sideW / 2, 0.22 + H / 2, -D / 2 + 0.14, true));
        archRoot.add(box(sideW, H, 0.28, matWall, W / 2 - sideW / 2, 0.22 + H / 2, -D / 2 + 0.14, true));
        archRoot.add(box(W, 0.95, 0.28, matWall, 0, 0.22 + H - 0.475, -D / 2 + 0.14, true));

        // 3 sliding glass door panels sliding into wall pocket via openRatio
        var panelW = openW / 3;
        for (var p = 0; p < 3; p++) {
          var baseX = -openW / 2 + panelW / 2 + p * panelW;
          var slideOffset = p * panelW * openRatio * 0.92;
          var px = baseX - slideOffset;
          archRoot.add(box(panelW + 0.04, H - 1.0, 0.06, matGlass, px, 0.22 + (H - 1.0) / 2, -D / 2 + 0.16 + p * 0.03, false));
          archRoot.add(box(panelW + 0.05, 0.07, 0.08, matMetal, px, 0.22 + H - 1.02, -D / 2 + 0.16 + p * 0.03, false));
        }

        // White architectural columns & perimeter tie-beam frame
        var colX = [-W / 2 + 0.32, 0, W / 2 - 0.32];
        colX.forEach(function (cx) {
          archRoot.add(box(0.36, H, 0.36, matTrim, cx, 0.22 + H / 2, D / 2 - 0.32, true));
        });
        archRoot.add(box(W + 0.16, 0.34, 0.38, matTrim, 0, 0.22 + H + 0.04, D / 2 - 0.32, true));
        archRoot.add(box(0.34, 0.34, D, matTrim, W / 2 - 0.32, 0.22 + H + 0.04, 0, true));

        // Architectural cutaway cypress rafters + subtle translucent soffit so interior stays 100% visible
        var soffitCutaway = new THREE.MeshPhysicalMaterial({
          color: pal.wood,
          transparent: true,
          opacity: 0.22,
          roughness: 0.6
        });
        archRoot.add(box(W, 0.06, D * 0.94, soffitCutaway, 0, 0.22 + H + 0.20, -0.04, false));
        var numRafters = 8;
        for (var rf = 0; rf < numRafters; rf++) {
          var rfx = -W * 0.44 + (rf / (numRafters - 1)) * (W * 0.88);
          archRoot.add(box(0.14, 0.22, D * 0.94, matWood, rfx, 0.22 + H + 0.08, -0.04, true));
        }

        // Recessed soffit downlights along rafters
        [-W * 0.26, W * 0.26].forEach(function (lx) {
          [-D * 0.2, D * 0.2].forEach(function (lz) {
            var puck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 14), matWarmLed);
            puck.position.set(lx, 0.22 + H + 0.08, lz);
            archRoot.add(puck);
          });
        });

        // LEFT gable wall (-W/2, facing +X toward 3/4 camera!): Limewash-Brick Masonry Outdoor Fireplace + TV
        var fpZ = -0.15;
        var fpX = -W / 2 + 0.42;
        archRoot.add(box(0.76, H, 2.7, matWall, fpX, 0.22 + H / 2, fpZ, true));
        archRoot.add(box(0.94, 1.85, 3.4, matWall, fpX + 0.08, 0.22 + 0.925, fpZ, true));
        var fireboxMat = new THREE.MeshStandardMaterial({ color: 0x171615, roughness: 0.9 });
        archRoot.add(box(0.36, 0.95, 1.5, fireboxMat, fpX + 0.40, 0.22 + 0.65, fpZ, false));
        archRoot.add(box(0.24, 0.18, 1.0, matEmber, fpX + 0.36, 0.22 + 0.28, fpZ, false));
        var tvMat = new THREE.MeshStandardMaterial({ color: 0x141618, roughness: 0.22, metalness: 0.5 });
        archRoot.add(box(0.08, 1.05, 1.88, tvMat, fpX + 0.44, 0.22 + 2.55, fpZ, true));

        // RIGHT open bay: Wolf Stainless Summer Kitchen + Stone Prep Island & Barstools
        var skX = W / 2 - 1.35;
        var skZ = -D * 0.18;
        archRoot.add(box(2.2, 1.10, 0.92, matCab, skX, 0.22 + 0.55, -D / 2 + 0.68, true));
        archRoot.add(box(2.26, 0.08, 0.98, matStone, skX, 0.22 + 1.14, -D / 2 + 0.68, true));
        // Wolf Grill body + articulated lid controlled by openRatio
        archRoot.add(box(1.28, 0.32, 0.82, matSteel, skX, 0.22 + 1.30, -D / 2 + 0.68, true));
        var lidPivot = new THREE.Group();
        lidPivot.position.set(skX, 0.22 + 1.46, -D / 2 + 0.30);
        lidPivot.add(box(1.24, 0.22, 0.72, matSteel, 0, 0.11, 0.36, true));
        lidPivot.rotation.x = -openRatio * 0.82;
        archRoot.add(lidPivot);
        // Prep counter island facing pool + 2 stools
        archRoot.add(box(2.1, 1.06, 0.82, matCab, skX, 0.22 + 0.53, skZ + 1.05, true));
        archRoot.add(box(2.2, 0.08, 0.96, matStone, skX, 0.22 + 1.10, skZ + 1.05, true));
        [-0.55, 0.55].forEach(function (stx) {
          archRoot.add(box(0.42, 0.10, 0.40, matWood, skX + stx, 0.22 + 0.78, skZ + 1.78, true));
          archRoot.add(box(0.08, 0.74, 0.08, matMetal, skX + stx, 0.22 + 0.37, skZ + 1.78, false));
        });

        // Outdoor lounge seating centered around coffee table facing the left brick hearth
        var tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.40, 22), matWood);
        tbl.position.set(-0.55, 0.22 + 0.20, 0.15);
        tbl.castShadow = true;
        archRoot.add(tbl);
        archRoot.add(box(0.92, 0.68, 2.3, matStone, 0.95, 0.22 + 0.34, 0.15, true));
        archRoot.add(box(0.88, 0.68, 0.88, matStone, -0.55, 0.22 + 0.34, -1.35, true));
        archRoot.add(box(0.88, 0.68, 0.88, matStone, -0.55, 0.22 + 0.34, 1.55, true));
      } else if (studioState.scene === 'open_concept') {
        var Hk = 4.4;
        archRoot.add(box(W, 0.18, D, matFloor, 0, 0.09, 0, true));
        // Rear & left architectural walls
        archRoot.add(box(W, Hk, 0.24, matWall, 0, 0.18 + Hk / 2, -D / 2 + 0.12, true));
        archRoot.add(box(0.24, Hk, D, matWall, -W / 2 + 0.12, 0.18 + Hk / 2, 0, true));

        // Engineered structural LVL / Steel flush beam spanning full room width!
        archRoot.add(box(W, 0.38, 0.46, matWood, 0, 0.18 + Hk - 0.19, 0.15, true));
        archRoot.add(box(W * 0.98, 0.06, 0.48, matWarmLed, 0, 0.18 + Hk - 0.39, 0.15, false));

        // Rear perimeter Shaker cabinetry + Veined Marble Backsplash + Tapered Aged Bronze Range Hood
        var cabW = W * 0.78;
        archRoot.add(box(cabW, 1.12, 0.82, matCab, 0.4, 0.18 + 0.56, -D / 2 + 0.64, true));
        archRoot.add(box(cabW + 0.04, 0.08, 0.86, matStone, 0.4, 0.18 + 1.16, -D / 2 + 0.64, true));
        archRoot.add(box(cabW * 0.95, 1.55, 0.06, matStone, 0.4, 0.18 + 1.95, -D / 2 + 0.27, false));

        // Tall pantry towers left & right + sliding pantry door via openRatio
        archRoot.add(box(1.35, Hk * 0.88, 0.86, matCab, -cabW / 2 + 1.05, 0.18 + (Hk * 0.88) / 2, -D / 2 + 0.66, true));
        archRoot.add(box(1.35, Hk * 0.88, 0.86, matCab, cabW / 2 - 0.25, 0.18 + (Hk * 0.88) / 2, -D / 2 + 0.66, true));
        archRoot.add(box(0.64, Hk * 0.52, 0.06, matWood, -cabW / 2 + 1.05, 0.18 + 1.6, -D / 2 + 1.12 + openRatio * 0.42, true));

        // Tapered Bronze / Plaster Range Hood + Professional Range
        archRoot.add(box(1.55, 1.14, 0.88, matSteel, 0.4, 0.18 + 0.57, -D / 2 + 0.68, true));
        var hood = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.98, 1.65, 4), matMetal);
        hood.rotation.y = Math.PI / 4;
        hood.position.set(0.4, 0.18 + 3.15, -D / 2 + 0.68);
        hood.castShadow = true;
        archRoot.add(hood);

        // Waterfall Marble & Dark/Reeded Wood Kitchen Island + animated drawers
        var islW = Math.min(4.6, W * 0.48);
        var islZ = -0.35;
        archRoot.add(box(islW, 1.12, 1.38, matWood, 0.4, 0.18 + 0.56, islZ, true));
        archRoot.add(box(islW + 0.14, 0.10, 1.56, matStone, 0.4, 0.18 + 1.17, islZ, true));
        archRoot.add(box(0.10, 1.18, 1.56, matStone, 0.4 - islW / 2 - 0.03, 0.18 + 0.59, islZ, true));
        archRoot.add(box(0.10, 1.18, 1.56, matStone, 0.4 + islW / 2 + 0.03, 0.18 + 0.59, islZ, true));

        // Sliding island drawers responding to #rmKinematics
        archRoot.add(box(islW * 0.42, 0.34, 0.55, matWood, 0.4 - islW * 0.22, 0.18 + 0.82, islZ - 0.52 - openRatio * 0.52, true));

        // 4 Counter Stools
        for (var st = 0; st < 4; st++) {
          var sx = 0.4 - islW * 0.36 + (st / 3) * (islW * 0.72);
          archRoot.add(box(0.46, 0.12, 0.44, matCab, sx, 0.18 + 0.82, islZ + 1.05, true));
          archRoot.add(box(0.08, 0.78, 0.08, matMetal, sx, 0.18 + 0.39, islZ + 1.05, false));
        }

        // Open Great Room Sofa in foreground
        archRoot.add(box(3.2, 0.74, 1.05, matCab, 0.4, 0.18 + 0.37, D / 2 - 1.35, true));
      } else {
        // primary_spa: Marble & Zellige Primary Wet-Room Suite
        var Hs = 4.2;
        archRoot.add(box(W, 0.18, D, matStone, 0, 0.09, 0, true));
        archRoot.add(box(W, Hs, 0.22, matWall, 0, 0.18 + Hs / 2, -D / 2 + 0.11, true));
        archRoot.add(box(0.22, Hs, D, matWall, -W / 2 + 0.11, 0.18 + Hs / 2, 0, true));

        // Reeded Walnut Double Vanity + Dual Brass Mirrors + Animated Drawers
        var vanW = Math.min(3.6, W * 0.48);
        var vanX = -W * 0.16;
        var vanZ = -D / 2 + 0.58;
        archRoot.add(box(vanW, 0.96, 0.74, matWood, vanX, 0.18 + 0.52, vanZ, true));
        archRoot.add(box(vanW + 0.08, 0.09, 0.78, matStone, vanX, 0.18 + 1.04, vanZ, true));
        archRoot.add(box(vanW * 0.38, 0.30, 0.48, matWood, vanX - vanW * 0.26, 0.18 + 0.72, vanZ + 0.22 + openRatio * 0.42, true));
        archRoot.add(box(vanW * 0.38, 0.30, 0.48, matWood, vanX + vanW * 0.26, 0.18 + 0.72, vanZ + 0.22 + openRatio * 0.42, true));

        [-vanW * 0.26, vanW * 0.26].forEach(function (mx) {
          archRoot.add(box(0.92, 1.48, 0.06, matMetal, vanX + mx, 0.18 + 2.15, -D / 2 + 0.25, false));
          archRoot.add(box(0.84, 1.40, 0.07, matGlass, vanX + mx, 0.18 + 2.15, -D / 2 + 0.26, false));
          archRoot.add(box(0.08, 0.46, 0.09, matWarmLed, vanX + mx + 0.56, 0.18 + 2.2, -D / 2 + 0.28, false));
        });

        // Sculptural Freestanding Oval Soaking Tub
        var tub = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.56, 0.72, 24), matStone);
        tub.scale.set(1.55, 1, 0.88);
        tub.position.set(-W / 2 + 1.45, 0.18 + 0.36, D * 0.16);
        tub.castShadow = true;
        archRoot.add(tub);

        // Frameless Tempered-Glass Walk-In Multi-Jet Wet-Room + Pivoting Glass Door
        var shW = W * 0.34;
        var shD = D * 0.56;
        var shX = W / 2 - shW / 2 - 0.25;
        var shZ = -D / 2 + shD / 2 + 0.24;
        archRoot.add(box(0.06, Hs * 0.86, shD, matGlass, shX - shW / 2, 0.18 + (Hs * 0.86) / 2, shZ, false));
        archRoot.add(box(shW * 0.46, Hs * 0.86, 0.06, matGlass, shX + shW * 0.27, 0.18 + (Hs * 0.86) / 2, shZ + shD / 2, false));

        var doorPivot = new THREE.Group();
        doorPivot.position.set(shX - shW / 2, 0.18, shZ + shD / 2);
        var doorW = shW * 0.54;
        doorPivot.add(box(doorW, Hs * 0.82, 0.06, matGlass, doorW / 2, (Hs * 0.82) / 2, 0, false));
        doorPivot.add(box(0.05, 0.36, 0.10, matMetal, doorW - 0.14, 1.25, 0.05, false));
        doorPivot.rotation.y = -openRatio * 1.15;
        archRoot.add(doorPivot);
      }
    };

    var sph = { theta: 0.56, phi: 1.08, radius: 19.5 };
    var targetSph = { theta: 0.56, phi: 1.08, radius: 19.5 };
    var lookTarget = new THREE.Vector3(0, 1.85, 0);

    function calcOptimalRadius() {
      var W = studioState.width * 0.45;
      var D = studioState.depth * 0.45;
      var diag = Math.sqrt(W * W + D * D);
      var aspect = wrap.clientWidth / Math.max(1, wrap.clientHeight);
      var mobileBoost = aspect < 1.08 ? 1.28 : (aspect < 1.32 ? 1.12 : 1.0);
      return Math.max(14.8, diag * 1.34) * mobileBoost;
    }

    document.querySelectorAll('.cam-pill[data-cam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var preset = btn.getAttribute('data-cam') || 'iso';
        studioState.cam = preset;
        document.querySelectorAll('.cam-pill[data-cam]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        var r = calcOptimalRadius();
        if (preset === 'elev') {
          studioState.autoOrbit = false;
          targetSph.theta = 0.02;
          targetSph.phi = 1.28;
          targetSph.radius = r * 0.96;
        } else if (preset === 'plan') {
          studioState.autoOrbit = false;
          targetSph.theta = 0.01;
          targetSph.phi = 0.22;
          targetSph.radius = r * 1.08;
        } else {
          targetSph.theta = 0.58;
          targetSph.phi = 1.08;
          targetSph.radius = r;
        }
        syncOrbitBtn();
      });
    });

    var orbitBtn = document.getElementById('orbitToggleBtn');
    var svgPause = document.getElementById('svgPause');
    var svgPlay = document.getElementById('svgPlay');

    function syncOrbitBtn() {
      if (!orbitBtn) return;
      orbitBtn.setAttribute('aria-pressed', studioState.autoOrbit ? 'false' : 'true');
      if (svgPause) svgPause.hidden = !studioState.autoOrbit;
      if (svgPlay) svgPlay.hidden = studioState.autoOrbit;
    }

    if (orbitBtn) {
      orbitBtn.addEventListener('click', function () {
        studioState.autoOrbit = !studioState.autoOrbit;
        syncOrbitBtn();
      });
    }

    var dragging = false;
    var lastX = 0;
    var lastY = 0;

    wrap.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      studioState.autoOrbit = false;
      syncOrbitBtn();
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetSph.theta -= dx * 0.0075;
      targetSph.phi = Math.max(0.18, Math.min(1.44, targetSph.phi - dy * 0.006));
    });

    window.addEventListener('pointerup', function () {
      dragging = false;
    });

    wrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      targetSph.radius = Math.max(9.0, Math.min(34, targetSph.radius + e.deltaY * 0.014));
    }, { passive: false });

    function resizeRenderer() {
      var w = Math.max(260, wrap.clientWidth);
      var h = Math.max(260, wrap.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (studioState.cam === 'iso') {
        targetSph.radius = calcOptimalRadius();
      }
    }

    applyLighting3D();
    rebuildScene3D();
    resizeRenderer();
    sph.radius = targetSph.radius;

    window.addEventListener('resize', resizeRenderer);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      studioState.autoOrbit = false;
      syncOrbitBtn();
    }

    function animate() {
      requestAnimationFrame(animate);
      if (studioState.autoOrbit && !dragging) {
        targetSph.theta += 0.0019;
      }
      sph.theta += (targetSph.theta - sph.theta) * 0.09;
      sph.phi += (targetSph.phi - sph.phi) * 0.09;
      sph.radius += (targetSph.radius - sph.radius) * 0.09;

      camera.position.x = sph.radius * Math.sin(sph.phi) * Math.sin(sph.theta);
      camera.position.y = Math.max(0.9, sph.radius * Math.cos(sph.phi) + 1.0);
      camera.position.z = sph.radius * Math.sin(sph.phi) * Math.cos(sph.theta);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ========================================================================
     7. SHOWROOM CONSULTATION FORM VALIDATION & CLEAN MAILTO DISPATCH
     ======================================================================== */
  function initConsultationForm() {
    var form = document.getElementById('gcConsultForm');
    var cScope = document.getElementById('cScope3D');
    var errEl = document.getElementById('cfError');
    var okEl = document.getElementById('cfSuccess');

    if (cScope) {
      cScope.addEventListener('input', function () {
        userEditedScope = true;
      });
    }

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cName').value || '').trim();
      var email = (document.getElementById('cEmail').value || '').trim();
      var phone = (document.getElementById('cPhone').value || '').trim();
      var city = (document.getElementById('cCity').value || '').trim();
      var scope = (document.getElementById('cScope3D').value || '').trim();
      var notes = (document.getElementById('cNotes').value || '').trim();
      var consent = document.getElementById('cConsent').checked;

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || !phone || !city || !consent) {
        if (errEl) {
          errEl.textContent = 'Please provide your full name, valid email address, direct phone, Central Florida city/neighborhood, and check the consultation box.';
          errEl.hidden = false;
        }
        if (okEl) okEl.hidden = true;
        return;
      }

      if (errEl) errEl.hidden = true;
      if (okEl) okEl.hidden = false;

      var subject = 'Private Showroom Consultation Request — ' + city + ' (' + name + ')';
      var bodyLines = [
        'Hello Simon, Tony & Giovanna (Gomez Contractors),',
        '',
        'We would like to schedule a private remodeling consultation at your Longwood showroom:',
        '',
        '• Homeowner Name: ' + name,
        '• Email: ' + email,
        '• Direct Phone: ' + phone,
        '• Neighborhood / City: ' + city,
        '• Selected 3D Architectural Scope: ' + scope,
        '• Project Goals & Notes: ' + (notes || 'To be discussed during consultation'),
        '',
        'Best regards,'
      ];

      window.location.href = 'mailto:office@gomezcontractors.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyLines.join('\n'));
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    runHeroEntrance();
    initNavigationAndModal();
    initResidencesMonograph();
    initComparisonSlider();
    initArchitecturalStudio3D();
    initConsultationForm();
  });
})();
