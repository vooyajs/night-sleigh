// Everything visible. The world itself (land, towns, clouds, flight, scoring)
// lives in Flight.rs; this file only turns its buffers into three.js objects.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createAudio } from "./audio.js";
import { createGlobe } from "./globe.js";
import * as shaders from "./shaders.js";
import { createSleigh } from "./sleigh.js";

const PIXELS = Number(new URLSearchParams(location.search).get("pixels")) || 2.6e6; // most pixels drawn per frame (1080p x 1.25)
const VIEW = 10; // chunks drawn in every direction
const DETAIL = [[1, 64], [3, 32], [6, 16], [Infinity, 8]]; // [chunks away, terrain cells]
const FOREST = 6; // chunks away that still grow trees
const WRAPS = [0xd7263d, 0x1b998b, 0x2e86de, 0x8e44ad, 0xe67e22];
const SPARKS = 8192, TRAIL = 150, PUFFS = 2048;
const cellsAt = (away) => DETAIL.find(([reach]) => away <= reach)[1];

const QUAD = new THREE.PlaneGeometry(2, 2);
/** Camera-facing quads drawn in one call; `attributes` are per quad: `{ name: [array, size] }`. */
function quads(material, attributes, count, order) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = QUAD.index;
  geometry.setAttribute("position", QUAD.attributes.position);
  for (const [name, [array, size]] of Object.entries(attributes)) geometry.setAttribute(name, new THREE.InstancedBufferAttribute(array, size));
  geometry.instanceCount = count;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  return mesh;
}

