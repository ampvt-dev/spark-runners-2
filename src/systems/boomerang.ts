/**
 * BOOMERANG BLADES: how a thrown blade flies.
 *
 *  - OUT: it leaves the ship fast, slows down, and stops for a blink.
 *  - BACK: it chases your ship home, faster and faster. Move, and it follows!
 *  - It cuts through every robot it meets, once on the way out and once more
 *    on the way back. Catch it (or it catches you) and it's gone.
 *
 * No Phaser here, so tests/boomerang.test.ts can check the rules.
 */
import type { Point } from './motion';

/** A blade this close to your ship on its way home has been caught. */
export const CATCH_DIST = 40;
/** On the way back it gets this many times faster than it was thrown, at most. */
export const BACK_SPEED = 1.15;
/** However lost it gets, a blade is gone after this many seconds. */
export const BLADE_LIFE = 4;

/** How fast a blade is going, `age` seconds after the throw. It turns round at `outSecs`. */
export function bladeSpeed(age: number, topSpeed: number, outSecs: number): number {
  if (age < outSecs) return topSpeed * (1 - age / outSecs); // slowing down to a stop
  return topSpeed * Math.min(BACK_SPEED, (age - outSecs) / outSecs + 0.1); // speeding up again
}

/** How far out a blade gets before it turns round. */
export const bladeReach = (topSpeed: number, outSecs: number) => (topSpeed * outSecs) / 2;

/** True once the blade is on its way home. */
export const comingBack = (age: number, outSecs: number) => age >= outSecs;

/** The blade's new speed and direction on its way home: straight at your ship. */
export function homeward(blade: Point, ship: Point, speed: number): { vx: number; vy: number } {
  const dx = ship.x - blade.x;
  const dy = ship.y - blade.y;
  const away = Math.hypot(dx, dy) || 1;
  return { vx: (dx / away) * speed, vy: (dy / away) * speed };
}

/** Has your ship caught it? */
export function caught(blade: Point, ship: Point): boolean {
  return Math.hypot(blade.x - ship.x, blade.y - ship.y) <= CATCH_DIST;
}
