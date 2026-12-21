/**
 * HOLIDAY TIME: what day it is, and what that changes.
 *
 * All December the game dresses up: snow outdoors, colored lights on the title
 * screen and in the Hangar, and a holiday song. On New Year's Eve there are
 * fireworks too. On January 1 it all packs itself away until next December.
 *
 * It only looks at the iPad's own calendar, so it works with no internet.
 * The drawing is in src/game/holidayFx.ts.
 *
 * CHRISTMAS PICTURES (version 2.6): in December, any picture with a Christmas
 * version (the same name ending in "-holiday", like portrait-hero-1-neutral-holiday)
 * is shown instead of the usual one. The pilots wear knitted hats, the title
 * screen has a tree made of scrap, and so on. src/game/art.ts does the swap
 * when it loads pictures, so no screen has to know about it.
 *
 * Every ship wears a bobble hat and a scarf (src/game/ShipModel.ts), and some
 * robots wear a bow. Scrap a robot with a bow and it drops a present full of
 * scrap. Three stickers can only be earned in December (src/data/cosmetics.ts).
 */

/** Months count from 0, so December is 11. (Blame whoever invented computers.) */
const DECEMBER = 11;

/** True from December 1 to the very end of New Year's Eve. */
export function isHolidayTime(today = new Date()): boolean {
  return today.getMonth() === DECEMBER;
}

/** True all day on December 31. (Some pilots have an early bedtime.) */
export function isNewYearsEve(today = new Date()): boolean {
  return today.getMonth() === DECEMBER && today.getDate() === 31;
}

/**
 * The ground pictures it snows on: the ones with a sky above them.
 * Not down a mine, inside the Ark or under a big top. It doesn't snow in the
 * Ember Forge (far too hot), or in the Scrap Storm (enough going on already).
 */
export const SNOWY_GROUNDS = [
  'bg-menu-night',
  'bg-rustfall-far',
  'bg-rustfall-night-far',
  'bg-canyon-far',
  'bg-glowshroom-lane-far',
  'bg-glowshroom-disco-far',
  'bg-carnival-midway-far',
  'bg-carnival-parade-far',
  'bg-carnival-derby-far',
  'bg-cloudtop-isles-far',
  'bg-cloudtop-row-far',
  'bg-cloudtop-tower-far',
  'bg-cloudtop-nine-far',
];

/** Is it snowing over this ground picture today? */
export function isSnowingOn(ground: string, today = new Date()): boolean {
  return isHolidayTime(today) && SNOWY_GROUNDS.includes(ground);
}

/** The song for the title screen: the holiday one in December. */
export function titleSong(today = new Date()): 'title' | 'holiday' {
  return isHolidayTime(today) ? 'holiday' : 'title';
}

// ---------------------------------------------------------------------------
// Christmas pictures
// ---------------------------------------------------------------------------

/** The end of a Christmas picture's name. */
export const HOLIDAY_VERSION = '-holiday';

/** Is this picture the Christmas version of another one? */
export function isHolidayVersion(key: string): boolean {
  return key.endsWith(HOLIDAY_VERSION);
}

/** The picture to look for first: in December, its Christmas version. (If there isn't one, the usual picture is shown.) */
export function holidayKey(key: string, today = new Date()): string {
  return isHolidayTime(today) && !isHolidayVersion(key) ? key + HOLIDAY_VERSION : key;
}

// ---------------------------------------------------------------------------
// Robots with bows, and presents
// ---------------------------------------------------------------------------

/** About one robot in this many wears a bow. */
export const BOW_EVERY = 10;

/** What a present is worth: as much as a big scrap crate, or twice that from a tough robot. */
export const PRESENT_SCRAP = 25;
export const BIG_PRESENT_SCRAP = 50;

/** A robot this tough (armor) or tougher drops the big present. */
export const BIG_PRESENT_ARMOR = 20;

/** The bits of a robot that say whether it can wear a bow. */
export interface BowCheck {
  ground?: boolean; // ground targets sit on the ground: no bows
  lantern?: string; // lanterns light up instead of bursting
  thief?: unknown; // Magpie Bots fly off with your scrap
  runaway?: boolean; // can't be scrapped at all
}

/**
 * Which bow a robot wears, if any. It's worked out from the robot's name, so
 * in co-op the same robots wear bows on every iPad. Robots that are part of a
 * secret (`tagged`) never wear one, so the puzzles look the same.
 */
export function bowFor(id: string, kind: BowCheck, tagged: boolean, today = new Date()): 'red' | 'green' | null {
  if (!isHolidayTime(today) || tagged || kind.ground || kind.lantern || kind.thief || kind.runaway) return null;
  const n = nameNumber(id);
  if (n % BOW_EVERY !== 0) return null;
  return Math.floor(n / BOW_EVERY) % 2 === 0 ? 'red' : 'green';
}

/** Which present a robot with a bow drops, by how tough it is. */
export function presentFor(armor: number): { kind: 'present' | 'present-big'; scrap: number } {
  return armor >= BIG_PRESENT_ARMOR ? { kind: 'present-big', scrap: BIG_PRESENT_SCRAP } : { kind: 'present', scrap: PRESENT_SCRAP };
}

/** Turns a name into a number that's always the same for that name (and quite different for the next one). */
function nameNumber(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
