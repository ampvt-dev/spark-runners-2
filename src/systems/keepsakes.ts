/**
 * KEEPSAKES: thank-you presents for pilots who flew in Spark Runners 1.
 *
 *   Veteran Teal paint   → cleared at least one level in Spark Runners 1
 *   Null Buster paint    → beat Emperor Null in Spark Runners 1
 *   Rift Runner Classic  → beat Emperor Null too: the best ship of game 1
 *
 * They're looks only: no extra power (the family picked that). The Rift Runner
 * Classic flies exactly like the Zipwing, which everybody has. Two ways in:
 *  1. Same iPad, same browser: both games live on the same web address, so
 *     game 2 can peek at game 1's save. It only READS it, never changes it.
 *  2. A Spark Runners 1 save code typed into Restore (Grown-ups area) brings
 *     the pilot's name, picture and Cadet/Ace over, with their keepsakes.
 *     (Apps added to the Home Screen can't see each other's saves, so this
 *     is the way for most iPads.)
 *
 * No Phaser here, so tests/keepsakes.test.ts can check everything.
 */
import { PAINTS } from '../data/cosmetics';
import { HULLS } from '../data/hulls';
import type { Hull, Paint } from '../data/types';
import { newProfile, type Profile } from './save';
import type { Game1Pilot } from './saveCode';

/** Where Spark Runners 1 keeps its save (the same web address, so game 2 can read it). */
export const GAME1_SAVE_KEY = 'spark-runners.save';

/** Spark Runners 1's last campaign level: Emperor Null's throne room. */
const GAME1_FINAL_LEVEL = 'null-citadel-4';

export const VETERAN_PAINT = 'paint.veteran-teal';
export const NULL_BUSTER_PAINT = 'paint.null-buster';
export const CLASSIC_HULL = 'hull.rift-runner';

/** What game 1 says about its pilots, added up. */
export interface Game1Record {
  levelsDone: number;
  beatNull: boolean;
}

/**
 * Reads Spark Runners 1's save (the text in its storage) and adds up its
 * pilots: the most levels any of them cleared, and whether any beat Null.
 * A missing or broken save just means "no game 1 pilots".
 */
export function readGame1Save(text: string | null): Game1Record {
  const none: Game1Record = { levelsDone: 0, beatNull: false };
  if (!text) return none;
  try {
    const data: unknown = JSON.parse(text);
    const profiles = (data as { profiles?: unknown }).profiles;
    if (!Array.isArray(profiles)) return none;
    const record = { ...none };
    for (const p of profiles as unknown[]) {
      if (!p || typeof p !== 'object') continue;
      const pilot = p as { campaign?: { levelsDone?: unknown }; campaignBeaten?: unknown };
      const done = Array.isArray(pilot.campaign?.levelsDone) ? (pilot.campaign!.levelsDone as unknown[]) : [];
      record.levelsDone = Math.max(record.levelsDone, done.length);
      if (pilot.campaignBeaten === true || done.includes(GAME1_FINAL_LEVEL)) record.beatNull = true;
    }
    return record;
  } catch {
    return none;
  }
}

/** The keepsakes a game 1 record has earned. */
export function keepsakesFor(record: Game1Record): string[] {
  const ids: string[] = [];
  if (record.levelsDone > 0 || record.beatNull) ids.push(VETERAN_PAINT);
  if (record.beatNull) ids.push(NULL_BUSTER_PAINT, CLASSIC_HULL);
  return ids;
}

/** Gives a pilot the keepsakes they don't have yet, and returns just the new ones (for the "you got..." news). */
export function giveKeepsakes(p: Profile, ids: string[]): (Paint | Hull)[] {
  const paints = PAINTS.filter((paint) => ids.includes(paint.id) && !p.cosmeticsOwned.includes(paint.id));
  const ships = HULLS.filter((hull) => ids.includes(hull.id) && !p.partsOwned.includes(hull.id));
  p.cosmeticsOwned.push(...paints.map((paint) => paint.id));
  p.partsOwned.push(...ships.map((hull) => hull.id));
  return [...paints, ...ships];
}

/** The droid's happy line when keepsakes arrive. */
export function keepsakeLine(fresh: { name: string; price: number; slot?: string }[]): string {
  const ship = fresh.find((gift) => gift.slot === 'hull');
  const paints = fresh.filter((gift) => gift !== ship).map((gift) => gift.name);
  if (ship) return `${paints.length ? 'Gifts' : 'A gift'} from game 1: ${paints.length ? 'new paint, and ' : ''}your old ${ship.name}!`;
  return `${paints.length > 1 ? 'Gifts' : 'A gift'} from game 1: ${paints.join(' and ')} paint${paints.length > 1 ? 's' : ''}!`;
}

/**
 * A Spark Runners 2 pilot made from a Spark Runners 1 code: the same name,
 * picture and Cadet/Ace, a brand-new ship and scrap, and their keepsakes.
 */
export function pilotFromGame1(old: Game1Pilot, slot: 1 | 2): Profile {
  const p = newProfile(slot, old.name, old.avatar, old.difficulty);
  giveKeepsakes(p, keepsakesFor(old));
  return p;
}
