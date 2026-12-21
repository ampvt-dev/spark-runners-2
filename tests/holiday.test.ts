import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { SONGS } from '../src/data/music';
import { BOSSES, LEVELS } from '../src/data/worlds';
import { BIG_PRESENT_ARMOR, BOW_EVERY, SNOWY_GROUNDS, bowFor, holidayKey, isHolidayTime, isHolidayVersion, isNewYearsEve, isSnowingOn, presentFor, titleSong } from '../src/systems/holiday';
import { radioSongs } from '../src/systems/station';
import { newProfile } from '../src/systems/save';

const on = (year: number, month: number, day: number, hour = 12, minute = 0) => new Date(year, month - 1, day, hour, minute);

describe('holiday time', () => {
  it('starts on December 1 and ends when New Year\'s Eve does', () => {
    expect(isHolidayTime(on(2026, 11, 30, 23, 59))).toBe(false);
    expect(isHolidayTime(on(2026, 12, 1, 0, 0))).toBe(true);
    expect(isHolidayTime(on(2026, 12, 25))).toBe(true);
    expect(isHolidayTime(on(2026, 12, 31, 23, 59))).toBe(true);
    expect(isHolidayTime(on(2027, 1, 1, 0, 0))).toBe(false);
    expect(isHolidayTime(on(2027, 7, 4))).toBe(false);
  });

  it('comes back every year', () => {
    for (const year of [2027, 2028, 2035]) expect(isHolidayTime(on(year, 12, 10))).toBe(true);
  });

  it('has fireworks on New Year\'s Eve only', () => {
    expect(isNewYearsEve(on(2026, 12, 30, 23, 59))).toBe(false);
    expect(isNewYearsEve(on(2026, 12, 31, 0, 0))).toBe(true);
    expect(isNewYearsEve(on(2027, 1, 1, 0, 0))).toBe(false);
    expect(isNewYearsEve(on(2026, 10, 31))).toBe(false);
  });

  it('snows outdoors, in December only', () => {
    expect(isSnowingOn('bg-rustfall-night-far', on(2026, 12, 20))).toBe(true);
    expect(isSnowingOn('bg-rustfall-night-far', on(2027, 1, 2))).toBe(false);
    expect(isSnowingOn('bg-geode-shaft-far', on(2026, 12, 20))).toBe(false); // down a mine!
    for (const ground of SNOWY_GROUNDS) expect(ASSETS.some((a) => a.key === ground), ground).toBe(true);
  });

  it('has its own song, which goes away again afterwards', () => {
    expect(titleSong(on(2026, 12, 24))).toBe('holiday');
    expect(titleSong(on(2027, 1, 1))).toBe('title');
    for (const day of [on(2026, 12, 24), on(2027, 1, 1)]) expect(SONGS.some((s) => s.id === titleSong(day))).toBe(true);
    const p = newProfile(1, 'Test', 'hero-1', 'cadet');
    expect(radioSongs(p, LEVELS, BOSSES, on(2026, 12, 24))).toContain('holiday');
    expect(radioSongs(p, LEVELS, BOSSES, on(2027, 1, 1))).not.toContain('holiday');
  });
});

describe('Christmas pictures', () => {
  it('shows the Christmas version in December, and the usual one the rest of the year', () => {
    expect(holidayKey('portrait-hero-1-neutral', on(2026, 12, 20))).toBe('portrait-hero-1-neutral-holiday');
    expect(holidayKey('portrait-hero-1-neutral', on(2027, 1, 1))).toBe('portrait-hero-1-neutral');
    expect(holidayKey('bg-title-holiday', on(2026, 12, 20))).toBe('bg-title-holiday'); // never "-holiday-holiday"
  });

  it('has a usual picture for every Christmas one, the same size', () => {
    const christmas = ASSETS.filter((a) => a.kind === 'image' && isHolidayVersion(a.key));
    expect(christmas.length).toBe(34); // 20 faces, 3 screens, the logo and 10 Station rooms
    for (const a of christmas) {
      const usual = ASSETS.find((b) => b.key === a.key.replace(/-holiday$/, ''));
      expect(usual, a.key).toBeDefined();
      if (usual?.kind === 'image' && a.kind === 'image') expect(a.size, a.key).toEqual(usual.size);
    }
  });

  it('dresses all six pilots and every mood of Sprocket', () => {
    for (let n = 1; n <= 6; n++) expect(ASSETS.some((a) => a.key === `portrait-hero-${n}-neutral-holiday`)).toBe(true);
    for (const mood of ['neutral', 'happy', 'worried', 'panic']) expect(ASSETS.some((a) => a.key === `portrait-droid-${mood}-holiday`)).toBe(true);
  });
});

describe('robots with bows', () => {
  const december = on(2026, 12, 20);
  const ids = Array.from({ length: 2000 }, (_, i) => `w${Math.floor(i / 8)}-${i % 8}`);
  const robot = {};

  it('puts a bow on about one robot in ten, in December only', () => {
    const bows = ids.filter((id) => bowFor(id, robot, false, december) !== null).length;
    expect(bows / ids.length).toBeGreaterThan(0.5 / BOW_EVERY);
    expect(bows / ids.length).toBeLessThan(1.5 / BOW_EVERY);
    expect(ids.filter((id) => bowFor(id, robot, false, on(2027, 1, 2)) !== null)).toEqual([]);
  });

  it('picks the same robots every time (so co-op iPads agree), in red and green', () => {
    const first = ids.map((id) => bowFor(id, robot, false, december));
    expect(ids.map((id) => bowFor(id, robot, false, december))).toEqual(first);
    expect(new Set(first.filter(Boolean))).toEqual(new Set(['red', 'green']));
  });

  it("never dresses up ground targets, lanterns, Magpie Bots, runaways or a secret's robots", () => {
    const dressed = ids.find((id) => bowFor(id, robot, false, december) !== null)!;
    expect(bowFor(dressed, { ground: true }, false, december)).toBeNull();
    expect(bowFor(dressed, { lantern: 'enemy-lantern-lit' }, false, december)).toBeNull();
    expect(bowFor(dressed, { thief: {} }, false, december)).toBeNull();
    expect(bowFor(dressed, { runaway: true }, false, december)).toBeNull();
    expect(bowFor(dressed, robot, true, december)).toBeNull();
  });

  it('drops a present, and a bigger one from a tough robot', () => {
    expect(presentFor(3)).toEqual({ kind: 'present', scrap: 25 });
    expect(presentFor(BIG_PRESENT_ARMOR)).toEqual({ kind: 'present-big', scrap: 50 });
    for (const kind of ['present', 'present-big']) expect(ASSETS.some((a) => a.key === `pickup-${kind}`)).toBe(true);
  });
});
