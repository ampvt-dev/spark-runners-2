/**
 * THE DARK DRAWER, the hidden world: the corner of Away where Dot landed.
 *
 * It isn't on the trail. Find five secrets, anywhere, and it opens.
 *
 *   levels/    one file per level, plus helpers.ts (the wave and drawer shortcuts)
 *   enemies.ts the drawer's robots                bosses.ts  the Dust Bunny
 *   story.ts   the hidden chapter                 scenery.ts each level's background layers
 *   music.ts   its two songs                      assets.ts  its art list
 *   looks.ts   code-drawn pictures (the game loads it; see ../looks.ts)
 *
 * ITS TRICK: somebody keeps opening the drawer. Light pours in (hooray!) and
 * everything slides sideways (oh no!). It's really wind: see Level.windIs.
 */
import type { WorldModule } from '../../types';
import { DARKDRAWER_ASSETS } from './assets';
import { DARKDRAWER_BOSSES } from './bosses';
import { DARKDRAWER_ENEMIES, DARKDRAWER_GROUND_TARGETS } from './enemies';
import { DARKDRAWER_1 } from './levels/darkdrawer-1';
import { DARKDRAWER_2 } from './levels/darkdrawer-2';
import { DARKDRAWER_3 } from './levels/darkdrawer-3';
import { DARKDRAWER_SONGS } from './music';
import { DARKDRAWER_SCENERY } from './scenery';
import { DARKDRAWER_STORY } from './story';

export const DARKDRAWER: WorldModule = {
  world: {
    id: 'darkdrawer',
    name: 'The Dark Drawer',
    blurb: 'Where lost things go. Mostly buttons. Mind the fluff.',
    backdrop: 'bg-darkdrawer-back-far',
    levels: ['darkdrawer-1', 'darkdrawer-2', 'darkdrawer-3'],
    hidden: { secretsNeeded: 5 },
  },
  // Only ever add to the END of this list: save codes number levels by their place in it.
  levels: [DARKDRAWER_1, DARKDRAWER_2, DARKDRAWER_3],
  enemies: DARKDRAWER_ENEMIES,
  groundTargets: DARKDRAWER_GROUND_TARGETS,
  bosses: DARKDRAWER_BOSSES,
  story: DARKDRAWER_STORY,
  scenery: DARKDRAWER_SCENERY,
  songs: DARKDRAWER_SONGS,
  assets: DARKDRAWER_ASSETS,
};
