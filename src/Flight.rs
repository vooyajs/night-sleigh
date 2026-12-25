//! The whole world of Night Sleigh: land, moon shadows, forests, towns, clouds,
//! flight, gift ballistics and scoring. three.js only draws the buffers below.
use std::collections::{HashMap, HashSet};
use std::f32::consts::TAU;
use std::sync::atomic::{AtomicU32, Ordering};
use vooya as voo;

const CHUNK: f32 = 256.0;
const RING_RADIUS: f32 = 14.0;
const CEILING: f32 = 900.0;
const GRAVITY: f32 = 32.0;
/// A run lasts from deep night to sunrise, in seconds.
const NIGHT: f32 = 180.0;
/// Height between one level pool of a river and the next, in metres.
const POOL: f32 = 10.0;
/// The world is the inside of a snow globe: how far its glass stands from the first town, in metres.
const GLOBE: f32 = 3600.0;
/// How near the middle of a star ring the sleigh must pass.
const GATE: f32 = 18.0;
/// Most spray particles alive at once.
const MOTES: usize = 1800;
/// Which world this is; every noise and placement below is mixed with it.
static SEED: AtomicU32 = AtomicU32::new(0);
/// Where the moon hangs, in radians: compass angle and height above the horizon.
const MOON: (f32, f32) = (0.25, 0.3);

/// A town centre: `[x, ground level, z]`.
type Place = [f32; 3];

fn moon() -> [f32; 3] {
    [MOON.0.sin() * MOON.1.cos(), MOON.1.sin(), MOON.0.cos() * MOON.1.cos()]
}

fn hash(x: i32, z: i32, salt: u32) -> u32 {
    let mut h = (x as u32).wrapping_mul(0x9E37_79B1) ^ (z as u32).wrapping_mul(0x85EB_CA77) ^ salt.wrapping_mul(0xC2B2_AE3D) ^ SEED.load(Ordering::Relaxed).wrapping_mul(0x27D4_EB2F);
    h ^= h >> 15;
    h = h.wrapping_mul(0x2C1B_3C6D);
    h ^= h >> 12;
    h = h.wrapping_mul(0x297A_2D39);
    h ^ (h >> 15)
}

fn unit(x: i32, z: i32, salt: u32) -> f32 {
    (hash(x, z, salt) >> 8) as f32 / 16_777_216.0
}

fn smooth(t: f32) -> f32 {
    let t = t.clamp(0.0, 1.0);
    t * t * (3.0 - 2.0 * t)
}

fn blend(corners: [f32; 4], fx: f32, fz: f32) -> f32 {
    let (sx, sz) = (smooth(fx), smooth(fz));
    let top = corners[0] + (corners[1] - corners[0]) * sx;
    let bottom = corners[2] + (corners[3] - corners[2]) * sx;
    top + (bottom - top) * sz
}

fn noise(x: f32, z: f32, salt: u32) -> f32 {
    let (x0, z0) = (x.floor(), z.floor());
    let (ix, iz) = (x0 as i32, z0 as i32);
    blend([unit(ix, iz, salt), unit(ix + 1, iz, salt), unit(ix, iz + 1, salt), unit(ix + 1, iz + 1, salt)], x - x0, z - z0)
}

/// The same noise on a lattice that repeats every `period` cells, for tiling textures.
fn tiled(x: f32, z: f32, salt: u32, period: i32) -> f32 {
    let (x0, z0) = (x.floor(), z.floor());
    let at = |dx: i32, dz: i32| unit((x0 as i32 + dx).rem_euclid(period), (z0 as i32 + dz).rem_euclid(period), salt);
    blend([at(0, 0), at(1, 0), at(0, 1), at(1, 1)], x - x0, z - z0)
}

fn fbm(x: f32, z: f32, salt: u32, octaves: u32) -> f32 {
    let (mut sum, mut weight, mut scale) = (0.0, 0.5, 1.0);
    for octave in 0..octaves {
        sum += noise(x * scale, z * scale, salt + octave) * weight;
        weight *= 0.5;
        scale *= 2.03;
    }
    sum / (1.0 - weight * 2.0)
}

/// Sharp crests: each octave is folded, and crests carry more detail than valleys.
fn ridged(x: f32, z: f32, salt: u32, octaves: u32) -> f32 {
    let (mut sum, mut weight, mut scale, mut carry) = (0.0, 0.5, 1.0, 1.0);
    for octave in 0..octaves {
        let fold = 1.0 - (2.0 * noise(x * scale, z * scale, salt + octave) - 1.0).abs();
        let crest = fold * fold * carry;
        sum += crest * weight;
        carry = (crest * 2.0).min(1.0);
        weight *= 0.5;
        scale *= 2.1;
    }
    sum / (1.0 - weight * 2.0)
}

/// Lakes at height zero, rolling snowfields, and ridged ranges up to about
/// 700 m, as `(height, water)`. `water` is 0..1 on open water: the deep middle
/// of a lake, or a stream. A stream it
/// follows one contour of a broad noise field and cuts its own valley through
/// the lowlands; it never climbs the ranges. `fine` adds the small octaves; moon shadows
/// only need the bulk.
fn land(x: f32, z: f32, fine: bool) -> (f32, f32) {
    let octaves = if fine { 5 } else { 3 };
    let wx = x + (fbm(x * 0.0006, z * 0.0006, 40, 3) - 0.5) * 420.0;
    let wz = z + (fbm(x * 0.0006, z * 0.0006, 50, 3) - 0.5) * 420.0;
    let base = fbm(wx * 0.0008, wz * 0.0008, 1, octaves);
    let range = smooth((base - 0.46) / 0.26);
    let mut height = (base - 0.38) * 300.0 + range * (ridged(wx * 0.0021, wz * 0.0021, 20, octaves) * 560.0 + 40.0);
    if fine {
        height += (fbm(x * 0.011, z * 0.011, 60, 3) - 0.5) * 16.0 * (0.25 + range);
    }
    let line = (fbm(x * 0.00045, z * 0.00045, 110, 3) - 0.5).abs();
    // Rivers keep to the lowlands, where they can reach a lake.
    let low = smooth((45.0 - height) / 30.0);
    let river = smooth(1.0 - line / 0.011) * low;
    if height > 0.0 {
        height = height * (1.0 - 0.4 * smooth(1.0 - line / 0.07) * low) - river * 5.0;
    }
    if height > 0.0 {
        // The bed steps down in level pools, each spilling over a short fall into the next and
        // the last into a lake, so the water never has to run uphill.
        let step = height / POOL;
        height += ((step.floor() + smooth((step.fract() - 0.9) / 0.1)) * POOL - height) * river;
    }
    // Lakes are open water where they are deep or a river runs in, and frozen along the shore.
    (height.max(0.0), if height > 0.5 { river } else { river.max(smooth((-height - 3.0) / 8.0)) })
}

