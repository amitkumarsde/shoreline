// Action sounds. Until the real recorded sounds arrive, each one is a soft stand-in made in code.
// The names stay the same, so swapping in the real files later changes nothing else.

export type SoundName =
  | "chime"
  | "tap"
  | "pen"
  | "page"
  | "door"
  | "whoosh"
  | "thread"
  | "turn"
  | "shell"
  | "tick"
  | "tock"
  | "compass"
  | "pin"
  | "pencil"
  | "pearl"
  | "slideturn"
  | "slide"
  | "splash";
export type LoopName = "sand";

const KEY = "shoreline-sound";
const listeners = new Set<(on: boolean) => void>();
let ctx: AudioContext | null = null;
let sfxOut: AudioNode | null = null;
let on = true;

/** Restores the guest's last choice (defaults to sound on unless explicitly muted). */
export function readSoundChoice() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function ensureCtx() {
  if (!ctx) {
    try {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctx) {
        ctx = new Ctx();
        const boost = ctx.createGain();
        boost.gain.value = 1.6;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -24;
        comp.knee.value = 12;
        comp.ratio.value = 4;
        comp.attack.value = 0.005;
        comp.release.value = 0.15;
        boost.connect(comp).connect(ctx.destination);
        sfxOut = boost;
      }
    } catch {}
  }
  if (ctx?.state === "suspended") {
    ctx
      .resume()
      .then(() => {
        if (on) {
          for (const name of wanted) begin(name);
        }
      })
      .catch(() => {});
  }
}

export function setSound(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {}
  if (next) ensureCtx();
  for (const fn of listeners) fn(on);
}

