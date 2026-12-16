/**
 * WINGMATE RULES: how buddies grow, and what each level is worth
 * (who they are is in src/data/wingmates.ts).
 *
 *  - Clear a level together and the buddy has one more FLIGHT.
 *  - They grow at 2, 5, 9 and 14 flights. Level 5 is the top.
 *  - Everything they do is a share of your Nose Cannon's damage, or a number
 *    of seconds, so a buddy from the first world still helps in the last.
 *
 * Flights are kept in profile.flights, which counts levels cleared with each
 * ship and each buddy.
 *
 * No Phaser here, so tests/wingmates.test.ts can check every rule.
 */
import { WINGMATES, findWingmate, type Wingmate } from '../data/wingmates';
import { shopPrice } from './economy';
import type { Profile } from './save';

/** Flights needed for levels 1 to 5. */
export const LEVEL_AT = [0, 2, 5, 9, 14];
export const TOP_LEVEL = LEVEL_AT.length;

/** A buddy's level, 1 to 5, after this many flights together. */
export function mateLevel(flights: number): number {
  return Math.max(1, LEVEL_AT.filter((at) => flights >= at).length);
}

/** How many more levels to clear together before they grow (null at the top). */
export function flightsToGrow(flights: number): number | null {
  const next = LEVEL_AT.find((at) => at > flights);
  return next === undefined ? null : next - flights;
}

// --- What each level is worth ---------------------------------------------------------------

/** GLOW-BUG: sparks a second, the share of your Nose Cannon they do altogether, and how far its light reaches. */
export const glowBug = (level: number) => ({ perSec: 2, share: 0.08 + 0.03 * level, light: 110 + 22 * level });

/** MINI MAGPIE: how far it goes to fetch a pickup, how fast it flies, and how hard it pecks a Magpie Bot. */
export const miniMagpie = (level: number) => ({ reach: 240 + 50 * level, speed: 430 + 60 * level, peck: 0.25 + 0.1 * level });

/** CLOUD PUFF: how near a bullet has to be, and the seconds it needs to dry off after each one. */
export const cloudPuff = (level: number) => ({ reach: 120 + 14 * level, rest: 5 - 0.7 * level });

/** OWLET: feathers a second, and the share of your Nose Cannon they do altogether. */
export const owlet = (level: number) => ({ perSec: 1.2, share: 0.07 + 0.025 * level, turn: 3.5 });

/** STATIC JR: seconds between songs, how long a song lasts, and how many power levels it's worth. */
export const staticJr = (level: number) => ({ every: 15 - 1.2 * level, secs: 3.5 + 0.5 * level, power: level >= 4 ? 2 : 1 });

/** BEAR: seconds between hugs, and the share of your whole shield each hug gives back. */
export const bear = (level: number) => ({ every: 13 - level, share: 0.08 + 0.04 * level });

// --- Having them ----------------------------------------------------------------------------

export function ownsWingmate(p: Profile, mate: Wingmate): boolean {
  return mate.price === 0 || p.partsOwned.includes(mate.id);
}

/** How many levels this pilot has cleared with a ship or a buddy. */
export const flightsWith = (p: Profile, id: string) => p.flights[id] ?? 0;

/** The level of the buddy who's coming along (1 if nobody is). */
export function activeMateLevel(p: Profile): number {
  return p.loadout.mate ? mateLevel(flightsWith(p, p.loadout.mate)) : 1;
}

export type MateResult = { ok: true; spent: number } | { ok: false; reason: 'scrap' | 'owned' | 'not-owned' };

/** Buys a home for a new buddy with scrap. They come along straight away. */
export function adoptWingmate(p: Profile, mate: Wingmate, priceMult: number): MateResult {
  if (ownsWingmate(p, mate)) return { ok: false, reason: 'owned' };
  const cost = shopPrice(mate.price, priceMult);
  if (p.scrap < cost) return { ok: false, reason: 'scrap' };
  p.scrap -= cost;
  p.partsOwned.push(mate.id);
  p.loadout.mate = mate.id;
  return { ok: true, spent: cost };
}

/** Picks which buddy comes along (null = nobody today). Free! */
export function bringWingmate(p: Profile, mate: Wingmate | null): MateResult {
  if (mate && !ownsWingmate(p, mate)) return { ok: false, reason: 'not-owned' };
  p.loadout.mate = mate?.id ?? null;
  return { ok: true, spent: 0 };
}

/**
 * A level was cleared: the ship and the buddy each get one more flight.
 * Returns the buddy if that made them grow.
 */
export function countFlight(p: Profile): Wingmate | null {
  const { hull, mate } = p.loadout;
  p.flights[hull] = flightsWith(p, hull) + 1;
  const buddy = findWingmate(mate);
  if (!buddy) return null;
  const before = flightsWith(p, buddy.id);
  p.flights[buddy.id] = before + 1;
  return mateLevel(before + 1) > mateLevel(before) ? buddy : null;
}

/** Tidies a loaded save: flights are whole numbers, and only a buddy you have comes along. */
export function repairFlights(p: Profile): void {
  for (const [id, n] of Object.entries(p.flights)) {
    const flights = Math.floor(Number(n));
    if (flights > 0) p.flights[id] = flights;
    else delete p.flights[id];
  }
  const buddy = WINGMATES.find((m) => m.id === p.loadout.mate);
  if (!buddy || !ownsWingmate(p, buddy)) p.loadout.mate = null;
}
