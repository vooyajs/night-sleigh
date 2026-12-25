# Night Sleigh

A small 3D flight game built to show Vooya (the `vooyajs/vooya` repository): fly a sleigh over moonlit mountains and drop gifts into the glowing rings of each town.

![Night Sleigh](preview.jpg)

The whole world is one Rust file, `src/Flight.rs`, imported into a React app as a Vooya Store and compiled to WebAssembly by the Vite plugin: terrain, moon shadows, rivers, lakes, forests, meadows, towns, clouds, flight, gift ballistics, crashes, scoring, and the spray particles the sleigh kicks up. `three.js` only draws the typed arrays that Rust returns (`voo::Buffer<f32>` becomes a `Float32Array`).

## Play

| Key | Action |
| --- | --- |
| `A` `D` | turn |
| `W` `S` | climb, dive |
| `Shift` | boost |
| `Space` | drop a gift |
| `R` | fly again after the run ends |

Each town has three rings, hit in order; the golden one is next. Consecutive hits build a combo. Touching the ground costs one of three sleighs.

Water is safe: skim a lake or river and the sleigh throws up spray. Fly through a swirl of wind for a sonic boom, a burst of speed and 50 points. Rivers step down in pools and short falls to the lakes.

The world is the inside of a snow globe: its glass turns the sleigh back at the edge. Fly low over a meadow and the grass bends in your wake.

A run lasts three minutes, from deep night to sunrise. Everyone flies the same land each day; `?seed=` picks another.

On a phone: tilt to steer, tap to drop a gift, hold to boost.

![Sunrise](preview-dawn.jpg)

## Run

Needs Node, a Rust toolchain with the `wasm32-unknown-unknown` target, and `wasm-bindgen-cli`.

```bash
npm install
npm run dev
```

## Layout

- `src/Flight.rs`: the world and its rules. Buffer layouts are documented above each action.
- `src/scene.js`: chunk streaming, camera, effects.
- `src/shaders.js`: every material.
- `src/sleigh.js`: the sleigh and reindeer, modelled from primitives.
- `src/globe.js`: the snow globe on the menu, a small scene of its own.
- `src/audio.js`: synthesised wind, bells and fireworks.
- `src/App.jsx`: menu, HUD and the result card.
