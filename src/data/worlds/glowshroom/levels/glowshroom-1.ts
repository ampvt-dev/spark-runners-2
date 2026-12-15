/**
 * GLOWSHROOM 1: Mushroom Lane. The first level of the Bog.
 *
 * Moth Drones turn up early and gently, with a lantern close by, so you can
 * find out their secret: light a lantern and they forget all about you.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const GLOWSHROOM_1: Level = {
  id: 'glowshroom-1',
  name: 'Mushroom Lane',
  world: 'glowshroom',
  lengthSecs: 166,
  checkpoints: [56, 112],
  scenery: 'glowshroom-lane',
  music: 'bog',
  intro: 'Glowshroom Bog! It smells like soup. Old soup.',
  clearLine: 'Mushroom Lane is glowing! So are my feet. Is that bad?',
  story: { before: 'glowshroom-1-before', after: 'glowshroom-1-after' },
  starCatcher: { at: 88, x: MID },
  flyers: { enemies: ['glowshroom-midge', 'glowshroom-dragonfly'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 580),
    g(13, 'lantern', 190),
    g(22, 'lantern', 590),
    g(31, 'soggy-crate', 170),
    g(42, 'lantern', 180),
    g(52, 'snapper', 590),
    g(64, 'lantern', 600),
    g(76, 'soggy-crate', 590),
    g(84, 'lantern', 190),
    g(100, 'snapper', 180),
    g(106, 'lantern', 590),
    g(118, 'stump-fort', 590),
    g(128, 'lantern', 190),
    g(144, 'lantern', 590),
    g(150, 'soggy-crate', 180),
  ],
  carriers: [{ at: 36, enemy: 'midge', boost: 'zoom-juice' }, { at: 120, enemy: 'bigcap', boost: 'full-blast' }],
  waves: [
    // --- Hello, Bog ---
    w(3, 'midge', 5, 'v', 'sway', MID),
    w(8, 'midge', 4, 'line', 'sway', MID, { spacing: 130 }),
    w(14, 'moth', 2, 'line', 'straight', MID, { spacing: 240 }), // your first moths, right by a lantern
    w(19, 'dragonfly', 3, 'line', 'dive', MID, { spacing: 150 }),
    w(24, 'moth', 3, 'v', 'straight', MID, { spacing: 130 }),
    w(30, 'croaker', 1, 'single', 'ground', 150, { mirror: true }),
    w(36, 'midge', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(43, 'puffcap', 2, 'line', 'sway', MID, { spacing: 280 }), // keep your distance: they pop!
    ...sp.crossfire(49, 'midge', 3), // SET PIECE: midges criss-cross the screen

    // --- Checkpoint 1 (56 s): the moths bring friends ---
    w(59, 'moth', 4, 'box', 'straight', MID, { spacing: 150 }),
    w(65, 'rustfall-catcher', 3, 'line', 'sway', MID, { spacing: 180 }),
    w(71, 'dragonfly', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),
    ...sp.escort(77, 'bigcap', 'midge'), // SET PIECE: a Big Cap inside a ring of Midges
    w(84, 'moth', 3, 'line', 'straight', MID, { spacing: 190 }),
    // 88: the STAR CATCHER
    w(92, 'midge', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(99, 'croaker', 2, 'column', 'ground', 130, { mirror: true, spacing: 200 }),
    w(104, 'puffcap', 3, 'v', 'sway', MID, { spacing: 170 }),

    // --- Checkpoint 2 (112 s): all together now ---
    w(115, 'dragonfly', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(120, 'bigcap', 1, 'single', 'hover', 220, { mirror: true }),
    w(126, 'moth', 5, 'arc', 'straight', MID, { spacing: 120 }),
    w(132, 'midge', 8, 'box', 'sway', MID, { spacing: 100 }),
    ...sp.ambush(138, 'midge', 4), // SET PIECE: midges jump out from both sides
    w(143, 'rustfall-magpie', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(147, 'puffcap', 4, 'box', 'sway', MID, { spacing: 190 }),
    w(153, 'moth', 6, 'circle', 'straight', MID, { spacing: 90 }),
    w(158, 'dragonfly', 5, 'v', 'dive', MID),
  ],
};
