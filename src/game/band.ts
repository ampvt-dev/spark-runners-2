/**
 * THE BAND: plays a song through the speakers.
 *
 *   const band = new Band(audioContext, speakers);
 *   band.play(song)      → fades the old song out and starts this one
 *   band.stop()          → fades out
 *
 * How it works:
 *   1. The arranger (src/systems/arranger.ts) turns the song into a SCORE: a
 *      long list of sounds, and the second each one happens.
 *   2. The BANK makes the sounds that song needs (src/systems/instruments.ts).
 *      That's a lot of math, so it does a little at a time and the game never
 *      stutters. One sample does for three notes: playing it slightly faster
 *      or slower changes the pitch.
 *   3. A clock looks a little way into the future and books every sound at an
 *      exact time, so the beat never wobbles.
 *   4. The STAGE puts everybody in their place (a bit left, a bit right) and
 *      adds echo and a room for the sound to bounce around in.
 *
 * There's no Phaser in here. src/game/music.ts is what the game calls.
 */
import type { Song } from '../data/musicKit';
import { arrange, type Cue, type Score, type Who } from '../systems/arranger';
import { LONGEST, RATE, isHeld, makeDrum, makeNote, type DrumId, type InstrumentId } from '../systems/instruments';
import { midiFrequency } from '../systems/notes';

const LOOKAHEAD = 0.2; // seconds of sound booked ahead of time
const TICK_MS = 25; // how often the clock checks
const FADE = 0.5; // seconds to fade between songs
const READY_SECS = 4; // the song starts once this much of it has been made
const ALL_TOGETHER = 0.33; // the whole band's volume, so the sound effects can still be heard
const MOST_SAMPLES = 160; // after this many, forget the ones the new song doesn't need

/** Where everybody stands: -1 = far left, 1 = far right. */
const PLACES: Record<Who, number> = { lead: 0, under: -0.25, answer: 0.3, chords: -0.35, twinkle: 0.4, bass: 0, drums: 0.08 };
/** How much of each player goes into the echo, and into the room. */
const ECHO: Record<Who, number> = { lead: 1, under: 0.3, answer: 1, chords: 0, twinkle: 0.7, bass: 0, drums: 0 };
const ROOM: Record<Who, number> = { lead: 0.8, under: 0.8, answer: 1, chords: 0.7, twinkle: 1, bass: 0.05, drums: 0.35 };
/** Seconds a note takes to die away after it's let go. */
const LET_GO: Record<Who, number> = { lead: 0.4, under: 0.3, answer: 0.5, chords: 0.14, twinkle: 0.6, bass: 0.07, drums: 0 };

// --- The bank of sounds ----------------------------------------------------------------------

const sampleMidi = (midi: number) => Math.round(midi / 3) * 3;
const keyOf = (c: Cue) => (c.drum ? `drum:${c.drum}` : `${c.play}:${sampleMidi(c.midi!)}`);

/** How long a sound has to be: the note, the moment it takes to die away, and a bit for playing it faster. */
const holdFor = (c: Cue) => (c.play && isHeld(c.play) ? Math.min(LONGEST, c.secs * 1.07 + 0.1) : 0);

class Bank {
  private made = new Map<string, AudioBuffer>();
  private hold = new Map<string, number>(); // the longest each one has to be held
  private queue: string[] = [];

  constructor(private ctx: BaseAudioContext) {}

  /** Lists every sound a song needs, the first ones first. */
  prepare(score: Score): void {
    const needed = new Map<string, number>();
    for (const c of score.cues) needed.set(keyOf(c), Math.max(needed.get(keyOf(c)) ?? 0, holdFor(c)));
    if (this.made.size > MOST_SAMPLES) for (const key of [...this.made.keys()]) if (!needed.has(key)) this.made.delete(key);
    for (const [key, secs] of needed) {
      if (secs <= (this.hold.get(key) ?? 0)) continue;
      this.hold.set(key, secs);
      this.made.delete(key); // the last song only needed a short one
    }
    this.queue = [...needed.keys()].filter((key) => !this.made.has(key));
  }

  /** Makes sounds until the time is up. */
  work(ms: number): void {
    const until = performance.now() + ms;
    while (this.queue.length && performance.now() < until) this.get(this.queue.shift()!);
  }

