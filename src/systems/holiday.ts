/**
 * HOLIDAY TIME: what day it is, and what that changes.
 *
 * All December the game dresses up: snow outdoors, colored lights on the title
 * screen and in the Hangar, and a holiday song. On New Year's Eve there are
 * fireworks too. On January 1 it all packs itself away until next December.
 *
 * It only looks at the iPad's own calendar, so it works with no internet.
 * The drawing is in src/game/holidayFx.ts.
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
