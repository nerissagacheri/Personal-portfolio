import africa from "@/data/africa.json";

/** Number of forms the point field moves through: mind, interface, system, architecture, impact. */
export const FORMS = 5;

/** Colour codes shared by the shader and the SVG fallback. */
export const TINTS = ["#fff5e9", "#ff5a1f", "#9b7bff", "#ccff4d", "#5b4a9c"] as const;
const BONE = 0;
const MURRAM = 1;
const JACARANDA = 2;
const LEAF = 3;
const DIM = 4;

type V = [number, number, number];
type Point = { p: V; t: number };
type Rand = () => number;

/** Seeded generator, so server, browser and fallback always draw the same shapes. */
function random(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const jitter = (r: Rand, s: number) => (r() - 0.5) * s;
const mix = (a: V, b: V, t: number): V => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function rotate([x, y, z]: V, rx: number, ry: number): V {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
  const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
  return [x1, y1, z2];
}

/** An evolving mind: a loose, knotted ribbon of thought. */
function mind(r: Rand): Point {
  const u = r() * Math.PI * 2;
  const R = 1.25 + 0.5 * Math.cos(3 * u);
  const spread = Math.pow(r(), 2) * 0.55;
  const a = r() * Math.PI * 2;
  const b = Math.acos(2 * r() - 1);
  const p: V = [
    R * Math.cos(2 * u) + spread * Math.sin(b) * Math.cos(a),
    R * Math.sin(2 * u) + spread * Math.sin(b) * Math.sin(a),
    0.75 * Math.sin(3 * u) + spread * Math.cos(b),
  ];
  const c = r();
  return { p, t: c < 0.12 ? MURRAM : c < 0.42 ? JACARANDA : c < 0.75 ? BONE : DIM };
}

/** Rectangles that make up a small interface: [x, y, width, height, tint, filled, share of points]. */
const UI: [number, number, number, number, number, boolean, number][] = [
  [-2.1, -1.4, 4.2, 2.8, BONE, false, 0.17],
  [-2.1, 1.02, 4.2, 0.001, BONE, false, 0.06],
  [-1.92, 1.16, 0.08, 0.08, MURRAM, true, 0.008],
  [-1.76, 1.16, 0.08, 0.08, JACARANDA, true, 0.008],
  [-1.6, 1.16, 0.08, 0.08, LEAF, true, 0.008],
  [-1.85, 0.62, 1.9, 0.18, BONE, true, 0.09],
  [-1.85, 0.34, 1.45, 0.18, BONE, true, 0.07],
  [-1.85, 0.05, 1.7, 0.05, DIM, true, 0.04],
  [-1.85, -0.34, 0.8, 0.24, MURRAM, true, 0.09],
  [0.45, -0.38, 1.4, 1.18, JACARANDA, true, 0.17],
  [-1.85, -1.18, 1.1, 0.62, DIM, false, 0.075],
  [-0.55, -1.18, 1.1, 0.62, DIM, false, 0.075],
  [0.75, -1.18, 1.1, 0.62, LEAF, false, 0.075],
];
const UI_TOTAL = UI.reduce((sum, q) => sum + q[6], 0);

function ui(r: Rand): Point {
  let pick = r() * UI_TOTAL;
  let rect = UI[0];
  for (const q of UI) {
    rect = q;
    pick -= q[6];
    if (pick <= 0) break;
  }
  const [x, y, w, h, t, filled] = rect;
  let px: number;
  let py: number;
  if (filled) {
    px = x + r() * w;
    py = y + r() * h;
  } else {
    const d = r() * 2 * (w + h);
    if (d < w) [px, py] = [x + d, y];
    else if (d < w + h) [px, py] = [x + w, y + d - w];
    else if (d < 2 * w + h) [px, py] = [x + d - w - h, y + h];
    else [px, py] = [x, y + d - 2 * w - h];
  }
  const lift = t === MURRAM ? 0.35 : t === JACARANDA ? 0.18 : 0;
  return { p: rotate([px, py, lift + jitter(r, 0.025)], -0.08, -0.3), t };
}

const NODES: V[] = [
  [-2.0, 0.2, 0.3],
  [-0.9, 0.35, -0.1],
  [0.25, 1.25, -0.6],
  [0.2, -0.1, 0.55],
  [1.35, 0.6, 0.1],
  [1.05, -1.15, -0.3],
  [2.05, -0.35, 0.5],
  [-0.75, -1.25, 0.2],
  [1.75, 1.45, -0.2],
];
/** [from, to, isOnTheRequestPath] */
const EDGES: [number, number, boolean][] = [
  [0, 1, true],
  [1, 3, true],
  [3, 4, true],
  [4, 6, true],
  [1, 2, false],
  [2, 4, false],
  [3, 5, false],
  [5, 6, false],
  [1, 7, false],
  [7, 5, false],
  [4, 8, false],
  [2, 8, false],
];

/** A system: services, and the request path running between them. */
function system(r: Rand): Point {
  if (r() < 0.55) {
    const i = Math.floor(r() * NODES.length);
    const radius = i === 3 ? 0.36 : 0.22;
    const a = r() * Math.PI * 2;
    const b = Math.acos(2 * r() - 1);
    const k = r() < 0.75 ? radius : radius * r();
    const n = NODES[i];
    return {
      p: [n[0] + k * Math.sin(b) * Math.cos(a), n[1] + k * Math.sin(b) * Math.sin(a), n[2] + k * Math.cos(b)],
      t: i === 3 ? MURRAM : i % 3 === 0 ? LEAF : i % 3 === 1 ? BONE : JACARANDA,
    };
  }
  const path = r() < 0.5;
  const options = EDGES.filter((e) => e[2] === path);
  const [from, to] = options[Math.floor(r() * options.length)];
  const p = mix(NODES[from], NODES[to], r());
  const s = path ? 0.05 : 0.018;
  return { p: [p[0] + jitter(r, s), p[1] + jitter(r, s), p[2] + jitter(r, s)], t: path ? MURRAM : DIM };
}

/** Architecture: layers that depend on one another. */
function layers(r: Rand): Point {
  const colours = [LEAF, BONE, MURRAM, JACARANDA, BONE];
  if (r() < 0.1) {
    const x = r() < 0.5 ? -1 : 1;
    const z = r() < 0.5 ? -1 : 1;
    const p: V = [x * 0.9 + jitter(r, 0.02), -1.5 + r() * 3, z * 0.9 + jitter(r, 0.02)];
    return { p: rotate(p, 0.45, 0.65), t: DIM };
  }
  const level = Math.floor(r() * 5);
  const grid = 9;
  let x = r() * 2 - 1;
  let z = r() * 2 - 1;
  const mode = r();
  if (mode < 0.5) x = (Math.round(((x + 1) / 2) * grid) / grid) * 2 - 1;
  else if (mode < 0.85) z = (Math.round(((z + 1) / 2) * grid) / grid) * 2 - 1;
  const p: V = [x * 1.4, -1.5 + level * 0.75 + jitter(r, 0.015), z * 1.4];
  return { p: rotate(p, 0.45, 0.65), t: colours[level] };
}

const RAD = Math.PI / 180;
const CENTRE_LON = 20;
function onGlobe(lon: number, lat: number, radius: number): V {
  const a = lat * RAD;
  const b = (lon - CENTRE_LON) * RAD;
  return [radius * Math.cos(a) * Math.sin(b), radius * Math.sin(a), radius * Math.cos(a) * Math.cos(b)];
}
const NAIROBI: [number, number] = [36.82, -1.29];
const LAND = africa as [number, number][];

/** Impact: the continent, with Nairobi as the point of origin. */
function world(r: Rand): Point {
  const R = 2.05;
  const k = r();
  if (k < 0.6) {
    const [lon, lat] = LAND[Math.floor(r() * LAND.length)];
    return { p: onGlobe(lon + jitter(r, 0.8), lat + jitter(r, 0.8), R), t: r() < 0.6 ? LEAF : BONE };
  }
  if (k < 0.66) {
    const a = r() * Math.PI * 2;
    const ring = r() < 0.45 ? Math.sqrt(r()) * 1.6 : r() < 0.5 ? 5 : 9;
    const lift = ring < 2 ? R + 0.04 + r() * 0.05 : R + 0.02;
    return { p: onGlobe(NAIROBI[0] + ring * Math.cos(a), NAIROBI[1] + ring * Math.sin(a), lift), t: MURRAM };
  }
  if (k < 0.9) {
    const meridian = r() < 0.5;
    const lon = meridian ? Math.round(r() * 12) * 30 : r() * 360;
    const lat = meridian ? r() * 180 - 90 : Math.round(r() * 6) * 30 - 90;
    return { p: onGlobe(lon, lat, R), t: DIM };
  }
  const a = r() * Math.PI * 2;
  const orbit: V = [2.55 * Math.cos(a), jitter(r, 0.03), 2.55 * Math.sin(a)];
  return { p: rotate(orbit, 0.42, 0), t: JACARANDA };
}

const BUILDERS = [mind, ui, system, layers, world];

export function buildForm(form: number, count: number) {
  const r = random(1009 + form * 77);
  return Array.from({ length: count }, () => BUILDERS[form](r));
}

export function buildField(count: number) {
  const positions: Float32Array[] = [];
  const tints: Float32Array[] = [];
  for (let f = 0; f < FORMS; f++) {
    const p = new Float32Array(count * 3);
    const t = new Float32Array(count);
    buildForm(f, count).forEach((point, i) => {
      p.set(point.p, i * 3);
      t[i] = point.t;
    });
    positions.push(p);
    tints.push(t);
  }
  const r = random(7);
  const seeds = Float32Array.from({ length: count }, () => r());
  return { positions, tints, seeds };
}
