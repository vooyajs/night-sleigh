import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createFlightStore } from "./Flight.rs";
import { createScene } from "./scene.js";

const idle = () => () => {};
const PRAISE = { 1: "Delivered", 2: "Missed", 3: "Town complete", 4: "Sleigh down" };

export function App() {
  const canvas = useRef(null), marker = useRef(null), scene = useRef(null);
  const [store, setStore] = useState(null);
  const [status, setStatus] = useState({ ready: false, ring: -1 });
  const [toast, setToast] = useState(null);
  const state = useSyncExternalStore(store?.subscribe ?? idle, () => store?.getSnapshot());

  useEffect(() => {
    let active = true, created;
    createFlightStore().then((value) => { created = value; if (active) setStore(value); else value.dispose(); });
    return () => { active = false; created?.dispose(); };
  }, []);
  useEffect(() => {
    if (!store) return undefined;
    scene.current = createScene(canvas.current, store, { marker: marker.current, onStatus: setStatus, onEvent: (event) => event.kind < 5 && setToast(event) });
    return scene.current.dispose;
  }, [store]);

  const combo = state?.combo ?? 0;
  return (
    <main>
      <canvas ref={canvas} />
      <header className="hud score">
        <div><small>Score</small><b>{(state?.score ?? 0).toLocaleString("en")}</b></div>
        <div className={combo > 1 ? "hot" : ""}><small>Combo</small><b>×{combo}</b></div>
        <div><small>Gifts</small><b>{state?.delivered ?? 0}</b></div>
        <div><small>Towns</small><b>{state?.towns ?? 0}</b></div>
        <div><small>Sleighs</small><b className="lives">{"♥".repeat(state?.lives ?? 3) || "–"}</b></div>
      </header>
      <div className="marker" ref={marker} hidden>
        <i />
        <span className="pips">{[0, 1, 2].map((ring) => <u key={ring} className={ring < status.ring ? "done" : ring === status.ring ? "next" : ""} />)}</span>
        <span />
      </div>
      {status.ready && status.lock && !state?.over && <div className="cue">Drop now · <kbd>Space</kbd></div>}
      {status.danger > 0.45 && <div className="cue warn">Pull up · <kbd>W</kbd></div>}
      {toast && (
        <div key={toast.id} className={`toast kind${toast.kind}`}>
          {PRAISE[toast.kind]}{toast.kind !== 4 && toast.points > 0 && <b>+{toast.points}</b>}
        </div>
      )}
      {state?.over && (
        <div className="over">
          <h1>The night is over</h1>
          <p>{state.score.toLocaleString("en")} points · {state.delivered} gifts · {state.towns} towns</p>
          <button onClick={() => scene.current?.restart()}>Fly again · R</button>
        </div>
      )}
      <footer className="hud keys">
        <span><kbd>A</kbd><kbd>D</kbd> turn</span>
        <span><kbd>W</kbd><kbd>S</kbd> climb · dive</span>
        <span><kbd>Shift</kbd> boost</span>
        <span><kbd>Space</kbd> drop a gift into the golden ring</span>
        <span className="dim">{Math.round(status.speed ?? 0)} m/s · {Math.round(status.altitude ?? 0)} m · {Math.round(status.fps ?? 0)} fps · Rust {(status.cost ?? 0).toFixed(2)} ms</span>
      </footer>
      <div className={`veil ${status.ready ? "gone" : ""}`}><h1>Night Sleigh</h1><p>Waking the reindeer…</p></div>
    </main>
  );
}
