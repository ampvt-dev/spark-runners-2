/**
 * DARK DRAWER 2: The Button Box.
 *
 * Every button that ever fell off anything. They've been waiting a long time for
 * their coats to come back. Lots of rolling, lots of sliding.
 */
import type { Level } from '../../../types';
import { MID, g, open, sp, w } from './helpers';

export const DARKDRAWER_2: Level = {
  id: 'darkdrawer-2',
  name: 'The Button Box',
  world: 'darkdrawer',
  lengthSecs: 172,
  checkpoints: [58, 116],
  scenery: 'darkdrawer-buttons',
  music: 'darkdrawer',
  intro: 'Ten thousand buttons! Not ONE of them does anything!',
  clearLine: 'I pressed every single button. Nothing. Worth it.',
  story: { before: 'darkdrawer-2-before', after: 'darkdrawer-2-after' },
  starCatcher: { at: 88, x: MID },
  flyers: { enemies: ['darkdrawer-button', 'darkdrawer-band'], every: [3.5, 5.5], quietNear: 2 },
  windIs: 'drawer',
  gusts: [
    open(17, 2.6, -150),
    open(36, 2.6, 150),
    open(53, 2.8, -160),
    open(71, 2.8, 160),
    open(97, 3, -160),
    open(120, 2.8, 170),
    open(139, 2.8, -170),
    open(157, 3, 170),
  ],
  ground: [
    g(4, 'lantern', 180),
    g(12, 'pencil-cannon', 600),
    g(20, 'lantern', 590),
    g(28, 'odds-heap', 160),
    g(38, 'lantern', 180),
    g(47, 'shoebox-fort', 600),
    g(61, 'lantern', 590),
    g(69, 'odds-heap', 610),
    g(78, 'pencil-cannon', 160),
    g(86, 'lantern', 180),
    g(99, 'lantern', 590),
    g(107, 'shoebox-fort', 170),
    g(119, 'lantern', 180),
    g(128, 'odds-heap', 600),
    g(137, 'pencil-cannon', 610),
    g(146, 'lantern', 590),
    g(155, 'odds-heap', 170),
  ],
  carriers: [{ at: 41, enemy: 'battery', boost: 'shimmer-shell' }, { at: 134, enemy: 'band-ball', boost: 'full-blast' }],
  waves: [
    // --- Rolling in ---
    ...sp.conveyor(4, 'button', 4), // SET PIECE: two lines of buttons, nice and tidy
    w(14, 'yoyo', 3, 'line', 'pulse', MID, { spacing: 190 }),
    w(21, 'key', 5, 'v', 'zigzag', MID, { spacing: 105 }),
    w(28, 'band', 6, 'arc', 'sway', MID, { spacing: 105 }),
    w(34, 'car', 2, 'line', 'ground', MID, { spacing: 480 }),
    w(41, 'battery', 3, 'line', 'tick', MID, { spacing: 190 }),
    ...sp.rush(49, 'button', 5), // SET PIECE: buttons popping UP from underneath

    // --- Checkpoint 1 (58 s): the odd ones ---
    w(62, 'band-ball', 1, 'single', 'hover', MID),
    w(70, 'paperclip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(77, 'button', 9, 'circle', 'straight', MID, { spacing: 85 }),
    // 88: the STAR CATCHER
    w(94, 'geode-sock', 3, 'line', 'sway', MID, { spacing: 180 }), // three more odd socks. Of course
    w(101, 'yoyo', 4, 'box', 'pulse', MID, { spacing: 180 }),
    w(108, 'key', 5, 'arc', 'zigzag', MID, { spacing: 110 }),

    // --- Checkpoint 2 (116 s): the big shiny ones ---
    ...sp.snipers(119, 'battery', 'paperclip'), // SET PIECE: batteries at both edges, paperclips down the middle
    w(127, 'button', 10, 'box', 'sway', MID, { spacing: 85 }),
    w(134, 'band-ball', 1, 'single', 'hover', MID),
    w(142, 'band', 6, 'v', 'sway', MID, { spacing: 100 }),
    w(149, 'fluff', 9, 'box', 'sway', MID, { spacing: 90 }),
    w(156, 'battery', 3, 'v', 'sway', MID, { spacing: 190 }),
    w(163, 'paperclip', 7, 'v', 'dive', MID, { spacing: 80 }),
  ],
};
