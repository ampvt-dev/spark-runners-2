/** The new worlds' gear, and the tricks it does. */
import { describe, expect, it } from 'vitest';
import { getNoseCannon, getTailGun } from '../src/data/registry';
import { BOUNCES, withGizmos } from '../src/systems/gizmos';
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
