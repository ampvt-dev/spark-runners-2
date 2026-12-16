/**
 * TOUGHNESS AND THREAT: how dangerous each world's robots are.
 *
 * Every world has five numbers (its THREAT):
 *  - armor:       × robot and boss armor. In the Geode Mines every robot has
 *                 6 times the armor it would have in Rustfall.
 *  - punch:       how much each robot bullet hurts. 1 in Rustfall, 4 in the
 *                 Geode Mines. (Crashing into a robot hurts twice that.)
 *  - fireRate:    × how often robots and bosses shoot.
 *  - bulletSpeed: × how fast robot bullets fly.
 *  - robotSpeed:  × how fast flying robots move (ground robots drive with the ground).
 *
 * Why? Each world's shop sells stronger gear (about 1.5 times the last
 * world's, src/data/tiers.ts). Playtest feedback (Dec 2026): the robots
 * didn't keep up, so by the last world the ship was scrapping them faster
 * than ever, and a 1-damage bullet against a big recharging shield did
 * nothing. Now the armor grows about as fast as the gear (so robots take
 * about as long to scrap in every world, with that world's gear), and the
 * punch, fire rate and speeds grow on top (so every world is more
 * dangerous than the last). Rustfall stays as written: it's where you learn.
 *
 * CADETS feel only half of the growth in punch, fire rate and speed
 * (CADET_THREAT), so younger pilots get a gentler climb. Armor is the same
 * for both, because both buy the same gear.
 *
 * Robots NEVER look at your ship. They're as tough as their world says,
 * whatever you fly, so every upgrade you buy really helps.
 *
 * No Phaser here, so tests/power.test.ts and tests/threat.test.ts can check the numbers.
 */
import { SUPERNOVA, type Difficulty, type DifficultyId } from '../data/difficulty';

export interface WorldThreat {
  armor: number;
  punch: number;
  fireRate: number;
  bulletSpeed: number;
  robotSpeed: number;
}

/** Each world's threat. Rustfall is the robots as written in their files. */
export const THREAT: Record<string, WorldThreat> = {
  rustfall: { armor: 1, punch: 1, fireRate: 1, bulletSpeed: 1, robotSpeed: 1 }, // World 1: as written
  glowshroom: { armor: 1.4, punch: 1.5, fireRate: 1.08, bulletSpeed: 1.04, robotSpeed: 1.04 },
  emberforge: { armor: 2, punch: 2, fireRate: 1.16, bulletSpeed: 1.08, robotSpeed: 1.08 },
  carnival: { armor: 2.9, punch: 2.5, fireRate: 1.24, bulletSpeed: 1.12, robotSpeed: 1.12 },
  cloudtop: { armor: 4.2, punch: 3, fireRate: 1.32, bulletSpeed: 1.16, robotSpeed: 1.16 },
  geode: { armor: 6, punch: 4, fireRate: 1.4, bulletSpeed: 1.2, robotSpeed: 1.2 },
  ark: { armor: 8.5, punch: 5, fireRate: 1.5, bulletSpeed: 1.25, robotSpeed: 1.24 }, // World 7: the finale
  darkdrawer: { armor: 6, punch: 4, fireRate: 1.4, bulletSpeed: 1.2, robotSpeed: 1.2 }, // the secret world: the same tier as the Geode Mines
  dawn: { armor: 11, punch: 5.5, fireRate: 1.55, bulletSpeed: 1.27, robotSpeed: 1.26 }, // the Midnight world: a step past the Lantern Ark
};

/** A world that isn't in the table: robots as written. */
const AS_WRITTEN: WorldThreat = THREAT.rustfall;

/** Cadets feel this share of the growth in punch, fire rate and speed (armor grows the same for everyone). */
export const CADET_THREAT = 0.5;

/** Each world's armor multiplier on its own (the "toughness"), for the galaxy map's suggestions and the tests. */
export const TOUGHNESS: Record<string, number> = Object.fromEntries(Object.entries(THREAT).map(([id, t]) => [id, t.armor]));

/** The last world. After the story, every world is at least this dangerous. */
const TOP_WORLD = 'ark';

