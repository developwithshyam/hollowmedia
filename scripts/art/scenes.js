/**
 * HOLLOW MEDIA — procedural artwork scenes.
 *
 * Everything here is original, generated geometry rendered offline through
 * headless Chrome + Three.js. The shared language: objects suspended in an
 * infinite dark violet void, chrome and glass, lavender key light, a hint of
 * holographic pink and lime in the reflections.
 */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { TessellateModifier } from "three/addons/modifiers/TessellateModifier.js";
import { ASSETS } from "./assets.js";

const PALETTE = {
  void: "#08060D",
  deep: "#100B1C",
  aubergine: "#1B1030",
  shadow: "#301456",
  darkViolet: "#54218F",
  electric: "#7134B8",
  softViolet: "#9656D8",
  lavender: "#C29AF2",
  silver: "#777180",
  pearl: "#D9D3E2",
  lime: "#A4D76B",
  pink: "#E1B5FF",
};

/* ------------------------------------------------------------------ */
/* Deterministic helpers                                               */
/* ------------------------------------------------------------------ */

function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth, C-infinity pseudo-noise — continuous everywhere so displaced
 *  meshes stay seamless. */
function snoise(x, y, z = 0) {
  return (
    0.55 *
      Math.sin(x * 1.7 + Math.cos(y * 1.3 + z * 0.9)) *
      Math.cos(y * 1.5 + Math.sin(z * 1.1 + x * 0.7)) +
    0.3 * Math.sin(x * 3.1 + z * 2.3 + 0.7) * Math.sin(y * 2.7 + x * 1.9) +
    0.15 * Math.cos(x * 5.3 + y * 4.1 + z * 3.7)
  );
}

/* ------------------------------------------------------------------ */
/* Geometry builders                                                   */
/* ------------------------------------------------------------------ */

function torusKnotCurve({
  p = 2,
  q = 3,
  R = 1.15,
  r = 0.55,
  phase = 0,
  sx = 1,
  sy = 1,
  sz = 1,
  wobble = 0.08,
  points = 320,
} = {}) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const t = (i / points) * Math.PI * 2;
    const rr = R + r * Math.cos(q * t + phase);
    let x = rr * Math.cos(p * t) * sx;
    let y = r * Math.sin(q * t + phase) * sy;
    let z = rr * Math.sin(p * t) * sz;
    x += wobble * Math.sin(3 * t + 0.6);
    y += wobble * Math.cos(2 * t + 1.1);
    z += wobble * Math.sin(4 * t + 2.0);
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  curve.arcLengthDivisions = 1800;
  return curve;
}

function loopCurve({ R = 1.5, amp = 0.25, lobes = 2, depth = 0.5, phase = 0, points = 280 } = {}) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const t = (i / points) * Math.PI * 2;
    const rr = R + amp * Math.cos(lobes * t + phase);
    pts.push(
      new THREE.Vector3(
        Math.cos(t) * rr,
        Math.sin(t) * rr * 0.92,
        depth * Math.sin(2 * t + phase)
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  curve.arcLengthDivisions = 1800;
  return curve;
}

function spiralCurve({
  turns = 2.2,
  radius = 1.25,
  height = 3.6,
  phase = 0,
  wobble = 0.18,
  points = 280,
} = {}) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const u = i / (points - 1);
    const a = phase + u * Math.PI * 2 * turns;
    const rr = radius * (0.45 + 0.55 * Math.sin(Math.PI * u)) * (1 + wobble * 0.25 * Math.sin(a * 1.4));
    pts.push(new THREE.Vector3(Math.cos(a) * rr, (u - 0.5) * height, Math.sin(a) * rr));
  }
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  curve.arcLengthDivisions = 1800;
  return curve;
}

