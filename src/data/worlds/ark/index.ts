/**
 * THE LANTERN ARK, World 7: the finale. Countess Candela's ship, made of lanterns
 * and prams and one piano. Nothing in it matches, and everything in it is loved.
 *
 *   levels/    one file per level, plus helpers.ts (the wave and clap shortcuts)
 *   enemies.ts the Ark's robots                   bosses.ts  the Old Gang, and the Countess
 *   story.ts   Chapter 7                          scenery.ts each level's background layers
 *   music.ts   the Ark's songs                    assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * THE ARK'S TRICK: CLAP CLAP! The Countess switches the lights off. Light a lantern
 * and they come straight back (src/systems/blackout.ts).
 * ITS NEW KINDS OF LEVEL: the Night Run, where your own light slowly fades
 * (src/systems/nightRun.ts), and the Old Gang, a boss rush (src/systems/bossRush.ts).
 */
import type { WorldModule } from '../../types';
import { ARK_ASSETS } from './assets';
import { ARK_BOSSES } from './bosses';
import { ARK_ENEMIES, ARK_GROUND_TARGETS } from './enemies';
import { ARK_1 } from './levels/ark-1';
import { ARK_2 } from './levels/ark-2';
import { ARK_3 } from './levels/ark-3';
import { ARK_4 } from './levels/ark-4';
import { ARK_TEA } from './levels/ark-tea';
import { ARK_SONGS } from './music';
import { ARK_SCENERY } from './scenery';
import { ARK_STORY } from './story';

export const ARK: WorldModule = {
  world: {
    id: 'ark',
    name: 'The Lantern Ark',
    blurb: 'A flying house full of stolen stars. Wipe your feet.',
    backdrop: 'bg-ark-lamproom-far',
    levels: ['ark-1', 'ark-2', 'ark-3', 'ark-4'],
    fork: { after: 'ark-1', paths: ['ark-2', 'ark-3'], then: 'ark-4' },
    secretLevels: ['ark-tea'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [ARK_1, ARK_2, ARK_3, ARK_4, ARK_TEA],
  enemies: ARK_ENEMIES,
  groundTargets: ARK_GROUND_TARGETS,
  bosses: ARK_BOSSES,
  story: ARK_STORY,
  scenery: ARK_SCENERY,
  songs: ARK_SONGS,
  assets: ARK_ASSETS,
};
