(function () {
  'use strict';

  window.mountMPStand3D = function (canvas) {
    if (!canvas || !window.THREE) return null;

    var THREE = window.THREE;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, 16 / 10.6, 0.1, 100);

    // Architectural studio lighting
    scene.add(new THREE.AmbientLight(0xd8e6f0, 0.72));
    var keyLight = new THREE.DirectionalLight(0xffffff, 0.92);
    keyLight.position.set(7, 11, 8);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x5bb8ff, 0.48);
    rimLight.position.set(-8, 6, -6);
    scene.add(rimLight);

    var warmSpot = new THREE.PointLight(0xff7a45, 0.55, 18);
    warmSpot.position.set(0, 4.5, 2);
    scene.add(warmSpot);

    // Subtle hall grid floor
    var grid = new THREE.GridHelper(16, 16, 0x2d4352, 0x1c2b35);
    grid.position.y = -0.02;
    scene.add(grid);

    var root = new THREE.Group();
    scene.add(root);

    var cfg = {
      mode: 'isla',     // 'isla' | 'doble' | 'plato' | 'eco'
      sqm: 64,
      led: true,
      rigging: true,
      kiosk: true
    };

    var mats = {
      platform: new THREE.MeshStandardMaterial({ color: 0xf1f4f6, roughness: 0.35, metalness: 0.05 }),
      woodPlatform: new THREE.MeshStandardMaterial({ color: 0xc59b6d, roughness: 0.55, metalness: 0.04 }),
      whiteWall: new THREE.MeshStandardMaterial({ color: 0xf7f9fa, roughness: 0.4, metalness: 0.05 }),
      darkTruss: new THREE.MeshStandardMaterial({ color: 0x1e2b34, roughness: 0.4, metalness: 0.65 }),
      vermilion: new THREE.MeshStandardMaterial({ color: 0xef5823, roughness: 0.32, metalness: 0.15 }),
      ledGlow: new THREE.MeshBasicMaterial({ color: 0x1d9bf0 }),
      ledBroadcast: new THREE.MeshBasicMaterial({ color: 0x2563eb }),
      crownGlow: new THREE.MeshBasicMaterial({ color: 0xf8fafc }),
      fscTimber: new THREE.MeshStandardMaterial({ color: 0xb98552, roughness: 0.52, metalness: 0.05 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x99d5ff, transparent: true, opacity: 0.36, roughness: 0.12, metalness: 0.2 }),
      emerald: new THREE.MeshBasicMaterial({ color: 0x10b981 })
    };

    function clearGroup(g) {
      while (g.children.length > 0) {
        var c = g.children[0];
        if (c.geometry) c.geometry.dispose();
        g.remove(c);
      }
    }

    function rebuild() {
      clearGroup(root);

      var scaleFactor = Math.max(0.75, Math.min(1.42, Math.sqrt(cfg.sqm / 64)));
      var W = 5.4 * scaleFactor;
      var D = 4.4 * scaleFactor;

      // Raised technical podium + perimeter LED strip
      var podMat = cfg.mode === 'eco' ? mats.woodPlatform : mats.platform;
      var podium = new THREE.Mesh(new THREE.BoxGeometry(W, 0.16, D), podMat);
      podium.position.y = 0.08;
      root.add(podium);

      var stripMat = cfg.mode === 'eco' ? mats.emerald : mats.vermilion;
      var ledBase = new THREE.Mesh(new THREE.BoxGeometry(W + 0.05, 0.035, D + 0.05), stripMat);
      ledBase.position.y = 0.02;
      root.add(ledBase);

      if (cfg.mode === 'isla') {
        // Central storage core + architectural L-wall
        var core = new THREE.Mesh(new THREE.BoxGeometry(W * 0.42, 2.6, D * 0.36), mats.whiteWall);
        core.position.set(-W * 0.2, 1.38, -D * 0.22);
        root.add(core);

        var accentFin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.75, D * 0.44), mats.vermilion);
        accentFin.position.set(-W * 0.41, 1.45, -D * 0.2);
        root.add(accentFin);

        // Reception counter
        var counter = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.95, 0.55), mats.whiteWall);
        counter.position.set(W * 0.22, 0.55, D * 0.28);
        root.add(counter);

        var counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 0.62), mats.vermilion);
        counterTop.position.set(W * 0.22, 1.04, D * 0.28);
        root.add(counterTop);
      } else if (cfg.mode === 'doble') {
        // Double-deck VIP structure
        var backWall = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 3.8, 0.22), mats.whiteWall);
        backWall.position.set(0, 1.98, -D * 0.42);
        root.add(backWall);

        var deckSlab = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.18, D * 0.52), mats.darkTruss);
        deckSlab.position.set(-W * 0.06, 2.25, -D * 0.14);
        root.add(deckSlab);

        // Columns
        [[-W * 0.38, D * 0.08], [W * 0.26, D * 0.08]].forEach(function (pt) {
          var col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 16), mats.darkTruss);
          col.position.set(pt[0], 1.15, pt[1]);
          root.add(col);
        });

        // Upper VIP glass balustrade
        var rail = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.78, 0.05), mats.glass);
        rail.position.set(-W * 0.06, 2.72, D * 0.11);
        root.add(rail);

        // Staircase steps
        for (var s = 0; s < 6; s++) {
          var step = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.3), mats.whiteWall);
          step.position.set(W * 0.34, 0.35 + s * 0.34, D * 0.28 - s * 0.24);
          root.add(step);
        }
      } else if (cfg.mode === 'plato') {
        // Broadcast TV Set & Congress Stage (curved cyclorama + studio truss + presenter desk)
        var segs = 12;
        for (var i = 0; i < segs; i++) {
          var ang = -Math.PI * 0.42 + (i / (segs - 1)) * (Math.PI * 0.84);
          var panel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.45, 0.12), cfg.led ? mats.ledBroadcast : mats.darkTruss);
          panel.position.set(Math.sin(ang) * (W * 0.44), 1.38, -Math.cos(ang) * (D * 0.38));
          panel.rotation.y = -ang;
          root.add(panel);
        }

        // Circular broadcast anchor desk
        var anchorDesk = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.72, 0.86, 28), mats.whiteWall);
        anchorDesk.position.set(0, 0.52, D * 0.12);
        root.add(anchorDesk);

        var deskRing = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.08, 28), mats.vermilion);
        deskRing.position.set(0, 0.96, D * 0.12);
        root.add(deskRing);
      } else if (cfg.mode === 'eco') {
        // Climate Neutral FSC Timber Slat Pavilion
        for (var k = 0; k < 11; k++) {
          var xPos = -W * 0.42 + (k / 10) * (W * 0.84);
          var rib = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.7, 0.22), mats.fscTimber);
          rib.position.set(xPos, 1.45, -D * 0.38);
          root.add(rib);

          var beam = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, D * 0.62), mats.fscTimber);
          beam.position.set(xPos, 2.76, -D * 0.08);
          root.add(beam);
        }
        var ecoCounter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.92, 0.55), mats.fscTimber);
        ecoCounter.position.set(-W * 0.2, 0.54, D * 0.24);
        root.add(ecoCounter);
      }

      // Optional Curved / Wide LED Videowall (when enabled on non-plato modes)
      if (cfg.led && cfg.mode !== 'plato') {
        var vw = new THREE.Mesh(new THREE.BoxGeometry(W * 0.48, 1.65, 0.09), mats.ledGlow);
        vw.position.set(W * 0.14, 1.48, -D * 0.32);
        root.add(vw);

        var vwFrame = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 1.73, 0.06), mats.darkTruss);
        vwFrame.position.set(W * 0.14, 1.48, -D * 0.35);
        root.add(vwFrame);
      }

      // Optional Suspended Rigging Crown (like Ortoplus / HJC / Valeo)
      if (cfg.rigging) {
        var rigY = cfg.mode === 'doble' ? 4.15 : 3.45;
        var ringOuter = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.34, W * 0.34, 0.52, 36, 1, true), mats.crownGlow);
        ringOuter.position.set(0, rigY, 0);
        root.add(ringOuter);

        var ringTrim = new THREE.Mesh(new THREE.TorusGeometry(W * 0.34, 0.035, 12, 42), cfg.mode === 'eco' ? mats.emerald : mats.vermilion);
        ringTrim.rotation.x = Math.PI / 2;
        ringTrim.position.set(0, rigY - 0.26, 0);
        root.add(ringTrim);

        // 4 steel suspension cables
        [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(function (c) {
          var wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 8), mats.darkTruss);
          wire.position.set(c[0] * W, rigY + 0.85, c[1] * W);
          root.add(wire);
        });
      }

      // Optional 55" Interactive Touch Totem
      if (cfg.kiosk) {
        var totemBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.42), mats.darkTruss);
        totemBase.position.set(-W * 0.34, 0.19, D * 0.32);
        root.add(totemBase);

        var totemBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.48, 0.1), mats.darkTruss);
        totemBody.position.set(-W * 0.34, 0.94, D * 0.32);
        totemBody.rotation.y = 0.28;
        root.add(totemBody);

        var totemScreen = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.92, 0.11), mats.ledGlow);
        totemScreen.position.set(-W * 0.34, 1.06, D * 0.325);
        totemScreen.rotation.y = 0.28;
        root.add(totemScreen);
      }
    }

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var w = Math.max(260, rect.width);
      var h = Math.max(200, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    // Smooth orbit drag
    var yaw = 0.54;
    var pitch = 0.34;
    var dragging = false;
    var lastX = 0;
    var lastY = 0;
    var autoSpin = true;

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      autoSpin = false;
      lastX = e.clientX;
      lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      yaw -= (e.clientX - lastX) * 0.008;
      pitch = Math.max(0.14, Math.min(0.75, pitch + (e.clientY - lastY) * 0.005));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', function () {
      dragging = false;
    });

    var visible = true;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0] ? entries[0].isIntersecting : true;
      });
      io.observe(canvas);
    }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick() {
      requestAnimationFrame(tick);
      if (!visible) return;
      if (autoSpin && !reduced) yaw += 0.0032;

      var dist = 9.4;
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * dist,
        Math.sin(pitch) * dist + 1.35,
        Math.cos(yaw) * Math.cos(pitch) * dist
      );
      camera.lookAt(0, 1.45, 0);
      renderer.render(scene, camera);
    }

    window.addEventListener('resize', resize);
    resize();
    rebuild();
    tick();

    return {
      update: function (next) {
        Object.assign(cfg, next);
        rebuild();
      }
    };
  };
})();
