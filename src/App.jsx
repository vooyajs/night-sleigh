import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createFlightStore } from "./Flight.rs";
import { createScene } from "./scene.js";

const idle = () => () => {};
const PRAISE = { 1: "Delivered", 2: "Missed", 3: "Town complete", 4: "Sleigh down", 7: "Sonic boom" };
const REPO = "vooyajs/vooya", SOURCE = "vooyajs/night-sleigh";
const github = (path) => `https://github.com/${path}`;
// Everyone flies the same land each day; ?seed= picks another.
const TODAY = new Date().toISOString().slice(0, 10);
const SEED = Number(new URLSearchParams(location.search).get("seed")) || Number(TODAY.replaceAll("-", ""));
const TOUCH = matchMedia("(pointer: coarse)").matches;
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** The end-of-run picture: the view at that moment with the result written on it. */
async function drawCard(shot, state) {
  const image = new Image();
  image.src = shot;
  await image.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: 1200, height: 630 }), pen = canvas.getContext("2d");
  const scale = Math.max(1200 / image.width, 630 / image.height);
  pen.drawImage(image, (1200 - image.width * scale) / 2, (630 - image.height * scale) / 2, image.width * scale, image.height * scale);
  const shade = pen.createLinearGradient(0, 300, 0, 630);
  shade.addColorStop(0, "rgba(5,10,28,0)");
  shade.addColorStop(1, "rgba(5,10,28,0.9)");
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 1200, 630);
  pen.fillStyle = "#ffd58a";
  pen.font = "italic 64px Georgia, serif";
  pen.fillText("Night Sleigh", 56, 500);
  pen.font = "500 44px Georgia, serif";
  pen.fillText(`${state.score.toLocaleString("en")} points`, 56, 562);
  pen.fillStyle = "#eef3ff";
  pen.font = "22px system-ui, sans-serif";
  pen.fillText(`${state.delivered} gifts · ${state.towns} towns · world ${SEED}`, 56, 600);
  pen.textAlign = "right";
  pen.fillText("The whole world is one Rust file · built with Vooya", 1144, 600);
  return canvas.toDataURL("image/jpeg", 0.9);
}

