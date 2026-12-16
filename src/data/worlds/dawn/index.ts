/**
 * THE SNOOZE, the Midnight world: the biggest bed in the galaxy, with the sun in it.
 *
 * It only shows in Midnight mode, and it opens when you beat the Lantern Ark there
 * (src/systems/supernova.ts). Beat Lord Snooze for the TRUE ENDING: dawn.
 *
 *   levels/    one file per level, plus helpers.ts (the wave and yawn shortcuts)
 *   enemies.ts the bedtime robots                 bosses.ts  Lord Snooze
 *   story.ts   the last chapter                   scenery.ts each level's background layers
 *   music.ts   its two songs                      assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * ITS TRICK: giant yawns. They blow everything sideways. (It's really wind: see
 * Level.windIs.) And every level is a bit lighter than the one before.
 */
import type { WorldModule } from '../../types';
import { DAWN_ASSETS } from './assets';
import { DAWN_BOSSES } from './bosses';
import { DAWN_ENEMIES, DAWN_GROUND_TARGETS } from './enemies';
import { DAWN_1 } from './levels/dawn-1';
import { DAWN_2 } from './levels/dawn-2';
import { DAWN_3 } from './levels/dawn-3';
import { DAWN_SONGS } from './music';
import { DAWN_SCENERY } from './scenery';
import { DAWN_STORY } from './story';

export const DAWN: WorldModule = {
  world: {
    id: 'dawn',
    name: 'The Snooze',
    blurb: 'The biggest bed in the galaxy. The sun is in it.',
    backdrop: 'bg-dawn-rug-far',
    levels: ['dawn-1', 'dawn-2', 'dawn-3'],
    supernovaOnly: true,
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [DAWN_1, DAWN_2, DAWN_3],
  enemies: DAWN_ENEMIES,
  groundTargets: DAWN_GROUND_TARGETS,
  bosses: DAWN_BOSSES,
  story: DAWN_STORY,
  scenery: DAWN_SCENERY,
  songs: DAWN_SONGS,
  assets: DAWN_ASSETS,
};