/** Sweep a variable-radius (optionally elliptical) cross-section along a curve. */
function makeTube(curve, radiusFn, { tubular = 480, radial = 64, squash = 1, closed = false } = {}) {
  curve.arcLengthDivisions = Math.max(curve.arcLengthDivisions || 0, 1800);
  const frames = curve.computeFrenetFrames(tubular, closed);
  const positions = [];
  const indices = [];
  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const v = new THREE.Vector3();
  const radiusAt = typeof radiusFn === "function" ? radiusFn : () => radiusFn;
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    curve.getPointAt(u, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);
    const r = Math.max(radiusAt(u), 0.0006);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a) * r;
      const cy = Math.sin(a) * r * squash;
      v.copy(P).addScaledVector(N, cx).addScaledVector(B, cy);
      positions.push(v.x, v.y, v.z);
    }
  }
  const ring = radial + 1;
  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * ring + j;
      const b = a + ring;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function displace(geo, amp, freq, offset = 0) {
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    n.fromBufferAttribute(nor, i);
    const d = snoise(v.x * freq + offset, v.y * freq, v.z * freq) * amp;
    v.addScaledVector(n, d);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeLiquidSphere(radius, { amp = 0.05, freq = 1.2, detail = 48 } = {}) {
  let geo = new THREE.IcosahedronGeometry(radius, detail);
  geo = mergeVertices(geo, 1e-5);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = snoise(v.x * freq, v.y * freq, v.z * freq);
    v.multiplyScalar((v.length() + amp * n) / v.length());
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeOrganicTorus(R, r, { amp = 0.16, freq = 1.15, tubular = 180, radial = 72, offset = 0 } = {}) {
  const geo = new THREE.TorusGeometry(R, r, radial, tubular);
  return displace(geo, amp, freq, offset);
}

function roundedRectShape(w, h, radius = 0.12) {
  const x = -w / 2;
  const y = -h / 2;
  const r = Math.min(radius, w / 2, h / 2);
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function archPath(w, h, bottomY = -h / 2, Cls = THREE.Path) {
  const p = new Cls();
  const r = w / 2;
  const arcCenterY = bottomY + h - r;
  p.moveTo(-r, bottomY);
  p.lineTo(r, bottomY);
  p.lineTo(r, arcCenterY);
  p.absarc(0, arcCenterY, r, 0, Math.PI, false);
  p.lineTo(-r, bottomY);
  return p;
}

function extrude(shape, depth = 0.3, bevel = 0.035) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 72,
    steps: 1,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/** Solid plate with a circular aperture. */
function plateWithHole(w, h, holeR, { depth = 0.26, holeX = 0, holeY = 0, corner = 0.14, bevel = 0.03 } = {}) {
  const shape = roundedRectShape(w, h, corner);
  const hole = new THREE.Path();
  hole.absarc(holeX, holeY, holeR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return extrude(shape, depth, bevel);
}

/** Arch slab (solid) and arch frame (with an arch-shaped opening). */
function archSlab(w, h, { depth = 0.3, bevel = 0.035 } = {}) {
  return extrude(archPath(w, h, -h / 2, THREE.Shape), depth, bevel);
}

function archFrame(w, h, innerW, innerH, { depth = 0.3, bevel = 0.03 } = {}) {
  const shape = archPath(w, h, -h / 2, THREE.Shape);
  const hole = archPath(innerW, innerH, -h / 2 + (h - innerH) * 0.12, THREE.Path);
  shape.holes.push(hole);
  return extrude(shape, depth, bevel);
}

/** Extruded plate geometry, tessellated and gently warped so flat chrome
 *  catches flowing highlights instead of one uniform environment colour. */
function liquidPlate(geo, { amp = 0.07, freq = 1.15, maxEdge = 0.14 } = {}) {
  let g = new TessellateModifier(maxEdge, 8).modify(geo);
  g = mergeVertices(g, 1e-4);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, pos.getZ(i) + amp * snoise(x * freq + 0.4, y * freq, 0.7));
  }
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------------ */
/* Shared environment, materials, lights                               */
/* ------------------------------------------------------------------ */

const envCache = new Map();

function getEnvironment(renderer, key = "default") {
  if (envCache.has(key)) return envCache.get(key);
  const envScene = new THREE.Scene();
  // `contrast` renders a darker sky so chrome reads as deep, moody liquid metal.
  const domeTop = key === "contrast" ? "#4c4466" : "#7e769c";

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(60, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(domeTop) },
        uBottom: { value: new THREE.Color("#0c0816") },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vDir;
        uniform vec3 uTop;
        uniform vec3 uBottom;
        void main() {
          float h = smoothstep(-0.5, 0.75, vDir.y);
          vec3 c = mix(uBottom, uTop, h);
          float band = exp(-pow((vDir.y - 0.02) * 2.4, 2.0));
          c += vec3(0.16, 0.07, 0.32) * band;
          // darker horizon belt behind the camera gives chrome a shadowed seam
          float belt = exp(-pow((vDir.y + 0.12) * 3.2, 2.0)) * smoothstep(0.2, 0.9, vDir.z);
          c *= 1.0 - 0.55 * belt;
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    })
  );
  envScene.add(dome);

  // Soft-gradient studio panels. Large, feathered light sources give chrome
  // broad flowing reflections instead of thin hot strips.
  const softbox = (hex, intensity, pos, size) => {
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(hex).multiplyScalar(intensity) } },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        uniform vec3 uColor;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float m = smoothstep(1.0, 0.0, r);
          m = m * m * (3.0 - 2.0 * m);
          gl_FragColor = vec4(uColor * m, 1.0);
        }
      `,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.position.set(...pos);
    mesh.scale.set(size[0], size[1], 1);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  };

  // Studio ring around the camera axis (+z): what the camera-facing chrome
  // actually reflects. Broad pearl/violet fields for silver mid-tones, violet
  // for atmosphere, tiny pink & lime hints for iridescence.
  softbox("#ffffff", 2.8, [-7, 8, 9], [16, 12]);
  softbox(PALETTE.softViolet, 1.9, [-10, 0, 6], [4, 14]);
  softbox(PALETTE.pearl, 2.2, [9, 5, 8], [12, 10]);
  softbox(PALETTE.lavender, 2.0, [3, 13, -2], [16, 4]);
  softbox(PALETTE.pink, 2.0, [8, -5, 7], [8, 2]);
  softbox(PALETTE.lime, 1.6, [-6, -3, -10], [4, 2]);
  softbox(PALETTE.darkViolet, 0.9, [0, 0, -13], [20, 12]);
  softbox(PALETTE.electric, 2.6, [2, -8, 6], [12, 6]);
  softbox("#05030a", 1.0, [0, -11, 0], [20, 8]);
  softbox(PALETTE.pearl, 2.6, [2, 2, 13], [2, 10]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(envScene, 0.028, 0.1, 200);
  pmrem.dispose();
  envCache.set(key, target.texture);
  return target.texture;
}

function makeMaterials() {
  return {
    chrome: new THREE.MeshPhysicalMaterial({
      color: "#f4f1f9",
      metalness: 1,
      roughness: 0.09,
      envMapIntensity: 1.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 0.3,
      iridescenceIOR: 1.65,
      iridescenceThicknessRange: [140, 520],
    }),
    liquid: new THREE.MeshPhysicalMaterial({
      color: "#efeaf8",
      metalness: 1,
      roughness: 0.055,
      envMapIntensity: 1.25,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      iridescence: 0.55,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [220, 820],
    }),
    silver: new THREE.MeshPhysicalMaterial({
      color: "#cfc9db",
      metalness: 1,
      roughness: 0.13,
      envMapIntensity: 1.2,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
    }),
    darkMetal: new THREE.MeshPhysicalMaterial({
      color: "#2c2439",
      metalness: 1,
      roughness: 0.17,
      envMapIntensity: 1.1,
      clearcoat: 0.5,
      clearcoatRoughness: 0.12,
    }),
    darkChrome: new THREE.MeshPhysicalMaterial({
      color: "#4c4260",
      metalness: 1,
      roughness: 0.11,
      envMapIntensity: 1.35,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 0.4,
      iridescenceIOR: 1.5,
      iridescenceThicknessRange: [180, 620],
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.06,
      transmission: 0.94,
      thickness: 1.3,
      ior: 1.46,
      attenuationColor: new THREE.Color("#a06be8"),
      attenuationDistance: 3.6,
      envMapIntensity: 2.2,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      specularIntensity: 1,
      iridescence: 0.7,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [120, 480],
    }),
    darkGlass: new THREE.MeshPhysicalMaterial({
      color: "#1c1230",
      metalness: 0.2,
      roughness: 0.045,
      transmission: 0.62,
      thickness: 1.6,
      ior: 1.5,
      attenuationColor: new THREE.Color("#3a1a6e"),
      attenuationDistance: 1.4,
      envMapIntensity: 1.9,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    }),
    glow: new THREE.MeshBasicMaterial({
      color: new THREE.Color(PALETTE.lavender).multiplyScalar(2.4),
    }),
    glowPink: new THREE.MeshBasicMaterial({
      color: new THREE.Color(PALETTE.pink).multiplyScalar(2.0),
    }),
  };
}

function addStudioLights(scene, { key = 2.2, rim = 1.7, fill = 0.5, pink = 20 } = {}) {
  const k = new THREE.DirectionalLight(PALETTE.lavender, key);
  k.position.set(-6, 7, 6);
  scene.add(k);
  const r = new THREE.DirectionalLight(PALETTE.softViolet, rim);
  r.position.set(6, 2, -6);
  scene.add(r);
  const f = new THREE.DirectionalLight(PALETTE.electric, fill);
  f.position.set(2, -5, 5);
  scene.add(f);
  const p = new THREE.PointLight(PALETTE.pink, pink, 30, 2);
  p.position.set(4, -2, 5);
  scene.add(p);
  return { key: k, rim: r, fill: f, pink: p };
}

/* ------------------------------------------------------------------ */
/* Background, particles & post                                        */
/* ------------------------------------------------------------------ */

function createBackground({
  width,
  height,
  glow = [0.5, 0.5],
  glowStrength = 0.55,
  glow2 = [0.25, 0.75],
  rays = 0.25,
  seed = 1,
} = {}) {
  const mat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uAspect: { value: width / height },
      // Glow positions arrive as top-left screen fractions; UV space is bottom-left.
      uGlow: { value: new THREE.Vector2(glow[0], 1 - glow[1]) },
      uGlowColor: { value: new THREE.Color(PALETTE.electric) },
      uGlowStrength: { value: glowStrength },
      uGlow2: { value: new THREE.Vector2(glow2[0], 1 - glow2[1]) },
      uGlow2Color: { value: new THREE.Color(PALETTE.shadow) },
      uRays: { value: rays },
      uSeed: { value: seed },
      uBase: { value: new THREE.Color(PALETTE.void) },
      uBase2: { value: new THREE.Color(PALETTE.deep) },
      uBase3: { value: new THREE.Color(PALETTE.aubergine) },
      uHaze: { value: new THREE.Color(PALETTE.shadow) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform vec2 uGlow;
      uniform vec2 uGlow2;
      uniform vec3 uGlowColor;
      uniform vec3 uGlow2Color;
      uniform vec3 uBase;
      uniform vec3 uBase2;
      uniform vec3 uBase3;
      uniform vec3 uHaze;
      uniform float uGlowStrength;
      uniform float uRays;
      uniform float uAspect;
      uniform float uSeed;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, amp = 0.5;
        for (int i = 0; i < 4; i++) { v += amp * noise(p); p = p * 2.03 + 7.3; amp *= 0.5; }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = uv - 0.5;
        p.x *= uAspect;

        // deep void base — near-black with deep aubergine undertones
        float g = smoothstep(0.0, 1.0, uv.x * 0.5 + (1.0 - uv.y) * 0.5);
        vec3 col = mix(uBase2, uBase, g);
        col = mix(col, uBase3, 0.2 * smoothstep(0.3, 1.0, uv.x * 0.55 + uv.y * 0.45));

        // violet atmosphere glow behind the sculpture
        vec2 gp = uGlow - 0.5; gp.x *= uAspect;
        float d1 = length(p - gp);
        float core = exp(-d1 * d1 * 11.0);
        float halo = exp(-d1 * 4.2);
        col += uGlowColor * (core * 0.34 + halo * 0.045) * uGlowStrength;

        vec2 gp2 = uGlow2 - 0.5; gp2.x *= uAspect;
        float d2 = length(p - gp2);
        col += uGlow2Color * exp(-d2 * d2 * 5.0) * uGlowStrength * 0.32;

        // soft volumetric shafts radiating from the key glow (no atan seam)
        vec2 lp = p - gp;
        float ang = atan(lp.y, lp.x);
        float rayPattern = 0.5 + 0.5 * sin(ang * 5.0 + 1.5 * sin(ang * 3.0 + uSeed) + uSeed * 2.0);
        rayPattern = pow(max(rayPattern, 0.0), 4.0);
        float shaft = rayPattern * exp(-d1 * 4.4);
        col += (uGlowColor * 0.45 + vec3(0.015, 0.006, 0.04)) * shaft * uRays;

        // fine atmospheric haze
        float haze = fbm(uv * vec2(3.0 * uAspect, 3.0) + uSeed * 5.0);
        col += uHaze * haze * 0.07;

        // edge darkening
        vec2 q = (uv - 0.5) * 2.0;
        float vig = smoothstep(1.4, 0.3, length(q));
        col *= mix(0.55, 1.0, vig);

        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  return mesh;
}

function createParticles({
  count = 320,
  spread = [8, 5, 5.5],
  center = [0, 0, 0],
  seed = 7,
  size = 1,
  opacity = 0.8,
  color = PALETTE.lavender,
  pixelFactor = 0.036,
} = {}) {
  const rand = makeRng(seed);
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = center[0] + (rand() * 2 - 1) * spread[0];
    positions[i * 3 + 1] = center[1] + (rand() * 2 - 1) * spread[1];
    positions[i * 3 + 2] = center[2] + (rand() * 2 - 1) * spread[2];
    sizes[i] = (0.22 + Math.pow(rand(), 2.2) * 1.5) * size;
    alphas[i] = (0.1 + rand() * 0.75) * opacity;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uScale: { value: 50 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAlpha;
      varying float vAlpha;
      uniform float uScale;
      void main() {
        vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uScale / max(-mv.z, 0.5);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c);
        if (r > 0.5) discard;
        float a = pow(smoothstep(0.5, 0.0, r), 1.6);
        gl_FragColor = vec4(uColor * 1.8, a * vAlpha);
      }
    `,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.userData.isParticles = true;
  points.userData.pixelFactor = pixelFactor;
  return points;
}

const GrainShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSeed: { value: 0.37 },
    uGrain: { value: 0.032 },
    uVignette: { value: 0.3 },
    uCA: { value: 0.0009 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uSeed;
    uniform float uGrain;
    uniform float uVignette;
    uniform float uCA;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;
      vec2 d = uv - 0.5;
      float r2 = dot(d, d);
      vec2 off = d * uCA * (0.4 + r2 * 2.4);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;

      float vig = smoothstep(1.02, 0.28, length(d * vec2(1.0, 0.92)));
      col *= mix(1.0 - uVignette, 1.0, vig);

      float g = hash(gl_FragCoord.xy + uSeed * 137.0) - 0.5;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col += g * uGrain * (0.4 + 0.6 * (1.0 - smoothstep(0.0, 0.75, lum)));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

/* ------------------------------------------------------------------ */
/* Framing helper — place a group at a screen position                 */
/* ------------------------------------------------------------------ */

function frameGroup(camera, group, { screenX = 0.5, screenY = 0.5, fill = 0.75, direction = [0.4, 0.2, 1] } = {}) {
  group.updateMatrixWorld(true);
  camera.updateMatrixWorld();

  // Sample world-space vertices so we frame the actual projected silhouette
  // rather than a loose bounding sphere.
  const points = [];
  const tmp = new THREE.Vector3();
  group.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.attributes?.position) return;
    const pos = obj.geometry.attributes.position;
    const stride = Math.max(1, Math.floor(pos.count / 24000));
    for (let i = 0; i < pos.count; i += stride) {
      tmp.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      points.push(tmp.clone());
    }
  });

  const box = new THREE.Box3().setFromObject(group);
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const dir = new THREE.Vector3(...direction).normalize();
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const tanV = Math.tan(fov / 2);
  const tanH = tanV * camera.aspect;
  const aspect = camera.aspect;
  const minAspect = Math.min(aspect, 1);
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const rel = new THREE.Vector3();
  const target = sphere.center.clone();
  let dist = sphere.radius / Math.min(tanV, tanH) / Math.max(fill, 0.01);

  const project = () => {
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    forward.setFromMatrixColumn(camera.matrixWorld, 2).negate();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of points) {
      rel.copy(p).sub(camera.position);
      const z = rel.dot(forward);
      if (z <= 0.05) continue;
      const x = rel.dot(right) / (z * tanH);
      const y = rel.dot(up) / (z * tanV);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    return { minX, maxX, minY, maxY };
  };

  const wantX = screenX * 2 - 1;
  const wantY = 1 - screenY * 2;

  for (let outer = 0; outer < 3; outer++) {
    // Fit: largest projected extent = `fill` of the smaller screen dimension.
    for (let i = 0; i < 2; i++) {
      const b = project();
      if (!Number.isFinite(b.minX)) break;
      const spanX = ((b.maxX - b.minX) / 2) * (aspect / minAspect);
      const spanY = ((b.maxY - b.minY) / 2) * (1 / minAspect);
      const span = Math.max(spanX, spanY);
      if (span <= 0) break;
      dist *= span / fill;
    }
    // Centre the projected bounding box on the requested screen position.
    for (let i = 0; i < 2; i++) {
      const b = project();
      if (!Number.isFinite(b.minX)) break;
      const cx = (b.minX + b.maxX) / 2;
      const cy = (b.minY + b.maxY) / 2;
      target.addScaledVector(right, -(wantX - cx) * dist * tanH);
      target.addScaledVector(up, (cy - wantY) * dist * tanV);
    }
  }
  project();
}

