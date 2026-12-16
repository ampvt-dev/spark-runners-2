/**
 * ARK 4: Countess Candela. THE LAST LEVEL OF THE STORY.
 *
 * The lamp room, at the very top of the Ark: nine hundred jars, and a light in
 * every one of them. On the way up she claps the lights off again and again.
 * (She keeps clapping them back ON, too. She can't stand the dark either.)
 */
import type { Level } from '../../../types';
import { MID, clap, g, sp, w } from './helpers';

export const ARK_4: Level = {
  id: 'ark-4',
  name: 'Countess Candela',
  world: 'ark',
  lengthSecs: 108,
  checkpoints: [54],
  boss: 'ark-candela',
  scenery: 'ark-lamproom',
  music: 'ark',
  intro: 'Nine hundred jars. And a light in every single one.',
  clearLine: 'Night night, Dot. You can come home with us.',
  story: { before: 'ark-4-before', after: 'ark-4-after' },
  flyers: { enemies: ['ark-teacup', 'ark-duster'], every: [4, 6], quietNear: 2 },
  blackouts: [clap(19, 8), clap(39, 7), clap(62, 8), clap(80, 8)],
  ground: [
    g(3, 'lantern', 590),
    g(11, 'lantern', 180),
    g(20, 'lantern', 590),
    g(27, 'candle-cannon', 160),
    g(33, 'lantern', 600),
    g(40, 'lantern', 180),
    g(47, 'lamp-heap', 590),
    g(57, 'lantern', 180),
    g(63, 'lantern', 590),
    g(70, 'dolls-house', 170),
    g(76, 'lantern', 600),
    g(81, 'lantern', 180),
    g(88, 'candle-cannon', 600),
    g(94, 'lantern', 180),
  ],
  carriers: [{ at: 25, enemy: 'jar', boost: 'zoom-juice' }, { at: 78, enemy: 'piano', boost: 'full-blast' }],
  waves: [
    w(4, 'duster', 5, 'v', 'dive', MID, { spacing: 100 }),
    w(11, 'music-box', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(18, 'teacup', 7, 'arc', 'sway', MID, { spacing: 95 }),
    w(25, 'jar', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    ...sp.snipers(32, 'lamppost', 'duster'), // SET PIECE: the lamp room's guards
    w(42, 'butler', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(48, 'croquet', 4, 'line', 'straight', MID, { spacing: 160 }),

    // --- Checkpoint (54 s): up the stairs ---
    ...sp.escort(57, 'piano', 'teacup'), // SET PIECE: the piano and its teacups
    w(66, 'rustfall-magpie', 3, 'v', 'sway', MID, { spacing: 170 }), // they built this place!
    w(72, 'duster', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(78, 'piano', 1, 'single', 'hover', MID),
    w(86, 'lamppost', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(92, 'jar', 6, 'arc', 'zigzag', MID, { spacing: 100 }),
    w(99, 'teacup', 9, 'v', 'sway', MID, { spacing: 70 }),
    // 108: COUNTESS CANDELA
  ],
};
