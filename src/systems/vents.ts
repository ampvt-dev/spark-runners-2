/**
 * LAVA VENTS (Ember Forge): cracks in the ground that spurt lava.
 *
 * Each vent scrolls down the screen with the ground, and does this over and over:
 *    quiet  ->  GLOWS (that's the warning: get off it!)  ->  SPURTS  ->  quiet...
 *
 *  - Only the spurt hurts, and only if you're right on top of it.
 *  - It hurts ROBOTS too, a lot. Lure them over a vent!
 *  - It starts glowing a moment after it comes on the screen, so the first
 *    spurt never comes as a surprise.
 *  - What a vent is doing is worked out from the level's clock, so in co-op
 *    every iPad sees it spurt at the same moment.
 *
 * No Phaser here, so tests/vents.test.ts can check every rule.
 */
import type { VentSpot } from '../data/types';
import { GROUND_START_GAP } from './groundTargets';
import { GROUND_SPEED } from './paths';
import { circlesOverlap, type Point } from './motion';

/** How long each part lasts, in seconds. */
export const VENT_SECS = { quiet: 1.5, glow: 1.2, spurt: 0.9 };
const LOOP = VENT_SECS.quiet + VENT_SECS.glow + VENT_SECS.spurt;
/** How close to the middle of a spurt is too close. */
export const VENT_RADIUS = 46;
/** What a spurt does: to a ship (times the world's punch), and to a robot (times the world's toughness). */
export const VENT_HURTS = { ship: 2, robot: 14 };

export type VentState = 'quiet' | 'glow' | 'spurt';

/** What a vent is doing, `age` seconds after it scrolled in, and how far through that it is (0–1). */
export function ventState(age: number): { state: VentState; through: number } {
  const t = ((age % LOOP) + LOOP) % LOOP;
  if (t < VENT_SECS.quiet) return { state: 'quiet', through: t / VENT_SECS.quiet };
  if (t < VENT_SECS.quiet + VENT_SECS.glow) return { state: 'glow', through: (t - VENT_SECS.quiet) / VENT_SECS.glow };
  return { state: 'spurt', through: (t - VENT_SECS.quiet - VENT_SECS.glow) / VENT_SECS.spurt };
}

/** Which spurt this is (0, 1, 2...), so each one only hurts you once. */
export const spurtNumber = (age: number) => Math.floor(age / LOOP);

/** Where a vent is, `age` seconds after it scrolled in. */
export function ventAt(spot: VentSpot, age: number): Point {
  return { x: spot.x, y: -GROUND_START_GAP + GROUND_SPEED * age };
}

/** Is this ship or robot caught in the spurt? (`age` as above.) */
export function ventHits(spot: VentSpot, age: number, target: Point, radius: number): boolean {
  if (ventState(age).state !== 'spurt') return false;
  const vent = ventAt(spot, age);
  return circlesOverlap(vent.x, vent.y, VENT_RADIUS, target.x, target.y, radius);
}
