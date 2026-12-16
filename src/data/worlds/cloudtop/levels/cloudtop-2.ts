/**
 * CLOUDTOP 2: Special Delivery. One of the two paths after Windy Welcome.
 *
 * A CHASE: Postmaster Pelican flies past three times with the mail. You can't
 * scrap him yet, but every hit tires him out. Wear him right out on a visit and
 * he drops a parcel. At the end he turns round to fight, and everything you did
 * to him counts. (How it works: src/systems/chase.ts.)
 */
import type { Level } from '../../../types';
import { MID, g, gust, sp, w } from './helpers';

export const CLOUDTOP_2: Level = {
  id: 'cloudtop-2',
  name: 'Special Delivery',
  world: 'cloudtop',
  lengthSecs: 158,
  checkpoints: [50, 108],
  boss: 'cloudtop-pelican-fight',
  miniBoss: true, // he only wanted somebody to write to HIM
  chase: { robot: 'cloudtop-pelican', visits: [14, 60, 122] },
  scenery: 'cloudtop-post',
  music: 'special-delivery',
  intro: 'Follow that bird! I have always wanted to say that!',
  clearLine: 'He only wanted a letter. So I wrote him one.',
  story: { before: 'cloudtop-2-before', after: 'cloudtop-2-after' },
  starCatcher: { at: 84, x: MID },
  flyers: { enemies: ['cloudtop-kite'], every: [4.5, 6.5], quietNear: 2 },
  gusts: [gust(38, 2.6, 140), gust(76, 2.6, -140), gust(97, 2.8, 150), gust(114, 2.4, -150), gust(146, 2.8, 160)],
  ground: [
    g(3, 'lantern', 180),
    g(11, 'lost-mail', 590),
    g(22, 'lantern', 590),
    g(34, 'lantern', 180),
    g(46, 'foghorn', 590),
    g(57, 'lantern', 590),
    g(68, 'lost-mail', 180),
    g(80, 'lantern', 180),
    g(92, 'lantern', 590),
    g(104, 'bell-tower', 180),
    g(116, 'lantern', 590),
    g(127, 'lost-mail', 180),
    g(138, 'lantern', 180),
  ],
  carriers: [{ at: 43, enemy: 'kite', boost: 'zoom-juice' }, { at: 112, enemy: 'blimp', boost: 'full-blast' }],
  waves: [
    w(3, 'kite', 5, 'v', 'sway', MID),
    w(8, 'brolly', 2, 'line', 'sway', MID, { spacing: 260 }),
    // 14: THE PELICAN, first time past
    w(22, 'kite', 4, 'line', 'sway', MID, { spacing: 140 }),
    w(26, 'cart', 1, 'single', 'ground', 100, { mirror: true }), // the mail carts
    w(30, 'gull', 3, 'line', 'dive', MID, { spacing: 190 }),
    ...sp.ambush(37, 'kite', 4), // SET PIECE: kites from both sides, in the wind
    w(43, 'kite', 7, 'arc', 'sway', MID, { spacing: 85 }),

    // --- Checkpoint 1 (50 s) ---
    w(53, 'whirligig', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    // 60: THE PELICAN again
    w(68, 'brolly', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(76, 'gull', 5, 'arc', 'dive', MID, { spacing: 110 }),
    // 84: the STAR CATCHER
    w(90, 'grump', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(95, 'cart', 2, 'column', 'ground', 680, { spacing: 200 }),
    ...sp.bombingRun(97, 'gull', 6), // SET PIECE: gulls drop in one by one

    // --- Checkpoint 2 (108 s) ---
    w(112, 'blimp', 1, 'single', 'hover', MID),
    // 122: THE PELICAN, one last time
    w(130, 'kite', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(138, 'brolly', 3, 'line', 'pulse', MID, { spacing: 190 }),
    w(145, 'whirligig', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(151, 'gull', 4, 'line', 'dive', MID, { spacing: 140 }),
    // 158: POSTMASTER PELICAN turns round
  ],
};
