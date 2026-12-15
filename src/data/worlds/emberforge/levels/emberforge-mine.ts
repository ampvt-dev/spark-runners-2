/**
 * SECRET LEVEL: the Marshmallow Mine.
 *
 * Opens when you scrap all three golden Mallows in Lava Lane. Deep under the
 * Forge there's a seam of pure marshmallow, and the Mallows dig it up. They
 * would like to be toasted, please. It's a great honor.
 *
 * It breaks the usual rules: it's short, hardly anything shoots, the lava
 * vents are the cooker, and until you clear it every robot drops double scrap.
 */
import type { Level } from '../../../types';
import { MID, g, sp, vent, w } from './helpers';

export const EMBERFORGE_MINE: Level = {
  id: 'emberforge-mine',
  name: 'The Marshmallow Mine',
  world: 'emberforge',
  lengthSecs: 82,
  checkpoints: [41],
  scenery: 'emberforge-mallow',
  music: 'mallow',
  intro: 'A mine! Made of MARSHMALLOW! This is the best day!',
  clearLine: 'I ate eleven. Do not tell the mechanic. I feel amazing.',
  story: { before: 'emberforge-mine-before', after: 'emberforge-mine-after' },
  scrapBonus: 2,
  flyers: { enemies: ['emberforge-mallow', 'emberforge-cinder'], every: [2, 3.5], quietNear: 1 },
  vents: [vent(6, 250), vent(10, 520), vent(18, 384), vent(27, 230), vent(31, 540), vent(45, 384), vent(53, 250), vent(57, 520), vent(67, 384)],
  ground: [
    g(3, 'lantern', 140),
    g(13, 'lantern', 630),
    g(22, 'spoon-heap', 140),
    g(25, 'lantern', 630),
    g(36, 'lantern', 140),
    g(44, 'spoon-heap', 630),
    g(48, 'lantern', 630),
    g(60, 'lantern', 140),
    g(64, 'spoon-heap', 630),
    g(70, 'lantern', 630),
  ],
  carriers: [{ at: 20, enemy: 'mallow', boost: 'zoom-juice' }, { at: 62, enemy: 'kiln', boost: 'full-blast' }],
  waves: [
    w(3, 'mallow', 5, 'v', 'sway', MID, { spacing: 110 }),
    w(8, 'cinder', 6, 'arc', 'sway', MID),
    ...sp.conveyor(13, 'mallow', 4), // SET PIECE: marshmallows roll up out of the mine in pairs
    w(20, 'mallow', 4, 'box', 'zigzag', MID, { spacing: 150 }),
    w(26, 'anvil', 2, 'line', 'straight', MID, { spacing: 280 }),
    w(31, 'mallow', 6, 'circle', 'straight', MID, { spacing: 110 }),
    ...sp.crossfire(36, 'mallow', 3, { spacing: 110 }), // SET PIECE: marshmallows swap sides

    // --- Checkpoint (41 s): the deep, squishy part ---
    w(44, 'cinder', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(49, 'mallow', 5, 'arc', 'sway', MID, { spacing: 120 }),
    w(55, 'bottler', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(62, 'kiln', 1, 'single', 'hover', MID), // the toaster
    w(65, 'mallow', 4, 'line', 'zigzag', MID, { spacing: 150 }),
    w(71, 'mallow', 8, 'circle', 'straight', MID, { spacing: 100 }),
    w(76, 'mallow', 5, 'v', 'sway', MID, { spacing: 110 }),
  ],
};
