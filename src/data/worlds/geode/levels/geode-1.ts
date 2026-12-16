/**
 * GEODE 1: Going Down.
 *
 * The first crystals stand on their own with room all round, so you can find out
 * what they do: nothing shoots through them. After that they come in twos and
 * threes, and the robots have worked out how to hide as well.
 */
import type { Level } from '../../../types';
import { MID, c, g, sp, w } from './helpers';

export const GEODE_1: Level = {
  id: 'geode-1',
  name: 'Going Down',
  world: 'geode',
  lengthSecs: 174,
  checkpoints: [58, 116],
  scenery: 'geode-shaft',
  music: 'geode',
  intro: 'It is dark. But it is SPARKLY dark. The best kind!',
  clearLine: 'I was brave for nearly three minutes! New record!',
  story: { before: 'geode-1-before', after: 'geode-1-after' },
  starCatcher: { at: 90, x: MID },
  flyers: { enemies: ['geode-bat', 'geode-canary'], every: [4, 6], quietNear: 2 },
  pillars: [
    c(8, MID), // the lesson: one big crystal, right in the middle
    c(20, 250),
    c(26, 530),
    c(34, MID),
    c(43, 230),
    c(43, 540),
    c(54, MID),
    // after checkpoint 1: twos and threes
    c(65, 270),
    c(69, 500),
    c(78, 140),
    c(78, 630),
    c(84, MID, 60),
    c(96, 260),
    c(101, 510),
    c(107, MID),
    // after checkpoint 2: a crystal garden
    c(122, 230),
    c(122, 540),
    c(128, MID, 60),
    c(137, 130),
    c(137, 640),
    c(143, 300),
    c(150, 480),
    c(157, 230),
    c(157, 540),
  ],
  ground: [
    g(3, 'lantern', 590),
    g(13, 'lantern', 180),
    g(23, 'ore-heap', 650),
    g(31, 'lantern', 180),
    g(39, 'rock-popper', 620),
    g(49, 'lantern', 590),
    g(61, 'lantern', 180),
    g(72, 'ore-heap', 160),
    g(75, 'lantern', 590),
    g(88, 'site-office', 160),
    g(93, 'lantern', 610),
    g(104, 'ore-heap', 150),
    g(111, 'lantern', 610),
    g(125, 'lantern', 140),
    g(133, 'rock-popper', 600),
    g(147, 'lantern', 130),
    g(153, 'lantern', 640),
  ],
  carriers: [{ at: 36, enemy: 'beetle', boost: 'shimmer-shell' }, { at: 131, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Down the ladder ---
    w(4, 'bat', 4, 'v', 'sway', MID),
    w(11, 'pete', 2, 'line', 'sway', MID, { spacing: 260 }), // they shoot: try the crystal!
    w(18, 'bat', 6, 'arc', 'sway', MID, { spacing: 95 }),
    w(24, 'canary', 3, 'line', 'dive', MID, { spacing: 190 }),
    w(30, 'lampy', 1, 'single', 'hover', MID),
    w(36, 'beetle', 5, 'v', 'zigzag', MID, { spacing: 100 }),
    ...sp.crossfire(44, 'bat', 4), // SET PIECE: bats from both walls
    w(51, 'pogo', 3, 'line', 'tick', MID, { spacing: 190 }),

    // --- Checkpoint 1 (58 s): past the old lift ---
    ...sp.bombingRun(61, 'boulder', 5), // SET PIECE: rocks roll down one after another
    w(70, 'bat', 8, 'box', 'sway', MID, { spacing: 95 }),
    w(76, 'lampy', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(82, 'cart', 1, 'single', 'ground', 100, { mirror: true }),
    // 90: the STAR CATCHER
    w(95, 'canary', 5, 'arc', 'dive', MID, { spacing: 115 }),
    w(102, 'pete', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(109, 'beetle', 5, 'arc', 'zigzag', MID, { spacing: 110 }),

    // --- Checkpoint 2 (116 s): the crystal garden ---
    ...sp.snipers(119, 'lampy', 'bat'), // SET PIECE: lamps at both edges, bats down the middle
    w(126, 'pogo', 4, 'box', 'tick', MID, { spacing: 190 }),
    w(131, 'hauler', 1, 'single', 'hover', MID),
    w(139, 'boulder', 4, 'line', 'straight', MID, { spacing: 160 }),
    w(145, 'bat', 9, 'circle', 'straight', MID, { spacing: 85 }),
    w(152, 'pete', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(158, 'canary', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(165, 'beetle', 7, 'v', 'zigzag', MID, { spacing: 85 }),
  ],
};
