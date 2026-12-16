/**
 * ARK 2: the Night Run. One of the two paths after Mind the Step.
 *
 * A NEW KIND OF LEVEL: a very, very long corridor, with every light switched off.
 * The only light is YOURS, and it slowly fades. Every lamp you light fills it up
 * again, and so does a Spark shard. The more light you carry out at the far end,
 * the more scrap. You can't lose it all: your lamp never goes right out.
 *
 * SECRET: three gold teaspoons, on the edges of the carpet. Grab all three in one
 * go and the Magpies' Tea Party opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const ARK_2: Level = {
  id: 'ark-2',
  name: 'The Night Run',
  world: 'ark',
  lengthSecs: 172,
  checkpoints: [57, 115],
  scenery: 'ark-corridor',
  music: 'night-run',
  nightRun: true,
  intro: 'So dark! All we have is our little lamp. Hello, lamp!',
  clearLine: 'I held the lamp the whole way! Well. I held your hand.',
  story: { before: 'ark-2-before', after: 'ark-2-after' },
  secrets: [
    {
      id: 'ark-2-spoons',
      kind: 'sparkKeys',
      tags: ['spoon-1', 'spoon-2', 'spoon-3'],
      spots: [
        { tag: 'spoon-1', at: 31, x: 80 },
        { tag: 'spoon-2', at: 83, x: 690 },
        { tag: 'spoon-3', at: 139, x: 80 },
      ],
      destination: 'ark-tea',
      hint: {
        cadet: 'Grab all 3 gold keys near the edges of the Night Run.',
        ace: 'Three keys on the edge of the carpet. The kettle is on.',
      },
    },
  ],
  tagHints: {
    'spoon-1': 'A gold key! It was in a sugar bowl. Yum.',
    'spoon-2': 'Another key! I can hear spoons clinking somewhere.',
    'spoon-3': 'The last key! Somebody just shouted that tea is READY!',
  },
  starCatcher: { at: 90, x: MID },
  flyers: { enemies: ['ark-teacup'], every: [4, 6], quietNear: 2 },
  ground: [
    g(3, 'lantern', 560),
    g(10, 'lantern', 200),
    g(17, 'lantern', 590),
    g(24, 'lantern', 180),
    g(33, 'lantern', 590),
    g(37, 'lamp-heap', 150),
    g(42, 'lantern', 200),
    g(49, 'lantern', 590),
    g(54, 'candle-cannon', 160),
    g(60, 'lantern', 590),
    g(67, 'lantern', 180),
    g(74, 'lantern', 600),
    g(79, 'lamp-heap', 170),
    g(85, 'lantern', 180),
    g(93, 'dolls-house', 600),
    g(97, 'lantern', 180),
    g(104, 'lantern', 590),
    g(111, 'lantern', 180),
    g(118, 'lantern', 590),
    g(123, 'candle-cannon', 160),
    g(127, 'lantern', 600),
    g(134, 'lantern', 590),
    g(142, 'lantern', 600),
    g(147, 'lamp-heap', 160),
    g(151, 'lantern', 600),
    g(158, 'lantern', 180),
  ],
  carriers: [{ at: 27, enemy: 'jar', boost: 'zoom-juice' }, { at: 131, enemy: 'piano', boost: 'full-blast' }],
  waves: [
    // --- The long dark corridor ---
    w(4, 'teacup', 4, 'arc', 'sway', MID, { spacing: 110 }),
    w(12, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 280 }), // (their glow-bugs are more light!)
    w(20, 'butler', 2, 'line', 'sway', MID, { spacing: 240 }),
    w(27, 'jar', 4, 'v', 'zigzag', MID, { spacing: 120 }),
    w(35, 'duster', 4, 'line', 'dive', MID, { spacing: 150 }),
    ...sp.ambush(42, 'teacup', 4), // SET PIECE: out of the doors on both sides
    w(50, 'music-box', 3, 'line', 'tick', MID, { spacing: 190 }),

    // --- Checkpoint 1 (57 s): past the paintings ---
    ...sp.snipers(60, 'lamppost', 'duster'), // SET PIECE: guards at both edges
    w(69, 'teacup', 7, 'arc', 'sway', MID, { spacing: 90 }),
    w(75, 'croquet', 3, 'v', 'straight', MID, { spacing: 190 }),
    w(82, 'jar', 5, 'arc', 'zigzag', MID, { spacing: 110 }),
    // 90: the STAR CATCHER
    w(95, 'butler', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(102, 'rustfall-catcher', 3, 'line', 'sway', MID, { spacing: 200 }),
    w(109, 'duster', 5, 'arc', 'dive', MID, { spacing: 115 }),

    // --- Checkpoint 2 (115 s): nearly at the end ---
    ...sp.wall(118, 'teacup', 250), // SET PIECE: a wall of teacups, one gap
    w(125, 'music-box', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(131, 'piano', 1, 'single', 'hover', MID),
    w(139, 'lamppost', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(146, 'jar', 6, 'v', 'zigzag', MID, { spacing: 95 }),
    w(153, 'teacup', 9, 'circle', 'straight', MID, { spacing: 85 }),
    w(160, 'duster', 6, 'pincer', 'dive', MID, { spacing: 90 }),
  ],
};
