/**
 * SECRET LEVEL: Cloud Nine.
 *
 * Opens when you grab the three sleepy keys in Lighthouse Row. This is where all
 * the sheep go when somebody counts them. The wind is soft and slow, like
 * breathing. Nearly nobody shoots. Please don't wake the sheep. (You're going to
 * wake the sheep.)
 *
 * It breaks the usual rules: it's short, and until you clear it every robot drops
 * double scrap.
 */
import type { Level } from '../../../types';
import { MID, g, gust, sp, w } from './helpers';

export const CLOUDTOP_NAP: Level = {
  id: 'cloudtop-nap',
  name: 'Cloud Nine',
  world: 'cloudtop',
  lengthSecs: 84,
  checkpoints: [42],
  scenery: 'cloudtop-nine',
  music: 'lullaby',
  intro: 'One sheep... two sheep... three... zzz... WHAT? I am awake!',
  clearLine: 'I counted to one hundred! Then I woke up.',
  story: { before: 'cloudtop-nap-before', after: 'cloudtop-nap-after' },
  scrapBonus: 2,
  flyers: { enemies: ['cloudtop-sheep'], every: [2, 3.5], quietNear: 1 },
  // In... and out. Like somebody very big, fast asleep.
  gusts: [gust(10, 4, 90), gust(21, 4, -90), gust(32, 4, 90), gust(47, 4, -90), gust(58, 4, 90), gust(69, 4, -90)],
  ground: [
    g(3, 'lantern', 590),
    g(10, 'lantern', 180),
    g(16, 'lost-mail', 590),
    g(24, 'lantern', 590),
    g(34, 'lantern', 180),
    g(40, 'lost-mail', 180),
    g(48, 'lantern', 590),
    g(57, 'lantern', 180),
    g(64, 'lost-mail', 590),
    g(69, 'lantern', 590),
  ],
  carriers: [{ at: 20, enemy: 'sheep', boost: 'zoom-juice' }, { at: 61, enemy: 'blimp', boost: 'full-blast' }],
  waves: [
    // They go over one at a time. That's how counting works.
    ...sp.bombingRun(3, 'sheep', 6), // SET PIECE: one sheep, two sheep, three sheep...
    w(12, 'sheep', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(20, 'sheep', 7, 'arc', 'sway', MID, { spacing: 90 }),
    w(27, 'brolly', 2, 'line', 'sway', MID, { spacing: 280 }),
    ...sp.conveyor(33, 'sheep', 4), // SET PIECE: two lines of sheep, very well behaved

    // --- Checkpoint (42 s): deep sleep ---
    ...sp.rush(45, 'sheep', 4), // SET PIECE: sheep floating UP. It IS a dream
    w(51, 'grump', 2, 'line', 'sway', MID, { spacing: 300 }), // somebody's bad dream
    w(56, 'sheep', 6, 'box', 'pulse', MID, { spacing: 130 }),
    w(61, 'blimp', 1, 'single', 'hover', MID),
    w(67, 'sheep', 8, 'circle', 'straight', MID, { spacing: 100 }),
    w(73, 'sheep', 9, 'v', 'sway', MID, { spacing: 75 }),
    w(78, 'sheep', 1, 'single', 'sway', MID), // and one who was late
  ],
};
