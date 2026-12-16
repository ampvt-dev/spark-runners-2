/**
 * CLOUDTOP 3: Lighthouse Row. One of the two paths after Windy Welcome.
 *
 * The darkest stretch of sky, and TWELVE little lighthouses. Light them all and
 * the lost boats can come home.
 *
 * SECRET: three gold keys float past with the sheep. Grab all three in one go
 * and Cloud Nine opens on the map. Shhh.
 */
import type { Level } from '../../../types';
import { MID, g, gust, sp, w } from './helpers';

export const CLOUDTOP_3: Level = {
  id: 'cloudtop-3',
  name: 'Lighthouse Row',
  world: 'cloudtop',
  lengthSecs: 174,
  checkpoints: [58, 116],
  scenery: 'cloudtop-row',
  music: 'lighthouse',
  intro: 'It is very dark. Please may we turn something on?',
  clearLine: 'A man in a bathtub waved at me. I waved back.',
  story: { before: 'cloudtop-3-before', after: 'cloudtop-3-after' },
  secrets: [
    {
      id: 'cloudtop-3-sheep',
      kind: 'sparkKeys',
      tags: ['sheep-1', 'sheep-2', 'sheep-3'],
      spots: [
        { tag: 'sheep-1', at: 37, x: 690 },
        { tag: 'sheep-2', at: 84, x: 80 },
        { tag: 'sheep-3', at: 139, x: 690 },
      ],
      destination: 'cloudtop-nap',
      hint: {
        cadet: 'Grab all 3 gold keys near the edges of Lighthouse Row.',
        ace: 'Three sleepy keys. Count them, but do not nod off.',
      },
    },
  ],
  tagHints: {
    'sheep-1': 'A gold key! And did something just go BAA?',
    'sheep-2': 'Another key! I feel ever so sleepy.',
    'sheep-3': 'The last key! Quick, before I... zzz... HUH? I am awake!',
  },
  starCatcher: { at: 92, x: MID },
  flyers: { enemies: ['cloudtop-kite', 'cloudtop-gull'], every: [4, 6], quietNear: 2 },
  gusts: [gust(21, 2.6, 130), gust(46, 2.8, -140), gust(70, 2.6, 150), gust(104, 2.8, -150), gust(130, 2.8, 160), gust(152, 2.6, -160)],
  ground: [
    g(3, 'lantern', 180),
    g(13, 'lantern', 590),
    g(22, 'lost-mail', 180),
    g(28, 'lantern', 590),
    g(40, 'lantern', 180),
    g(50, 'lantern', 590),
    g(61, 'foghorn', 590),
    g(67, 'lantern', 180),
    g(77, 'lantern', 590),
    g(88, 'bell-tower', 590),
    g(96, 'lantern', 180),
    g(106, 'lantern', 590),
    g(113, 'lost-mail', 180),
    g(121, 'lantern', 180),
    g(131, 'foghorn', 180),
    g(138, 'lantern', 180),
    g(150, 'lantern', 590),
  ],
  carriers: [{ at: 26, enemy: 'brolly', boost: 'shimmer-shell' }, { at: 133, enemy: 'blimp', boost: 'full-blast' }],
  waves: [
    // --- Anybody there? ---
    w(4, 'kite', 5, 'arc', 'sway', MID, { spacing: 100 }),
    w(10, 'grump', 1, 'single', 'hover', MID),
    w(16, 'gull', 4, 'line', 'dive', MID, { spacing: 150 }),
    w(26, 'brolly', 3, 'v', 'sway', MID, { spacing: 160 }),
    ...sp.snipers(33, 'grump', 'kite'), // SET PIECE: grumpy clouds at both edges, kites down the middle
    w(43, 'whirligig', 2, 'line', 'zigzag', MID, { spacing: 290 }),
    w(50, 'kite', 8, 'box', 'sway', MID, { spacing: 95 }),

    // --- Checkpoint 1 (58 s): the long dark bit ---
    w(61, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 280 }), // (their glow-bugs help!)
    ...sp.ambush(67, 'gull', 3), // SET PIECE: gulls from both sides
    w(74, 'brolly', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(81, 'grump', 2, 'line', 'sway', MID, { spacing: 300 }),
    // 92: the STAR CATCHER
    w(97, 'kite', 6, 'v', 'sway', MID, { spacing: 95 }),
    w(104, 'gull', 5, 'arc', 'dive', MID, { spacing: 110 }),
    w(110, 'whirligig', 3, 'v', 'zigzag', MID, { spacing: 170 }),

    // --- Checkpoint 2 (116 s): nearly at the harbor ---
    ...sp.wall(119, 'brolly', 500, { places: 6 }), // SET PIECE: a wall of umbrellas, one gap
    w(127, 'kite', 8, 'circle', 'straight', MID, { spacing: 85 }),
    w(133, 'blimp', 1, 'single', 'hover', MID),
    w(141, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(147, 'grump', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(154, 'gull', 7, 'pincer', 'dive', MID, { spacing: 85 }),
    w(164, 'kite', 9, 'v', 'sway', MID, { spacing: 70 }),
  ],
};
