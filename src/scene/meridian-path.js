import * as T from '../vendor/three.module.js';

const LIFT = 0.012;
const SPACING = 0.05;
const REACH = 0.3;

/** Triangles near the segment, so each sample is tested against a few faces instead of the whole mesh. */
function nearbyTriangles(mesh, from, to) {
  const { index, attributes } = mesh.geometry;
  const pos = attributes.position;
  const box = new T.Box3().setFromPoints([from, to]).expandByScalar(REACH);
  const triangles = [];
  const p = new T.Vector3();
  for (let i = 0; i < index.count; i += 3) {
    if (!box.containsPoint(p.fromBufferAttribute(pos, index.getX(i)))) continue;
    triangles.push(
      new T.Triangle(...[0, 1, 2].map((k) => new T.Vector3().fromBufferAttribute(pos, index.getX(i + k))))
    );
  }
  return triangles;
}

/**
 * Curve between two neighbouring markers that follows the skin like a taut thread: it rests on
 * convex areas, bridges hollows, and never drops below the surface. Heights are measured on the
 * mesh faces along the blended marker normals; snapping to the nearest vertex instead makes the
 * line zigzag wherever markers are closer together than the mesh vertices.
 */
export function buildMeridianCurve(mesh, a, b) {
  const steps = Math.min(24, Math.max(3, Math.ceil(a.position.distanceTo(b.position) / SPACING)));
  const triangles = nearbyTriangles(mesh, a.position, b.position);
  const ray = new T.Ray();
  const point = new T.Vector3();
  const samples = [];
  for (let s = 0; s <= steps; s++) {
    const base = a.position.clone().lerp(b.position, s / steps);
    const outward = a.normal.clone().lerp(b.normal, s / steps).normalize();
    let height = 0;
    if (s > 0 && s < steps) {
      ray.set(base.clone().addScaledVector(outward, REACH), outward.clone().negate());
      let nearest = Infinity;
      for (const tri of triangles) {
        if (!ray.intersectTriangle(tri.a, tri.b, tri.c, true, point)) continue;
        const h = point.sub(base).dot(outward);
        if (Math.abs(h) < Math.abs(nearest)) nearest = h;
      }
      height = Math.abs(nearest) < REACH ? nearest + LIFT : -REACH;
    }
    samples.push({ base, outward, height });
  }
  // Pull the thread taut: lift every sample that sags below the line between its neighbours.
  for (let pass = 0; pass < steps * steps; pass++) {
    for (let s = 1; s < steps; s++) {
      samples[s].height = Math.max(samples[s].height, (samples[s - 1].height + samples[s + 1].height) / 2);
    }
  }
  return new T.CatmullRomCurve3(
    samples.map(({ base, outward, height }) => base.addScaledVector(outward, height))
  );
}