fn raw_height(x: f32, z: f32, fine: bool) -> f32 {
    land(x, z, fine).0
}

/// How bare of snow the ground is, 0..1: some sheltered lowlands are thawed to dark heath and frosted grass.
fn thaw(x: f32, z: f32, height: f32) -> f32 {
    smooth((fbm(x * 0.0007, z * 0.0007, 150, 3) - 0.5) / 0.08) * smooth((170.0 - height) / 70.0)
}

/// The cloud puffs over a chunk, as `[x, y, z, radius]`.
fn puffs_of(cx: i32, cz: i32) -> Vec<[f32; 4]> {
    let mut out = Vec::new();
    for index in 0..7 {
        let x = (cx as f32 + unit(cx, cz, 3000 + index)) * CHUNK;
        let z = (cz as f32 + unit(cx, cz, 3100 + index)) * CHUNK;
        if fbm(x * 0.0011, z * 0.0011, 90, 3) < 0.56 {
            continue;
        }
        let radius = 60.0 + unit(cx, cz, 3200 + index) * 70.0;
        let y = (300.0 + unit(cx, cz, 3300 + index) * 150.0).max(raw_height(x, z, false) + radius * 0.7 + 25.0);
        out.push([x, y, z, radius]);
    }
    out
}

/// A star ring hangs in the air over one in eleven of the chunks that have no town.
fn gate_of(cx: i32, cz: i32) -> Option<[f32; 3]> {
    if hash(cx, cz, 50) % 11 != 0 || survey(cx, cz).is_some() {
        return None;
    }
    let x = (cx as f32 + 0.3 + unit(cx, cz, 51) * 0.4) * CHUNK;
    let z = (cz as f32 + 0.3 + unit(cx, cz, 52) * 0.4) * CHUNK;
    let top = [(0.0, 0.0), (40.0, 0.0), (-40.0, 0.0), (0.0, 40.0), (0.0, -40.0)].iter().map(|(dx, dz)| raw_height(x + dx, z + dz, true)).fold(0.0, f32::max);
    Some([x, (top + 40.0 + unit(cx, cz, 53) * 50.0).min(CEILING - 40.0), z])
}

/// How hard it snows at a spot, 0..1: flurries drift in broad bands and thicken with altitude.
fn snowfall(x: f32, y: f32, z: f32) -> f32 {
    (smooth((fbm(x * 0.0009, z * 0.0009, 130, 2) - 0.42) / 0.22) * 0.85 + y / 2500.0).clamp(0.0, 1.0)
}

/// A town sits on gentle low ground near the middle of some chunks.
fn survey(cx: i32, cz: i32) -> Option<Place> {
    if hash(cx, cz, 7) % 4 != 0 {
        return None;
    }
    let x = (cx as f32 + 0.4 + unit(cx, cz, 8) * 0.2) * CHUNK;
    let z = (cz as f32 + 0.4 + unit(cx, cz, 9) * 0.2) * CHUNK;
    let level = raw_height(x, z, true);
    let gentle = [(55.0, 0.0), (-55.0, 0.0), (0.0, 55.0), (0.0, -55.0)].iter().all(|(dx, dz)| (raw_height(x + dx, z + dz, true) - level).abs() < 38.0);
    ((3.0..150.0).contains(&level) && gentle).then_some([x, level, z])
}

fn chunk_of(x: f32, z: f32) -> (i32, i32) {
    ((x / CHUNK).floor() as i32, (z / CHUNK).floor() as i32)
}

/// Ground height and river, levelled into a dry plateau around the chunk's town if it has one.
fn surface(x: f32, z: f32, place: Option<Place>) -> (f32, f32) {
    let (raw, river) = land(x, z, true);
    let Some([tx, level, tz]) = place else { return (raw, river) };
    let flat = smooth((95.0 - (x - tx).hypot(z - tz)) / 35.0);
    (raw + (level - raw) * flat, river * (1.0 - flat))
}

fn ground(x: f32, z: f32, place: Option<Place>) -> f32 {
    surface(x, z, place).0
}

/// How much moonlight reaches a spot, 0 (in a mountain's shadow) to 1, with a
/// penumbra that widens with distance from whatever casts it.
fn moonlight(x: f32, z: f32) -> f32 {
    let (toward, from) = (moon(), raw_height(x, z, false) + 3.0);
    let mut light = 1.0f32;
    for reach in [16.0, 40.0, 80.0, 150.0, 260.0, 420.0, 640.0] {
        let clear = from + toward[1] * reach - raw_height(x + toward[0] * reach, z + toward[2] * reach, false);
        light = light.min(clear / (reach * 0.1) + 0.5);
    }
    light.clamp(0.0, 1.0)
}

/// The three delivery rings of a town, in the order they must be hit.
fn rings(cx: i32, cz: i32, [tx, level, tz]: Place) -> [[f32; 3]; 3] {
    let start = unit(cx, cz, 11) * TAU;
    std::array::from_fn(|index| {
        let angle = start + index as f32 * TAU / 3.0;
        [tx + angle.cos() * 36.0, level, tz + angle.sin() * 36.0]
    })
}

/// Houses as `[x, y, z, turn, size]`, facing the square and clear of the rings.
fn houses(cx: i32, cz: i32, place: Place) -> Vec<[f32; 5]> {
    let targets = rings(cx, cz, place);
    let mut built: Vec<[f32; 5]> = Vec::new();
    for index in 0..64 {
        let angle = unit(cx, cz, 700 + index) * TAU;
        let reach = 15.0 + unit(cx, cz, 780 + index).sqrt() * 75.0;
        let (x, z) = (place[0] + angle.cos() * reach, place[2] + angle.sin() * reach);
        let on_ring = targets.iter().any(|ring| (ring[0] - x).hypot(ring[2] - z) < RING_RADIUS + 7.0);
        let crowded = built.iter().any(|other| (other[0] - x).hypot(other[2] - z) < 10.5);
        if !on_ring && !crowded {
            let turn = (place[0] - x).atan2(place[2] - z) + (unit(cx, cz, 860 + index) - 0.5) * 0.9;
            built.push([x, ground(x, z, Some(place)) - 0.4, z, turn, 0.8 + unit(cx, cz, 940 + index) * 0.5]);
        }
    }
    built
}