/**
 * In SUPERNOVA you fly with your best gear, so every world is at least as
 * dangerous as the Lantern Ark (Midnight's own multipliers, in
 * src/data/difficulty.ts, come on top of this).
 */
export const SUPERNOVA_TOUGHNESS = TOUGHNESS[TOP_WORLD];

/**
 * Midnight's own climb: × robot armor, world by world, on top of the Lantern
 * Ark's. Midnight gear (tiers 7 and 8) keeps getting stronger as you fly, so
 * without this the last Midnight bosses fell faster than the first ones.
 */
export const MIDNIGHT_CLIMB: Record<string, number> = {
  rustfall: 1,
  glowshroom: 1.05,
  emberforge: 1.1,
  carnival: 1.3,
  cloudtop: 1.7,
  geode: 2.1,
  darkdrawer: 2.1, // the same tier as the Geode Mines
  ark: 2.4,
  dawn: 2.5, // Lord Snooze: the last word
};

/** A world's toughness (armor multiplier). A world that isn't in the table counts as 1. */
export function toughnessOf(worldId: string): number {
  return TOUGHNESS[worldId] ?? 1;
}

/**
 * How much tougher a world's robots are right now: the world's own number,
 * raised to the Lantern Ark's at Midnight, where it also climbs world by
 * world (MIDNIGHT_CLIMB). This is what the level uses when robots and
 * bosses arrive.
 */
export function toughnessFor(worldId: string, supernova: boolean): number {
  const own = toughnessOf(worldId);
  return supernova ? Math.max(own, SUPERNOVA_TOUGHNESS) * (MIDNIGHT_CLIMB[worldId] ?? 1) : own;
}

/**
 * Everything that makes a world's robots tough, multiplied together:
 * the world, Cadet or Ace (`difficultyArmor`), and Midnight.
 * The galaxy map uses this to suggest how strong a ship should be.
 */
export function robotArmorMult(worldId: string, difficultyArmor: number, supernova: boolean): number {
  const supernovaArmor = supernova ? SUPERNOVA.enemyArmor : 1;
  return toughnessFor(worldId, supernova) * difficultyArmor * supernovaArmor;
}

/** Only `share` of the way from 1 to `x` (a Cadet's gentler climb). */
const soften = (x: number, share: number) => 1 + (x - 1) * share;

/**
 * A world's threat as a level uses it: raised to the Lantern Ark's in
 * Midnight, and gentler for Cadets (everything but armor).
 */
export function threatFor(worldId: string, difficulty: DifficultyId, supernova: boolean): WorldThreat {
  const own = THREAT[worldId] ?? AS_WRITTEN;
  const top = THREAT[TOP_WORLD];
  const t: WorldThreat = supernova
    ? {
        armor: Math.max(own.armor, top.armor),
        punch: Math.max(own.punch, top.punch),
        fireRate: Math.max(own.fireRate, top.fireRate),
        bulletSpeed: Math.max(own.bulletSpeed, top.bulletSpeed),
        robotSpeed: Math.max(own.robotSpeed, top.robotSpeed),
      }
    : { ...own };
  if (difficulty === 'cadet') {
    t.punch = soften(t.punch, CADET_THREAT);
    t.fireRate = soften(t.fireRate, CADET_THREAT);
    t.bulletSpeed = soften(t.bulletSpeed, CADET_THREAT);
    t.robotSpeed = soften(t.robotSpeed, CADET_THREAT);
  }
  return t;
}

/**
 * Cadet or Ace (with Midnight and Star levels) plus a world's threat:
 * harder-hitting, faster bullets, shot more often, from faster robots.
 * (Armor comes separately, from toughnessFor, as each robot arrives.)
 */
export function withThreat(diff: Difficulty, t: WorldThreat): Difficulty {
  return {
    ...diff,
    punch: diff.punch * t.punch,
    enemyFireRate: diff.enemyFireRate * t.fireRate,
    bulletSpeed: diff.bulletSpeed * t.bulletSpeed,
    robotSpeed: diff.robotSpeed * t.robotSpeed,
  };
}
