/**
 * CLOUDTOP 1: Windy Welcome.
 *
 * The first gust comes when the sky is nearly empty, so you can feel what it
 * does. After that they come with robots attached. The wind moves your shots
 * too: aim a bit upwind.
 */
import type { Level } from '../../../types';
import { MID, g, gust, sp, w } from './helpers';

export const CLOUDTOP_1: Level = {
  id: 'cloudtop-1',
  name: 'Windy Welcome',
  world: 'cloudtop',
  lengthSecs: 172,
  checkpoints: [57, 115],
  scenery: 'cloudtop-isles',
  music: 'cloudtop',
  intro: 'We are very high up. Nobody told me about HIGH UP.',
  clearLine: 'My hat blew off. I do not own a hat.',
  story: { before: 'cloudtop-1-before', after: 'cloudtop-1-after' },
  starCatcher: { at: 90, x: MID },
  flyers: { enemies: ['cloudtop-kite', 'cloudtop-gull'], every: [4, 6], quietNear: 2 },
  gusts: [
    gust(9.5, 2.4, 120), // the lesson: hardly anybody about
    gust(29, 2.6, -130),
    gust(47, 2.6, 140),
    gust(66, 2.8, -140),
    gust(85, 2.6, 150),
    gust(105, 3, -150),
    gust(124, 2.8, 160),
    gust(141, 2.6, -160),
    gust(157, 2.8, 160),
  ],
  ground: [
    g(3, 'lantern', 590),
    g(17, 'lantern', 180),
    g(27, 'lost-mail', 590),
    g(39, 'lantern', 180),
    g(52, 'lantern', 590),
    g(64, 'foghorn', 180),
    g(75, 'lantern', 590),
    g(88, 'bell-tower', 180),
    g(99, 'lantern', 590),
    g(109, 'lost-mail', 180),
    g(121, 'lantern', 180),
    g(134, 'foghorn', 590),
    g(147, 'lantern', 590),
    g(157, 'lantern', 180),
  ],
  carriers: [{ at: 36, enemy: 'kite', boost: 'zoom-juice' }, { at: 130, enemy: 'blimp', boost: 'full-blast' }],
  waves: [
    // --- A quiet bit of sky ---
    w(4, 'kite', 4, 'v', 'sway', MID),
    w(14, 'kite', 5, 'arc', 'sway', MID, { spacing: 100 }),
    w(19, 'brolly', 2, 'line', 'sway', MID, { spacing: 240 }),
    w(25, 'gull', 3, 'line', 'dive', MID, { spacing: 180 }),
    w(31, 'grump', 1, 'single', 'hover', MID),
    w(36, 'kite', 7, 'v', 'sway', MID, { spacing: 85 }),
    ...sp.crossfire(42, 'gull', 3, { spacing: 110 }), // SET PIECE: gulls criss-cross, looking for chips
    w(49, 'whirligig', 2, 'line', 'zigzag', MID, { spacing: 280 }),

    // --- Checkpoint 1 (57 s): brolly weather ---
    ...sp.minefield(60, 'brolly', { rows: 3 }), // SET PIECE: umbrellas everywhere, and here comes the wind
    w(69, 'kite', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(75, 'gull', 5, 'arc', 'dive', MID, { spacing: 120 }),
    w(81, 'grump', 2, 'line', 'sway', MID, { spacing: 280 }),
    // 90: the STAR CATCHER
    w(95, 'kite', 5, 'line', 'sway', MID, { spacing: 120 }),
    w(101, 'whirligig', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(108, 'brolly', 4, 'line', 'pulse', MID, { spacing: 150 }),

    // --- Checkpoint 2 (115 s): blowing a gale ---
    ...sp.wall(118, 'kite', 270), // SET PIECE: a wall of kites with one gap
    w(125, 'gull', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(130, 'blimp', 1, 'single', 'hover', MID),
    w(137, 'grump', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(143, 'kite', 8, 'circle', 'straight', MID, { spacing: 80 }),
    w(149, 'whirligig', 3, 'line', 'zigzag', MID, { spacing: 190 }),
    w(155, 'brolly', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(163, 'gull', 7, 'v', 'dive', MID, { spacing: 80 }),
  ],
};
