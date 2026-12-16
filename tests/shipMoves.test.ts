/** SHIP MOVES (src/systems/shipMoves.ts): timers, the Zip Dash and the Bubble Guard. */
import { describe, expect, it } from 'vitest';
import { SHIP_MOVES } from '../src/data/shipMoves';
import { HULLS } from '../src/data/hulls';
import { ASSETS } from '../src/data/assets';
import {
  BEE_COUNT, BEE_RATE, BEES_SHARE, BLINK_DISTANCE, BLINK_MIN_ROOM, BONK_LEAST, BONK_REACH,
  DASH_DISTANCE, DASH_MIN_ROOM, GUARD_RADIUS, MoveTimer, STEER_MEMORY, SteerMemory, TWIN_GAP,
  beeDamage, beeTargets, blinkEnd, bonkAhead, bonkDamage, bonkTouches, dashDirection, dashEnd, dashX, dizzySecs, guardEats, twinX,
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

describe('Blink', () => {
  const tall = { minY: 110, maxY: 800 };

  it('hops up the screen, or back if you were steering back', () => {
    expect(blinkEnd(700, 0, tall)).toBe(700 - BLINK_DISTANCE);
    expect(blinkEnd(700, -1, tall)).toBe(700 - BLINK_DISTANCE);
    expect(blinkEnd(400, 1, tall)).toBe(400 + BLINK_DISTANCE);
  });

  it('turns round if there’s no room, and never leaves the screen', () => {
    expect(blinkEnd(tall.minY + BLINK_MIN_ROOM - 5, 0, tall)).toBeGreaterThan(tall.minY + BLINK_MIN_ROOM);
    expect(blinkEnd(tall.maxY, 1, tall)).toBe(tall.maxY - BLINK_DISTANCE);
    expect(blinkEnd(250, 0, tall)).toBe(tall.minY);
  });
});

describe('Bonk', () => {
  it('charges out, then springs right back', () => {
    expect(bonkAhead(0)).toBe(0);
    expect(bonkAhead(0.45)).toBeCloseTo(BONK_REACH);
    expect(bonkAhead(1)).toBeCloseTo(0);
    expect(bonkAhead(0.2)).toBeGreaterThan(BONK_REACH * 0.5); // fast at the start
  });

  it('knocks what’s in front, not what’s far away', () => {
    const ship = { x: 384, y: 600 };
    expect(bonkTouches(ship, { x: 384, y: 530 }, 20)).toBe(true);
    expect(bonkTouches(ship, { x: 384, y: 700 }, 20)).toBe(false);
    expect(bonkTouches(ship, { x: 600, y: 600 }, 20)).toBe(false);
  });

  it('hits harder as your cannon does', () => {
    expect(bonkDamage(0)).toBe(BONK_LEAST);
    expect(bonkDamage(100)).toBeGreaterThan(bonkDamage(20));
  });
});

describe('Split', () => {
  it('flies the twin mirror-image, and never on top of you', () => {
    expect(twinX(100, 768)).toBe(668);
    expect(twinX(668, 768)).toBe(100);
    for (let x = 44; x <= 724; x += 10) expect(Math.abs(twinX(x, 768) - x)).toBeGreaterThanOrEqual(TWIN_GAP);
  });
});

describe('Launch Bay', () => {
  const bees = Array.from({ length: BEE_COUNT }, (_, i) => ({ x: 360 + i * 16, y: 800 }));

  it('sends each bee to its own robot', () => {
    const robots = [100, 300, 500, 700].map((x) => ({ x, y: 200 }));
    expect([...beeTargets(bees, robots)].sort()).toEqual([0, 1, 2, 3]);
  });

  it('shares if there are more bees than robots, and waits if there are none', () => {
    expect(beeTargets(bees, [{ x: 300, y: 200 }])).toEqual([0, 0, 0, 0]);
    expect(beeTargets(bees, [])).toEqual([-1, -1, -1, -1]);
  });

  it('stings in step with your cannon', () => {
    expect(beeDamage(100) * BEE_COUNT * BEE_RATE).toBeCloseTo(100 * BEES_SHARE);
    expect(beeDamage(0)).toBeGreaterThan(0);
  });
});

describe('Flare', () => {
  it('makes small robots dizzy for the whole flare, and big ones for half of it', () => {
    expect(dizzySecs(2.5, 3)).toBe(2.5);
    expect(dizzySecs(2.5, 40)).toBe(1.25);
  });
});

describe('the ships with moves', () => {
  const movers = HULLS.filter((h) => h.move && h.unlock.kind !== 'gift'); // (a keepsake borrows somebody else's move)

  it('are ten ships, each with its own move, button picture and sound', () => {
    expect(movers).toHaveLength(10);
    expect(new Set(movers.map((h) => h.move)).size).toBe(10);
    expect(Object.keys(SHIP_MOVES)).toHaveLength(10);
    for (const h of movers) {
      expect(ASSETS.some((a) => a.key === SHIP_MOVES[h.move!].icon)).toBe(true);
      expect(ASSETS.some((a) => a.key === SHIP_MOVES[h.move!].sound)).toBe(true);
      for (const sprite of h.sprites) expect(ASSETS.some((a) => a.key === sprite)).toBe(true);
    }
  });

  it('start with two free ones, so every pilot can try a move straight away', () => {
    expect(movers.filter((h) => h.price === 0).map((h) => h.id)).toEqual(['hull.zipwing', 'hull.shellback']);
  });

  it('rest longer than they last, so you can’t use them all the time', () => {
    for (const m of Object.values(SHIP_MOVES)) expect(m.rest).toBeGreaterThan(m.secs);
  });

  it('are explained in 12 words or fewer, with a short word on the button', () => {
    for (const m of Object.values(SHIP_MOVES)) {
      expect(m.blurb.split(' ').length).toBeLessThanOrEqual(12);
      expect(m.label.length).toBeLessThanOrEqual(6);
    }
  });
});
