/**
 * GEODE 2: the Mine Cart. One of the two paths after Going Down.
 *
 * A NEW KIND OF LEVEL: everybody's in a mine cart, and the ground goes by THREE
 * TIMES as fast. Crystals come in GATES: a whole row, with one gap. The gates start
 * wide apart and get closer together. A ZIP dash smashes straight through one.
 *
 * At the bottom: the 3:15. It's very late.
 */
import type { Level } from '../../../types';
import { MID, c, g, gate, sp, w } from './helpers';

export const GEODE_2: Level = {
  id: 'geode-2',
  name: 'The Mine Cart',
  world: 'geode',
  lengthSecs: 152,
  checkpoints: [50, 102],
  boss: 'geode-three-fifteen',
  miniBoss: true, // he only wanted somebody to wait for him
  cart: true,
  scenery: 'geode-rails',
  music: 'mine-cart',
  intro: 'WHEEEEE! I mean, HELP! I mean, WHEEEEE!',
  clearLine: 'My eyes are still going. The rest of me has stopped.',
  story: { before: 'geode-2-before', after: 'geode-2-after' },
  starCatcher: { at: 78, x: MID },
  flyers: { enemies: ['geode-bat'], every: [5, 7], quietNear: 2 },
  pillars: [
    // The first gates are wide open
    ...gate(7, MID, 330),
    ...gate(13, 270, 290),
    ...gate(19, 500, 290),
    ...gate(25, MID, 270),
    ...gate(31, 230, 260),
    ...gate(37, 450, 260),
    ...gate(43, 560, 260),
    // after checkpoint 1: quicker
    ...gate(53, MID, 260),
    ...gate(57.5, 250),
    ...gate(62, 430),
    ...gate(66.5, 580),
    ...gate(71, 400),
    c(79, 200),
    c(79, 570),
    c(83, MID),
    ...gate(88, 300),
    ...gate(92, 520),
    ...gate(96, 340),
    // after checkpoint 2: left, right, left, right!
    ...gate(105, MID),
    ...gate(108.5, 230),
    ...gate(112, 430),
    ...gate(115.5, 590),
    ...gate(119, 420),
    ...gate(122.5, 260),
    c(127, 300),
    c(129, 480),
    c(131, 300),
    ...gate(135, 540),
    ...gate(138.5, 340),
    ...gate(142, MID),
  ],
  ground: [
    g(3, 'lantern', 590),
    g(10, 'lantern', 180),
    g(16, 'ore-heap', 590),
    g(22, 'lantern', 590),
    g(28, 'lantern', 180),
    g(34, 'rock-popper', 590),
    g(40, 'lantern', 200),
    g(47, 'ore-heap', 180),
    g(60, 'lantern', 180),
    g(69, 'lantern', 590),
    g(75, 'site-office', 180),
    g(85.5, 'lantern', 590),
    g(98.5, 'ore-heap', 590),
    g(110.3, 'lantern', 180),
    g(117.3, 'lantern', 590),
    g(125, 'rock-popper', 590),
    g(133, 'lantern', 180),
    g(140.3, 'lantern', 590),
  ],
  carriers: [{ at: 33, enemy: 'bat', boost: 'zoom-juice' }, { at: 106, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    w(4, 'bat', 4, 'v', 'sway', MID),
    w(15, 'bat', 5, 'arc', 'sway', MID, { spacing: 100 }),
    w(21, 'canary', 3, 'line', 'dive', MID, { spacing: 180 }),
    w(28, 'beetle', 3, 'v', 'zigzag', MID, { spacing: 150 }),
    w(33, 'bat', 6, 'v', 'sway', MID, { spacing: 90 }),
    ...sp.rush(40, 'bat', 4), // SET PIECE: bats catch up with us from behind!
    w(45, 'pete', 2, 'line', 'sway', MID, { spacing: 260 }),

    // --- Checkpoint 1 (50 s): steeper ---
    w(54, 'canary', 4, 'line', 'dive', MID, { spacing: 150 }),
    w(60, 'pogo', 3, 'line', 'tick', MID, { spacing: 190 }),
    ...sp.ambush(67, 'bat', 4), // SET PIECE: bats from both walls
    w(73, 'boulder', 3, 'line', 'straight', MID, { spacing: 200 }),
    // 78: the STAR CATCHER
    w(84, 'beetle', 4, 'arc', 'zigzag', MID, { spacing: 130 }),
    w(90, 'lampy', 1, 'single', 'hover', MID),
    w(96, 'bat', 7, 'arc', 'sway', MID, { spacing: 85 }),

    // --- Checkpoint 2 (102 s): no brakes ---
    w(106, 'hauler', 1, 'single', 'hover', MID),
    w(114, 'canary', 5, 'v', 'dive', MID, { spacing: 105 }),
    w(120, 'pete', 3, 'v', 'sway', MID, { spacing: 170 }),
    ...sp.bombingRun(126, 'boulder', 5), // SET PIECE: rocks, one after another
    w(134, 'bat', 8, 'box', 'sway', MID, { spacing: 95 }),
    w(141, 'beetle', 4, 'v', 'zigzag', MID, { spacing: 120 }),
    w(146, 'canary', 4, 'line', 'dive', MID, { spacing: 140 }),
    // 152: THE 3:15 (it's late)
  ],
};
