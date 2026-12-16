/**
 * GEODE MINES, World 6: crystal mines, deep underground. The darkest world there
 * is. It's where Dot landed when she was thrown "away" (the droid is scared, and
 * says so, and that helps).
 *
 *   levels/    one file per level, plus helpers.ts (the wave and crystal shortcuts)
 *   enemies.ts the Mines' robots                  bosses.ts  the 3:15, and the Big Digger
 *   story.ts   Chapter 6                          scenery.ts each level's background layers
 *   music.ts   the Mines' songs                   assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * THE MINES' TRICK: CRYSTAL PILLARS. Nothing shoots through one, so hide behind it.
 * But bump into one and it shatters on you (src/systems/pillars.ts).
 * ITS NEW KIND OF LEVEL: the Mine Cart, three times as fast, with gates to steer through.
 */
import type { WorldModule } from '../../types';
import { GEODE_ASSETS } from './assets';
import { GEODE_BOSSES } from './bosses';
import { GEODE_ENEMIES, GEODE_GROUND_TARGETS } from './enemies';
import { GEODE_1 } from './levels/geode-1';
import { GEODE_2 } from './levels/geode-2';
import { GEODE_3 } from './levels/geode-3';
import { GEODE_4 } from './levels/geode-4';
import { GEODE_SOCKS } from './levels/geode-socks';
import { GEODE_SONGS } from './music';
import { GEODE_SCENERY } from './scenery';
import { GEODE_STORY } from './story';

export const GEODE: WorldModule = {
  world: {
    id: 'geode',
    name: 'Geode Mines',
    blurb: 'Deep, dark and sparkly. Hold somebody\'s hand.',
    backdrop: 'bg-geode-shaft-far',
    levels: ['geode-1', 'geode-2', 'geode-3', 'geode-4'],
    fork: { after: 'geode-1', paths: ['geode-2', 'geode-3'], then: 'geode-4' },
    secretLevels: ['geode-socks'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [GEODE_1, GEODE_2, GEODE_3, GEODE_4, GEODE_SOCKS],
  enemies: GEODE_ENEMIES,
  groundTargets: GEODE_GROUND_TARGETS,
  bosses: GEODE_BOSSES,
  story: GEODE_STORY,
  scenery: GEODE_SCENERY,
  songs: GEODE_SONGS,
  assets: GEODE_ASSETS,
};
