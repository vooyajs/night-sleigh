// The menu: the world as a snow globe on a stand. A small scene of its own,
// built from the same trees, houses and sleigh as the world it stands for.
import * as THREE from "three";
import { SURFACE, flurryMaterial, globeMaterial } from "./shaders.js";
import { createSleigh } from "./sleigh.js";

const R = 40; // radius of the glass in the model's own units; the model is drawn at a tenth of that
const FLOOR = -0.42 * R, RIM = Math.sqrt(R * R - FLOOR * FLOOR) * 0.985;
const snowAt = (x, z) => FLOOR + 3 * (1 - (x * x + z * z) / (RIM * RIM));

/** Takes what the main scene already has: `{ shared, lit, instances, tree, house }`, the last two as `[geometry, material]`. */
export function createGlobe({ shared, lit, instances, tree, house }) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.05, 400), model = new THREE.Group();
  model.scale.setScalar(0.1);
  scene.background = new THREE.Color(0.01, 0.018, 0.05);
  scene.add(model);
  const solid = (color, surface) => Object.assign(lit(color, surface), { side: THREE.DoubleSide });
  const turned = (profile, material) => model.add(new THREE.Mesh(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 64), material));

  // Snow: a low mound on top, filling the bottom of the glass below.
  const dip = Math.asin(FLOOR / R);
  turned([
    ...Array.from({ length: 9 }, (_, index) => [(RIM * index) / 8, snowAt((RIM * index) / 8, 0)]),
    ...Array.from({ length: 8 }, (_, index) => { const angle = dip - ((Math.PI / 2 + dip) * (index + 1)) / 8; return [Math.cos(angle) * R * 0.985, Math.sin(angle) * R * 0.985]; }),
  ], solid(new THREE.Color(0.78, 0.86, 1.0)));

  // The stand: turned dark wood with two brass bands.
  turned([[0, -30], [26.5, -30], [27.5, -31], [27.5, -34], [24, -36], [24, -43], [31, -46], [32, -50], [0, -50]], solid(0x2a1608, SURFACE.sleigh));
  const brass = lit(new THREE.Color(0.2, 0.12, 0.03), SURFACE.glow);
  for (const [radius, y] of [[27.6, -32.5], [31.2, -47]]) model.add(new THREE.Mesh(new THREE.TorusGeometry(radius, 0.55, 8, 72).rotateX(Math.PI / 2).translate(0, y, 0), brass));

  // A town around one tall tree, in a ring of forest.
  const spot = (radius, angle, size, warm) => { const x = Math.sin(angle) * radius, z = Math.cos(angle) * radius; return [x, snowAt(x, z), z, size, angle, warm]; };
  model.add(instances(...house, Array.from({ length: 5 }, (_, index) => spot(10.5, index * 1.256 + 0.3, 0.85, 0.5))));
  model.add(instances(...tree, [spot(0, 0, 5.2, 0.6), ...Array.from({ length: 18 }, (_, index) => spot(18 + ((index * 7) % 14), index * 2.4, 2.2 + (index % 4) * 0.45, 0.3))]));

  const sleigh = createSleigh(lit, SURFACE);
  sleigh.group.scale.setScalar(1.5);
  model.add(sleigh.group);

  const flakes = new THREE.BufferGeometry();
  flakes.setAttribute("position", new THREE.BufferAttribute(new Float32Array(600 * 3).map(() => (Math.random() * 2 - 1) * R), 3));
  const flurry = new THREE.Points(flakes, flurryMaterial(shared, R, FLOOR));
  flurry.frustumCulled = false;
  const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), globeMaterial(shared));
  glass.renderOrder = 2;
  model.add(flurry, glass);

  const moon = shared.uMoon.value, home = Math.atan2(moon.x, moon.z) + 0.75, aim = new THREE.Vector3();
  return {
    scene,
    camera,
    /**
     * Sway around the globe, leaning with `gaze` (pointer, -1..1 each way).
     * `dive` runs 0..1 as the camera passes through the glass. `tall` is the canvas height in pixels.
     */
    update(time, gaze, dive, aspect, tall) {
      const circle = time * 0.5;
      sleigh.group.position.set(Math.sin(circle) * 19, 13 + Math.sin(time * 0.9) * 2, Math.cos(circle) * 19);
      sleigh.group.rotation.set(0, circle + Math.PI / 2, 0.3, "YXZ");
      sleigh.update(time, 70);
      flurry.material.uniforms.uTall.value = tall;

      const turn = home + Math.sin(time * 0.25) * 0.3 + gaze.x * 0.45, lift = 0.2 - gaze.y * 0.12;
      const ease = dive * dive * (3 - 2 * dive), far = Math.max(34, 19 / aspect), away = far + (1.2 - far) * ease;
      // On a tall screen the controls cover more of the bottom, so the globe sits higher.
      aim.set(0, (aspect < 1 ? -3.1 : -1.1) * (1 - ease) + 0.3 * ease, 0);
      camera.position.set(Math.sin(turn) * Math.cos(lift), Math.sin(lift), Math.cos(turn) * Math.cos(lift)).multiplyScalar(away).add(aim);
      camera.lookAt(aim);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    },
  };
}
