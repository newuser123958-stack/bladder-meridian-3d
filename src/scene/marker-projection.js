import * as T from '../vendor/three.module.js';
import { nearestSurface } from './human-model.js';

const LIFT = 0.011;
const REACH = 0.3;

/**
 * Points on the inner side of a limb, or in the armpit. A ray cast from the front or from outside
 * the body reaches the wrong face of the limb first, so these settle on the closest skin instead.
 */
export const INNER_POINTS = new Set([
  'SP3', 'SP4', 'SP5', 'SP6', 'SP8', 'SP9',
  'KI2', 'KI3', 'KI6', 'KI7',
  'LR5', 'LR8',
  'HT1', 'HT3',
]);

/** Points on top of the foot: a ray from the front slides them towards the toes, so drop them from above. */
export const DORSAL_FOOT_POINTS = new Set(['GB41', 'LR2', 'LR3', 'ST44']);

function closestSkin(mesh, pos) {
  const { index, attributes } = mesh.geometry;
  const triangle = new T.Triangle();
  const candidate = new T.Vector3();
  const corner = new T.Vector3();
  const point = new T.Vector3();
  const normal = new T.Vector3();
  let best = Infinity;
  for (let i = 0; i < index.count; i += 3) {
    // Cheap rejection first: these points all lie close to the skin and the faces are small.
    if (corner.fromBufferAttribute(attributes.position, index.getX(i)).distanceToSquared(pos) > REACH * REACH) continue;
    triangle.setFromAttributeAndIndices(attributes.position, index.getX(i), index.getX(i + 1), index.getX(i + 2));
    triangle.closestPointToPoint(pos, candidate);
    const distance = candidate.distanceToSquared(pos);
    // Written this way round so the NaN from a degenerate triangle is skipped too.
    if (!(distance < best)) continue;
    best = distance;
    point.copy(candidate);
    triangle.getNormal(normal);
  }
  return { point, normal };
}

/** Places an acupoint on the skin; `side` is 1 or -1 and mirrors the +X coordinates. */
export function projectMarker(mesh, p, side) {
  const pos = new T.Vector3(p.pos[0] * side, p.pos[1], p.pos[2]);
  let skin;
  if (INNER_POINTS.has(p.code)) {
    skin = closestSkin(mesh, pos);
  } else {
    const outward = new T.Vector3(0, 0, pos.z < 0 ? -1 : 1);
    const origin = pos.clone();
    if (p.view === 'sole') {
      origin.y = -2;
      outward.set(0, -1, 0);
    } else if (DORSAL_FOOT_POINTS.has(p.code)) {
      origin.y = 1.2;
      outward.set(0, 1, 0);
    } else if (Math.abs(pos.z) < 0.08 && p.pos[0] > 0.2 && p.region !== '手部') {
      origin.x = side * 3;
      outward.set(side, 0, 0);
    } else {
      origin.z = outward.z * 3;
    }
    const hit = new T.Raycaster(origin, outward.negate())
      .intersectObject(mesh)
      .sort((a, b) => a.point.distanceToSquared(pos) - b.point.distanceToSquared(pos))[0];
    skin = hit
      ? { point: hit.point, normal: hit.face.normal.clone().transformDirection(hit.object.matrixWorld) }
      : nearestSurface(mesh, pos);
    // Faces in the grooves between the toe bones point sideways; lean the normal up and forward.
    if (DORSAL_FOOT_POINTS.has(p.code)) skin.normal.add(new T.Vector3(0, 1.6, 1.2)).normalize();
  }
  return { position: skin.point.clone().addScaledVector(skin.normal, LIFT), normal: skin.normal };
}
