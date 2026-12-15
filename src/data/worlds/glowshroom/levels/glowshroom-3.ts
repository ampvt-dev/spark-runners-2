/**
 * GLOWSHROOM 3: Soggy Bottom. One of the two paths after Mushroom Lane.
 *
 * The wettest part of the Bog, in the rain. Skimmers glide about on the water
 * and Croakers sit on their lily pads.
 *
 * SECRET: three spark keys float past close to the edges. Grab all three in
 * one go and the Glow-Bug Disco opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const GLOWSHROOM_3: Level = {
  id: 'glowshroom-3',
  name: 'Soggy Bottom',
  world: 'glowshroom',
  lengthSecs: 174,
  checkpoints: [58, 116],
  scenery: 'glowshroom-soggy',
  music: 'soggy',
  intro: 'Soggy Bottom. Nobody laugh. It IS its real name.',
  clearLine: 'We made it! I have a fish in my elbow.',
  story: { before: 'glowshroom-3-before', after: 'glowshroom-3-after' },
  secrets: [
    {
      id: 'glowshroom-3-keys',
      kind: 'sparkKeys',
      tags: ['disco-1', 'disco-2', 'disco-3'],
      spots: [
        { tag: 'disco-1', at: 34, x: 70 },
        { tag: 'disco-2', at: 81, x: 700 },
        { tag: 'disco-3', at: 140, x: 70 },
      ],
      destination: 'glowshroom-disco',
      hint: {
        cadet: 'Grab all 3 gold keys near the edges of Soggy Bottom.',
        ace: 'Three keys drift where the reeds grow. Somebody is dancing.',
      },
    },
  ],
  tagHints: {
    'disco-1': 'A gold key! Out by the edge! Grab it!',
    'disco-2': 'Another key! I can hear music!',
    'disco-3': 'The last key! My feet are already dancing!',
  },
  starCatcher: { at: 94, x: MID },
  flyers: { enemies: ['glowshroom-midge', 'glowshroom-skimmer'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 590),
    g(15, 'lantern', 180),
    g(26, 'snapper', 590),
    g(37, 'lantern', 590),
    g(48, 'soggy-crate', 180),
    g(54, 'lantern', 190),
    g(68, 'lantern', 590),
    g(78, 'stump-fort', 180),
    g(88, 'lantern', 180),
    g(104, 'soggy-crate', 590),
    g(112, 'lantern', 590),
    g(124, 'snapper', 180),
    g(132, 'lantern', 590),
    g(148, 'lantern', 180),
    g(158, 'stump-fort', 590),
  ],
  carriers: [{ at: 44, enemy: 'midge', boost: 'shimmer-shell' }, { at: 128, enemy: 'bigcap', boost: 'zoom-juice' }],
  waves: [
    // --- Splash ---
    w(3, 'skimmer', 3, 'line', 'pulse', MID, { spacing: 190 }),
    w(8, 'midge', 5, 'v', 'sway', MID),
    w(13, 'croaker', 1, 'single', 'ground', 140, { mirror: true }),
    w(18, 'dragonfly', 3, 'line', 'dive', MID, { spacing: 160 }),
    w(23, 'skimmer', 4, 'box', 'pulse', MID, { spacing: 190 }),
    w(29, 'rustfall-catcher', 3, 'v', 'sway', MID, { spacing: 150 }),
    ...sp.snipers(35, 'bigcap', 'midge'), // SET PIECE: a Big Cap at each edge, Midges down the middle
    w(44, 'midge', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(50, 'croaker', 2, 'column', 'ground', 600, { spacing: 190 }),
    w(52, 'moth', 3, 'line', 'straight', MID, { spacing: 190 }),

    // --- Checkpoint 1 (58 s): it's raining frogs ---
    ...sp.minefield(61, 'puffcap', { rows: 4 }), // SET PIECE: rows of Puffcaps. Pop a path through
    w(72, 'skimmer', 3, 'v', 'pulse', MID, { spacing: 160 }),
    w(77, 'dragonfly', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(83, 'croaker', 2, 'line', 'ground', MID, { spacing: 320 }),
    w(88, 'rustfall-magpie', 2, 'line', 'straight', MID, { spacing: 300 }),
    // 94: the STAR CATCHER
    w(98, 'skimmer', 2, 'line', 'pulse', MID, { spacing: 300 }),
    w(105, 'midge', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(111, 'bigcap', 1, 'single', 'hover', MID),

    // --- Checkpoint 2 (116 s): deeper ---
    ...sp.rush(119, 'midge', 4), // SET PIECE: midges climb up both sides from behind you
    w(125, 'skimmer', 5, 'arc', 'pulse', MID, { spacing: 130 }),
    w(128, 'bigcap', 1, 'single', 'hover', 220, { mirror: true }),
    w(134, 'dragonfly', 5, 'v', 'dive', MID),
    w(139, 'moth', 5, 'arc', 'straight', MID, { spacing: 120 }),
    w(145, 'croaker', 2, 'column', 'ground', 130, { mirror: true, spacing: 190 }),
    w(149, 'rustfall-catcher', 4, 'box', 'sway', MID, { spacing: 160 }),
    w(155, 'skimmer', 6, 'box', 'pulse', MID, { spacing: 160 }),
    w(161, 'puffcap', 3, 'line', 'sway', MID, { spacing: 210 }),
    w(166, 'midge', 8, 'circle', 'straight', MID, { spacing: 75 }),
  ],
};
