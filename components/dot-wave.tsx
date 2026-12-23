"use client";

import { useEffect, useRef } from "react";

type Three = typeof import("three");

const COLS = 170;
const ROWS = 92;
const OFF_PLANE = 99;

const MUTED = { light: [115, 115, 115], dark: [163, 163, 163] } as const;
const ACCENT = { light: [47, 84, 235], dark: [110, 144, 255] } as const;

const vertexShader = /* glsl */ `
  attribute float aRand;
  uniform float uTime, uAmp, uPixel;
  uniform vec2 uMouse;
  varying float vA;
  varying float vHot;
  void main() {
    vec3 p = position;
    float d = distance(p.xy, uMouse);
    float ripple = exp(-d * d * 0.35);
    float swell = sin(p.x * 0.55 + uTime * 0.7) * 0.22 + cos(p.y * 0.8 + uTime * 0.5) * 0.16;
    p.z += (swell + ripple * sin(d * 2.6 - uTime * 3.2) * 0.55) * uAmp;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.6 + ripple * 2.6 + aRand * 0.6) * uPixel * (9.0 / -mv.z);
    vA = smoothstep(17.0, 6.0, length(p.xy * vec2(1.0, 1.25)));
    vHot = ripple;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor, uAccent;
  uniform float uOpacity;
  varying float vA;
  varying float vHot;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 c = mix(uColor, uAccent, smoothstep(0.25, 0.9, vHot));
    gl_FragColor = vec4(c, vA * uOpacity * smoothstep(0.5, 0.32, r) * mix(0.36, 1.0, smoothstep(0.2, 0.7, vHot)));
  }
`;

const toUnit = (rgb: readonly number[]) => rgb.map((v) => v / 255);

function setup(THREE: Three, canvas: HTMLCanvasElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 2.2, 9);
  camera.lookAt(0, -0.6, 0);

  const positions = new Float32Array(COLS * ROWS * 3);
  const random = new Float32Array(COLS * ROWS);
  let n = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      positions[3 * n] = (col / (COLS - 1) - 0.5) * 34;
      positions[3 * n + 1] = (row / (ROWS - 1) - 0.5) * 18;
      random[n] = Math.random();
      n++;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(random, 1));

  const isDark = () => document.documentElement.classList.contains("dark");
  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(OFF_PLANE, OFF_PLANE) },
    uColor: { value: new THREE.Vector3() },
    uAccent: { value: new THREE.Vector3() },
    uAmp: { value: 1 },
    uOpacity: { value: 1 },
    uPixel: { value: renderer.getPixelRatio() },
  };
  const applyTheme = () => {
    const mode = isDark() ? "dark" : "light";
    uniforms.uColor.value.set(
      ...(toUnit(MUTED[mode]) as [number, number, number]),
    );
    uniforms.uAccent.value.set(
      ...(toUnit(ACCENT[mode]) as [number, number, number]),
    );
  };
  applyTheme();

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader,
    fragmentShader,
  });
  const points = new THREE.Points(geometry, material);
  points.rotation.x = -1.12;
  points.position.y = -1;
  points.frustumCulled = false;
  scene.add(points);

  const mouse = {
    x: OFF_PLANE,
    y: OFF_PLANE,
    tx: OFF_PLANE,
    ty: OFF_PLANE,
    rate: 6,
  };
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const normal = new THREE.Vector3();
  const hit = new THREE.Vector3();
  const ndc = new THREE.Vector2();

  const leave = () => {
    mouse.tx = OFF_PLANE;
    mouse.ty = OFF_PLANE;
    mouse.rate = 3;
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) return leave();

    ndc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(ndc, camera);
    points.updateMatrixWorld();
    normal.set(0, 0, 1).applyQuaternion(points.quaternion);
    plane.setFromNormalAndCoplanarPoint(normal, points.position);
    if (raycaster.ray.intersectPlane(plane, hit)) {
      points.worldToLocal(hit);
      mouse.tx = hit.x;
      mouse.ty = hit.y;
      mouse.rate = 6;
    }
  };

  const renderStill = () => {
    uniforms.uTime.value = 1.5;
    uniforms.uAmp.value = 1;
    uniforms.uOpacity.value = 1;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (reduced) renderStill();
  };

  let frame = 0;
  let running = false;
  let previous = 0;
  let begin = 0;

  const tick = (now: number) => {
    const t = now / 1000;
    const dt = Math.min(t - previous, 0.1);
    previous = t;
    const k = 1 - Math.exp(-dt * mouse.rate);
    mouse.x += (mouse.tx - mouse.x) * k;
    mouse.y += (mouse.ty - mouse.y) * k;

    // Eases in on load: the surface settles from a bigger swell while fading up.
    const intro = Math.min((t - begin) / 2.6, 1);
    uniforms.uAmp.value = 1 + 1.6 * (1 - intro) ** 3;
    uniforms.uOpacity.value = Math.min((t - begin) / 1.6, 1);
    uniforms.uMouse.value.set(mouse.x, mouse.y);
    uniforms.uTime.value = t;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running || reduced) return;
    running = true;
    previous = begin = performance.now() / 1000;
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibility = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  visibility.observe(canvas);
  const themeObserver = new MutationObserver(() => {
    applyTheme();
    if (reduced) renderStill();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  if (!reduced) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
  }

  return () => {
    stop();
    resizeObserver.disconnect();
    visibility.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", leave);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}

// Tilted field of dots with a constant ocean swell and ripples that follow the cursor.
export function DotWave({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let cleanup = () => {};

    import("three")
      .then((THREE) => {
        if (!cancelled) cleanup = setup(THREE, canvas);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] w-full [mask-image:linear-gradient(to_bottom,black_30%,transparent)] ${className}`}
    />
  );
}
