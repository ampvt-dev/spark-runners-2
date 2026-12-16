/**
 * THE STREAK METER: stay untouched and it fills up.
 *
 *  - Every second without a hit fills it. It takes FILL_SECS to fill from empty.
 *  - Close calls (src/systems/closeCalls.ts) fill it faster, so weaving pays.
 *  - While it's FULL, all the scrap you grab is worth a quarter more. The extra
 *    is added up and paid on the results screen.
 *  - Any hit (shield or armor) empties it. Then you start again.
 *
 * No Phaser here, so tests/streak.test.ts can check every rule.
 */

import type { WeaponStats } from '../data/types';

/** Seconds without a hit to fill the meter from empty. */
export const FILL_SECS = 24;
/** How much one close call adds (1 = the whole meter). */
export const STREAK_PER_CLOSE_CALL = 0.05;
/** Extra scrap while the streak is full: 0.25 = a quarter more. */
export const STREAK_EXTRA = 0.25;

export class StreakMeter {
  /** 0 = empty, 1 = full. */
  fill = 0;

  get full(): boolean {
    return this.fill >= 1;
  }

  /** Time passes without a hit. Returns true at the moment it fills up. */
  tick(dt: number): boolean {
    return this.add(dt / FILL_SECS);
  }

  /** A close call. Returns true at the moment it fills up. */
  closeCall(): boolean {
    return this.add(STREAK_PER_CLOSE_CALL);
  }

  /** Ouch: back to empty. Returns true if a full streak was lost. */
  hit(): boolean {
    const lost = this.full;
    this.fill = 0;
    return lost;
  }

  /** The extra scrap for picking up `scrap` right now (0 unless the streak is full). */
  extra(scrap: number): number {
    return this.full ? scrap * STREAK_EXTRA : 0;
  }

  private add(amount: number): boolean {
    if (this.full) return false;
    this.fill = Math.min(1, this.fill + amount);
    if (this.fill > 1 - 1e-9) this.fill = 1; // lots of tiny steps can stop a hair short of full
    return this.full;
  }
}

/** How big the shots are: the Sunbeam's grow as the streak fills (src/data/noseCannons.ts). */
export function sunnySize(weapon: Pick<WeaponStats, 'big' | 'sunny'>, fill: number): number | undefined {
  return weapon.sunny ? (weapon.big ?? 1) * (1 + (weapon.sunny - 1) * fill) : weapon.big;
}

/** The streak's extra scrap, paid at the end of a level in whole scrap. */
export function streakScrap(extra: number): number {
  return Math.max(0, Math.floor(extra));
}