/* ------------------------------------------------------------------ */
/* Composite helpers                                                   */
/* ------------------------------------------------------------------ */

function rod(a, b, radius, mat, radial = 12) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial, 1), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function wireCube(size, radius, mat) {
  const g = new THREE.Group();
  const h = size / 2;
  const corners = [];
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) corners.push(new THREE.Vector3(x, y, z));
  for (let i = 0; i < corners.length; i++) {
    for (let j = i + 1; j < corners.length; j++) {
      const a = corners[i];
      const b = corners[j];
      const d = Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z);
      if (Math.abs(d - size) < 1e-4) g.add(rod(a, b, radius, mat, 10));
    }
  }
  return g;
}

function makeAperture(mats) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.2, 48, 220), mats.liquid);
  g.add(outer);
  const mid = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.075, 32, 180), mats.chrome);
  mid.position.z = 0.14;
  g.add(mid);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.045, 24, 160), mats.darkMetal);
  inner.position.z = 0.24;
  g.add(inner);

  // Iris blades sweeping around the opening.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.27);
    holder.rotation.z = a + Math.PI / 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.26, 0.03), mats.chrome);
    blade.rotation.x = 0.62;
    holder.add(blade);
    g.add(holder);
  }

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.02, 16, 160), mats.glow);
  halo.position.z = 0.3;
  g.add(halo);

  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.5, 72, 56), mats.glass);
  lens.position.z = 0.08;
  lens.scale.z = 0.7;
  g.add(lens);

  return g;
}

function createBeam({ length = 5, rTop = 0.6, rBottom = 0.1, color = PALETTE.softViolet, opacity = 0.18 } = {}) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, length, 40, 12, true);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewW;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewW = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewW;
      void main() {
        float facing = abs(dot(normalize(vNormalW), normalize(vViewW)));
        float core = pow(facing, 2.4);
        float along = smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.3, vUv.y);
        gl_FragColor = vec4(uColor * 1.6, uOpacity * core * along);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

