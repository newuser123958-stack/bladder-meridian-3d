import * as T from '../vendor/three.module.js';

const CELL = 0.05;
// The outer 2% at each end touches the skin under the marker and target halo.
const SAMPLES = Array.from({ length: 97 }, (_, i) => (i + 2) / 100);

// Fallback arcs, gentlest first: [lift along the skin normals, sideways offset, Z offset].
const DETOURS = [
  [0.5, 0.62, 0], [0.8, 0.62, 0], [0.5, 1, 0], [0.8, 1, 0], [0.5, -0.4, 0.6], [0.3, -0.9, 0.6],
  [1.1, 1, 0], [1.1, -0.4, 1.2], [0.5, -0.9, 1.2], [0.15, 1.5, 1.2], [0.8, 1.5, 1.2],
  [1.5, 1.5, -0.6], [1.5, 1.5, 1.2],
];

/** Returns a fast point-in-body test; triangles are binned on XY and counted along Z. */
export function createInsideTest(mesh) {
  const pos = mesh.geometry.attributes.position;
  const index = mesh.geometry.index;
  const bins = new Map();
  const cell = (v) => Math.floor(v / CELL);
  for (let i = 0; i < index.count; i += 3) {
    const tri = [0, 1, 2].map((k) => {
      const v = index.getX(i + k);
      return [pos.getX(v), pos.getY(v), pos.getZ(v)];
    });
    const xs = tri.map((v) => v[0]), ys = tri.map((v) => v[1]);
    for (let a = cell(Math.min(...xs)); a <= cell(Math.max(...xs)); a++) {
      for (let b = cell(Math.min(...ys)); b <= cell(Math.max(...ys)); b++) {
        const key = `${a},${b}`;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(tri);
      }
    }
  }
  return (p) => {
    // Nudge off shared edges so a crossing is never counted twice.
    const x = p.x + 1.3e-5, y = p.y + 2.7e-5;
    let front = 0, behind = 0;
    for (const [a, b, c] of bins.get(`${cell(x)},${cell(y)}`) || []) {
      const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      if (!d) continue;
      const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d;
      const v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d;
      if (u < 0 || v < 0 || u + v > 1) continue;
      if (u * a[2] + v * b[2] + (1 - u - v) * c[2] > p.z) front++;
      else behind++;
    }
    return front % 2 === 1 && behind % 2 === 1;
  };
}

export function countInside(curve, isInside) {
  return SAMPLES.reduce((n, t) => n + (isInside(curve.getPoint(t)) ? 1 : 0), 0);
}

/** Default arc when it stays outside the body, otherwise the gentlest detour that does. */
export function buildFlowCurve({ start, end, startNormal, endNormal, side = 1, index = 0, isInside = null }) {
  const middle = start.clone().lerp(end, 0.5);
  middle.x += side * (0.62 + index * 0.15);
  middle.z =
    start.z < 0 && end.z < 0
      ? Math.min(start.z, end.z) - 0.72 - index * 0.14
      : Math.max(start.z, end.z) + 0.72 + index * 0.14;
  let best = new T.QuadraticBezierCurve3(start, middle, end);
  if (!isInside || !startNormal || !endNormal) return best;

  let bestHits = countInside(best, isInside);
  for (const [lift, lateral, z] of DETOURS) {
    if (bestHits === 0) break;
    const dx = side * (lateral + Math.sign(lateral) * index * 0.15);
    const offset = new T.Vector3(dx, 0, z);
    const curve = new T.CubicBezierCurve3(
      start,
      start.clone().addScaledVector(startNormal, lift).add(offset),
      end.clone().addScaledVector(endNormal, lift).add(offset),
      end
    );
    const hits = countInside(curve, isInside);
    if (hits < bestHits) {
      best = curve;
      bestHits = hits;
    }
  }
  return best;
}
