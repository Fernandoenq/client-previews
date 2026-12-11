/* ==========================================================================
   MONTEIROS GRUPO — REAL-TIME 3D ARCHITECTURAL WINDOW & KINEMATIC CONFIGURATOR
   Light anodized studio viewport (#E5EAF0), DPR <= 1.5, pauses offscreen/hidden,
   supports Oscilo-Batente, Correr Minimalista & Fixo, 4 RAL finishes, double/triple
   glazing, live open/close animation, pointer 360° orbit, full dispose().
   ========================================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("window-3d-canvas");
  var stage = document.getElementById("window-3d-stage");
  if (!canvas || !stage || typeof window.THREE === "undefined") return;

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch (e) {
    return;
  }

  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0xe6ecf2, 1);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(34, 1.4, 0.1, 40);
  camera.position.set(0.55, 0.12, 5.15);
  camera.lookAt(0, -0.02, 0);

  // Studio architectural lighting
  var hemi = new THREE.HemisphereLight(0xffffff, 0xc4ceda, 0.95);
  scene.add(hemi);

  var dirMain = new THREE.DirectionalLight(0xffffff, 0.88);
  dirMain.position.set(3.2, 4.4, 3.8);
  scene.add(dirMain);

  var dirRim = new THREE.DirectionalLight(0xd2e4f8, 0.45);
  dirRim.position.set(-3.0, 1.8, -2.5);
  scene.add(dirRim);

  // Subtle architectural studio floor plane
  var floorGeo = new THREE.PlaneGeometry(10, 10);
  var floorMat = new THREE.MeshBasicMaterial({ color: 0xdbe2ea });
  var floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.28;
  scene.add(floor);

  // Materials
  var FINISHES = {
    antracite: { color: 0x262b31, metalness: 0.35, roughness: 0.42 },
    anodizado: { color: 0xb4bec8, metalness: 0.68, roughness: 0.28 },
    branco: { color: 0xf1f3f6, metalness: 0.08, roughness: 0.32 },
    bronze: { color: 0x574537, metalness: 0.52, roughness: 0.36 }
  };

  var frameMat = new THREE.MeshStandardMaterial(FINISHES.antracite);
  var thermalBreakMat = new THREE.MeshStandardMaterial({
    color: 0x00589e,
    metalness: 0.15,
    roughness: 0.55
  });
  var handleMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7df,
    metalness: 0.82,
    roughness: 0.22
  });
  var glassMat = new THREE.MeshPhysicalMaterial
    ? new THREE.MeshPhysicalMaterial({
        color: 0xcbe3f5,
        transparent: true,
        opacity: 0.34,
        roughness: 0.06,
        metalness: 0.08,
        reflectivity: 0.9
      })
    : new THREE.MeshStandardMaterial({
        color: 0xcbe3f5,
        transparent: true,
        opacity: 0.34,
        roughness: 0.1
      });

  var root = new THREE.Group();
  scene.add(root);

  var windowGroup = new THREE.Group();
  root.add(windowGroup);

  var state = {
    system: "oscilo", // oscilo | correr | fixo
    finish: "antracite",
    glass: "duplo", // duplo | triplo
    widthCm: 160,
    heightCm: 150,
    isOpen: true,
    openProgress: 0.65,
    targetOpen: 0.65,
    rotY: -0.28,
    rotX: 0.06,
    targetRotY: -0.28,
    targetRotX: 0.06
  };

  var activeSashPivot = null;
  var slidingSashGroup = null;
  var slideSpan = 0;

  function clearGroup(g) {
    while (g.children.length > 0) {
      var c = g.children[0];
      g.remove(c);
      if (c.geometry) c.geometry.dispose();
      if (c.children && c.children.length) clearGroup(c);
    }
  }

  function makeBox(w, h, d, mat, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x || 0, y || 0, z || 0);
    return m;
  }

  function buildFrameRect(parent, W, H, D, thickness, mat, includeThermalStrip) {
    // Top, bottom, left, right bars
    parent.add(makeBox(W, thickness, D, mat, 0, H / 2 - thickness / 2, 0));
    parent.add(makeBox(W, thickness, D, mat, 0, -H / 2 + thickness / 2, 0));
    parent.add(
      makeBox(thickness, H - thickness * 2, D, mat, -W / 2 + thickness / 2, 0, 0)
    );
    parent.add(
      makeBox(thickness, H - thickness * 2, D, mat, W / 2 - thickness / 2, 0, 0)
    );
    if (includeThermalStrip) {
      // Polyamide thermal break core line visible along outer perimeter
      var stripD = 0.016;
      parent.add(makeBox(W + 0.003, 0.014, stripD, thermalBreakMat, 0, H / 2, 0));
      parent.add(makeBox(W + 0.003, 0.014, stripD, thermalBreakMat, 0, -H / 2, 0));
      parent.add(makeBox(0.014, H + 0.003, stripD, thermalBreakMat, -W / 2, 0, 0));
      parent.add(makeBox(0.014, H + 0.003, stripD, thermalBreakMat, W / 2, 0, 0));
    }
  }

  function addGlazingPanes(parent, w, h, isTriple) {
    var offsets = isTriple ? [-0.02, 0, 0.02] : [-0.014, 0.014];
    offsets.forEach(function (zOff) {
      parent.add(makeBox(w, h, 0.006, glassMat, 0, 0, zOff));
    });
  }

  function rebuildGeometry() {
    clearGroup(windowGroup);
    activeSashPivot = null;
    slidingSashGroup = null;

    // Normalize physical dimensions to clean viewport scale
    var W = Math.max(1.35, Math.min(2.55, (state.widthCm / 160) * 1.95));
    var H = Math.max(1.25, Math.min(2.15, (state.heightCm / 150) * 1.78));
    var outerT = state.system === "correr" ? 0.065 : 0.085;
    var outerD = 0.12;
    var isTriple = state.glass === "triplo";

    // Outer Perimeter Frame
    buildFrameRect(windowGroup, W, H, outerD, outerT, frameMat, true);

    // Subtle stone windowsill ledge underneath
    var sillMat = new THREE.MeshStandardMaterial({
      color: 0xd0d6de,
      roughness: 0.7,
      metalness: 0.05
    });
    windowGroup.add(makeBox(W + 0.18, 0.045, outerD + 0.14, sillMat, 0, -H / 2 - 0.024, 0.03));

    var innerW = W - outerT * 2;
    var innerH = H - outerT * 2;

    if (state.system === "oscilo") {
      // Center vertical mullion
      var mullionW = 0.065;
      windowGroup.add(makeBox(mullionW, innerH, outerD * 0.92, frameMat, 0, 0, 0));

      var leafW = (innerW - mullionW) / 2;
      var sashT = 0.065;

      // Left fixed/secondary sash
      var leftSash = new THREE.Group();
      leftSash.position.set(-mullionW / 2 - leafW / 2, 0, 0.008);
      buildFrameRect(leftSash, leafW, innerH, 0.082, sashT, frameMat, false);
      addGlazingPanes(leftSash, leafW - sashT * 2, innerH - sashT * 2, isTriple);
      windowGroup.add(leftSash);

      // Right active Oscilo-Batente sash pivoted on right outer hinge!
      var pivotX = W / 2 - outerT;
      activeSashPivot = new THREE.Group();
      activeSashPivot.position.set(pivotX, 0, 0.015);

      var rightSash = new THREE.Group();
      rightSash.position.set(-leafW / 2, 0, 0);
      buildFrameRect(rightSash, leafW, innerH, 0.084, sashT, frameMat, false);
      addGlazingPanes(rightSash, leafW - sashT * 2, innerH - sashT * 2, isTriple);

      // Architectural handle on left stile of right sash
      var hx = -leafW / 2 + sashT * 0.52;
      rightSash.add(makeBox(0.026, 0.075, 0.025, handleMat, hx, 0.02, 0.052));
      rightSash.add(makeBox(0.022, 0.13, 0.018, handleMat, hx, -0.045, 0.072));

      activeSashPivot.add(rightSash);
      windowGroup.add(activeSashPivot);
    } else if (state.system === "correr") {
      // Minimalist 2-track Schüco sliding system (slim 32mm interlock!)
      var sashT2 = 0.048;
      var leafW2 = innerW * 0.52;
      slideSpan = innerW * 0.42;

      // Left rear fixed leaf
      var rearLeaf = new THREE.Group();
      rearLeaf.position.set(-innerW / 2 + leafW2 / 2, 0, -0.024);
      buildFrameRect(rearLeaf, leafW2, innerH, 0.052, sashT2, frameMat, false);
      addGlazingPanes(rearLeaf, leafW2 - sashT2 * 2, innerH - sashT2 * 2, isTriple);
      windowGroup.add(rearLeaf);

      // Right front sliding leaf
      slidingSashGroup = new THREE.Group();
      slidingSashGroup.position.set(innerW / 2 - leafW2 / 2, 0, 0.024);
      buildFrameRect(slidingSashGroup, leafW2, innerH, 0.052, sashT2, frameMat, false);
      addGlazingPanes(slidingSashGroup, leafW2 - sashT2 * 2, innerH - sashT2 * 2, isTriple);
      // Vertical recessed pull bar
      slidingSashGroup.add(
        makeBox(0.018, 0.24, 0.022, handleMat, leafW2 / 2 - sashT2 * 0.55, 0, 0.036)
      );
      windowGroup.add(slidingSashGroup);
    } else {
      // Architectural Fixed Curtain-Wall / Panoramic Window (asymmetric transom + mullion)
      var slimM = 0.045;
      var splitX = -innerW * 0.16;
      windowGroup.add(makeBox(slimM, innerH, outerD * 0.88, frameMat, splitX, 0, 0));
      windowGroup.add(
        makeBox(
          innerW / 2 + splitX - slimM / 2,
          slimM,
          outerD * 0.88,
          frameMat,
          (-innerW / 2 + splitX - slimM / 2) / 2,
          innerH * 0.18,
          0
        )
      );
      addGlazingPanes(windowGroup, innerW, innerH, isTriple);
    }

    applyKinematics();
  }

  function applyKinematics() {
    if (activeSashPivot) {
      // Inward swing opening (negative Y rotation around right hinge)
      activeSashPivot.rotation.y = -state.openProgress * 0.58;
    }
    if (slidingSashGroup) {
      var W = Math.max(1.35, Math.min(2.55, (state.widthCm / 160) * 1.95));
      var outerT = 0.065;
      var innerW = W - outerT * 2;
      var leafW2 = innerW * 0.52;
      var closedX = innerW / 2 - leafW2 / 2;
      slidingSashGroup.position.x = closedX - state.openProgress * slideSpan;
    }
  }

  function resize() {
    var r = stage.getBoundingClientRect();
    var w = Math.max(1, Math.floor(r.width));
    var h = Math.max(1, Math.floor(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  // Pointer drag orbit
  var dragging = false;
  var lastX = 0;
  var lastY = 0;

  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button")) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    if (stage.setPointerCapture) {
      try {
        stage.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
  });

  stage.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX;
    var dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    state.targetRotY = Math.max(-1.15, Math.min(1.15, state.targetRotY + dx * 0.0075));
    state.targetRotX = Math.max(-0.42, Math.min(0.48, state.targetRotX + dy * 0.0055));
  });

  function stopDrag() {
    dragging = false;
  }
  stage.addEventListener("pointerup", stopDrag);
  stage.addEventListener("pointercancel", stopDrag);

  var isVisible = true;
  var isTabActive = !document.hidden;
  var rafId = null;

  function tick() {
    if (!isVisible || !isTabActive) {
      rafId = null;
      return;
    }
    var ease = reducedMotion ? 1 : 0.1;
    state.rotY += (state.targetRotY - state.rotY) * ease;
    state.rotX += (state.targetRotX - state.rotX) * ease;
    state.openProgress += (state.targetOpen - state.openProgress) * ease;

    root.rotation.y = state.rotY;
    root.rotation.x = state.rotX;
    applyKinematics();

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (isVisible && isTabActive && rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", function () {
    isTabActive = !document.hidden;
    ensureLoop();
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
          ensureLoop();
        });
      },
      { threshold: 0.02 }
    );
    io.observe(stage);
  }

  window.addEventListener("pagehide", function () {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    clearGroup(windowGroup);
    floorGeo.dispose();
    floorMat.dispose();
    frameMat.dispose();
    thermalBreakMat.dispose();
    handleMat.dispose();
    glassMat.dispose();
    renderer.dispose();
  });

  // Public API for Technical Specifier UI
  window.MonteirosWindow3D = {
    setConfig: function (patch) {
      var needsRebuild = false;
      if (patch.system && patch.system !== state.system) {
        state.system = patch.system;
        state.targetOpen = patch.system === "fixo" ? 0 : 0.65;
        state.isOpen = patch.system !== "fixo";
        needsRebuild = true;
      }
      if (patch.glass && patch.glass !== state.glass) {
        state.glass = patch.glass;
        needsRebuild = true;
      }
      if (typeof patch.widthCm === "number" && patch.widthCm !== state.widthCm) {
        state.widthCm = patch.widthCm;
        needsRebuild = true;
      }
      if (typeof patch.heightCm === "number" && patch.heightCm !== state.heightCm) {
        state.heightCm = patch.heightCm;
        needsRebuild = true;
      }
      if (patch.finish && FINISHES[patch.finish]) {
        state.finish = patch.finish;
        var f = FINISHES[patch.finish];
        frameMat.color.setHex(f.color);
        frameMat.metalness = f.metalness;
        frameMat.roughness = f.roughness;
        frameMat.needsUpdate = true;
      }
      if (typeof patch.isOpen === "boolean") {
        state.isOpen = patch.isOpen;
        state.targetOpen = state.system === "fixo" ? 0 : state.isOpen ? 0.72 : 0;
      }
      if (needsRebuild) rebuildGeometry();
      ensureLoop();
      return state.isOpen;
    },
    toggleOpen: function () {
      if (state.system === "fixo") return false;
      state.isOpen = !state.isOpen;
      state.targetOpen = state.isOpen ? 0.72 : 0;
      ensureLoop();
      return state.isOpen;
    }
  };

  resize();
  rebuildGeometry();
  ensureLoop();
})();
