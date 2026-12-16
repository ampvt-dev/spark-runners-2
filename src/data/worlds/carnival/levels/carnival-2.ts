/**
 * CARNIVAL 2: the Star Parade. One of the two paths after Step Right Up.
 *
 * AN ESCORT LEVEL: Twinkle, the littlest star, floats along in the parade. Half
 * the robots would rather shoot at her than at you. Keep her shining and she
 * pays you back with scrap. If her light runs out she just has a nap.
 * (How she works: src/systems/escort.ts.)
 *
 * SECRET: two wonky mirrors stand at the edges of the street. Fly through both
 * in one go and the Hall of Mirrors opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const CARNIVAL_2: Level = {
  id: 'carnival-2',
  name: 'The Star Parade',
  world: 'carnival',
  lengthSecs: 172,
  checkpoints: [57, 115],
  scenery: 'carnival-parade',
  music: 'parade',
  intro: "That's Twinkle! Keep the robots off her light!",
  clearLine: 'She says you are her favorite pilot. I am second.',
  story: { before: 'carnival-2-before', after: 'carnival-2-after' },
  escort: true,
  secrets: [
    {
      id: 'carnival-2-mirrors',
      kind: 'flyThrough',
      tags: ['mirror-1', 'mirror-2'],
      spots: [
        { tag: 'mirror-1', at: 46, x: 80, art: 'prop-carnival-mirror' },
        { tag: 'mirror-2', at: 125, x: 690, art: 'prop-carnival-mirror' },
      ],
      destination: 'carnival-mirrors',
      hint: {
        cadet: 'Fly through both glowing mirrors in the Star Parade.',
        ace: 'Two wonky pilots wave from the edges. Go and meet them.',
      },
    },
  ],
  tagHints: {
    'mirror-1': 'A wonky mirror at the edge! It looks... wobbly. Fly in!',
    'mirror-2': 'The other mirror! Quick, through the looking glass!',
  },
  starCatcher: { at: 93, x: MID },
  flyers: { enemies: ['carnival-balloon', 'carnival-dart'], every: [4, 6], quietNear: 2 },
  ground: [
    g(3, 'lantern', 590),
    g(16, 'lantern', 180),
    g(28, 'prize-heap', 590),
    g(40, 'lantern', 590),
    g(54, 'popgun', 180),
    g(66, 'lantern', 180),
    g(78, 'lantern', 590),
    g(88, 'ticket-fort', 180),
    g(101, 'lantern', 590),
    g(112, 'prize-heap', 180),
    g(122, 'lantern', 180),
    g(136, 'popgun', 590),
    g(146, 'lantern', 590),
    g(155, 'lantern', 180),
  ],
  carriers: [{ at: 24, enemy: 'balloon', boost: 'zoom-juice' }, { at: 131, enemy: 'strongbot', boost: 'full-blast' }],
  waves: [
    // --- The band strikes up ---
    w(4, 'balloon', 5, 'v', 'sway', MID),
    w(10, 'dart', 3, 'line', 'dive', MID, { spacing: 170 }),
    w(16, 'pony', 4, 'line', 'pulse', MID, { spacing: 150 }), // the parade ponies
    w(24, 'balloon', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(30, 'juggler', 2, 'line', 'sway', MID, { spacing: 240 }),
    ...sp.ambush(36, 'balloon', 4), // SET PIECE: balloons float in from both sides
    w(43, 'bumper', 2, 'line', 'zigzag', MID, { spacing: 300 }),
    w(49, 'strongbot', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (57 s): the big floats ---
    ...sp.bombingRun(60, 'dart', 6), // SET PIECE: darts drop in one by one
    w(67, 'teacup', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(73, 'balloon', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(79, 'pony', 5, 'v', 'pulse', MID, { spacing: 120 }),
    w(85, 'rustfall-catcher', 3, 'line', 'sway', MID, { spacing: 190 }),
    // 93: the STAR CATCHER
    w(97, 'balloon', 5, 'line', 'sway', MID, { spacing: 120 }),
    ...sp.crossfire(103, 'dart', 3, { spacing: 110 }), // SET PIECE: darts criss-cross the street
    w(109, 'juggler', 2, 'line', 'sway', MID, { spacing: 300 }),

    // --- Checkpoint 2 (115 s): nearly home ---
    w(118, 'bumper', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(124, 'balloon', 8, 'circle', 'straight', MID, { spacing: 80 }),
    w(131, 'strongbot', 1, 'single', 'hover', MID),
    w(136, 'pony', 4, 'box', 'pulse', MID, { spacing: 170 }),
    w(142, 'dart', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(148, 'teacup', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(154, 'juggler', 3, 'line', 'sway', MID, { spacing: 200 }),
    w(162, 'balloon', 9, 'v', 'sway', MID, { spacing: 70 }),
  ],
};
