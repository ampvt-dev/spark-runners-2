/**
 * CARNIVAL COMET, World 4: a funfair that rides round the galaxy on a comet. It
 * has ten thousand light bulbs. Had. Countess Candela's robots are unscrewing them.
 *
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Carnival's robots              bosses.ts  Big Wheely, and Razzle Dazzle
 *   story.ts   Chapter 4                          scenery.ts each level's background layers
 *   music.ts   the Carnival's songs               assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * THE CARNIVAL'S TRICK: BUMPER CARS. They don't crash into you: BOING! They shoot
 * off and bowl over every robot in the way. So pick your bumps!
 * ITS NEW KIND OF LEVEL: look after Twinkle, the littlest star (The Star Parade).
 */
import type { WorldModule } from '../../types';
import { CARNIVAL_ASSETS } from './assets';
import { CARNIVAL_BOSSES } from './bosses';
import { CARNIVAL_ENEMIES, CARNIVAL_GROUND_TARGETS } from './enemies';
import { CARNIVAL_1 } from './levels/carnival-1';
import { CARNIVAL_2 } from './levels/carnival-2';
import { CARNIVAL_3 } from './levels/carnival-3';
import { CARNIVAL_4 } from './levels/carnival-4';
import { CARNIVAL_MIRRORS } from './levels/carnival-mirrors';
import { CARNIVAL_SONGS } from './music';
import { CARNIVAL_SCENERY } from './scenery';
import { CARNIVAL_STORY } from './story';

export const CARNIVAL: WorldModule = {
  world: {
    id: 'carnival',
    name: 'Carnival Comet',
    blurb: 'All the fun of the fair. Hold on to your hat.',
    backdrop: 'bg-carnival-midway-far',
    levels: ['carnival-1', 'carnival-2', 'carnival-3', 'carnival-4'],
    fork: { after: 'carnival-1', paths: ['carnival-2', 'carnival-3'], then: 'carnival-4' },
    secretLevels: ['carnival-mirrors'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [CARNIVAL_1, CARNIVAL_2, CARNIVAL_3, CARNIVAL_4, CARNIVAL_MIRRORS],
  enemies: CARNIVAL_ENEMIES,
  groundTargets: CARNIVAL_GROUND_TARGETS,
  bosses: CARNIVAL_BOSSES,
  story: CARNIVAL_STORY,
  scenery: CARNIVAL_SCENERY,
  songs: CARNIVAL_SONGS,
  assets: CARNIVAL_ASSETS,
};
