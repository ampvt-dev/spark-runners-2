/**
 * EVOLVING AND MASTERING: what a pilot gets for using the same thing a lot.
 *
 *  - Every robot you scrap counts for the cannon AND the ship you're flying
 *    (profile.robotsBy).
 *  - EVOLVE: a cannon at power 11 with 300 robots can evolve, with a button in
 *    the Hangar. It's free, and it's for good (loadout.evolved).
 *    It does 25% more damage, for the same energy, and learns a trick
 *    (src/data/evolutions.ts).
 *  - MASTER: 500 robots with one ship, and that ship gets a fifth look.
 *
 * Ask noseOf(loadout) for the cannon a ship really flies with: it's the evolved
 * one if it has evolved.
 *
 * No Phaser here, so tests/evolution.test.ts can check every rule.
 */
import { EVOLUTIONS, type Evolution } from '../data/evolutions';
import { HULLS } from '../data/hulls';
import { NOSE_CANNONS } from '../data/noseCannons';
import type { Item, NoseCannon, WeaponStats } from '../data/types';
import { gunDamage } from './gunDamage';
import type { Loadout, Profile } from './save';

export const EVOLVE_ROBOTS = 300;
export const EVOLVE_POWER = 11;
export const MASTER_ROBOTS = 500;
/** An evolved cannon does this many times as much damage. */
export const EVOLVED_DAMAGE = 1.25;

type Counts = Pick<Profile, 'robotsBy'>;
/** (Optional, because an older iPad in co-op doesn't send it.) */
type Evolved = { evolved?: string[] };

// --- Counting ---------------------------------------------------------------------------

/** How many robots this pilot has scrapped with a cannon or a ship. */
export const robotsWith = (p: Counts, id: string): number => p.robotsBy[id] ?? 0;

/** After a go at a level: the robots count for the cannon and the ship it was flown with. */
export function countRobots(p: Profile, robots: number): void {
  if (robots <= 0) return;
  for (const id of [p.loadout.nose, p.loadout.hull]) p.robotsBy[id] = robotsWith(p, id) + robots;
}

// --- Evolving cannons ---------------------------------------------------------------------

export const evolutionOf = (cannonId: string): Evolution | undefined => EVOLUTIONS.find((e) => e.cannon === cannonId);

export const isEvolved = (l: Evolved, cannonId: string): boolean => l.evolved?.includes(cannonId) ?? false;

/** The evolution waiting for the cannon on the ship, or null if it isn't ready (or it's done). */
export function readyToEvolve(p: Profile): Evolution | null {
  const { nose, noseLevel } = p.loadout;
  if (isEvolved(p.loadout, nose) || noseLevel < EVOLVE_POWER || robotsWith(p, nose) < EVOLVE_ROBOTS) return null;
  return evolutionOf(nose) ?? null;
}

/** Evolves the cannon on the ship. Returns false if it isn't ready. */
export function evolve(p: Profile): boolean {
  if (!readyToEvolve(p)) return false;
  p.loadout.evolved.push(p.loadout.nose);
  return true;
}

/** The same gun, hitting this many times as hard: its shots, and everything they pop, burn or blow up into. */
export function hitHarder(w: WeaponStats, times: number): WeaponStats {
  return {
    ...w,
    damage: w.damage * times,
    ...(w.popcorn && { popcorn: { ...w.popcorn, damage: w.popcorn.damage * times } }),
    ...(w.burn && { burn: { ...w.burn, perSec: w.burn.perSec * times } }),
    ...(w.missile && { missile: { ...w.missile, blastDamage: w.missile.blastDamage * times } }),
  };
}

/** The pictures an evolved cannon uses: the old one's name with this on the end. */
export const evolvedArt = (key: string) => `${key}-evolved`;

const made = new Map<string, NoseCannon>();

/** What a cannon turns into: a new name, a new look, the trick, and 25% more damage at every power level. */
export function evolvedCannon(nose: NoseCannon): NoseCannon {
  const evolution = evolutionOf(nose.id);
  if (!evolution) return nose;
  let result = made.get(nose.id);
  if (!result) {
    result = {
      ...nose,
      name: evolution.name,
      blurb: evolution.trick,
      icon: evolvedArt(nose.icon),
      shotSprite: evolution.plain ? nose.shotSprite : evolvedArt(nose.shotSprite),
      mount: nose.mount && evolvedArt(nose.mount),
      levels: nose.levels.map((level) => {
        const w = evolution.change(level);
        return hitHarder(w, (EVOLVED_DAMAGE * gunDamage(level)) / gunDamage(w));
      }),
    };
    made.set(nose.id, result);
  }
  return result;
}

/** The Nose Cannon a ship really flies with. */
export function noseOf(l: Pick<Loadout, 'nose'> & Evolved): NoseCannon {
  const nose = NOSE_CANNONS.find((n) => n.id === l.nose) ?? NOSE_CANNONS[0];
  return isEvolved(l, nose.id) ? evolvedCannon(nose) : nose;
}

/** A part as this pilot has it: an evolved cannon shows its new name and picture. */
export const asFlown = (l: Evolved, item: Item): Item => (item.slot === 'nose' && isEvolved(l, item.id) ? evolvedCannon(item) : item);

// --- Mastering ships ------------------------------------------------------------------------

export const isMastered = (p: Counts, hullId: string): boolean => robotsWith(p, hullId) >= MASTER_ROBOTS;

// --- Tidying a loaded save --------------------------------------------------------------------

/** Counts are whole numbers. Only real cannons this pilot owns can be evolved, and an evolved one has had its 300 robots. */
export function repairEvolution(p: Profile): void {
  for (const [id, n] of Object.entries(p.robotsBy)) {
    const robots = Math.floor(Number(n));
    if (robots > 0) p.robotsBy[id] = robots;
    else delete p.robotsBy[id];
  }
  const { loadout } = p;
  loadout.evolved = [...new Set(loadout.evolved)].filter((id) => evolutionOf(id) && p.partsOwned.includes(id));
  for (const id of loadout.evolved) p.robotsBy[id] = Math.max(EVOLVE_ROBOTS, robotsWith(p, id));
}

/** Every ship this pilot has mastered. */
export const masteredHulls = (p: Counts): string[] => HULLS.map((h) => h.id).filter((id) => isMastered(p, id));
