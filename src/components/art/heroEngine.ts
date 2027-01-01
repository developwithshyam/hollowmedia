import * as THREE from "three";

/**
 * The hero's real-time backdrop: a slow domain-warped liquid flowing on the
 * GPU. Fully procedural — no textures, no models, no video.
 */

const LIQUID_VERT = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const LIQUID_FRAG = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < OCTAVES; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03 + 11.7;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    float aspect = uRes.x / uRes.y;
    vec2 p = vec2(uv.x * aspect, uv.y) * 1.25 + vec2(0.0, 0.15);

    float t = uTime * 0.052;
    vec2 drift = uPointer * 0.14;

    // Two-stage domain warp: q bends the flow, r folds it into slow silk.
    vec2 q = vec2(
      fbm(p + vec2(0.0, t) + drift),
      fbm(p + vec2(5.2, 1.3) - vec2(t * 0.8, -t * 0.2))
    );
    vec2 r = vec2(
      fbm(p + 3.1 * q + vec2(1.7, 9.2) + vec2(t * 0.6, t * 0.9)),
      fbm(p + 3.1 * q + vec2(8.3, 2.8) - vec2(t * 0.7, 0.0))
    );
    float f = fbm(p + 3.3 * r + vec2(0.0, t * 0.5));

    // Palette authored in sRGB: ShaderMaterial output is written raw.
    vec3 cDeep = vec3(0.063, 0.043, 0.110);
    vec3 cAub = vec3(0.106, 0.063, 0.188);
    vec3 cDark = vec3(0.188, 0.078, 0.337);
    vec3 cElec = vec3(0.443, 0.204, 0.722);
    vec3 cSoft = vec3(0.588, 0.337, 0.847);
    vec3 cLav = vec3(0.761, 0.604, 0.949);

    vec3 col = mix(cDeep, cAub, smoothstep(0.18, 0.62, f));
    col = mix(col, cDark, smoothstep(0.32, 0.86, f + 0.35 * (r.x - 0.5)));
    col = mix(col, cElec, smoothstep(0.5, 0.86, f + 0.3 * (r.y - 0.5)) * 0.88);
    col = mix(col, cSoft, smoothstep(0.56, 0.95, length(r) * 0.9) * 0.58);

    // Light catching the silk folds.
    float ridgeA = pow(clamp(1.0 - abs(2.0 * f - 1.0), 0.0, 1.0), 6.0);
    float ridgeB = pow(clamp(1.0 - abs(2.0 * r.x - 1.0), 0.0, 1.0), 9.0);
    col += cLav * (ridgeA * 0.3 + ridgeB * 0.12);
    col += cSoft * pow(clamp(f, 0.0, 1.0), 3.0) * 0.16;

    // Soft light pooled behind the headline.
    vec2 c = (uv - vec2(0.5, 0.55)) * vec2(aspect, 1.0);
    float glow = exp(-dot(c, c) * 3.0);
    col += cElec * glow * 0.26;
    col += cSoft * glow * glow * 0.1;

    // Quiet edges.
    float vig = 1.0 - smoothstep(0.42, 1.08, length((uv - 0.5) * vec2(aspect * 0.92, 1.0)) * 1.1);
    col *= mix(0.52, 1.0, vig);

    // Fine grain keeps the gradients from banding.
    float g = hash(gl_FragCoord.xy + fract(uTime) * 53.0);
    col += (g - 0.5) * 0.024;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const BLIT_VERT = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BLIT_FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  varying vec2 vUv;

  void main() {
    gl_FragColor = vec4(texture2D(uMap, vUv).rgb, 1.0);
  }