export function createScene(canvas, store, { marker, onStatus, onEvent }) {
  const [moonX, moonY, moonZ, CHUNK, RING] = store.world();
  const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance" });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 1, 7000);
  renderer.info.autoReset = false; // count the whole frame, not just the last pass

  const noise = new THREE.DataTexture(store.noise_texture(), 256, 256, THREE.RGBAFormat);
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  noise.minFilter = THREE.LinearMipmapLinearFilter;
  noise.magFilter = THREE.LinearFilter;
  noise.generateMipmaps = true;
  noise.needsUpdate = true;
  const shared = {
    uMoon: { value: new THREE.Vector3(moonX, moonY, moonZ) }, uTime: { value: 0 }, uNoise: { value: noise },
    uPixel: { value: 0.001 }, uStreak: { value: 0 }, uSnow: { value: 0.3 }, uSleigh: { value: new THREE.Vector3() }, uDawn: { value: 0 }, uHeading: { value: new THREE.Vector3(0, 0, 1) },
  };
  const lit = (color, surface) => shaders.litMaterial(shared, color, surface);

  // Bloom on the linear image, then one pass that grades it for the screen.
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  const pass = new RenderPass(scene, camera); // draws the globe until play begins, then the world
  composer.addPass(pass);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.7, 0.85));
  const grade = new ShaderPass(shaders.gradeShader);
  composer.addPass(grade);

  const sky = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), shaders.skyMaterial(shared));
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  const sleigh = createSleigh(lit, shaders.SURFACE);
  scene.add(sleigh.group);

  // --- Things that follow the camera: clouds, snow, wind, sparks, trails ---
  const puffs = new Float32Array(PUFFS * 4);
  const clouds = quads(shaders.cloudMaterial(shared), { aPuff: [puffs, 4] }, 0, 1);
  const box = (count) => new Float32Array(count * 3).map(() => Math.random() * 220);
  const snow = quads(shaders.snowMaterial(shared, false), { aFlake: [box(5000), 3] }, 5000, 6);
  const gusts = box(500), wind = new THREE.BufferGeometry();
  const windAt = new Float32Array(gusts.length * 2), windTail = new Float32Array(gusts.length / 3 * 2);
  for (let index = 0; index < gusts.length / 3; index++) {
    windAt.set(gusts.subarray(index * 3, index * 3 + 3), index * 6);
    windAt.set(gusts.subarray(index * 3, index * 3 + 3), index * 6 + 3);
    windTail[index * 2 + 1] = 1;
  }
  wind.setAttribute("position", new THREE.BufferAttribute(windAt, 3)).setAttribute("aFlake", wind.attributes.position).setAttribute("aTail", new THREE.BufferAttribute(windTail, 1));
  const streaks = new THREE.LineSegments(wind, shaders.snowMaterial(shared, true));
  streaks.frustumCulled = false;
  streaks.renderOrder = 6;

  const spark = { start: new Float32Array(SPARKS * 3), velocity: new Float32Array(SPARKS * 3), color: new Float32Array(SPARKS * 3), life: new Float32Array(SPARKS * 3).fill(-9), head: 0 };
  const sparks = quads(shaders.sparkMaterial(shared), { aStart: [spark.start, 3], aVelocity: [spark.velocity, 3], aColor: [spark.color, 3], aLife: [spark.life, 3] }, SPARKS, 5);
  function emit(at, velocity, color, birth, life, size) {
    const index = (spark.head = (spark.head + 1) % SPARKS) * 3;
    spark.start.set(at, index); spark.velocity.set(velocity, index); spark.color.set(color, index); spark.life.set([birth, life, size], index);
    for (const attribute of Object.values(sparks.geometry.attributes)) if (attribute !== QUAD.attributes.position) attribute.needsUpdate = true;
  }
  /** Sparks flying out from a point; `lift` adds upward speed, `flat` squashes them into a ground ring. */
  function burst(at, count, speed, color, { birth = shared.uTime.value, life = 1.4, size = 0.5, lift = 0, flat = 1 } = {}) {
    for (let index = 0; index < count; index++) {
      const turn = Math.random() * Math.PI * 2, rise = Math.acos(Math.random() * 2 - 1), pace = speed * (0.55 + Math.random() * 0.45);
      emit(at, [Math.sin(rise) * Math.cos(turn) * pace, Math.cos(rise) * pace * flat + lift * Math.random(), Math.sin(rise) * Math.sin(turn) * pace],
        color.map((channel) => channel * (0.6 + Math.random() * 0.8)), birth, life * (0.5 + Math.random() * 0.5), size);
    }
  }

  /** Shells bursting in the sky ahead of the sleigh, one after another. */
  function fireworks(shells) {
    for (let shell = 0; shell < shells; shell++) {
      point.copy(sleigh.group.position).addScaledVector(forward, 140 + Math.random() * 160).addScaledVector(right, (Math.random() - 0.5) * 260);
      burst([point.x, point.y + 10 + Math.random() * 80, point.z], 260, 46, FIREWORKS[shell % FIREWORKS.length], { birth: shared.uTime.value + 0.3 + shell * 0.3, life: 2.6, size: 0.9 });
      audio.firework(0.3 + shell * 0.3);
    }
  }

  const trails = sleigh.tails.map(() => {
    const geometry = new THREE.BufferGeometry(), index = [];
    const at = new Float32Array(TRAIL * 6), side = new Float32Array(TRAIL * 6), birth = new Float32Array(TRAIL * 4).fill(-9);
    for (let step = 0; step < TRAIL - 1; step++) index.push(step * 2, step * 2 + 1, step * 2 + 2, step * 2 + 1, step * 2 + 3, step * 2 + 2);
    geometry.setAttribute("position", new THREE.BufferAttribute(at, 3)).setAttribute("aSide", new THREE.BufferAttribute(side, 3)).setAttribute("aBirth", new THREE.BufferAttribute(birth, 2));
    geometry.setIndex(index);
    const mesh = new THREE.Mesh(geometry, shaders.trailMaterial(shared));
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    return { mesh, at, side, birth };
  });

  // Spray is simulated in Flight.rs; each frame its buffer is copied straight to the GPU.
  const sprayData = new THREE.InstancedInterleavedBuffer(new Float32Array(1800 * 6), 6).setUsage(THREE.DynamicDrawUsage);
  const spray = quads(shaders.sprayMaterial(shared), {}, 0, 5);
  spray.geometry.setAttribute("aAt", new THREE.InterleavedBufferAttribute(sprayData, 4, 0)).setAttribute("aLook", new THREE.InterleavedBufferAttribute(sprayData, 2, 4));
  scene.add(spray);

  const aim = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), shaders.aimMaterial(shared));
  aim.renderOrder = 7;
  aim.scale.setScalar(5);
  scene.add(clouds, snow, streaks, sparks, aim, ...trails.map((trail) => trail.mesh));

  // --- Shared geometry and materials for what stands on the ground ---
  const land = shaders.terrainMaterial(shared);
  const treeGeometry = mergeGeometries([[1.0, 1.5, 0.95], [0.78, 1.3, 1.65], [0.52, 1.1, 2.35]].map(([radius, height, y]) => new THREE.ConeGeometry(radius, height, 7).translate(0, y, 0)));
  const treeMaterial = lit(0x000000, shaders.SURFACE.tree);
  const gable = new THREE.CylinderGeometry(4.3, 4.3, 7.8, 3).toNonIndexed()
    .applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0))).scale(1, 0.55, 1).translate(0, 6.15, 0);
  gable.computeVertexNormals();
  const houseGeometry = mergeGeometries([new THREE.BoxGeometry(7, 5, 6).translate(0, 2.5, 0).toNonIndexed(), gable]);
  const houseMaterial = lit(0x000000, shaders.SURFACE.house);
  const lightMaterial = shaders.lightMaterial(shared);
  const discGeometry = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
  const beamGeometry = new THREE.CylinderGeometry(1, 1, 1, 32, 1, true).translate(0, 0.5, 0);
  // Ring looks: 0 waiting its turn, 1 next in its town, 2 the one target, 3 delivered.
  const looks = [0, 1, 1, 2].map((state, index) => {
    const uniforms = { uState: { value: state }, uTarget: { value: index === 2 ? 1 : 0 } };
    return [shaders.ringMaterial(shared, uniforms), shaders.beamMaterial(shared, { ...uniforms, uCore: { value: 0 } }), shaders.beamMaterial(shared, { ...uniforms, uCore: { value: 1 } })];
  });
  const gateMaterial = shaders.gateMaterial(shared), grassMaterial = shaders.grassMaterial(shared);
  // A tuft: seven blades leaning outward, each one triangle; uv.y runs from root to tip.
  const grassGeometry = new THREE.BufferGeometry();
  const blades = [], bladeUv = [];
  for (let blade = 0; blade < 7; blade++) {
    const turn = blade * 2.4, lean = 0.25 + (blade % 3) * 0.3, tall = 1.6 + (blade % 4) * 0.35;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    blades.push(-sin * 0.16, 0, cos * 0.16, sin * 0.16, 0, -cos * 0.16, cos * lean, tall, sin * lean);
    bladeUv.push(0, 0, 0, 0, 0, 1);
  }
  grassGeometry.setAttribute("position", new THREE.Float32BufferAttribute(blades, 3)).setAttribute("uv", new THREE.Float32BufferAttribute(bladeUv, 2));
  const giftGeometry = new THREE.BoxGeometry(1.7, 1.7, 1.7);
  const giftMaterials = WRAPS.map((color) => lit(color, shaders.SURFACE.gift));
  const gifts = Array.from({ length: 24 }, () => { const mesh = new THREE.Mesh(giftGeometry, giftMaterials[0]); mesh.visible = false; scene.add(mesh); return mesh; });

  const grids = new Map();
  function gridIndex(cells) {
    if (!grids.has(cells)) {
      const side = cells + 3, index = [];
      for (let row = 0; row < side - 1; row++) for (let column = 0; column < side - 1; column++) {
        const a = row * side + column, b = a + side;
        index.push(a, b, a + 1, a + 1, b, b + 1);
      }
      grids.set(cells, new THREE.BufferAttribute(new Uint16Array(index), 1));
    }
    return grids.get(cells);
  }

  const matrix = new THREE.Matrix4(), quaternion = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), spot = new THREE.Vector3(), size = new THREE.Vector3(), tint = new THREE.Color();
  /** One draw call for many copies. `items` are `[x, y, z, scale, turn, town_light, thaw]`. */
  function instances(geometry, material, items) {
    const mesh = new THREE.InstancedMesh(geometry, material, items.length);
    items.forEach(([x, y, z, scale, turn, warm, thaw = 0], index) => {
      mesh.setMatrixAt(index, matrix.compose(spot.set(x, y, z), quaternion.setFromAxisAngle(UP, turn), size.setScalar(scale)));
      mesh.setColorAt(index, tint.setRGB(warm, thaw, 0));
    });
    return mesh;
  }
  const globe = createGlobe({ shared, lit, instances, tree: [treeGeometry, treeMaterial], house: [houseGeometry, houseMaterial] });
  const gaze = { x: 0, y: 0 }, dive = { at: 0, length: 1 };
  const onGaze = (event) => { gaze.x = (event.clientX / innerWidth) * 2 - 1; gaze.y = (event.clientY / innerHeight) * 2 - 1; };
  addEventListener("pointermove", onGaze);
  const rows = (data, from, count, width) => Array.from({ length: count }, (_, index) => data.subarray(from + index * width, from + (index + 1) * width));

  function buildTerrain(chunk, cells) {
    const buffer = new THREE.InterleavedBuffer(store.terrain(chunk.cx, chunk.cz, cells), 10);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.InterleavedBufferAttribute(buffer, 3, 0));
    geometry.setAttribute("normal", new THREE.InterleavedBufferAttribute(buffer, 3, 3));
    geometry.setAttribute("aLight", new THREE.InterleavedBufferAttribute(buffer, 4, 6));
    geometry.setIndex(gridIndex(cells));
    geometry.computeBoundingSphere();
    if (chunk.land) { chunk.group.remove(chunk.land); chunk.land.geometry.dispose(); }
    chunk.land = new THREE.Mesh(geometry, land);
    chunk.cells = cells;
    chunk.group.add(chunk.land);
  }

  function buildForest(chunk) {
    const trees = store.forest(chunk.cx, chunk.cz);
    chunk.forest = instances(treeGeometry, treeMaterial, rows(trees, 0, trees.length / 6, 6).map(([x, y, z, scale, warm, thaw]) => [x, y, z, scale, x * 7, warm, thaw]));
    chunk.group.add(chunk.forest);
    const falls = store.falls(chunk.cx, chunk.cz);
    chunk.falls = rows(falls, 0, falls.length / 4, 4);
  }

  function buildGrass(chunk) {
    const tufts = store.grass(chunk.cx, chunk.cz);
    chunk.grassed = true;
    if (!tufts.length) return;
    chunk.grass = instances(grassGeometry, grassMaterial, rows(tufts, 0, tufts.length / 4, 4).map(([x, y, z, scale]) => [x, y - 0.1, z, scale, x * 3, 0]));
    chunk.group.add(chunk.grass);
  }
  function mowGrass(chunk) {
    if (chunk.grass) { chunk.group.remove(chunk.grass); chunk.grass.dispose(); }
    chunk.grass = null;
    chunk.grassed = false;
  }

  function buildGate(chunk) {
    const [has, x, y, z, passed] = store.gate(chunk.cx, chunk.cz);
    if (!has) return;
    chunk.gate = new THREE.Mesh(QUAD, gateMaterial);
    chunk.gate.position.set(x, y, z);
    chunk.gate.scale.setScalar(23);
    chunk.gate.renderOrder = 3;
    chunk.gate.visible = !passed;
    chunk.group.add(chunk.gate);
  }

  function buildTown(chunk) {
    const town = store.town(chunk.cx, chunk.cz);
    if (!town[0]) return;
    const [, x, y, z, tree, progress] = town;
    chunk.progress = progress;
    chunk.town = [x, y, z];
    chunk.rings = rows(town, 6, 3, 3).map(([rx, ry, rz]) => {
      const ring = new THREE.Group();
      ring.position.set(rx, ry + 0.8, rz);
      const [disc, beam, core] = [discGeometry, beamGeometry, beamGeometry].map((geometry, index) => { const mesh = new THREE.Mesh(geometry, looks[0][index]); mesh.renderOrder = 2; ring.add(mesh); return mesh; });
      disc.scale.setScalar(RING * 1.5);
      beam.scale.set(RING * 0.95, 200, RING * 0.95);
      chunk.group.add(ring);
      return ring;
    });
    const houses = town[15], lightsAt = 16 + houses * 5, count = town[lightsAt];
    chunk.group.add(
      instances(houseGeometry, houseMaterial, rows(town, 16, houses, 5).map(([hx, hy, hz, turn, scale]) => [hx, hy, hz, scale, turn, 0.5])),
      instances(treeGeometry, treeMaterial, [[x, y, z, tree, 0, 0.9]]),
    );
    const lights = new Float32Array((count + 1) * 4);
    lights.set(town.subarray(lightsAt + 1, lightsAt + 1 + count * 4));
    lights.set([x, y + 25, z, 7], count * 4); // the haze glowing over the whole town
    chunk.lights = quads(lightMaterial, { aLight: [lights, 4] }, count + 1, 3);
    chunk.group.add(chunk.lights);
    paint(chunk);
  }

  let targetKey = "", targetRing = -1;
  function paint(chunk) {
    chunk.rings?.forEach((ring, index) => {
      const look = index < chunk.progress ? 3 : index > chunk.progress ? 0 : chunk.key === targetKey ? 2 : 1;
      ring.children.forEach((mesh, part) => { mesh.material = looks[look][part]; });
      ring.children[1].visible = look !== 3 && chunk.key === targetKey; // only the target town raises beams
      ring.children[2].visible = look === 2;
      ring.children[2].scale.set(RING * 0.3, 460, RING * 0.3);
    });
  }

  // --- Chunk streaming: nearest work first, within a time budget per frame ---
  const chunks = new Map();
  let cloudsChanged = false;
  function drop(chunk) {
    scene.remove(chunk.group);
    chunk.land.geometry.dispose();
    chunk.forest?.dispose();
    chunk.lights?.geometry.dispose();
    chunk.group.children.forEach((child) => child.isInstancedMesh && child.dispose());
    chunks.delete(chunk.key);
    cloudsChanged = true;
  }
  /** Returns true once every chunk in view is built at the detail it needs. */
  function stream(x, z, budget) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK), began = performance.now();
    for (const chunk of chunks.values()) {
      const away = Math.max(Math.abs(chunk.cx - cx), Math.abs(chunk.cz - cz));
      if (away > VIEW + 1) drop(chunk); else if (chunk.grassed && away > 3) mowGrass(chunk);
    }
    for (let away = 0; away <= VIEW; away++) for (let dz = -away; dz <= away; dz++) for (let dx = -away; dx <= away; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dz)) !== away) continue;
      const key = `${cx + dx},${cz + dz}`, cells = cellsAt(away);
      let chunk = chunks.get(key);
      // Sharpen at once, but only coarsen a chunk that is a full step past its range.
      if (chunk && chunk.cells >= cells && chunk.cells <= cellsAt(Math.max(away - 1, 0)) && (chunk.forest || away > FOREST) && (chunk.grassed || away > 1)) continue;
      if (performance.now() - began > budget) return false;
      if (!chunk) {
        chunk = { key, cx: cx + dx, cz: cz + dz, group: new THREE.Group(), progress: 0 };
        chunk.puffs = store.clouds(chunk.cx, chunk.cz);
        cloudsChanged ||= chunk.puffs.length > 0;
        buildTown(chunk);
        buildGate(chunk);
        chunks.set(key, chunk);
        scene.add(chunk.group);
      }
      if (chunk.cells !== cells && !(chunk.cells > cells && chunk.cells <= cellsAt(Math.max(away - 1, 0)))) buildTerrain(chunk, cells);
      if (!chunk.forest && away <= FOREST) buildForest(chunk);
      if (!chunk.grassed && away <= 1) buildGrass(chunk);
    }
    return true;
  }

  // Clouds blend, so they are drawn far to near; re-sorted a few times a second.
  let cloudList = [], nearFalls = [], party = [];
  function sortClouds() {
    if (cloudsChanged) {
      cloudList = [];
      for (const chunk of chunks.values()) cloudList.push(...rows(chunk.puffs, 0, chunk.puffs.length / 4, 4));
      cloudsChanged = false;
    }
    const far = (puff) => (puff[0] - camera.position.x) ** 2 + (puff[1] - camera.position.y) ** 2 + (puff[2] - camera.position.z) ** 2;
    cloudList.sort((a, b) => far(b) - far(a));
    const cx = Math.floor(camera.position.x / CHUNK), cz = Math.floor(camera.position.z / CHUNK);
    nearFalls = [...chunks.values()].filter((chunk) => chunk.falls && Math.max(Math.abs(chunk.cx - cx), Math.abs(chunk.cz - cz)) <= 3).flatMap((chunk) => chunk.falls);
    party = [...chunks.values()].filter((chunk) => chunk.progress === 3 && Math.max(Math.abs(chunk.cx - cx), Math.abs(chunk.cz - cz)) <= 5).map((chunk) => chunk.town);
    const shown = cloudList.slice(-PUFFS);
    shown.forEach((puff, index) => puffs.set(puff, index * 4));
    clouds.geometry.instanceCount = shown.length;
    clouds.geometry.attributes.aPuff.needsUpdate = true;
  }

  // --- Input ---
  const keys = new Set();
  const pointer = { active: false, moved: false, x: 0, y: 0 };
  const onKey = (event) => {
    if (event.type === "keydown") keys.add(event.code); else keys.delete(event.code);
    if (over && event.type === "keydown" && (event.code === "KeyR" || event.code === "Enter")) restart();
    if (event.type === "keydown" && event.code === "Space") { event.preventDefault(); toss(); }
  };
  const audio = createAudio();
  let playing = false;
  function toss() {
    if (!playing) return;
    store.drop_gift();
    audio.drop();
  }
  // Mouse: hold and move to steer, click to drop. Touch: tap to drop, hold to boost
  // while the phone's tilt steers; with no tilt sensor the held finger steers and a
  // second finger boosts.
  const touches = new Map(); // pointer id -> when it went down
  const tilt = { on: false, turn: 0, climb: 0, zero: null };
  const onPointer = (event) => {
    const ended = event.type === "pointerup" || event.type === "pointercancel";
    if (event.pointerType === "touch") {
      if (event.type === "pointerdown") touches.set(event.pointerId, event.timeStamp);
      if (ended) {
        if (event.timeStamp - (touches.get(event.pointerId) ?? 0) < 250) toss();
        touches.delete(event.pointerId);
      }
      pointer.active = !tilt.on && touches.size > 0;
    } else {
      if (event.type === "pointerdown") { pointer.active = true; pointer.moved = false; }
      if (event.type === "pointermove" && pointer.active && Math.abs(event.movementX) + Math.abs(event.movementY) > 2) pointer.moved = true;
      if (ended) { if (pointer.active && !pointer.moved) toss(); pointer.active = false; }
    }
    pointer.x = (event.clientX / innerWidth) * 2 - 1;
    pointer.y = (event.clientY / innerHeight) * 2 - 1;
  };
  // Tilt is measured from how the phone was held when play began.
  const onTilt = (event) => {
    if (event.beta == null || !matchMedia("(pointer: coarse)").matches) return;
    const angle = screen.orientation?.angle ?? 0;
    const [side, back] = angle === 90 ? [event.beta, -event.gamma] : angle === 270 ? [-event.beta, event.gamma] : [event.gamma, event.beta];
    tilt.zero ??= [side, back];
    tilt.on = true;
    tilt.turn = -(side - tilt.zero[0]) / 28;
    tilt.climb = (back - tilt.zero[1]) / 24;
  };
  const onTurned = () => { tilt.zero = null; };
  addEventListener("deviceorientation", onTilt); screen.orientation?.addEventListener("change", onTurned);
  addEventListener("keydown", onKey); addEventListener("keyup", onKey);
  for (const type of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) canvas.addEventListener(type, onPointer);

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    // Sharper than the CSS size on dense screens, but never more pixels than the budget.
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(PIXELS / (width * height)));
    renderer.setPixelRatio(ratio);
    composer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    camera.aspect = width / height;
  }
  addEventListener("resize", resize);
  resize();

  const eye = new THREE.Vector3(), look = new THREE.Vector3(), forward = new THREE.Vector3(), right = new THREE.Vector3(), point = new THREE.Vector3();
  const MIST = [0.22, 0.32, 0.5], EMBER = [3.4, 1.1, 0.3];
  const GOLD = [3.2, 2.0, 0.6], FIREWORKS = [[3.5, 0.6, 0.5], [0.5, 3.2, 1.2], [0.7, 1.4, 3.6], [3.4, 2.4, 0.6], [2.6, 0.8, 3.2]];
  const steer = { turn: 0, climb: 0 };
  const debug = location.hash === "#debug" ? (globalThis.__nightSleigh = { store }) : null;
  let last = performance.now(), reported = 0, cost = 0, pace = 16.7, shake = 0, flash = 0, started = false, tick = 0, id;
  const origin = last;
  let over = false;
  function restart() {
    store.restart();
    over = false;
    for (const chunk of chunks.values()) { chunk.progress = 0; paint(chunk); if (chunk.gate) chunk.gate.visible = true; }
  }

  function loop(now) {
    id = requestAnimationFrame(loop);
    const elapsed = now - last, dt = Math.min(elapsed / 1000, 0.05), time = (now - origin) / 1000;
    last = now;
    pace += (elapsed - pace) * 0.05;
    shared.uTime.value = time;

    const held = (...codes) => codes.some((code) => keys.has(code));
    let turn = (held("KeyA", "ArrowLeft") ? 1 : 0) - (held("KeyD", "ArrowRight") ? 1 : 0);
    let climb = (held("KeyW", "ArrowUp") ? 1 : 0) - (held("KeyS", "ArrowDown") ? 1 : 0);
    if (pointer.active) { turn = -pointer.x * 1.4; climb = -pointer.y * 1.4; }
    if (tilt.on) { turn = tilt.turn; climb = tilt.climb; }
    const boosting = held("ShiftLeft", "ShiftRight") || (tilt.on ? [...touches.values()].some((since) => now - since > 250) : touches.size > 1);
    const ease = 1 - Math.exp(-dt * 6);
    steer.turn += (turn - steer.turn) * ease;
    steer.climb += (climb - steer.climb) * ease;

    const before = performance.now();
    const frame = store.frame(playing ? dt : 0, steer.turn, steer.climb, boosting);
    cost += (performance.now() - before - cost) * 0.05;
    const [x, y, z, yaw, pitch, roll, speed, hasTarget, ringX, ringY, ringZ, ringIndex, aimX, aimY, aimZ, snowfall, danger, down, shield, night, surge, glass, giftCount] = frame;
    const boost = THREE.MathUtils.clamp((speed - 70) / 85, 0, 1);

    sleigh.group.position.set(x, y, z);
    sleigh.group.rotation.set(-pitch, yaw, roll, "YXZ");
    sleigh.group.visible = down <= 0 && (over || shield <= 0 || Math.sin(time * 28) > -0.4); // blinks while protected
    sleigh.update(time, speed);
    forward.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    right.set(-Math.cos(yaw), 0, Math.sin(yaw));

    // Chase camera: trails behind, swings wide in turns, banks, widens and trembles with speed.
    eye.copy(sleigh.group.position).addScaledVector(forward, -23).addScaledVector(right, 7 - steer.turn * 5);
    eye.y += 9 - pitch * 6;
    if (!started) camera.position.copy(eye);
    camera.position.lerp(eye, 1 - Math.exp(-dt * 5));
    camera.lookAt(look.copy(sleigh.group.position).addScaledVector(forward, 30).setY(look.y + 1));
    shake = Math.max(shake - dt * 1.6, 0);
    const tremble = 0.0012 + boost * 0.004 + shake * 0.02;
    camera.rotation.x += Math.sin(time * 31) * Math.sin(time * 7.3) * tremble;
    camera.rotation.y += Math.sin(time * 27 + 2) * Math.sin(time * 5.1) * tremble;
    camera.rotation.z -= roll * 0.45;
    camera.fov += (58 + boost * 17 + surge * 12 - camera.fov) * Math.min(dt * 3, 1);
    camera.updateProjectionMatrix();
    shared.uPixel.value = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / canvas.clientHeight;
    shared.uStreak.value = boost + surge;
    shared.uSleigh.value.copy(sleigh.group.position);
    const motes = store.spray();
    sprayData.array.set(motes);
    sprayData.needsUpdate = true;
    spray.geometry.instanceCount = motes.length / 6;
    for (const chunk of chunks.values()) chunk.gate?.quaternion.copy(camera.quaternion);
    shared.uHeading.value.copy(forward);
    flash = Math.max(flash - dt * 2.5, 0);
    grade.uniforms.uTime.value = time;
    grade.uniforms.uBoost.value = boost + surge * 0.7;
    grade.uniforms.uFlash.value = flash;
    grade.uniforms.uDanger.value = down > 0 || over ? 0 : danger;
    grade.uniforms.uGlass.value = glass;
    shared.uDawn.value = THREE.MathUtils.smoothstep(night, 0.5, 1);
    audio.wind(speed);
    shared.uSnow.value += (0.2 + 0.8 * snowfall - shared.uSnow.value) * Math.min(dt, 1);

    // Ribbons of light and glitter off the runners.
    if (down <= 0 && playing) sleigh.tails.forEach((tail, index) => {
      const trail = trails[index];
      trail.at.copyWithin(6, 0); trail.side.copyWithin(6, 0); trail.birth.copyWithin(4, 0);
      sleigh.group.localToWorld(point.set(...tail));
      for (const edge of [0, 1]) {
        trail.at.set([point.x, point.y, point.z], edge * 3);
        trail.side.set([right.x, right.y, right.z], edge * 3);
        trail.birth.set([time, edge * 2 - 1], edge * 2);
      }
      for (const attribute of Object.values(trail.mesh.geometry.attributes)) attribute.needsUpdate = true;
      if (Math.random() < dt * 45) emit([point.x, point.y, point.z], [(Math.random() - 0.5) * 5, Math.random() * 3, (Math.random() - 0.5) * 5], GOLD, time, 0.8 + Math.random() * 0.9, 0.16);
    });

    gifts.forEach((mesh, index) => {
      mesh.visible = index < giftCount;
      if (!mesh.visible) return;
      const at = 23 + index * 4;
      mesh.position.set(frame[at], frame[at + 1], frame[at + 2]);
      mesh.material = giftMaterials[frame[at + 3] % WRAPS.length];
      mesh.rotation.x += dt * 4; mesh.rotation.z += dt * 3;
      if (Math.random() < dt * 60) emit([frame[at], frame[at + 1], frame[at + 2]], [0, 4, 0], GOLD, time, 0.7, 0.3);
    });
    // Spray where streams tumble down steep ground nearby.
    for (let count = Math.min(nearFalls.length, 5); count > 0; count--) {
      const [fx, fy, fz, drop] = nearFalls[Math.floor(Math.random() * nearFalls.length)];
      emit([fx + (Math.random() - 0.5) * 9, fy + 1, fz + (Math.random() - 0.5) * 9], [(Math.random() - 0.5) * 7, 3 + Math.random() * drop * 0.5, (Math.random() - 0.5) * 7], MIST, time, 1 + Math.random() * 1.2, 1.1 + drop * 0.08);
    }
    // Towns that have all their gifts keep celebrating.
    if (party.length && Math.random() < dt * 1.2) {
      const [tx, ty, tz] = party[Math.floor(Math.random() * party.length)];
      burst([tx + (Math.random() - 0.5) * 80, ty + 70 + Math.random() * 60, tz + (Math.random() - 0.5) * 80], 200, 40, FIREWORKS[Math.floor(Math.random() * FIREWORKS.length)], { life: 2.2, size: 0.9 });
    }
    let offset = 23 + giftCount * 4;
    for (let index = 0, events = frame[offset++]; index < events; index++, offset += 5) {
      const [kind, ex, ey, ez, points] = frame.subarray(offset, offset + 5), at = [ex, ey + 1, ez];
      const chunk = chunks.get(`${Math.floor(ex / CHUNK)},${Math.floor(ez / CHUNK)}`);
      if (kind === 1) {
        if (chunk) { chunk.progress += 1; paint(chunk); }
        burst(at, 220, 34, GOLD, { life: 2.0, size: 0.6, lift: 30 });
        burst(at, 120, 42, [1.2, 2.6, 1.4], { life: 1.1, size: 0.5, flat: 0.04 });
        shake = 1; flash = 0.6;
        audio.bell(points / 100);
      } else if (kind === 2) {
        burst(at, 40, 12, [0.6, 0.8, 1.3], { life: 0.9, size: 0.4, lift: 6 });
        audio.miss();
      } else if (kind === 3) {
        fireworks(5);
        flash = 1;
      } else if (kind === 4) {
        burst(at, 320, 46, EMBER, { life: 1.8, size: 0.8, lift: 26 });
        burst(at, 160, 30, [0.7, 0.85, 1.3], { life: 1.3, size: 0.7, flat: 0.1 });
        shake = 2.2; flash = 1;
        audio.crash();
      } else if (kind === 7) {
        if (chunk?.gate) chunk.gate.visible = false;
        burst(at, 420, 90, [1.2, 1.9, 3.6], { life: 1.1, size: 1.0 });
        shake = 1.6; flash = 0.9;
        audio.boom();
      } else if (kind === 8) {
        burst(at, 160, 26, [0.5, 0.7, 1.05], { life: 1.0, size: 0.6, lift: 22 });
        audio.splash();
      } else {
        over = true;
        if (kind === 6) fireworks(8);
      }
      onEvent({ kind, points, id: now + index });
    }

    // The one ring to hit next, where a gift would land, and the marker that points at the ring.
    const key = hasTarget ? `${Math.floor(ringX / CHUNK)},${Math.floor(ringZ / CHUNK)}` : "";
    if (key !== targetKey || ringIndex !== targetRing) {
      const previous = chunks.get(targetKey);
      targetKey = key; targetRing = ringIndex;
      for (const chunk of [previous, chunks.get(key)]) if (chunk) paint(chunk);
    }
    const miss = Math.hypot(aimX - ringX, aimZ - ringZ), lock = hasTarget === 1 && miss < RING * 0.85;
    aim.position.lerp(point.set(aimX, aimY + 1, aimZ), started ? 1 - Math.exp(-dt * 16) : 1);
    aim.scale.setScalar(Math.max(5, aim.position.distanceTo(camera.position) * 0.035));
    aim.visible = down <= 0 && playing && !over;
    aim.material.uniforms.uLock.value = lock ? 1 : 0;
    const away = Math.hypot(ringX - x, ringZ - z);
    if (hasTarget) {
      point.set(ringX, ringY + 30 + away * 0.06, ringZ).project(camera);
      const behind = point.z > 1, reach = Math.max(Math.abs(point.x) / 0.92, Math.abs(point.y) / 0.84, behind ? 1e9 : 1);
      if (behind) point.multiplyScalar(-1);
      marker.style.left = `${(point.x / reach * 0.5 + 0.5) * 100}%`;
      marker.style.top = `${(-point.y / reach * 0.5 + 0.5) * 100}%`;
      marker.dataset.state = lock ? "lock" : reach > 1 ? "edge" : "seen";
    }
    marker.hidden = !hasTarget || !started || !playing || over;

    const complete = stream(x, z, started ? 3 : 12);
    if (complete && !started) { started = true; renderer.compile(scene, camera); paint(chunks.get(targetKey) ?? {}); }
    if (cloudsChanged || tick++ % 12 === 0) sortClouds();
    pass.scene = playing ? scene : globe.scene; pass.camera = playing ? camera : globe.camera;
    if (!playing) globe.update(time, gaze, dive.at ? Math.min((now - dive.at) / dive.length, 1) : 0, camera.aspect, renderer.domElement.height);
    renderer.info.reset();
    composer.render();

    if (debug) Object.assign(debug, { surge, motes: motes.length / 6, danger, down, shield, ringY, x, y, z, yaw, speed, hasTarget, ringX, ringZ, ringIndex, aimX, aimZ, miss, lock, pace, started, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles });
    if (now - reported > 120) {
      reported = now;
      marker.lastChild.textContent = `${Math.round(away)} m`;
      onStatus({ ready: started, glass, danger: down > 0 || over ? 0 : danger, speed, altitude: y, cost, fps: 1000 / pace, lock, ring: hasTarget ? ringIndex : -1 });
    }
  }
  id = requestAnimationFrame(loop);

  const dispose = () => {
    cancelAnimationFrame(id);
    removeEventListener("keydown", onKey); removeEventListener("keyup", onKey); removeEventListener("resize", resize); removeEventListener("pointermove", onGaze);
    for (const type of ["pointerdown", "pointermove", "pointerup", "pointercancel"]) canvas.removeEventListener(type, onPointer);
    removeEventListener("deviceorientation", onTilt); screen.orientation?.removeEventListener("change", onTurned);
    audio.dispose();
    composer.dispose();
    renderer.dispose();
  };
  return {
    dispose,
    restart,
    mute: audio.mute,
    /** Begin play after `delay` ms. Call from a click or tap: sound and the tilt sensor both need one. */
    start(delay = 0) {
      Object.assign(dive, { at: performance.now(), length: delay || 1 }); // the camera passes through the glass meanwhile
      setTimeout(() => { playing = true; tilt.zero = null; }, delay);
      audio.start();
      globalThis.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
    },
    /** The scene as it is now, without the HUD, as a JPEG data URL. */
    capture() {
      composer.render();
      return canvas.toDataURL("image/jpeg", 0.9);
    },
  };
}
