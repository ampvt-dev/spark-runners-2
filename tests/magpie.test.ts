/** MAGPIE BOTS (src/systems/magpie.ts): scrap thieves. */
import { describe, expect, it } from 'vitest';
import { ARRIVE_Y, HUNT_FLOOR, MagpieBrain, nearestScrap } from '../src/systems/magpie';
import { ENEMIES } from '../src/data/worlds';

const stats = { grabs: 2, secs: 6, bonus: 25 };
const SPEED = 330;

/** Flies a Magpie Bot for some seconds. Snatched scrap is taken off the list. */
function fly(brain: MagpieBrain, me: { x: number; y: number }, loose: { x: number; y: number; value: number }[], secs: number) {
  for (let t = 0; t < secs; t += 1 / 60) {
    const next = brain.step(1 / 60, me, SPEED, loose);
    me.x = next.x;
    me.y = next.y;
    if (next.snatched !== null) loose.splice(next.snatched, 1);
  }
}

describe('a Magpie Bot', () => {
  it('flies in first, then hunts', () => {
    const brain = new MagpieBrain(stats, 384);
    const me = { x: 384, y: -60 };
    const loose = [{ x: 384, y: 400, value: 5 }];
    fly(brain, me, loose, 0.3);
    expect(brain.mood).toBe('arrive');
    fly(brain, me, loose, 0.6);
    expect(brain.mood).toBe('hunt');
    expect(me.y).toBeGreaterThanOrEqual(ARRIVE_Y - 1);
  });

  it('snatches the nearest scrap, and leaves when its claws are full', () => {
    const brain = new MagpieBrain(stats, 384);
    const me = { x: 384, y: ARRIVE_Y };
    const loose = [{ x: 600, y: 300, value: 25 }, { x: 400, y: 250, value: 5 }, { x: 100, y: 600, value: 5 }];
    fly(brain, me, loose, 3);
    expect(brain.loot).toEqual([5, 25]);
    expect(brain.mood).toBe('leave');
    expect(loose).toHaveLength(1);
  });

  it('gets bored and flies off the top', () => {
    const brain = new MagpieBrain(stats, 384);
    const me = { x: 384, y: ARRIVE_Y };
    fly(brain, me, [], stats.secs + 3);
    expect(brain.mood).toBe('leave');
    expect(me.y).toBeLessThan(-200);
  });

  it('drops everything it took, plus a bonus. Nothing taken, nothing dropped', () => {
    const brain = new MagpieBrain(stats, 384);
    expect(brain.dropValue).toBe(0);
    brain.loot.push(5, 25);
    expect(brain.dropValue).toBe(30 + stats.bonus);
  });

  it('leaves scrap at the bottom of the screen to you', () => {
    expect(nearestScrap({ x: 0, y: 0 }, [{ x: 0, y: HUNT_FLOOR + 10 }])).toBeNull();
    expect(nearestScrap({ x: 0, y: 0 }, [{ x: 0, y: HUNT_FLOOR + 10 }, { x: 300, y: 300 }])).toBe(1);
    expect(nearestScrap({ x: 0, y: 0 }, [])).toBeNull();
  });

  it('never shoots', () => {
    const thieves = ENEMIES.filter((e) => e.thief);
    expect(thieves.length).toBeGreaterThan(0);
    for (const e of thieves) expect(e.attack.kind, e.id).toBe('none');
  });
});
