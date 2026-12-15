/**
 * GLOWSHROOM BOG, World 2: a warm, wet swamp where everything glows. Or did,
 * until Countess Candela's Catchers turned up with their jars.
 *
 *   levels/    one file per level, plus helpers.ts (the wave shortcut)
 *   enemies.ts the Bog's robots, like the Moth Drones    bosses.ts  Mothilda and King Croak
 *   story.ts   Chapter 2 (you meet Vega Vroom)           scenery.ts each level's background layers
 *   music.ts   the Bog's songs                           assets.ts  its art list
 *   looks.ts   code-drawn grounds (the game loads it; see ../looks.ts)
 *
 * THE BOG'S TRICK: Moth Drones fly at lights. Your headlight is a light, so
 * they fly at YOU... until you light a lantern. Moths like lanterns best.
 */
import type { WorldModule } from '../../types';
import { GLOWSHROOM_ASSETS } from './assets';
import { GLOWSHROOM_BOSSES } from './bosses';
import { GLOWSHROOM_ENEMIES, GLOWSHROOM_GROUND_TARGETS } from './enemies';
import { GLOWSHROOM_1 } from './levels/glowshroom-1';
import { GLOWSHROOM_2 } from './levels/glowshroom-2';
import { GLOWSHROOM_3 } from './levels/glowshroom-3';
import { GLOWSHROOM_4 } from './levels/glowshroom-4';
import { GLOWSHROOM_DISCO } from './levels/glowshroom-disco';
import { GLOWSHROOM_SONGS } from './music';
import { GLOWSHROOM_SCENERY } from './scenery';
import { GLOWSHROOM_STORY } from './story';

export const GLOWSHROOM: WorldModule = {
  world: {
    id: 'glowshroom',
    name: 'Glowshroom Bog',
    blurb: 'Glowing mushrooms, grumpy frogs, very wet socks.',
    backdrop: 'bg-glowshroom-lane-far',
    levels: ['glowshroom-1', 'glowshroom-2', 'glowshroom-3', 'glowshroom-4'],
    fork: { after: 'glowshroom-1', paths: ['glowshroom-2', 'glowshroom-3'], then: 'glowshroom-4' },
    secretLevels: ['glowshroom-disco'],
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [GLOWSHROOM_1, GLOWSHROOM_2, GLOWSHROOM_3, GLOWSHROOM_4, GLOWSHROOM_DISCO],
  enemies: GLOWSHROOM_ENEMIES,
  groundTargets: GLOWSHROOM_GROUND_TARGETS,
  bosses: GLOWSHROOM_BOSSES,
  story: GLOWSHROOM_STORY,
  scenery: GLOWSHROOM_SCENERY,
  songs: GLOWSHROOM_SONGS,
  assets: GLOWSHROOM_ASSETS,
};
