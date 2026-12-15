/**
 * PLATING RULES: see src/data/platings.ts for what it is.
 * `plating` is how many a pilot has bought: 0 = none, 1 = the first one...
 */
import { PLATINGS, PLATING_STEP, type Plating } from '../data/platings';
import type { Profile } from './save';
import { shopPrice } from './economy';
import { isUnlocked } from './unlocks';

/** A ship's armor with this much plating on it. */
export function platedArmor(armor: number, plating: number): number {
  return Math.round(armor * (1 + PLATING_STEP * Math.max(0, plating)));
}

/** The next plating to buy, or null if you've got them all. */
export function nextPlating(p: Profile): Plating | null {
  return PLATINGS[p.loadout.plating] ?? null;
}

export type PlatingResult = { ok: true; spent: number } | { ok: false; reason: 'none' | 'locked' | 'scrap' };

/** Buys the next plating. Every ship in the garage gets it. */
export function buyPlating(p: Profile, priceMult: number): PlatingResult {
  const next = nextPlating(p);
  if (!next) return { ok: false, reason: 'none' };
  if (!isUnlocked(next.unlock, p.campaign, p.supernova)) return { ok: false, reason: 'locked' };
  const cost = shopPrice(next.price, priceMult);
  if (p.scrap < cost) return { ok: false, reason: 'scrap' };
  p.scrap -= cost;
  p.loadout.plating++;
  return { ok: true, spent: cost };
}

/** Tidies a loaded save: a whole number, and never more than there are. */
export function repairPlating(p: Profile): void {
  p.loadout.plating = Math.min(PLATINGS.length, Math.max(0, Math.floor(p.loadout.plating) || 0));
}
