/** BOOMERANG BLADES (src/systems/boomerang.ts): out, round, and home again. */
import { describe, expect, it } from 'vitest';
import { BACK_SPEED, BLADE_LIFE, CATCH_DIST, bladeReach, bladeSpeed, caught, comingBack, homeward } from '../src/systems/boomerang';
import { NOSE_CANNONS } from '../src/data/noseCannons';

describe('a boomerang blade', () => {
  it('slows to a stop on the way out, then speeds up coming back', () => {
    expect(bladeSpeed(0, 900, 1)).toBe(900);
    expect(bladeSpeed(0.5, 900, 1)).toBe(450);
    expect(bladeSpeed(0.999, 900, 1)).toBeLessThan(5);
    expect(bladeSpeed(1.5, 900, 1)).toBeGreaterThan(bladeSpeed(1.1, 900, 1));
    expect(bladeSpeed(9, 900, 1)).toBe(900 * BACK_SPEED);
  });

  it('turns round at the right time', () => {
    expect(comingBack(0.9, 1)).toBe(false);
    expect(comingBack(1, 1)).toBe(true);
  });

  it('flies home to wherever the ship is now', () => {
    const v = homeward({ x: 100, y: 100 }, { x: 400, y: 500 }, 500);
    expect(v.vx).toBeCloseTo(300);
    expect(v.vy).toBeCloseTo(400);
  });

  it('is caught when it gets close to the ship', () => {
    expect(caught({ x: 0, y: 0 }, { x: CATCH_DIST - 1, y: 0 })).toBe(true);
    expect(caught({ x: 0, y: 0 }, { x: CATCH_DIST + 1, y: 0 })).toBe(false);
  });

  it('always gets home before it runs out of time, even from its furthest point', () => {
    const nose = NOSE_CANNONS.find((n) => n.id === 'nose.boomerang-blades')!;
    for (const level of nose.levels) {
      const { outSecs } = level.boomerang!;
      let left = bladeReach(level.shots[0].speed, outSecs);
      let age = outSecs;
      while (left > CATCH_DIST && age < 10) {
        left -= bladeSpeed(age, level.shots[0].speed, outSecs) / 60;
        age += 1 / 60;
      }
      expect(age).toBeLessThan(BLADE_LIFE);
    }
  });
});
