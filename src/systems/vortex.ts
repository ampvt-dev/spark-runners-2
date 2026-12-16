/**
 * THE VORTEX VAC: a slow orb that sucks robots in while it floats past.
 *
 *  - Every flying robot near the orb gets pulled toward it. Nearer = harder.
 *  - Big robots are heavy, so they only come half as fast. Bosses don't budge.
 *  - It never pulls one right through the middle: they stop when they touch.
 *  - Robots in a clump are easy to hit. That's the whole idea!
 *
 * No Phaser here, so tests/gear.test.ts can check the rules.
 */
import type { Point } from './motion';

export interface VortexStats {
  reach: number; // how far away it can grab a robot
  pull: number; // how fast it pulls at its strongest, in units a second
}

/** A robot this big (half its width) is heavy. */
const HEAVY = 50;
/** Close enough: it's touching the orb. */
const TOUCHING = 14;

/** How far this robot gets pulled toward the orb in `dt` seconds. */
export function vortexPull(orb: Point, robot: Point, hitRadius: number, vortex: VortexStats, dt: number): Point {
  const [dx, dy] = [orb.x - robot.x, orb.y - robot.y];
  const dist = Math.hypot(dx, dy);
  if (dist > vortex.reach || dist < TOUCHING) return { x: 0, y: 0 };
  const strength = 0.4 + 0.6 * (1 - dist / vortex.reach);
  const step = Math.min(dist - TOUCHING, vortex.pull * strength * (hitRadius >= HEAVY ? 0.5 : 1) * dt);
  return { x: (dx / dist) * step, y: (dy / dist) * step };
}