/// One step of a falling gift.
fn fall(position: &mut [f32; 3], velocity: &mut [f32; 3], dt: f32) {
    velocity[1] -= GRAVITY * dt;
    velocity[0] *= 1.0 - 0.35 * dt;
    velocity[2] *= 1.0 - 0.35 * dt;
    for axis in 0..3 {
        position[axis] += velocity[axis] * dt;
    }
}

#[derive(voo::ToJs, PartialEq, Clone)]
pub struct FlightSnapshot {
    pub score: u32,
    pub lives: u32,
    pub over: bool,
    /// Whole seconds until sunrise ends the run.
    pub left: u32,
    pub combo: u32,
    pub delivered: u32,
    pub towns: u32,
}

struct Gift {
    position: [f32; 3],
    velocity: [f32; 3],
    color: f32,
}

/// One particle of spray. Kinds: 0 water, 1 cloud wisp, 2 snow dust, 3 grass.
struct Mote {
    position: [f32; 3],
    velocity: [f32; 3],
    age: f32,
    life: f32,
    size: f32,
    kind: f32,
    /// Water spray ends when it falls back to this height.
    floor: f32,
}

pub struct Flight {
    position: [f32; 3],
    yaw: f32,
    pitch: f32,
    roll: f32,
    speed: f32,
    cooldown: f32,
    lives: u32,
    /// Seconds until the sleigh is back in the air after a crash.
    down: f32,
    /// Seconds left of the gentle push away from the ground after a respawn.
    shield: f32,
    over: bool,
    /// Seconds of night left.
    left: f32,
    /// Seconds left of the burst of speed from a star ring.
    surge: f32,
    skimming: bool,
    /// The middle of the globe on the ground: the first town.
    heart: [f32; 2],
    passed: HashSet<(i32, i32)>,
    gates: HashMap<(i32, i32), Option<[f32; 3]>>,
    puffs: HashMap<(i32, i32), Vec<[f32; 4]>>,
    motes: Vec<Mote>,
    dice: u32,
    gifts: Vec<Gift>,
    surveyed: HashMap<(i32, i32), Option<Place>>,
    progress: HashMap<(i32, i32), u8>,
    dropped: u32,
    score: u32,
    combo: u32,
    delivered: u32,
    towns: u32,
}

impl Default for Flight {
    /// Opens on the approach to a town near the origin, moon ahead.
    fn default() -> Self {
        let yaw = 0.55f32;
        let near = (0..8)
            .flat_map(|reach: i32| (-reach..=reach).flat_map(move |cz| (-reach..=reach).map(move |cx| (reach, cx, cz))))
            .filter(|(reach, cx, cz)| cx.abs().max(cz.abs()) == *reach)
            .filter_map(|(_, cx, cz)| survey(cx, cz));
        // The approach must not start beside another town, or that one would be the target.
        let approach = |town: &Place| (town[0] - yaw.sin() * 640.0, town[2] - yaw.cos() * 640.0);
        let lonely = |town: &Place| {
            let (x, z) = approach(town);
            let (cx, cz) = chunk_of(x, z);
            (-3..=3).flat_map(|dz| (-3..=3).map(move |dx| (dx, dz))).filter_map(|(dx, dz)| survey(cx + dx, cz + dz)).all(|other| other == *town || (other[0] - x).hypot(other[2] - z) > 700.0)
        };
        // Highest ground on the way in; a good opening has no ridge between sleigh and town.
        let crest = |town: &Place| {
            let (x, z) = approach(town);
            (0..=16).fold(0.0f32, |top, step| {
                let (px, pz) = (x + yaw.sin() * step as f32 * 40.0, z + yaw.cos() * step as f32 * 40.0);
                let (cx, cz) = chunk_of(px, pz);
                top.max(ground(px, pz, survey(cx, cz)))
            })
        };
        let towns: Vec<Place> = near.collect();
        let open = towns.iter().find(|town| lonely(town) && crest(town) - town[1] < 70.0);
        let town = open.or_else(|| towns.iter().find(|town| lonely(town))).copied().unwrap_or([0.0; 3]);
        let (x, z) = approach(&town);
        Self {
            position: [x, crest(&town) + 70.0, z],
            yaw,
            pitch: 0.0,
            roll: 0.0,
            speed: 70.0,
            cooldown: 0.0,
            lives: 3,
            down: 0.0,
            shield: 0.0,
            over: false,
            left: NIGHT,
            surge: 0.0,
            skimming: false,
            heart: [town[0], town[2]],
            passed: HashSet::new(),
            gates: HashMap::new(),
            puffs: HashMap::new(),
            motes: Vec::new(),
            dice: 0x9E37_79B9,
            gifts: Vec::new(),
            surveyed: HashMap::new(),
            progress: HashMap::new(),
            dropped: 0,
            score: 0,
            combo: 0,
            delivered: 0,
            towns: 0,
        }
    }
}

impl Flight {
    fn site(&mut self, cx: i32, cz: i32) -> Option<Place> {
        *self.surveyed.entry((cx, cz)).or_insert_with(|| survey(cx, cz))
    }

    fn height(&mut self, x: f32, z: f32) -> f32 {
        let (cx, cz) = chunk_of(x, z);
        let place = self.site(cx, cz);
        ground(x, z, place)
    }

    fn done(&self, cx: i32, cz: i32) -> u8 {
        self.progress.get(&(cx, cz)).copied().unwrap_or(0)
    }

    fn forward(&self) -> [f32; 3] {
        [self.yaw.sin() * self.pitch.cos(), self.pitch.sin(), self.yaw.cos() * self.pitch.cos()]
    }

