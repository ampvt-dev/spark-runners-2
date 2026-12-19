/**
 * INSTRUMENTS: the sounds our band plays, made from scratch with math.
 *
 * There are no recordings in here. A sound is just a long list of numbers that
 * says where the speaker should be, thousands of times a second. We work those
 * numbers out three ways, the same three ways real instruments make a noise:
 *
 *   pluck()  a string that wobbles and slowly goes quiet (banjo, harp, bass)
 *   strike() something you hit, that rings (marimba, music box, bells)
 *   blow()   a note you hold (whistle, accordion, brass, fiddle, kazoo)
 *
 * Every instrument in INSTRUMENTS is one of those with different settings, so
 * adding a new one is one line. DRUMS are little recipes of noise and thumps.
 *
 * No Phaser and no speakers in here: src/game/band.ts plays these.
 */

/** How many numbers make one second of sound. */
export const RATE = 32000;
const TURN = Math.PI * 2;

// --- The three ways to make a note ---------------------------------------------------------

/** "Random" numbers that are the same every time, so a drum always sounds like itself. */
function dice(seed: number): () => number {
  let n = seed >>> 0 || 1;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 2147483648 - 1; // from -1 to 1
  };
}

const blank = (secs: number) => new Float32Array(Math.ceil(secs * RATE));

interface Pluck {
  secs: number; // how long the string rings
  soft: number; // 0 = a hard, bright pick, 1 = a thumb
  dull: number; // how fast the sparkle goes: 0.05 = steel, 0.5 = rubber band
  at?: number; // where along the string you pluck it (0.1 = near the end: twangy)
}

/** A string: a burst of noise goes round and round a loop, a little duller each time. */
function pluck(hz: number, p: Pluck): Float32Array {
  const out = blank(Math.min(p.secs, 3));
  const loop = RATE / hz - p.dull; // how many numbers long the loop is (the dulling adds a tiny wait)
  const whole = Math.floor(loop);
  const part = loop - whole;
  const keep = Math.pow(0.001, loop / RATE / p.secs); // a bit quieter each time round
  const noise = dice(Math.round(hz * 7));
  const burst = new Float32Array(whole);
  let soft = 0;
  for (let i = 0; i < whole; i++) burst[i] = soft += (noise() - soft) * (1 - p.soft * 0.92);
  const gap = Math.max(1, Math.round(whole * (p.at ?? 0.2)));
  let last = 0;
  for (let i = 0; i < out.length; i++) {
    const fresh = i < whole ? burst[i] - (i >= gap ? burst[i - gap] : 0) : 0;
    const a = i >= whole ? out[i - whole] : 0;
    const b = i > whole ? out[i - whole - 1] : 0;
    const back = a + (b - a) * part;
    out[i] = fresh + keep * (back * (1 - p.dull) + last * p.dull);
    last = back;
  }
  return out;
}

/** One ringing note inside a struck sound: [how many times higher, how loud, seconds it rings]. */
type Ring = [times: number, loud: number, secs: number];

/** Something you hit. `knock` is how much of the stick you hear, `wobble` makes it shimmer. */
function strike(hz: number, rings: Ring[], knock = 0, wobble = 0): Float32Array {
  const longest = Math.min(3, Math.max(...rings.map((r) => r[2])));
  const out = blank(longest);
  for (const [times, loud, secs] of rings) {
    const speed = hz * times;
    if (speed > RATE * 0.45) continue; // too high to hear
    // A dot going round in a circle that slowly shrinks: its height is the sound
    const fade = Math.pow(0.001, 1 / (secs * RATE));
    const c = Math.cos((TURN * speed) / RATE) * fade;
    const s = Math.sin((TURN * speed) / RATE) * fade;
    let x = loud;
    let y = 0;
    const n = Math.min(out.length, Math.ceil(secs * RATE));
    for (let i = 0; i < n; i++) {
      out[i] += y;
      const nx = x * c - y * s;
      y = x * s + y * c;
      x = nx;
    }
  }
  if (wobble > 0) for (let i = 0; i < out.length; i++) out[i] *= 1 - wobble * (0.5 - 0.5 * Math.cos((TURN * 5.2 * i) / RATE));
  const noise = dice(Math.round(hz * 3));
  const tap = knock > 0 ? Math.round(0.012 * RATE) : 0;
  let low = 0;
  for (let i = 0; i < tap; i++) out[i] += (low += (noise() - low) * 0.5) * knock * (1 - i / tap);
  return out;
}

