import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { SONGS } from '../src/data/music';
import { BOSSES, LEVELS } from '../src/data/worlds';
import { SNOWY_GROUNDS, isHolidayTime, isNewYearsEve, isSnowingOn, titleSong } from '../src/systems/holiday';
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
