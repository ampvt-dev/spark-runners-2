/**
 * DARK DRAWER 1: Down the Back.
 *
 * We shrank? No: we were always this small, next to a drawer. The first time
 * it slides open there's hardly anybody about, so you can feel the slide and
 * enjoy the light.
 */
import type { Level } from '../../../types';
import { MID, g, open, sp, w } from './helpers';

export const DARKDRAWER_1: Level = {
  id: 'darkdrawer-1',
  name: 'Down the Back',
  world: 'darkdrawer',
  lengthSecs: 166,
  checkpoints: [56, 112],
  scenery: 'darkdrawer-back',
  music: 'darkdrawer',
  intro: 'A drawer! The one everybody has! Full of... everything.',
  clearLine: 'I found a key! It fits nothing. I love it.',
  story: { before: 'darkdrawer-1-before', after: 'darkdrawer-1-after' },
  starCatcher: { at: 82, x: MID },
  flyers: { enemies: ['darkdrawer-button', 'darkdrawer-paperclip'], every: [4, 6], quietNear: 2 },
  windIs: 'drawer',
  gusts: [
    open(9, 2.6, 130), // the lesson: hardly anybody about
    open(31, 2.6, -140),
    open(51, 2.6, 150),
    open(73, 2.8, -150),
    open(98, 2.8, 160),
    open(124, 2.8, -160),
    open(147, 3, 170),
  ],
  ground: [
    g(4, 'lantern', 590),
    g(13, 'odds-heap', 160),
    g(21, 'lantern', 180),
    g(29, 'pencil-cannon', 610),
    g(37, 'lantern', 590),
    g(46, 'odds-heap', 170),
    g(59, 'lantern', 180),
    g(67, 'shoebox-fort', 600),
    g(77, 'lantern', 590),
    g(88, 'odds-heap', 160),
    g(95, 'pencil-cannon', 170),
    g(104, 'lantern', 590),
    g(115, 'lantern', 180),
    g(127, 'odds-heap', 610),
    g(136, 'shoebox-fort', 170),
    g(144, 'lantern', 590),
    g(152, 'pencil-cannon', 600),
  ],
  carriers: [{ at: 35, enemy: 'key', boost: 'zoom-juice' }, { at: 130, enemy: 'band-ball', boost: 'full-blast' }],
  waves: [
    // --- The back of the drawer ---
    w(4, 'button', 4, 'v', 'sway', MID),
    w(15, 'paperclip', 4, 'line', 'dive', MID, { spacing: 150 }),
    w(22, 'button', 6, 'arc', 'sway', MID, { spacing: 100 }),
    w(28, 'battery', 1, 'single', 'hover', MID),
    w(35, 'key', 5, 'v', 'zigzag', MID, { spacing: 105 }),
    w(43, 'yoyo', 3, 'line', 'pulse', MID, { spacing: 190 }),
    ...sp.crossfire(49, 'button', 4), // SET PIECE: buttons from both sides, and the drawer opens

    // --- Checkpoint 1 (56 s): behind the pencil case ---
    w(60, 'paperclip', 5, 'arc', 'dive', MID, { spacing: 115 }),
    w(66, 'car', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.minefield(71, 'yoyo', { rows: 2 }), // SET PIECE: yo-yos everywhere
    // 82: the STAR CATCHER
    w(89, 'battery', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(96, 'button', 8, 'box', 'sway', MID, { spacing: 95 }),
    w(104, 'key', 5, 'arc', 'zigzag', MID, { spacing: 110 }),

    // --- Checkpoint 2 (112 s): the corner ---
    ...sp.bombingRun(115, 'yoyo', 5), // SET PIECE: yo-yos, one at a time
    w(123, 'paperclip', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(130, 'band-ball', 1, 'single', 'hover', MID),
    w(138, 'fluff', 8, 'box', 'sway', MID, { spacing: 95 }), // (where did THEY come from?)
    w(146, 'battery', 3, 'v', 'sway', MID, { spacing: 190 }),
    w(156, 'button', 9, 'v', 'sway', MID, { spacing: 70 }),
  ],
};
