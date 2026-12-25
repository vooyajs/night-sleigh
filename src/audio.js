// Every sound is synthesised: wind that rises with speed, bells that climb with
// the combo, a crash and fireworks. Silent until `start` runs from a user gesture.
export function createAudio() {
  let context, out, windGain, windTone, muted = false;
  const noise = (seconds) => {
    const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate), data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index++) data[index] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    source.buffer = buffer;
    return source;
  };
  /** A voice that fades out: an oscillator, or band-passed noise when `type` is "noise". */
  function voice(type, frequency, length, level, delay = 0) {
    if (!context) return;
    const at = context.currentTime + delay, gain = context.createGain();
    let source;
    if (type === "noise") {
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = frequency;
      source = noise(length);
      source.connect(filter).connect(gain);
    } else {
      source = context.createOscillator();
      source.type = type;
      source.frequency.value = frequency;
      source.connect(gain);
    }
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    gain.connect(out);
    source.start(at);
    source.stop(at + length);
  }
  return {
    start() {
      if (context) return void context.resume();
      context = new AudioContext();
      out = context.createGain();
      out.gain.value = muted ? 0 : 0.6;
      out.connect(context.destination);
      const wind = noise(3);
      wind.loop = true;
      windTone = context.createBiquadFilter();
      windTone.type = "bandpass";
      windTone.Q.value = 0.6;
      windGain = context.createGain();
      windGain.gain.value = 0;
      wind.connect(windTone).connect(windGain).connect(out);
      wind.start();
    },
    wind(speed) {
      if (!context) return;
      windTone.frequency.setTargetAtTime(250 + speed * 7, context.currentTime, 0.2);
      windGain.gain.setTargetAtTime(0.04 + (speed / 155) * 0.3, context.currentTime, 0.2);
    },
    bell(combo) {
      const pitch = 660 * 2 ** ((Math.min(combo - 1, 9) * 2) / 12);
      voice("sine", pitch, 1.4, 0.3);
      voice("sine", pitch * 2.76, 0.7, 0.12);
      voice("triangle", pitch * 1.5, 1.0, 0.1, 0.09);
    },
    miss: () => voice("sine", 150, 0.3, 0.2),
    drop: () => voice("noise", 1800, 0.18, 0.15),
    crash() { voice("noise", 180, 1.1, 0.9); voice("sawtooth", 60, 0.7, 0.4); },
    boom() { voice("noise", 90, 1.6, 1.0); voice("sine", 48, 1.2, 0.8); voice("noise", 2400, 0.25, 0.3); },
    splash: () => voice("noise", 1100, 0.5, 0.35),
    firework(delay) { voice("noise", 700, 0.9, 0.3, delay); voice("sine", 90, 0.5, 0.3, delay); },
    mute() { muted = !muted; if (out) out.gain.value = muted ? 0 : 0.6; return muted; },
    dispose: () => context?.close(),
  };
}
