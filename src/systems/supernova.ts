/**
 * MIDNIGHT MODE: the game's second round, for pilots who finished the story.
 *
 * (In the code it's still called "supernova", its name in Spark Runners 1. The save
 * files and save codes use that word, so it stays. Pilots only ever see "Midnight".)
 *
 * How it goes:
 *  1. Finish the story (the Lantern Ark's last level, FINAL_LEVEL below). The stars
 *     are home, but somebody has put the sun to bed, so it's still midnight.
 *  2. The next time you open the galaxy map, Midnight mode opens
 *     (src/scenes/SupernovaScene.ts).
 *  3. A MIDNIGHT switch appears on the galaxy map. With it on, you play every world
 *     again with overtired robots (gold ELITE leaders, an extra boss phase, extra
 *     waves) and 2.5 times the scrap. Midnight keeps its own progress in
 *     profile.supernova: levels open and done, secrets, logs. Your ship and scrap
 *     are shared (carry-over, src/data/difficulty.ts).
 *  4. Beat the Lantern Ark again, at Midnight, and the last world opens: the Snooze.
 *  5. Wake up Lord Snooze there for the TRUE ENDING, dawn: a legendary ship and a
 *     gold paint.
 *
 * No Phaser here, so tests/supernova.test.ts can check every rule.
 */
import { DIFFICULTY, SUPERNOVA, SUPERNOVA_CARRY_OVER, type Difficulty, type DifficultyId } from '../data/difficulty';
import type { Item, World } from '../data/types';
import { FIRST_LEVEL, newProfile, type Profile, type Progress } from './save';

/**
 * THE CAMPAIGN'S LAST LEVEL: clear it and the campaign is beaten.
 * It lives in src/systems/unlocks.ts; every Midnight rule reads the story's end
 * from there, and only there.
 */
import { FINAL_LEVEL } from './unlocks';
export { FINAL_LEVEL };

/** The Snooze's first level: it opens when the Lantern Ark is beaten at Midnight. */
export const SNOOZE_FIRST = 'dawn-1';

/** The Snooze's last level: wake Lord Snooze there for the true ending. */
export const SNOOZE_FINALE = 'dawn-3';

/** The true ending's rewards (they're at the END of their lists in src/data/). */
export const LEGEND_HULL = 'hull.dawnbreaker';
export const GOLD_PAINT = 'paint.supernova-gold';

/** A pilot's Midnight progress (profile.supernova). */
export type SupernovaProgress = Profile['supernova'];

// --- Opening Midnight mode -----------------------------------------------------------

/**
 * True once the pilot has finished the story: by the campaignBeaten flag, or by
 * having cleared FINAL_LEVEL (so an old save can't get stuck).
 */
export function isCampaignBeaten(p: Profile): boolean {
  return p.campaignBeaten || p.campaign.levelsDone.includes(FINAL_LEVEL);
}

/** True when the Midnight unlock scene should play (once, on the galaxy map). */
export function needsSupernovaIntro(p: Profile): boolean {
  return isCampaignBeaten(p) && !p.supernova.unlocked;
}

/**
 * Opens Midnight mode for a pilot and switches it on.
 * With carry-over (the usual), the ship and scrap come along. Without it,
 * Midnight starts with the starter ship and no scrap (paint and stickers stay).
 */
export function unlockSupernova(p: Profile, carryOver: boolean = SUPERNOVA_CARRY_OVER): void {
  p.campaignBeaten = true;
  p.supernova.unlocked = true;
  p.supernova.playing = true;
  if (!p.supernova.levelsOpen.includes(FIRST_LEVEL)) p.supernova.levelsOpen.push(FIRST_LEVEL);
  if (carryOver) return;
  const fresh = newProfile(p.slot, p.name, p.avatar, p.difficulty);
  p.scrap = 0;
  p.partsOwned = fresh.partsOwned; // the garage starts over too
  p.gunLevels = {};
  p.loadout = { ...fresh.loadout, paint: p.loadout.paint, decal: p.loadout.decal };
}

// --- The Midnight switch -------------------------------------------------------------

/** True while the pilot is playing in Midnight mode. */
export function isPlaying(p: Profile): boolean {
  return p.supernova.unlocked && p.supernova.playing;
}

/** Flips the galaxy map's Midnight switch. It can't go on before Midnight is unlocked. */
export function setPlaying(p: Profile, on: boolean): void {
  p.supernova.playing = on && p.supernova.unlocked;
}

