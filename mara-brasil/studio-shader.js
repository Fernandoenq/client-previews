/* ==========================================================================
   MARA BRASIL REAL ESTATE — CHAMPAGNE-GOLD WATERFRONT SHADER (Three.js WebGL)
   Safeguards: DPR <= 1.5, pauses offscreen & hidden tab, skips reduced-motion,
   full dispose() cleanup on pagehide.
   ========================================================================== */
(function () {
  "use strict";

  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  var canvas = document.getElementById("hero-webgl");
  var hero = document.getElementById("hero");
  if (!canvas || !hero || typeof window.THREE === "undefined") return;

  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power"
    });
  } catch (e) {
    return;
  }

  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  var scene = new THREE.Scene();
  var camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var geometry = new THREE.PlaneGeometry(2, 2);

  var uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uPointer: { value: new THREE.Vector2(0.62, 0.45) }
  };

  var vertexShader = [
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = uv;",
    "  gl_Position = vec4(position, 1.0);",
    "}"
  ].join("\n");

  var fragmentShader = [
    "precision mediump float;",
    "varying vec2 vUv;",
    "uniform float uTime;",
    "uniform vec2 uResolution;",
    "uniform vec2 uPointer;",
    "",
    "float hash(vec2 p) {",
    "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);",
    "}",
    "",
    "float noise(vec2 p) {",
    "  vec2 i = floor(p);",
    "  vec2 f = fract(p);",
    "  vec2 u = f * f * (3.0 - 2.0 * f);",
    "  return mix(",
    "    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),",
    "    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),",
    "    u.y",
    "  );",
    "}",
    "",
    "void main() {",
    "  vec2 uv = vUv;",
    "  float aspect = uResolution.x / max(uResolution.y, 1.0);",
    "  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);",
    "  vec2 ptr = vec2((uPointer.x - 0.5) * aspect, uPointer.y - 0.5);",
    "",
    "  float t = uTime * 0.16;",
    "  float n1 = noise(p * 2.4 + vec2(t, -t * 0.6));",
    "  float n2 = noise(p * 4.8 - vec2(t * 0.8, t * 0.4));",
    "",
    "  // Subtle architectural waterfront horizon caustics",
    "  float ribbon = exp(-abs(p.y + 0.08 + sin(p.x * 2.3 + t * 1.6) * 0.12 + (n1 - 0.5) * 0.16) * 6.5);",
    "  float spotlight = exp(-length(p - ptr * 0.55) * 2.35);",
    "",
    "  vec3 obsidian = vec3(0.027, 0.035, 0.052);",
    "  vec3 champagne = vec3(0.835, 0.686, 0.415);",
    "  vec3 deepNavy = vec3(0.075, 0.122, 0.215);",
    "",
    "  vec3 col = obsidian;",
    "  col = mix(col, deepNavy, clamp(n1 * 0.55 + spotlight * 0.35, 0.0, 1.0));",
    "  col += champagne * (ribbon * 0.19 + spotlight * 0.14 + n2 * 0.03);",
    "",
    "  float vig = smoothstep(1.35, 0.2, length(p * vec2(0.82, 1.08)));",
    "  gl_FragColor = vec4(col * vig, 0.92);",
    "}"
  ].join("\n");

  var material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true,
    depthWrite: false
  });

  var mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  var targetPtr = { x: 0.64, y: 0.46 };
  var currentPtr = { x: 0.64, y: 0.46 };
  var isVisible = true;
  var isTabActive = !document.hidden;
  var rafId = null;
  var startTime = performance.now();

  function resize() {
    var rect = hero.getBoundingClientRect();
    var w = Math.max(1, Math.floor(rect.width));
    var h = Math.max(1, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w * dpr, h * dpr);
  }

  function renderLoop(now) {
    if (!isVisible || !isTabActive) {
      rafId = null;
      return;
    }
    uniforms.uTime.value = (now - startTime) * 0.001;
    currentPtr.x += (targetPtr.x - currentPtr.x) * 0.05;
    currentPtr.y += (targetPtr.y - currentPtr.y) * 0.05;
    uniforms.uPointer.value.set(currentPtr.x, currentPtr.y);
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(renderLoop);
  }

  function ensureRunning() {
    if (isVisible && isTabActive && rafId === null) {
      rafId = window.requestAnimationFrame(renderLoop);
    }
  }

  hero.addEventListener(
    "pointermove",
    function (e) {
      var r = hero.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        targetPtr.x = (e.clientX - r.left) / r.width;
        targetPtr.y = 1.0 - (e.clientY - r.top) / r.height;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", function () {
    isTabActive = !document.hidden;
    ensureRunning();
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
          ensureRunning();
        });
      },
      { threshold: 0.03 }
    );
    io.observe(hero);
  }

  window.addEventListener("pagehide", function () {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  });

  resize();
  ensureRunning();
})();
