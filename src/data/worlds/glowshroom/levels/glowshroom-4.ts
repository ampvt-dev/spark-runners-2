/**
 * GLOWSHROOM 4: the Croak Pond. Where both paths meet.
 *
 * King Croak used to be the pond's alarm clock. Then Countess Candela gave him
 * a crown and a big jar, and now he's in charge of keeping everybody's glow.
 * The world's boss. He has this level's Lost Star.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const GLOWSHROOM_4: Level = {
  id: 'glowshroom-4',
  name: 'The Croak Pond',
  world: 'glowshroom',
  lengthSecs: 92,
  checkpoints: [44, 91],
  boss: 'glowshroom-king-croak',
  scenery: 'glowshroom-pond',
  music: 'soggy',
  intro: 'Shh. Something very big just said ribbit.',
  clearLine: 'The king has croaked! I mean, he said sorry. In croak.',
  story: { before: 'glowshroom-4-before', after: 'glowshroom-4-after' },
  flyers: { enemies: ['glowshroom-midge', 'glowshroom-dragonfly'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 590),
    g(14, 'lantern', 180),
    g(25, 'snapper', 180),
    g(32, 'lantern', 590),
    g(48, 'lantern', 180),
    g(58, 'stump-fort', 180),
    g(66, 'lantern', 590),
    g(72, 'snapper', 590),
    g(78, 'lantern', 190),
  ],
  carriers: [{ at: 32, enemy: 'midge', boost: 'shimmer-shell' }, { at: 80, enemy: 'bigcap', boost: 'full-blast' }],
  waves: [
    // --- Tiptoe past the lily pads ---
    w(2, 'skimmer', 3, 'v', 'pulse', MID, { spacing: 160 }),
    w(7, 'croaker', 1, 'single', 'ground', 150, { mirror: true }),
    w(10, 'moth', 4, 'line', 'straight', MID, { spacing: 160 }),
    ...sp.bombingRun(16, 'dragonfly', 5), // SET PIECE: dragonflies drop in one by one
    w(22, 'puffcap', 3, 'v', 'sway', MID, { spacing: 180 }),
    ...sp.escort(27, 'bigcap', 'midge'), // SET PIECE: a Big Cap inside a ring of Midges
    w(32, 'midge', 7, 'arc', 'sway', MID, { spacing: 90 }),
    w(38, 'croaker', 2, 'column', 'ground', 130, { mirror: true, spacing: 200 }),

    // --- Checkpoint 1 (44 s): the royal guard ---
    w(47, 'skimmer', 4, 'box', 'pulse', MID, { spacing: 190 }),
    ...sp.ambush(52, 'midge', 4), // SET PIECE: midges jump out from both sides
    w(57, 'rustfall-catcher', 4, 'box', 'sway', MID, { spacing: 160 }),
    w(62, 'dragonfly', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(67, 'moth', 6, 'arc', 'straight', MID, { spacing: 110 }),
    w(73, 'puffcap', 4, 'box', 'sway', MID, { spacing: 190 }),
    w(77, 'midge', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(80, 'bigcap', 1, 'single', 'hover', MID),

    // --- 92 s: King Croak (checkpoint just before him) ---
  ],
};