interface Blow {
  shape: (h: number, hz: number) => number; // how loud each overtone is (1 = the note itself, 2 = twice as high...)
  start?: number; // seconds to get going
  wide?: number[]; // several players a tiny bit out of tune with each other (in hundredths of a note)
  sway?: [perSec: number, hundredths: number]; // vibrato, which creeps in after a moment
  air?: number; // breath noise
  bright?: number; // brass: starts this much duller, then opens up
  shake?: [perSec: number, deep: number]; // louder, quieter, louder, quieter
}

/** The longest anybody can hold a note. */
export const LONGEST = 3;

/** One wiggle of a wave, built out of its overtones. */
const TABLE = 1024;
function wave(shape: Blow['shape'], hz: number, most = 28): Float32Array {
  const t = new Float32Array(TABLE + 1);
  const top = Math.min(most, Math.floor((RATE * 0.45) / hz));
  for (let h = 1; h <= top; h++) {
    const loud = shape(h, hz);
    if (Math.abs(loud) < 0.0005) continue;
    for (let i = 0; i <= TABLE; i++) t[i] += loud * Math.sin((TURN * h * i) / TABLE);
  }
  return t;
}

/** A note you can hold: one wave over and over, with the little wobbles a real player makes. */
function blow(hz: number, secs: number, b: Blow): Float32Array {
  const out = blank(secs);
  const full = wave(b.shape, hz);
  const dull = b.bright ? wave((h, f) => b.shape(h, f) / Math.pow(h, 1.6), hz) : full;
  const start = (b.start ?? 0.02) * RATE;
  const noise = dice(Math.round(hz * 11));
  const players = b.wide ?? [0];
  players.forEach((cents, n) => {
    const step = (hz * Math.pow(2, cents / 1200) * TABLE) / RATE;
    let at = (n * TABLE * 0.37) % TABLE;
    for (let i = 0; i < out.length; i++) {
      const t = i / RATE;
      const sway = b.sway ? Math.sin(TURN * b.sway[0] * t + n) * Math.min(1, Math.max(0, (t - 0.12) * 4)) * b.sway[1] * 0.000578 : 0;
      at += step * (1 + sway);
      while (at >= TABLE) at -= TABLE;
      const j = at | 0;
      const f = at - j;
      let v = full[j] + (full[j + 1] - full[j]) * f;
      if (b.bright) {
        const open = Math.min(1, t * b.bright); // 0 = dull, 1 = wide open
        v = v * open + (dull[j] + (dull[j + 1] - dull[j]) * f) * (1 - open);
      }
      out[i] += v;
    }
  });
  let breath = 0;
  for (let i = 0; i < out.length; i++) {
    if (b.air) out[i] += (breath += (noise() - breath) * 0.35) * b.air * players.length * (1 + 2 * Math.max(0, 1 - i / start / 3));
    if (b.shake) out[i] *= 1 - b.shake[1] * (0.5 - 0.5 * Math.cos((TURN * b.shake[0] * i) / RATE));
    if (i < start) out[i] *= i / start;
  }
  return out;
}

