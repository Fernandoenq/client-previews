/* ==========================================================================
   TJ STANDS — INTERACTIVE 360° THREE.JS ARCHITECTURAL STAND CONFIGURATOR
   Typologies:
     - ilha36: Ilha Aberta 36m² (6x6m)
     - esquina64: Esquina Corporativa 64m² (8x8m)
     - double100: Double-Deck Mezanino 100m² (10x10m)
     - + Interactive Touch Totem Toggle
   Performance Safeguards (build-awwwards-quality-sites §5):
     - Capped DPR <= 1.5
     - Pauses offscreen (IntersectionObserver) & when document hidden
     - Graceful static fallback on WebGL failure or prefers-reduced-motion
     - Full geometry/material/renderer disposal
   ========================================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

(function initStand3D() {
  const mount = document.getElementById('stand3dStage');
  const specTextEl = document.getElementById('cadSpecText');
  if (!mount) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (_e) {
    return; // Static poster fallback stays visible
  }

  // Remove fallback image once WebGL initializes cleanly
  const fallbackImg = mount.querySelector('.cad-viewer__fallback');
  if (fallbackImg) fallbackImg.remove();

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setSize(mount.clientWidth, mount.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    36,
    mount.clientWidth / Math.max(mount.clientHeight, 1),
    0.1,
    100
  );

  // Studio Architectural Lighting
  const ambient = new THREE.AmbientLight(0xd9e2f2, 0.72);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff0d4, 1.85);
  keyLight.position.set(8, 14, 10);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.95);
  rimLight.position.set(-10, 8, -8);
  scene.add(rimLight);

  const brassSpot = new THREE.PointLight(0xe0ad56, 2.2, 22);
  brassSpot.position.set(0, 6.5, 2);
  scene.add(brassSpot);

  // Subtle architectural CAD floor grid
  const grid = new THREE.GridHelper(20, 20, 0x3b4963, 0x1a2233);
  grid.position.y = -0.02;
  scene.add(grid);

  // Shared Reusable Materials
  const mats = {
    obsidian: new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.42, metalness: 0.35 }),
    woodDeck: new THREE.MeshStandardMaterial({ color: 0x7c532f, roughness: 0.62, metalness: 0.08 }),
    woodSlats: new THREE.MeshStandardMaterial({ color: 0x9c6b3e, roughness: 0.55, metalness: 0.1 }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xe0ad56,
      emissive: 0x5c3e10,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.85,
    }),
    ledScreen: new THREE.MeshStandardMaterial({
      color: 0x0c192c,
      emissive: 0x1d70b8,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
    ledGlowStrip: new THREE.MeshBasicMaterial({ color: 0xf6cf82 }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x0b2538,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.25,
      roughness: 0.15,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x9ec9e2,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
      metalness: 0.1,
    }),
    whiteCounter: new THREE.MeshStandardMaterial({ color: 0xedeae4, roughness: 0.35, metalness: 0.1 }),
  };

  const boothRoot = new THREE.Group();
  scene.add(boothRoot);

  let currentPreset = 'ilha36';
  let includeTechTotems = true;

  const PRESET_SPECS = {
    ilha36: {
      text: 'Planta: Ilha 36m² (6×6m) · Pórtico Iluminado · Pé-direito 4,20m',
      chipLabel: 'Stand Construído 36m² a 50m²',
      camDist: 13.2,
    },
    esquina64: {
      text: 'Planta: Esquina 64m² (8×8m) · Painel LED + Sala VIP · Pé-direito 4,80m',
      chipLabel: 'Stand Personalizado 64m²+',
      camDist: 15.6,
    },
    double100: {
      text: 'Planta: Double-Deck 100m² (10×10m) · Mezanino VIP 2 Pisos · Pé-direito 5,50m',
      chipLabel: 'Mezanino Double-Deck 100m²+',
      camDist: 18.4,
    },
  };

  function clearGroup(grp) {
    while (grp.children.length > 0) {
      const child = grp.children[0];
      if (child.children && child.children.length) clearGroup(child);
      if (child.geometry) child.geometry.dispose();
      grp.remove(child);
    }
  }

  function addBox(parent, w, h, d, mat, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function addTotem(parent, x, z, rotY) {
    const g = new THREE.Group();
    g.position.set(x, 0.14, z);
    g.rotation.y = rotY;
    // Base plate
    addBox(g, 0.55, 0.06, 0.45, mats.obsidian, 0, 0.03, 0);
    // Angled totem body
    const body = addBox(g, 0.46, 1.55, 0.12, mats.obsidian, 0, 0.8, 0);
    body.rotation.x = -0.08;
    // Glowing interactive touch display
    const scr = addBox(g, 0.38, 1.1, 0.02, mats.cyanGlow, 0, 0.92, 0.065);
    scr.rotation.x = -0.08;
    parent.add(g);
  }

  function addLoungeTable(parent, x, y, z) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 24), mats.whiteCounter);
    top.position.y = 0.72;
    g.add(top);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 12), mats.obsidian);
    leg.position.y = 0.35;
    g.add(leg);
    // 3 stools
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.08, 16), mats.brass);
      seat.position.set(Math.cos(a) * 0.82, 0.46, Math.sin(a) * 0.82);
      g.add(seat);
    }
    parent.add(g);
  }

  function buildBooth(preset) {
    clearGroup(boothRoot);

    if (preset === 'ilha36') {
      // 6x6m raised wood deck with brass LED perimeter trim
      addBox(boothRoot, 6.2, 0.06, 6.2, mats.ledGlowStrip, 0, 0.03, 0);
      addBox(boothRoot, 6.0, 0.14, 6.0, mats.woodDeck, 0, 0.08, 0);

      // Central architectural back monolith + LED wall
      addBox(boothRoot, 3.6, 3.6, 0.35, mats.obsidian, 0, 1.94, -1.8);
      addBox(boothRoot, 2.7, 1.65, 0.06, mats.ledScreen, 0, 2.15, -1.6);

      // Signature sweeping L-portal arch in obsidian & brushed brass
      addBox(boothRoot, 0.36, 3.9, 0.36, mats.obsidian, -2.5, 2.09, -1.8);
      addBox(boothRoot, 0.36, 3.9, 0.36, mats.obsidian, 2.5, 2.09, 1.8);
      addBox(boothRoot, 5.36, 0.28, 0.38, mats.obsidian, 0, 3.95, -1.8);
      addBox(boothRoot, 0.38, 0.28, 4.0, mats.obsidian, 2.5, 3.95, 0);
      addBox(boothRoot, 5.4, 0.07, 0.42, mats.brass, 0, 4.12, -1.8);
      addBox(boothRoot, 0.42, 0.07, 4.04, mats.brass, 2.5, 4.12, 0);

      // Front reception counter
      addBox(boothRoot, 1.7, 0.98, 0.65, mats.obsidian, -1.5, 0.63, 2.1);
      addBox(boothRoot, 1.78, 0.08, 0.72, mats.whiteCounter, -1.5, 1.15, 2.1);
      addBox(boothRoot, 1.5, 0.06, 0.04, mats.ledGlowStrip, -1.5, 0.85, 2.44);

      addLoungeTable(boothRoot, 0.8, 0.14, 0.3);

      if (includeTechTotems) {
        addTotem(boothRoot, 1.8, 2.15, -0.45);
      }
    } else if (preset === 'esquina64') {
      // 8x8m corner booth
      addBox(boothRoot, 8.2, 0.06, 8.2, mats.ledGlowStrip, 0, 0.03, 0);
      addBox(boothRoot, 8.0, 0.14, 8.0, mats.woodDeck, 0, 0.08, 0);

      // Back & left perimeter architectural walls (4.2m)
      addBox(boothRoot, 8.0, 4.2, 0.32, mats.obsidian, 0, 2.24, -3.84);
      addBox(boothRoot, 0.32, 4.2, 7.68, mats.obsidian, -3.84, 2.24, 0.16);

      // Decorative vertical timber slats along left wall
      for (let z = -3.2; z <= 2.8; z += 0.45) {
        addBox(boothRoot, 0.08, 3.8, 0.14, mats.woodSlats, -3.64, 2.05, z);
      }

      // Giant widescreen LED wall on back
      addBox(boothRoot, 4.2, 2.3, 0.08, mats.ledScreen, 0.8, 2.35, -3.64);
      addBox(boothRoot, 4.35, 2.45, 0.04, mats.brass, 0.8, 2.35, -3.67);

      // Glass VIP meeting room in back-left corner
      addBox(boothRoot, 2.8, 2.8, 0.06, mats.glass, -2.2, 1.54, -1.1);
      addBox(boothRoot, 0.06, 2.8, 2.6, mats.glass, -0.8, 1.54, -2.4);
      addBox(boothRoot, 2.9, 0.14, 2.7, mats.obsidian, -2.2, 2.98, -2.4);

      // Suspended overhead 360° brass & obsidian crown sign
      addBox(boothRoot, 4.6, 0.65, 4.6, mats.obsidian, 0.6, 4.65, 0.4);
      addBox(boothRoot, 4.68, 0.09, 4.68, mats.brass, 0.6, 4.32, 0.4);

      // Dual reception counters
      addBox(boothRoot, 1.8, 0.98, 0.65, mats.obsidian, 2.2, 0.63, 3.1);
      addBox(boothRoot, 1.88, 0.08, 0.72, mats.whiteCounter, 2.2, 1.15, 3.1);

      addLoungeTable(boothRoot, 1.4, 0.14, 0.4);
      addLoungeTable(boothRoot, -1.6, 0.14, 1.6);

      if (includeTechTotems) {
        addTotem(boothRoot, -0.2, 3.15, 0.15);
        addTotem(boothRoot, 3.1, 1.2, -0.65);
      }
    } else if (preset === 'double100') {
      // 10x10m Double-Deck 2-story flagship stand
      addBox(boothRoot, 10.2, 0.06, 10.2, mats.ledGlowStrip, 0, 0.03, 0);
      addBox(boothRoot, 10.0, 0.16, 10.0, mats.woodDeck, 0, 0.09, 0);

      // Ground structural back wall + columns supporting mezzanine
      addBox(boothRoot, 9.6, 5.4, 0.38, mats.obsidian, 0, 2.86, -4.7);
      const colCoords = [
        [-4.2, -1.2],
        [4.2, -1.2],
        [-4.2, -4.3],
        [4.2, -4.3],
      ];
      colCoords.forEach(([cx, cz]) => {
        addBox(boothRoot, 0.36, 3.1, 0.36, mats.obsidian, cx, 1.7, cz);
      });

      // Upper Mezzanine Floor Deck (y = 3.2m)
      addBox(boothRoot, 8.8, 0.24, 3.8, mats.obsidian, 0, 3.2, -2.9);
      addBox(boothRoot, 8.6, 0.06, 3.6, mats.woodDeck, 0, 3.34, -2.9);
      addBox(boothRoot, 8.84, 0.07, 0.08, mats.brass, 0, 3.2, -0.98);

      // Upper Glass Guardrail
      addBox(boothRoot, 8.6, 1.05, 0.06, mats.glass, 0, 3.88, -1.04);
      addBox(boothRoot, 0.06, 1.05, 3.6, mats.glass, -4.3, 3.88, -2.85);
      addBox(boothRoot, 0.06, 1.05, 3.6, mats.glass, 4.3, 3.88, -2.85);

      // Upper VIP lounges
      addLoungeTable(boothRoot, -2.0, 3.36, -2.7);
      addLoungeTable(boothRoot, 2.0, 3.36, -2.7);

      // Architectural Staircase on left side
      for (let s = 0; s < 10; s++) {
        addBox(
          boothRoot,
          1.2,
          0.12,
          0.34,
          s % 2 === 0 ? mats.woodSlats : mats.obsidian,
          -3.5,
          0.32 + s * 0.3,
          2.1 - s * 0.31
        );
      }

      // Massive Center LED Stage Wall under mezzanine / back
      addBox(boothRoot, 4.8, 2.4, 0.1, mats.ledScreen, 0.5, 1.55, -4.42);

      // Overhead Box-Truss Rigging Halo (y = 5.45m)
      addBox(boothRoot, 9.2, 0.32, 0.32, mats.brass, 0, 5.45, 3.6);
      addBox(boothRoot, 9.2, 0.32, 0.32, mats.brass, 0, 5.45, -4.5);
      addBox(boothRoot, 0.32, 0.32, 8.2, mats.brass, -4.45, 5.45, -0.45);
      addBox(boothRoot, 0.32, 0.32, 8.2, mats.brass, 4.45, 5.45, -0.45);

      // Front twin reception islands
      addBox(boothRoot, 2.1, 1.0, 0.7, mats.obsidian, 2.2, 0.66, 3.7);
      addBox(boothRoot, 2.18, 0.08, 0.76, mats.whiteCounter, 2.2, 1.18, 3.7);

      addLoungeTable(boothRoot, -0.4, 0.16, 1.6);

      if (includeTechTotems) {
        addTotem(boothRoot, -1.6, 3.7, 0.25);
        addTotem(boothRoot, 3.7, 1.9, -0.55);
      }
    }

    const spec = PRESET_SPECS[preset];
    if (specTextEl && spec) {
      specTextEl.textContent =
        spec.text + (includeTechTotems ? ' · + Totem Touch Interativo' : '');
    }
  }

  buildBooth(currentPreset);

  // Orbit Camera State (smooth spring damping)
  let targetTheta = 0.58;
  let currentTheta = 0.58;
  let targetPhi = 0.44;
  let currentPhi = 0.44;
  let targetDist = PRESET_SPECS[currentPreset].camDist;
  let currentDist = targetDist;

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let isVisible = true;
  let isTabActive = !document.hidden;
  let rafId = null;

  function updateCamera() {
    const yLook = currentPreset === 'double100' ? 2.1 : 1.55;
    const x = currentDist * Math.sin(currentTheta) * Math.cos(currentPhi);
    const y = currentDist * Math.sin(currentPhi) + 0.8;
    const z = currentDist * Math.cos(currentTheta) * Math.cos(currentPhi);
    camera.position.set(x, y, z);
    camera.lookAt(0, yLook, 0);
  }

  function renderOnce() {
    updateCamera();
    renderer.render(scene, camera);
  }

  function syncLoop() {
    const shouldAnimate = isVisible && isTabActive && !prefersReduced;
    if (shouldAnimate && rafId === null) {
      rafId = requestAnimationFrame(tick);
    } else if (!shouldAnimate && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick() {
    rafId = null;
    if (!isDragging) {
      targetTheta += 0.0026; // Gentle architectural turntable
    }
    currentTheta += (targetTheta - currentTheta) * 0.08;
    currentPhi += (targetPhi - currentPhi) * 0.08;
    currentDist += (targetDist - currentDist) * 0.08;

    renderOnce();
    syncLoop();
  }

  // Pointer drag orbit (Mouse + Touch)
  mount.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetTheta -= dx * 0.0075;
      targetPhi = Math.min(0.95, Math.max(0.18, targetPhi + dy * 0.005));
      if (prefersReduced) {
        currentTheta = targetTheta;
        currentPhi = targetPhi;
        renderOnce();
      }
    },
    { passive: true }
  );

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  // Bind Typology Tabs & Interactive Totem Toggle
  document.querySelectorAll('[data-booth-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-booth-preset');
      if (!PRESET_SPECS[key]) return;
      currentPreset = key;
      targetDist = PRESET_SPECS[key].camDist;
      document.querySelectorAll('[data-booth-preset]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      buildBooth(currentPreset);
      if (prefersReduced) {
        currentDist = targetDist;
        renderOnce();
      }
    });
  });

  const techBtn = document.getElementById('toggleTechTotem');
  if (techBtn) {
    techBtn.addEventListener('click', () => {
      includeTechTotems = !includeTechTotems;
      techBtn.classList.toggle('is-active', includeTechTotems);
      techBtn.setAttribute('aria-pressed', includeTechTotems ? 'true' : 'false');
      buildBooth(currentPreset);
      if (prefersReduced) renderOnce();
    });
  }

  // "Orçar esta planta" button jumps to Briefing Builder and syncs details
  const quotePresetBtn = document.getElementById('quoteActive3d');
  if (quotePresetBtn) {
    quotePresetBtn.addEventListener('click', () => {
      const spec = PRESET_SPECS[currentPreset];
      const goalEl = document.getElementById('projectGoal');
      if (goalEl && spec) {
        goalEl.value =
          'Interesse na tipologia ' +
          spec.text +
          (includeTechTotems ? ' com Totem Touch / Ativação Interativa.' : '.');
        goalEl.dispatchEvent(new Event('input'));
      }
      const target = document.getElementById('orcamento');
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  function onResize() {
    if (!mount) return;
    const w = mount.clientWidth;
    const h = Math.max(mount.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderOnce();
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        isVisible = e.isIntersecting;
      });
      syncLoop();
    },
    { threshold: 0.05 }
  );
  io.observe(mount);

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    syncLoop();
  });

  window.addEventListener('resize', onResize, { passive: true });

  renderOnce();
  syncLoop();

  window.addEventListener(
    'pagehide',
    () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      clearGroup(boothRoot);
      Object.values(mats).forEach((m) => m.dispose());
      renderer.dispose();
    },
    { once: true }
  );
})();