`;

/**
 * Boots the WebGL renderer on `canvas` and starts the animation loop. Returns
 * a cleanup function that tears down every GPU resource and listener.
 */
export function initScene(canvas: HTMLCanvasElement, host: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 767px)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    // Full-screen quad: MSAA buys nothing, and the liquid is soft anyway.
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x08060d, 1);
  // A slowly drifting liquid reads identically at a lower buffer resolution.
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.25);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uRes = new THREE.Vector2(1, 1);
  const uPointer = new THREE.Vector2();
  const liquidGeo = new THREE.PlaneGeometry(2, 2);
  const liquidMat = new THREE.ShaderMaterial({
    vertexShader: LIQUID_VERT,
    fragmentShader: LIQUID_FRAG,
    uniforms: {
      uRes: { value: uRes },
      uTime: { value: 0 },
      uPointer: { value: uPointer },
    },
    defines: { OCTAVES: small ? 3 : 4 },
    depthTest: false,
    depthWrite: false,
  });
  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.frustumCulled = false;
  scene.add(liquidMesh);

  // The flow is soft, so it renders at half resolution and upscales for free.
  const target = new THREE.WebGLRenderTarget(2, 2, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  });
  const blitScene = new THREE.Scene();
  const blitGeo = new THREE.PlaneGeometry(2, 2);
  const blitMat = new THREE.ShaderMaterial({
    vertexShader: BLIT_VERT,
    fragmentShader: BLIT_FRAG,
    uniforms: { uMap: { value: target.texture } },
    depthTest: false,
    depthWrite: false,
  });
  const blitMesh = new THREE.Mesh(blitGeo, blitMat);
  blitMesh.frustumCulled = false;
  blitScene.add(blitMesh);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const drawSize = new THREE.Vector2();

  const draw = (time: number, dt: number) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 3.4);
    pointer.x += (pointer.tx - pointer.x) * k;
    pointer.y += (pointer.ty - pointer.y) * k;

    uPointer.set(pointer.x, pointer.y);
    liquidMat.uniforms.uTime.value = time;

    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);

    renderer.autoClear = true;
    renderer.render(blitScene, camera);
  };

  const resize = () => {
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    if (width === 0 || height === 0) return;

    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(drawSize);

    const liquidW = Math.max(2, Math.round(drawSize.x * 0.5));
    const liquidH = Math.max(2, Math.round(drawSize.y * 0.5));
    target.setSize(liquidW, liquidH);
    uRes.set(liquidW, liquidH);
  };

  let raf = 0;
  let running = false;
  let clockTime = 0;
  let lastNow = 0;
  let lastDraw = 0;
  let inView = true;
  // The flow is slow and soft; 30fps is indistinguishable and halves GPU work.
  const FRAME_MS = 1000 / 30;

  const frame = (now: number) => {
    raf = 0;
    if (!running) return;
    if (lastDraw && now - lastDraw < FRAME_MS - 2) {
      raf = window.requestAnimationFrame(frame);
      return;
    }
    const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
    lastNow = now;
    lastDraw = now;
    clockTime += dt;
    draw(clockTime, dt);
    raf = window.requestAnimationFrame(frame);
  };

  const start = () => {
    if (reduce || running || document.hidden || !inView) return;
    running = true;
    lastNow = 0;
    lastDraw = 0;
    raf = window.requestAnimationFrame(frame);
  };

  const stop = () => {
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((event.clientY / window.innerHeight) * 2 - 1);
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reduce) draw(4.2, 0);
  });
  resizeObserver.observe(host);

  let intersectionObserver: IntersectionObserver | null = null;
  if (!reduce) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(host);
  }

  resize();
  draw(reduce ? 4.2 : 0, 0.016);

  // Fade the canvas in only after its first painted frame.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });
  });

  if (!reduce) {
    if (fine) window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("visibilitychange", onVisibility);
    start();
  }

  return () => {
    stop();
    resizeObserver.disconnect();
    intersectionObserver?.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("visibilitychange", onVisibility);
    liquidGeo.dispose();
    liquidMat.dispose();
    target.dispose();
    blitGeo.dispose();
    blitMat.dispose();
    renderer.dispose();
  };
}
