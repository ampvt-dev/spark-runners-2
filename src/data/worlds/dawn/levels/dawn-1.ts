/**
 * THE SNOOZE 1: Five More Minutes.
 *
 * The bedside rug. Sheep jump over us one at a time, and somebody very big is
 * yawning. It's as dark as it gets in here, so light the little moon lamps.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w, yawn } from './helpers';

export const DAWN_1: Level = {
  id: 'dawn-1',
  name: 'Five More Minutes',
  world: 'dawn',
  lengthSecs: 168,
  checkpoints: [56, 112],
  scenery: 'dawn-rug',
  music: 'dawn',
  intro: 'Shh. Tiptoe. Do not step on the slippers. They BITE.',
  clearLine: 'I counted every sheep! Then I had to count again.',
  story: { before: 'dawn-1-before', after: 'dawn-1-after' },
  starCatcher: { at: 82, x: MID },
  flyers: { enemies: ['dawn-sheep', 'dawn-feather'], every: [3.5, 5.5], quietNear: 2 },
  windIs: 'yawn',
  gusts: [
    yawn(19, 3, 150),
    yawn(45, 3, -155),
    yawn(69, 3, 160),
    yawn(99, 3, -160),
    yawn(123, 3, 165),
    yawn(146, 3.2, -170),
  ],
  ground: [
    g(4, 'lantern', 590),
    g(12, 'pillow-heap', 160),
    g(18, 'lantern', 180),
    g(28, 'cocoa-cannon', 600),
    g(36, 'lantern', 590),
    g(44, 'blanket-fort', 170),
    g(53, 'lantern', 180),
    g(61, 'pillow-heap', 600),
    g(70, 'lantern', 590),
    g(78, 'cocoa-cannon', 160),
    g(90, 'lantern', 180),
    g(98, 'blanket-fort', 600),
    g(108, 'lantern', 590),
    g(118, 'cocoa-cannon', 610),
    g(127, 'lantern', 180),
    g(136, 'pillow-heap', 170),
    g(145, 'lantern', 590),
    g(153, 'cocoa-cannon', 160),
  ],
  carriers: [{ at: 40, enemy: 'clock', boost: 'zoom-juice' }, { at: 130, enemy: 'duvet', boost: 'full-blast' }],
  waves: [
    // --- The rug ---
    w(4, 'sheep', 6, 'line', 'pulse', MID, { spacing: 105 }), // one, two, three...
    w(12, 'slipper', 4, 'pincer', 'dive', MID, { spacing: 100 }), // two pairs
    w(19, 'feather', 9, 'box', 'sway', MID, { spacing: 90 }),
    ...sp.conveyor(26, 'sheep', 4), // SET PIECE: two lines of sheep, jumping over us
    w(34, 'bottle', 3, 'line', 'sway', MID, { spacing: 190 }),
    w(40, 'clock', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(48, 'nightcap', 7, 'arc', 'zigzag', MID, { spacing: 95 }),

    // --- Checkpoint 1 (56 s): under the bed ---
    w(59, 'pillow', 2, 'line', 'hover', MID, { spacing: 300 }),
    w(66, 'sheep', 8, 'circle', 'straight', MID, { spacing: 90 }),
    w(73, 'slipper', 6, 'v', 'dive', MID, { spacing: 90 }),
    // 82: the STAR CATCHER
    w(88, 'trolley', 2, 'line', 'ground', MID, { spacing: 480 }),
    w(94, 'darkdrawer-fluff', 9, 'arc', 'sway', MID, { spacing: 80 }), // of course it's dusty under there
    w(101, 'bottle', 4, 'box', 'pulse', MID, { spacing: 180 }),

    // --- Checkpoint 2 (112 s): up the side of the bed ---
    ...sp.snipers(115, 'clock', 'slipper'), // SET PIECE: clocks at both edges, slippers down the middle
    w(123, 'nightcap', 8, 'v', 'zigzag', MID, { spacing: 85 }),
    w(130, 'duvet', 1, 'single', 'hover', MID),
    w(138, 'pillow', 3, 'v', 'sway', MID, { spacing: 190 }),
    w(147, 'sheep', 10, 'box', 'sway', MID, { spacing: 85 }),
    w(156, 'slipper', 8, 'pincer', 'dive', MID, { spacing: 80 }),
  ],
};
