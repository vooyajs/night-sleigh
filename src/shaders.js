// Every material in the scene. One mood: a moonlit blue hour over snow, with
// warm town light. All of them share COMMON, so sky, haze and light agree.
import * as THREE from "three";

const COMMON = /* glsl */ `
uniform vec3 uMoon;
uniform float uTime;
uniform sampler2D uNoise;
uniform float uDawn; // 0 deep night .. 1 sunrise
#define MOONLIGHT mix(vec3(0.56, 0.70, 1.0), vec3(1.0, 0.72, 0.6), uDawn)
const vec3 WARM = vec3(1.0, 0.52, 0.18);

float hash1(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

// Where the sun comes up: off to one side of the moon, just clearing the horizon at the end.
vec3 sunDir() {
  vec2 a = normalize(uMoon.xz);
  return normalize(vec3(a.x * 0.62 - a.y * 0.78, -0.06 + 0.14 * uDawn, a.x * 0.78 + a.y * 0.62));
}

// The sky without stars: also the colour of haze and of reflections on ice.
vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 color = mix(vec3(0.075, 0.14, 0.26), vec3(0.025, 0.055, 0.15), smoothstep(0.0, 0.28, h));
  color = mix(color, vec3(0.008, 0.016, 0.06), smoothstep(0.18, 0.85, h));
  color += vec3(0.20, 0.09, 0.15) * pow(1.0 - h, 12.0) * 0.3;
  float m = max(dot(d, uMoon), 0.0);
  color += vec3(0.20, 0.28, 0.44) * (pow(m, 6.0) * 0.2 + pow(m, 48.0) * 0.35);
  vec3 dawn = mix(vec3(0.5, 0.3, 0.2), vec3(0.15, 0.2, 0.33), smoothstep(0.0, 0.3, h));
  dawn = mix(dawn, vec3(0.05, 0.09, 0.2), smoothstep(0.2, 0.9, h));
  float s = max(dot(d, sunDir()), 0.0);
  dawn += vec3(0.9, 0.42, 0.16) * (pow(s, 4.0) * 0.45 + pow(s, 30.0) * 0.7);
  return mix(color, dawn, uDawn);
}

vec3 ambient(vec3 n) { return mix(vec3(0.012, 0.02, 0.05), vec3(0.035, 0.065, 0.15), n.y * 0.5 + 0.5) * (1.0 + 2.5 * uDawn) + vec3(0.05, 0.028, 0.03) * uDawn; }

// Haze that pools in valleys (analytic integral of fog thinning with height) plus a thin uniform veil.
float fogAmount(vec3 world) {
  vec3 ray = world - cameraPosition;
  float dist = length(ray);
  float k = ray.y / dist * 0.0045;
  float along = abs(k) < 0.00001 ? dist : (1.0 - exp(-k * dist)) / k;
  return 1.0 - exp(-0.0011 * exp(-cameraPosition.y * 0.0045) * along - 0.00042 * dist);
}

vec3 applyFog(vec3 color, vec3 world) {
  vec3 dir = normalize(world - cameraPosition);
  vec3 haze = skyBase(normalize(vec3(dir.x, 0.05 + max(dir.y, 0.0) * 0.25, dir.z)));
  return mix(color, haze, fogAmount(world));
}
`;

const material = (shared, vertexShader, fragmentShader, options = {}) => {
  const { uniforms, ...rest } = options;
  return new THREE.ShaderMaterial({ uniforms: { ...shared, ...uniforms }, vertexShader: COMMON + vertexShader, fragmentShader: COMMON + fragmentShader, ...rest });
};
const glowing = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

