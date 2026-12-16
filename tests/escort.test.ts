import { describe, expect, it } from 'vitest';
import { ESCORT, StarEscort, twinkleAt } from '../src/systems/escort';

const hits = (n: number, by: 'shot' | 'bump' = 'shot') => {
  const star = new StarEscort();
  for (let i = 0; i < n; i++) star.hit(by);
  return star;
};

describe('looking after Twinkle', () => {
  it('starts bright, and shots and bumps dim her', () => {
    const star = new StarEscort();
    expect(star.mood).toBe('bright');
    star.hit('shot');
    expect(star.light).toBe(ESCORT.light - ESCORT.shot);
    star.hit('bump');
    expect(star.light).toBe(ESCORT.light - ESCORT.shot - ESCORT.bump);
  });

  it('can take a good few hits before her nap', () => {
    expect(hits(10).asleep).toBe(false);
    expect(hits(13).asleep).toBe(true);
  });

  it('never gets hurt while she is asleep, and wakes up again', () => {
    const star = hits(13);
    expect(star.naps).toBe(1);
    expect(star.hit('bump')).toBe(false);
    expect(star.tick(ESCORT.napSecs - 0.1)).toBe(false);
    expect(star.tick(0.2)).toBe(true);
    expect(star.asleep).toBe(false);
    expect(star.light).toBe(ESCORT.wakesWith);
  });

  it('glows brighter when nobody bothers her, but never more than full', () => {
    const star = hits(5);
    const dim = star.light;
    star.tick(ESCORT.restSecs - 0.1);
    expect(star.light).toBe(dim);
    for (let i = 0; i < 10; i++) star.tick(1);
    expect(star.light).toBeGreaterThan(dim);
    for (let i = 0; i < 100; i++) star.tick(1);
    expect(star.light).toBe(ESCORT.light);
  });

  it('pays more scrap the brighter she is, and always something', () => {
    expect(new StarEscort().bonus).toBe(ESCORT.bonus);
    expect(hits(5).bonus).toBeLessThan(ESCORT.bonus);
    expect(hits(13).bonus).toBe(ESCORT.smallestBonus);
  });

  it('floats in from the top and stays on the screen, above the ship', () => {
    expect(twinkleAt(0, 768).y).toBeLessThan(0);
    for (let age = 3; age < 200; age += 0.5) {
      const at = twinkleAt(age, 768);
      expect(at.x).toBeGreaterThan(100);
      expect(at.x).toBeLessThan(668);
      expect(at.y).toBeGreaterThan(500);
      expect(at.y).toBeLessThan(700);
    }
  });
});
