/**
 * ARK 1: Mind the Step.
 *
 * The front garden of the Countess's enormous flying house. The first CLAP CLAP
 * comes with nothing much about, and a lamp right in front of you, so you can
 * find out that lighting one brings the lights straight back.
 */
import type { Level } from '../../../types';
import { MID, clap, g, sp, w } from './helpers';

export const ARK_1: Level = {
  id: 'ark-1',
  name: 'Mind the Step',
  world: 'ark',
  lengthSecs: 180,
  checkpoints: [60, 120],
  scenery: 'ark-garden',
  music: 'ark',
  intro: 'A flying house! With a GARDEN! Wipe your feet, everybody!',
  clearLine: 'We are in! I rang the doorbell. It went TWANG.',
  story: { before: 'ark-1-before', after: 'ark-1-after' },
  starCatcher: { at: 91, x: MID },
  flyers: { enemies: ['ark-teacup', 'ark-duster'], every: [4, 6], quietNear: 2 },
  blackouts: [clap(16, 9), clap(45, 8), clap(72, 8), clap(104, 8), clap(131, 9), clap(158, 8)],
  ground: [
    g(4, 'lantern', 590),
    g(12, 'lantern', 180),
    g(17, 'lantern', 590), // the first clap: here's your lamp
    g(26, 'lamp-heap', 150),
    g(33, 'candle-cannon', 620),
    g(40, 'lantern', 180),
    g(46, 'lantern', 560),
    g(55, 'lamp-heap', 620),
    g(63, 'lantern', 590),
    g(73, 'lantern', 180),
    g(82, 'dolls-house', 600),
    g(89, 'lantern', 160),
    g(98, 'lamp-heap', 160),
    g(105, 'lantern', 600),
    g(113, 'candle-cannon', 160),
    g(124, 'lantern', 590),
    g(132, 'lantern', 170),
    g(141, 'lamp-heap', 600),
    g(149, 'dolls-house', 160),
    g(159, 'lantern', 590),
  ],
  carriers: [{ at: 38, enemy: 'jar', boost: 'shimmer-shell' }, { at: 136, enemy: 'piano', boost: 'full-blast' }],
  waves: [
    // --- Up the garden path ---
    w(4, 'teacup', 4, 'v', 'sway', MID),
    w(11, 'duster', 3, 'line', 'dive', MID, { spacing: 190 }),
    w(19, 'teacup', 5, 'arc', 'sway', MID, { spacing: 100 }), // (in the dark)
    w(26, 'butler', 2, 'line', 'sway', MID, { spacing: 260 }),
    w(32, 'lamppost', 1, 'single', 'hover', MID),
    w(38, 'jar', 5, 'v', 'zigzag', MID, { spacing: 105 }),
    ...sp.crossfire(47, 'teacup', 4), // SET PIECE: tea from both sides
    w(54, 'music-box', 3, 'line', 'tick', MID, { spacing: 190 }),

    // --- Checkpoint 1 (60 s): the croquet lawn ---
    ...sp.bombingRun(63, 'croquet', 5), // SET PIECE: somebody's playing croquet
    w(71, 'teacup', 8, 'box', 'sway', MID, { spacing: 95 }),
    w(78, 'lamppost', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(84, 'pram', 1, 'single', 'ground', 110, { mirror: true }),
    // 91: the STAR CATCHER
    w(97, 'duster', 5, 'arc', 'dive', MID, { spacing: 115 }),
    w(103, 'butler', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(111, 'jar', 5, 'arc', 'zigzag', MID, { spacing: 110 }),

    // --- Checkpoint 2 (120 s): the front step ---
    ...sp.snipers(123, 'lamppost', 'teacup'), // SET PIECE: guards at both edges, teacups down the middle
    w(130, 'music-box', 4, 'box', 'tick', MID, { spacing: 190 }),
    w(136, 'piano', 1, 'single', 'hover', MID),
    w(144, 'croquet', 4, 'line', 'straight', MID, { spacing: 160 }),
    w(151, 'teacup', 9, 'circle', 'straight', MID, { spacing: 85 }),
    w(158, 'butler', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(164, 'duster', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(171, 'jar', 7, 'v', 'zigzag', MID, { spacing: 85 }),
  ],
};
