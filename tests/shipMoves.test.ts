/** SHIP MOVES (src/systems/shipMoves.ts): timers, the Zip Dash and the Bubble Guard. */
import { describe, expect, it } from 'vitest';
import { SHIP_MOVES } from '../src/data/shipMoves';
import { HULLS } from '../src/data/hulls';
import { ASSETS } from '../src/data/assets';
import {
  DASH_DISTANCE, DASH_MIN_ROOM, GUARD_RADIUS, MoveTimer, STEER_MEMORY, SteerMemory,
  dashDirection, dashEnd, dashX, guardEats,
} from '../src/systems/shipMoves';

const bounds = { minX: 40, maxX: 728 };

describe('the move timer', () => {
  it('lasts a moment, rests, and is then ready again', () => {
    const t = new MoveTimer(SHIP_MOVES['bubble-guard']); // 2 seconds, then a 6 second rest
    expect(t.ready).toBe(true);
    expect(t.use()).toBe(true);
    expect(t.active).toBe(true);
    expect(t.use()).toBe(false); // already going
    expect(t.tick(1)).toBe(false);
    expect(t.progress).toBeCloseTo(0.5);
    expect(t.tick(1.1)).toBe(true); // the moment it ends
    expect(t.active).toBe(false);
    expect(t.charge).toBe(0);
    expect(t.use()).toBe(false); // resting
    t.tick(3);
    expect(t.charge).toBeCloseTo(0.5);
    t.tick(3);
    expect(t.ready).toBe(true);
    expect(t.charge).toBe(1);
  });

  it('a rebooted ship is rested straight away', () => {
    const t = new MoveTimer(SHIP_MOVES['zip-dash']);
    t.use();
    t.tick(1);
    t.reset();
    expect(t.ready).toBe(true);
  });
});

describe('Zip Dash', () => {
  it('goes the way you were just steering', () => {
    expect(dashDirection(384, 1, bounds)).toBe(1);
    expect(dashDirection(384, -1, bounds)).toBe(-1);
  });

  it('goes where there’s more room if you weren’t steering, or you’re against the edge', () => {
    expect(dashDirection(200, 0, bounds)).toBe(1);
    expect(dashDirection(600, 0, bounds)).toBe(-1);
    expect(dashDirection(bounds.maxX - DASH_MIN_ROOM + 5, 1, bounds)).toBe(-1);
    expect(dashDirection(bounds.minX, -1, bounds)).toBe(1);
  });

  it('never flies off the screen', () => {
    expect(dashEnd(384, 1, bounds)).toBe(384 + DASH_DISTANCE);
    expect(dashEnd(650, 1, bounds)).toBe(bounds.maxX);
    expect(dashEnd(100, -1, bounds)).toBe(bounds.minX);
  });

  it('starts fast, slows down, and lands exactly', () => {
    expect(dashX(100, 300, 0)).toBe(100);
    expect(dashX(100, 300, 0.5)).toBe(250); // three quarters of the way by half time
    expect(dashX(100, 300, 1)).toBe(300);
    expect(dashX(100, 300, 7)).toBe(300);
  });

  it('forgets old steering, and ignores tiny wobbles', () => {
    const s = new SteerMemory();
    expect(s.recent).toBe(0);
    s.steer(-12);
    expect(s.recent).toBe(-1);
    s.steer(0.2);
    expect(s.recent).toBe(-1);
    s.tick(STEER_MEMORY + 0.1);
    expect(s.recent).toBe(0);
  });
});

describe('Bubble Guard', () => {
  const ship = { x: 384, y: 900 };

  it('eats bullets in front and at the sides', () => {
    expect(guardEats(ship, { x: 384, y: 830 }, 8)).toBe(true);
    expect(guardEats(ship, { x: 384 + GUARD_RADIUS, y: 900 }, 8)).toBe(true);
  });

  it('leaves bullets that are far away, or behind you', () => {
    expect(guardEats(ship, { x: 384, y: 700 }, 8)).toBe(false);
    expect(guardEats(ship, { x: 384, y: 930 }, 8)).toBe(false);
  });
});

describe('the ships with moves', () => {
  it('are two free ships, each with its own move and button picture', () => {
    const movers = HULLS.filter((h) => h.move);
    expect(movers.map((h) => h.id)).toEqual(['hull.zipwing', 'hull.shellback']);
    expect(new Set(movers.map((h) => h.move)).size).toBe(movers.length);
    for (const h of movers) {
      expect(h.price).toBe(0);
      expect(ASSETS.some((a) => a.key === SHIP_MOVES[h.move!].icon)).toBe(true);
      expect(ASSETS.some((a) => a.key === SHIP_MOVES[h.move!].sound)).toBe(true);
    }
  });

  it('rest longer than they last, so you can’t use them all the time', () => {
    for (const m of Object.values(SHIP_MOVES)) expect(m.rest).toBeGreaterThan(m.secs);
  });
});