function addBeam(
  scene,
  { start = [0, 0, 0], dir = [0.5, 1, 0.3], length = 5.5, rBottom = 0.1, rTop = 0.6, color = PALETTE.softViolet, opacity = 0.18 } = {}
) {
  const mesh = createBeam({ length, rTop, rBottom, color, opacity });
  const d = new THREE.Vector3(...dir).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  mesh.position.set(...start).addScaledVector(d, length / 2);
  scene.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------------ */
/* Scene builders                                                      */
/* ------------------------------------------------------------------ */

function sceneHero(ctx) {
  const { scene, camera, width, height } = ctx;
  const mobile = height > width;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.4, rim: 2.0, fill: 0.55, pink: 24 });

  scene.add(
    createBackground({
      width,
      height,
      glow: mobile ? [0.56, 0.28] : [0.67, 0.46],
      glowStrength: mobile ? 0.68 : 0.52,
      glow2: mobile ? [0.18, 0.66] : [0.28, 0.76],
      rays: 0.36,
      seed: 3,
    })
  );

  const group = new THREE.Group();

  // Dominant liquid-chrome loop: a thick, flowing band with a breathing radius.
  const loopA = loopCurve({ R: 1.42, amp: 0.3, lobes: 2, depth: 0.8, phase: 0.35, points: 360 });
  const tubeA = new THREE.Mesh(
    makeTube(loopA, (u) => 0.25 + 0.1 * Math.cos(Math.PI * 2 * 2 * u + 0.5), { tubular: 620, radial: 72, closed: true, squash: 0.82 }),
    mats.liquid
  );
  group.add(tubeA);

  // Interlocking chrome ring threading through the first loop at an angle.
  const loopB = loopCurve({ R: 1.05, amp: 0.24, lobes: 3, depth: 0.45, phase: 1.7, points: 300 });
  const tubeB = new THREE.Mesh(
    makeTube(loopB, (u) => 0.125 + 0.045 * Math.cos(Math.PI * 2 * 3 * u + 0.9), { tubular: 620, radial: 56, closed: true, squash: 0.88 }),
    mats.chrome
  );
  tubeB.rotation.set(1.25, 0.42, 0.5);
  tubeB.position.set(0.18, 0.1, 0.15);
  group.add(tubeB);

  // Translucent glass sphere nestled into the composition.
  const glassSphere = new THREE.Mesh(new THREE.SphereGeometry(0.74, 96, 80), mats.glass);
  glassSphere.position.set(-0.42, -0.5, 0.62);
  group.add(glassSphere);

  // Satellite chrome sphere.
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.22, 64, 48), mats.chrome);
  sat.position.set(1.55, 1.0, 0.2);
  group.add(sat);

  // Fine orbital hairline.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.014, 16, 320), mats.silver);
  ring.position.set(-0.1, 0.02, -0.35);
  ring.rotation.set(1.12, 0.28, 0.58);
  group.add(ring);

  group.rotation.set(0.16, -0.42, -0.1);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, {
    screenX: mobile ? 0.54 : 0.68,
    screenY: mobile ? 0.31 : 0.47,
    fill: mobile ? 0.7 : 0.62,
    direction: [0.35, 0.16, 1],
  });

  scene.add(createParticles({ count: 380, spread: [8.5, 5.5, 6], seed: 11, size: 0.9, opacity: 0.8 }));
  scene.add(createParticles({ count: 16, spread: [7, 4.5, 4], center: [0, 0, -0.5], seed: 23, size: 3.4, opacity: 0.16, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneSphere(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.1, rim: 1.7, fill: 0.4, pink: 16 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.54, 0.44],
      glowStrength: 0.62,
      glow2: [0.2, 0.78],
      rays: 0.26,
      seed: 5,
    })
  );

  const group = new THREE.Group();
  const sphere = new THREE.Mesh(makeLiquidSphere(1.5, { amp: 0.05, freq: 1.3, detail: 56 }), mats.liquid);
  sphere.rotation.set(0.4, 0.7, 0.2);
  group.add(sphere);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.02, 16, 320), mats.chrome);
  ring.rotation.set(1.15, 0.35, 0.5);
  group.add(ring);

  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 48, 40), mats.chrome);
  moon.position.set(1.55, 1.32, -0.4);
  group.add(moon);

  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.43, fill: 0.6, direction: [0.3, 0.18, 1] });

  scene.add(createParticles({ count: 220, spread: [6, 6, 5], seed: 31, size: 0.85, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 37, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneLoop(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.3, rim: 2.0, fill: 0.45, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.68, 0.5],
      glowStrength: 0.66,
      glow2: [0.28, 0.74],
      rays: 0.42,
      seed: 9,
    })
  );

  const group = new THREE.Group();

  const loopA = loopCurve({ R: 1.5, amp: 0.26, lobes: 2, depth: 0.62, phase: 0.4 });
  const meshA = new THREE.Mesh(
    makeTube(loopA, (u) => 0.3 + 0.1 * Math.cos(Math.PI * 2 * 2 * u + 0.4), { tubular: 620, radial: 72, closed: true, squash: 0.8 }),
    mats.liquid
  );
  meshA.rotation.set(0.55, 0.2, 0.35);
  group.add(meshA);

  const loopB = loopCurve({ R: 1.1, amp: 0.3, lobes: 3, depth: 0.32, phase: 1.4 });
  const meshB = new THREE.Mesh(
    makeTube(loopB, (u) => 0.16 + 0.06 * Math.cos(Math.PI * 2 * 3 * u), { tubular: 620, radial: 56, closed: true, squash: 0.85 }),
    mats.chrome
  );
  meshB.rotation.set(1.32, 0.55, 0.4);
  meshB.position.set(0.2, 0.15, 0.35);
  group.add(meshB);

  const loopC = loopCurve({ R: 1.78, amp: 0.18, lobes: 5, depth: 0.42, phase: 2.1 });
  const meshC = new THREE.Mesh(
    makeTube(loopC, (u) => 0.06 + 0.025 * Math.sin(Math.PI * 2 * 4 * u), { tubular: 560, radial: 48, closed: true }),
    mats.silver
  );
  meshC.rotation.set(0.35, 1.15, 0.6);
  group.add(meshC);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.4, 64, 48), mats.glass);
  orb.position.set(-0.68, 0.58, 0.78);
  group.add(orb);

  group.rotation.set(0.1, -0.25, 0.0);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.7, screenY: 0.5, fill: 0.8, direction: [0.3, 0.22, 1] });

  scene.add(createParticles({ count: 300, spread: [10, 5, 6], center: [1.5, 0, 0], seed: 41, size: 0.9, opacity: 0.75 }));
  scene.add(createParticles({ count: 12, spread: [8, 4, 4], center: [1.5, 0, -1], seed: 43, size: 3.2, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneGlass(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 1.8, fill: 0.6, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.44],
      glowStrength: 0.6,
      glow2: [0.2, 0.78],
      rays: 0.3,
      seed: 15,
    })
  );

  const group = new THREE.Group();

  // Flowing translucent glass ribbon.
  const ribbonCurve = loopCurve({ R: 1.25, amp: 0.36, lobes: 2, depth: 0.85, phase: 0.8, points: 360 });
  const ribbon = new THREE.Mesh(
    makeTube(ribbonCurve, (u) => 0.3 + 0.11 * Math.sin(Math.PI * 2 * 2 * u + 0.3), { tubular: 520, radial: 64, closed: true, squash: 0.72 }),
    mats.glass
  );
  ribbon.rotation.set(0.5, 0.3, 0.2);
  group.add(ribbon);

  // Liquid chrome core threading the glass loop.
  const coreCurve = loopCurve({ R: 0.72, amp: 0.22, lobes: 3, depth: 0.5, phase: 2.1, points: 260 });
  const core = new THREE.Mesh(
    makeTube(coreCurve, (u) => 0.16 + 0.05 * Math.cos(Math.PI * 2 * 3 * u), { tubular: 520, radial: 56, closed: true }),
    mats.liquid
  );
  core.position.set(0.1, -0.12, 0.15);
  group.add(core);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 72, 60), mats.glass);
  orb.position.set(0.68, 0.72, 0.35);
  group.add(orb);

  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.15, 48, 40), mats.chrome);
  sat.position.set(-1.0, 0.85, 0.2);
  group.add(sat);

  group.rotation.set(0.12, -0.3, 0.05);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.45, fill: 0.68, direction: [0.35, 0.15, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 51, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 53, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneArchitecture(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 18 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.56, 0.46],
      glowStrength: 0.56,
      glow2: [0.22, 0.76],
      rays: 0.42,
      seed: 21,
    })
  );

  const group = new THREE.Group();

  // Dark glass arch frame at the back.
  const backArch = new THREE.Mesh(archFrame(2.7, 3.8, 1.5, 2.7, { depth: 0.42, bevel: 0.045 }), mats.darkGlass);
  backArch.position.set(-0.55, 0.1, -0.6);
  backArch.rotation.y = 0.36;
  group.add(backArch);

  // Liquid chrome arch frame stepping forward.
  const frontArch = new THREE.Mesh(archFrame(1.95, 2.75, 1.05, 1.9, { depth: 0.36, bevel: 0.04 }), mats.liquid);
  frontArch.position.set(0.42, -0.15, 0.42);
  frontArch.rotation.y = -0.28;
  group.add(frontArch);

  // Wavy chrome plate with a circular opening standing to the right.
  const plate = new THREE.Mesh(
    liquidPlate(plateWithHole(1.8, 1.8, 0.52, { depth: 0.22, holeX: 0.05, holeY: 0.08, corner: 0.06, bevel: 0.035 }), { maxEdge: 0.13 }),
    mats.liquid
  );
  plate.position.set(1.52, -0.72, 0.95);
  plate.rotation.set(0.04, -0.5, 0.03);
  group.add(plate);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 32, 220), mats.chrome);
  ring.position.set(-0.05, 0.82, 0.62);
  ring.rotation.set(1.05, 0.28, 0.5);
  group.add(ring);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 64, 48), mats.glass);
  orb.position.set(-0.3, 1.62, 0.75);
  group.add(orb);

  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 48, 40), mats.chrome);
  orb2.position.set(0.95, -1.6, 0.8);
  group.add(orb2);

  group.rotation.set(0.03, -0.12, 0);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.57, screenY: 0.5, fill: 0.7, direction: [0.35, 0.12, 1] });

  scene.add(createParticles({ count: 320, spread: [9, 5, 6], center: [1, 0, 0], seed: 57, size: 0.9, opacity: 0.75 }));
  scene.add(createParticles({ count: 12, spread: [8, 4, 4], center: [0, 0, -1], seed: 59, size: 3.2, opacity: 0.15, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneCampaign(ctx) {
  const { scene, camera, width, height } = ctx;
  const portrait = height > width;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.3, rim: 2.0, fill: 0.5, pink: 22 });

  scene.add(
    createBackground({
      width,
      height,
      glow: portrait ? [0.52, 0.42] : [0.68, 0.47],
      glowStrength: 0.56,
      glow2: portrait ? [0.22, 0.76] : [0.3, 0.76],
      rays: 0.4,
      seed: 27,
    })
  );

  const rand = makeRng(19);
  const group = new THREE.Group();

  const core = new THREE.Mesh(makeLiquidSphere(0.88, { amp: 0.045, freq: 1.25, detail: 48 }), mats.liquid);
  core.rotation.set(0.3, 0.6, 0.1);
  group.add(core);

  const ringSpecs = [
    { R: 1.55, tube: 0.035, rot: [1.1, 0.3, 0.5], mat: mats.chrome },
    { R: 1.95, tube: 0.022, rot: [0.55, 1.05, 0.25], mat: mats.silver },
    { R: 1.25, tube: 0.05, rot: [1.45, 0.9, 1.1], mat: mats.chrome },
  ];
  for (const s of ringSpecs) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(s.R, s.tube, 16, 240), s.mat);
    r.rotation.set(...s.rot);
    group.add(r);
  }

  const shardGeos = [new THREE.BoxGeometry(1, 0.17, 0.05), new THREE.BoxGeometry(1, 0.32, 0.04), new THREE.TetrahedronGeometry(0.55, 0)];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + rand() * 0.5;
    const rad = 1.5 + rand() * 1.3;
    const y = (rand() * 2 - 1) * 1.25;
    const mesh = new THREE.Mesh(i % 4 === 3 ? shardGeos[2] : shardGeos[i % 2], i % 5 === 4 ? mats.glass : mats.chrome);
    mesh.scale.setScalar(0.35 + rand() * 0.5);
    mesh.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad * 0.6);
    mesh.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    group.add(mesh);
  }

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 48, 40), mats.glass);
  orb.position.set(-1.35, 0.95, 0.5);
  group.add(orb);

  group.rotation.set(0.06, -0.2, 0.05);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, {
    screenX: portrait ? 0.52 : 0.67,
    screenY: portrait ? 0.42 : 0.48,
    fill: portrait ? 0.74 : 0.72,
    direction: [0.32, 0.16, 1],
  });

  scene.add(createParticles({ count: 320, spread: [8, 5.5, 6], center: portrait ? [0, 0, 0] : [1.2, 0, 0], seed: 61, size: 0.9, opacity: 0.75 }));
  scene.add(createParticles({ count: 12, spread: [7, 4.5, 4], center: [0, 0, -1], seed: 63, size: 3.2, opacity: 0.15, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneBrand(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 1.9, fill: 0.5, pink: 18 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.44],
      glowStrength: 0.58,
      glow2: [0.22, 0.78],
      rays: 0.3,
      seed: 33,
    })
  );

  const group = new THREE.Group();

  const backPlate = new THREE.Mesh(
    plateWithHole(2.1, 2.8, 0.58, { depth: 0.2, holeX: 0.18, holeY: 0.36, corner: 0.05, bevel: 0.03 }),
    mats.darkGlass
  );
  backPlate.position.set(0.42, -0.14, -0.62);
  backPlate.rotation.set(0.03, 0.44, -0.06);
  group.add(backPlate);

  const plate = new THREE.Mesh(
    liquidPlate(plateWithHole(2.35, 3.1, 0.68, { depth: 0.34, holeX: 0.16, holeY: 0.42, corner: 0.06, bevel: 0.04 }), { amp: 0.075, freq: 1.2 }),
    mats.liquid
  );
  plate.position.set(-0.1, 0, 0.1);
  plate.rotation.set(0.02, -0.36, 0.05);
  group.add(plate);

  // Chrome ring threading the circular opening (follows the plate transform).
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.05, 24, 200), mats.chrome);
  ring.position.set(0.16, 0.42, 0.12);
  ring.rotation.set(1.05, 0.25, 0.3);
  plate.add(ring);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 56, 44), mats.chrome);
  orb.position.set(1.18, -0.98, 0.75);
  group.add(orb);

  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 64, 48), mats.glass);
  orb2.position.set(-1.1, 1.24, 0.6);
  group.add(orb2);

  group.rotation.set(0.03, 0.12, 0.02);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.46, fill: 0.68, direction: [0.25, 0.12, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 65, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 67, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneFilm(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.55, pink: 22 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.44],
      glowStrength: 0.6,
      glow2: [0.22, 0.78],
      rays: 0.34,
      seed: 37,
    })
  );

  const group = makeAperture(mats);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 56, 44), mats.chrome);
  orb.position.set(1.5, 1.05, 0.2);
  group.add(orb);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.02, 16, 260), mats.silver);
  ring.rotation.set(0.95, 0.3, 0.5);
  group.add(ring);

  group.rotation.set(0.42, -0.42, 0.12);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.46, fill: 0.68, direction: [0.3, 0.14, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 69, size: 0.9, opacity: 0.72 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 71, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneDigital(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 1.9, fill: 0.6, pink: 16 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.5, 0.43],
      glowStrength: 0.58,
      glow2: [0.22, 0.78],
      rays: 0.3,
      seed: 39,
    })
  );

  const group = new THREE.Group();

  const cubes = [
    { size: 1.35, pos: [-0.25, -0.5, 0], rot: [0.42, 0.62, 0.12], mat: mats.glass, edge: mats.chrome },
    { size: 0.92, pos: [0.82, 0.62, 0.28], rot: [-0.3, 0.95, 0.3], mat: mats.darkGlass, edge: mats.chrome },
    { size: 0.66, pos: [-0.98, 0.86, 0.36], rot: [0.6, 0.2, -0.4], mat: mats.glass, edge: mats.silver },
    { size: 0.5, pos: [0.62, -0.98, 0.55], rot: [0.25, 0.5, 0.7], mat: mats.darkGlass, edge: mats.chrome },
  ];
  for (const c of cubes) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(c.size, c.size, c.size), c.mat);
    m.position.set(...c.pos);
    m.rotation.set(...c.rot);
    m.add(wireCube(c.size, 0.026, c.edge));
    group.add(m);
  }

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 48, 40), mats.liquid);
  orb.position.set(1.25, 0.02, 0.55);
  group.add(orb);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.016, 12, 260), mats.silver);
  ring.rotation.set(1.15, 0.25, 0.45);
  group.add(ring);

  group.rotation.set(0.05, -0.2, 0.02);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.45, fill: 0.74, direction: [0.3, 0.14, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 73, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 75, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneMarketing(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 1.9, fill: 0.55, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.5, 0.43],
      glowStrength: 0.58,
      glow2: [0.22, 0.78],
      rays: 0.32,
      seed: 47,
    })
  );

  const rand = makeRng(29);
  const group = new THREE.Group();

  const core = new THREE.Mesh(makeLiquidSphere(0.86, { amp: 0.04, freq: 1.3, detail: 48 }), mats.liquid);
  core.rotation.set(0.5, 0.2, 0.3);
  group.add(core);

  const ringSpecs = [
    { R: 1.34, tube: 0.06, rot: [1.12, 0.25, 0.5], mat: mats.chrome },
    { R: 1.62, tube: 0.035, rot: [0.5, 0.9, 0.2], mat: mats.silver },
    { R: 1.9, tube: 0.025, rot: [0.95, 0.6, 1.05], mat: mats.chrome },
  ];
  for (const s of ringSpecs) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(s.R, s.tube, 20, 220), s.mat);
    m.rotation.set(...s.rot);
    group.add(m);
  }

  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + rand() * 0.4;
    const rad = 1.34 + rand() * 0.55;
    const y = (rand() * 2 - 1) * 0.95;
    const shard = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 0.035), i % 4 === 3 ? mats.glass : mats.chrome);
    shard.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad * 0.62);
    shard.rotation.set(rand() * 0.9 + a * 0.4, a, rand() * 0.8 + 0.3);
    shard.scale.setScalar(0.75 + rand() * 0.7);
    group.add(shard);
  }

  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 48, 40), mats.chrome);
  sat.position.set(1.0, 1.05, 0.55);
  group.add(sat);

  group.rotation.set(0.08, -0.25, 0.06);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.45, fill: 0.72, direction: [0.3, 0.16, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 77, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 79, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneAutomation(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.5, 0.44],
      glowStrength: 0.56,
      glow2: [0.24, 0.78],
      rays: 0.32,
      seed: 45,
    })
  );

  const group = new THREE.Group();
  const n = 2;
  const s = 0.84;
  const off = (n * s) / 2;
  const nodeAt = (i, j, k) => new THREE.Vector3(i * s - off, j * s - off, k * s - off);
  const keys = new Set();
  const nodes = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++)
      for (let k = 0; k <= n; k++) {
        nodes.push([i, j, k]);
        keys.add(`${i},${j},${k}`);
      }

  for (const [i, j, k] of nodes) {
    for (const [di, dj, dk] of [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]) {
      if (keys.has(`${i + di},${j + dj},${k + dk}`)) {
        group.add(rod(nodeAt(i, j, k), nodeAt(i + di, j + dj, k + dk), 0.036, mats.chrome, 10));
      }
    }
  }

  for (const [i, j, k] of nodes) {
    const corners = (i === 0 || i === n ? 1 : 0) + (j === 0 || j === n ? 1 : 0) + (k === 0 || k === n ? 1 : 0);
    const isCorner = corners === 3;
    const isCenter = i === 1 && j === 1 && k === 1;
    if (isCenter) continue; // replaced by the liquid core
    const m = new THREE.Mesh(new THREE.SphereGeometry(isCorner ? 0.135 : 0.075, 32, 24), isCorner ? mats.liquid : mats.chrome);
    m.position.copy(nodeAt(i, j, k));
    group.add(m);
  }

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 60, 48), mats.liquid);
  group.add(core);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 56, 44), mats.glass);
  orb.position.set(1.75, 1.15, 0.35);
  group.add(orb);

  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 48, 40), mats.chrome);
  orb2.position.set(-1.65, -1.05, 0.55);
  group.add(orb2);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.022, 16, 260), mats.silver);
  ring.rotation.set(1.05, 0.25, 0.5);
  group.add(ring);

  group.rotation.set(0.42, 0.66, 0.16);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.45, fill: 0.7, direction: [0.3, 0.16, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 81, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 83, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneAbout(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.45],
      glowStrength: 0.58,
      glow2: [0.22, 0.78],
      rays: 0.36,
      seed: 49,
    })
  );

  const group = new THREE.Group();

  // Twisted metallic ribbon rising through the void.
  const curve = spiralCurve({ turns: 1.75, radius: 1.18, height: 3.3, phase: 0.7, wobble: 0.22, points: 300 });
  const taper = (u) => Math.pow(Math.sin(Math.PI * Math.min(Math.max(u, 0), 1)), 0.4);
  const ribbon = new THREE.Mesh(
    makeTube(curve, (u) => (0.3 + 0.13 * Math.sin(Math.PI * u)) * taper(u) + 0.002, { tubular: 420, radial: 64, closed: false, squash: 0.32 }),
    mats.liquid
  );
  group.add(ribbon);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.58, 80, 64), mats.glass);
  orb.position.set(0.7, 0.3, 0.5);
  group.add(orb);

  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 56, 44), mats.glass);
  orb2.position.set(-0.88, -0.95, 0.42);
  group.add(orb2);

  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.18, 48, 40), mats.chrome);
  sat.position.set(-1.05, 1.3, 0.25);
  group.add(sat);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 16, 280), mats.chrome);
  ring.rotation.set(1.1, 0.25, 0.5);
  group.add(ring);

  group.rotation.set(0.14, -0.32, 0.1);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.47, fill: 0.72, direction: [0.32, 0.14, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 85, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 87, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneNocturne(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 18 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.44],
      glowStrength: 0.6,
      glow2: [0.24, 0.78],
      rays: 0.36,
      seed: 91,
    })
  );

  const group = new THREE.Group();

  // Dark glass slab behind the monolith.
  const slab = new THREE.Mesh(extrude(roundedRectShape(1.7, 2.9, 0.08), 0.24, 0.035), mats.darkGlass);
  slab.position.set(0.42, -0.18, -0.72);
  slab.rotation.set(0.02, 0.5, -0.05);
  group.add(slab);

  const monolith = new THREE.Mesh(
    liquidPlate(plateWithHole(1.64, 3.0, 0.54, { depth: 0.5, holeX: 0.04, holeY: 0.48, corner: 0.05, bevel: 0.045 }), { amp: 0.06, freq: 1.0 }),
    mats.darkChrome
  );
  monolith.position.set(-0.08, 0, 0.05);
  monolith.rotation.set(0.0, -0.42, 0.06);
  group.add(monolith);

  // Ring threading through the aperture (child so it follows the monolith).
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.045, 24, 200), mats.chrome);
  ring.position.set(0.04, 0.48, 0.2);
  ring.rotation.set(1.15, 0.25, 0.35);
  monolith.add(ring);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 56, 44), mats.chrome);
  orb.position.set(0.95, -1.4, 0.7);
  group.add(orb);

  const orb2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 64, 48), mats.glass);
  orb2.position.set(-0.95, 1.35, 0.55);
  group.add(orb2);

  const hairline = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.016, 16, 280), mats.silver);
  hairline.rotation.set(1.12, 0.3, 0.52);
  group.add(hairline);

  group.rotation.set(0.02, 0.14, 0.01);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.46, fill: 0.7, direction: [0.26, 0.1, 1] });

  scene.add(createParticles({ count: 280, spread: [6, 6, 5], seed: 93, size: 0.9, opacity: 0.7 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 95, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneParallax(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 18 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.55, 0.47],
      glowStrength: 0.58,
      glow2: [0.24, 0.76],
      rays: 0.44,
      seed: 97,
    })
  );

  const group = new THREE.Group();

  const portals = [
    { z: 2.1, s: 1.0, ry: 0.16, mat: mats.darkGlass },
    { z: 0.55, s: 0.84, ry: -0.1, mat: mats.glass },
    { z: -0.95, s: 0.7, ry: 0.14, mat: mats.darkGlass },
    { z: -2.35, s: 0.58, ry: -0.06, mat: mats.glass },
  ];
  for (const p of portals) {
    const f = new THREE.Mesh(
      archFrame(2.3 * p.s, 3.2 * p.s, 1.45 * p.s, 2.35 * p.s, { depth: 0.3 * p.s, bevel: 0.035 }),
      p.mat
    );
    f.position.set(0, 0, p.z);
    f.rotation.y = p.ry;
    group.add(f);
  }

  const core = new THREE.Mesh(makeLiquidSphere(0.52, { amp: 0.04, freq: 1.4, detail: 40 }), mats.liquid);
  core.position.set(0.05, 0.1, 1.2);
  group.add(core);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 16, 200), mats.chrome);
  ring.position.set(0.05, 0.15, 1.65);
  ring.rotation.set(1.2, 0.2, 0.4);
  group.add(ring);

  scene.add(group);

  frameGroup(camera, group, { screenX: 0.54, screenY: 0.5, fill: 0.74, direction: [0.38, 0.12, 1] });

  scene.add(createParticles({ count: 340, spread: [9, 5, 7], seed: 99, size: 0.9, opacity: 0.75 }));
  scene.add(createParticles({ count: 12, spread: [8, 4, 5], center: [0, 0, -1], seed: 101, size: 3.2, opacity: 0.15, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneAfterimage(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.52, 0.42],
      glowStrength: 0.6,
      glow2: [0.22, 0.78],
      rays: 0.5,
      seed: 55,
    })
  );

  const group = makeAperture(mats);
  group.rotation.set(0.44, -0.5, 0.14);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.52, screenY: 0.46, fill: 0.62, direction: [0.3, 0.1, 1] });

  addBeam(scene, { start: [0, 0, 0.35], dir: [0.5, 1, 0.42], length: 5.5, rBottom: 0.09, rTop: 0.72, color: PALETTE.softViolet, opacity: 0.17 });
  addBeam(scene, { start: [0, 0, 0.35], dir: [-0.45, -0.75, 0.5], length: 3.5, rBottom: 0.05, rTop: 0.5, color: PALETTE.lavender, opacity: 0.1 });

  scene.add(createParticles({ count: 180, spread: [0.9, 2.1, 0.9], center: [0.95, 1.75, 0.95], seed: 103, size: 1.1, opacity: 0.85 }));
  scene.add(createParticles({ count: 240, spread: [6, 6, 5], seed: 105, size: 0.85, opacity: 0.65 }));
  scene.add(createParticles({ count: 10, spread: [5, 6, 3], center: [0, 0, -1], seed: 107, size: 3, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

function sceneOrbital(ctx) {
  const { scene, camera, width, height } = ctx;
  const mats = makeMaterials();
  addStudioLights(scene, { key: 2.2, rim: 2.0, fill: 0.5, pink: 20 });

  scene.add(
    createBackground({
      width,
      height,
      glow: [0.6, 0.48],
      glowStrength: 0.56,
      glow2: [0.26, 0.76],
      rays: 0.44,
      seed: 111,
    })
  );

  const rand = makeRng(71);
  const group = new THREE.Group();

  const ringSpecs = [
    { R: 2.05, tube: 0.055, rot: [1.18, 0.28, 0.42], mat: mats.chrome },
    { R: 1.78, tube: 0.075, rot: [0.42, 1.05, 0.28], mat: mats.liquid },
    { R: 2.45, tube: 0.028, rot: [0.85, 0.82, 1.15], mat: mats.silver },
    { R: 1.35, tube: 0.035, rot: [1.5, 0.5, 0.7], mat: mats.chrome },
  ];

  const nodePositions = [];
  for (const spec of ringSpecs) {
    const torus = new THREE.Mesh(new THREE.TorusGeometry(spec.R, spec.tube, 32, 280), spec.mat);
    torus.rotation.set(...spec.rot);
    group.add(torus);
    const e = new THREE.Euler(...spec.rot);
    const k = 4;
    for (let i = 0; i < k; i++) {
      const a = (i / k) * Math.PI * 2 + rand() * 0.6;
      const p = new THREE.Vector3(Math.cos(a) * spec.R, Math.sin(a) * spec.R, 0).applyEuler(e);
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.11 + rand() * 0.06, 32, 24), rand() > 0.5 ? mats.liquid : mats.chrome);
      node.position.copy(p);
      group.add(node);
      nodePositions.push(p);
    }
  }

  // Cross braces linking nearby nodes into a wide mechanical frame.
  let braces = 0;
  for (let i = 0; i < nodePositions.length && braces < 9; i++) {
    for (let j = i + 1; j < nodePositions.length && braces < 9; j++) {
      const d = nodePositions[i].distanceTo(nodePositions[j]);
      if (d > 1.1 && d < 1.75) {
        group.add(rod(nodePositions[i], nodePositions[j], 0.028, mats.chrome, 10));
        braces++;
      }
    }
  }

  const core = new THREE.Mesh(makeLiquidSphere(0.48, { amp: 0.04, freq: 1.4, detail: 40 }), mats.liquid);
  group.add(core);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 52, 40), mats.glass);
  orb.position.set(1.1, 1.45, 1.2);
  group.add(orb);

  group.rotation.set(0.1, -0.22, 0.04);
  group.updateMatrixWorld(true);
  scene.add(group);

  frameGroup(camera, group, { screenX: 0.58, screenY: 0.5, fill: 0.76, direction: [0.34, 0.2, 1] });

  scene.add(createParticles({ count: 340, spread: [10, 5, 6.5], center: [1.5, 0, 0], seed: 113, size: 0.9, opacity: 0.75 }));
  scene.add(createParticles({ count: 12, spread: [8, 4, 4], center: [1.5, 0, -1], seed: 115, size: 3.2, opacity: 0.14, color: PALETTE.pearl, pixelFactor: 0.05 }));
}

