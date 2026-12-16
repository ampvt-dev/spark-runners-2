/**
 * GEODE 4: the very bottom. BOSS LEVEL: the Big Digger.
 *
 * This is where Dot landed. Now a giant mole is digging it all up, because he
 * can't find his glasses. (They're on his head.) He has the Lost Star.
 */
import type { Level } from '../../../types';
import { MID, c, g, sp, w } from './helpers';

export const GEODE_4: Level = {
  id: 'geode-4',
  name: 'The Big Digger',
  world: 'geode',
  lengthSecs: 104,
  checkpoints: [52],
  boss: 'geode-big-digger',
  scenery: 'geode-deep',
  music: 'geode',
  intro: 'The bottom of the mine. The ground is going BRRRRR.',
  clearLine: 'He can see now! He says I am smaller than he thought.',
  story: { before: 'geode-4-before', after: 'geode-4-after' },
  flyers: { enemies: ['geode-canary', 'geode-bat'], every: [4, 6], quietNear: 2 },
  pillars: [
    c(9, 270),
    c(9, 500),
    c(17, MID, 60),
    c(26, 210),
    c(26, 560),
    c(36, 320),
    c(42, 480),
    c(56, MID, 66),
    c(65, 240),
    c(65, 530),
    c(74, 330),
    c(80, 450),
    c(88, 220, 60),
    c(88, 550, 60),
  ],
  ground: [
    g(3, 'lantern', 590),
    g(13, 'lantern', 180),
    g(21, 'rock-popper', 590),
    g(31, 'lantern', 160),
    g(39, 'lantern', 180),
    g(47, 'ore-heap', 590),
    g(60, 'lantern', 180),
    g(70, 'site-office', 590),
    g(77, 'lantern', 180),
    g(84, 'lantern', 600),
    g(93, 'lantern', 180),
  ],
  carriers: [{ at: 24, enemy: 'bat', boost: 'zoom-juice' }, { at: 76, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    w(4, 'canary', 5, 'v', 'dive', MID, { spacing: 100 }),
    w(10, 'pogo', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(17, 'beetle', 4, 'arc', 'zigzag', MID, { spacing: 130 }),
    w(24, 'bat', 8, 'box', 'sway', MID, { spacing: 95 }),
    ...sp.conveyor(32, 'boulder', 4), // SET PIECE: two lines of rocks, off the Digger's belt
    w(42, 'lampy', 2, 'line', 'sway', MID, { spacing: 300 }),

    // --- Checkpoint (52 s): BRRRRR ---
    ...sp.escort(55, 'hauler', 'bat'), // SET PIECE: Dumpy Dave and his bats
    w(63, 'pete', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(69, 'canary', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(76, 'hauler', 1, 'single', 'hover', MID),
    w(83, 'beetle', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(89, 'lampy', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(96, 'bat', 9, 'v', 'sway', MID, { spacing: 70 }),
    // 104: THE BIG DIGGER
  ],
};
