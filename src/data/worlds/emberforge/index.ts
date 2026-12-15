/**
 * EMBER FORGE, World 3: a volcano that makes things. Spoons, mostly. Now its
 * robots are bottling the lava's glow for Countess Candela, and everybody is cold.
 *
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Forge's robots                 bosses.ts  Huff and Puff, and Old Smelty
 *   story.ts   Chapter 3                          scenery.ts each level's background layers
 *   music.ts   the Forge's songs                  assets.ts  its art list
 *   looks.ts   code-drawn grounds (the game loads it; see ../looks.ts)
 *
 * THE FORGE'S TRICK: LAVA VENTS. A crack in the ground glows, then SPURTS. Get
 * off it! But it hurts robots far more than you, so lure them over one.
 */
import type { WorldModule } from '../../types';
import { EMBERFORGE_ASSETS } from './assets';
import { EMBERFORGE_BOSSES } from './bosses';
import { EMBERFORGE_ENEMIES, EMBERFORGE_GROUND_TARGETS } from './enemies';
import { EMBERFORGE_1 } from './levels/emberforge-1';
import { EMBERFORGE_2 } from './levels/emberforge-2';
import { EMBERFORGE_3 } from './levels/emberforge-3';
import { EMBERFORGE_4 } from './levels/emberforge-4';
import { EMBERFORGE_MINE } from './levels/emberforge-mine';
import { EMBERFORGE_SONGS } from './music';
import { EMBERFORGE_SCENERY } from './scenery';
import { EMBERFORGE_STORY } from './story';

export const EMBERFORGE: WorldModule = {
  world: {
    id: 'emberforge',
    name: 'Ember Forge',
    blurb: 'Hot rocks, warm lava, zero ice cream.',
    backdrop: 'bg-emberforge-rock-far',
    levels: ['emberforge-1', 'emberforge-2', 'emberforge-3', 'emberforge-4'],
    fork: { after: 'emberforge-1', paths: ['emberforge-2', 'emberforge-3'], then: 'emberforge-4' },
    secretLevels: ['emberforge-mine'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [EMBERFORGE_1, EMBERFORGE_2, EMBERFORGE_3, EMBERFORGE_4, EMBERFORGE_MINE],
  enemies: EMBERFORGE_ENEMIES,
  groundTargets: EMBERFORGE_GROUND_TARGETS,
  bosses: EMBERFORGE_BOSSES,
  story: EMBERFORGE_STORY,
  scenery: EMBERFORGE_SCENERY,
  songs: EMBERFORGE_SONGS,
  assets: EMBERFORGE_ASSETS,
};