export const skyMaterial = (shared) => material(shared, /* glsl */ `
  varying vec3 vDir;
  void main() { vDir = position; gl_Position = (projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0)).xyww; }`, /* glsl */ `
  varying vec3 vDir;

  vec3 stars(vec3 d) {
    vec3 p = d * 170.0, cell = floor(p);
    float seed = hash1(cell);
    vec3 at = fract(p) - 0.5 - (vec3(hash1(cell + 1.3), hash1(cell + 2.7), hash1(cell + 4.1)) - 0.5) * 0.6;
    float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + seed * 4.0) + seed * 90.0);
    vec3 tint = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.7), hash1(cell + 7.0));
    return tint * step(0.972, seed) * smoothstep(0.13, 0.0, length(at)) * twinkle * (0.6 + 6.0 * pow(hash1(cell + 9.0), 6.0));
  }

  // Shooting stars: two slots, each now and then draws a short streak across the dome.
  vec3 meteors(vec3 d) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      float t = uTime / (3.7 + float(i) * 2.9) + float(i) * 0.37, phase = fract(t) * 3.5;
      if (phase > 1.0) continue;
      vec3 seed = vec3(floor(t), float(i) * 7.0, 3.0);
      float turn = hash1(seed) * 6.2832, rise = 0.3 + hash1(seed + 1.0) * 0.6;
      vec3 from = vec3(cos(turn) * cos(rise), sin(rise), sin(turn) * cos(rise));
      vec3 along = vec3(hash1(seed + 2.0) - 0.5, -0.7, hash1(seed + 3.0) - 0.5);
      along = normalize(along - from * dot(along, from));
      float s = dot(d - from, along), head = phase * 0.4;
      float streak = smoothstep(head - 0.14, head, s) * step(s, head) * smoothstep(0.0028, 0.0, length(d - from - along * s));
      sum += vec3(0.85, 0.95, 1.3) * streak * (1.0 - phase) * 5.0 * step(0.0, dot(d, from));
    }
    return sum;
  }

  // Curtains of light: thin folds of noise seen through a stack of heights.
  vec3 aurora(vec3 d) {
    if (d.y < 0.03) return vec3(0.0);
    vec3 sum = vec3(0.0);
    float jitter = hash1(d * 517.0); // hides the steps between layers
    for (int i = 0; i < 16; i++) {
      float f = (float(i) + jitter) / 16.0;
      vec2 p = d.xz * ((0.9 + f * 1.1) / (d.y + 0.16));
      float broad = texture2D(uNoise, p * 0.031 + vec2(uTime * 0.0016, 0.0)).r;
      float fold = texture2D(uNoise, vec2(p.x * 0.085 + broad * 0.7, p.y * 0.011) + uTime * 0.0024).g;
      float curtain = pow(1.0 - abs(fold * 2.0 - 1.0), 6.0) * smoothstep(0.42, 0.72, broad);
      sum += mix(vec3(0.08, 1.0, 0.48), vec3(0.50, 0.22, 1.0), f * f) * curtain * (1.0 - f * 0.55);
    }
    return sum / 16.0 * smoothstep(0.03, 0.28, d.y) * 1.5;
  }

  void main() {
    vec3 d = normalize(vDir);
    vec3 color = skyBase(d);
    float m = dot(d, uMoon), angle = acos(clamp(m, -1.0, 1.0));
    float clear = smoothstep(0.02, 0.3, d.y);
    color += (stars(d) + stars(d.zxy * 2.3) * 0.35 + meteors(d)) * clear * (1.0 - uDawn);
    color += vec3(0.05, 0.06, 0.11) * exp(-pow(dot(d, normalize(vec3(0.5, 0.35, -0.8))) * 5.0, 2.0)) * texture2D(uNoise, d.xz * 0.9).r * clear;
    color += aurora(d) * (1.0 - 0.8 * pow(max(m, 0.0), 3.0)) * (1.0 - uDawn);
    // The moon: a bright disc with faint maria, and two halos.
    vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
    vec2 face = vec2(dot(d, side), dot(d, cross(side, uMoon))) / 0.04;
    float maria = texture2D(uNoise, face * 0.11 + 0.37).r;
    vec3 disc = vec3(2.3, 2.2, 1.95) * (0.72 + 0.4 * maria) * (1.0 - 0.3 * dot(face, face));
    color = mix(color, disc, smoothstep(0.04, 0.037, angle) * step(0.0, m));
    color += vec3(0.5, 0.62, 0.9) * (exp(-angle * 22.0) * 0.55 + exp(-angle * 5.0) * 0.1);
    color += vec3(3.0, 1.5, 0.6) * smoothstep(0.035, 0.025, acos(clamp(dot(d, sunDir()), -1.0, 1.0))) * uDawn * uDawn;
    // Below the horizon the dome is just haze.
    color = mix(color, skyBase(vec3(d.x, 0.0, d.z)) * 0.8, smoothstep(0.0, -0.06, d.y));
    gl_FragColor = vec4(color, 1.0);
  }`, { side: THREE.BackSide, depthTest: false, depthWrite: false });

