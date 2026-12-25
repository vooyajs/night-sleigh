# Night Sleigh

A small 3D flight game built to show Vooya (the `vooyajs/vooya` repository): fly a sleigh over moonlit mountains and drop gifts into the glowing rings of each town.

![Night Sleigh](preview.jpg)

The whole world is one Rust file, `src/Flight.rs`, imported into a React app as a Vooya Store and compiled to WebAssembly by the Vite plugin: terrain, moon shadows, rivers, forests, towns, clouds, flight, gift ballistics, crashes and scoring. `three.js` only draws the typed arrays that Rust returns (`voo::Buffer<f32>` becomes a `Float32Array`).

## Play

| Key | Action |
| --- | --- |
| `A` `D` | turn |
| `W` `S` | climb, dive |
| `Shift` | boost |
| `Space` | drop a gift |
| `R` | fly again after the run ends |

Each town has three rings, hit in order; the golden one is next. Consecutive hits build a combo. Touching the ground costs one of three sleighs.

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
- `src/audio.js`: synthesised wind, bells and fireworks.
- `src/App.jsx`: menu, HUD and the result card.
