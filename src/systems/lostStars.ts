/**
 * LOST STARS: the stars Countess Candela caught in jars. Every trail level has
 * one, and bringing them home is what the whole game is about.
 *
 *  - In most levels a STAR CATCHER flies in with the star in its jar. Scrap it
 *    and the star is free. If it gets away it comes past ONCE more.
 *  - In a boss level the boss has the star, so beating the boss frees it.
 *    (A mini-boss is only a guard: that level has a Star Catcher too.)
 *  - You only keep a star if you finish the level. Going down doesn't lose
 *    it: a checkpoint retry remembers it.
 *  - Each star counts once. Every star you bring home lights up more of the
 *    Spark Station (src/data/station.ts).
 *
 * (Don't mix these up with STAR LEVELS, which are harder replays: src/systems/stars.ts.)
 *
 * No Phaser here, so tests/lostStars.test.ts can check every rule.
 */
import type { Level, World } from '../data/types';
import type { Progress } from './save';
import { LOITER_SECS } from './paths';

/** The Star Catcher's robot id. It's the same one in every world. */
export const STAR_CATCHER = 'rustfall-star-catcher';
/** It hangs around this long before it gives up and flies off. */
export const STAR_CATCHER_STAYS = LOITER_SECS;
/** If it got away, it comes past again this many seconds after it first arrived. */
export const STAR_CATCHER_BACK = 42;
/** Its name in co-op, so every iPad means the same robot. */
export const starCatcherId = (visit: number) => `star${visit}`;

/** Who has this level's star? Secret levels have none. */
export function starHolder(level: Level): 'catcher' | 'boss' | 'nobody' {
  if (level.starCatcher) return 'catcher';
  return level.boss && !level.miniBoss ? 'boss' : 'nobody';
}

/** The times the Star Catcher can fly in: once, and once more if there's room before the level ends. */
export function starCatcherVisits(level: Level): number[] {
  if (!level.starCatcher) return [];
  const first = level.starCatcher.at;
  const again = first + STAR_CATCHER_BACK;
  return again + 8 <= level.lengthSecs ? [first, again] : [first];
}

/** Which stars this pilot has brought home. */
export function starsHome(progress: Pick<Progress, 'lostStars'>): string[] {
  return progress.lostStars ?? [];
}

/** Brings a level's star home. Returns true only the first time. */
export function bringStarHome(progress: Pick<Progress, 'lostStars'>, levelId: string): boolean {
  const home = (progress.lostStars ??= []);
  if (home.includes(levelId)) return false;
  home.push(levelId);
  return true;
}

/** Every level that has a star, world after world. */
export function starLevels(worlds: World[], levels: Level[]): string[] {
  const onTrail = worlds.filter((w) => !w.hidden).flatMap((w) => w.levels);
  return onTrail.filter((id) => {
    const level = levels.find((l) => l.id === id);
    return level !== undefined && starHolder(level) !== 'nobody';
  });
}

/** Tidies a loaded save: only real star levels, each once. */
export function repairLostStars(progress: Progress, allowed: string[]): void {
  const home = Array.isArray(progress.lostStars) ? progress.lostStars : [];
  progress.lostStars = allowed.filter((id) => home.includes(id));
}
