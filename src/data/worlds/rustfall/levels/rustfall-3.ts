/**
 * RUSTFALL 3: Scrap Storm. The other path after Party Crashers: a midnight
 * storm, with lightning to see by, and the old Magnet Crane at the end.
 * Somebody switched it back on and gave it a lamp to guard.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_3: Level = {
  id: 'rustfall-3',
  name: 'Scrap Storm',
  world: 'rustfall',
  lengthSecs: 152,
  checkpoints: [55, 108, 151],
  boss: 'rustfall-magnet-crane',
  miniBoss: true, // the Crane is only a guard: the Star Catcher has the star
  scenery: 'rustfall-storm',
  music: 'storm',
  intro: 'A storm, at midnight. Hold onto your bolts!',
  clearLine: 'That crane is a paperweight now. Again!',
  story: { before: 'rustfall-3-before', after: 'rustfall-3-after' },
  starCatcher: { at: 62, x: MID },
  flyers: { enemies: ['rustfall-drone', 'rustfall-zapper', 'rustfall-swooper'], every: [2.8, 4.5], quietNear: 2 },
  ground: [
    g(4, 'lantern', 590),
    g(20, 'junk-heap', 590),
    g(33, 'lantern', 180),
    g(44, 'gun-post', 610),
    g(57, 'lantern', 600),
    g(78, 'lantern', 180),
    g(96, 'scrap-fort', 190),
    g(106, 'lantern', 590),
    g(118, 'gun-post', 600),
    g(128, 'lantern', 190),
    g(140, 'junk-heap', 590),
  ],
  carriers: [{ at: 47, enemy: 'drone', boost: 'zoom-juice' }, { at: 124, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- The storm rolls in ---
    w(2, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(6, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(11, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    w(15, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(19, 'bunker', 1, 'single', 'ground', 110, { mirror: true }),
    ...sp.crossfire(22, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(27, 'hauler', 1, 'single', 'hover', 220, { mirror: true }),
    w(28, 'catcher', 2, 'column', 'sway', MID, { spacing: 120 }),
    w(34, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(40, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(47, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(51, 'magpie', 2, 'line', 'straight', MID, { spacing: 320 }),

    // --- Checkpoint 1 (55 s): the eye of the storm, and the STAR CATCHER (62 s) ---
    w(58, 'sawbot', 1, 'single', 'zigzag', MID),
    w(65, 'swooper', 5, 'arc', 'swoop', 230, { mirror: true, spacing: 70 }),
    w(70, 'drone', 6, 'pincer', 'sway', MID),
    w(76, 'catcher', 3, 'line', 'hover', MID, { spacing: 200 }),
    ...sp.bombingRun(82, 'zapper', 5, { from: 'right' }), // SET PIECE: zappers drop in one by one, right to left
    w(83, 'crawler', 1, 'single', 'ground', 110, { mirror: true }),
    w(88, 'swooper', 8, 'circle', 'straight', MID, { spacing: 75 }),
    w(93, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),
    w(99, 'zapper', 7, 'v', 'dive', MID),
    w(103, 'drone', 5, 'v', 'sway', MID),

    // --- Checkpoint 2 (108 s): the storm's last gust ---
    ...sp.wall(111, 'drone', 250, { places: 9 }), // SET PIECE: a wall of drones with one gap
    w(116, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(117, 'zapper', 3, 'line', 'dive', 200, { mirror: true, spacing: 110 }),
    w(124, 'hauler', 1, 'single', 'hover', MID),
    w(126, 'catcher', 2, 'single', 'sway', 190, { mirror: true }),
    w(131, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(136, 'drone', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(141, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),

    // --- 152 s: the Magnet Crane (checkpoint just before it) ---
  ],
};