  /** Has everything these cues need been made? */
  ready(cues: Cue[]): boolean {
    return cues.every((c) => this.made.has(keyOf(c)));
  }

  get(key: string): AudioBuffer {
    let buffer = this.made.get(key);
    if (!buffer) {
      const [id, midi] = key.split(':');
      const sound = id === 'drum' ? makeDrum(midi as DrumId) : makeNote(id as InstrumentId, midiFrequency(Number(midi)), this.hold.get(key));
      buffer = this.ctx.createBuffer(1, sound.length, RATE);
      buffer.getChannelData(0).set(sound);
      this.made.set(key, buffer);
    }
    return buffer;
  }
}

// --- The stage -------------------------------------------------------------------------------

/** A small hall to clap in: noise that fades away, a different bit for each ear. */
function makeRoom(ctx: BaseAudioContext): AudioBuffer {
  const secs = 1.5;
  const buffer = ctx.createBuffer(2, Math.ceil(secs * ctx.sampleRate), ctx.sampleRate);
  for (let ear = 0; ear < 2; ear++) {
    const data = buffer.getChannelData(ear);
    let n = 12345 + ear * 999;
    let soft = 0;
    for (let i = 0; i < data.length; i++) {
      n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
      const t = i / data.length;
      soft += (n / 2147483648 - 1 - soft) * (0.55 - 0.4 * t); // walls swallow the sparkle first
      data[i] = soft * Math.pow(1 - t, 3.2) * Math.min(1, i / 300);
    }
  }
  return buffer;
}

/** One song's place to play: a volume knob, a spot for each player, an echo and a room. */
export class Stage {
  readonly out: GainNode;
  private spots = {} as Record<Who, AudioNode>;

  constructor(
    private ctx: BaseAudioContext,
    private bank: Bank,
    to: AudioNode,
    song: Song,
  ) {
    this.out = ctx.createGain();
    this.out.connect(to);
    const mix = ctx.createGain();
    mix.gain.value = ALL_TOGETHER * (song.loud ?? 1);
    mix.connect(this.out);

    // The echo: comes back three half beats later, quieter each time
    const echo = ctx.createDelay(2);
    echo.delayTime.value = Math.min(1.9, (60 / song.bpm) * 0.75);
    const again = ctx.createGain();
    again.gain.value = 0.34;
    const softer = ctx.createBiquadFilter();
    softer.type = 'lowpass';
    softer.frequency.value = 2600;
    echo.connect(softer).connect(again).connect(echo);
    softer.connect(mix);

    const room = ctx.createConvolver();
    room.buffer = roomFor(ctx);
    room.connect(mix);

    for (const who of Object.keys(PLACES) as Who[]) {
      const spot = ctx.createGain();
      let last: AudioNode = spot;
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = PLACES[who];
        last = spot.connect(pan);
      }
      last.connect(mix);
      this.send(last, echo, ECHO[who] * (song.echo ?? 0.15));
      this.send(last, room, ROOM[who] * (song.room ?? 0.2));
      this.spots[who] = spot;
    }
  }

  private send(from: AudioNode, to: AudioNode, amount: number): void {
    if (amount <= 0) return;
    const g = this.ctx.createGain();
    g.gain.value = amount;
    from.connect(g).connect(to);
  }

  /** Books one sound at an exact time. */
  book(cue: Cue, at: number): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.bank.get(keyOf(cue));
    if (cue.midi !== undefined) src.playbackRate.value = Math.pow(2, (cue.midi - sampleMidi(cue.midi)) / 12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(cue.loud, at);
    src.connect(g).connect(this.spots[cue.who]);
    src.start(at);
    if (!cue.play) return; // drums just ring
    const letGo = isHeld(cue.play) ? 0.07 : LET_GO[cue.who];
    const end = at + cue.secs - (isHeld(cue.play) ? 0.02 : 0);
    g.gain.setValueAtTime(cue.loud, Math.max(at + 0.01, end));
    g.gain.linearRampToValueAtTime(0, Math.max(at + 0.01, end) + letGo);
    src.stop(Math.max(at + 0.01, end) + letGo + 0.01);
  }
}