export function onSoundChange(fn: (on: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function noise(c: AudioContext, seconds: number) {
  const buf = c.createBuffer(
    1,
    Math.ceil(c.sampleRate * seconds),
    c.sampleRate,
  );
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  return src;
}

function envelope(
  c: AudioContext,
  start: number,
  peak: number,
  attack: number,
  release: number,
) {
  const g = c.createGain();
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(peak, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + attack + release);
  g.connect(sfxOut ?? c.destination);
  return g;
}

function filtered(
  c: AudioContext,
  type: BiquadFilterType,
  freq: number,
  q = 1,
) {
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

function watch(c: AudioContext, t: number, pitch: number) {
  const n = noise(c, 0.03);
  n.connect(filtered(c, "bandpass", 4200 * pitch, 5)).connect(
    envelope(c, t, 0.07, 0.001, 0.014),
  );
  n.start(t);
  const ring = c.createOscillator();
  ring.type = "sine";
  ring.frequency.value = 2900 * pitch;
  ring.connect(envelope(c, t, 0.018, 0.001, 0.07));
  ring.start(t);
  ring.stop(t + 0.1);
  const body = c.createOscillator();
  body.frequency.setValueAtTime(900 * pitch, t);
  body.frequency.exponentialRampToValueAtTime(420 * pitch, t + 0.02);
  body.connect(envelope(c, t, 0.03, 0.001, 0.025));
  body.start(t);
  body.stop(t + 0.05);
}

const play: Record<SoundName, (c: AudioContext, t: number) => void> = {
  chime: (c, t) => {
    for (const [hz, peak] of [
      [1568, 0.08],
      [2349, 0.04],
      [3136, 0.02],
    ]) {
      const o = c.createOscillator();
      o.frequency.value = hz;
      o.connect(envelope(c, t, peak, 0.01, 1.6));
      o.start(t);
      o.stop(t + 1.7);
    }
  },
  tap: (c, t) => {
    const n = noise(c, 0.06);
    n.connect(filtered(c, "bandpass", 2600, 4)).connect(
      envelope(c, t, 0.12, 0.003, 0.05),
    );
    n.start(t);
  },
  pen: (c, t) => {
    for (let i = 0, at = t; i < 26; i++, at += 0.05 + Math.random() * 0.09) {
      const n = noise(c, 0.08);
      n.connect(filtered(c, "highpass", 3800, 0.7)).connect(
        envelope(c, at, 0.018 + Math.random() * 0.02, 0.01, 0.06),
      );
      n.start(at);
    }
  },
  page: (c, t) => {
    const n = noise(c, 0.7);
    const f = filtered(c, "bandpass", 900, 0.8);
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(3200, t + 0.35);
    n.connect(f).connect(envelope(c, t, 0.09, 0.08, 0.5));
    n.start(t);
  },
  // Welcome: the white double doors parting smoothly
  door: (c, t) => {
    const latch = c.createOscillator();
    latch.type = "sine";
    latch.frequency.setValueAtTime(880, t);
    latch.frequency.exponentialRampToValueAtTime(520, t + 0.09);
    latch.connect(envelope(c, t, 0.07, 0.004, 0.12));
    latch.start(t);
    latch.stop(t + 0.16);
    const glide = noise(c, 1.2);
    const f = filtered(c, "bandpass", 500, 0.9);
    f.frequency.setValueAtTime(500, t + 0.04);
    f.frequency.exponentialRampToValueAtTime(1800, t + 0.55);
    f.frequency.exponentialRampToValueAtTime(700, t + 1.15);
    glide.connect(f).connect(envelope(c, t + 0.04, 0.13, 0.15, 0.95));
    glide.start(t + 0.04);
  },
  thread: (c, t) => {
    const n = noise(c, 0.9);
    const f = filtered(c, "bandpass", 1800, 1.2);
    f.frequency.setValueAtTime(1400, t);
    f.frequency.exponentialRampToValueAtTime(2600, t + 0.7);
    n.connect(f).connect(envelope(c, t, 0.05, 0.25, 0.55));
    n.start(t);
    const bell = c.createOscillator();
    bell.frequency.value = 2637;
    bell.connect(envelope(c, t + 0.75, 0.06, 0.005, 1.2));
    bell.start(t + 0.75);
    bell.stop(t + 2);
  },
  // Family & Moments: a card or print turning over
  turn: (c, t) => {
    const n = noise(c, 0.34);
    const f = filtered(c, "bandpass", 600, 1.0);
    f.frequency.setValueAtTime(600, t);
    f.frequency.exponentialRampToValueAtTime(2100, t + 0.16);
    f.frequency.exponentialRampToValueAtTime(800, t + 0.32);
    n.connect(f).connect(envelope(c, t, 0.14, 0.04, 0.25));
    n.start(t);
    const settle = c.createOscillator();
    settle.type = "sine";
    settle.frequency.setValueAtTime(420, t + 0.2);
    settle.frequency.exponentialRampToValueAtTime(220, t + 0.28);
    settle.connect(envelope(c, t + 0.2, 0.08, 0.004, 0.1));
    settle.start(t + 0.2);
    settle.stop(t + 0.34);
  },
  shell: (c, t) => {
    const n = noise(c, 0.05);
    n.connect(filtered(c, "bandpass", 1800, 1.5)).connect(
      envelope(c, t, 0.05, 0.004, 0.06),
    );
    n.start(t);
    for (const [hz, at, peak] of [
      [1760, 0.02, 0.03],
      [2637, 0.09, 0.022],
    ]) {
      const o = c.createOscillator();
      o.frequency.value = hz;
      o.connect(envelope(c, t + at, peak, 0.006, 1.1));
      o.start(t + at);
      o.stop(t + at + 1.2);
    }
  },
  // a pearl touched: a soft, glassy plink
  pearl: (c, t) => {
    for (const [hz, at, peak, ring] of [
      [2093, 0, 0.034, 0.55],
      [3136, 0.012, 0.014, 0.35],
      [4186, 0.02, 0.006, 0.2],
    ]) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = hz;
      o.connect(envelope(c, t + at, peak, 0.003, ring));
      o.start(t + at);
      o.stop(t + at + ring + 0.1);
    }
  },
  // Story: a page of a book turning: a soft paper rush that rises, and a small settle
  slideturn: (c, t) => {
    const n = noise(c, 0.6);
    const f = filtered(c, "bandpass", 700, 0.9);
    f.frequency.setValueAtTime(700, t);
    f.frequency.exponentialRampToValueAtTime(2800, t + 0.3);
    f.frequency.exponentialRampToValueAtTime(1200, t + 0.5);
    n.connect(f).connect(envelope(c, t, 0.08, 0.1, 0.4));
    n.start(t);
    const settle = noise(c, 0.05);
    settle
      .connect(filtered(c, "lowpass", 900, 0.8))
      .connect(envelope(c, t + 0.46, 0.05, 0.004, 0.06));
    settle.start(t + 0.46);
  },
  // Celebrations, wishes, moments: a card slid sideways: a short, dry swish
  slide: (c, t) => {
    const n = noise(c, 0.35);
    const f = filtered(c, "lowpass", 500, 0.7);
    f.frequency.setValueAtTime(500, t);
    f.frequency.exponentialRampToValueAtTime(2400, t + 0.12);
    f.frequency.exponentialRampToValueAtTime(400, t + 0.3);
    n.connect(f).connect(envelope(c, t, 0.1, 0.06, 0.22));
    n.start(t);
  },
  // RSVP: the bottle going into the water: a plop, then small bubbles rising
  splash: (c, t) => {
    const plop = c.createOscillator();
    plop.type = "sine";
    plop.frequency.setValueAtTime(520, t);
    plop.frequency.exponentialRampToValueAtTime(140, t + 0.16);
    plop.connect(envelope(c, t, 0.14, 0.004, 0.2));
    plop.start(t);
    plop.stop(t + 0.3);
    const wash = noise(c, 0.5);
    wash
      .connect(filtered(c, "bandpass", 1800, 0.7))
      .connect(envelope(c, t, 0.05, 0.01, 0.4));
    wash.start(t);
    for (const [at, hz] of [
      [0.45, 700],
      [0.7, 900],
      [0.95, 1100],
      [1.25, 800],
    ]) {
      const b = c.createOscillator();
      b.type = "sine";
      b.frequency.setValueAtTime(hz, t + at);
      b.frequency.exponentialRampToValueAtTime(hz * 1.7, t + at + 0.07);
      b.connect(envelope(c, t + at, 0.035, 0.004, 0.09));
      b.start(t + at);
      b.stop(t + at + 0.15);
    }
  },
  tick: (c, t) => watch(c, t, 1),
  tock: (c, t) => watch(c, t, 0.82),
  compass: (c, t) => {
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(1900, t);
    o.frequency.exponentialRampToValueAtTime(700, t + 0.9);
    const trem = c.createGain();
    trem.gain.value = 0.5;
    const lfo = c.createOscillator();
    lfo.frequency.setValueAtTime(38, t);
    lfo.frequency.exponentialRampToValueAtTime(6, t + 0.9);
    lfo.connect(trem.gain);
    o.connect(trem).connect(envelope(c, t, 0.02, 0.05, 0.85));
    o.start(t);
    lfo.start(t);
    o.stop(t + 1);
    lfo.stop(t + 1);
    const click = noise(c, 0.03);
    click
      .connect(filtered(c, "bandpass", 4200, 3))
      .connect(envelope(c, t + 0.95, 0.1, 0.002, 0.03));
    click.start(t + 0.95);
  },
  pin: (c, t) => {
    const thud = c.createOscillator();
    thud.frequency.setValueAtTime(220, t);
    thud.frequency.exponentialRampToValueAtTime(110, t + 0.1);
    thud.connect(envelope(c, t, 0.12, 0.004, 0.14));
    thud.start(t);
    thud.stop(t + 0.2);
    for (const [hz, peak] of [
      [2093, 0.05],
      [3136, 0.025],
    ]) {
      const o = c.createOscillator();
      o.frequency.value = hz;
      o.connect(envelope(c, t + 0.08, peak, 0.005, 0.9));
      o.start(t + 0.08);
      o.stop(t + 1.1);
    }
  },
  pencil: (c, t) => {
    for (let i = 0; i < 18; i++) {
      const at = t + i * 0.08;
      const n = noise(c, 0.03);
      n.connect(filtered(c, "bandpass", 3000, 2)).connect(
        envelope(c, at, 0.03, 0.003, 0.025),
      );
      n.start(at);
    }
  },
  whoosh: (c, t) => {
    const n = noise(c, 1.8);
    const f = filtered(c, "lowpass", 300, 0.9);
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(1600, t + 0.8);
    f.frequency.exponentialRampToValueAtTime(260, t + 1.7);
    n.connect(f).connect(envelope(c, t, 0.12, 0.7, 1));
    n.start(t);
  },
};

/** Plays a sound if the guest has sound on. Never throws or delays the action. */
export function playSound(name: SoundName) {
  if (!on || document.hidden || !document.hasFocus()) return;
  ensureCtx();
  if (!ctx) return;
  try {
    play[name](ctx, ctx.currentTime + 0.01);
  } catch {}
}

let lastPearl = 0;
/** The pearl sound, at most once every 350 ms, so several pearls arriving together sound as one. */
export function playPearl() {
  const now = typeof performance === "undefined" ? 0 : performance.now();
  if (now - lastPearl < 350) return;
  lastPearl = now;
  playSound("pearl");
}

const loops = new Map<LoopName, { gain: GainNode; stop: () => void }>();
const wanted = new Set<LoopName>();

// Falling sand: a long, steady bed of very fine hiss (long enough that its repeat cannot be heard, and with no
// pulsing), and on top of it tiny grains landing at random moments, each a little different.
function sand(c: AudioContext) {
  const out = c.createGain();
  out.gain.setValueAtTime(0, c.currentTime);
  out.gain.linearRampToValueAtTime(1, c.currentTime + 0.8);
  out.connect(c.destination);

  const bed = noise(c, 9);
  bed.loop = true;
  const bedGain = c.createGain();
  bedGain.gain.value = 0.0055;
  bed
    .connect(filtered(c, "bandpass", 4200, 0.45))
    .connect(filtered(c, "lowpass", 7000, 0.5))
    .connect(bedGain)
    .connect(out);
  bed.start();

  const grain = noise(c, 3);
  const buffer = grain.buffer as AudioBuffer;
  const tick = () => {
    if (c.state !== "running") return; // tab hidden: nothing is queued up for later
    // schedule the grains of the next ~120 ms
    const now = c.currentTime;
    for (let i = 0; i < 2 + Math.floor(Math.random() * 4); i++) {
      const at = now + Math.random() * 0.12;
      const src = c.createBufferSource();
      src.buffer = buffer;
      const g = c.createGain();
      const peak = 0.004 + Math.random() * 0.014;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(peak, at + 0.002);
      g.gain.exponentialRampToValueAtTime(
        0.0001,
        at + 0.012 + Math.random() * 0.02,
      );
      src
        .connect(filtered(c, "bandpass", 2200 + Math.random() * 4200, 1.2))
        .connect(g)
        .connect(out);
      src.start(at, Math.random() * 2.5, 0.05);
    }
  };
  const timer = window.setInterval(tick, 110);
  tick();

  return {
    gain: out,
    stop: () => {
      window.clearInterval(timer);
      out.gain.cancelScheduledValues(c.currentTime);
      out.gain.linearRampToValueAtTime(0, c.currentTime + 0.4);
      bed.stop(c.currentTime + 0.45);
    },
  };
}

function begin(name: LoopName) {
  if (!ctx || loops.has(name)) return;
  loops.set(name, sand(ctx));
}

function end(name: LoopName) {
  const loop = loops.get(name);
  if (!loop || !ctx) return;
  loop.stop();
  loops.delete(name);
}

/** A quiet looping sound while its section is on screen (follows the sound button). */
export function startLoop(name: LoopName) {
  wanted.add(name);
  if (on) begin(name);
}

export function stopLoop(name: LoopName) {
  wanted.delete(name);
  end(name);
}

let bgm: HTMLAudioElement | null = null;
let musicWanted = false;

function syncMusic() {
  if (!bgm) return;
  if (on && musicWanted && !document.hidden && document.hasFocus()) {
    bgm.play().catch(() => {});
  } else {
    bgm.pause();
  }
}

/** Starts the continuous background music (looped) and keeps it in sync with the sound toggle. */
export function startMusic(url: string) {
  musicWanted = true;
  if (typeof Audio === "undefined") return;
  if (!bgm) {
    bgm = new Audio(url);
    bgm.loop = true;
    bgm.volume = 0.25;
    bgm.preload = "auto";
  }
  syncMusic();
}

onSoundChange((isOn) => {
  for (const name of wanted) {
    if (isOn) begin(name);
    else end(name);
  }
  syncMusic();
});

/** Silence everything while the guest is on another tab or window; pick up again when they return. */
function follow() {
  if (ctx) {
    if (on && !document.hidden && document.hasFocus())
      ctx.resume().catch(() => {});
    else ctx.suspend().catch(() => {});
  }
  syncMusic();
}
if (typeof document !== "undefined") {
  const unlock = () => {
    if (on) {
      ensureCtx();
      if (musicWanted && bgm?.paused) syncMusic();
    }
  };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
  document.addEventListener("visibilitychange", follow);
  window.addEventListener("blur", follow);
  window.addEventListener("focus", follow);
}
