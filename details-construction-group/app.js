/* ==========================================================================
   DETAILS CONSTRUCTION GROUP — VISUAL WORLD #28 APPLICATION ENGINE
   - Accessible Line-by-Line Hero Entrance Choreography
   - Real-Time Three.js WebGL 3D Custom Cabinetry & Renovation Scope Studio
     (Open-Concept Kitchen, Primary Wet-Room Spa Suite, Covered Florida Lanai)
   - Multi-Angle Executed Central Florida Residences Monograph
   - Consultation Brief Sync -> info@detailscg.com
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. ACCESSIBLE LINE-BY-LINE HERO ENTRANCE CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function runHeroEntrance() {
    var h1 = document.getElementById('heroHeading');
    if (!h1) return;

    if (prefersReducedMotion) {
      document.documentElement.classList.add('m-enter-done');
      return;
    }

    var originalText = (h1.textContent || '').trim().replace(/\s+/g, ' ');
    if (!originalText) return;

    h1.setAttribute('aria-label', originalText);
    var words = originalText.split(' ');
    h1.textContent = '';

    var wordSpans = [];
    for (var i = 0; i < words.length; i++) {
      var span = document.createElement('span');
      span.textContent = words[i];
      span.style.display = 'inline-block';
      span.setAttribute('aria-hidden', 'true');
      h1.appendChild(span);
      if (i < words.length - 1) {
        h1.appendChild(document.createTextNode(' '));
      }
      wordSpans.push(span);
    }

    var lines = [];
    var currentLine = [];
    var lastTop = null;

    for (var j = 0; j < wordSpans.length; j++) {
      var top = Math.round(wordSpans[j].offsetTop);
      if (lastTop === null || Math.abs(top - lastTop) <= 6) {
        currentLine.push(wordSpans[j].textContent);
        lastTop = top;
      } else {
        lines.push(currentLine.join(' '));
        currentLine = [wordSpans[j].textContent];
        lastTop = top;
      }
    }
    if (currentLine.length) {
      lines.push(currentLine.join(' '));
    }

    h1.textContent = '';
    for (var k = 0; k < lines.length; k++) {
      var mask = document.createElement('span');
      mask.className = 'hero-line-mask';
      mask.setAttribute('aria-hidden', 'true');

      var inner = document.createElement('span');
      inner.className = 'hero-line-inner';
      inner.style.transitionDelay = (k * 75) + 'ms';
      inner.textContent = lines[k];

      mask.appendChild(inner);
      h1.appendChild(mask);
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add('m-enter-done');
      });
    });

    setTimeout(function () {
      if (h1 && originalText) {
        h1.textContent = originalText;
        h1.removeAttribute('aria-label');
      }
    }, 1050);
  }

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function closeDrawer() {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    }

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeDrawer();
      } else {
        toggle.setAttribute('aria-expanded', 'true');
        drawer.hidden = false;
      }
    });

    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeDrawer);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. REAL-TIME THREE.JS WEBGL 3D CUSTOM CABINETRY & RENOVATION SCOPE STUDIO
     ------------------------------------------------------------------------ */
  var PALETTES = {
    oak_calacatta: {
      label: 'Rift White Oak + Calacatta',
      woodBase: '#C49D71',
      woodGrain: '#A47D53',
      perimeterWood: '#F1EEE8',
      stoneBase: '#F6F4F0',
      stoneVein: '#C7C1B8',
      hardware: 0xB89352,
      floorBase: '#B9946B',
      floorGrain: '#9A7650'
    },
    maple_granite: {
      label: 'Natural Maple + Fantasy Stone',
      woodBase: '#CB8E58',
      woodGrain: '#A66B38',
      perimeterWood: '#CB8E58',
      stoneBase: '#B6B9B4',
      stoneVein: '#7B807B',
      hardware: 0x35393D,
      floorBase: '#DFDBD3',
      floorGrain: '#C7C2B8'
    },
    alabaster_viola: {
      label: 'Alabaster Shaker + Veined Marble',
      woodBase: '#EFECE6',
      woodGrain: '#DDD8CE',
      perimeterWood: '#EFECE6',
      stoneBase: '#F5F2F3',
      stoneVein: '#9A7E86',
      hardware: 0xB89352,
      floorBase: '#AE8961',
      floorGrain: '#8D6A45'
    },
    walnut_soapstone: {
      label: 'Espresso Walnut + Soapstone',
      woodBase: '#53392B',
      woodGrain: '#38241A',
      perimeterWood: '#EAE6DF',
      stoneBase: '#32383D',
      stoneVein: '#59626A',
      hardware: 0xC6A15B,
      floorBase: '#C8A780',
      floorGrain: '#A88660'
    }
  };

  var SCOPE_META = {
    kitchen: {
      hud: 'Open-Concept Kitchen & Waterfall Island',
      shortScope: 'Kitchen + Waterfall Island',
      formType: 'Custom Kitchen & In-House Cabinetry',
      lblWidth: 'Kitchen Span',
      lblDepth: 'Room Depth',
      lblJoinery: 'Inspect Drawers & Shaker Doors',
      permit: 'Structural LVL + MEP Permit',
      timelineBase: [7, 9],
      linearFactor: 1.72
    },
    bath: {
      hud: 'Primary Wet-Room Spa & Fluted Vanity',
      shortScope: 'Primary Wet-Room Spa',
      formType: 'Primary Bathroom / Wet-Room Suite',
      lblWidth: 'Suite Span',
      lblDepth: 'Wet-Room Depth',
      lblJoinery: 'Open Fluted Drawers & Glass Door',
      permit: 'Slab Plumbing + Wet-Room Permit',
      timelineBase: [6, 8],
      linearFactor: 0.85
    },
    lanai: {
      hud: 'Covered Lanai & Summer Kitchen',
      shortScope: 'Lanai Summer Kitchen',
      formType: 'Covered Lanai & Summer Kitchen',
      lblWidth: 'Lanai Canopy Span',
      lblDepth: 'Patio Depth',
      lblJoinery: 'Open Grill Hood & Outdoor Cabinetry',
      permit: 'Orange/Seminole Outdoor & Gas Permit',
      timelineBase: [5, 7],
      linearFactor: 1.25
    }
  };

  function createWoodTexture(baseHex, grainHex, fluted) {
    var canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    if (fluted) {
      for (var x = 0; x < 256; x += 8) {
        ctx.fillStyle = grainHex;
        ctx.globalAlpha = 0.34;
        ctx.fillRect(x, 0, 2, 256);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.12;
        ctx.fillRect(x + 2, 0, 2, 256);
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.strokeStyle = grainHex;
      ctx.lineWidth = 1.4;
      for (var i = 0; i < 46; i++) {
        ctx.globalAlpha = 0.12 + (i % 5) * 0.03;
        var y = (i * 5.6) % 256;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + ((i % 3) - 1) * 4, 170, y - ((i % 3) - 1) * 4, 256, y + 1);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function createStoneTexture(baseHex, veinHex) {
    var canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = veinHex;
    for (var i = 0; i < 14; i++) {
      ctx.globalAlpha = 0.16 + (i % 4) * 0.06;
      ctx.lineWidth = 1 + (i % 3) * 0.8;
      ctx.beginPath();
      var startX = (i * 37) % 256;
      var startY = (i * 19) % 256;
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(
        (startX + 60) % 256,
        (startY + 34) % 256,
        (startX + 130) % 256,
        (startY + 78) % 256,
        (startX + 200) % 256,
        (startY + 115) % 256
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function initStudio3D() {
    var canvas = document.getElementById('dcgCanvas3D');
    var wrap = document.getElementById('dcgWebglWrap');
    var fallback = document.getElementById('dcgFallback');
    if (!canvas || !wrap) return;

    if (typeof window.THREE === 'undefined') {
      canvas.hidden = true;
      if (fallback) fallback.hidden = false;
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
      canvas.hidden = true;
      if (fallback) fallback.hidden = false;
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
    var camera = new THREE.PerspectiveCamera(37, 16 / 10, 0.1, 80);

    var state = {
      scope: 'kitchen',
      widthFt: 18,
      depthFt: 15,
      joineryPct: 45,
      finish: 'oak_calacatta',
      lighting: 'day',
      autoOrbit: !prefersReducedMotion,
      isVisible: true,
      isDragging: false,
      prevX: 0,
      prevY: 0,
      theta: 0.56,
      phi: 1.11,
      radius: 8.2,
      targetTheta: 0.56,
      targetPhi: 1.11,
      targetRadius: 8.2,
      aspectScale: 1.0,
      lookY: 0.84
    };

    /* Lights */
    var hemiLight = new THREE.HemisphereLight(0xF6F8FC, 0x7E7368, 0.78);
    scene.add(hemiLight);

    var sunLight = new THREE.DirectionalLight(0xFFF6EA, 1.05);
    sunLight.position.set(5.5, 8.2, 6.4);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 24;
    var d = 6.2;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0008;
    scene.add(sunLight);

    var fillLight = new THREE.DirectionalLight(0xD3E4F4, 0.36);
    fillLight.position.set(-5.0, 4.0, 3.5);
    scene.add(fillLight);

    var coveLight1 = new THREE.PointLight(0xFFCA8A, 0.45, 7.5);
    coveLight1.position.set(0, 1.55, -1.2);
    scene.add(coveLight1);

    var coveLight2 = new THREE.PointLight(0xFFD29D, 0.35, 6.5);
    coveLight2.position.set(0.4, 2.25, 0.4);
    scene.add(coveLight2);

    /* Root architectural group & animated joinery references */
    var archRoot = new THREE.Group();
    scene.add(archRoot);

    var animatedDrawers = [];
    var animatedDoors = [];
    var animatedHoods = [];
    var ledStrips = [];
    var disposableTextures = [];
    var disposableGeometries = [];
    var disposableMaterials = [];

    function trackMat(mat) {
      disposableMaterials.push(mat);
      return mat;
    }

    function trackGeo(geo) {
      disposableGeometries.push(geo);
      return geo;
    }

    function trackTex(tex) {
      disposableTextures.push(tex);
      return tex;
    }

    function clearArchitecture() {
      while (archRoot.children.length > 0) {
        archRoot.remove(archRoot.children[0]);
      }
      for (var i = 0; i < disposableGeometries.length; i++) {
        disposableGeometries[i].dispose();
      }
      for (var j = 0; j < disposableMaterials.length; j++) {
        disposableMaterials[j].dispose();
      }
      for (var k = 0; k < disposableTextures.length; k++) {
        disposableTextures[k].dispose();
      }
      disposableGeometries = [];
      disposableMaterials = [];
      disposableTextures = [];
      animatedDrawers = [];
      animatedDoors = [];
      animatedHoods = [];
      ledStrips = [];
    }

    function makeBox(w, h, dGeo, mat, x, y, z, castShadow, receiveShadow) {
      var mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, dGeo)), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = castShadow !== false;
      mesh.receiveShadow = receiveShadow !== false;
      return mesh;
    }

    function applyJoineryArticulation() {
      var t = state.joineryPct / 100;
      for (var i = 0; i < animatedDrawers.length; i++) {
        var dr = animatedDrawers[i];
        dr.group.position.z = dr.closedZ + dr.travel * t;
      }
      for (var j = 0; j < animatedDoors.length; j++) {
        var door = animatedDoors[j];
        door.pivot.rotation.y = door.sign * door.maxAngle * t;
      }
      for (var k = 0; k < animatedHoods.length; k++) {
        var hd = animatedHoods[k];
        hd.pivot.rotation.x = -hd.maxAngle * t;
      }
    }

    function applyLightingState() {
      var isEvening = state.lighting === 'evening';
      if (isEvening) {
        hemiLight.intensity = 0.36;
        sunLight.intensity = 0.42;
        sunLight.color.setHex(0xAEC8E8);
        fillLight.intensity = 0.24;
        coveLight1.intensity = 1.15;
        coveLight2.intensity = 0.92;
      } else {
        hemiLight.intensity = 0.82;
        sunLight.intensity = 1.08;
        sunLight.color.setHex(0xFFF6EA);
        fillLight.intensity = 0.38;
        coveLight1.intensity = 0.35;
        coveLight2.intensity = 0.22;
      }

      for (var i = 0; i < ledStrips.length; i++) {
        ledStrips[i].emissiveIntensity = isEvening ? 1.45 : 0.42;
      }
    }

    function buildArchitecture() {
      clearArchitecture();

      var pal = PALETTES[state.finish] || PALETTES.oak_calacatta;
      var scaleFT = 0.24; // 1 ft = 0.24 WebGL units (18 ft = 4.32u)
      var roomW = state.widthFt * scaleFT;
      var roomD = state.depthFt * scaleFT;
      var wallH = 2.42;

      var texAccentWood = trackTex(createWoodTexture(pal.woodBase, pal.woodGrain, state.scope === 'bath'));
      texAccentWood.repeat.set(2, 2);

      var texPerimeterWood = trackTex(createWoodTexture(pal.perimeterWood, pal.woodGrain, false));
      texPerimeterWood.repeat.set(2, 2);

      var texStone = trackTex(createStoneTexture(pal.stoneBase, pal.stoneVein));
      texStone.repeat.set(2, 2);

      var texFloorWood = trackTex(createWoodTexture(pal.floorBase, pal.floorGrain, false));
      texFloorWood.repeat.set(4, 4);

      var matAccentWood = trackMat(new THREE.MeshStandardMaterial({
        map: texAccentWood,
        roughness: 0.46,
        metalness: 0.04
      }));

      var matPerimWood = trackMat(new THREE.MeshStandardMaterial({
        map: texPerimeterWood,
        roughness: 0.52,
        metalness: 0.03
      }));

      var matDrawerBox = trackMat(new THREE.MeshStandardMaterial({
        color: 0xD9B384,
        roughness: 0.55
      }));

      var matStone = trackMat(new THREE.MeshStandardMaterial({
        map: texStone,
        roughness: 0.24,
        metalness: 0.05
      }));

      var matWall = trackMat(new THREE.MeshStandardMaterial({
        color: 0xF3F1EC,
        roughness: 0.86
      }));

      var matHardware = trackMat(new THREE.MeshStandardMaterial({
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.82
      }));

      var matStainless = trackMat(new THREE.MeshStandardMaterial({
        color: 0xC9CFD5,
        roughness: 0.26,
        metalness: 0.78
      }));

      var matDarkIron = trackMat(new THREE.MeshStandardMaterial({
        color: 0x1F252B,
        roughness: 0.4,
        metalness: 0.65
      }));

      var matLed = trackMat(new THREE.MeshStandardMaterial({
        color: 0xFFE3B8,
        emissive: 0xFFB969,
        emissiveIntensity: 0.5
      }));
      ledStrips.push(matLed);

      /* Architectural Plinth Slab */
      var plinth = makeBox(roomW + 0.28, 0.14, roomD + 0.28, trackMat(new THREE.MeshStandardMaterial({
        color: 0x263340,
        roughness: 0.75
      })), 0, -0.07, 0, false, true);
      archRoot.add(plinth);

      if (state.scope === 'kitchen') {
        /* --------------------------------------------------------------
           SCENE A: OPEN-CONCEPT KITCHEN & CUSTOM WATERFALL ISLAND
           -------------------------------------------------------------- */
        var matFloor = trackMat(new THREE.MeshStandardMaterial({
          map: texFloorWood,
          roughness: 0.52
        }));
        archRoot.add(makeBox(roomW, 0.05, roomD, matFloor, 0, 0.025, 0, false, true));

        /* Back & Left Architectural Walls */
        var backZ = -roomD / 2 + 0.06;
        var leftX = -roomW / 2 + 0.06;
        archRoot.add(makeBox(roomW, wallH, 0.12, matWall, 0, wallH / 2, backZ, true, true));
        archRoot.add(makeBox(0.12, wallH, roomD, matWall, leftX, wallH / 2, 0, true, true));

        /* Exposed Structural LVL / Timber Header Beam across ceiling */
        var matBeam = trackMat(new THREE.MeshStandardMaterial({
          color: 0x8B6341,
          roughness: 0.58
        }));
        archRoot.add(makeBox(roomW, 0.18, 0.2, matBeam, 0, wallH - 0.08, 0.15, true, false));
        archRoot.add(makeBox(roomW, 0.14, 0.16, matBeam, 0, wallH - 0.06, -roomD * 0.26, true, false));

        /* Back Perimeter Cabinetry & Slab Backsplash */
        var cabD = 0.56;
        var cabH = 0.84;
        var runW = roomW - 0.34;
        var runCenterX = 0.06;
        var cabZ = backZ + 0.06 + cabD / 2;

        /* Full-height veined stone backsplash */
        archRoot.add(makeBox(runW, 1.35, 0.03, matStone, runCenterX, 1.45, backZ + 0.075, false, true));

        /* Refrigerator Tower on Left of Back Run */
        var fridgeW = 0.76;
        var fridgeX = -runW / 2 + fridgeW / 2 + 0.08;
        archRoot.add(makeBox(fridgeW + 0.06, 2.22, cabD + 0.08, matPerimWood, fridgeX, 1.11, cabZ + 0.02, true, true));
        archRoot.add(makeBox(fridgeW * 0.48, 1.32, 0.04, matStainless, fridgeX - fridgeW * 0.25, 1.45, cabZ + cabD / 2 + 0.07, true, false));
        archRoot.add(makeBox(fridgeW * 0.48, 1.32, 0.04, matStainless, fridgeX + fridgeW * 0.25, 1.45, cabZ + cabD / 2 + 0.07, true, false));
        archRoot.add(makeBox(fridgeW * 0.98, 0.62, 0.04, matStainless, fridgeX, 0.44, cabZ + cabD / 2 + 0.07, true, false));

        /* Remaining Counter Run & 36" Professional Range */
        var counterStartX = fridgeX + fridgeW / 2 + 0.04;
        var counterEndX = roomW / 2 - 0.12;
        var counterW = counterEndX - counterStartX;
        var counterMidX = (counterStartX + counterEndX) / 2;

        /* Base cabinet carcass + countertop */
        archRoot.add(makeBox(counterW, 0.1, cabD - 0.06, matDarkIron, counterMidX, 0.05, cabZ - 0.02, false, true));
        archRoot.add(makeBox(counterW, cabH - 0.1, cabD, matPerimWood, counterMidX, 0.1 + (cabH - 0.1) / 2, cabZ, true, true));
        archRoot.add(makeBox(counterW + 0.02, 0.05, cabD + 0.04, matStone, counterMidX, cabH + 0.025, cabZ + 0.01, true, true));

        /* 36" Stainless Range in center of counter run */
        var rangeW = 0.82;
        archRoot.add(makeBox(rangeW, cabH + 0.04, cabD + 0.07, matStainless, counterMidX, (cabH + 0.04) / 2, cabZ + 0.03, true, true));
        archRoot.add(makeBox(rangeW - 0.08, 0.46, 0.03, matDarkIron, counterMidX, 0.42, cabZ + cabD / 2 + 0.075, false, false));
        archRoot.add(makeBox(rangeW - 0.06, 0.03, cabD - 0.06, matDarkIron, counterMidX, cabH + 0.065, cabZ + 0.02, false, false));

        /* Custom Architectural Tapered Range Hood */
        archRoot.add(makeBox(rangeW + 0.08, 0.24, 0.48, matStone, counterMidX, 1.62, cabZ - 0.03, true, true));
        archRoot.add(makeBox(rangeW - 0.16, 0.68, 0.36, matPerimWood, counterMidX, 2.06, cabZ - 0.08, true, true));

        /* Flanking Ceiling-Height Upper Shaker Cabinets + Articulating Doors + Under-Cab LEDs */
        var sideSpan = (counterW - rangeW - 0.14) / 2;
        if (sideSpan > 0.35) {
          var leftUpX = counterStartX + sideSpan / 2;
          var rightUpX = counterEndX - sideSpan / 2;
          var upD = 0.36;
          var upZ = backZ + 0.06 + upD / 2;

          [leftUpX, rightUpX].forEach(function (ux, idx) {
            archRoot.add(makeBox(sideSpan, 0.94, upD, matPerimWood, ux, 1.9, upZ, true, true));
            archRoot.add(makeBox(sideSpan - 0.06, 0.025, 0.04, matLed, ux, 1.42, upZ + 0.08, false, false));

            /* Articulating upper Shaker door */
            var doorPivot = new THREE.Group();
            var hingeSide = idx === 0 ? -1 : 1;
            doorPivot.position.set(ux + hingeSide * (sideSpan * 0.46), 1.9, upZ + upD / 2 + 0.01);
            var doorPanel = makeBox(sideSpan * 0.92, 0.88, 0.03, matPerimWood, -hingeSide * (sideSpan * 0.46), 0, 0.015, true, false);
            var pull = makeBox(0.02, 0.16, 0.03, matHardware, -hingeSide * (sideSpan * 0.82), -0.22, 0.04, false, false);
            doorPivot.add(doorPanel);
            doorPivot.add(pull);
            archRoot.add(doorPivot);

            animatedDoors.push({
              pivot: doorPivot,
              sign: hingeSide === -1 ? -1 : 1,
              maxAngle: 0.78
            });
          });
        }

        /* Left Wall Tall Pantry / Coffee Bar Window */
        var winZ = 0.25;
        archRoot.add(makeBox(0.06, 1.25, Math.min(1.5, roomD * 0.42), trackMat(new THREE.MeshStandardMaterial({
          color: 0xD9EAF8,
          emissive: state.lighting === 'day' ? 0xB8D8F2 : 0x22364A,
          emissiveIntensity: state.lighting === 'day' ? 0.55 : 0.25,
          roughness: 0.15
        })), leftX + 0.06, 1.42, winZ, false, false));

        /* CENTERPIECE CUSTOM WATERFALL SEATING ISLAND (Kevin Irwin In-House Millwork) */
        var islW = Math.max(1.75, Math.min(roomW - 1.25, roomW * 0.62));
        var islD = 0.96;
        var islH = 0.88;
        var islZ = 0.28;
        var islX = 0.14;

        /* Island Base Carcass in Selected Hardwood */
        archRoot.add(makeBox(islW - 0.1, islH - 0.05, islD - 0.22, matAccentWood, islX, (islH - 0.05) / 2, islZ - 0.08, true, true));

        /* Mitered Stone Waterfall Top + Left/Right Waterfall Legs */
        var stoneThick = 0.055;
        archRoot.add(makeBox(islW, stoneThick, islD, matStone, islX, islH, islZ, true, true));
        archRoot.add(makeBox(stoneThick, islH, islD, matStone, islX - islW / 2 + stoneThick / 2, islH / 2, islZ, true, true));
        archRoot.add(makeBox(stoneThick, islH, islD, matStone, islX + islW / 2 - stoneThick / 2, islH / 2, islZ, true, true));

        /* Undermount Basin & Brass Gooseneck Faucet on Island */
        archRoot.add(makeBox(0.58, 0.02, 0.38, matStainless, islX - 0.18, islH + 0.02, islZ - 0.08, false, false));
        archRoot.add(makeBox(0.035, 0.28, 0.035, matHardware, islX - 0.18, islH + 0.16, islZ - 0.28, true, false));
        archRoot.add(makeBox(0.035, 0.035, 0.15, matHardware, islX - 0.18, islH + 0.29, islZ - 0.22, true, false));

        /* Under-counter Warm LED Reveal along Seating Overhang */
        archRoot.add(makeBox(islW - 0.16, 0.025, 0.03, matLed, islX, islH - 0.045, islZ + 0.16, false, false));

        /* Articulating Soft-Close Dovetail Drawers on Front/Chef Visible Face for Clear Inspection */
        var numBanks = 3;
        var bankW = (islW - 0.22) / numBanks;
        for (var b = 0; b < numBanks; b++) {
          var bx = islX - (islW - 0.22) / 2 + bankW * (b + 0.5);
          [0.24, 0.58].forEach(function (dy, rowIdx) {
            var drGroup = new THREE.Group();
            var closedZ = islZ - 0.08 - (islD - 0.22) / 2;
            drGroup.position.set(bx, dy, closedZ);

            /* Drawer Front + Brass Pull + Maple Dovetail Drawer Box */
            var face = makeBox(bankW - 0.03, 0.28, 0.035, matAccentWood, 0, 0, -0.02, true, true);
            var hdl = makeBox(0.16, 0.02, 0.03, matHardware, 0, 0.05, -0.05, false, false);
            var box = makeBox(bankW - 0.08, 0.2, 0.36, matDrawerBox, 0, -0.02, 0.18, true, false);
            drGroup.add(face);
            drGroup.add(hdl);
            drGroup.add(box);
            archRoot.add(drGroup);

            animatedDrawers.push({
              group: drGroup,
              closedZ: closedZ,
              travel: -(rowIdx === 1 ? 0.34 : 0.22) * (b === 1 ? 0.65 : 1)
            });
          });
        }

        /* 3 Architectural Counter Stools on Seating Side (+Z) */
        var stoolCount = 3;
        var stoolSpacing = (islW - 0.45) / stoolCount;
        for (var s = 0; s < stoolCount; s++) {
          var sx = islX - (islW - 0.45) / 2 + stoolSpacing * (s + 0.5);
          var sz = islZ + islD / 2 + 0.22;
          archRoot.add(makeBox(0.32, 0.05, 0.3, matAccentWood, sx, 0.61, sz, true, true));
          archRoot.add(makeBox(0.32, 0.16, 0.045, matAccentWood, sx, 0.71, sz + 0.13, true, false));
          archRoot.add(makeBox(0.035, 0.6, 0.035, matDarkIron, sx - 0.12, 0.3, sz - 0.1, true, false));
          archRoot.add(makeBox(0.035, 0.6, 0.035, matDarkIron, sx + 0.12, 0.3, sz - 0.1, true, false));
          archRoot.add(makeBox(0.035, 0.6, 0.035, matDarkIron, sx - 0.12, 0.3, sz + 0.1, true, false));
          archRoot.add(makeBox(0.035, 0.6, 0.035, matDarkIron, sx + 0.12, 0.3, sz + 0.1, true, false));
        }

        coveLight1.position.set(islX, 1.9, islZ);
        coveLight2.position.set(counterMidX, 1.5, cabZ + 0.2);

      } else if (state.scope === 'bath') {
        /* --------------------------------------------------------------
           SCENE B: PRIMARY WET-ROOM SPA SUITE (INSPIRED BY real-work-09.jpg)
           -------------------------------------------------------------- */
        archRoot.add(makeBox(roomW, 0.05, roomD, matStone, 0, 0.025, 0, false, true));

        var bBackZ = -roomD / 2 + 0.06;
        var bLeftX = -roomW / 2 + 0.06;
        archRoot.add(makeBox(roomW, wallH, 0.12, matStone, 0, wallH / 2, bBackZ, true, true));
        archRoot.add(makeBox(0.12, wallH, roomD, matWall, bLeftX, wallH / 2, 0, true, true));

        /* Wall-to-Wall Floating Vertical-Fluted Double Vanity on Left/Back Zone */
        var vanW = Math.min(2.15, roomW * 0.52);
        var vanD = 0.54;
        var vanH = 0.52;
        var vanX = -roomW / 2 + 0.24 + vanW / 2;
        var vanZ = bBackZ + 0.06 + vanD / 2;
        var vanY = 0.56;

        archRoot.add(makeBox(vanW, vanH, vanD, matAccentWood, vanX, vanY, vanZ, true, true));
        archRoot.add(makeBox(vanW + 0.04, 0.06, vanD + 0.03, matStone, vanX, vanY + vanH / 2 + 0.03, vanZ + 0.01, true, true));
        /* Under-vanity floating toe-kick 2700K LED halo */
        archRoot.add(makeBox(vanW - 0.1, 0.025, 0.04, matLed, vanX, vanY - vanH / 2 - 0.02, vanZ + 0.12, false, false));

        /* Dual sinks + brass wall faucets */
        [-vanW * 0.26, vanW * 0.26].forEach(function (dx) {
          archRoot.add(makeBox(0.42, 0.015, 0.28, matStainless, vanX + dx, vanY + vanH / 2 + 0.065, vanZ + 0.02, false, false));
          archRoot.add(makeBox(0.03, 0.03, 0.14, matHardware, vanX + dx, vanY + vanH / 2 + 0.2, bBackZ + 0.14, false, false));
        });

        /* Wide Backlit Architectural Vanity Mirror */
        archRoot.add(makeBox(vanW - 0.08, 1.02, 0.025, matLed, vanX, 1.56, bBackZ + 0.075, false, false));
        archRoot.add(makeBox(vanW - 0.14, 0.96, 0.03, trackMat(new THREE.MeshStandardMaterial({
          color: 0xDCE6EE,
          roughness: 0.08,
          metalness: 0.85
        })), vanX, 1.56, bBackZ + 0.09, false, false));

        /* 4 Articulating Fluted Vanity Drawers */
        var colW = (vanW - 0.08) / 2;
        for (var vc = 0; vc < 2; vc++) {
          var vcx = vanX - (vanW - 0.08) / 4 + vc * ((vanW - 0.08) / 2);
          var vDr = new THREE.Group();
          var vClosedZ = vanZ + vanD / 2;
          vDr.position.set(vcx, vanY, vClosedZ);
          vDr.add(makeBox(colW - 0.03, vanH - 0.06, 0.035, matAccentWood, 0, 0, 0.018, true, true));
          vDr.add(makeBox(0.18, 0.022, 0.03, matHardware, 0, 0.12, 0.045, false, false));
          vDr.add(makeBox(colW - 0.09, vanH - 0.16, 0.36, matDrawerBox, 0, -0.02, -0.18, true, false));
          archRoot.add(vDr);

          animatedDrawers.push({
            group: vDr,
            closedZ: vClosedZ,
            travel: 0.34
          });
        }

        /* ZERO-THRESHOLD WET ROOM ZONE ON RIGHT SIDE (Black Steel-Framed Glass + Soaking Tub + Rain Shower) */
        var wetW = Math.max(1.45, roomW - vanW - 0.42);
        var wetX = roomW / 2 - wetW / 2 - 0.12;
        var glassZ = 0.16;
        var glassH = 2.18;

        var matGlass = trackMat(new THREE.MeshStandardMaterial({
          color: 0xD8ECF8,
          transparent: true,
          opacity: 0.28,
          roughness: 0.08,
          metalness: 0.15
        }));

        /* Fixed Right Glass Panel with Matte Black Steel Grid Mullions */
        var fixedW = wetW * 0.52;
        var fixedX = wetX + wetW / 2 - fixedW / 2;
        archRoot.add(makeBox(fixedW, glassH, 0.025, matGlass, fixedX, glassH / 2, glassZ, false, false));
        archRoot.add(makeBox(fixedW, 0.035, 0.04, matDarkIron, fixedX, glassH, glassZ, true, false));
        archRoot.add(makeBox(fixedW, 0.03, 0.04, matDarkIron, fixedX, glassH * 0.5, glassZ, true, false));
        archRoot.add(makeBox(0.035, glassH, 0.04, matDarkIron, fixedX + fixedW / 2, glassH / 2, glassZ, true, false));
        archRoot.add(makeBox(0.035, glassH, 0.04, matDarkIron, fixedX - fixedW / 2, glassH / 2, glassZ, true, false));

        /* Hinged Glass Wet-Room Door (Swings Open with #joineryOpen!) */
        var doorW = wetW * 0.46;
        var hingeX = fixedX - fixedW / 2 - 0.02;
        var glassDoorPivot = new THREE.Group();
        glassDoorPivot.position.set(hingeX, 0, glassZ);
        glassDoorPivot.add(makeBox(doorW, glassH - 0.04, 0.025, matGlass, -doorW / 2, (glassH - 0.04) / 2, 0, false, false));
        glassDoorPivot.add(makeBox(doorW, 0.03, 0.038, matDarkIron, -doorW / 2, glassH - 0.04, 0, true, false));
        glassDoorPivot.add(makeBox(0.03, glassH - 0.04, 0.038, matDarkIron, -doorW, (glassH - 0.04) / 2, 0, true, false));
        glassDoorPivot.add(makeBox(0.025, 0.24, 0.06, matHardware, -doorW + 0.08, 1.05, 0.03, false, false));
        archRoot.add(glassDoorPivot);

        animatedDoors.push({
          pivot: glassDoorPivot,
          sign: 1,
          maxAngle: 0.95
        });

        /* Sculptural Freestanding Oval Soaking Tub inside Wet Room */
        var matTub = trackMat(new THREE.MeshStandardMaterial({
          color: 0xFFFFFF,
          roughness: 0.18
        }));
        var tubGeo = trackGeo(new THREE.CylinderGeometry(0.42, 0.36, 0.56, 28));
        var tubMesh = new THREE.Mesh(tubGeo, matTub);
        tubMesh.scale.set(1.55, 1, 0.88);
        tubMesh.position.set(wetX + 0.08, 0.3, -0.35);
        tubMesh.castShadow = true;
        tubMesh.receiveShadow = true;
        archRoot.add(tubMesh);

        /* Illuminated Fluted Marble Shower Niche & Brass Rain Shower */
        archRoot.add(makeBox(0.62, 0.32, 0.04, matAccentWood, wetX - 0.15, 1.38, bBackZ + 0.08, false, false));
        archRoot.add(makeBox(0.58, 0.025, 0.045, matLed, wetX - 0.15, 1.52, bBackZ + 0.09, false, false));
        archRoot.add(makeBox(0.28, 0.02, 0.28, matHardware, wetX - 0.15, 2.15, bBackZ + 0.42, true, false));

        coveLight1.position.set(vanX, 1.7, vanZ + 0.4);
        coveLight2.position.set(wetX, 1.9, -0.2);

      } else {
        /* --------------------------------------------------------------
           SCENE C: COVERED FLORIDA LANAI & BUILT-IN SUMMER KITCHEN
           -------------------------------------------------------------- */
        var matTravertine = trackMat(new THREE.MeshStandardMaterial({
          color: 0xDED7CA,
          roughness: 0.68
        }));
        archRoot.add(makeBox(roomW, 0.05, roomD * 0.78, matTravertine, 0, 0.025, -roomD * 0.11, false, true));

        /* Glowing Turquoise Florida Pool Edge along Front Foreground */
        var poolD = roomD * 0.22;
        var poolZ = roomD / 2 - poolD / 2;
        archRoot.add(makeBox(roomW, 0.07, 0.12, matStone, 0, 0.038, poolZ - poolD / 2, true, true));
        var matPoolWater = trackMat(new THREE.MeshStandardMaterial({
          color: 0x269AB2,
          emissive: 0x135E70,
          emissiveIntensity: state.lighting === 'evening' ? 0.85 : 0.35,
          roughness: 0.14
        }));
        archRoot.add(makeBox(roomW, 0.04, poolD, matPoolWater, 0, 0.015, poolZ, false, true));

        /* Stucco Lanai Feature Back Wall + Architectural Columns + Coffered Cypress Canopy */
        var lBackZ = -roomD / 2 + 0.08;
        archRoot.add(makeBox(roomW * 0.82, 2.28, 0.16, matWall, 0, 1.14, lBackZ, true, true));

        var colOffset = roomW / 2 - 0.18;
        var frontColZ = roomD * 0.22;
        [-colOffset, colOffset].forEach(function (cx) {
          archRoot.add(makeBox(0.24, 2.34, 0.24, matWall, cx, 1.17, frontColZ, true, true));
          archRoot.add(makeBox(0.28, 0.38, 0.28, matStone, cx, 0.19, frontColZ, true, true));
        });

        /* Cypress Tongue-and-Groove Overhead Canopy Frame (Open-top beams so Overhead Plan works!) */
        var matCypress = trackMat(new THREE.MeshStandardMaterial({
          color: 0x9C6B43,
          roughness: 0.55
        }));
        var canopyD = frontColZ - lBackZ + 0.2;
        var canopyZ = (frontColZ + lBackZ) / 2;
        archRoot.add(makeBox(roomW, 0.14, 0.18, matCypress, 0, 2.34, frontColZ, true, false));
        archRoot.add(makeBox(roomW, 0.14, 0.18, matCypress, 0, 2.34, lBackZ + 0.06, true, false));
        for (var rb = -2; rb <= 2; rb++) {
          archRoot.add(makeBox(0.12, 0.12, canopyD, matCypress, rb * (roomW * 0.21), 2.32, canopyZ, true, false));
        }
        archRoot.add(makeBox(roomW - 0.4, 0.025, 0.04, matLed, 0, 2.26, frontColZ - 0.08, false, false));
        archRoot.add(makeBox(roomW - 0.4, 0.025, 0.04, matLed, 0, 2.26, lBackZ + 0.2, false, false));

        /* Built-In Outdoor Summer Kitchen Run + Stainless BBQ Grill + Vent Hood */
        var skW = roomW * 0.72;
        var skD = 0.62;
        var skH = 0.88;
        var skZ = lBackZ + 0.1 + skD / 2;

        archRoot.add(makeBox(skW, skH, skD, matAccentWood, 0, skH / 2, skZ, true, true));
        archRoot.add(makeBox(skW + 0.06, 0.055, skD + 0.05, matStone, 0, skH + 0.028, skZ + 0.01, true, true));

        /* Built-In 42" Stainless BBQ Grill with Pivoting Hood! */
        var grillW = 0.88;
        archRoot.add(makeBox(grillW, 0.22, skD - 0.06, matStainless, 0, skH + 0.06, skZ + 0.02, true, true));
        archRoot.add(makeBox(grillW - 0.1, 0.02, skD - 0.16, matDarkIron, 0, skH + 0.175, skZ + 0.02, false, false));

        var grillHoodPivot = new THREE.Group();
        grillHoodPivot.position.set(0, skH + 0.17, skZ - 0.18);
        grillHoodPivot.add(makeBox(grillW - 0.04, 0.22, 0.42, matStainless, 0, 0.11, 0.21, true, false));
        grillHoodPivot.add(makeBox(grillW * 0.6, 0.025, 0.04, matHardware, 0, 0.08, 0.44, false, false));
        archRoot.add(grillHoodPivot);

        animatedHoods.push({
          pivot: grillHoodPivot,
          maxAngle: 0.92
        });

        /* Overhead Stainless Exhaust Hood */
        archRoot.add(makeBox(grillW + 0.14, 0.3, 0.52, matStainless, 0, 1.82, skZ - 0.02, true, false));
        archRoot.add(makeBox(0.38, 0.42, 0.34, matStainless, 0, 2.12, skZ - 0.08, true, false));

        /* Articulating Outdoor Access Doors & Stainless Beverage Fridge */
        [-skW * 0.32, skW * 0.32].forEach(function (dx, idx) {
          if (idx === 1) {
            /* Glass-front outdoor beverage cooler */
            archRoot.add(makeBox(0.54, 0.74, 0.04, matStainless, dx, 0.44, skZ + skD / 2 + 0.02, true, false));
          } else {
            var oDoorPivot = new THREE.Group();
            oDoorPivot.position.set(dx - 0.26, 0.44, skZ + skD / 2 + 0.01);
            oDoorPivot.add(makeBox(0.52, 0.7, 0.035, matStainless, 0.26, 0, 0.015, true, false));
            oDoorPivot.add(makeBox(0.025, 0.18, 0.035, matHardware, 0.44, 0.06, 0.04, false, false));
            archRoot.add(oDoorPivot);
            animatedDoors.push({
              pivot: oDoorPivot,
              sign: -1,
              maxAngle: 0.85
            });
          }
        });

        /* Poolside Waterfall Bar Island */
        var barW = Math.min(2.1, skW * 0.78);
        var barZ = 0.08;
        archRoot.add(makeBox(barW, 0.92, 0.68, matAccentWood, 0, 0.46, barZ, true, true));
        archRoot.add(makeBox(barW + 0.08, 0.055, 0.82, matStone, 0, 0.95, barZ + 0.04, true, true));
        archRoot.add(makeBox(barW - 0.16, 0.025, 0.03, matLed, 0, 0.9, barZ + 0.36, false, false));

        coveLight1.position.set(0, 1.9, barZ);
        coveLight2.position.set(0, 1.65, skZ + 0.2);
      }

      applyJoineryArticulation();
      applyLightingState();
      syncReadouts();
    }

    function syncReadouts() {
      var meta = SCOPE_META[state.scope] || SCOPE_META.kitchen;
      var pal = PALETTES[state.finish] || PALETTES.oak_calacatta;
      var sqFt = Math.round(state.widthFt * state.depthFt);
      var linFt = ((state.widthFt + state.depthFt * 0.45) * meta.linearFactor * 0.68).toFixed(1);

      var sizeAdj = sqFt > 340 ? 2 : (sqFt < 190 ? -1 : 0);
      var wMin = Math.max(4, meta.timelineBase[0] + sizeAdj);
      var wMax = Math.max(wMin + 2, meta.timelineBase[1] + sizeAdj);

      var elHud = document.getElementById('hudScopeName');
      var elFoot = document.getElementById('mFootprint');
      var elLin = document.getElementById('mLinear');
      var elPerm = document.getElementById('mPermit');
      var elTime = document.getElementById('mTimeline');
      var outW = document.getElementById('outWidth');
      var outD = document.getElementById('outDepth');
      var outJ = document.getElementById('outJoinery');
      var lblW = document.getElementById('lblWidth');
      var lblD = document.getElementById('lblDepth');
      var lblJ = document.getElementById('lblJoinery');
      var scopeInput = document.getElementById('cScope3D');
      var cType = document.getElementById('cType');

      if (elHud) elHud.textContent = meta.hud;
      if (elFoot) elFoot.textContent = sqFt + ' sq. ft.';
      if (elLin) elLin.textContent = linFt + ' lin. ft.';
      if (elPerm) elPerm.textContent = meta.permit;
      if (elTime) elTime.textContent = wMin + '–' + wMax + ' Weeks';
      if (outW) outW.textContent = state.widthFt + "' 0\"";
      if (outD) outD.textContent = state.depthFt + "' 0\"";
      if (outJ) outJ.textContent = state.joineryPct + '%';
      if (lblW) lblW.textContent = meta.lblWidth;
      if (lblD) lblD.textContent = meta.lblDepth;
      if (lblJ) lblJ.textContent = meta.lblJoinery;

      if (scopeInput) {
        scopeInput.value =
          meta.shortScope + ' · ' +
          state.widthFt + "' × " + state.depthFt + "' (" + sqFt + ' sq. ft. · ' + linFt + ' lin. ft.) · ' +
          pal.label;
      }

      if (cType && meta.formType) {
        for (var i = 0; i < cType.options.length; i++) {
          if (cType.options[i].value === meta.formType) {
            cType.selectedIndex = i;
            break;
          }
        }
      }
    }

    /* Resize handling */
    function resizeRenderer() {
      var rect = wrap.getBoundingClientRect();
      var w = Math.max(280, Math.floor(rect.width));
      var h = Math.max(260, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      state.aspectScale = camera.aspect < 1.2 ? 1.22 : (camera.aspect < 1.45 ? 1.08 : 1.0);
      camera.updateProjectionMatrix();
    }

    resizeRenderer();
    window.addEventListener('resize', resizeRenderer);

    /* Orbit Controls (Pointer Drag + Wheel + Camera Presets) */
    wrap.addEventListener('pointerdown', function (e) {
      state.isDragging = true;
      state.prevX = e.clientX;
      state.prevY = e.clientY;
      state.autoOrbit = false;
      updateOrbitBtnUI();
      if (wrap.setPointerCapture) {
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    wrap.addEventListener('pointermove', function (e) {
      if (!state.isDragging) return;
      var dx = e.clientX - state.prevX;
      var dy = e.clientY - state.prevY;
      state.prevX = e.clientX;
      state.prevY = e.clientY;

      state.targetTheta -= dx * 0.0075;
      state.targetPhi = Math.max(0.24, Math.min(1.44, state.targetPhi - dy * 0.0065));
    });

    function endDrag() {
      state.isDragging = false;
    }
    wrap.addEventListener('pointerup', endDrag);
    wrap.addEventListener('pointercancel', endDrag);

    wrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      state.targetRadius = Math.max(4.6, Math.min(11.2, state.targetRadius + e.deltaY * 0.004));
    }, { passive: false });

    /* Camera Preset Buttons */
    var camPills = document.querySelectorAll('.cam-pill');
    for (var cp = 0; cp < camPills.length; cp++) {
      camPills[cp].addEventListener('click', function () {
        for (var x = 0; x < camPills.length; x++) {
          camPills[x].classList.remove('is-active');
        }
        this.classList.add('is-active');
        var mode = this.getAttribute('data-cam');
        state.autoOrbit = false;
        updateOrbitBtnUI();
        if (mode === 'elevation') {
          state.targetTheta = 0.02;
          state.targetPhi = 1.3;
          state.targetRadius = 7.6;
        } else if (mode === 'plan') {
          state.targetTheta = 0.01;
          state.targetPhi = 0.28;
          state.targetRadius = 8.9;
        } else {
          state.targetTheta = 0.56;
          state.targetPhi = 1.11;
          state.targetRadius = 8.2;
        }
      });
    }

    /* Orbit Pause/Play Button */
    var orbitBtn = document.getElementById('orbitToggleBtn');
    var svgPause = document.getElementById('svgPause');
    var svgPlay = document.getElementById('svgPlay');

    function updateOrbitBtnUI() {
      if (!orbitBtn || !svgPause || !svgPlay) return;
      orbitBtn.setAttribute('aria-pressed', state.autoOrbit ? 'false' : 'true');
      svgPause.hidden = !state.autoOrbit;
      svgPlay.hidden = state.autoOrbit;
    }
    updateOrbitBtnUI();

    if (orbitBtn) {
      orbitBtn.addEventListener('click', function () {
        state.autoOrbit = !state.autoOrbit;
        updateOrbitBtnUI();
      });
    }

    /* UI Controls Binding */
    var scopeBtns = document.querySelectorAll('.scope-btn');
    for (var sb = 0; sb < scopeBtns.length; sb++) {
      scopeBtns[sb].addEventListener('click', function () {
        for (var i = 0; i < scopeBtns.length; i++) {
          scopeBtns[i].classList.remove('is-active');
          scopeBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.scope = this.getAttribute('data-scope') || 'kitchen';
        buildArchitecture();
      });
    }

    var finishBtns = document.querySelectorAll('.finish-btn');
    for (var fb = 0; fb < finishBtns.length; fb++) {
      finishBtns[fb].addEventListener('click', function () {
        for (var i = 0; i < finishBtns.length; i++) {
          finishBtns[i].classList.remove('is-active');
          finishBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.finish = this.getAttribute('data-finish') || 'oak_calacatta';
        buildArchitecture();
      });
    }

    var lightBtns = document.querySelectorAll('.light-btn');
    for (var lb = 0; lb < lightBtns.length; lb++) {
      lightBtns[lb].addEventListener('click', function () {
        for (var i = 0; i < lightBtns.length; i++) {
          lightBtns[i].classList.remove('is-active');
          lightBtns[i].setAttribute('aria-checked', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-checked', 'true');
        state.lighting = this.getAttribute('data-light') || 'day';
        buildArchitecture();
      });
    }

    var inputW = document.getElementById('spanWidth');
    var inputD = document.getElementById('spanDepth');
    var inputJ = document.getElementById('joineryOpen');

    if (inputW) {
      inputW.addEventListener('input', function () {
        state.widthFt = parseInt(this.value, 10) || 18;
        buildArchitecture();
      });
    }

    if (inputD) {
      inputD.addEventListener('input', function () {
        state.depthFt = parseInt(this.value, 10) || 15;
        buildArchitecture();
      });
    }

    if (inputJ) {
      inputJ.addEventListener('input', function () {
        state.joineryPct = parseInt(this.value, 10) || 0;
        applyJoineryArticulation();
        syncReadouts();
      });
    }

    var attachBtn = document.getElementById('attachScopeBtn');
    if (attachBtn) {
      attachBtn.addEventListener('click', function () {
        syncReadouts();
        var consultSec = document.getElementById('consultation');
        if (consultSec) {
          consultSec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        var nameField = document.getElementById('cName');
        if (nameField) {
          setTimeout(function () { nameField.focus({ preventScroll: true }); }, 420);
        }
      });
    }

    /* Offscreen & Tab Visibility Pause */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0]) {
          state.isVisible = entries[0].isIntersecting;
        }
      }, { threshold: 0.05 });
      io.observe(wrap);
    }

    /* Initial Build & Render Loop */
    buildArchitecture();

    function animate() {
      requestAnimationFrame(animate);
      if (!state.isVisible || document.hidden) return;

      if (state.autoOrbit && !state.isDragging) {
        state.targetTheta = 0.54 + Math.sin(performance.now() * 0.00028) * 0.28;
      }

      state.theta += (state.targetTheta - state.theta) * 0.09;
      state.phi += (state.targetPhi - state.phi) * 0.09;
      state.radius += (state.targetRadius - state.radius) * 0.09;

      var effRadius = state.radius * state.aspectScale;
      var sinPhi = Math.sin(state.phi);
      camera.position.x = effRadius * sinPhi * Math.sin(state.theta);
      camera.position.y = effRadius * Math.cos(state.phi) + 0.45;
      camera.position.z = effRadius * sinPhi * Math.cos(state.theta);
      camera.lookAt(0, state.lookY, -0.08);

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ------------------------------------------------------------------------
     4. EXECUTED CENTRAL FLORIDA RESIDENCES MONOGRAPH (100% REAL /our-work/)
     ------------------------------------------------------------------------ */
  var PROJECTS = [
    {
      title: 'Fluted White Oak & Calacatta Viola Wet-Room Suite',
      desc: 'Complete gut renovation transforming a dated compartmentalized bath into a zero-threshold marble wet room with custom fluted floating cabinetry built in-house, digital thermostatic body jets, and fluted marble tub surround.',
      millwork: 'Custom vertical-fluted white oak floating double vanity',
      stone: 'Mitered Calacatta Viola marble, Kohler DTV+ digital shower',
      photos: [
        {
          src: 'assets/real-work-09.jpg',
          alt: 'Wide architectural view of primary wet-room bathroom remodeled by Details Construction Group featuring custom fluted white oak vanity, veined marble, black steel glass enclosure, and freestanding tub'
        },
        {
          src: 'assets/real-work-10.jpg',
          alt: 'Close-up of custom vertical-fluted white oak floating vanity and mitered Calacatta Viola marble countertop built by Details Construction Group'
        },
        {
          src: 'assets/real-work-11.jpg',
          alt: 'Zero-threshold marble shower with Kohler digital thermostatic control, brass body jets, and recessed fluted marble shampoo niche'
        },
        {
          src: 'assets/real-work-12.jpg',
          alt: 'Freestanding soaking tub set against custom fluted marble feature wall inside Central Florida primary bathroom'
        }
      ]
    },
    {
      title: 'Coffered Natural Maple & Fantasy Granite Kitchen',
      desc: 'Full structural kitchen transformation opening sightlines across the main living floor, anchored by custom natural maple Shaker cabinetry fabricated by Kevin Irwin, coffered ceiling beams, and leathered stone.',
      millwork: 'In-house natural maple ceiling-height Shaker cabinetry & hood',
      stone: 'Leathered Fantasy Brown granite slabs & custom tilework',
      photos: [
        {
          src: 'assets/real-work-13.jpg',
          alt: 'Custom natural maple Shaker kitchen and island with coffered ceiling built in Central Florida by Details Construction Group'
        },
        {
          src: 'assets/real-work-14.jpg',
          alt: 'Wide angle of custom maple cabinetry, stone island seating overhang, and stainless appliance suite'
        },
        {
          src: 'assets/real-work-15.jpg',
          alt: 'Custom maple range hood millwork, stone slab counter, and cooking zone detail'
        },
        {
          src: 'assets/real-work-16.jpg',
          alt: 'Ceiling-height natural maple pantry and upper cabinet joinery detail'
        }
      ]
    },
    {
      title: 'White Shaker Kitchen & Built-In Beverage Lounge',
      desc: 'Bright open-concept Orlando family kitchen paired with a dedicated sage-green built-in wine and coffee bar, custom glass display uppers, hardwood flooring, and an oversized entertaining island.',
      millwork: 'Custom white Shaker perimeter + sage-green built-in wine bar',
      stone: 'Polished quartz countertops & herringbone tile backsplash',
      photos: [
        {
          src: 'assets/real-work-02.jpg',
          alt: 'Open-concept white Shaker kitchen renovation with seating island and pendant lighting by Details Construction Group'
        },
        {
          src: 'assets/real-work-01.jpg',
          alt: 'Alternate perspective of white Shaker custom kitchen millwork and open dining sightlines'
        },
        {
          src: 'assets/real-work-04.jpg',
          alt: 'Custom sage-green built-in beverage and wine bar cabinetry crafted in-house'
        },
        {
          src: 'assets/real-work-03.jpg',
          alt: 'Custom cabinetry storage and stone countertop detail by Details Construction Group'
        }
      ]
    },
    {
      title: 'Poolside Lanai Summer Kitchen & Hampton Ave Porch',
      desc: 'Indoor-outdoor Central Florida living engineered for year-round entertaining: covered poolside summer kitchen with coffered tongue-and-groove ceiling, built-in stainless grill station, and historic 415 Hampton Ave brick front porch craftsmanship.',
      millwork: 'Weather-rated outdoor grill cabinetry & coffered ceiling trim',
      stone: 'Natural stone outdoor countertops, brick piers & travertine deck',
      photos: [
        {
          src: 'assets/real-work-08.jpg',
          alt: 'Covered Central Florida poolside lanai and built-in outdoor summer kitchen completed by Details Construction Group'
        },
        {
          src: 'assets/real-work-07.jpg',
          alt: 'Historic 415 Hampton Ave brick front porch column and exterior restoration by Details Construction Group'
        },
        {
          src: 'assets/hero-kitchen-1920.jpg',
          alt: 'Custom rift white oak island and brass hardware kitchen renovation in Greater Orlando'
        },
        {
          src: 'assets/hero-lake-conway-1920.jpg',
          alt: 'Custom built-in architectural wall millwork and trim in Lake Conway residence'
        }
      ]
    }
  ];

  function initPortfolioMonograph() {
    var tabs = document.querySelectorAll('.mv-tab');
    var mainImg = document.getElementById('mvMainImg');
    var thumbsWrap = document.getElementById('mvThumbs');
    var specTitle = document.getElementById('mvSpecTitle');
    var specDesc = document.getElementById('mvSpecDesc');
    var specMill = document.getElementById('mvSpecMillwork');
    var specStone = document.getElementById('mvSpecStone');

    if (!tabs.length || !mainImg || !thumbsWrap) return;

    function renderProject(index) {
      var proj = PROJECTS[index] || PROJECTS[0];
      if (specTitle) specTitle.textContent = proj.title;
      if (specDesc) specDesc.textContent = proj.desc;
      if (specMill) specMill.textContent = proj.millwork;
      if (specStone) specStone.textContent = proj.stone;

      mainImg.src = proj.photos[0].src;
      mainImg.alt = proj.photos[0].alt;

      thumbsWrap.innerHTML = '';
      proj.photos.forEach(function (photo, pIdx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mv-thumb-btn' + (pIdx === 0 ? ' is-active' : '');
        btn.setAttribute('aria-label', 'View angle ' + (pIdx + 1) + ' of ' + proj.title);

        var img = document.createElement('img');
        img.src = photo.src;
        img.alt = '';
        img.loading = 'lazy';
        btn.appendChild(img);

        btn.addEventListener('click', function () {
          mainImg.src = photo.src;
          mainImg.alt = photo.alt;
          var allBtns = thumbsWrap.querySelectorAll('.mv-thumb-btn');
          for (var i = 0; i < allBtns.length; i++) {
            allBtns[i].classList.remove('is-active');
          }
          btn.classList.add('is-active');
        });

        thumbsWrap.appendChild(btn);
      });
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].classList.remove('is-active');
          tabs[j].setAttribute('aria-selected', 'false');
        }
        this.classList.add('is-active');
        this.setAttribute('aria-selected', 'true');
        var idx = parseInt(this.getAttribute('data-proj'), 10) || 0;
        renderProject(idx);
      });
    }

    renderProject(0);
  }

  /* ------------------------------------------------------------------------
     5. VALIDATED CONSULTATION BRIEFING FORM -> mailto:info@detailscg.com
     ------------------------------------------------------------------------ */
  function initConsultationForm() {
    var form = document.getElementById('dcgConsultForm');
    var errBox = document.getElementById('cfError');
    var okBox = document.getElementById('cfSuccess');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (errBox) errBox.hidden = true;

      var name = (document.getElementById('cName').value || '').trim();
      var phone = (document.getElementById('cPhone').value || '').trim();
      var email = (document.getElementById('cEmail').value || '').trim();
      var city = (document.getElementById('cCity').value || '').trim();
      var type = document.getElementById('cType').value;
      var meeting = document.getElementById('cMeeting').value;
      var scope3d = document.getElementById('cScope3D').value;
      var notes = (document.getElementById('cNotes').value || '').trim();

      if (!name || !phone || !email || !city) {
        if (errBox) {
          errBox.textContent = 'Please complete your name, phone number, email address, and Central Florida neighborhood so Flora’s team can prepare for your consultation.';
          errBox.hidden = false;
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errBox) {
          errBox.textContent = 'Please enter a valid email address.';
          errBox.hidden = false;
        }
        return;
      }

      var subject = 'Consultation Request: ' + type + ' (' + city + ')';
      var bodyLines = [
        'Hello Flora, Kevin & Details Construction Group Team,',
        '',
        'We would like to schedule a consultation regarding an upcoming residential project:',
        '',
        '- Name: ' + name,
        '- Phone: ' + phone,
        '- Email: ' + email,
        '- Location / Neighborhood: ' + city,
        '- Primary Scope: ' + type,
        '- Preferred Next Step: ' + meeting,
        '- 3D Studio Configuration: ' + scope3d,
        notes ? ('- Project Notes: ' + notes) : '',
        '',
        'Thank you!'
      ].filter(Boolean).join('\r\n');

      if (okBox) okBox.hidden = false;
      window.location.href =
        'mailto:info@detailscg.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyLines);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    runHeroEntrance();
    initMobileNav();
    initStudio3D();
    initPortfolioMonograph();
    initConsultationForm();
  });
})();