/** Overtones that get quieter and quieter: the bigger `steep` is, the softer the sound. */
const fading = (steep: number) => (h: number) => 1 / Math.pow(h, steep);
/** Only the odd overtones (1, 3, 5...): a hollow, woody sound. */
const odd = (steep: number) => (h: number) => (h % 2 === 1 ? 1 / Math.pow(h, steep) : 0.04 / h);
/** A mouth: overtones near these speeds come out loudest. */
const mouth = (...peaks: [hz: number, width: number, loud: number][]) => (h: number, hz: number) =>
  peaks.reduce((sum, [at, width, loud]) => sum + loud * Math.exp(-(((h * hz - at) / width) ** 2)), 0.02) / Math.sqrt(h);

// --- The band room ----------------------------------------------------------------------------

export interface Instrument {
  make: (hz: number, secs: number) => Float32Array; // how fast it wiggles, and how long it's held
  held?: boolean; // stops when the note ends. (The others are left to ring, so they take no notice of `secs`)
}

export const INSTRUMENTS = {
  // Strings you pluck
  banjo: { make: (hz) => pluck(hz, { secs: 0.9, soft: 0.1, dull: 0.28, at: 0.08 }) },
  ukulele: { make: (hz) => pluck(hz, { secs: 1, soft: 0.45, dull: 0.4, at: 0.3 }) },
  guitar: { make: (hz) => pluck(hz, { secs: 2.2, soft: 0.5, dull: 0.3, at: 0.25 }) },
  twang: { make: (hz) => pluck(hz, { secs: 2.4, soft: 0.2, dull: 0.08, at: 0.12 }) },
  harp: { make: (hz) => pluck(hz, { secs: 2.6, soft: 0.8, dull: 0.2, at: 0.45 }) },
  harpsichord: { make: (hz) => pluck(hz, { secs: 1.8, soft: 0, dull: 0.06, at: 0.06 }) },
  pizzicato: { make: (hz) => pluck(hz, { secs: 0.45, soft: 0.6, dull: 0.45, at: 0.3 }) },
  upright: { make: (hz) => pluck(hz, { secs: 1.3, soft: 0.75, dull: 0.5, at: 0.3 }) },
  slap: { make: (hz) => pluck(hz, { secs: 1.2, soft: 0.15, dull: 0.35, at: 0.1 }) },
  // Things you hit
  marimba: { make: (hz) => strike(hz, [[1, 1, 0.9], [3.93, 0.3, 0.28], [9.2, 0.12, 0.09]], 0.35) },
  xylophone: { make: (hz) => strike(hz, [[1, 1, 0.45], [3, 0.5, 0.2], [6.1, 0.25, 0.08]], 0.5) },
  vibes: { make: (hz) => strike(hz, [[1, 1, 2.8], [4, 0.28, 1], [10, 0.06, 0.2]], 0.08, 0.45) },
  glock: { make: (hz) => strike(hz, [[1, 1, 1.9], [2.76, 0.4, 0.9], [5.4, 0.22, 0.4]], 0.15) },
  musicBox: { make: (hz) => strike(hz, [[1, 1, 1.7], [2, 0.16, 1], [3.01, 0.28, 0.7], [6.27, 0.14, 0.25]], 0.12) },
  kalimba: { make: (hz) => strike(hz, [[1, 1, 1.1], [2, 0.2, 0.5], [5.45, 0.32, 0.14], [8.6, 0.1, 0.07]], 0.3) },
  toyPiano: { make: (hz) => strike(hz, [[1, 1, 0.8], [2.02, 0.6, 0.6], [4.1, 0.5, 0.3], [6.9, 0.35, 0.15]], 0.45) },
  steelPan: { make: (hz) => strike(hz, [[1, 1, 0.9], [2.005, 0.75, 0.6], [3.01, 0.35, 0.35], [4.02, 0.22, 0.25]], 0.1, 0.12) },
  piano: { make: (hz) => strike(hz, [[1, 1, 2], [1.003, 0.7, 1.4], [2.002, 0.55, 1.2], [3.006, 0.36, 0.8], [4.014, 0.22, 0.5], [5.03, 0.14, 0.35], [6.05, 0.08, 0.25]], 0.18) },
  glowKeys: { make: (hz) => strike(hz, [[1, 1, 2.2], [2, 0.22, 1.2], [3, 0.1, 0.6], [14, 0.07, 0.12]], 0.04, 0.22) },
  bell: { make: (hz) => strike(hz, [[0.5, 0.35, 2.8], [1, 1, 2.4], [1.2, 0.5, 1.8], [1.5, 0.35, 1.4], [2, 0.6, 1.2], [2.74, 0.35, 0.7], [5.2, 0.15, 0.3]], 0.1) },
  // Notes you hold
  whistle: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.07, 0.03][h] ?? 0, start: 0.03, sway: [5.6, 22], air: 0.05 }) },
  flute: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.42, 0.14, 0.06, 0.03][h] ?? 0, start: 0.05, sway: [5, 14], air: 0.11 }) },
  clarinet: { held: true, make: (hz, secs) => blow(hz, secs, { shape: odd(1.25), start: 0.025, sway: [4.6, 8], air: 0.02 }) },
  bassoon: { held: true, make: (hz, secs) => blow(hz, secs, { shape: mouth([hz * 2, 260, 1], [480, 190, 1], [1150, 260, 0.35]), start: 0.02, air: 0.03 }) },
  kazoo: { held: true, make: (hz, secs) => blow(hz, secs, { shape: mouth([700, 420, 1], [1900, 700, 0.8], [3300, 900, 0.35]), start: 0.02, sway: [6.2, 26], air: 0.05 }) },
  bottles: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.12, 0.1][h] ?? 0, start: 0.04, air: 0.3 }) },
  accordion: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(0.95), start: 0.03, wide: [-9, 0, 9], shake: [6, 0.1] }) },
  organ: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.8, 0.45, 0.5, 0, 0.3, 0, 0.35][h] ?? 0, start: 0.012, sway: [6.3, 9] }) },
  fiddle: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h, f) => fading(1.05)(h) * (0.55 + mouth([1100, 700, 1], [2900, 900, 0.7])(1, h * f)), start: 0.045, sway: [5.8, 20], air: 0.03 }) },
  strings: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(1.35), start: 0.11, wide: [-12, -4, 5, 13], sway: [5.1, 8] }) },
  brass: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(0.95), start: 0.03, wide: [-5, 4], bright: 9, sway: [5, 9] }) },
  tuba: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.85, 0.6, 0.38, 0.22, 0.14, 0.08, 0.04][h] ?? 0, start: 0.025, bright: 12, air: 0.02 }) },
  choir: { held: true, make: (hz, secs) => blow(hz, secs, { shape: mouth([hz, 160, 1], [430, 170, 1], [900, 220, 0.3], [2700, 500, 0.05]), start: 0.1, wide: [-11, 0, 10], sway: [5.2, 16], air: 0.04 }) },
  saw: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.12, 0.02][h] ?? 0, start: 0.09, sway: [6.4, 48] }) },
  chip: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => Math.sin(Math.PI * h * 0.25) / h, start: 0.004, sway: [5.5, 14] }) },
  zoom: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(0.85), start: 0.006, wide: [-13, -5, 5, 13], sway: [5.5, 8] }) },
  glowPad: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(1.9), start: 0.22, wide: [-9, 0, 8], shake: [0.7, 0.2] }) },
  buzzBass: { held: true, make: (hz, secs) => blow(hz, secs, { shape: fading(1.25), start: 0.005, wide: [-4, 4] }) },
  roundBass: { held: true, make: (hz, secs) => blow(hz, secs, { shape: (h) => [0, 1, 0.5, 0.28, 0.12, 0.06][h] ?? 0, start: 0.006 }) },
} satisfies Record<string, Instrument>;