const SCENES = {
  hero: sceneHero,
  sphere: sceneSphere,
  loop: sceneLoop,
  glass: sceneGlass,
  architecture: sceneArchitecture,
  campaign: sceneCampaign,
  brand: sceneBrand,
  film: sceneFilm,
  digital: sceneDigital,
  marketing: sceneMarketing,
  automation: sceneAutomation,
  about: sceneAbout,
  nocturne: sceneNocturne,
  parallax: sceneParallax,
  afterimage: sceneAfterimage,
  orbital: sceneOrbital,
};

/* ------------------------------------------------------------------ */
/* Main entry                                                          */
/* ------------------------------------------------------------------ */

let renderer = null;

function ensureRenderer() {
  if (renderer) return renderer;
  const canvas = document.createElement("canvas");
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(canvas);
  return renderer;
}

export function listAssets() {
  return ASSETS.map((a) => a.name);
}

export async function renderAsset(name, options = {}) {
  const asset = ASSETS.find((a) => a.name === name);
  if (!asset) throw new Error(`Unknown asset: ${name}`);
  const builder = SCENES[asset.scene];
  if (!builder) throw new Error(`Unknown scene: ${asset.scene}`);

  const scale = options.scale ?? 1;
  const width = Math.round(options.width ?? asset.width * scale);
  const height = Math.round(options.height ?? asset.height * scale);

  const r = ensureRenderer();
  r.setSize(width, height, false);
  r.setClearColor(PALETTE.void, 1);
  r.toneMappingExposure = asset.exposure ?? 0.98;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 120);
  scene.environment = getEnvironment(r, asset.env ?? "default");

  const ctx = { scene, camera, env: scene.environment, width, height, asset };
  builder(ctx);

  scene.traverse((obj) => {
    if (obj.userData?.isParticles) {
      obj.material.uniforms.uScale.value = height * obj.userData.pixelFactor;
    }
  });

  const target = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(r, target);
  composer.setPixelRatio(1);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));

  const bloom = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    asset.bloom?.strength ?? 0.13,
    asset.bloom?.radius ?? 0.6,
    asset.bloom?.threshold ?? 1.25
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const grain = new ShaderPass(GrainShader);
  grain.uniforms.uSeed.value = asset.seed ?? 0.37;
  grain.uniforms.uGrain.value = asset.grain ?? 0.03;
  grain.uniforms.uVignette.value = asset.vignette ?? 0.28;
  composer.addPass(grain);

  composer.render();

  const dataUrl = r.domElement.toDataURL("image/png");

  // Release per-scene GPU resources; the shared environment and renderer stay alive.
  scene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const list = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of list) m.dispose();
    }
  });
  composer.dispose();
  target.dispose();

  return dataUrl;
}
