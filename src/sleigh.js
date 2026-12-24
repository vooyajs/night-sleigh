// The sleigh and its six reindeer, modelled from primitives. Faces +z.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const UP = new THREE.Vector3(0, 1, 0);

/** A tapered cylinder from one point to another. */
function limb(from, to, startRadius, endRadius) {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), length = a.distanceTo(b);
  return new THREE.CylinderGeometry(endRadius, startRadius, length, 7)
    .translate(0, length / 2, 0)
    .applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, b.sub(a).normalize()))
    .translate(a.x, a.y, a.z);
}
const blob = (radius, at, scale = [1, 1, 1]) => new THREE.SphereGeometry(radius, 12, 9).scale(...scale).translate(...at);
/** A tube through `points` given as (z, y) pairs, at sideways offset `x`. */
const rail = (points, x, radius) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([z, y]) => new THREE.Vector3(x, y, z))), 40, radius, 6);

function deerGeometry() {
  const parts = [
    blob(0.36, [0, 1.35, 0], [1, 1, 2.1]),
    limb([0, 1.5, 0.55], [0, 2.05, 0.95], 0.2, 0.13),
    blob(0.17, [0, 2.15, 1.05], [1, 1, 1.5]),
    limb([0, 2.12, 1.15], [0, 2.05, 1.5], 0.11, 0.06),
    blob(0.1, [0, 1.5, -0.78]),
  ];
  for (const s of [-1, 1]) {
    parts.push(
      limb([s * 0.08, 2.28, 1.0], [s * 0.32, 2.75, 0.75], 0.035, 0.025),
      limb([s * 0.2, 2.5, 0.88], [s * 0.42, 2.72, 1.05], 0.025, 0.012),
      limb([s * 0.32, 2.75, 0.75], [s * 0.5, 3.02, 0.85], 0.025, 0.012),
      limb([s * 0.32, 2.75, 0.75], [s * 0.28, 3.02, 0.55], 0.025, 0.012),
      limb([s * 0.12, 2.25, 0.95], [s * 0.3, 2.36, 0.85], 0.05, 0.01),
    );
  }
  return mergeGeometries(parts);
}

/** `lit(color, surface)` makes a material; see litMaterial in shaders.js. */
export function createSleigh(lit, SURFACE) {
  const group = new THREE.Group();
  const add = (geometry, material, parent = group) => { const mesh = new THREE.Mesh(geometry, material); parent.add(mesh); return mesh; };
  const red = lit(0xa3121f, SURFACE.sleigh), gold = lit(new THREE.Color(0.24, 0.15, 0.04), SURFACE.glow), hide = lit(0x4a3222, SURFACE.sleigh);

  // Side silhouette of the body, extruded across its width.
  const side = new THREE.Shape();
  side.moveTo(-2.3, 2.0);
  side.quadraticCurveTo(-2.7, 0.9, -2.0, 0.0);
  side.lineTo(1.3, -0.05);
  side.quadraticCurveTo(2.6, 0.0, 2.5, 1.0);
  side.quadraticCurveTo(2.45, 1.45, 2.0, 1.35);
  side.quadraticCurveTo(2.1, 0.75, 1.2, 0.75);
  side.lineTo(-0.9, 0.75);
  side.quadraticCurveTo(-1.6, 0.9, -1.9, 2.0);
  side.closePath();
  add(new THREE.ExtrudeGeometry(side, { depth: 2.2, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 10 }).rotateY(-Math.PI / 2).translate(1.1, 0, 0), red);

  const trim = [[-2.35, 2.05], [-2.62, 1.0], [-2.0, -0.06], [1.3, -0.1], [2.45, 0.2], [2.58, 1.0], [2.3, 1.43], [2.0, 1.36]];
  const runner = [[-2.6, -0.75], [1.6, -0.75], [2.6, -0.55], [3.1, 0.0], [3.0, 0.5], [2.6, 0.6]];
  const metal = [];
  for (const s of [-1, 1]) {
    metal.push(rail(trim, s * 1.17, 0.05), rail(runner, s * 0.95, 0.06));
    for (const z of [-1.5, 0.8]) metal.push(limb([s * 0.95, -0.75, z], [s * 0.95, 0, z], 0.04, 0.04));
  }
  add(mergeGeometries(metal.map((geometry) => geometry.toNonIndexed())), gold);

  // The driver, a sack of gifts, and a lantern on the prow.
  add(mergeGeometries([blob(0.55, [0, 1.35, -0.6], [1, 1.2, 1]), limb([0, 2.38, -0.55], [0, 3.0, -0.9], 0.3, 0.03)]), red);
  add(blob(0.3, [0, 2.2, -0.55]), lit(0xd9a98c));
  add(blob(0.12, [0, 3.0, -0.9]), lit(0xdfe8ff));
  add(blob(1.0, [0, 1.75, -1.7], [1, 1.15, 0.85]), lit(0x2f5a3c, SURFACE.sleigh));
  add(limb([0.9, 0.9, 2.25], [0.9, 1.9, 2.35], 0.03, 0.03), hide);
  add(blob(0.17, [0.9, 2.0, 2.35]), lit(new THREE.Color(1.0, 0.55, 0.18), SURFACE.glow));

  // Three pairs of reindeer on a shared trace.
  const body = deerGeometry(), leg = mergeGeometries([limb([0, 0, 0], [0, -1.15, 0], 0.09, 0.04), blob(0.13, [0, -0.05, 0], [1, 1.6, 1])]), bell = blob(0.08, [0, 1.52, 0.72]);
  const herd = [];
  for (const z of [5.4, 8.6, 11.8]) for (const x of [-0.9, 0.9]) {
    const deer = new THREE.Group();
    deer.position.set(x, -0.9, z);
    add(body, hide, deer);
    add(bell, gold, deer);
    const legs = [[0.5, 0], [0.5, 0.6], [-0.55, Math.PI], [-0.55, Math.PI + 0.6]].map(([at, phase], index) => {
      const mesh = add(leg, hide, deer);
      mesh.position.set(index % 2 ? 0.2 : -0.2, 1.2, at);
      return { mesh, phase };
    });
    herd.push({ deer, legs, phase: z * 0.7 + x });
    group.add(deer);
  }
  const trace = new Float32Array([-0.9, 0.62, 2.4, -0.9, 0.62, 12.5, 0.9, 0.62, 2.4, 0.9, 0.62, 12.5]);
  group.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(trace, 3)), new THREE.LineBasicMaterial({ color: new THREE.Color(0.9, 0.55, 0.18) })));

  return {
    group,
    /** Where the two ribbons of light leave the runners, in sleigh space. */
    tails: [[-0.95, -0.75, -2.6], [0.95, -0.75, -2.6]],
    update(time, speed) {
      const pace = time * (6 + speed * 0.045);
      for (const { deer, legs, phase } of herd) {
        deer.position.y = -0.9 + Math.sin(pace + phase) * 0.14;
        deer.rotation.x = Math.cos(pace + phase) * 0.07;
        for (const item of legs) item.mesh.rotation.x = Math.sin(pace + phase + item.phase) * 0.75;
      }
    },
  };
}