    /// Where a gift let go right now starts, and how fast. Gifts are tossed
    /// ahead of the sleigh, so they land in view rather than underneath it.
    fn release(&self) -> ([f32; 3], [f32; 3]) {
        let (forward, pace) = (self.forward(), self.speed * 1.5 + 25.0);
        ([self.position[0], self.position[1] - 2.0, self.position[2]], [forward[0] * pace, forward[1] * pace - 6.0, forward[2] * pace])
    }

    /// Where a gift let go right now would land. The last step is cut where it
    /// crosses the ground, so the spot glides instead of hopping from step to step.
    fn aim(&mut self) -> [f32; 3] {
        let (mut position, mut velocity) = self.release();
        let mut above = position[1] - self.height(position[0], position[2]);
        for _ in 0..720 {
            let before = position;
            fall(&mut position, &mut velocity, 1.0 / 60.0);
            let floor = self.height(position[0], position[2]);
            let below = floor - position[1];
            if below >= 0.0 {
                let part = (above / (above + below).max(0.001)).clamp(0.0, 1.0);
                let (x, z) = (before[0] + (position[0] - before[0]) * part, before[2] + (position[2] - before[2]) * part);
                return [x, self.height(x, z), z];
            }
            above = -below;
        }
        position
    }

    /// How close the flight path comes to the ground within the next second or so, 0 (clear) to 1.
    fn danger(&mut self) -> f32 {
        let forward = self.forward();
        let mut worst = 0.0f32;
        for step in 0..4 {
            let reach = self.speed * 0.4 * step as f32;
            let (floor, _) = self.surface_at(self.position[0] + forward[0] * reach, self.position[2] + forward[2] * reach);
            // A lake is safe to touch, so it is no danger; a river is narrow and its banks are not.
            if floor > 0.01 {
                worst = worst.max(1.0 - (self.position[1] + forward[1] * reach - floor) / 30.0);
            }
        }
        worst.clamp(0.0, 1.0)
    }

    /// How near the glass of the globe is, 0..1: its wall, or its top at the ceiling.
    fn glass(&self) -> f32 {
        let out = (self.position[0] - self.heart[0]).hypot(self.position[2] - self.heart[1]);
        smooth((out - (GLOBE - 700.0)) / 700.0).max(smooth((self.position[1] - (CEILING - 120.0)) / 120.0))
    }

    fn surface_at(&mut self, x: f32, z: f32) -> (f32, f32) {
        let (cx, cz) = chunk_of(x, z);
        let place = self.site(cx, cz);
        surface(x, z, place)
    }

    /// A random number in 0..1.
    fn die(&mut self) -> f32 {
        self.dice ^= self.dice << 13;
        self.dice ^= self.dice >> 17;
        self.dice ^= self.dice << 5;
        (self.dice >> 8) as f32 / 16_777_216.0
    }

    /// What the sleigh stirs up: a wake of spray when it skims water, snow dust
    /// or grass when it flies low over land, wisps when it is inside a cloud.
    fn stir(&mut self, dt: f32) {
        let ([x, y, z], forward, pace) = (self.position, self.forward(), self.speed);
        let right = [-self.yaw.cos(), 0.0, self.yaw.sin()];
        let (floor, water) = self.surface_at(x, z);
        let near = 1.0 - (y - floor) / 14.0;
        if near > 0.0 {
            let wet = floor <= 0.01 || water > 0.5;
            let (kind, rate) = if wet { (0.0, 340.0 * near * near) } else if thaw(x, z, floor) > 0.4 { (3.0, 70.0 * near) } else { (2.0, 150.0 * near) };
            for _ in 0..(rate * dt + self.die()) as u32 {
                let side = if self.die() < 0.5 { -1.0 } else { 1.0 };
                let out = side * (5.0 + self.die() * 14.0) * (1.0 + near);
                let up = 3.0 + self.die() * if wet { 15.0 } else { 6.0 };
                let along = pace * (0.2 + self.die() * 0.25);
                let mote = Mote {
                    position: [x + right[0] * side * 1.2 - forward[0] * 2.0, floor + 0.4, z + right[2] * side * 1.2 - forward[2] * 2.0],
                    velocity: [right[0] * out + forward[0] * along, up, right[2] * out + forward[2] * along],
                    age: 0.0,
                    life: 0.7 + self.die() * 0.9,
                    size: if wet { 0.5 + self.die() * 0.9 } else { 0.8 + self.die() * 1.6 },
                    kind,
                    floor,
                };
                self.motes.push(mote);
            }
        }
        let (cx, cz) = chunk_of(x, z);
        let mut inside = 0.0f32;
        for dz in -1..=1 {
            for dx in -1..=1 {
                let key = (cx + dx, cz + dz);
                for puff in self.puffs.entry(key).or_insert_with(|| puffs_of(key.0, key.1)).iter() {
                    let flat = ((puff[0] - x).powi(2) + (puff[2] - z).powi(2)) / (puff[3] * puff[3]);
                    inside = inside.max(1.0 - flat - ((puff[1] - y) / (puff[3] * 0.5)).powi(2));
                }
            }
        }
        if inside > 0.0 {
            for _ in 0..(110.0 * inside.min(0.6) * dt + self.die()) as u32 {
                let ahead = 15.0 + self.die() * 40.0;
                let spread = [self.die() - 0.5, self.die() - 0.5, self.die() - 0.5].map(|at| at * 34.0);
                let mote = Mote {
                    position: [x + forward[0] * ahead + spread[0], y + forward[1] * ahead + spread[1] * 0.6, z + forward[2] * ahead + spread[2]],
                    velocity: [forward[0] * pace * 0.15, 0.0, forward[2] * pace * 0.15],
                    age: 0.0,
                    life: 1.6 + self.die() * 1.4,
                    size: 7.0 + self.die() * 9.0,
                    kind: 1.0,
                    floor: 0.0,
                };
                self.motes.push(mote);
            }
        }
    }