export const terrainMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec4 aLight; // town light, moonlight, river, thaw
  varying vec3 vWorld, vNormal;
  varying vec4 vLight;
  void main() { vWorld = position; vNormal = normal; vLight = aLight; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`, /* glsl */ `
  varying vec3 vWorld, vNormal;
  varying vec4 vLight;
  float bump(vec2 p) { return texture2D(uNoise, p * 0.006).g * 0.8 + texture2D(uNoise, p * 0.02).b * 0.2; }

  void main() {
    vec3 macro = normalize(vNormal);
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 v = toEye / dist;
    float near = 1.0 - smoothstep(500.0, 1800.0, dist);
    float h0 = bump(vWorld.xz);
    vec2 grad = vec2(bump(vWorld.xz + vec2(1.0, 0.0)), bump(vWorld.xz + vec2(0.0, 1.0))) - h0;
    vec3 n = normalize(macro - vec3(grad.x, 0.0, grad.y) * 1.3 * near * near);

    // Snow lies on gentle ground; steep faces are bare, banded rock.
    float rock = smoothstep(0.24, 0.36, 1.0 - macro.y + (h0 - 0.5) * 0.18);
    float strata = texture2D(uNoise, vec2(texture2D(uNoise, vWorld.xz * 0.0017).r * 0.3, vWorld.y * 0.012)).g;
    vec3 albedo = mix(vec3(0.78, 0.86, 1.0) * (0.88 + 0.12 * h0), mix(vec3(0.045, 0.05, 0.075), vec3(0.15, 0.14, 0.17), strata), rock);

    // Sheltered lowlands are thawed: dark heath and frosted grass instead of snow.
    float bare = smoothstep(0.3, 0.6, vLight.w + (h0 - 0.5) * 0.6) * (1.0 - rock);
    albedo = mix(albedo, mix(vec3(0.09, 0.14, 0.07), vec3(0.5, 0.36, 0.16), texture2D(uNoise, vWorld.xz * 0.003).a), bare * 0.92);

    float shade = vLight.y, ndl = max(dot(n, uMoon), 0.0);
    vec3 light = MOONLIGHT * 0.75 * ndl * shade + ambient(n) * (0.75 + 0.25 * shade);
    light += vec3(0.01, 0.025, 0.065) * (1.0 - rock) * (1.0 - ndl * shade); // snow glows blue in shadow
    light += WARM * (vLight.x * vLight.x * 0.85 + vLight.x * 0.15);
    light += vec3(1.0, 0.45, 0.25) * max(dot(n, sunDir()), 0.0) * uDawn * 0.7; // first sun on the slopes that face it        // window light pooling
    vec3 color = albedo * light;

    // Moon glitter on fresh snow, and a rim on crests seen against the light.
    float spec = pow(max(dot(reflect(-uMoon, n), v), 0.0), 24.0);
    float glint = smoothstep(0.80, 0.86, texture2D(uNoise, vWorld.xz * 0.37 + v.xz * 0.6).b);
    color += MOONLIGHT * (spec * 0.45 + glint * spec * 6.0) * shade * (1.0 - rock) * near;
    color += MOONLIGHT * pow(1.0 - max(dot(macro, v), 0.0), 4.0) * 0.2 * shade;

    // Frozen lakes mirror the sky and the moon between drifts of snow.
    float ice = 1.0 - smoothstep(0.15, 1.2, vWorld.y);
    if (ice > 0.0) {
      vec2 ripple = (texture2D(uNoise, vWorld.xz * 0.012).rg - 0.5) * 0.07;
      vec3 wn = normalize(vec3(ripple.x, 1.0, ripple.y));
      vec3 r = reflect(-v, wn);
      float fresnel = 0.08 + 0.92 * pow(1.0 - max(dot(wn, v), 0.0), 5.0);
      vec3 mirror = vec3(0.01, 0.028, 0.055) + skyBase(r) * fresnel * 1.3 + MOONLIGHT * pow(max(dot(r, uMoon), 0.0), 500.0) * 10.0 * shade;
      // Two layers at different angles and scales, so the noise lattice never shows as a grid.
      vec2 turned = vec2(vWorld.x * 0.8 - vWorld.z * 0.6, vWorld.x * 0.6 + vWorld.z * 0.8);
      float drift = smoothstep(0.45, 0.72, texture2D(uNoise, turned * 0.0031).a * 0.6 + texture2D(uNoise, vWorld.zx * 0.0013 + 0.3).g * 0.5);
      color = mix(color, mix(mirror, color, drift * 0.75), ice);
    }
    // Streams run downhill, dark and glinting; where the ground steepens they break into white water.
    float water = smoothstep(0.35, 0.6, vLight.z);
    color += vec3(0.2, 0.3, 0.45) * smoothstep(0.1, 0.4, vLight.z) * (1.0 - water) * 0.6; // a pale shelf of ice along the bank
    if (water > 0.0) {
      vec2 flow = macro.xz / max(length(macro.xz), 0.05);
      float steep = smoothstep(0.02, 0.14, 1.0 - macro.y);
      // The pattern slides downstream in two overlapping cycles that fade into each other, so it
      // never stretches; still water (no slope) only drifts.
      vec2 still = vWorld.xz * 0.02 + uTime * vec2(0.012, 0.007);
      vec2 run = flow * smoothstep(0.03, 0.12, length(macro.xz)) * (1.0 + steep * 3.6);
      float phase = fract(uTime * 0.25);
      vec2 a = still - run * phase, b = still - run * fract(phase + 0.5) + 0.5;
      // Each cycle reads the tile at three angles and scales, so its repeat never lines up into a grid.
      mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
      vec3 wave = mix(
        vec3(texture2D(uNoise, b * 0.37).g, texture2D(uNoise, turn * b * 2.3).b, texture2D(uNoise, b * turn * 0.83 + 0.37).g),
        vec3(texture2D(uNoise, a * 0.37).g, texture2D(uNoise, turn * a * 2.3).b, texture2D(uNoise, a * turn * 0.83 + 0.37).g),
        1.0 - abs(2.0 * phase - 1.0));
      float churn = wave.x * 0.6 + wave.y * 0.4;
      vec3 wn = normalize(vec3(churn - 0.5, 2.0, wave.z - 0.5));
      vec3 r = reflect(-v, wn);
      float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(wn, v), 0.0), 5.0);
      vec3 stream = vec3(0.008, 0.03, 0.06) + skyBase(r) * fresnel * 2.0 + MOONLIGHT * (pow(max(dot(r, uMoon), 0.0), 120.0) * 3.0 + pow(churn, 7.0) * 1.6) * shade;
      float foam = smoothstep(0.5, 0.85, churn + steep * 0.4) * (0.15 + 0.6 * steep);
      color = mix(color, mix(stream, vec3(0.75, 0.85, 1.0) * (light + 0.1), foam), water);
    }
    gl_FragColor = vec4(applyFog(color, vWorld), 1.0);
  }`, { side: THREE.DoubleSide });

// Solid things: trees, houses, the sleigh, gifts. \`surface\` is GLSL that may
// change \`albedo\`, \`glow\` and \`warm\` from the local position and normal.
export const SURFACE = {
  glow: "albedo = vec3(0.0); glow = uColor * 5.0;",
  sleigh: "warm += 0.55;", // lit by its own lantern
  tree: /* glsl */ `
    float snow = smoothstep(0.30, 0.62, vUv.y + (texture2D(uNoise, vWorld.xz * 0.21).g - 0.5) * 0.7) * (1.0 - 0.8 * vThaw);
    albedo = mix(vec3(0.012, 0.045, 0.045), vec3(0.74, 0.83, 1.0), snow);`,
  house: /* glsl */ `
    float seed = hash1(vec3(vOrigin.xz, 1.0));
    if (vLocalNormal.y > 0.3) {
      albedo = vec3(0.78, 0.85, 1.0);
    } else {
      albedo = mix(vec3(0.16, 0.085, 0.06), vec3(0.26, 0.17, 0.12), seed);
      float along = abs(vLocalNormal.x) > 0.5 ? vLocal.z : vLocal.x;
      float column = floor(along / 2.2 + 0.5);
      vec2 pane = abs(vec2(along - column * 2.2, vLocal.y - 2.3));
      float window = step(pane.x, 0.55) * step(pane.y, 0.8) * step(vLocal.y, 4.3);
      float lit = step(0.28, hash1(vec3(column, seed * 91.0, vLocalNormal.x + vLocalNormal.z * 2.0)));
      albedo = mix(albedo, vec3(0.02), window);
      glow = vec3(3.4, 1.8, 0.5) * window * lit * step(0.05, pane.x) * step(0.05, pane.y) * (0.88 + 0.12 * sin(uTime * 2.0 + seed * 40.0));
      warm += 0.35;
    }`,
  gift: /* glsl */ `
    float ribbon = min(step(abs(vLocal.x), 0.16) + step(abs(vLocal.z), 0.16), 1.0);
    albedo = mix(uColor, vec3(1.0, 0.8, 0.35), ribbon);
    glow = albedo * 0.9;`,
};

export const litMaterial = (shared, color, surface = "") => material(shared, /* glsl */ `
  varying vec3 vWorld, vNormal, vLocal, vLocalNormal, vOrigin;
  varying vec2 vUv;
  varying float vWarm, vThaw; // town light and thaw of an instance, carried in its instance colour
  void main() {
    mat4 model = modelMatrix;
    vWarm = 0.0; vThaw = 0.0;
    #ifdef USE_INSTANCING
      model = modelMatrix * instanceMatrix;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vWarm = instanceColor.r; vThaw = instanceColor.g;
    #endif
    vec4 world = model * vec4(position, 1.0);
    vWorld = world.xyz; vOrigin = model[3].xyz; vLocal = position; vLocalNormal = normal; vUv = uv;
    vNormal = mat3(model) * normal;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`, /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vWorld, vNormal, vLocal, vLocalNormal, vOrigin;
  varying vec2 vUv;
  varying float vWarm, vThaw;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 v = normalize(cameraPosition - vWorld);
    vec3 albedo = uColor, glow = vec3(0.0);
    float warm = vWarm;
    ${surface}
    vec3 light = MOONLIGHT * 0.7 * max(dot(n, uMoon) * 0.7 + 0.3, 0.0) + ambient(n) + WARM * warm;
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0) * (0.25 + 0.75 * max(dot(-v, uMoon), 0.0));
    gl_FragColor = vec4(applyFog(albedo * light + MOONLIGHT * rim * 0.35 + glow, vWorld), 1.0);
  }`, { uniforms: { uColor: { value: new THREE.Color(color) } } });

