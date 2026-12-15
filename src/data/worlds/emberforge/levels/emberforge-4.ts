/**
 * EMBERFORGE 4: Old Smelty. Where both paths meet.
 *
 * Old Smelty used to make spoons, and everybody liked his spoons. Then the
 * Countess ordered nine hundred bottles of glow, and the great hall has been
 * getting colder ever since. The world's boss. He has this level's Lost Star.
 */
import type { Level } from '../../../types';
import { MID, g, sp, vent, w } from './helpers';

export const EMBERFORGE_4: Level = {
  id: 'emberforge-4',
  name: 'Old Smelty',
  world: 'emberforge',
  lengthSecs: 96,
  checkpoints: [46, 95],
  boss: 'emberforge-old-smelty',
  scenery: 'emberforge-hall',
  music: 'bottles',
  intro: 'The biggest oven in the galaxy. Did something just... step?',
  clearLine: 'He is making spoons again! I got one. It has my name!',
  story: { before: 'emberforge-4-before', after: 'emberforge-4-after' },
  flyers: { enemies: ['emberforge-cinder', 'emberforge-tongs'], every: [3, 5], quietNear: 2 },
  vents: [vent(12, 384), vent(28, 230), vent(31, 540), vent(50, 384), vent(64, 250), vent(68, 520), vent(82, 384)],
  ground: [
    g(3, 'lantern', 180),
    g(15, 'lantern', 590),
    g(24, 'spit-pipe', 600),
    g(35, 'lantern', 180),
    g(48, 'lantern', 600),
    g(57, 'oven-fort', 590),
    g(68, 'lantern', 180),
    g(76, 'spit-pipe', 180),
    g(79, 'lantern', 600),
  ],
  carriers: [{ at: 33, enemy: 'cinder', boost: 'shimmer-shell' }, { at: 84, enemy: 'kiln', boost: 'full-blast' }],
  waves: [
    // --- Mind the step ---
    w(2, 'cinder', 5, 'v', 'sway', MID),
    w(7, 'bottler', 3, 'line', 'sway', MID, { spacing: 200 }),
    ...sp.bombingRun(12, 'tongs', 5), // SET PIECE: tongs drop in one by one
    w(18, 'anvil', 2, 'line', 'straight', MID, { spacing: 280 }),
    ...sp.escort(23, 'kiln', 'cinder'), // SET PIECE: a Kiln inside a ring of Cinders
    w(30, 'cart', 1, 'single', 'ground', 140, { mirror: true }),
    w(33, 'cinder', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(39, 'sparkler', 3, 'line', 'zigzag', MID, { spacing: 200 }),

    // --- Checkpoint 1 (46 s): the great hall ---
    ...sp.ambush(49, 'cinder', 5), // SET PIECE: cinders jump out from both sides
    w(54, 'rustfall-catcher', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(60, 'bottler', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(66, 'tongs', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(71, 'anvil', 3, 'v', 'straight', MID, { spacing: 200 }),
    w(76, 'sparkler', 2, 'line', 'zigzag', MID, { spacing: 300 }),
    w(80, 'cinder', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(84, 'kiln', 1, 'single', 'hover', MID),

    // --- 96 s: Old Smelty (checkpoint just before him) ---
  ],
};