const rooms = new WeakMap<BaseAudioContext, AudioBuffer>();
function roomFor(ctx: BaseAudioContext): AudioBuffer {
  if (!rooms.has(ctx)) rooms.set(ctx, makeRoom(ctx));
  return rooms.get(ctx)!;
}

// --- The band --------------------------------------------------------------------------------

interface Playing {
  song: Song;
  score: Score;
  stage: Stage | null; // null until enough sounds have been made
  next: number; // which cue is next
  from: number; // when this time through the song started
  opening: Cue[]; // what has to be ready before we start
}

export class Band {
  private bank: Bank;
  private out: AudioNode;
  private now: Playing | null = null;
  private clock: ReturnType<typeof setInterval>;
  /** Called when a song that doesn't loop is over. */
  onEnd: (() => void) | null = null;

  constructor(
    private ctx: BaseAudioContext,
    to: AudioNode,
  ) {
    this.bank = new Bank(ctx);
    // If everybody is loud at once, this gently holds the volume down so it never crackles
    const squeeze = ctx.createDynamicsCompressor();
    squeeze.threshold.value = -14;
    squeeze.knee.value = 10;
    squeeze.ratio.value = 4;
    squeeze.attack.value = 0.006;
    squeeze.release.value = 0.18;
    squeeze.connect(to);
    this.out = squeeze;
    this.clock = setInterval(() => this.tick(), TICK_MS);
  }

  play(song: Song): void {
    this.stop();
    const score = arrange(song);
    this.bank.prepare(score);
    this.now = { song, score, stage: null, next: 0, from: 0, opening: score.cues.filter((c) => c.at < READY_SECS) };
  }

  stop(): void {
    const stage = this.now?.stage;
    this.now = null;
    if (!stage) return;
    const t = this.ctx.currentTime;
    stage.out.gain.cancelScheduledValues(t);
    stage.out.gain.setValueAtTime(stage.out.gain.value, t);
    stage.out.gain.linearRampToValueAtTime(0, t + FADE);
    setTimeout(() => stage.out.disconnect(), (FADE + LOOKAHEAD + 0.2) * 1000);
  }

  /** How far through the song we are, 0 to 1. */
  get progress(): number {
    const p = this.now;
    return p?.stage ? Math.max(0, (this.ctx.currentTime - p.from) / p.score.secs) : 0;
  }

  /** Switches the band off for good. */
  close(): void {
    this.stop();
    clearInterval(this.clock);
  }

  private tick(): void {
    const p = this.now;
    if (!p || this.ctx.state !== 'running') return;
    this.bank.work(p.stage ? 4 : 10);
    const now = this.ctx.currentTime;
    if (!p.stage) {
      if (!this.bank.ready(p.opening)) return;
      p.stage = new Stage(this.ctx, this.bank, this.out, p.song);
      p.from = now + 0.08;
    }
    const cues = p.score.cues;
    // Back from a pause (the iPad switched apps)? Carry on from here instead of rushing to catch up
    const late = now - (p.from + cues[p.next].at);
    if (late > 0.2) p.from += late + 0.05;
    while (p.from + cues[p.next].at < now + LOOKAHEAD) {
      p.stage.book(cues[p.next], p.from + cues[p.next].at);
      p.next++;
      if (p.next < cues.length) continue;
      if (!p.song.loop) {
        this.now = null;
        setTimeout(() => p.stage?.out.disconnect(), 5000); // (after the last notes have rung out)
        this.onEnd?.();
        return;
      }
      p.next = 0;
      p.from += p.score.secs;
    }
  }
}

/** Plays a whole song into a recording instead of the speakers (for checking how loud it is). */
export async function record(song: Song, secs?: number, only?: Who[]): Promise<AudioBuffer> {
  const score = arrange(song);
  const length = Math.min(secs ?? Infinity, score.secs) + 1;
  const ctx = new OfflineAudioContext(2, Math.ceil(length * 44100), 44100);
  const bank = new Bank(ctx);
  bank.prepare(score);
  const stage = new Stage(ctx, bank, ctx.destination, song);
  for (const c of score.cues) if (c.at < length && (!only || only.includes(c.who))) stage.book(c, c.at + 0.02);
  return ctx.startRendering();
}
