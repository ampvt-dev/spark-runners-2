/**
 * RUSTFALL 1: Party Crashers. Spark Runners 2's first level, at night!
 *
 * Countess Candela's robots switched off the Freedom Day party. Fly by your
 * headlight, shoot the Party Lanterns to light them up again, and don't let
 * the Magpie Bots fly off with your scrap.
 *
 * It's everybody's first flight, so it starts gently: the first lantern comes
 * before the first robot that shoots, and nothing on the ground ever shoots.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_1: Level = {
  id: 'rustfall-1',
  name: 'Party Crashers',
  world: 'rustfall',
  lengthSecs: 175,
  checkpoints: [60, 118],
  scenery: 'rustfall-night',
  music: 'rustfall',
  intro: 'Who turned off the party? I was winning at musical chairs!',
  clearLine: 'We did it! And I only screamed twice.',
  story: { before: 'rustfall-1-before', after: 'rustfall-1-after' },
  starCatcher: { at: 98, x: 384 }, // the robot with the Lost Star (src/systems/lostStars.ts)
  flyers: { enemies: ['rustfall-swooper', 'rustfall-drone'], every: [3.5, 6], quietNear: 2 },
  // Things on the ground: nine Party Lanterns to light (light them ALL for a bonus), and a few Junk Heaps
  ground: [
    g(1, 'lantern', 200),
    g(10, 'lantern', 590),
    g(30, 'junk-heap', 170),
    g(37, 'lantern', 600),
    g(56, 'lantern', 180),
    g(72, 'junk-heap', 610),
    g(77, 'lantern', 200),
    g(100, 'lantern', 580),
    g(117, 'lantern', 220),
    g(126, 'junk-heap', 190),
    g(133, 'lantern', 590),
    g(152, 'lantern', 190),
  ],
  carriers: [{ at: 40, enemy: 'drone', boost: 'zoom-juice' }, { at: 95, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Warm-up: drones buzz round the party ---
    w(3, 'drone', 3, 'line', 'sway', MID, { spacing: 120 }),
    w(8, 'drone', 5, 'v', 'sway', MID),
    w(13, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(19, 'magpie', 1, 'single', 'straight', MID), // the first scrap thief, right after lots of scrap
    w(20, 'drone', 3, 'column', 'sway', 200, { mirror: true, spacing: 100 }),
    w(26, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    w(31, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(35, 'sawbot', 1, 'single', 'zigzag', MID),
    w(40, 'drone', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(46, 'swooper', 3, 'v', 'swoop', 150, { mirror: true }),
    w(51, 'hauler', 1, 'single', 'hover', MID),
    w(53, 'magpie', 1, 'single', 'straight', 560), // it wants the Hauler's big scrap

    // --- Checkpoint 1 (60 s): the ground gets busy ---
    w(63, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    ...sp.crossfire(68, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen (they don't shoot)
    w(74, 'sawbot', 1, 'single', 'zigzag', 230, { mirror: true }),
    w(80, 'drone', 5, 'v', 'sway', MID),
    w(81, 'swooper', 4, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(85, 'magpie', 2, 'line', 'straight', MID, { spacing: 300 }), // two thieves at once
    w(88, 'drone', 6, 'pincer', 'sway', MID, { spacing: 90 }),
    w(95, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(104, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(109, 'crawler', 3, 'column', 'ground', 115, { mirror: true, spacing: 180 }),
    w(113, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),

    // --- Checkpoint 2 (118 s): the big finish ---
    w(121, 'sawbot', 1, 'single', 'zigzag', MID),
    w(122, 'drone', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(128, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(131, 'magpie', 1, 'single', 'straight', 200),
    w(136, 'hauler', 1, 'single', 'hover', MID),
    w(137, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.wall(144, 'drone', 520, { places: 9 }), // SET PIECE: a wall of drones with one gap
    w(147, 'sawbot', 1, 'single', 'zigzag', 160, { mirror: true }),
    w(153, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(156, 'magpie', 2, 'line', 'straight', MID, { spacing: 340 }),
    w(160, 'drone', 7, 'v', 'sway', MID),
    w(161, 'swooper', 5, 'column', 'swoop', 90, { mirror: true, spacing: 80 }),
    w(164, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),

    // --- SUPERNOVA ONLY: extra robots when you fly it again in Supernova mode ---
    w(58, 'zapper', 2, 'line', 'dive', MID, { spacing: 260, supernovaOnly: true }),
    w(132, 'swooper', 6, 'arc', 'swoop', 230, { mirror: true, spacing: 70, supernovaOnly: true }),
  ],
};
