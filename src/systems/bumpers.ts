/**
 * BUMPER CARS: robots with a big rubber ring round them (Carnival Comet).
 *
 *  - A bumper car doesn't burst when it runs into you. BOING! You get shoved
 *    one way, and the car shoots off the other way.
 *  - A bumped car BOWLS OVER every robot it runs into, so aim your bumps!
 *  - It still stings a little. Bumping is fun, but it isn't free.
 *
 * No Phaser here, so tests/bumpers.test.ts can check every rule.
 */
import type { Point } from './motion';

export const BUMP = {
  hurtsShip: 1, // armor points for a bump (a real crash costs more), before the world's punch
  shove: 70, // how far your ship is shoved, in screen units
  speed: 640, // how fast the car shoots off, in units a second
  secs: 0.85, // how long it keeps rolling like a bowling ball
  bowl: 14, // damage to each robot it bowls over, before the world's toughness
  restSecs: 0.6, // you can't be bumped again for this long, so two cars can't play ping-pong with you
};

/** What a bump does: how the ship moves, and which way the car flies (units a second). */
export interface Bump {
  ship: Point;
  car: Point;
}

/**
 * The ship and the car are pushed straight apart. If they're in exactly the
 * same spot, the car goes up the screen (never into your lap).
 */
export function bumpApart(ship: Point, car: Point): Bump {
  let dx = car.x - ship.x;
  let dy = car.y - ship.y;
  const away = Math.hypot(dx, dy);
  if (away < 1) [dx, dy] = [0, -1];
  else [dx, dy] = [dx / away, dy / away];
  return {
    ship: { x: -dx * BUMP.shove, y: -dy * BUMP.shove },
    car: { x: dx * BUMP.speed, y: dy * BUMP.speed },
  };
}

/** How fast a bumped car is still rolling, from 1 (just bumped) to 0 (done). It slows down smoothly. */
export function rollSpeed(secsLeft: number): number {
  const left = Math.min(1, Math.max(0, secsLeft / BUMP.secs));
  return left * (2 - left);
}
