/** The new worlds' gear, and the tricks it does. */
import { describe, expect, it } from 'vitest';
import { getNoseCannon, getTailGun } from '../src/data/registry';
import { BOUNCES, withGizmos } from '../src/systems/gizmos';
import { vortexPull } from '../src/systems/vortex';
import { swingAngle } from '../src/systems/motion';
import { MINE_ROLL_SECS, mineBlinks, mineSpeed } from '../src/systems/mines';

describe('mines', () => {
  it('roll out, slow down and stop', () => {
    expect(mineSpeed(0, 500)).toBe(500);
    expect(mineSpeed(MINE_ROLL_SECS / 2, 500)).toBeLessThan(250);
    expect(mineSpeed(MINE_ROLL_SECS, 500)).toBe(0);
    expect(mineSpeed(4, 500)).toBe(0);
  });

  it('blink only just before they fizzle out', () => {
    for (let age = 0; age < 3; age += 0.05) expect(mineBlinks(age, 4)).toBe(false);
    expect([3.05, 3.15, 3.25, 3.35].some((age) => mineBlinks(age, 4))).toBe(true);
  });

  it('come out of the Mine Layer, both ways round', () => {
    for (const mode of getTailGun('tail.mine-layer').modes) {
      for (const level of mode.levels) expect(level.mine, mode.label).toBeGreaterThan(2);
    }
  });
});

describe('the Pinball Launcher and the Disco Blaster', () => {
  it('bounce even more with a Bouncer plugged in, never less', () => {
    const top = getNoseCannon('nose.pinball-launcher').levels[10];
    expect(withGizmos(top, ['bounce']).bounce).toBe((top.bounce ?? 0) + BOUNCES);
  });

  it('keep the bigger split when a Wishbone Chip is plugged in', () => {
    const top = getNoseCannon('nose.disco-blaster').levels[10];
    expect(withGizmos(top, ['split']).splits).toBeGreaterThanOrEqual(top.splits ?? 0);
  });
});

describe('the Lighthouse Beam', () => {
  it('swings one way, then the other, and never further than it says', () => {
    const swing = { angle: 20, secs: 2 };
    expect(swingAngle(swing, 0.5)).toBeCloseTo(20);
    expect(swingAngle(swing, 1.5)).toBeCloseTo(-20);
    expect(swingAngle(swing, 2)).toBeCloseTo(0);
    expect(swingAngle(undefined, 0.5)).toBe(0);
    for (const level of getNoseCannon('nose.lighthouse-beam').levels) expect(level.swing!.angle).toBeLessThanOrEqual(25);
  });
});

describe('the Vortex Vac', () => {
  const vortex = { reach: 200, pull: 200 };
  const orb = { x: 0, y: 0 };
  it('pulls robots toward the orb, and harder when they are close', () => {
    const near = vortexPull(orb, { x: 60, y: 0 }, 30, vortex, 0.1);
    const far = vortexPull(orb, { x: 180, y: 0 }, 30, vortex, 0.1);
    expect(near.x).toBeLessThan(far.x); // (toward the orb is minus)
    expect(far.x).toBeLessThan(0);
    expect(near.y).toBeCloseTo(0);
  });
  it('leaves robots alone if they are out of reach, and never pulls one past the middle', () => {
    expect(vortexPull(orb, { x: 201, y: 0 }, 30, vortex, 0.1)).toEqual({ x: 0, y: 0 });
    expect(Math.abs(vortexPull(orb, { x: 20, y: 0 }, 30, vortex, 10).x)).toBeLessThan(20);
  });
  it('only half moves a big heavy robot', () => {
    const at = { x: 100, y: 0 };
    expect(vortexPull(orb, at, 56, vortex, 0.1).x).toBeCloseTo(vortexPull(orb, at, 30, vortex, 0.1).x / 2);
  });
});
