// A soft lo-fi loop made with Web Audio, so there is no file to download or license.
export type Lofi = { setMuted: (muted: boolean) => void; stop: () => void };

const VOLUME = 0.32;
const BEAT = 60 / 74; // seconds
const BAR = BEAT * 4;
const LOOKAHEAD = 1.6; // background timers can be a second late

// Fmaj7, Em7, Dm7, Cmaj7
const CHORDS = [
  [174.61, 220, 261.63, 329.63],
  [164.81, 196, 246.94, 293.66],
  [146.83, 174.61, 220, 261.63],
  [130.81, 164.81, 196, 246.94],
];
const MELODY = [523.25, 587.33, 659.25, 783.99, 880];

const SILENT: Lofi = { setMuted: () => {}, stop: () => {} };

// Browsers only allow sound after a click, tap or key press, so call it from one.
export const startLofi = (): Lofi => {
  if (typeof AudioContext === "undefined") return SILENT;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 0.8);
  const warm = ctx.createBiquadFilter();
  warm.type = "lowpass";
  warm.frequency.value = 1500;
  warm.connect(master);
  master.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  // A gain that jumps up at `at` and fades out over `length` seconds.
  const envelope = (at: number, level: number, attack: number, length: number) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(level, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    gain.connect(warm);
    return gain;
  };
  const tone = (
    type: OscillatorType,
    pitch: number,
    at: number,
    level: number,
    attack: number,
    length: number
  ) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, at);
    osc.connect(envelope(at, level, attack, length));
    osc.start(at);
    osc.stop(at + length);
    return osc;
  };
  const hiss = (at: number, level: number, length: number) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.connect(envelope(at, level, 0.004, length));
    source.start(at);
    source.stop(at + length);
  };

  const playBar = (chord: number[], at: number) => {
    chord.forEach((pitch, i) =>
      tone("triangle", pitch, at + i * 0.03, 0.13, 0.06, BEAT * 3.7)
    );
    tone("sine", chord[0] / 2, at, 0.34, 0.03, BEAT * 1.8);
    tone("sine", chord[0] / 2, at + BEAT * 2.5, 0.26, 0.03, BEAT * 1.3);
    [0, 2.5].forEach((beat) => {
      tone("sine", 120, at + beat * BEAT, 0.6, 0.004, 0.24).frequency.exponentialRampToValueAtTime(
        42,
        at + beat * BEAT + 0.16
      );
    });
    [1, 3].forEach((beat) => hiss(at + beat * BEAT, 0.22, 0.16));
    // Off-beats land a little late, for the swing.
    [0.58, 1.58, 2.58, 3.58].forEach((beat) => hiss(at + beat * BEAT, 0.07, 0.05));
    [0, 1.5, 3].forEach((beat) => {
      if (Math.random() < 0.55) {
        const pitch = MELODY[Math.floor(Math.random() * MELODY.length)];
        tone("sine", pitch, at + beat * BEAT, 0.08, 0.02, BEAT * 1.4);
      }
    });
  };

  let bar = 0;
  let next = ctx.currentTime + 0.1;
  const schedule = () => {
    while (next < ctx.currentTime + LOOKAHEAD) {
      playBar(CHORDS[bar % CHORDS.length], next);
      bar += 1;
      next += BAR;
    }
  };
  schedule();
  const timer = window.setInterval(schedule, 400);

  // Quiet while the visitor is in another tab.
  const onVisibility = () => {
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setMuted: (muted) => master.gain.setTargetAtTime(muted ? 0 : VOLUME, ctx.currentTime, 0.08),
    stop: () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      void ctx.close();
    },
  };
};