// Cloud puffs: camera-facing discs shaded as eroded spheres, silver-lined
// against the moon, melting away as the camera flies into them.
export const cloudMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec4 aPuff;
  varying vec2 vUv;
  varying vec3 vCenter, vMoonView;
  varying float vDepth, vSeed;
  void main() {
    vCenter = aPuff.xyz;
    vec3 toEye = normalize(cameraPosition - vCenter);
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toEye)), top = cross(toEye, right);
    vec4 view = viewMatrix * vec4(vCenter + (right * position.x + top * position.y * 0.55) * aPuff.w, 1.0);
    vMoonView = vec3(dot(uMoon, right), dot(uMoon, top), dot(uMoon, toEye));
    vUv = position.xy; vDepth = -view.z; vSeed = fract(dot(vCenter.xz, vec2(0.0131, 0.0173)));
    gl_Position = projectionMatrix * view;
  }`, /* glsl */ `
  varying vec2 vUv;
  varying vec3 vCenter, vMoonView;
  varying float vDepth, vSeed;
  void main() {
    float r = length(vUv);
    float broad = texture2D(uNoise, vUv * 0.19 + vSeed + uTime * 0.003).r;
    float fine = texture2D(uNoise, vUv * 0.62 + vSeed * 3.1 - uTime * 0.007).g;
    float body = 1.0 - r + (broad - 0.5) * 0.95 + (fine - 0.5) * 0.4;
    float alpha = smoothstep(0.02, 0.6, body) * smoothstep(1.0, 0.75, r);
    if (alpha < 0.004) discard;
    vec3 n = normalize(vec3(vUv + (vec2(broad, fine) - 0.5) * 1.1, sqrt(max(1.0 - r * r, 0.0)) + 0.35));
    float lit = dot(n, vMoonView) * 0.5 + 0.5;
    vec3 color = mix(vec3(0.02, 0.035, 0.085), vec3(0.17, 0.23, 0.38), lit * lit);
    float toward = max(dot(normalize(vCenter - cameraPosition), uMoon), 0.0);
    color += vec3(0.8, 0.95, 1.3) * pow(toward, 5.0) * (1.0 - smoothstep(0.0, 0.5, body)) * 0.8;
    color += vec3(0.55, 0.24, 0.2) * uDawn * (0.25 + 0.75 * pow(max(dot(normalize(vCenter - cameraPosition), sunDir()), 0.0), 2.0));
    gl_FragColor = vec4(applyFog(color, vCenter), alpha * 0.92 * smoothstep(20.0, 130.0, vDepth));
  }`, { transparent: true, depthWrite: false });

// Points of light: \`aLight\` is (x, y, z, kind) with the kinds of Flight.rs,
// plus 7 for the haze glowing over a whole town. They never shrink below a
// pixel or two, so a town still reads from kilometres away.
export const lightMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec4 aLight;
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float kind = aLight.w, seed = fract(dot(aLight.xyz, vec3(12.9898, 78.233, 37.719)));
    vec3 tint = kind < 1.5 ? vec3(1.0, 0.56, 0.2) : kind < 2.5 ? vec3(1.0, 0.16, 0.12) : kind < 3.5 ? vec3(0.2, 1.0, 0.4)
      : kind < 4.5 ? vec3(0.3, 0.55, 1.0) : kind < 6.5 ? vec3(1.0, 0.8, 0.4) : vec3(1.0, 0.5, 0.2);
    float size = kind < 0.5 ? 5.0 : kind < 1.5 ? 2.4 : kind < 5.5 ? 0.75 : kind < 6.5 ? 4.5 : 120.0;
    float power = kind < 0.5 ? 0.5 : kind < 1.5 ? 1.5 : kind < 5.5 ? 2.2 * (0.6 + 0.4 * sin(uTime * 3.0 + seed * 60.0)) : kind < 6.5 ? 3.5 : 0.09;
    vec4 view = modelViewMatrix * vec4(aLight.xyz, 1.0);
    float least = kind > 6.5 ? 0.0 : (kind < 1.5 ? 2.6 : 1.3) * uPixel * -view.z;
    view.z += min(size, 8.0);
    view.xy += position.xy * max(size, least);
    vUv = position.xy;
    vColor = tint * power * (1.0 - 0.85 * fogAmount((modelMatrix * vec4(aLight.xyz, 1.0)).xyz));
    if (kind > 6.5) vColor *= smoothstep(150.0, 700.0, -view.z); // the haze is a distant cue only
    gl_Position = projectionMatrix * view;
  }`, /* glsl */ `
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float r = length(vUv);
    gl_FragColor = vec4(vColor * (max(exp(-r * r * 5.0) - 0.0067, 0.0) + pow(max(1.0 - r, 0.0), 10.0) * 2.5), 1.0);
  }`, { ...glowing, uniforms: { uPixel: shared.uPixel } });

