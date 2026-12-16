/**
 * THE SNOOZE 3: Wakey Wakey. THE VERY LAST LEVEL.
 *
 * The top of the bed. There's gold all round the edge of the duvet, and one very
 * cross alarm clock sitting on it.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w, yawn } from './helpers';

export const DAWN_3: Level = {
  id: 'dawn-3',
  name: 'Wakey Wakey',
  world: 'dawn',
  lengthSecs: 100,
  checkpoints: [50],
  boss: 'dawn-lord-snooze',
  scenery: 'dawn-sky',
  music: 'dawn',
  intro: 'It is warm up here! I can smell MORNING!',
  clearLine: 'GOOD MORNING! Is it breakfast? I think it is breakfast!',
  story: { before: 'dawn-3-before', after: 'dawn-3-after' },
  flyers: { enemies: ['dawn-nightcap', 'dawn-feather'], every: [3.5, 5.5], quietNear: 2 },
  windIs: 'yawn',
  gusts: [yawn(17, 3, 165), yawn(41, 3, -170), yawn(63, 3.2, 175), yawn(84, 3.2, -175)],
  ground: [
    g(3, 'lantern', 590),
    g(10, 'cocoa-cannon', 160),
    g(18, 'lantern', 180),
    g(26, 'pillow-heap', 600),
    g(34, 'lantern', 590),
    g(42, 'blanket-fort', 170),
    g(54, 'lantern', 180),
    g(62, 'cocoa-cannon', 600),
    g(70, 'lantern', 590),
    g(77, 'pillow-heap', 160),
    g(85, 'lantern', 180),
  ],
  carriers: [{ at: 28, enemy: 'clock', boost: 'zoom-juice' }, { at: 76, enemy: 'duvet', boost: 'full-blast' }],
  waves: [
    w(4, 'clock', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(12, 'slipper', 7, 'v', 'dive', MID, { spacing: 85 }),
    ...sp.snipers(19, 'bottle', 'nightcap'), // SET PIECE: hot-water bottles at both edges
    w(28, 'clock', 5, 'v', 'sway', MID, { spacing: 130 }),
    w(35, 'pillow', 3, 'line', 'sway', MID, { spacing: 200 }),
    w(43, 'sheep', 10, 'box', 'sway', MID, { spacing: 85 }),

    // --- Checkpoint (50 s): the top of the bed ---
    ...sp.conveyor(53, 'sheep', 5), // SET PIECE: the last of the sheep
    w(61, 'bottle', 4, 'box', 'pulse', MID, { spacing: 180 }),
    w(68, 'slipper', 8, 'pincer', 'dive', MID, { spacing: 80 }),
    w(76, 'duvet', 1, 'single', 'hover', MID),
    w(84, 'nightcap', 9, 'arc', 'zigzag', MID, { spacing: 80 }),
    w(91, 'clock', 5, 'arc', 'tick', MID, { spacing: 130 }),
    // 100: LORD SNOOZE
  ],
};
