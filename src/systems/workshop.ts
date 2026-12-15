/**
 * WORKSHOP RULES: building your own ship out of the ships you own.
 *
 * Your ship is three pieces:
 *  - the BODY is the ship in the Hangar's Hull slot. It brings the special
 *    move, the heart (the spot bullets can hit) and the main picture.
 *  - the WINGS can come from any ship you own. Half the armor is theirs, and a
 *    bit of the speed: tough wings are heavy, quick wings are light.
 *  - the ENGINE can come from any ship you own, too. It's most of the speed,
 *    and it brings its own trail.
 * With no swaps (null), a ship is exactly what it says on its shop card.
 *
 * No Phaser here, so tests/workshop.test.ts can check every rule.
 */
import { BURSTS } from '../data/bursts';
import { GIZMOS } from '../data/gizmos';
import { HULLS } from '../data/hulls';
import type { Hull, UnlockRule } from '../data/types';
import { WINGMATES } from '../data/wingmates';
import { gizmoPart } from './gizmos';
import { platedArmor } from './plating';
import type { Loadout, Profile } from './save';
import { isUnlocked } from './unlocks';

/** How much of the armor comes from the wings (the rest is the body's). */
export const WINGS_ARMOR = 0.5;
/** Where the speed comes from. They add up to 1. */
export const SPEED_FROM = { body: 0.2, wings: 0.2, engine: 0.6 };

/** The pieces you can swap in the Workshop. */
export type KitPiece = 'wings' | 'engine';
const FIELD = { wings: 'wingsFrom', engine: 'engineFrom' } as const;

/** The ship these three pieces make: the body, with the wings' armor and the engine's speed mixed in. */
export function buildShip(body: Hull, wings: Hull | null, engine: Hull | null): Hull {
  if (!wings && !engine) return body;
  const w = wings ?? body;
  const e = engine ?? body;
  return {
    ...body,
    armor: Math.round(body.armor * (1 - WINGS_ARMOR) + w.armor * WINGS_ARMOR),
    speed: Math.round((body.speed * SPEED_FROM.body + w.speed * SPEED_FROM.wings + e.speed * SPEED_FROM.engine) / 10) * 10,
  };
}

const find = (id: string | null) => HULLS.find((h) => h.id === id) ?? null;

/** Which ship a piece comes from, or null if it's the body's own. */
export function pieceFrom(l: Loadout, piece: KitPiece): Hull | null {
  const id = l[FIELD[piece]];
  return id === l.hull ? null : find(id);
}

/** The whole ship in a loadout: pieces, plating and all. */
export function shipOf(l: Loadout): Hull {
  const body = find(l.hull);
  if (!body) throw new Error(`No hull with id "${l.hull}"`);
  const ship = buildShip(body, pieceFrom(l, 'wings'), pieceFrom(l, 'engine'));
  return l.plating ? { ...ship, armor: platedArmor(ship.armor, l.plating) } : ship;
}

/** The ships whose pieces this pilot can use: every one they own. */
export function ownedShips(p: Profile): Hull[] {
  return HULLS.filter((h) => h.price === 0 || p.partsOwned.includes(h.id));
}

/** Swaps a piece for one from another ship you own (or back to the body's own). Free! Returns false if it isn't yours. */
export function swapPiece(p: Profile, piece: KitPiece, hullId: string | null): boolean {
  if (hullId !== null && !ownedShips(p).some((h) => h.id === hullId)) return false;
  p.loadout[FIELD[piece]] = hullId === p.loadout.hull ? null : hullId;
  return true;
}

/** Tidies a loaded save: pieces only come from ships you own. */
export function repairPieces(p: Profile): void {
  for (const piece of ['wings', 'engine'] as const) {
    if (!swapPiece(p, piece, p.loadout[FIELD[piece]])) p.loadout[FIELD[piece]] = null;
  }
}

/** Silly names for mixed-up ships: the front of one name and the back of another, like "Zipback". */
export function shipName(l: Loadout): string {
  const body = find(l.hull);
  if (!body) return 'Ship';
  const other = pieceFrom(l, 'wings') ?? pieceFrom(l, 'engine');
  if (!other) return body.name;
  const halves = (name: string): [string, string] => {
    const words = NAME_HALVES[name];
    return words ?? [name.slice(0, Math.ceil(name.length / 2)), name.slice(Math.ceil(name.length / 2))];
  };
  const back = halves(other.name)[1];
  return halves(body.name)[0] + back.toLowerCase();
}

/** Where each name splits, so the mixes are easy to say. */
const NAME_HALVES: Record<string, [string, string]> = {
  Scrapper: ['Scrap', 'per'],
  'Dune Hopper': ['Dune', 'hopper'],
  'Tin Turtle': ['Tin', 'turtle'],
  Zipwing: ['Zip', 'wing'],
  Shellback: ['Shell', 'back'],
  Magnetail: ['Magne', 'tail'],
  Blinkfox: ['Blink', 'fox'],
  'Twin Comet': ['Twin', 'comet'],
  'Hive Hauler': ['Hive', 'hauler'],
  'Rumble Rhino': ['Rumble', 'rhino'],
  'Lantern Moth': ['Lantern', 'moth'],
};

// --- What's new in the Workshop ----------------------------------------------------------------

/** The Workshop's tabs with things to unlock. */
export type KitTab = 'gizmos' | 'burst' | 'buddy';
export interface KitItem {
  id: string; // what profile.shopSeen remembers
  tab: KitTab;
  name: string;
  icon: string;
  unlock: UnlockRule;
}

/** A Burst's name in profile.shopSeen. */
export const burstPart = (id: string) => `burst.${id}`;

/** Everything in the Workshop that a level can unlock. */
export const KIT: KitItem[] = [
  ...GIZMOS.map((g): KitItem => ({ id: gizmoPart(g.id), tab: 'gizmos', name: g.name, icon: g.icon, unlock: g.unlock })),
  ...BURSTS.map((b): KitItem => ({ id: burstPart(b.id), tab: 'burst', name: b.name, icon: b.icon, unlock: b.unlock })),
  ...WINGMATES.map((w): KitItem => ({ id: w.id, tab: 'buddy', name: w.name, icon: w.icon, unlock: w.unlock })),
];

/** Unlocked things this pilot hasn't looked at yet (for the NEW badges). Starter things are never "new". */
export function freshKit(p: Profile): KitItem[] {
  return KIT.filter((k) => k.unlock.kind !== 'start' && isUnlocked(k.unlock, p.campaign, p.supernova) && !p.shopSeen.includes(k.id));
}

/** The pilot opened a tab: nothing in it is new any more. Returns true if anything was. */
export function markKitSeen(p: Profile, tab: KitTab): boolean {
  const fresh = freshKit(p).filter((k) => k.tab === tab);
  p.shopSeen.push(...fresh.map((k) => k.id));
  return fresh.length > 0;
}

/** What clearing this level adds to the Workshop. */
export function kitUnlockedBy(levelId: string): KitItem[] {
  return KIT.filter((k) => k.unlock.kind === 'level' && k.unlock.level === levelId);
}