// Sparks that fly on their own once born: trail dust, hits, fireworks.
export const sparkMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec3 aStart, aVelocity, aColor;
  attribute vec3 aLife; // birth time, lifetime, size
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float age = uTime - aLife.x, t = age / aLife.y;
    if (t < 0.0 || t > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec3 p = aStart + aVelocity * (1.0 - exp(-age * 1.6)) / 1.6 - vec3(0.0, 2.5, 0.0) * age * age;
    vec4 view = viewMatrix * vec4(p, 1.0);
    view.xy += position.xy * max(aLife.z * (1.0 - t * 0.6), 1.2 * uPixel * -view.z);
    vUv = position.xy;
    vColor = aColor * (1.0 - t) * (0.6 + 0.4 * sin(age * 31.0 + aStart.x * 7.0));
    gl_Position = projectionMatrix * view;
  }`, /* glsl */ `
  varying vec2 vUv;
  varying vec3 vColor;
  void main() { float r = length(vUv); gl_FragColor = vec4(vColor * pow(max(1.0 - r, 0.0), 2.5), 1.0); }`, { ...glowing, uniforms: { uPixel: shared.uPixel } });

// Falling snow in a box that wraps around the camera. With uStreak > 0 the same
// box draws wind streaks instead: lines trailing back along the flight path.
export const snowMaterial = (shared, streaks) => material(shared, /* glsl */ `
  attribute vec3 aFlake;
  attribute float aTail;
  uniform float uPixel, uStreak, uSnow; // uSnow: share of the flakes that are falling here
  uniform vec3 uHeading;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    vec3 p = aFlake + vec3(sin(uTime * 0.4 + aFlake.y) * 3.0, -uTime * 7.0, uTime * 2.0);
    p = mod(p - cameraPosition + 110.0, 220.0) - 110.0 + cameraPosition;
    #ifdef STREAKS
      p -= uHeading * aTail * (3.0 + uStreak * 16.0);
      vFade = (1.0 - aTail) * (0.04 + uStreak * 0.26);
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    #else
      if (fract(aFlake.x * 7.31 + aFlake.z * 3.17) > uSnow) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec4 view = viewMatrix * vec4(p, 1.0);
      view.xy += position.xy * max(0.14, 0.9 * uPixel * -view.z);
      vUv = position.xy; vFade = smoothstep(110.0, 60.0, -view.z) * 0.75;
      gl_Position = projectionMatrix * view;
    #endif
  }`, /* glsl */ `
  varying vec2 vUv;
  varying float vFade;
  void main() {
    #ifdef STREAKS
      gl_FragColor = vec4(vec3(0.7, 0.85, 1.2) * vFade, 1.0);
    #else
      gl_FragColor = vec4(vec3(0.8, 0.9, 1.15) * vFade * smoothstep(1.0, 0.2, length(vUv)), 1.0);
    #endif
  }`, { ...glowing, defines: streaks ? { STREAKS: 1 } : {}, uniforms: { uPixel: shared.uPixel, uStreak: shared.uStreak, uSnow: shared.uSnow, uHeading: shared.uHeading } });

// Spray computed in Flight.rs: `aAt` is (x, y, z, size), `aLook` is (kind, fade).
export const sprayMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec4 aAt;
  attribute vec2 aLook;
  uniform float uPixel;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vec4 view = viewMatrix * vec4(aAt.xyz, 1.0);
    view.xy += position.xy * max(aAt.w, uPixel * -view.z);
    vUv = position.xy;
    vec3 tint = aLook.x < 0.5 ? vec3(0.5, 0.7, 1.05) : aLook.x < 1.5 ? vec3(0.13, 0.17, 0.27) : aLook.x < 2.5 ? vec3(0.45, 0.55, 0.8) : vec3(0.5, 0.4, 0.18);
    vColor = tint * aLook.y * 0.6 * (1.0 + uDawn) * (1.0 - 0.7 * fogAmount(aAt.xyz));
    gl_Position = projectionMatrix * view;
  }`, /* glsl */ `
  varying vec2 vUv;
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor * pow(max(1.0 - length(vUv), 0.0), 1.5), 1.0); }`, { ...glowing, uniforms: { uPixel: shared.uPixel } });

