/**
 * CLOUDTOP 4: the Tallest Tower. BOSS LEVEL: Baron Weathervane.
 *
 * A short climb in a strong wind, then the Baron: a giant golden rooster who
 * tells the wind what to do. He has the Lost Star.
 */
import type { Level } from '../../../types';
import { MID, g, gust, sp, w } from './helpers';

export const CLOUDTOP_4: Level = {
  id: 'cloudtop-4',
  name: 'The Tallest Tower',
  world: 'cloudtop',
  lengthSecs: 100,
  checkpoints: [50],
  boss: 'cloudtop-baron-weathervane',
  scenery: 'cloudtop-tower',
  music: 'cloudtop',
  intro: 'Up, up, up! I am NOT looking down. I am not.',
  clearLine: 'He says he was never a chicken. He laid three eggs.',
  story: { before: 'cloudtop-4-before', after: 'cloudtop-4-after' },
  flyers: { enemies: ['cloudtop-gull', 'cloudtop-kite'], every: [4, 6], quietNear: 2 },
  gusts: [gust(14, 2.6, 150), gust(31, 2.8, -160), gust(58, 2.8, 170), gust(76, 3, -180), gust(91, 2.4, 170)],
  ground: [
    g(3, 'lantern', 590),
    g(12, 'lantern', 180),
    g(23, 'foghorn', 590),
    g(33, 'lantern', 590),
    g(44, 'lantern', 180),
    g(55, 'lost-mail', 590),
    g(63, 'lantern', 180),
    g(72, 'bell-tower', 590),
    g(82, 'lantern', 180),
    g(88, 'lantern', 590),
  ],
  carriers: [{ at: 25, enemy: 'kite', boost: 'zoom-juice' }, { at: 73, enemy: 'blimp', boost: 'full-blast' }],
  waves: [
    w(4, 'gull', 5, 'v', 'dive', MID, { spacing: 100 }),
    w(10, 'kite', 6, 'arc', 'sway', MID, { spacing: 95 }),
    w(17, 'whirligig', 2, 'line', 'zigzag', MID, { spacing: 290 }),
    w(25, 'kite', 8, 'box', 'sway', MID, { spacing: 95 }),
    ...sp.crossfire(32, 'gull', 4), // SET PIECE: gulls criss-cross in the gale
    w(40, 'grump', 2, 'line', 'sway', MID, { spacing: 300 }),

    // --- Checkpoint (50 s): above the clouds ---
    ...sp.escort(53, 'blimp', 'kite'), // SET PIECE: Captain Puff and his kites
    w(61, 'brolly', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(67, 'gull', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(73, 'blimp', 1, 'single', 'hover', MID),
    w(80, 'whirligig', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(86, 'grump', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(93, 'kite', 9, 'v', 'sway', MID, { spacing: 70 }),
    // 100: BARON WEATHERVANE
  ],
};
