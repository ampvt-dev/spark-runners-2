/**
 * SPARK RUNS: the race rules. No shooting, just flying!
 *
 *  - You steer left and right. The track comes to you.
 *  - Fly through a lantern gate and a LAMP lights up. More lamps = faster. A
 *    gold gate is smaller, but lights two. Miss a gate and two lamps go out.
 *  - Bump a Conebot and they ALL go out. (Conebots are fine. Just grumpy.)
 *  - Wind pushes you sideways.
 *  - EVERY SHIP IS JUST AS FAST here, whatever it cost. It's all about the pilot.
 *
 * GHOSTS: how fast you go only depends on which gates you hit and which cones
 * you bumped. So a whole race can be written down as a row of yes and no: that's
 * a ghost! Play the row back through the same rules and you get the same race,
 * with exactly the same time. (That's also why nobody can just make up a time.)
 *
 * The courses are in src/data/races.ts, ghost codes in src/systems/raceCode.ts,
 * and the screen is src/scenes/RaceScene.ts. No Phaser here, so
 * tests/race.test.ts can check every rule.
 */
import type { DifficultyId } from '../data/difficulty';
import { PIECES, RACE_COURSES, getCourse, type RaceCourse } from '../data/races';

export const RACE = {
  lamps: 5, // the most you can light
  slow: 400, // units a second with no lamps lit
  perLamp: 70, // and this much more for each lamp
  pull: 2.4, // how quickly you get up to speed
  missed: 2, // lamps that go out when you miss a gate
  bump: 0.4, // bumping a Conebot leaves you this much of your speed
  side: 950, // how fast a ship can slide sideways
  wind: 170, // how hard the wind pushes
  swing: 80, // how far a swinging gate goes each way
  walk: 110, // and a walking Conebot
  row: 240, // how long one line of a course is
  spots: 11,
};

/** The clock goes in little steps of this many seconds, so a race is the same on every iPad. */
export const STEP = 1 / 120;

/** Half of a gate's opening. Cadets get a little more. Shh! */
export const GATE_HALF: Record<DifficultyId, number> = { cadet: 78, ace: 64 };
export const GOLD_HALF: Record<DifficultyId, number> = { cadet: 54, ace: 42 };
/** How close you can get to the middle of a Conebot. */
export const CONE_REACH: Record<DifficultyId, number> = { cadet: 44, ace: 52 };

export interface TrackItem {
  kind: 'gate' | 'gold' | 'cone';
  at: number; // how far along the track
  x: number; // the middle of where it is
  sway: number; // how far it moves each way (0 = it stays put)
}

export interface Track {
  course: RaceCourse;
  items: TrackItem[];
  winds: { from: number; to: number; way: -1 | 1 }[];
  length: number;
}

const LETTERS: Record<string, Pick<TrackItem, 'kind' | 'sway'>> = {
  G: { kind: 'gate', sway: 0 },
  S: { kind: 'gate', sway: RACE.swing },
  '*': { kind: 'gold', sway: 0 },
  c: { kind: 'cone', sway: 0 },
  m: { kind: 'cone', sway: RACE.walk },
};

/** Where a spot (0 to 10) is on the screen. The middle one is 5. */
export const spotX = (spot: number) => 384 + (spot - 5) * 62;

const tracks = new Map<string, Track>();

/** Turns a course's letters into things on a track. */
export function trackOf(course: RaceCourse): Track {
  const known = tracks.get(course.id);
  if (known) return known;
  const items: TrackItem[] = [];
  const winds: Track['winds'] = [];
  let row = 3; // a little run-up
  for (const name of course.pieces) {
    const flip = name.startsWith('!');
    const piece: readonly string[] = PIECES[name.replace('!', '') as keyof typeof PIECES];
    for (const line of piece) {
      const at = row * RACE.row;
      [...line.slice(0, RACE.spots)].forEach((letter, i) => {
        const thing = LETTERS[letter];
        if (thing) items.push({ ...thing, at, x: spotX(flip ? 10 - i : i) });
      });
      const wind = line[RACE.spots];
      if (wind) {
        const way = (wind === '>') !== flip ? 1 : -1;
        const last = winds[winds.length - 1];
        if (last && last.way === way && last.to === at) last.to = at + RACE.row;
        else winds.push({ from: at, to: at + RACE.row, way });
      }
      row++;
    }
  }
  const track = { course, items, winds, length: (row + 1) * RACE.row };
  tracks.set(course.id, track);
  return track;
}

export const isGate = (item: TrackItem) => item.kind !== 'cone';

/** Where a thing is after `secs` seconds of racing (some of them move). */
export function itemX(item: TrackItem, secs: number): number {
  return item.sway === 0 ? item.x : item.x + Math.sin(secs * 2.4 + item.at) * item.sway;
}

/** The wind at this spot on the track, in units a second (minus = it blows left). */
export function windAtSpot(track: Track, d: number): number {
  const wind = track.winds.find((w) => d >= w.from && d < w.to);
  return wind ? wind.way * RACE.wind : 0;
}

