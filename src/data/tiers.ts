/**
 * TIERS: how far along the galaxy each world is, from 1 to 7.
 *
 * Every shop part belongs to the tier of the world that unlocks it. Each
 * tier's best gear is about half again as strong (1.5×) as the tier before,
 * so a part from a later world is always a real step up.
 * (The numbers that make that true are in src/systems/power.ts.)
 *
 * This is the ONE place tiers are written down. Change a number here and the
 * shop, Ship Power and the tests all follow.
 *
 * Some worlds here are still being built (S5 and S6 in PLAN.md). Their rows are
 * ready, so the climb is planned all the way to the Lantern Ark.
 */

export const WORLD_TIERS: Record<string, number> = {
  rustfall: 1, // World 1: Rustfall by Night
  glowshroom: 2, // World 2: Glowshroom Bog
  emberforge: 3, // World 3: Ember Forge
  carnival: 4, // World 4: Carnival Comet
  cloudtop: 5, // World 5: Cloudtop Isles
  geode: 6, // World 6: Geode Mines
  ark: 7, // World 7: the Lantern Ark, Countess Candela's nest-ship
  darkdrawer: 6, // the secret world: the corner of Away where Dot landed
};

/** Parts you start with are tier 1. */
export const START_TIER = 1;

/** The after-the-story Hangar tier (Midnight mode, S6) is tier 8. */
export const SUPERNOVA_TIER = 8;

/** The tier of a world. A world that isn't in the table counts as tier 1. */
export function worldTier(worldId: string): number {
  return WORLD_TIERS[worldId] ?? START_TIER;
}