export function App() {
  const canvas = useRef(null), marker = useRef(null), scene = useRef(null);
  const [store, setStore] = useState(null);
  const [status, setStatus] = useState({ ready: false, ring: -1 });
  const [toast, setToast] = useState(null);
  const [phase, setPhase] = useState("menu"); // menu, then enter (the camera dives into the globe), then play
  const [mist, setMist] = useState(false);
  const playing = phase === "play";
  const [muted, setMuted] = useState(false);
  const [stars, setStars] = useState(null);
  const [card, setCard] = useState(null);
  const [copied, setCopied] = useState(false);
  const state = useSyncExternalStore(store?.subscribe ?? idle, () => store?.getSnapshot());

  useEffect(() => {
    let active = true, created;
    createFlightStore().then((value) => { created = value; value.set_seed(SEED); if (active) setStore(value); else value.dispose(); });
    fetch(["https:", "", ["api", "github", "com"].join("."), "repos", REPO].join("/")).then((reply) => reply.json()).then((repo) => active && setStars(repo.stargazers_count ?? null)).catch(() => {});
    return () => { active = false; created?.dispose(); };
  }, []);
  useEffect(() => {
    if (!store) return undefined;
    scene.current = createScene(canvas.current, store, { marker: marker.current, onStatus: setStatus, onEvent: (event) => PRAISE[event.kind] && setToast(event) });
    return scene.current.dispose;
  }, [store]);

  // When the run ends, wait for the fireworks, then take the picture for the card.
  const over = state?.over ?? false;
  useEffect(() => {
    if (!over) return void setCard(null);
    const timer = setTimeout(() => drawCard(scene.current.capture(), store.getSnapshot()).then(setCard), 1400);
    return () => clearTimeout(timer);
  }, [over, store]);

  const fly = () => { scene.current.start(1100); setPhase("enter"); setMist(true); setTimeout(() => setPhase("play"), 1100); };
  const copy = () => navigator.clipboard.writeText(`${location.origin}${location.pathname}?seed=${SEED}`).then(() => setCopied(true));
  const combo = state?.combo ?? 0, left = state?.left ?? 180;
  return (
    <main>
      <canvas ref={canvas} />
      {playing && (
        <header className="hud score">
          <div><small>Score</small><b>{(state?.score ?? 0).toLocaleString("en")}</b></div>
          <div className={combo > 1 ? "hot" : ""}><small>Combo</small><b>×{combo}</b></div>
          <div><small>Towns</small><b>{state?.towns ?? 0}</b></div>
          <div className={left <= 20 ? "hot" : ""}><small>Sunrise in</small><b>{clock(left)}</b></div>
          <div><small>Sleighs</small><b className="lives">{"♥".repeat(state?.lives ?? 3) || "–"}</b></div>
        </header>
      )}
      <div className="marker" ref={marker} hidden>
        <i />
        <span className="pips">{[0, 1, 2].map((ring) => <u key={ring} className={ring < status.ring ? "done" : ring === status.ring ? "next" : ""} />)}</span>
        <span />
      </div>
      {playing && status.lock && !over && <div className="cue">Drop now{!TOUCH && <> · <kbd>Space</kbd></>}</div>}
      {playing && status.danger > 0.45 && <div className="cue warn">Pull up</div>}
      {playing && !over && status.glass > 0.35 && status.danger <= 0.45 && <div className="cue frost">The glass of the globe</div>}
      {toast && playing && (
        <div key={toast.id} className={`toast kind${toast.kind}`}>
          {PRAISE[toast.kind]}{toast.kind !== 4 && toast.points > 0 && <b>+{toast.points}</b>}
        </div>
      )}
      {over && (
        <div className="over">
          <h1>{state.lives > 0 ? "Sunrise" : "The night is over"}</h1>
          <p>{state.score.toLocaleString("en")} points · {state.delivered} gifts · {state.towns} towns</p>
          {card && <img src={card} alt="Your night" />}
          <nav>
            <button onClick={() => { scene.current.restart(); setCopied(false); }}>Fly again</button>
            {card && <a className="ghost" href={card} download={`night-sleigh-${SEED}.jpg`}>Save card</a>}
            <button className="ghost" onClick={copy}>{copied ? "Link copied" : "Copy today's link"}</button>
          </nav>
        </div>
      )}
      {playing && (
        <footer className="hud keys">
          <span><kbd>A</kbd><kbd>D</kbd> turn</span>
          <span><kbd>W</kbd><kbd>S</kbd> climb · dive</span>
          <span><kbd>Shift</kbd> boost</span>
          <span><kbd>Space</kbd> drop a gift into the golden ring</span>
          <span className="dim">{Math.round(status.speed ?? 0)} m/s · {Math.round(status.fps ?? 0)} fps · Rust {(status.cost ?? 0).toFixed(2)} ms</span>
        </footer>
      )}
      {playing && <button className="mute" onClick={() => setMuted(scene.current.mute())}>{muted ? "Sound off" : "Sound on"}</button>}
      {!playing && (
        <div className={`menu ${status.ready ? "ready" : ""} ${phase}`}>
          <header>
            <h1>Night Sleigh</h1>
            <p>Three minutes until sunrise. Three rings in every town.</p>
          </header>
          <footer>
            <button className="fly" disabled={!status.ready} onClick={fly}>{status.ready ? "Fly" : "Waking the reindeer…"}</button>
            {TOUCH
              ? <div className="hints"><span>Tilt to steer</span><span>Tap to drop a gift</span><span>Hold to boost</span></div>
              : <div className="hints"><span><kbd>A</kbd><kbd>D</kbd>turn</span><span><kbd>W</kbd><kbd>S</kbd>climb · dive</span><span><kbd>Shift</kbd>boost</span><span><kbd>Space</kbd>drop a gift</span></div>}
            <nav>
              <a className="chip" href={github(REPO)} target="_blank" rel="noreferrer"><b>★ {stars ?? "Star"}</b>Vooya on GitHub</a>
              <a className="chip" href={github([SOURCE, "blob", "main", "src", "Flight.rs"].join("/"))} target="_blank" rel="noreferrer">This whole world is one Rust file<b>read it →</b></a>
            </nav>
            <small>World {SEED} · everyone flies the same land today</small>
          </footer>
        </div>
      )}
      {mist && <div className="mist" onAnimationEnd={() => setMist(false)} />}
    </main>
  );
}