export type InstrumentId = keyof typeof INSTRUMENTS;

// --- The drum shelf -----------------------------------------------------------------------------

/** Noise through a filter. `low`..`high` is which part of the hiss you keep, 0 to 1. */
function hiss(secs: number, low: number, high: number, loud: number, seed: number, rise = 0): Float32Array {
  const out = blank(secs);
  const noise = dice(seed);
  let a = 0;
  let b = 0;
  for (let i = 0; i < out.length; i++) {
    const n = noise();
    a += (n - a) * high; // take off the top
    b += (a - b) * low; // and the bottom
    const t = i / out.length;
    out[i] = (a - b) * loud * Math.pow(1 - t, 3) * (rise > 0 ? Math.min(1, t / rise) : 1);
  }
  return out;
}

/** A thump: a note that falls fast, like a ball dropping. */
function thump(from: number, to: number, secs: number, drop: number, loud = 1): Float32Array {
  const out = blank(secs);
  let at = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / RATE;
    at += (TURN * (to + (from - to) * Math.exp(-t / drop))) / RATE;
    out[i] = Math.sin(at) * loud * Math.pow(1 - i / out.length, 2);
  }
  return out;
}

/** Several sounds at once (each can start a little late). */
function mix(...layers: (Float32Array | [late: number, Float32Array])[]): Float32Array {
  const all = layers.map((l) => (Array.isArray(l) ? { at: Math.round(l[0] * RATE), s: l[1] } : { at: 0, s: l }));
  const out = new Float32Array(Math.max(...all.map((l) => l.at + l.s.length)));
  for (const { at, s } of all) for (let i = 0; i < s.length; i++) out[at + i] += s[i];
  return out;
}

