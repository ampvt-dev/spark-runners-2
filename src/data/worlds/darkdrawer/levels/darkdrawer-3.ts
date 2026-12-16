/**
 * DARK DRAWER 3: Under the Fluff.
 *
 * The very bottom corner, where it's soft and grey and quiet. Somebody lives
 * here. He has very big feet. He's keeping somebody safe.
 */
import type { Level } from '../../../types';
import { MID, g, open, sp, w } from './helpers';

export const DARKDRAWER_3: Level = {
  id: 'darkdrawer-3',
  name: 'Under the Fluff',
  world: 'darkdrawer',
  lengthSecs: 92,
  checkpoints: [46],
  boss: 'darkdrawer-dust-bunny',
  scenery: 'darkdrawer-fluff',
  music: 'darkdrawer',
  intro: 'Nobody has EVER hoovered in here. Hold your nose!',
  clearLine: 'He gave us the bear! And a sneeze. A BIG sneeze.',
  story: { before: 'darkdrawer-3-before', after: 'darkdrawer-3-after' },
  flyers: { enemies: ['darkdrawer-fluff', 'darkdrawer-button'], every: [3.5, 5.5], quietNear: 2 },
  windIs: 'drawer',
  gusts: [open(14, 2.6, 150), open(33, 2.8, -160), open(58, 2.8, 160), open(77, 3, -170)],
  ground: [
    g(3, 'lantern', 180),
    g(10, 'odds-heap', 600),
    g(17, 'lantern', 590),
    g(24, 'pencil-cannon', 160),
    g(32, 'lantern', 180),
    g(40, 'odds-heap', 170),
    g(49, 'lantern', 590),
    g(56, 'shoebox-fort', 600),
    g(64, 'lantern', 180),
    g(71, 'pencil-cannon', 170),
    g(79, 'lantern', 590),
  ],
  carriers: [{ at: 21, enemy: 'key', boost: 'zoom-juice' }, { at: 69, enemy: 'band-ball', boost: 'full-blast' }],
  waves: [
    w(4, 'fluff', 6, 'arc', 'sway', MID, { spacing: 110 }),
    w(10, 'yoyo', 3, 'line', 'pulse', MID, { spacing: 190 }),
    w(16, 'paperclip', 5, 'v', 'dive', MID, { spacing: 100 }),
    w(21, 'key', 5, 'v', 'zigzag', MID, { spacing: 105 }),
    ...sp.ambush(28, 'fluff', 6), // SET PIECE: the fluff was hiding. In the fluff
    w(37, 'battery', 2, 'line', 'sway', MID, { spacing: 300 }),

    // --- Checkpoint (46 s): very soft, very quiet ---
    ...sp.escort(49, 'band-ball', 'button'), // SET PIECE: the ball and its buttons
    w(57, 'fluff', 10, 'box', 'sway', MID, { spacing: 90 }),
    w(64, 'paperclip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(69, 'band-ball', 1, 'single', 'hover', MID),
    w(76, 'yoyo', 4, 'line', 'pulse', MID, { spacing: 160 }),
    w(83, 'fluff', 9, 'v', 'sway', MID, { spacing: 75 }),
    // 92: THE DUST BUNNY
  ],
};