/** Did a ship at `x` hit this? (Good news for a gate, bad news for a Conebot.) */
export function touches(item: TrackItem, x: number, secs: number, who: DifficultyId): boolean {
  const reach = item.kind === 'gate' ? GATE_HALF : item.kind === 'gold' ? GOLD_HALF : CONE_REACH;
  return Math.abs(itemX(item, secs) - x) <= reach[who];
}

// --- Racing --------------------------------------------------------------------------------

/** Something happened: we flew through (or past) this thing. */
export interface RaceEvent {
  item: TrackItem;
  touched: boolean;
}

/** One ship's race. It's the same for you, for Vega and for every ghost: only who decides "touched?" is different. */
export class RaceRun {
  d = 0; // how far along the track
  speed = 0;
  lamps = 0;
  /** What happened at each thing so far: true = we touched it. This IS the ghost. */
  touched: boolean[] = [];
  private steps = 0;
  private spare = 0; // seconds that didn't fill a whole step yet
  private finishedAt: number | null = null;

  constructor(readonly track: Track) {}

  get secs(): number {
    return this.steps * STEP;
  }
  /** The finishing time in hundredths of a second, or null if we're still racing. */
  get time(): number | null {
    return this.finishedAt;
  }

  /** Races on for `secs` seconds. `decide` says if we touch the thing we're passing. */
  update(secs: number, decide: (item: TrackItem, number: number, secs: number) => boolean): RaceEvent[] {
    const events: RaceEvent[] = [];
    this.spare += secs;
    while (this.spare >= STEP && this.finishedAt === null) {
      this.spare -= STEP;
      this.steps++;
      this.speed += (RACE.slow + RACE.perLamp * this.lamps - this.speed) * RACE.pull * STEP;
      this.d += this.speed * STEP;
      for (let item = this.next; item && item.at <= this.d; item = this.next) {
        const touched = decide(item, this.touched.length, this.secs);
        this.touched.push(touched);
        this.pass(item, touched);
        events.push({ item, touched });
      }
      if (this.d >= this.track.length) this.finishedAt = Math.round((this.secs - (this.d - this.track.length) / this.speed) * 100);
    }
    return events;
  }

  /** The next thing on the track (nothing after the last one). */
  get next(): TrackItem | undefined {
    return this.track.items[this.touched.length];
  }

  private pass(item: TrackItem, touched: boolean): void {
    if (item.kind === 'cone') {
      if (!touched) return;
      this.lamps = 0;
      this.speed *= RACE.bump;
    } else if (touched) {
      this.lamps = Math.min(RACE.lamps, this.lamps + (item.kind === 'gold' ? 2 : 1));
    } else if (!this.twin(item)) {
      this.lamps = Math.max(0, this.lamps - RACE.missed);
    }
  }

  /** Two gates side by side? You can only fly through one, so missing the other is fine. */
  private twin(item: TrackItem): boolean {
    return this.track.items.some((other, i) => other !== item && isGate(other) && other.at === item.at && (this.touched[i] ?? true));
  }
}

// --- Ghosts ----------------------------------------------------------------------------------

/** A ghost: a race written down, and whose it was. */
export interface Ghost {
  name: string;
  hull: string;
  paint: string;
  touched: boolean[];
}

/** Plays a ghost's race. Call update() every frame, and ask where it is. */
export class GhostRun {
  readonly run: RaceRun;
  private path: { at: number; x: number }[] = [];

  constructor(
    track: Track,
    private touched: boolean[],
  ) {
    this.run = new RaceRun(track);
    // Ghosts fly through the middle of every gate they hit. A quick race by themselves finds out when (some gates move).
    const scout = new RaceRun(track);
    this.path.push({ at: 0, x: 384 });
    while (scout.time === null) {
      for (const { item, touched: hit } of scout.update(STEP, (_, i) => touched[i] ?? false)) {
        const x = itemX(item, scout.secs);
        if (hit) this.path.push({ at: item.at, x });
        else if (isGate(item) && !track.items.some((o, i) => o !== item && o.at === item.at && isGate(o) && touched[i])) this.path.push({ at: item.at, x: x < 384 ? x + 130 : x - 130 }); // just missed!
      }
    }
    this.path.push({ at: track.length, x: 384 });
  }

  update(secs: number): void {
    this.run.update(secs, (_, i) => this.touched[i] ?? false);
  }

  /** Where the ghost is on the screen, side to side. */
  get x(): number {
    const { d } = this.run;
    const i = this.path.findIndex((p) => p.at > d);
    if (i <= 0) return 384;
    const [a, b] = [this.path[i - 1], this.path[i]];
    const k = (d - a.at) / (b.at - a.at);
    return a.x + (b.x - a.x) * k * k * (3 - 2 * k); // starts and stops gently
  }
}

/** The time a written-down race takes, in hundredths of a second. */
export function raceTime(track: Track, touched: boolean[]): number {
  const run = new RaceRun(track);
  while (run.time === null) run.update(1, (_, i) => touched[i] ?? false);
  return run.time;
}

