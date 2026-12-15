/**
 * RUSTFALL 2: Lantern Canyon. One of the two paths after Party Crashers.
 *
 * The old crawler canyon at night. Catchers are down here filling jars with
 * glow-bugs: scrap one and the bugs light up the canyon for you.
 *
 * SECRET: three shiny Glint Drones zig-zag through (tags glint-1/2/3).
 * Scrap all three in one go and somebody's snack bar opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_2: Level = {
  id: 'rustfall-2',
  name: 'Lantern Canyon',
  world: 'rustfall',
  lengthSecs: 178,
  checkpoints: [60, 120],
  scenery: 'rustfall-canyon',
  music: 'canyon',
  intro: 'A dark canyon. Full of nets. My favorite. Not!',
  clearLine: 'The glow-bugs said thank you! Well, they blinked it.',
  story: { before: 'rustfall-2-before', after: 'rustfall-2-after' },
  secrets: [
    {
      id: 'rustfall-2-glints',
      kind: 'destroyTagged',
      tags: ['glint-1', 'glint-2', 'glint-3'],
      destination: 'rustfall-vault',
      hint: {
        cadet: 'Scrap all 3 shiny gold drones in Lantern Canyon.',
        ace: 'Three glints hide in the canyon. Leave none shining.',
      },
    },
  ],
  tagHints: {
    'glint-1': 'Ooh, a shiny gold drone! Scrap it!',
    'glint-2': "Another gold drone! Don't let it get away!",
    'glint-3': 'The last gold drone! Get it!',
  },
  starCatcher: { at: 96, x: MID },
  flyers: { enemies: ['rustfall-swooper', 'rustfall-catcher', 'rustfall-drone'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 600),
    g(14, 'lantern', 180),
    g(30, 'junk-heap', 580),
    g(41, 'gun-post', 200),
    g(49, 'lantern', 590),
    g(66, 'lantern', 190),
    g(80, 'junk-heap', 590),
    g(90, 'lantern', 590),
    g(108, 'scrap-fort', 580),
    g(122, 'lantern', 180),
    g(134, 'gun-post', 200),
    g(144, 'lantern', 600),
    g(160, 'lantern', 190),
  ],
  carriers: [{ at: 24, enemy: 'drone', boost: 'shimmer-shell' }, { at: 112, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Into the dark: meet the Catchers ---
    w(3, 'drone', 5, 'v', 'sway', MID),
    w(8, 'catcher', 2, 'line', 'hover', MID, { spacing: 260 }), // two nets, two jars
    w(13, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    w(17, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(24, 'drone', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(27, 'glint', 1, 'single', 'zigzag', 230, { tag: 'glint-1' }),
    w(31, 'zapper', 3, 'line', 'dive', MID, { spacing: 140 }),
    w(36, 'catcher', 3, 'v', 'sway', MID, { spacing: 130 }),
    w(38, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    ...sp.escort(45, 'hauler', 'catcher'), // SET PIECE: a Hauler inside a ring of Catchers (so many jars!)
    ...sp.bombingRun(53, 'zapper', 5), // SET PIECE: zappers drop in one by one, left to right

    // --- Checkpoint 1 (60 s): deeper, and darker ---
    ...sp.crossfire(63, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(68, 'bunker', 2, 'line', 'ground', MID, { spacing: 300 }),
    w(71, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(73, 'magpie', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(77, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(82, 'catcher', 4, 'box', 'sway', MID, { spacing: 150 }),
    w(88, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(91, 'glint', 1, 'single', 'zigzag', 540, { tag: 'glint-2' }),
    // 96: the STAR CATCHER. A few friends come along to block your shots
    w(99, 'drone', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(106, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(112, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(115, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),

    // --- Checkpoint 2 (120 s): the way out ---
    w(123, 'sawbot', 1, 'single', 'zigzag', 230, { mirror: true }),
    w(127, 'catcher', 3, 'column', 'sway', 200, { mirror: true, spacing: 120 }),
    w(133, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    ...sp.ambush(139, 'swooper', 4), // SET PIECE: swoopers jump out from both sides
    w(146, 'hauler', 1, 'single', 'hover', MID),
    w(147, 'crawler', 2, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(151, 'glint', 1, 'single', 'zigzag', MID, { tag: 'glint-3' }),
    w(155, 'zapper', 5, 'v', 'dive', MID),
    w(160, 'catcher', 5, 'v', 'sway', MID, { spacing: 120 }),
    w(163, 'magpie', 1, 'single', 'straight', 560),
    w(166, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(170, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
  ],
};
