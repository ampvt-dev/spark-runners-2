/** LIGHT AND DARK (src/systems/light.ts): the headlight, the lanterns, and how dark the night may be. */
import { describe, expect, it } from 'vitest';
import {
  ALL_LANTERNS_BONUS, DARKEST, FLASH_SECS, HEADLIGHT, SPARK_DAY_SECS,
  beamHalfWidth, countLanterns, darknessNow, flashLeft, inHeadlight, lanternBonus, lightAt,
} from '../src/systems/light';
import { GROUND_TARGETS, LEVELS } from '../src/data/worlds';
import { getScenery } from '../src/data/registry';

const nightLevels = LEVELS.filter((l) => getScenery(l.scenery).night);

describe('the headlight', () => {
  const ship = { x: 384, y: 900 };

  it('points up the screen and gets wider further out', () => {
    expect(beamHalfWidth(0)).toBe(HEADLIGHT.startHalf);
    expect(beamHalfWidth(HEADLIGHT.reach)).toBe(HEADLIGHT.endHalf);
    expect(beamHalfWidth(300)).toBeGreaterThan(beamHalfWidth(100));
    expect(inHeadlight(ship, { x: 384, y: 500 })).toBe(true);
  });

  it('doesn’t shine behind the ship, out to the sides, or past its reach', () => {
    expect(inHeadlight(ship, { x: 384, y: 950 })).toBe(false);
    expect(inHeadlight(ship, { x: 700, y: 800 })).toBe(false);
    expect(inHeadlight(ship, { x: 384, y: 900 - HEADLIGHT.reach - 10 })).toBe(false);
  });
});

describe('round lights', () => {
  it('are brightest in the middle and fade to nothing at the edge', () => {
    const light = { x: 100, y: 100, radius: 200, strength: 1 };
    expect(lightAt(light, { x: 100, y: 100 })).toBe(1);
    expect(lightAt(light, { x: 200, y: 100 })).toBeCloseTo(0.5);
    expect(lightAt(light, { x: 300, y: 100 })).toBe(0);
    expect(lightAt(light, { x: 900, y: 900 })).toBe(0);
  });
});

describe('the dark', () => {
  it('is never darker than DARKEST, whatever a scenery asks for', () => {
    expect(darknessNow(1, Infinity)).toBe(DARKEST);
    expect(darknessNow(0.4, Infinity)).toBe(0.4);
  });

  it('turns to day at a Spark Burst, then creeps back', () => {
    expect(darknessNow(0.5, 0)).toBe(0);
    expect(darknessNow(0.5, SPARK_DAY_SECS / 2)).toBeLessThan(0.25);
    expect(darknessNow(0.5, SPARK_DAY_SECS)).toBe(0.5);
  });

  it('blinks away for a moment where a robot bursts', () => {
    expect(flashLeft(0)).toBe(1);
    expect(flashLeft(FLASH_SECS)).toBe(0);
    expect(flashLeft(99)).toBe(0);
  });

  it('every night level is moonlit, never pitch black', () => {
    expect(nightLevels.length).toBeGreaterThan(0);
    for (const l of nightLevels) {
      expect(getScenery(l.scenery).night!.dark, l.id).toBeGreaterThan(0);
      expect(getScenery(l.scenery).night!.dark, l.id).toBeLessThanOrEqual(DARKEST);
    }
  });
});

describe('lanterns', () => {
  it('are counted from the level’s ground list, and only lanterns count', () => {
    const ground = [{ at: 1, target: 'rustfall-lantern', x: 200 }, { at: 2, target: 'rustfall-junk-heap', x: 200 }, { at: 3, target: 'rustfall-lantern', x: 500 }];
    expect(countLanterns(ground, GROUND_TARGETS)).toBe(2);
    expect(countLanterns(undefined, GROUND_TARGETS)).toBe(0);
  });

  it('pay a bonus only when every one is lit', () => {
    expect(lanternBonus(5, 5)).toBe(ALL_LANTERNS_BONUS);
    expect(lanternBonus(4, 5)).toBe(0);
    expect(lanternBonus(0, 0)).toBe(0);
  });

  it('every night level has some, and day levels have none', () => {
    for (const l of LEVELS) {
      const n = countLanterns(l.ground, GROUND_TARGETS);
      if (nightLevels.includes(l)) expect(n, l.id).toBeGreaterThanOrEqual(6);
      else expect(n, l.id).toBe(0);
    }
  });

  it('the first level shows one before any robot arrives', () => {
    const first = LEVELS.find((l) => l.id === 'rustfall-1')!;
    const lantern = first.ground!.find((s) => s.target === 'rustfall-lantern')!;
    expect(lantern.at).toBeLessThan(Math.min(...first.waves.map((w) => w.at)));
  });
});
