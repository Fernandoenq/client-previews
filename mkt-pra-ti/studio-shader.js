/* ==========================================================================
   Three.js Anamorphic Broadcast Light-Ribbon Shader (Hero Stage)
   Follows build-awwwards-quality-sites §5:
   - Capped DPR (<= 1.5)
   - Pauses offscreen (IntersectionObserver) & when document hidden
   - Disabled under prefers-reduced-motion or WebGL failure
   - Zero per-frame allocations & complete GPU resource disposal
   ========================================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

(function initCinemaShader() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const container = document.getElementById('heroShaderMount');
  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
  } catch (_err) {
    return; // Graceful static CSS fallback
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setSize(container.clientWidth, container.clientHeight, false);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geometry = new THREE.PlaneGeometry(2, 2);

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0.68, 0.58) },
    uResolution: {
      value: new THREE.Vector2(
        container.clientWidth * dpr,
        container.clientHeight * dpr
      ),
    },
  };

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform vec2 uResolution;

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);

        // Anamorphic cinema wave ribbons
        float wave1 = sin(p.x * 2.4 + uTime * 0.45 + ptr.x * 1.4) * 0.16;
        float wave2 = cos(p.x * 1.7 - uTime * 0.32 + ptr.y * 1.1) * 0.22;

        float ribbonA = exp(-abs(p.y - wave1 - 0.08) * 5.2);
        float ribbonB = exp(-abs(p.y - wave2 + 0.14) * 6.5);

        // Pointer anamorphic horizontal streak (cinema lens flare feel)
        vec2 dPtr = p - ptr;
        float flare = exp(-(dPtr.x * dPtr.x * 1.1 + dPtr.y * dPtr.y * 9.5));

        vec3 crimson = vec3(0.88, 0.14, 0.34);
        vec3 burgundy = vec3(0.42, 0.04, 0.16);
        vec3 champagne = vec3(0.90, 0.75, 0.46);

        vec3 col = burgundy * ribbonA * 0.55
                 + crimson * ribbonB * 0.38
                 + mix(crimson, champagne, 0.45) * flare * 0.34;

        float alpha = clamp((ribbonA * 0.35 + ribbonB * 0.28 + flare * 0.32), 0.0, 0.72);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  let targetX = 0.68;
  let targetY = 0.58;
  let rafId = null;
  let isHeroVisible = true;
  let isDocVisible = !document.hidden;
  let startTime = performance.now();

  function updateRunningState() {
    const shouldRun = isHeroVisible && isDocVisible;
    if (shouldRun && rafId === null) {
      rafId = requestAnimationFrame(tick);
    } else if (!shouldRun && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    rafId = null;
    uniforms.uTime.value = (now - startTime) * 0.001;
    // Spring-like smooth pointer interpolation
    uniforms.uPointer.value.x += (targetX - uniforms.uPointer.value.x) * 0.05;
    uniforms.uPointer.value.y += (targetY - uniforms.uPointer.value.y) * 0.05;
    renderer.render(scene, camera);
    updateRunningState();
  }

  function onPointerMove(e) {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    targetY = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
  }

  function onResize() {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w * dpr, h * dpr);
  }

  function onVisibilityChange() {
    isDocVisible = !document.hidden;
    updateRunningState();
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isHeroVisible = entry.isIntersecting;
      });
      updateRunningState();
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  const onContextLost = (e) => {
    e.preventDefault();
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };

  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  updateRunningState();

  function cleanup() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    io.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  }

  window.addEventListener('pagehide', cleanup, { once: true });
})();