    /// Move the spray for `dt` seconds. The sleigh's wake shoves aside whatever it passes through.
    fn drift(&mut self, dt: f32) {
        let (at, forward, push) = (self.position, self.forward(), self.speed / 70.0 * 60.0);
        self.motes.retain_mut(|mote| {
            mote.age += dt;
            let (fall, drag) = match mote.kind as u8 {
                0 => (16.0, 0.6),
                1 => (0.0, 1.2),
                2 => (2.5, 1.5),
                _ => (5.0, 1.2),
            };
            mote.velocity[1] -= fall * dt;
            let from: [f32; 3] = std::array::from_fn(|axis| mote.position[axis] - at[axis]);
            let along = from[0] * forward[0] + from[1] * forward[1] + from[2] * forward[2];
            let aside: [f32; 3] = std::array::from_fn(|axis| from[axis] - forward[axis] * along);
            let reach = (aside[0] * aside[0] + aside[1] * aside[1] + aside[2] * aside[2]).sqrt();
            let shove = if (-30.0..10.0).contains(&along) && reach < 12.0 { (1.0 - reach / 12.0) * push * dt / reach.max(0.1) } else { 0.0 };
            for axis in 0..3 {
                mote.velocity[axis] = (mote.velocity[axis] + aside[axis] * shove) * (1.0 - drag * dt);
                mote.position[axis] += mote.velocity[axis] * dt;
            }
            mote.age < mote.life && !(mote.kind == 0.0 && mote.position[1] < mote.floor)
        });
        let extra = self.motes.len().saturating_sub(MOTES);
        self.motes.drain(..extra);
    }

    /// Steer and move for `dt` seconds. Touching the ground is a crash: it costs
    /// a life and the combo, and the last life ends the run. Water forgives: the
    /// runners sink in a little and are lifted back out. Flying through a star ring gives a burst of speed.
    fn fly(&mut self, dt: f32, turn: f32, climb: f32, boost: bool, events: &mut Vec<f32>) {
        self.yaw += turn * dt;
        self.pitch += (climb * 0.5 - self.pitch) * (dt * 2.5).min(1.0);
        self.roll += (-turn * 0.6 - self.roll) * (dt * 4.0).min(1.0);
        self.surge = (self.surge - dt).max(0.0);
        let (pace, eager) = if self.surge > 0.0 { (240.0, 4.0) } else if boost { (155.0, 1.5) } else { (70.0, 1.5) };
        self.speed += (pace - self.speed) * (dt * eager).min(1.0);
        let forward = self.forward();
        for axis in 0..3 {
            self.position[axis] += forward[axis] * self.speed * dt;
        }
        self.position[1] = self.position[1].min(CEILING);
        // Near the glass the sleigh is turned back toward the middle of the globe.
        let (home_x, home_z) = (self.heart[0] - self.position[0], self.heart[1] - self.position[2]);
        let wall = smooth((home_x.hypot(home_z) - (GLOBE - 500.0)) / 500.0);
        if wall > 0.0 {
            let off = home_x.atan2(home_z) - self.yaw;
            self.yaw += off.sin().atan2(off.cos()).clamp(-1.0, 1.0) * wall * 2.5 * dt;
        }
        self.shield = (self.shield - dt).max(0.0);
        let [x, y, z] = self.position;
        let (cx, cz) = chunk_of(x, z);
        for dz in -1..=1 {
            for dx in -1..=1 {
                let key = (cx + dx, cz + dz);
                let gate = *self.gates.entry(key).or_insert_with(|| gate_of(key.0, key.1));
                let Some(ring) = gate.filter(|_| !self.passed.contains(&key)) else { continue };
                if (ring[0] - x).powi(2) + (ring[1] - y).powi(2) + (ring[2] - z).powi(2) < GATE * GATE {
                    self.passed.insert(key);
                    self.surge = 2.5;
                    self.score += 50;
                    events.extend([7.0, ring[0], ring[1], ring[2], 50.0]);
                }
            }
        }
        let (floor, water) = self.surface_at(x, z);
        if y > floor + 4.0 {
            self.skimming = false;
        }
        // Protected after a respawn, and carried clear of the ground during a sonic boom.
        if self.shield > 0.0 || self.surge > 0.0 {
            let ahead = self.height(x + forward[0] * 45.0, z + forward[2] * 45.0);
            let safe = floor.max(ahead) + 12.0;
            if y < safe {
                self.position[1] += (safe - y) * (dt * 6.0).min(1.0);
            }
        } else if y < floor + 1.5 && (floor <= 0.01 || water > 0.5) {
            // Water gives: the runners sink in a little, it drags, and it lifts the sleigh back out.
            self.position[1] = (y + (floor + 1.5 - y) * (dt * 4.0).min(1.0)).max(floor + 0.5);
            self.pitch += (0.06 - self.pitch).max(0.0) * (dt * 5.0).min(1.0);
            self.speed -= self.speed * 0.8 * dt;
            if !self.skimming {
                events.extend([8.0, x, floor, z, 0.0]);
            }
            self.skimming = true;
        } else if y < floor + 1.5 {
            self.combo = 0;
            self.lives -= 1;
            events.extend([4.0, x, floor, z, self.lives as f32]);
            if self.lives == 0 {
                self.over = true;
                events.extend([5.0, x, floor, z, self.score as f32]);
            } else {
                self.down = 1.6;
            }
        }
    }

    /// Back in the air above the crash, turned toward the next ring and clear of the ground ahead.
    fn respawn(&mut self) {
        let [x, _, z] = self.position;
        if let Some(ring) = self.target() {
            self.yaw = (ring[0] - x).atan2(ring[2] - z);
        }
        let (sin, cos) = self.yaw.sin_cos();
        let mut floor = 0.0f32;
        for step in 0..8 {
            floor = floor.max(self.height(x + sin * step as f32 * 50.0, z + cos * step as f32 * 50.0));
        }
        self.position[1] = (floor + 60.0).min(CEILING);
        (self.pitch, self.roll, self.speed, self.shield) = (0.0, 0.0, 70.0, 3.0);
    }

