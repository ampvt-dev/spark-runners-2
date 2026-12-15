/**
 * EMBERFORGE 3: the Bottle Works. One of the two paths after Hot Feet.
 *
 * The factory where the lava's glow gets corked up, with a label and a ribbon.
 * Everything here rolls along on conveyor belts. At the end of the line: Huff
 * and Puff, the bellows that keep it all running.
 */
import type { Level } from '../../../types';
import { MID, g, sp, vent, w } from './helpers';

export const EMBERFORGE_3: Level = {
  id: 'emberforge-3',
  name: 'The Bottle Works',
  world: 'emberforge',
  lengthSecs: 152,
  checkpoints: [50, 102, 151],
  boss: 'emberforge-huff-and-puff',
  miniBoss: true, // they only keep the fires going
  scenery: 'emberforge-works',
  music: 'bottles',
  intro: 'A factory! Please keep your arms inside the spaceship.',
  clearLine: 'We are officially the worst customers they have ever had.',
  story: { before: 'emberforge-3-before', after: 'emberforge-3-after' },
  starCatcher: { at: 72, x: MID },
  flyers: { enemies: ['emberforge-bottler', 'emberforge-cinder'], every: [3.5, 5.5], quietNear: 2 },
  vents: [vent(24, 384), vent(56, 230), vent(60, 540), vent(95, 384), vent(118, 250), vent(122, 520)],
  ground: [
    g(3, 'lantern', 180),
    g(12, 'lantern', 590),
    g(22, 'spit-pipe', 590),
    g(30, 'lantern', 180),
    g(42, 'spoon-heap', 590),
    g(47, 'lantern', 590),
    g(64, 'lantern', 180),
    g(70, 'oven-fort', 590),
    g(82, 'lantern', 590),
    g(90, 'spit-pipe', 180),
    g(99, 'lantern', 180),
    g(111, 'lantern', 600),
    g(125, 'spoon-heap', 180),
    g(130, 'lantern', 590),
    g(138, 'spit-pipe', 590),
  ],
  carriers: [{ at: 38, enemy: 'cinder', boost: 'zoom-juice' }, { at: 124, enemy: 'kiln', boost: 'shimmer-shell' }],
  waves: [
    // --- Clocking in ---
    ...sp.conveyor(3, 'bottler', 3), // SET PIECE: bottles roll down the belt in pairs, then split
    w(10, 'cinder', 6, 'arc', 'sway', MID),
    w(15, 'tongs', 3, 'line', 'dive', MID, { spacing: 170 }),
    w(20, 'cart', 2, 'column', 'ground', 150, { mirror: true, spacing: 200 }),
    w(26, 'anvil', 3, 'line', 'straight', MID, { spacing: 200 }),
    w(32, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 260 }),
    w(38, 'cinder', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(44, 'kiln', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (50 s): the bottling line ---
    ...sp.conveyor(53, 'anvil', 4), // SET PIECE: a belt full of anvils. Who ordered those?
    w(60, 'bottler', 5, 'v', 'sway', MID, { spacing: 120 }),
    w(66, 'sparkler', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    // 72: the STAR CATCHER
    w(77, 'cinder', 4, 'line', 'sway', MID, { spacing: 150 }),
    ...sp.crossfire(84, 'tongs', 3, { spacing: 110 }), // SET PIECE: tongs snap across the screen
    w(91, 'kiln', 1, 'single', 'hover', 220, { mirror: true }),
    w(97, 'cinder', 7, 'v', 'sway', MID, { spacing: 80 }),

    // --- Checkpoint 2 (102 s): quality control ---
    ...sp.minefield(105, 'bottler', { rows: 4 }), // SET PIECE: rows of bottles. Pop a path through
    w(115, 'cart', 2, 'line', 'ground', MID, { spacing: 360 }),
    w(119, 'tongs', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(124, 'kiln', 1, 'single', 'hover', MID),
    w(129, 'sparkler', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(135, 'anvil', 4, 'box', 'straight', MID, { spacing: 190 }),
    w(140, 'cinder', 9, 'v', 'sway', MID, { spacing: 70 }),

    // --- 152 s: Huff and Puff (checkpoint just before them) ---
  ],
};
