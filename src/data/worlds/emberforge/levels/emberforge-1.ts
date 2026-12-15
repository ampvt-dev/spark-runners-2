/**
 * EMBERFORGE 1: Hot Feet. The first level of the Forge.
 *
 * Lava vents turn up one at a time at first, off to the side, so you can watch
 * one glow and spurt before you have to dodge any.
 */
import type { Level } from '../../../types';
import { MID, g, sp, vent, w } from './helpers';

export const EMBERFORGE_1: Level = {
  id: 'emberforge-1',
  name: 'Hot Feet',
  world: 'emberforge',
  lengthSecs: 168,
  checkpoints: [56, 112],
  scenery: 'emberforge-rock',
  music: 'forge',
  intro: 'Ember Forge! Do not touch the floor. Or the air.',
  clearLine: 'My bottom is slightly toasted. Worth it!',
  story: { before: 'emberforge-1-before', after: 'emberforge-1-after' },
  starCatcher: { at: 90, x: MID },
  flyers: { enemies: ['emberforge-cinder', 'emberforge-tongs'], every: [3, 5], quietNear: 2 },
  vents: [vent(9, 190), vent(21, 590), vent(34, 300), vent(47, 480), vent(63, 170), vent(72, 600), vent(86, 260), vent(104, 520), vent(121, 190), vent(133, 590), vent(146, 320), vent(150, 470)],
  ground: [
    g(3, 'lantern', 590),
    g(15, 'lantern', 180),
    g(28, 'spoon-heap', 600),
    g(40, 'lantern', 590),
    g(52, 'spit-pipe', 180),
    g(66, 'lantern', 590),
    g(78, 'lantern', 180),
    g(96, 'spoon-heap', 180),
    g(101, 'lantern', 600),
    g(114, 'oven-fort', 590),
    g(127, 'lantern', 180),
    g(138, 'spit-pipe', 190),
    g(142, 'lantern', 590),
    g(156, 'spoon-heap', 590),
  ],
  carriers: [{ at: 36, enemy: 'cinder', boost: 'shimmer-shell' }, { at: 120, enemy: 'kiln', boost: 'full-blast' }],
  waves: [
    // --- Ow, ow, ow ---
    w(3, 'cinder', 5, 'v', 'sway', MID),
    w(8, 'cinder', 4, 'line', 'sway', MID, { spacing: 130 }),
    w(13, 'tongs', 3, 'line', 'dive', MID, { spacing: 160 }),
    w(19, 'anvil', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(24, 'bottler', 2, 'line', 'sway', MID, { spacing: 240 }), // keep your distance: pop!
    w(30, 'cart', 1, 'single', 'ground', 140, { mirror: true }),
    w(36, 'cinder', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(42, 'sparkler', 1, 'single', 'zigzag', 230, { mirror: true }),
    ...sp.crossfire(48, 'cinder', 4), // SET PIECE: cinders criss-cross the screen

    // --- Checkpoint 1 (56 s): warmer ---
    w(59, 'bottler', 3, 'v', 'sway', MID, { spacing: 150 }),
    ...sp.wall(65, 'anvil', 384), // SET PIECE: a wall of anvils with one gap. Fly through it!
    w(72, 'tongs', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    ...sp.escort(78, 'kiln', 'cinder'), // SET PIECE: a Kiln inside a ring of Cinders
    w(86, 'rustfall-catcher', 2, 'line', 'hover', MID, { spacing: 320 }),
    // 90: the STAR CATCHER
    w(94, 'cinder', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(101, 'cart', 2, 'column', 'ground', 600, { spacing: 190 }),
    w(106, 'sparkler', 2, 'line', 'zigzag', MID, { spacing: 260 }),

    // --- Checkpoint 2 (112 s): HOT ---
    w(115, 'tongs', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(120, 'kiln', 1, 'single', 'hover', 220, { mirror: true }),
    w(126, 'bottler', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(132, 'cinder', 8, 'box', 'sway', MID, { spacing: 100 }),
    ...sp.ambush(138, 'cinder', 4), // SET PIECE: cinders jump out from both sides
    w(144, 'anvil', 3, 'v', 'straight', MID, { spacing: 190 }),
    w(149, 'rustfall-magpie', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(153, 'sparkler', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(160, 'cinder', 9, 'v', 'sway', MID, { spacing: 70 }),
  ],
};