export const DRUMS = {
  kick: () => mix(thump(170, 52, 0.26, 0.025), hiss(0.012, 0.1, 0.6, 0.5, 1)),
  boom: () => mix(thump(110, 44, 0.5, 0.05), hiss(0.03, 0.02, 0.2, 0.5, 2)),
  snare: () => mix(hiss(0.19, 0.12, 0.8, 1, 3), thump(260, 180, 0.11, 0.02, 0.7)),
  brush: () => hiss(0.16, 0.2, 0.6, 0.8, 4, 0.15),
  rattle: () => mix(hiss(0.09, 0.2, 0.85, 0.9, 5), thump(330, 250, 0.05, 0.01, 0.4)),
  clap: () => mix(hiss(0.02, 0.15, 0.5, 1, 6), [0.011, hiss(0.02, 0.15, 0.5, 1, 7)], [0.023, hiss(0.16, 0.15, 0.5, 1, 8)]),
  snap: () => mix(hiss(0.05, 0.3, 0.6, 1, 9), strike(1700, [[1, 0.6, 0.05], [1.5, 0.3, 0.04]])),
  hat: () => hiss(0.045, 0.75, 1, 1, 10),
  openHat: () => hiss(0.26, 0.75, 1, 0.9, 11),
  shaker: () => hiss(0.075, 0.55, 0.95, 0.8, 12, 0.4),
  tambourine: () => mix(hiss(0.11, 0.75, 1, 0.7, 13), strike(5300, [[1, 0.2, 0.14], [1.31, 0.18, 0.12], [1.62, 0.14, 0.1]])),
  sleigh: () => mix(hiss(0.13, 0.8, 1, 0.35, 18), strike(4300, [[1, 0.3, 0.16], [1.17, 0.28, 0.2], [1.43, 0.24, 0.14], [1.71, 0.2, 0.18], [2.06, 0.14, 0.12]])), // a strap of little bells
  crash: () => mix(hiss(1.3, 0.5, 1, 0.8, 14), strike(3100, [[1, 0.05, 0.9], [1.41, 0.05, 0.8], [1.87, 0.04, 0.7]])),
  rim: () => strike(820, [[1, 1, 0.05], [2.1, 0.8, 0.04], [3.7, 0.4, 0.02]], 0.6),
  block: () => strike(1050, [[1, 1, 0.08], [2.4, 0.4, 0.04]], 0.3),
  lowBlock: () => strike(700, [[1, 1, 0.1], [2.4, 0.4, 0.05]], 0.3),
  cowbell: () => strike(560, [[1, 1, 0.22], [1.48, 0.8, 0.18], [3.1, 0.3, 0.08]], 0.2),
  tom: () => mix(thump(210, 130, 0.3, 0.05), hiss(0.02, 0.05, 0.4, 0.4, 15)),
  lowTom: () => mix(thump(140, 82, 0.4, 0.06), hiss(0.02, 0.05, 0.3, 0.4, 16)),
  clank: () => strike(930, [[1, 0.8, 0.3], [1.59, 0.7, 0.22], [2.57, 0.6, 0.16], [4.3, 0.5, 0.08]], 0.7), // a hammer on an anvil
  pipe: () => strike(390, [[1, 0.9, 0.3], [2.76, 0.6, 0.18], [5.4, 0.3, 0.08]], 0.5), // a wrench on a pipe
  clink: () => strike(2500, [[1, 1, 0.35], [2.32, 0.4, 0.18], [4.25, 0.2, 0.08]], 0.1), // two teacups
  ting: () => strike(3900, [[1, 1, 0.8], [1.5, 0.3, 0.5], [2.4, 0.2, 0.3]]), // a triangle
  tick: () => strike(2300, [[1, 1, 0.025], [1.7, 0.6, 0.02]], 0.5),
  tock: () => strike(1500, [[1, 1, 0.03], [1.7, 0.6, 0.025]], 0.5),
  pop: () => mix(thump(420, 900, 0.06, 0.03), hiss(0.01, 0.1, 0.6, 0.6, 17)), // a cork
  // Rib-bit: two quick creaks, the second one higher
  ribbit: () => {
    const out = blank(0.22);
    for (let i = 0; i < out.length; i++) {
      const t = i / RATE;
      const second = t > 0.1;
      const u = second ? t - 0.1 : t;
      const croak = Math.pow(0.5 + 0.5 * Math.sin(TURN * (second ? 62 : 48) * t), 4);
      out[i] = Math.sin(TURN * (second ? 620 : 430) * t) * croak * Math.max(0, 1 - u / (second ? 0.12 : 0.08));
    }
    return out;
  },
} satisfies Record<string, () => Float32Array>;