    /// The ring to hit next: that of the nearest town with rings left, as `[x, y, z, index]`.
    /// A town counts as up to twice as far when it lies behind the sleigh.
    /// A town already begun counts as much nearer, so it is finished first.
    fn target(&mut self) -> Option<[f32; 4]> {
        let (cx, cz) = chunk_of(self.position[0], self.position[2]);
        let mut best: Option<(f32, [f32; 4])> = None;
        for dz in -6..=6 {
            for dx in -6..=6 {
                let (kx, kz) = (cx + dx, cz + dz);
                let done = self.done(kx, kz);
                let heart = self.heart;
                // Only towns well inside the glass can be reached.
                let Some(place) = self.site(kx, kz).filter(|place| done < 3 && (place[0] - heart[0]).hypot(place[2] - heart[1]) < GLOBE - 600.0) else { continue };
                // Towns ahead are preferred over ones just flown past.
                let (away_x, away_z) = (place[0] - self.position[0], place[2] - self.position[2]);
                let facing = (away_x * self.yaw.sin() + away_z * self.yaw.cos()) / away_x.hypot(away_z).max(1.0);
                let started = if done > 0 { 0.3 } else { 1.0 };
                let distance = away_x.hypot(away_z) * (1.6 - 0.6 * facing) * started;
                if best.is_none_or(|(nearest, _)| distance < nearest) {
                    let ring = rings(kx, kz, place)[done as usize];
                    best = Some((distance, [ring[0], ring[1], ring[2], done as f32]));
                }
            }
        }
        best.map(|(_, found)| found)
    }

    /// A gift reached the ground: `[kind, x, y, z, points]`, kind 1 ring hit,
    /// 2 miss, 3 town complete (4 and 5 are crashes, see `frame`). A hit only counts on the town's next ring.
    fn land(&mut self, at: [f32; 3], events: &mut Vec<f32>) {
        let (cx, cz) = chunk_of(at[0], at[2]);
        let done = self.done(cx, cz);
        let target = self.site(cx, cz).filter(|_| done < 3).map(|place| rings(cx, cz, place)[done as usize]);
        if target.is_some_and(|ring| (ring[0] - at[0]).hypot(ring[2] - at[2]) < RING_RADIUS) {
            self.combo += 1;
            self.delivered += 1;
            self.score += 100 * self.combo;
            self.progress.insert((cx, cz), done + 1);
            events.extend([1.0, at[0], at[1], at[2], (100 * self.combo) as f32]);
            if done == 2 {
                self.towns += 1;
                self.score += 500;
                events.extend([3.0, at[0], at[1], at[2], 500.0]);
            }
        } else {
            self.combo = 0;
            events.extend([2.0, at[0], at[1], at[2], 0.0]);
        }
    }
}

#[voo::store]
impl Flight {
    /// Constants the renderer needs: `[moon_x, moon_y, moon_z, chunk_size, ring_radius]`,
    /// the moon as a unit direction.
    #[voo::action]
    pub fn world(&mut self) -> voo::Buffer<f32> {
        let toward = moon();
        vec![toward[0], toward[1], toward[2], CHUNK, RING_RADIUS].into()
    }

    /// A 256 x 256 RGBA noise tile that repeats seamlessly, used by every shader
    /// (clouds, aurora, snow detail). R and A are broad, G is medium, B is fine.
    #[voo::action]
    pub fn noise_texture(&mut self) -> voo::Buffer<u8> {
        const SIZE: usize = 256;
        let layer = |u: f32, v: f32, period: i32, salt: u32, octaves: u32| {
            let (mut sum, mut weight, mut cells) = (0.0, 0.5, period);
            for octave in 0..octaves {
                sum += tiled(u * cells as f32, v * cells as f32, salt + octave, cells) * weight;
                weight *= 0.5;
                cells *= 2;
            }
            (((sum / (1.0 - weight * 2.0) - 0.5) * 1.9 + 0.5).clamp(0.0, 1.0) * 255.0) as u8
        };
        let mut out = Vec::with_capacity(SIZE * SIZE * 4);
        for row in 0..SIZE {
            for column in 0..SIZE {
                let (u, v) = (column as f32 / SIZE as f32, row as f32 / SIZE as f32);
                out.extend([layer(u, v, 4, 200, 5), layer(u, v, 8, 220, 4), layer(u, v, 32, 240, 3), layer(u, v, 3, 260, 5)]);
            }
        }
        out.into()
    }

    /// One chunk of land at `cells` x `cells` resolution, as a grid of
    /// `(cells + 3)` x `(cells + 3)` vertices, rows along z. Each vertex is
    /// `(x, y, z, normal_x, normal_y, normal_z, town_light, moonlight, river, thaw)`,
    /// the last four 0..1. The
    /// outermost ring of vertices is a skirt: it repeats the chunk edge, lowered,
    /// to hide seams between chunks of different resolution.
    #[voo::action]
    pub fn terrain(&mut self, cx: i32, cz: i32, cells: u32) -> voo::Buffer<f32> {
        let cells = cells.clamp(4, 128) as i32;
        let (side, step) = (cells + 3, CHUNK / cells as f32);
        let (ox, oz) = (cx as f32 * CHUNK, cz as f32 * CHUNK);
        let place = self.site(cx, cz);
        let homes = place.map(|place| houses(cx, cz, place)).unwrap_or_default();

        // Heights one cell past every edge, so normals match across chunks.
        let heights: Vec<(f32, f32)> = (0..side * side).map(|index| surface(ox + (index % side - 1) as f32 * step, oz + (index / side - 1) as f32 * step, place)).collect();
        let high = |row: i32, column: i32| heights[((row + 1) * side + column + 1) as usize].0;

        // Moon shadows are soft, so the finest chunks sample them every other vertex.
        let stride = (cells / 32).max(1);
        let lattice = cells / stride + 1;
        let shade: Vec<f32> = (0..lattice * lattice).map(|index| moonlight(ox + (index % lattice * stride) as f32 * step, oz + (index / lattice * stride) as f32 * step)).collect();
        let lit = |row: i32, column: i32| {
            let (fr, fc) = (row as f32 / stride as f32, column as f32 / stride as f32);
            let (r, c) = ((fr as i32).min(lattice - 2), (fc as i32).min(lattice - 2));
            let at = |r: i32, c: i32| shade[(r * lattice + c) as usize];
            let (tr, tc) = (fr - r as f32, fc - c as f32);
            (at(r, c) * (1.0 - tc) + at(r, c + 1) * tc) * (1.0 - tr) + (at(r + 1, c) * (1.0 - tc) + at(r + 1, c + 1) * tc) * tr
        };

        let mut out = Vec::with_capacity((side * side * 10) as usize);
        for edge_row in -1..=cells + 1 {
            for edge_column in -1..=cells + 1 {
                let (row, column) = (edge_row.clamp(0, cells), edge_column.clamp(0, cells));
                let (x, z) = (ox + column as f32 * step, oz + row as f32 * step);
                let skirt = if row != edge_row || column != edge_column { step * 2.0 } else { 0.0 };
                let slope = [high(row, column - 1) - high(row, column + 1), 2.0 * step, high(row - 1, column) - high(row + 1, column)];
                let length = (slope[0] * slope[0] + slope[1] * slope[1] + slope[2] * slope[2]).sqrt();
                // Window light pools around each house and glows faintly over the whole town.
                let warm = place.map_or(0.0, |town| {
                    let away = (town[0] - x).hypot(town[2] - z);
                    if away > 125.0 {
                        return 0.0;
                    }
                    let pool = homes.iter().map(|home| (-((home[0] - x).powi(2) + (home[2] - z).powi(2)) / 110.0).exp()).fold(0.0, f32::max);
                    (0.3 * smooth(1.0 - away / 125.0) + 0.75 * pool).min(1.0)
                });
                out.extend([x, high(row, column) - skirt, z, slope[0] / length, slope[1] / length, slope[2] / length, warm, lit(row, column), heights[((row + 1) * side + column + 1) as usize].1, thaw(x, z, high(row, column))]);
            }
        }
        out.into()
    }

