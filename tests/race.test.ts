// Spark Runs: the courses, the racing rules, ghosts and their codes.
import { describe, expect, it } from 'vitest';
import { HULLS } from '../src/data/hulls';
import { PAINTS } from '../src/data/cosmetics';
import { PIECES, RACE_COURSES, VEGA, getCourse } from '../src/data/races';
import { SCENERY, WORLDS } from '../src/data/worlds';
import { CALM } from '../src/systems/wind';
import { trusted } from '../src/systems/coop';
import { goalText, statValue } from '../src/systems/milestones';
import { COURSE_VERSION, GHOST_CODE_MAX, ghostCodeLength, makeGhostCode, readGhostCode } from '../src/systems/raceCode';
import {
  CUP_SCRAP, GATE_HALF, GOLD_HALF, GhostRun, RACE, RaceRun, SILVER, STEP, courseOpen, cupFor, fromBits, isGate, itemX, newRaceRecord, raceTime, recordRace, repairRaces, spotX, timeText,
  toBits, touches, trackOf, vegaRun, vegaTime, windAtSpot,
} from '../src/systems/race';
import { newProfile } from '../src/systems/save';
import { makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { MAX_WORDS, wordCount } from '../src/systems/story';

const TOP_SPEED = RACE.slow + RACE.perLamp * RACE.lamps;

describe('the courses', () => {
  it('there is one for each world on the path, over a background that exists', () => {
    const path = WORLDS.filter((w) => !w.hidden && !w.supernovaOnly).map((w) => w.id);
    expect(RACE_COURSES.map((c) => c.worldId)).toEqual(path);
    for (const c of RACE_COURSES) expect(SCENERY[c.scenery], c.id).toBeDefined();
  });

  it('have pieces drawn neatly: 11 spots on every line, and only letters we know', () => {
    for (const [name, lines] of Object.entries(PIECES)) for (const line of lines) expect(line, `${name}: ${line}`).toMatch(/^[.GS*cm]{11}[<>]?$/);
  });

  it('take about a minute or less', () => {
    for (const c of RACE_COURSES) {
      const secs = vegaTime(c) / 100;
      expect(secs, c.id).toBeGreaterThan(32);
      expect(secs, c.id).toBeLessThan(65);
    }
  });

  it('every gate can be reached from the one before, even at top speed and against the wind', () => {
    for (const c of RACE_COURSES) {
      const { items } = trackOf(c);
      const rows = [...new Set(items.filter(isGate).map((i) => i.at))];
      for (let r = 1; r < rows.length; r++) {
        const from = items.filter((i) => isGate(i) && i.at === rows[r - 1]);
        const to = items.filter((i) => isGate(i) && i.at === rows[r]);
        const secs = (rows[r] - rows[r - 1]) / TOP_SPEED;
        // From the worst gate there, to the nearest gate here
        const far = Math.max(...from.map((a) => Math.min(...to.map((b) => Math.abs(a.x - b.x) + a.sway + b.sway - GOLD_HALF.ace))));
        expect(far / secs + RACE.wind, `${c.id}, gate row ${r}`).toBeLessThan(RACE.side * 0.85);
      }
    }
  });

  it('never put a Conebot in a gate', () => {
    for (const c of RACE_COURSES) {
      const { items } = trackOf(c);
      for (const cone of items.filter((i) => !isGate(i))) {
        for (const gate of items.filter((i) => isGate(i) && i.at === cone.at)) expect(Math.abs(cone.x - gate.x), c.id).toBeGreaterThan(GATE_HALF.cadet + 40);
      }
    }
  });

  it('have short, silly blurbs', () => {
    for (const c of RACE_COURSES) expect(wordCount(c.blurb), c.blurb).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('open when you clear the first level of their world', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    expect(RACE_COURSES.filter((c) => courseOpen(p, c))).toEqual([]);
    p.campaign.levelsDone.push('rustfall-1', 'cloudtop-1');
    expect(RACE_COURSES.filter((c) => courseOpen(p, c)).map((c) => c.worldId)).toEqual(['rustfall', 'cloudtop']);
  });
});

describe('racing', () => {
  const track = trackOf(RACE_COURSES[0]);
  const all = (yes: (i: number) => boolean) => track.items.map((item, i) => isGate(item) && yes(i));

  it('gates light lamps, and lamps make you faster', () => {
    const run = new RaceRun(track);
    while (run.lamps < RACE.lamps) run.update(STEP, (item) => isGate(item));
    expect(run.touched.filter(Boolean).length).toBe(RACE.lamps);
    run.update(1.5, (item) => isGate(item));
    expect(run.speed).toBeGreaterThan(RACE.slow + RACE.perLamp * (RACE.lamps - 1));
    expect(run.speed).toBeLessThanOrEqual(TOP_SPEED);
  });

  it('missing a gate puts two lamps out, and a Conebot puts them all out', () => {
    const run = new RaceRun(track);
    while (run.lamps < 4) run.update(STEP, isGate);
    const before = run.touched.length;
    while (run.touched.length === before) run.update(STEP, () => false);
    expect(run.lamps).toBe(2);

    const bumpy = trackOf(getCourse('race-emberforge'));
    const b = new RaceRun(bumpy);
    while (isGate(b.next!)) b.update(STEP, () => true);
    const fast = b.speed;
    while (b.touched.length === 0 || isGate(bumpy.items[b.touched.length - 1])) b.update(STEP, () => true);
    expect(b.lamps).toBe(0);
    expect(b.speed).toBeLessThan(fast * 0.6);
  });

  it('two gates side by side: catch either one and no lamps go out', () => {
    const course = { ...RACE_COURSES[0], id: 'test-choose', pieces: ['start', 'start', 'choose'] as const };
    const pair = trackOf(course as unknown as (typeof RACE_COURSES)[0]);
    const lampsAfter = (left: boolean, right: boolean) => {
      const run = new RaceRun(pair);
      while (run.time === null) run.update(STEP, (item) => (pair.items.filter((o) => o.at === item.at).length < 2 ? true : item.x < 384 ? left : right));
      return run.lamps;
    };
    expect(lampsAfter(true, false)).toBe(RACE.lamps);
    expect(lampsAfter(false, true)).toBe(RACE.lamps);
    expect(lampsAfter(false, false)).toBe(RACE.lamps - RACE.missed);
  });

  it('a perfect race beats a sloppy one, and everybody finishes', () => {
    const perfect = raceTime(track, all(() => true));
    const sloppy = raceTime(track, all((i) => i % 3 > 0));
    const asleep = raceTime(track, all(() => false));
    expect(perfect).toBeLessThan(sloppy);
    expect(sloppy).toBeLessThan(asleep);
    expect(asleep / 100).toBeLessThan(100);
  });

  it('the same race takes the same time on a slow iPad and a fast one', () => {
    const touched = all((i) => i % 5 !== 2);
    const timeAt = (fps: number) => {
      const run = new RaceRun(track);
      while (run.time === null) run.update(1 / fps, (_, i) => touched[i]);
      return run.time;
    };
    expect(timeAt(60)).toBe(raceTime(track, touched));
    expect(timeAt(30)).toBe(timeAt(60));
    expect(timeAt(17)).toBe(timeAt(60));
  });

  it('Cadets get slightly wider gates', () => {
    const gate = track.items.find((i) => i.kind === 'gate')!;
    expect(touches(gate, gate.x + 70, 0, 'cadet')).toBe(true);
    expect(touches(gate, gate.x + 70, 0, 'ace')).toBe(false);
  });

  it('the wind blows where the course says, the other way round when a piece is flipped', () => {
    const windy = trackOf(getCourse('race-cloudtop'));
    expect(new Set(windy.winds.map((w) => w.way))).toEqual(new Set([1, -1]));
    const w = windy.winds[0];
    expect(windAtSpot(windy, w.from + 1)).toBe(w.way * RACE.wind);
    expect(windAtSpot(windy, w.from - 1) + CALM.push).toBe(0);
  });

  it('times read like a race clock', () => {
    expect(timeText(4523)).toBe('45.23');
    expect(timeText(6250)).toBe('1:02.50');
    expect(timeText(6005)).toBe('1:00.05');
  });
});

describe('Vega Vroom', () => {
  it('flies a real ship, never bumps a Conebot, and misses only the gates she waves at', () => {
    expect(HULLS.some((h) => h.id === VEGA.hull)).toBe(true);
    expect(PAINTS.some((p) => p.id === VEGA.paint)).toBe(true);
    for (const c of RACE_COURSES) {
      const { items } = trackOf(c);
      const run = vegaRun(c);
      expect(items.some((item, i) => item.kind === 'cone' && run[i])).toBe(false);
      const rows = new Set(items.filter(isGate).map((i) => i.at)).size;
      const hit = new Set(items.filter((item, i) => isGate(item) && run[i]).map((i) => i.at)).size;
      expect(rows - hit, c.id).toBe(c.vegaMisses.length);
    }
  });

  it('can be beaten: there is always some time to spare over a perfect race', () => {
    for (const c of RACE_COURSES) {
      const { items } = trackOf(c);
      const perfect = raceTime(trackOf(c), items.map((item) => isGate(item) && (item.kind === 'gold' || !items.some((o) => o !== item && isGate(o) && o.at === item.at))));
      expect(vegaTime(c) - perfect, c.id).toBeGreaterThan(120); // more than a second
    }
  });
});

describe('ghosts', () => {
  const course = RACE_COURSES[3];
  const track = trackOf(course);

  it('fly through the gates they hit', () => {
    const touched = vegaRun(course);
    const ghost = new GhostRun(track, touched);
    let checked = 0;
    while (ghost.run.time === null) {
      const n = ghost.run.touched.length;
      ghost.update(STEP);
      for (let i = n; i < ghost.run.touched.length; i++) {
        const item = track.items[i];
        if (!isGate(item) || !touched[i]) continue;
        checked++;
        expect(Math.abs(ghost.x - itemX(item, ghost.run.secs))).toBeLessThan(30);
      }
    }
    expect(checked).toBeGreaterThan(20);
    expect(ghost.run.time).toBe(vegaTime(course));
  });

  it('fit in a code of about 20 letters, and come back the same', () => {
    for (const c of RACE_COURSES) {
      const ghost = { course: c, callsign: { adj: 3, noun: 11 }, hull: 'hull.shellback', paint: 'paint.sky-blue', touched: trackOf(c).items.map((_, i) => i % 7 !== 3) };
      const code = makeGhostCode(ghost);
      const letters = code.replace(/-/g, '');
      expect(letters.length).toBe(ghostCodeLength(c));
      expect(letters.length).toBeLessThanOrEqual(24);
      expect(readGhostCode(code.toLowerCase().replace(/-/g, ' '))).toEqual({ ok: true, ghost });
    }
    expect(GHOST_CODE_MAX).toBeGreaterThan(12);
  });

  it('a typo is caught, and so is a save code', () => {
    const code = makeGhostCode({ course, callsign: { adj: 0, noun: 0 }, hull: VEGA.hull, paint: VEGA.paint, touched: vegaRun(course) });
    for (let i = 0; i < code.length; i++) {
      if (code[i] === '-') continue;
      const typo = code.slice(0, i) + (code[i] === '7' ? '8' : '7') + code.slice(i + 1);
      expect(readGhostCode(typo).ok, typo).toBe(false);
    }
    expect(readGhostCode('')).toEqual({ ok: false, reason: 'empty' });
    expect(readGhostCode('HELLO')).toEqual({ ok: false, reason: 'typo' });
    const saveCode = makeSaveCode(newProfile(1, 'Bolt', 'hero-1', 'cadet'));
    expect(readGhostCode(saveCode).ok).toBe(false);
    expect(readSaveCode(code, 1).ok).toBe(false);
  });

  it('can be numbered: the courses and versions still fit', () => {
    expect(RACE_COURSES.length).toBeLessThanOrEqual(15);
    expect(COURSE_VERSION).toBeLessThanOrEqual(7);
  });
});

describe('cups and records', () => {
  const course = RACE_COURSES[0];
  const { items } = trackOf(course);
  const perfect = items.map((i) => isGate(i));
  const poor = items.map((i, n) => isGate(i) && n % 2 === 0);

  it('bronze for finishing, silver for getting close to Vega, gold for beating her', () => {
    const vega = vegaTime(course);
    expect(cupFor(course, vega - 1)).toBe(3);
    expect(cupFor(course, vega)).toBe(2);
    expect(cupFor(course, Math.floor(vega * SILVER))).toBe(2);
    expect(cupFor(course, vega * 3)).toBe(1);
  });

  it('pay scrap once for each cup, and keep the best ghost', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'ace');
    const first = recordRace(p, course, poor);
    expect(first).toMatchObject({ cup: 1, newCup: true, newBest: true, before: null, scrap: CUP_SCRAP[1] });
    const second = recordRace(p, course, perfect);
    expect(second).toMatchObject({ cup: 3, newCup: true, newBest: true, scrap: CUP_SCRAP[2] + CUP_SCRAP[3] });
    const third = recordRace(p, course, poor);
    expect(third).toMatchObject({ newCup: false, newBest: false, scrap: 0 });
    expect(p.scrap).toBe(CUP_SCRAP[1] + CUP_SCRAP[2] + CUP_SCRAP[3]);
    expect(p.races.best[course.id].time).toBe(second.time);
    expect(fromBits(p.races.best[course.id].touched)).toEqual(perfect);
    expect(statValue(p, 'cups')).toBe(1);
    expect(goalText({ stat: 'cups', count: 7 })).toBe('Win 7 gold cups in Spark Runs');
  });

  it('a mixed-up save is tidied, and the rules decide the time', () => {
    const races = newRaceRecord();
    races.best[course.id] = { time: 1, touched: toBits(perfect), hull: 'hull.zipwing', paint: 'paint.amber' };
    races.best['race-moon'] = { time: 1, touched: '1', hull: '', paint: '' };
    races.best[RACE_COURSES[1].id] = { time: 1, touched: '101', hull: '', paint: '' };
    races.cups = { [course.id]: 3, [RACE_COURSES[1].id]: 9, 'race-moon': 1 };
    repairRaces(races);
    expect(Object.keys(races.best)).toEqual([course.id]);
    expect(races.best[course.id].time).toBe(raceTime(trackOf(course), perfect));
    expect(races.cups).toEqual({ [course.id]: 3 });
  });

  it('the cups are in save codes', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    const without = makeSaveCode(p).length;
    p.races.cups = { 'race-rustfall': 3, 'race-carnival': 1 };
    const code = makeSaveCode(p);
    expect(code.length - without).toBeLessThanOrEqual(12);
    const back = readSaveCode(code, 1);
    expect(back.ok && back.profile.races.cups).toEqual(p.races.cups);
  });
});

describe('racing together', () => {
  it('only the host picks the course and says go', () => {
    for (const type of ['race', 'raceGo'] as const) {
      expect(trusted(type, 0)).toBe(true);
      expect(trusted(type, 1)).toBe(false);
    }
    for (const type of ['raceReady', 'racer', 'raceDone'] as const) expect(trusted(type, 2)).toBe(true);
  });
});

it('the middle spot is the middle of the screen', () => expect(spotX(5)).toBe(384));
