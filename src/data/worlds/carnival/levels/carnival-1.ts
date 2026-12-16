/**
 * CARNIVAL 1: Step Right Up. The first level of the fair.
 *
 * The first bumper cars come with a row of balloons right behind them, so your
 * very first BOING! bowls something over.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const CARNIVAL_1: Level = {
  id: 'carnival-1',
  name: 'Step Right Up',
  world: 'carnival',
  lengthSecs: 170,
  checkpoints: [56, 113],
  scenery: 'carnival-midway',
  music: 'carnival',
  intro: 'A funfair! Can we? Can we? CAN WE?',
  clearLine: 'I went on every ride! By accident! Backwards!',
  story: { before: 'carnival-1-before', after: 'carnival-1-after' },
  starCatcher: { at: 91, x: MID },
  flyers: { enemies: ['carnival-balloon', 'carnival-dart'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 180),
    g(15, 'lantern', 590),
    g(27, 'prize-heap', 180),
    g(38, 'lantern', 180),
    g(50, 'popgun', 590),
    g(62, 'lantern', 590),
    g(74, 'lantern', 180),
    g(84, 'prize-heap', 600),
    g(99, 'lantern', 180),
    g(108, 'ticket-fort', 590),
    g(121, 'lantern', 180),
    g(131, 'popgun', 190),
    g(140, 'lantern', 590),
    g(152, 'prize-heap', 180),
  ],
  carriers: [{ at: 37, enemy: 'balloon', boost: 'shimmer-shell' }, { at: 122, enemy: 'strongbot', boost: 'full-blast' }],
  waves: [
    // --- Roll up, roll up ---
    w(3, 'balloon', 5, 'v', 'sway', MID),
    w(9, 'bumper', 1, 'single', 'straight', MID), // your first bumper car...
    w(10, 'balloon', 5, 'line', 'straight', MID, { spacing: 110 }), // ...and some skittles
    w(16, 'dart', 3, 'line', 'dive', MID, { spacing: 160 }),
    w(22, 'pony', 3, 'v', 'pulse', MID, { spacing: 150 }),
    w(28, 'bumper', 2, 'line', 'zigzag', MID, { spacing: 300 }),
    w(32, 'hotdog', 1, 'single', 'ground', 140, { mirror: true }),
    w(37, 'balloon', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(43, 'juggler', 2, 'line', 'sway', MID, { spacing: 260 }),
    ...sp.crossfire(49, 'dart', 3, { spacing: 110 }), // SET PIECE: darts criss-cross the screen

    // --- Checkpoint 1 (56 s): the noisy end of the midway ---
    w(59, 'teacup', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    ...sp.conveyor(65, 'bumper', 3), // SET PIECE: bumper cars roll down in pairs, then split
    w(73, 'balloon', 8, 'box', 'sway', MID, { spacing: 100 }),
    ...sp.escort(79, 'strongbot', 'balloon'), // SET PIECE: Boris, inside a ring of balloons
    w(87, 'rustfall-catcher', 2, 'line', 'hover', MID, { spacing: 320 }),
    // 91: the STAR CATCHER
    w(96, 'pony', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(102, 'bumper', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(106, 'juggler', 2, 'line', 'sway', MID, { spacing: 200 }),

    // --- Checkpoint 2 (113 s): everything at once ---
    w(116, 'dart', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(122, 'strongbot', 1, 'single', 'hover', 220, { mirror: true }),
    w(128, 'bumper', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(133, 'balloon', 9, 'v', 'sway', MID, { spacing: 70 }),
    ...sp.ambush(139, 'pony', 3), // SET PIECE: ponies gallop in from both sides
    w(146, 'teacup', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(151, 'rustfall-magpie', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(155, 'juggler', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(162, 'balloon', 8, 'circle', 'straight', MID, { spacing: 80 }),
  ],
};