    /// The conifers of a chunk, in patches of forest: `(x, y, z, size, town_light, thaw)` each.
    #[voo::action]
    pub fn forest(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        let place = self.site(cx, cz);
        let mut out = Vec::new();
        for index in 0..420 {
            let x = (cx as f32 + unit(cx, cz, 1000 + index)) * CHUNK;
            let z = (cz as f32 + unit(cx, cz, 1500 + index)) * CHUNK;
            let from_town = place.map_or(f32::MAX, |town| (town[0] - x).hypot(town[2] - z));
            let grove = fbm(x * 0.0045, z * 0.0045, 70, 3) + if from_town < 130.0 { 0.08 } else { 0.0 };
            if grove < 0.5 || from_town < 62.0 {
                continue;
            }
            let (y, river) = surface(x, z, place);
            if river < 0.2 && y > 1.5 && y < 300.0 && (ground(x + 4.0, z, place) - y).hypot(ground(x, z + 4.0, place) - y) < 4.2 {
                out.extend([x, y - 0.3, z, 2.2 + unit(cx, cz, 2000 + index) * 2.6, smooth(1.0 - from_town / 125.0) * 0.5, thaw(x, z, y)]);
            }
        }
        out.into()
    }

    /// Where streams tumble down steep ground in a chunk, for spray:
    /// `(x, y, z, drop)` each, `drop` the fall in metres across 12 m of ground.
    #[voo::action]
    pub fn falls(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        let place = self.site(cx, cz);
        let step = CHUNK / 20.0;
        let mut out = Vec::new();
        for index in 0..400 {
            let x = cx as f32 * CHUNK + ((index % 20) as f32 + 0.5) * step;
            let z = cz as f32 * CHUNK + ((index / 20) as f32 + 0.5) * step;
            let (y, river) = surface(x, z, place);
            if river < 0.7 || out.len() >= 48 {
                continue;
            }
            let drop = (ground(x + 6.0, z, place) - ground(x - 6.0, z, place)).hypot(ground(x, z + 6.0, place) - ground(x, z - 6.0, place));
            if drop > 3.5 {
                out.extend([x, y, z, drop]);
            }
        }
        out.into()
    }

    /// Cloud puffs drifting over a chunk, gathered into banks: `(x, y, z, radius)`
    /// each. They float above the land, so peaks rise through the banks.
    #[voo::action]
    pub fn clouds(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        puffs_of(cx, cz).concat().into()
    }

    /// The star ring of a chunk: `[0]` if there is none, otherwise
    /// `[1, x, y, z, passed]`. Flying through its middle is a sonic boom.
    #[voo::action]
    pub fn gate(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        let gate = *self.gates.entry((cx, cz)).or_insert_with(|| gate_of(cx, cz));
        match gate {
            Some([x, y, z]) => vec![1.0, x, y, z, self.passed.contains(&(cx, cz)) as u8 as f32],
            None => vec![0.0],
        }
        .into()
    }

    /// Tufts of grass where the snow is thin or gone: `(x, y, z, size)` each.
    #[voo::action]
    pub fn grass(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        let place = self.site(cx, cz);
        let mut out = Vec::new();
        for index in 0..6000 {
            let x = (cx as f32 + unit(cx, cz, 5000 + index)) * CHUNK;
            let z = (cz as f32 + unit(cx, cz, 11000 + index)) * CHUNK;
            if thaw(x, z, 0.0) < 0.3 || place.is_some_and(|town| (town[0] - x).hypot(town[2] - z) < 95.0) {
                continue;
            }
            let (y, water) = surface(x, z, place);
            if water < 0.2 && y > 0.5 && thaw(x, z, y) > 0.3 && out.len() < 10_000 {
                out.extend([x, y, z, 0.7 + unit(cx, cz, 17000 + index) * 0.9]);
            }
        }
        out.into()
    }

    /// Everything the sleigh has stirred up, moved by `frame`:
    /// `(x, y, z, size, kind, fade)` each. Kinds: 0 water spray, 1 cloud wisp,
    /// 2 snow dust, 3 grass. `fade` is 0..1.
    #[voo::action]
    pub fn spray(&mut self) -> voo::Buffer<f32> {
        let mut out = Vec::with_capacity(self.motes.len() * 6);
        for mote in &self.motes {
            let fade = (1.0 - mote.age / mote.life) * (mote.age * 6.0).min(1.0);
            out.extend([mote.position[0], mote.position[1], mote.position[2], mote.size, mote.kind, fade]);
        }
        out.into()
    }

