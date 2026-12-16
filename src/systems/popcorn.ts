/**
 * POPCORN: how the Popcorn Popper's kernels pop.
 *
 * A kernel flies up, and after a moment (or as soon as it hits a robot) it
 * goes POP and turns into a fan of little shots.
 *
 * No Phaser here, so tests/popcorn.test.ts can check the rules.
 */
import type { PopStats } from '../data/types';
import { shotVelocity } from './motion';

/** The directions the little shots fly, in degrees (0 = straight up): spread out evenly, the same on both sides. */
export function popAngles(count: number, spread: number): number[] {
  if (count <= 1) return [0];
  const step = (spread * 2) / (count - 1);
  return Array.from({ length: count }, (_, i) => -spread + i * step);
}

/**
 * A Kettle Corn Cannon's kernels pop TWICE: each little shot pops again, into two
 * littler ones that do half as much. Returns nothing for an ordinary pop.
 */
export const secondPop = (pop: PopStats): PopStats | undefined =>
  pop.twice ? { after: 0.2, count: 2, spread: 24, speed: pop.speed, damage: pop.damage / 2, look: pop.look } : undefined;

/** Is it time for this kernel to pop by itself? */
export const readyToPop = (age: number, pop: PopStats) => age >= pop.after;

/** How fast each little shot flies, and which way. */
export function popShots(pop: PopStats): { vx: number; vy: number }[] {
  return popAngles(pop.count, pop.spread).map((angle) => {
    const v = shotVelocity(angle, pop.speed);
    return { vx: v.x, vy: v.y };
  });
}

/** When a kernel pops right against a robot, this share of the pop goes off in its face. The rest sprays past it. */
export const FACE_FULL = 0.5;

/** What a robot takes when a kernel hits it: the kernel, plus its share of the pop. */
export const kernelDamage = (damage: number, pop: PopStats) => damage + pop.count * pop.damage * FACE_FULL;
