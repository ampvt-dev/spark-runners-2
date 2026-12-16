/**
 * WORLD PICTURES: which robots, bosses, ground things and scenery a level shows.
 *
 * Nine worlds of robots are too many pictures for an older iPad to hold at
 * once (the game would freeze, or Safari would close it). So these pictures
 * don't load at the start: each level loads just its own (src/game/art.ts),
 * and lets go of them after you leave.
 *
 * How does it know what a level shows?
 *   1. Everything with the level's world in its name ("enemy-geode-beetle").
 *   2. Everything the level's data talks about: its waves, set pieces, boss,
 *      scenery... It looks through all of it, so a robot borrowed from another
 *      world is found too (and the robots THAT one drops or splits into).
 *   3. Its set pieces (crystal pillars, lava vents, the mine cart).
 *   4. The Star Catcher and the secret wall, which turn up in any world.
 *
 * No Phaser here, so tests/worldArt.test.ts can check every level.
 */
import { ASSETS } from '../data/assets';
import { BOSSES, ENEMIES, GROUND_TARGETS, SCENERY } from '../data/worlds';
import { STAR_CATCHER } from './lostStars';

/** Pictures that belong to a world: "enemy-geode-beetle", "prop-rustfall-pipes"... */
const WORLD_PICTURE = /^(enemy|boss|bosspart|miniboss|prop|ground)-([a-z]+)/;

export const isWorldArt = (key: string): boolean => WORLD_PICTURE.test(key);

/** Every world picture there is. */
export const WORLD_ART: string[] = ASSETS.flatMap((a) => (a.kind === 'image' && isWorldArt(a.key) ? [a.key] : []));

/** The wall a secret hides behind when the level doesn't name its own (src/game/SecretSpots.ts). */
const SECRET_WALL = 'prop-rustfall-cracked-wall';

/**
 * Set pieces: a level (or a boss) that has one of these shows this picture,
 * whatever world it's in. The Countess's last fight borrows the Geode Mines' crystals!
 */
const SET_PIECES: Record<string, string> = {
  pillars: 'ground-geode-pillar',
  digs: 'ground-geode-pillar',
  cart: 'ground-geode-cart',
  vents: 'ground-emberforge-vent',
};

/** Data that other data points to by name. (A list, because a robot and a scenery can share a name: 'darkdrawer-fluff'.) */
const NAMED = new Map<string, unknown[]>();
for (const thing of [...ENEMIES, ...GROUND_TARGETS, ...BOSSES]) NAMED.set(thing.id, [...(NAMED.get(thing.id) ?? []), thing]);
for (const [id, scenery] of Object.entries(SCENERY)) NAMED.set(id, [...(NAMED.get(id) ?? []), scenery]);

/**
 * The world pictures `world` needs to show `data` (a level, an Endless world,
 * or just a scenery): its own, plus anything `data` talks about.
 */
export function worldArtFor(world: string | null, ...data: unknown[]): string[] {
  const need = new Set<string>([SECRET_WALL]);
  for (const key of WORLD_ART) if (WORLD_PICTURE.exec(key)![2] === world) need.add(key);

  // Look through everything the data talks about, and everything THAT talks about
  const seen = new Set<unknown>();
  const look = (value: unknown): void => {
    if (value === null || value === undefined || seen.has(value)) return;
    if (typeof value !== 'string' && typeof value !== 'object') return;
    seen.add(value);
    if (typeof value === 'object') {
      for (const [name, inside] of Object.entries(value)) {
        if (inside && Object.hasOwn(SET_PIECES, name)) need.add(SET_PIECES[name]);
        look(inside);
      }
      return;
    }
    look(NAMED.get(value));
    // The picture itself, and its other looks ("boss-x" → "boss-x-2", "bosspart-x-stub")
    if (isWorldArt(value)) for (const key of WORLD_ART) if (key === value || key.startsWith(`${value}-`)) need.add(key);
  };
  [STAR_CATCHER, ...data].forEach(look);
  return [...need].filter((key) => WORLD_ART.includes(key));
}