    /// The town of a chunk: `[0]` if there is none, otherwise
    /// `[1, x, y, z, tree_size, progress, 3 x ring (x, y, z),
    ///   house_count, (x, y, z, turn, size)..., light_count, (x, y, z, kind)...]`.
    /// `x, y, z` is the square, where a great tree of `tree_size` stands.
    /// Light kinds: 0 window glow, 1 street lamp, 2 to 5 fairy lights, 6 the star.
    #[voo::action]
    pub fn town(&mut self, cx: i32, cz: i32) -> voo::Buffer<f32> {
        let Some(place) = self.site(cx, cz) else { return vec![0.0].into() };
        let [x, level, z] = place;
        let mut out = vec![1.0, x, level, z, 7.5, self.done(cx, cz) as f32];
        for ring in rings(cx, cz, place) {
            out.extend(ring);
        }
        let homes = houses(cx, cz, place);
        out.push(homes.len() as f32);
        let mut lights = Vec::new();
        for home in &homes {
            out.extend(home);
            lights.extend([home[0], home[1] + 3.4 * home[4], home[2], 0.0]);
        }
        for index in 0..18 {
            let angle = (index as f32 + unit(cx, cz, 4000 + index) * 0.5) / 18.0 * TAU;
            let (lx, lz) = (x + angle.cos() * 54.0, z + angle.sin() * 54.0);
            lights.extend([lx, ground(lx, lz, Some(place)) + 4.0, lz, 1.0]);
        }
        for index in 0..48 {
            let up = index as f32 / 48.0;
            let (angle, reach) = (up * TAU * 5.0, 6.6 * (1.0 - up) + 0.4);
            lights.extend([x + angle.cos() * reach, level + 1.5 + up * 18.5, z + angle.sin() * reach, (2 + index % 4) as f32]);
        }
        lights.extend([x, level + 21.6, z, 6.0]);
        out.push((lights.len() / 4) as f32);
        out.append(&mut lights);
        out.into()
    }

    /// Fly for `dt` seconds. `turn` and `climb` are in -1..1. Returns
    /// `[x, y, z, yaw, pitch, roll, speed,
    ///   has_target, ring_x, ring_y, ring_z, ring_index,
    ///   aim_x, aim_y, aim_z, snowfall, danger, down, shield, night, surge, glass,
    ///   gift_count, (x, y, z, color)..., event_count, (kind, x, y, z, points)...]`.
    /// The target is the next ring of the nearest unfinished town; the aim is
    /// where a gift dropped this instant would land. `snowfall` (0..1) is how
    /// hard it snows here, `danger` (0..1) how close the ground ahead is, `down`
    /// is above zero while the sleigh is wrecked (or the run is over), and
    /// `shield` counts down the seconds of protection after a respawn.
    /// `night` runs from 0 (deep night) to 1 (sunrise, which ends the run; the
    /// sleigh then sails on by itself). A `dt` of zero holds everything still.
    /// `surge` fades from 1 to 0 after a star ring. `glass` (0..1) is how near
    /// the wall or top of the snow globe is; the wall turns the sleigh back.
    /// Event kinds: 1 ring hit, 2 miss, 3 town complete, 4 crash (points = lives
    /// left), 5 last sleigh lost, 6 sunrise (points = final score for both),
    /// 7 star ring (at the ring), 8 touched water.
    #[voo::action]
    pub fn frame(&mut self, dt: f32, turn: f32, climb: f32, boost: bool) -> voo::Buffer<f32> {
        let dt = if dt > 0.0 { dt.clamp(0.001, 0.05) } else { 0.0 };
        self.cooldown = (self.cooldown - dt).max(0.0);
        let mut events = Vec::new();
        if !self.over {
            self.left -= dt;
            if self.left <= 0.0 {
                (self.left, self.over, self.down) = (0.0, true, 0.0);
                events.extend([6.0, self.position[0], self.position[1], self.position[2], self.score as f32]);
            }
        }
        if self.down > 0.0 {
            self.down -= dt;
            if self.down <= 0.0 {
                self.down = 0.0;
                self.respawn();
            }
        } else if !self.over {
            self.fly(dt, turn.clamp(-1.0, 1.0), climb.clamp(-1.0, 1.0), boost, &mut events);
        } else if self.lives > 0 {
            // Sunrise: the sleigh sails on by itself, kept clear of the ground.
            self.shield = 1.0;
            self.fly(dt, 0.0, 0.12, false, &mut Vec::new());
        }

        if dt > 0.0 {
            if self.down <= 0.0 && self.lives > 0 {
                self.stir(dt);
            }
            self.drift(dt);
        }

        for mut gift in std::mem::take(&mut self.gifts) {
            fall(&mut gift.position, &mut gift.velocity, dt);
            let floor = self.height(gift.position[0], gift.position[2]);
            if gift.position[1] <= floor {
                self.land([gift.position[0], floor, gift.position[2]], &mut events);
            } else {
                self.gifts.push(gift);
            }
        }

        let [x, y, z] = self.position;
        let mut out = vec![x, y, z, self.yaw, self.pitch, self.roll, self.speed];
        match self.target() {
            Some(ring) => out.extend([1.0, ring[0], ring[1], ring[2], ring[3]]),
            None => out.extend([0.0; 5]),
        }
        out.extend(self.aim());
        out.extend([snowfall(x, y, z), self.danger(), if self.lives == 0 { 1.0 } else { self.down }, self.shield, 1.0 - self.left / NIGHT, self.surge / 2.5, self.glass()]);
        out.push(self.gifts.len() as f32);
        for gift in &self.gifts {
            out.extend([gift.position[0], gift.position[1], gift.position[2], gift.color]);
        }
        out.push((events.len() / 5) as f32);
        out.append(&mut events);
        out.into()
    }

    /// Choose the world: every seed is a different land. Starts a fresh run in it.
    #[voo::action]
    pub fn set_seed(&mut self, seed: u32) {
        SEED.store(seed, Ordering::Relaxed);
        *self = Self::default();
    }

    /// Start a new run in the same world.
    #[voo::action]
    pub fn restart(&mut self) {
        let surveyed = std::mem::take(&mut self.surveyed);
        *self = Self { surveyed, ..Self::default() };
    }

    #[voo::action]
    pub fn drop_gift(&mut self) {
        if self.cooldown > 0.0 || self.down > 0.0 || self.over {
            return;
        }
        let (position, velocity) = self.release();
        self.gifts.push(Gift { position, velocity, color: (self.dropped % 5) as f32 });
        self.dropped += 1;
        self.cooldown = 0.25;
    }

    #[voo::snapshot]
    pub fn snapshot(&self) -> FlightSnapshot {
        FlightSnapshot { score: self.score, lives: self.lives, over: self.over, left: self.left.ceil() as u32, combo: self.combo, delivered: self.delivered, towns: self.towns }
    }
}