/**
 * The progress the game is playing with right now: the Midnight one while
 * the switch is on, else the campaign one. Levels, secrets, chips and
 * checkpoints all read and write this.
 */
export function progressOf(p: Profile): Progress {
  return isPlaying(p) ? p.supernova : p.campaign;
}

/** The worlds on the galaxy map: the Snooze (supernovaOnly) only shows at Midnight. */
export function worldsFor(p: Profile, worlds: World[]): World[] {
  return isPlaying(p) ? worlds : worlds.filter((w) => !w.supernovaOnly);
}

/** Night-Light Logs found in either mode (the Chips screen shows them all). */
export function logsFound(p: Profile): string[] {
  const all = [...p.campaign.memoryChips];
  for (const id of p.supernova.memoryChips) if (!all.includes(id)) all.push(id);
  return all;
}

// --- How tough it is ----------------------------------------------------------------------

/**
 * Cadet or Ace, with Midnight's multipliers on top when `supernova` is true
 * (robot armor, bullet speed, flyers and scrap). Prices, shields and the
 * magnet stay the pilot's own.
 */
export function difficultyFor(id: DifficultyId, supernova: boolean): Difficulty {
  const base = DIFFICULTY[id];
  if (!supernova) return base;
  return {
    ...base,
    enemyArmor: base.enemyArmor * SUPERNOVA.enemyArmor,
    bulletSpeed: base.bulletSpeed * SUPERNOVA.bulletSpeed,
    waveDensity: base.waveDensity * SUPERNOVA.waveDensity,
    scrapMult: base.scrapMult * SUPERNOVA.scrapMult,
  };
}

// --- Shop parts ------------------------------------------------------------------------------

/** True for the Midnight gear, the Midnight Raven and the legendary Dawnbreaker. */
export function isSupernovaPart(item: Item): boolean {
  return ['supernova', 'midnight', 'trueEnding'].includes(item.unlock.kind);
}

/**
 * Midnight parts stay a surprise: they only show in the shop once Midnight is
 * unlocked. A gift (the Rift Runner Classic) only shows if it's yours.
 */
export function shownInShop(item: Item, p: Profile): boolean {
  if (item.unlock.kind === 'gift') return p.partsOwned.includes(item.id);
  return !isSupernovaPart(item) || p.supernova.unlocked;
}

// --- Clearing levels at Midnight ----------------------------------------------------------

/** Big news from clearing a level at Midnight: the Snooze opened, or the true ending. */
export type SupernovaNews = 'snooze' | 'trueEnding' | null;

/**
 * Call when a level is cleared in Midnight mode. Beating the Lantern Ark opens the
 * Snooze; waking Lord Snooze is the true ending (the gold paint is given and put
 * on, and the legendary hull is waiting in the garage). `farRiftUnlocked` means "the
 * Snooze is open": it's the old name, kept for the save files.
 * Returns the news, the first time only.
 */
export function supernovaClear(p: Profile, levelId: string): SupernovaNews {
  const sn = p.supernova;
  if (levelId === FINAL_LEVEL && !sn.farRiftUnlocked) {
    sn.farRiftUnlocked = true;
    if (!sn.levelsOpen.includes(SNOOZE_FIRST)) sn.levelsOpen.push(SNOOZE_FIRST);
    return 'snooze';
  }
  if (levelId === SNOOZE_FINALE && !sn.trueEnding) {
    sn.trueEnding = true;
    if (!p.cosmeticsOwned.includes(GOLD_PAINT)) p.cosmeticsOwned.push(GOLD_PAINT);
    p.loadout.paint = GOLD_PAINT;
    if (!p.partsOwned.includes(LEGEND_HULL)) p.partsOwned.push(LEGEND_HULL); // a present! (its price is just its "worth")
    return 'trueEnding';
  }
  return null;
}

/** The story scenes that play before the big news (they're in src/data/worlds/dawn/story.ts). */
export const NEWS_SCENES: Record<Exclude<SupernovaNews, null>, string[]> = {
  snooze: ['dawn-opens'],
  trueEnding: ['dawn-true-ending'],
};

/** The Midnight levels a restored pilot has open, besides the trail: Rustfall 1, and the Snooze once it's unlocked. */
export function supernovaOpenExtras(sn: SupernovaProgress): string[] {
  return sn.farRiftUnlocked ? [FIRST_LEVEL, SNOOZE_FIRST] : [FIRST_LEVEL];
}
