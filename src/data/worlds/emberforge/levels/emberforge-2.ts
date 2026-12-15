/**
 * EMBERFORGE 2: Lava Lane. One of the two paths after Hot Feet.
 *
 * A river of lava with vents all along it. Lots and lots of vents. The robots
 * are daft enough to fly right over them, so let the lava do the work.
 *
 * SECRET: three GOLDEN Mallows wobble through (tags mallow-1/2/3). Scrap all
 * three in one go and the Marshmallow Mine opens on the map.
 */
import type { Level } from '../../../types';
import { MID, g, sp, vent, w } from './helpers';

export const EMBERFORGE_2: Level = {
  id: 'emberforge-2',
  name: 'Lava Lane',
  world: 'emberforge',
  lengthSecs: 174,
  checkpoints: [58, 116],
  scenery: 'emberforge-lane',
  music: 'forge',
  intro: 'A whole lane of lava! The sign says "No Paddling".',
  clearLine: 'The lava did half the work. We should send it a card.',
  story: { before: 'emberforge-2-before', after: 'emberforge-2-after' },
  secrets: [
    {
      id: 'emberforge-2-mallows',
      kind: 'destroyTagged',
      tags: ['mallow-1', 'mallow-2', 'mallow-3'],
      destination: 'emberforge-mine',
      hint: {
        cadet: 'Scrap all 3 marshmallow robots in Lava Lane.',
        ace: 'Three soft ones wander the lane. Leave none untoasted.',
      },
    },
  ],
  tagHints: {
    'mallow-1': 'Is that... a MARSHMALLOW? Get it!',
    'mallow-2': 'Another marshmallow! I am SO hungry!',
    'mallow-3': 'The last marshmallow! For science! And snacks!',
  },
  starCatcher: { at: 94, x: MID },
  flyers: { enemies: ['emberforge-cinder', 'emberforge-bottler'], every: [3.5, 5.5], quietNear: 2 },
  vents: [
    vent(5, 384), vent(13, 250), vent(17, 520), vent(27, 384), vent(35, 200), vent(39, 560), vent(48, 300), vent(51, 470),
    vent(62, 384), vent(69, 220), vent(73, 540), vent(82, 330), vent(86, 450), vent(101, 260), vent(106, 510),
    vent(119, 384), vent(126, 200), vent(129, 570), vent(137, 384), vent(145, 280), vent(149, 490), vent(159, 384),
  ],
  ground: [
    g(3, 'lantern', 620),
    g(20, 'lantern', 140),
    g(31, 'spit-pipe', 620),
    g(44, 'lantern', 620),
    g(55, 'spoon-heap', 140),
    g(66, 'lantern', 630),
    g(77, 'lantern', 140),
    g(90, 'oven-fort', 620),
    g(98, 'lantern', 140),
    g(111, 'spoon-heap', 620),
    g(122, 'lantern', 630),
    g(133, 'spit-pipe', 140),
    g(141, 'lantern', 630),
    g(154, 'lantern', 140),
  ],
  carriers: [{ at: 24, enemy: 'cinder', boost: 'zoom-juice' }, { at: 130, enemy: 'kiln', boost: 'full-blast' }],
  waves: [
    // --- No paddling ---
    w(3, 'cinder', 5, 'v', 'sway', MID),
    w(8, 'bottler', 2, 'line', 'sway', MID, { spacing: 260 }),
    w(14, 'cinder', 6, 'box', 'straight', MID, { spacing: 120 }),
    w(19, 'tongs', 4, 'line', 'dive', MID, { spacing: 140 }),
    w(24, 'cinder', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(28, 'mallow', 1, 'single', 'zigzag', 250, { tag: 'mallow-1' }),
    w(33, 'sparkler', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    ...sp.conveyor(39, 'anvil', 3), // SET PIECE: anvils roll down in pairs, then split
    w(46, 'cinder', 8, 'pincer', 'sway', MID),
    w(52, 'kiln', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (58 s): the lava gets deeper ---
    ...sp.bombingRun(61, 'tongs', 6), // SET PIECE: tongs drop in one by one
    w(68, 'bottler', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(74, 'cinder', 6, 'circle', 'straight', MID, { spacing: 90 }),
    w(79, 'mallow', 1, 'single', 'zigzag', 520, { tag: 'mallow-2' }),
    w(83, 'rustfall-catcher', 3, 'line', 'sway', MID, { spacing: 190 }),
    w(89, 'anvil', 2, 'line', 'straight', MID, { spacing: 340 }),
    // 94: the STAR CATCHER
    w(98, 'cinder', 4, 'line', 'sway', MID, { spacing: 150 }),
    w(105, 'sparkler', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(111, 'tongs', 5, 'v', 'dive', MID),

    // --- Checkpoint 2 (116 s): the last bend ---
    ...sp.snipers(119, 'kiln', 'cinder'), // SET PIECE: a Kiln at each edge, Cinders down the middle
    w(130, 'kiln', 1, 'single', 'hover', MID),
    w(133, 'bottler', 3, 'v', 'sway', MID, { spacing: 160 }),
    w(138, 'mallow', 1, 'single', 'zigzag', MID, { tag: 'mallow-3' }),
    w(143, 'cinder', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(149, 'tongs', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(155, 'rustfall-magpie', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(159, 'sparkler', 4, 'box', 'zigzag', MID, { spacing: 190 }),
    w(166, 'cinder', 8, 'circle', 'straight', MID, { spacing: 80 }),
  ],
};
