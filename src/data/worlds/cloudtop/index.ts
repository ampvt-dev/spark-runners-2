/**
 * CLOUDTOP ISLES, World 5: little islands that float on the clouds, each with a
 * lighthouse. The lighthouses show everybody the way home. They've all gone dark.
 *
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Isles' robots                  bosses.ts  the Pelican, and Baron Weathervane
 *   story.ts   Chapter 5                          scenery.ts each level's background layers
 *   music.ts   the Isles' songs                   assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * THE ISLES' TRICK: THE WIND. Streaks warn you, then WHOOSH: every ship and every
 * shot is pushed sideways (src/systems/wind.ts). Curve your shots round corners!
 * ITS NEW KIND OF LEVEL: a chase (Special Delivery, src/systems/chase.ts).
 */
import type { WorldModule } from '../../types';
import { CLOUDTOP_ASSETS } from './assets';
import { CLOUDTOP_BOSSES } from './bosses';
import { CLOUDTOP_ENEMIES, CLOUDTOP_GROUND_TARGETS } from './enemies';
import { CLOUDTOP_1 } from './levels/cloudtop-1';
import { CLOUDTOP_2 } from './levels/cloudtop-2';
import { CLOUDTOP_3 } from './levels/cloudtop-3';
import { CLOUDTOP_4 } from './levels/cloudtop-4';
import { CLOUDTOP_NAP } from './levels/cloudtop-nap';
import { CLOUDTOP_SONGS } from './music';
import { CLOUDTOP_SCENERY } from './scenery';
import { CLOUDTOP_STORY } from './story';

export const CLOUDTOP: WorldModule = {
  world: {
    id: 'cloudtop',
    name: 'Cloudtop Isles',
    blurb: 'Islands in the sky. Please do not look down.',
    backdrop: 'bg-cloudtop-isles-far',
    levels: ['cloudtop-1', 'cloudtop-2', 'cloudtop-3', 'cloudtop-4'],
    fork: { after: 'cloudtop-1', paths: ['cloudtop-2', 'cloudtop-3'], then: 'cloudtop-4' },
    secretLevels: ['cloudtop-nap'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [CLOUDTOP_1, CLOUDTOP_2, CLOUDTOP_3, CLOUDTOP_4, CLOUDTOP_NAP],
  enemies: CLOUDTOP_ENEMIES,
  groundTargets: CLOUDTOP_GROUND_TARGETS,
  bosses: CLOUDTOP_BOSSES,
  story: CLOUDTOP_STORY,
  scenery: CLOUDTOP_SCENERY,
  songs: CLOUDTOP_SONGS,
  assets: CLOUDTOP_ASSETS,
};
