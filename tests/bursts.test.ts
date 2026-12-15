/** SPARK BURSTS (src/systems/bursts.ts): the five things the SPARK button can do. */
import { describe, expect, it } from 'vitest';
import { BURSTS, STARTER_BURST, getBurst } from '../src/data/bursts';
import { getLevel } from '../src/data/registry';
import { BEAM_HALF_WIDTH, BEAM_HITS, beamDamage, DOME_RADIUS, inBeam, LiveBurst, novaBossDamage, novaDamage, STORM_REACH, stormPull, touchesDome } from '../src/systems/bursts';

const at = (x: number, y: number) => ({ x, y });

describe('the list of Spark Bursts', () => {
  it('starts everyone off with Nova, and a save with a strange one gets Nova too', () => {
    expect(getBurst(STARTER_BURST).unlock.kind).toBe('start');
    expect(getBurst('disco-ball').id).toBe('nova');
  });

  it('unlocks the rest with levels that exist, and says it short', () => {
    for (const b of BURSTS) {
      if (b.unlock.kind === 'level') expect(() => getLevel((b.unlock as { level: string }).level)).not.toThrow();
      expect(b.blurb.split(' ').length, b.name).toBeLessThanOrEqual(12);
    }
    expect(new Set(BURSTS.map((b) => b.id)).size).toBe(BURSTS.length);
  });
});

describe('Nova', () => {
  it('grows with the Nose Cannon, but never hits softer than at the start of the game', () => {
    expect(novaDamage(0)).toBeGreaterThan(0);
    expect(novaDamage(100)).toBeGreaterThan(novaDamage(10));
    expect(novaBossDamage(100)).toBeGreaterThan(novaDamage(100));
  });
});

describe('the Mega Beam', () => {
  it('hits what is in front of the ship, not beside or behind it', () => {
    const ship = at(300, 800);
    expect(inBeam(ship, at(300, 100), 10)).toBe(true);
    expect(inBeam(ship, at(300 + BEAM_HALF_WIDTH + 5, 100), 10)).toBe(true); // its edge is in
    expect(inBeam(ship, at(300 + BEAM_HALF_WIDTH + 15, 100), 10)).toBe(false);
    expect(inBeam(ship, at(300, 900), 10)).toBe(false);
  });

  it('is much stronger than the Nose Cannon alone', () => {
    expect(beamDamage(100) * BEAM_HITS).toBeGreaterThan(200);
  });
});

describe('the Magnet Storm', () => {
  it('pulls near bullets toward the ship and leaves far ones alone', () => {
    const pull = stormPull(at(100, 100), at(200, 100))!;
    expect(pull.x).toBeLessThan(0);
    expect(pull.y).toBeCloseTo(0);
    expect(stormPull(at(100, 100), at(100 + STORM_REACH + 1, 100))).toBeNull();
  });
});

describe('the Lantern Dome', () => {
  it('touches anything that reaches its edge', () => {
    expect(touchesDome(at(0, 0), at(DOME_RADIUS + 9, 0), 10)).toBe(true);
    expect(touchesDome(at(0, 0), at(DOME_RADIUS + 11, 0), 10)).toBe(false);
  });
});

describe('a Burst that is going', () => {
  /** Runs a Burst to the end and counts its hits. */
  const run = (id: string, dt: number): number => {
    const live = new LiveBurst();
    live.start(id);
    let hits = 0;
    for (let t = 0; t < 20 && live.burst; t += dt) hits += live.tick(dt);
    return hits;
  };

  it('lasts as long as it says, and then stops', () => {
    const live = new LiveBurst();
    live.start('time-freeze');
    expect(live.is('time-freeze')).toBe(true);
    live.tick(2.9);
    expect(live.burst).not.toBeNull();
    live.tick(0.2);
    expect(live.burst).toBeNull();
    expect(live.progress).toBe(1);
  });

  it('is over at once for a Nova', () => {
    const live = new LiveBurst();
    expect(live.start('nova').id).toBe('nova');
    expect(live.burst).toBeNull();
  });

  it('hits just as often on a slow iPad as on a fast one', () => {
    const fast = run('mega-beam', 1 / 120);
    const slow = run('mega-beam', 1 / 15);
    expect(Math.abs(fast - slow)).toBeLessThanOrEqual(1);
    expect(fast).toBeGreaterThanOrEqual(getBurst('mega-beam').secs * BEAM_HITS - 1);
  });
});