/** Vega's race: every gate except the ones she's too busy waving for, and no Conebots. Two gates side by side? She takes the gold one. */
export function vegaRun(course: RaceCourse): boolean[] {
  const { items } = trackOf(course);
  let gate = 0;
  let lastAt = -1;
  return items.map((item) => {
    if (!isGate(item)) return false;
    if (item.at !== lastAt) gate++; // (side by side count as one)
    lastAt = item.at;
    const pair = items.filter((o) => isGate(o) && o.at === item.at);
    return !course.vegaMisses.includes(gate) && (pair.length === 1 || item.kind === 'gold');
  });
}
export const vegaTime = (course: RaceCourse) => raceTime(trackOf(course), vegaRun(course));

/** 4523 → "45.23" and 6250 → "1:02.50" */
export function timeText(hundredths: number): string {
  const mins = Math.floor(hundredths / 6000);
  const secs = ((hundredths % 6000) / 100).toFixed(2);
  return mins ? `${mins}:${secs.padStart(5, '0')}` : secs;
}

// --- Cups ------------------------------------------------------------------------------------

/** 0 = none yet, 1 = bronze (you finished!), 2 = silver (close to Vega), 3 = gold (you beat her). */
export type Cup = 0 | 1 | 2 | 3;
export const CUP_NAMES = ['No cup yet', 'Bronze cup', 'Silver cup', 'Gold cup'];
/** Silver: no more than this many times Vega's time. */
export const SILVER = 1.12;
/** The scrap for winning each cup the first time. Win gold straight away and you get all three. */
export const CUP_SCRAP = [0, 150, 250, 400];

export function cupFor(course: RaceCourse, time: number): Cup {
  const vega = vegaTime(course);
  return time < vega ? 3 : time <= vega * SILVER ? 2 : 1;
}

// --- What a pilot's save remembers ----------------------------------------------------------------

export interface BestRace {
  time: number;
  touched: string; // the ghost: one 1 or 0 for each thing on the track
  hull: string;
  paint: string;
}

export interface RaceRecord {
  best: Record<string, BestRace>; // by course id
  cups: Record<string, number>; // by course id (these are in save codes; the ghosts aren't)
  friends: Record<string, string>; // the last friend's ghost code typed in, by course id
}

export const newRaceRecord = (): RaceRecord => ({ best: {}, cups: {}, friends: {} });

export const toBits = (touched: boolean[]) => touched.map((t) => (t ? '1' : '0')).join('');
export const fromBits = (bits: string) => [...bits].map((b) => b === '1');

/** Throws out anything that doesn't fit: a course that isn't there any more, or a ghost from before a course changed. */
export function repairRaces(races: RaceRecord): void {
  const isCourse = (id: string) => RACE_COURSES.some((c) => c.id === id);
  for (const [id, best] of Object.entries(races.best)) {
    const fits = isCourse(id) && typeof best?.touched === 'string' && best.touched.length === trackOf(getCourse(id)).items.length;
    if (!fits) delete races.best[id];
    else best.time = raceTime(trackOf(getCourse(id)), fromBits(best.touched)); // the rules decide, not the save
  }
  for (const [id, cup] of Object.entries(races.cups)) if (!isCourse(id) || ![1, 2, 3].includes(cup)) delete races.cups[id];
  for (const [id, code] of Object.entries(races.friends)) if (!isCourse(id) || typeof code !== 'string') delete races.friends[id];
}

/** What a finished race won. */
export interface RaceResult {
  time: number;
  cup: Cup; // for this race
  newCup: boolean; // better than any cup on this course before
  newBest: boolean;
  before: number | null; // the best time before this race
  scrap: number;
}

/** A pilot finished! Keeps their best ghost and cup, and pays the scrap for any new cups. */
export function recordRace(p: { scrap: number; races: RaceRecord; loadout: { hull: string; paint: string } }, course: RaceCourse, touched: boolean[]): RaceResult {
  const time = raceTime(trackOf(course), touched);
  const before = p.races.best[course.id]?.time ?? null;
  const newBest = before === null || time < before;
  if (newBest) p.races.best[course.id] = { time, touched: toBits(touched), hull: p.loadout.hull, paint: p.loadout.paint };
  const cup = cupFor(course, time);
  const had = p.races.cups[course.id] ?? 0;
  const scrap = CUP_SCRAP.slice(had + 1, cup + 1).reduce((sum, n) => sum + n, 0);
  if (cup > had) p.races.cups[course.id] = cup;
  p.scrap += scrap;
  return { time, cup, newCup: cup > had, newBest, before, scrap };
}

/** A course opens once you've cleared its world's first level. */
export function courseOpen(p: { campaign: { levelsDone: string[] } }, course: RaceCourse): boolean {
  return p.campaign.levelsDone.includes(`${course.worldId}-1`);
}

export const goldCups = (races: RaceRecord) => Object.values(races.cups).filter((cup) => cup === 3).length;
