/**
 * GUN DAMAGE: how much damage a second a gun does, if every shot lands.
 * Ship Power (power.ts) adds ships up with it, and the gun curve (gunCurve.ts)
 * uses it to work out new guns.
 */
import type { WeaponStats } from '../data/types';
import { kernelDamage } from './popcorn';

/** A missile's blast counts for half: sometimes it catches nobody, in a crowd it catches lots. */
export const BLAST_COUNTS = 0.5;
/** A shot that goes through robots counts 10% more for each extra robot it can go through... */
export const PIERCE_BONUS = 0.1;
/** ...up to 3 extra robots. (Lightning that hops between robots counts the same way.) */
export const PIERCE_MOST = 3;
/** A boomerang's trip back counts for half: the robots have moved on a bit by then. */
export const BACK_COUNTS = 0.5;
/** A fire's burning counts for a third: shots keep landing on robots that are burning already. */
export const BURN_COUNTS = 1 / 3;

/**
 * Damage a second from a gun at one power level, if every shot lands.
 * A saw counts its bites. A missile adds half its blast. A shot that goes
 * through robots (or hops between them, like lightning) counts a bit more.
 * A boomerang adds half for its trip back, and popcorn half its little shots.
 */
export function gunDamage(w: WeaponStats): number {
  if (w.saw) return w.fireRate * w.damage;
  const blast = (w.missile?.blastDamage ?? 0) * BLAST_COUNTS;
  const back = w.boomerang ? w.damage * BACK_COUNTS : 0;
  const hit = w.popcorn ? kernelDamage(w.damage, w.popcorn) : w.damage; // (a kernel's little shots fan out, so half of them count)
  const hops = w.zap ? (w.zap.robots - 1) * (w.zap.share ?? 1) : 0;
  const extraRobots = Math.min(PIERCE_MOST, hops + (w.pierce ?? 1) - 1);
  const pierce = 1 + extraRobots * PIERCE_BONUS;
  const burn = w.burn ? w.burn.secs * w.burn.perSec * BURN_COUNTS : 0; // (a robot that's already burning doesn't burn twice)
  const halves = w.damage * (w.splits ?? 0); // a Wishbone Chip's two halves: one of them usually hits something
  return w.fireRate * w.shots.length * (hit + blast + back + halves + burn) * pierce;
}