// A star ring in the sky: a swirl of wind drawn on a quad that faces the camera.
export const gateMaterial = (shared) => material(shared, /* glsl */ `
  varying vec2 vAt;
  varying float vFade;
  void main() { vAt = position.xy; vFade = 0.7 * (1.0 - fogAmount(modelMatrix[3].xyz)) * (1.0 - smoothstep(900.0, 1700.0, distance(cameraPosition, modelMatrix[3].xyz))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`, /* glsl */ `
  varying vec2 vAt;
  varying float vFade;
  void main() {
    // A swirl of wind: thin broken streaks winding in toward the middle, with no edge.
    float r = length(vAt), turn = atan(vAt.y, vAt.x) / 6.2832;
    float lane = (r + turn * 0.16) * 6.0, row = floor(lane);
    float line = exp(-pow((fract(lane) - 0.5) * 7.0, 2.0));
    float gust = smoothstep(0.5, 0.78, texture2D(uNoise, vec2(turn * 2.0 + uTime * (0.1 + 0.03 * row) + row * 0.37, row * 0.11)).g);
    float fade = smoothstep(0.12, 0.35, r) * smoothstep(1.0, 0.55, r);
    gl_FragColor = vec4(vec3(0.75, 0.9, 1.2) * line * gust * fade * vFade, 1.0);
  }`, glowing);

// The glass of the menu's snow globe: clear face-on, bright at the rim, with the moon caught in it.
export const globeMaterial = (shared) => material(shared, /* glsl */ `
  varying vec3 vWorld, vNormal;
  void main() { vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; vNormal = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * world; }`, /* glsl */ `
  varying vec3 vWorld, vNormal;
  void main() {
    vec3 n = normalize(vNormal), v = normalize(cameraPosition - vWorld), r = reflect(-v, n);
    float rim = pow(1.0 - abs(dot(n, v)), 3.0), moon = max(dot(r, uMoon), 0.0);
    float front = gl_FrontFacing ? 1.0 : 0.0;
    gl_FragColor = vec4(vec3(0.35, 0.5, 0.85) * rim * 0.45 + skyBase(r) * (0.03 + rim * 0.6) + MOONLIGHT * front * (pow(moon, 260.0) * 2.2 + pow(moon, 12.0) * 0.04), 1.0);
  }`, { ...glowing, side: THREE.DoubleSide });

