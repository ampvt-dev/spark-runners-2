/**
 * THE GUN CURVE: a helper that works out a gun's 11 power levels, so a new
 * cannon always fits the power curve (the rules are at the top of
 * src/data/noseCannons.ts).
 *
 * You say what the gun SHOOTS at each level (how fast, how many, which way).
 * climb() works out the two boring numbers: how hard each shot hits, and how
 * much energy it needs.
 *
 *   levels: climb(2, 1, [
 *     { from: 1, fireRate: 3, shots: [s(0, 0)] },           // powers 1 to 4
 *     { from: 5, fireRate: 3, shots: [s(-4, -9), s(4, 9)] }, // powers 5 to 11: two at once
 *   ])
 *
 * tests/gunCurve.test.ts checks it.
 */
import type { WeaponStats } from '../data/types';
import { gunDamage } from './gunDamage';

/** A tier 1 cannon does this much damage a second at power 1... */
export const CURVE_START = 16;
/** ...each tier after that does this many times as much... */
export const TIER_STEP = 1.5;
/** ...and each power level this many times the one before (so power 11 is 10 times power 1). */
export const LEVEL_STEP = 1.26;
/** Energy a second at power 1, for every cannon. */
export const ENERGY_START = 12.75;
/** What each tier's best Power Core makes a second (src/data/cores.ts). A cannon at power 11 needs a bit less. */
export const CORE_OUTPUT: Record<number, number> = { 1: 40, 2: 56, 3: 74, 4: 94, 5: 116, 6: 140, 7: 168, 8: 200 };
const CORE_SHARE = 0.95;

/** A Tail Gun does this share of a cannon's damage, for this much energy. */
export const TAIL = { damage: 0.35, energyStart: 3.5, energyShare: 0.5 };

/** What a gun shoots from power level `from` on, until the next step takes over. */
export type Step = Omit<WeaponStats, 'damage' | 'energyPerShot'> & { from: number };

/** The damage a second a tier's best cannon should do at this power level. */
export function curveDamage(tier: number, level: number): number {
  return CURVE_START * TIER_STEP ** (tier - 1) * LEVEL_STEP ** (level - 1);
}

/** The energy a second a tier's cannons should need at this power level. It grows by the same share each level. */
export function curveEnergy(tier: number, level: number, start = ENERGY_START, top = CORE_OUTPUT[tier] * CORE_SHARE): number {
  return start * (top / start) ** ((level - 1) / 10);
}

const round = (value: number) => Math.round(value * 100) / 100;

/** The numbers for a special shot that don't depend on the damage we're working out (a blast, popcorn's little shots). */
function scaled(step: Step, damage: number): WeaponStats {
  const { from: _from, ...w } = step;
  const stats: WeaponStats = { ...w, damage, energyPerShot: 0 };
  // In a Step, a blast, popcorn's pops and a fire are written for damage 1, and grow with the shot
  if (w.missile) stats.missile = { ...w.missile, blastDamage: round(w.missile.blastDamage * damage) };
  if (w.popcorn) stats.popcorn = { ...w.popcorn, damage: round(w.popcorn.damage * damage) };
  if (w.burn) stats.burn = { ...w.burn, perSec: round(w.burn.perSec * damage) };
  return stats;
}

/** Works out all 11 power levels. `share` is how close to the tier's best it is: 1 = right on the curve. */
export function climb(tier: number, share: number, steps: Step[], energy?: { start: number; top: number }): WeaponStats[] {
  return Array.from({ length: 11 }, (_, i) => {
    const level = i + 1;
    const step = [...steps].reverse().find((s) => s.from <= level) ?? steps[0];
    const damage = (curveDamage(tier, level) * share) / gunDamage(scaled(step, 1));
    const perSec = curveEnergy(tier, level, energy?.start, energy?.top);
    return { ...scaled(step, round(damage)), energyPerShot: round(perSec / step.fireRate) };
  });
}

/** The same for one mode of a Tail Gun. */
export function climbTail(tier: number, steps: Step[]): WeaponStats[] {
  return climb(tier, TAIL.damage, steps, { start: TAIL.energyStart, top: CORE_OUTPUT[tier] * TAIL.energyShare });
}
