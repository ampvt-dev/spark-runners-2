/**
 * GLOWSHROOM 2: the Moth Parade. One of the two paths after Mushroom Lane.
 *
 * Once a year every moth in the Bog flies down the avenue to look at the
 * paper lamps. This year the lamps are off, so they all look at YOU. Lots of
 * lanterns to light, and Mothilda, the biggest moth of all, at the end.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const GLOWSHROOM_2: Level = {
  id: 'glowshroom-2',
  name: 'Moth Parade',
  world: 'glowshroom',
  lengthSecs: 150,
  checkpoints: [52, 102, 149],
  boss: 'glowshroom-mothilda',
  miniBoss: true, // she only wanted to see the lamps
  scenery: 'glowshroom-parade',
  music: 'bog',
  intro: 'A parade! With no lights! And we are the only lamp!',
  clearLine: 'Best parade ever. Only a little bit of crashing.',
  story: { before: 'glowshroom-2-before', after: 'glowshroom-2-after' },
  starCatcher: { at: 74, x: MID },
  flyers: { enemies: ['glowshroom-midge', 'glowshroom-dragonfly'], every: [3.5, 5.5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 190),
    g(10, 'lantern', 580),
    g(20, 'lantern', 180),
    g(29, 'soggy-crate', 590),
    g(34, 'lantern', 590),
    g(46, 'lantern', 190),
    g(58, 'lantern', 590),
    g(68, 'snapper', 180),
    g(78, 'lantern', 190),
    g(90, 'lantern', 590),
    g(98, 'soggy-crate', 180),
    g(108, 'lantern', 180),
    g(118, 'stump-fort', 590),
    g(126, 'lantern', 190),
    g(138, 'lantern', 590),
  ],
  carriers: [{ at: 40, enemy: 'midge', boost: 'shimmer-shell' }, { at: 122, enemy: 'bigcap', boost: 'full-blast' }],
  waves: [
    // --- The parade begins ---
    w(3, 'moth', 3, 'v', 'straight', MID, { spacing: 130 }),
    w(8, 'midge', 5, 'arc', 'sway', MID),
    w(13, 'moth', 4, 'line', 'straight', MID, { spacing: 160 }),
    w(19, 'puffcap', 2, 'line', 'sway', MID, { spacing: 260 }),
    ...sp.conveyor(24, 'moth', 4), // SET PIECE: moths march down the middle in pairs
    w(32, 'dragonfly', 5, 'v', 'dive', MID),
    w(36, 'moth', 5, 'arc', 'straight', MID, { spacing: 120 }),
    w(40, 'midge', 6, 'arc', 'sway', MID, { spacing: 90 }),
    w(46, 'bigcap', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (52 s): the marching band ---
    ...sp.crossfire(55, 'dragonfly', 3), // SET PIECE: dragonflies criss-cross the screen
    w(60, 'moth', 6, 'box', 'straight', MID, { spacing: 130 }),
    w(66, 'puffcap', 3, 'line', 'sway', MID, { spacing: 210 }),
    w(70, 'rustfall-catcher', 2, 'line', 'hover', MID, { spacing: 300 }),
    // 74: the STAR CATCHER
    w(79, 'moth', 4, 'line', 'straight', MID, { spacing: 150 }),
    w(86, 'midge', 8, 'circle', 'straight', MID, { spacing: 80 }),
    w(91, 'moth', 4, 'pincer', 'straight', MID, { spacing: 130 }),
    w(97, 'dragonfly', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),

    // --- Checkpoint 2 (102 s): the big finish ---
    ...sp.escort(105, 'bigcap', 'moth', { guards: 5 }), // SET PIECE: a Big Cap with moths for guards
    w(112, 'midge', 7, 'v', 'sway', MID, { spacing: 80 }),
    w(117, 'moth', 6, 'arc', 'straight', MID, { spacing: 110 }),
    w(122, 'bigcap', 1, 'single', 'hover', 220, { mirror: true }),
    w(127, 'puffcap', 4, 'box', 'sway', MID, { spacing: 180 }),
    w(133, 'moth', 8, 'circle', 'straight', MID, { spacing: 90 }),
    w(140, 'dragonfly', 6, 'pincer', 'dive', MID, { spacing: 90 }),

    // --- 150 s: Mothilda (checkpoint just before her) ---
  ],
};