// Snow drifting down inside the globe: points that fall and wrap, hidden outside the glass (radius) and under the snow (floor).
export const flurryMaterial = (shared, radius, floor) => material(shared, /* glsl */ `
  uniform float uTall; // canvas height in pixels
  void main() {
    float seed = hash1(position), radius = ${radius.toFixed(1)};
    vec3 p = position;
    p.y = mod(p.y + radius - uTime * (2.0 + seed * 3.0), radius * 2.0) - radius;
    p.xz += sin(uTime * (0.6 + seed) + seed * 40.0) * 1.5;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    float inside = step(length(p), radius * 0.94) * step(${(floor + 2).toFixed(1)}, p.y);
    gl_PointSize = min(inside * (0.25 + seed * 0.3) * length(modelMatrix[0].xyz) * projectionMatrix[1][1] * uTall * 0.5 / -view.z, 40.0);
    gl_Position = projectionMatrix * view;
  }`, /* glsl */ `
  void main() { gl_FragColor = vec4(vec3(0.7, 0.82, 1.1) * smoothstep(0.5, 0.15, length(gl_PointCoord - 0.5)), 1.0); }`, { ...glowing, uniforms: { uTall: { value: 1080 } } });

// Grass that sways, and lies down in the wake of a sleigh passing low overhead.
export const grassMaterial = (shared) => material(shared, /* glsl */ `
  uniform vec3 uSleigh, uHeading;
  varying vec3 vWorld;
  varying float vUp;
  void main() {
    vec3 root = (modelMatrix * instanceMatrix)[3].xyz;
    vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    float bend = uv.y * uv.y, tall = length(instanceMatrix[1].xyz) * 2.4;
    world.x += sin(uTime * 1.6 + root.x * 0.31 + root.z * 0.17) * 0.22 * bend * tall;
    // The wake trails 60 m behind the sleigh and fades along its length.
    float back = clamp(dot(root - uSleigh, -uHeading), 0.0, 60.0);
    vec3 off = root - (uSleigh - uHeading * back);
    float gust = (1.0 - smoothstep(4.0, 24.0, length(off))) * (1.0 - back / 60.0);
    vec2 away = off.xz / max(length(off.xz), 0.5) * 0.8 + uHeading.xz * 0.7;
    world.xz += (away + sin(uTime * 23.0 + root.x) * 0.12) * gust * bend * tall;
    world.y -= gust * bend * tall * 0.45;
    vWorld = world.xyz; vUp = uv.y;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`, /* glsl */ `
  varying vec3 vWorld;
  varying float vUp;
  void main() {
    vec3 albedo = mix(vec3(0.06, 0.09, 0.04), vec3(0.62, 0.52, 0.28), vUp * vUp);
    albedo = mix(albedo, vec3(0.75, 0.83, 1.0), smoothstep(0.75, 1.0, vUp) * 0.5); // frosted tips
    vec3 light = MOONLIGHT * 0.65 + ambient(vec3(0.0, 1.0, 0.0)) + vec3(1.0, 0.45, 0.25) * uDawn * 0.5;
    gl_FragColor = vec4(applyFog(albedo * light, vWorld), 1.0);
  }`, { side: THREE.DoubleSide, uniforms: { uSleigh: shared.uSleigh, uHeading: shared.uHeading } });

// The ribbons of light behind the runners; they widen and fade with age.
export const trailMaterial = (shared) => material(shared, /* glsl */ `
  attribute vec3 aSide;
  attribute vec2 aBirth; // time laid down, edge (-1 or 1)
  varying vec2 vTrail;
  void main() {
    float age = uTime - aBirth.x;
    vTrail = vec2(age / 1.15, aBirth.y);
    gl_Position = projectionMatrix * viewMatrix * vec4(position + aSide * aBirth.y * (0.06 + age * 0.45), 1.0);
  }`, /* glsl */ `
  varying vec2 vTrail;
  void main() {
    float fade = pow(max(1.0 - vTrail.x, 0.0), 2.0) * (1.0 - vTrail.y * vTrail.y);
    gl_FragColor = vec4(mix(vec3(1.0, 0.35, 0.55), vec3(1.0, 0.8, 0.4), fade) * fade * 0.9, 1.0);
  }`, { ...glowing, side: THREE.DoubleSide });

// A delivery ring on the ground. uState: 0 waiting its turn, 1 next, 2 delivered.
// uTarget is 1 on the one ring the compass points at.
const RING_TINT = /* glsl */ `
  uniform float uState, uTarget;
  vec3 ringTint() { return uState < 0.5 ? vec3(0.25, 0.5, 1.3) : uState < 1.5 ? vec3(1.0, 0.72, 0.22) * (2.0 + uTarget) : vec3(0.3, 1.0, 0.6); }`;

export const ringMaterial = (shared, uniforms) => material(shared, /* glsl */ `
  varying vec2 vAt;
  varying vec3 vWorld;
  void main() { vAt = position.xz; vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`, RING_TINT + /* glsl */ `
  varying vec2 vAt;
  varying vec3 vWorld;
  void main() {
    float r = length(vAt) * 1.5, turn = atan(vAt.y, vAt.x) / 6.2832, next = step(0.5, uState) * step(uState, 1.5);
    float band = exp(-pow((r - 1.0) * 16.0, 2.0)) + exp(-max(r - 1.0, 0.0) * 7.0) * 0.25 * step(1.0, r);
    float dashes = exp(-pow((r - 0.78) * 34.0, 2.0)) * step(0.5, fract(turn * 12.0 + uTime * 0.15));
    float runes = exp(-pow((r - 0.5) * 30.0, 2.0)) * step(0.35, fract(turn * 5.0 - uTime * 0.1));
    float ripple = smoothstep(1.0, 0.0, r) * (0.12 + 0.2 * pow(0.5 + 0.5 * sin(r * 14.0 + uTime * 4.0), 4.0)) * step(r, 1.0);
    float shape = band + (dashes + runes * 0.7 + ripple) * next + smoothstep(1.0, 0.2, r) * 0.12 * step(1.5, uState);
    gl_FragColor = vec4(ringTint() * shape * (uState < 0.5 ? 0.5 : 1.0) * (1.0 - 0.7 * fogAmount(vWorld)), 1.0);
  }`, { ...glowing, uniforms });