export type DrumId = keyof typeof DRUMS;

// --- Making them all the same loudness ------------------------------------------------------------

/** Turns a sound up or down until its loudest moment is as loud as everybody else's. */
export function level(sound: Float32Array, target = 0.2): Float32Array {
  const window = Math.round(RATE * 0.06);
  let loudest = 0;
  let peak = 0;
  for (let from = 0; from < sound.length; from += window >> 1) {
    let sum = 0;
    const to = Math.min(sound.length, from + window);
    for (let i = from; i < to; i++) {
      sum += sound[i] * sound[i];
      peak = Math.max(peak, Math.abs(sound[i]));
    }
    loudest = Math.max(loudest, Math.sqrt(sum / window));
  }
  const times = Math.min(target / (loudest || 1), 0.95 / (peak || 1)); // (and never so loud that it crackles)
  const out = sound.map((v) => v * times);
  // No clicks: the very end fades to nothing
  const tail = Math.min(out.length, Math.round(RATE * 0.01));
  for (let i = 0; i < tail; i++) out[out.length - 1 - i] *= i / tail;
  return out;
}

export const makeNote = (id: InstrumentId, hz: number, secs = LONGEST): Float32Array => level((INSTRUMENTS[id] as Instrument).make(hz, Math.min(secs, LONGEST)));
export const makeDrum = (id: DrumId): Float32Array => level(DRUMS[id]());
export const isHeld = (id: InstrumentId): boolean => (INSTRUMENTS[id] as Instrument).held === true;
