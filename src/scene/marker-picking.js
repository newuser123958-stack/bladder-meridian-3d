import * as T from '../vendor/three.module.js';

/**
 * The marker closest to a screen position, within `radius` CSS pixels. Markers are only a few
 * pixels wide when the whole body is in view, so testing the exact mesh is hopeless for a finger.
 * `isHidden` is asked only about candidates in range, nearest first.
 */
export function pickMarker(markers, camera, { x, y, width, height, radius, isHidden }) {
  const p = new T.Vector3();
  return (
    markers
      .map((marker) => {
        p.copy(marker.mesh.position).project(camera);
        const distance = Math.hypot((p.x * 0.5 + 0.5) * width - x, (0.5 - p.y * 0.5) * height - y);
        return { marker, distance, inFront: p.z < 1 };
      })
      .filter((c) => c.inFront && c.distance <= radius)
      .sort((a, b) => a.distance - b.distance)
      .find((c) => !isHidden(c.marker))?.marker ?? null
  );
}