// The column of light standing on a ring: brightest where the eye looks through its middle.
export const beamMaterial = (shared, uniforms) => material(shared, /* glsl */ `
  varying vec3 vWorld, vNormal;
  varying vec2 vUv;
  void main() { vUv = uv; vNormal = normalize(mat3(modelMatrix) * vec3(normal.x, 0.0, normal.z)); vec4 world = modelMatrix * vec4(position, 1.0); vWorld = world.xyz; gl_Position = projectionMatrix * viewMatrix * world; }`, RING_TINT + /* glsl */ `
  uniform float uCore;
  varying vec3 vWorld, vNormal;
  varying vec2 vUv;
  void main() {
    vec3 v = normalize(cameraPosition - vWorld);
    float through = pow(abs(dot(normalize(vNormal), normalize(vec3(v.x, 0.0, v.z)))), mix(2.5, 0.6, uCore));
    float rise = texture2D(uNoise, vec2(vUv.x * 2.0, vUv.y * 1.5 - uTime * 0.25)).g;
    float column = through * pow(max(1.0 - vUv.y, 0.0), mix(2.2, 1.2, uCore)) * (0.55 + 0.9 * rise);
    float power = uState < 0.5 ? 0.06 : mix(0.2, 0.5, uCore) * (0.85 + 0.15 * sin(uTime * 3.0));
    power *= smoothstep(40.0, 420.0, distance(cameraPosition.xz, vWorld.xz)) * 0.9 + 0.1; // never blinds a sleigh flying through
    gl_FragColor = vec4(ringTint() * column * power * (1.0 - 0.6 * fogAmount(vWorld)), 1.0);
  }`, { ...glowing, side: THREE.DoubleSide, uniforms });

// Where a gift dropped now would land. uLock is 1 when that is inside the ring.
export const aimMaterial = (shared) => material(shared, /* glsl */ `
  varying vec2 vAt;
  void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`, /* glsl */ `
  uniform float uLock;
  varying vec2 vAt;
  void main() {
    float r = length(vAt), turn = atan(vAt.y, vAt.x) / 6.2832;
    float dash = abs(fract(turn * 4.0 + uTime * 0.12) - 0.5) * 2.0; // soft-edged, so it never shimmers
    float shape = exp(-pow((r - 0.72) * 5.5, 2.0)) * smoothstep(0.25, 0.5, dash) + exp(-r * r * 22.0);
    gl_FragColor = vec4(mix(vec3(0.8, 0.9, 1.2), vec3(1.2, 3.0, 1.4), uLock) * shape, 1.0);
  }`, { ...glowing, depthTest: false, uniforms: { uLock: { value: 0 } } });

// The final pass: speed blur toward the edges, filmic tone curve, a cool-shadow
// warm-highlight grade, vignette and grain.
export const gradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uBoost: { value: 0 }, uFlash: { value: 0 }, uDanger: { value: 0 }, uGlass: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uBoost, uFlash, uDanger, uGlass;
    varying vec2 vUv;
    vec3 filmic(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main() {
      vec2 fromCentre = vUv - 0.5;
      float edge = dot(fromCentre, fromCentre);
      vec2 smear = fromCentre * smoothstep(0.02, 0.45, edge) * uBoost * 0.09;
      vec3 color = vec3(0.0);
      for (int i = 0; i < 6; i++) color += texture2D(tDiffuse, vUv - smear * float(i) / 5.0).rgb;
      color /= 6.0;
      vec2 fringe = fromCentre * edge * 0.006; // colours part slightly toward the corners
      color.r += texture2D(tDiffuse, vUv + fringe).r - texture2D(tDiffuse, vUv).r;
      color.b += texture2D(tDiffuse, vUv - fringe).b - texture2D(tDiffuse, vUv).b;
      color *= 1.0 + uFlash * 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(color * vec3(0.92, 0.98, 1.10), color * vec3(1.08, 1.0, 0.90), smoothstep(0.1, 0.9, luma));
      color = filmic(color);
      color = mix(vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), color, 1.12);
      color *= 1.0 - edge * 0.95;
      color = mix(color, vec3(0.78, 0.88, 1.0), uGlass * smoothstep(0.03, 0.42, edge) * 0.8); // frost creeps in near the glass of the globe
      color += vec3(0.55, 0.04, 0.02) * uDanger * smoothstep(0.08, 0.5, edge) * (0.7 + 0.3 * sin(uTime * 12.0));
      color += (fract(sin(dot(vUv * 913.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.028;
      gl_FragColor = vec4(pow(max(color, 0.0), vec3(1.0 / 2.2)), 1.0);
    }`,
};
