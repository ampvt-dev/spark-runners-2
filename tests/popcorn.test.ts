/** POPCORN (src/systems/popcorn.ts): how the Popcorn Popper's kernels pop. */
import { describe, expect, it } from 'vitest';
import { FACE_FULL, kernelDamage, popAngles, popShots, readyToPop } from '../src/systems/popcorn';

const pop = { after: 0.45, count: 4, spread: 33, speed: 900, damage: 2 };

describe('a popcorn kernel', () => {
  it('pops into shots spread evenly, the same on both sides', () => {
    expect(popAngles(4, 33)).toEqual([-33, -11, 11, 33]);
    expect(popAngles(1, 33)).toEqual([0]);
    expect(popAngles(3, 30).reduce((a, b) => a + b, 0)).toBe(0);
  });

  it('pops by itself after a moment', () => {
    expect(readyToPop(0.2, pop)).toBe(false);
    expect(readyToPop(0.45, pop)).toBe(true);
  });

  it('every little shot flies up the screen, at full speed', () => {
    const shots = popShots(pop);
    expect(shots).toHaveLength(4);
    for (const s of shots) {
      expect(s.vy).toBeLessThan(0);
      expect(Math.hypot(s.vx, s.vy)).toBeCloseTo(900);
    }
  });

  it('gives a robot it hits part of the pop too', () => {
    expect(kernelDamage(5, pop)).toBe(5 + 4 * 2 * FACE_FULL);
  });
});
