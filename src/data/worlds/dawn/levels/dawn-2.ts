/**
 * THE SNOOZE 2: Pillow Fort.
 *
 * The middle of the bed. It's one enormous pillow fight, so there are feathers
 * everywhere. Up above, the dark is going purple: the sun has turned over.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w, yawn } from './helpers';

export const DAWN_2: Level = {
  id: 'dawn-2',
  name: 'Pillow Fort',
  world: 'dawn',
  lengthSecs: 174,
  checkpoints: [58, 116],
  scenery: 'dawn-quilt',
  music: 'dawn',
  intro: 'The password is PLEASE. It did not work. PILLOW FIGHT!',
  clearLine: 'I have feathers in my gears. I regret NOTHING.',
  story: { before: 'dawn-2-before', after: 'dawn-2-after' },
  starCatcher: { at: 88, x: MID },
  flyers: { enemies: ['dawn-feather', 'dawn-nightcap'], every: [3, 5], quietNear: 2 },
  windIs: 'yawn',
  gusts: [
    yawn(16, 3, -155),
    yawn(37, 3, 160),
    yawn(52, 3, -165),
    yawn(74, 3, 165),
    yawn(101, 3.2, -170),
    yawn(122, 3, 170),
    yawn(141, 3.2, -175),
    yawn(158, 3.2, 175),
  ],
  ground: [
    g(4, 'lantern', 180),
    g(11, 'pillow-heap', 590),
    g(19, 'lantern', 590),
    g(27, 'blanket-fort', 170),
    g(37, 'lantern', 180),
    g(46, 'cocoa-cannon', 600),
    g(61, 'lantern', 590),
    g(68, 'pillow-heap', 170),
    g(77, 'blanket-fort', 600),
    g(86, 'lantern', 180),
    g(98, 'cocoa-cannon', 160),
    g(106, 'lantern', 590),
    g(119, 'blanket-fort', 600),
    g(128, 'lantern', 180),
    g(137, 'cocoa-cannon', 610),
    g(147, 'pillow-heap', 160),
    g(156, 'lantern', 590),
  ],
  carriers: [{ at: 33, enemy: 'bottle', boost: 'shimmer-shell' }, { at: 135, enemy: 'duvet', boost: 'full-blast' }],
  waves: [
    // --- Over the wall ---
    w(4, 'pillow', 3, 'line', 'sway', MID, { spacing: 200 }), // pop one and the feathers fly
    w(13, 'nightcap', 7, 'v', 'zigzag', MID, { spacing: 90 }),
    ...sp.crossfire(20, 'sheep', 4), // SET PIECE: sheep from both sides of the fort
    w(27, 'slipper', 6, 'v', 'dive', MID, { spacing: 90 }),
    w(33, 'bottle', 3, 'v', 'sway', MID, { spacing: 190 }),
    w(41, 'clock', 4, 'box', 'pulse', MID, { spacing: 180 }),
    w(49, 'pillow', 3, 'v', 'sway', MID, { spacing: 190 }),

    // --- Checkpoint 1 (58 s): the fort ---
    ...sp.escort(62, 'duvet', 'nightcap'), // SET PIECE: the Big Duvet, and everybody in their nightcaps
    w(71, 'feather', 12, 'box', 'sway', MID, { spacing: 80 }),
    w(78, 'slipper', 8, 'pincer', 'dive', MID, { spacing: 80 }),
    // 88: the STAR CATCHER
    w(94, 'trolley', 2, 'line', 'ground', MID, { spacing: 480 }),
    w(100, 'pillow', 4, 'box', 'hover', MID, { spacing: 190 }),
    w(108, 'sheep', 10, 'circle', 'straight', MID, { spacing: 85 }),

    // --- Checkpoint 2 (116 s): the biggest pillow fight ever ---
    ...sp.rush(119, 'sheep', 5), // SET PIECE: sheep jumping UP from underneath
    w(128, 'bottle', 4, 'line', 'sway', MID, { spacing: 165 }),
    w(135, 'duvet', 1, 'single', 'hover', MID),
    w(143, 'clock', 5, 'arc', 'tick', MID, { spacing: 130 }),
    w(150, 'nightcap', 9, 'arc', 'zigzag', MID, { spacing: 80 }),
    w(157, 'pillow', 4, 'v', 'sway', MID, { spacing: 160 }),
    w(165, 'slipper', 8, 'v', 'dive', MID, { spacing: 75 }),
  ],
};
