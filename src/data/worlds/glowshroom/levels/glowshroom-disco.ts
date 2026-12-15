/**
 * SECRET LEVEL: the Glow-Bug Disco.
 *
 * Opens when you grab all three spark keys in Soggy Bottom. The glow-bugs that
 * never got caught are hiding here, and they are having a party about it.
 *
 * It breaks the usual rules: it's short, the robots have mostly come to dance
 * (they fly in circles and boxes), there's a lantern every few seconds, and
 * until you clear it, every robot drops double scrap (scrapBonus).
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const GLOWSHROOM_DISCO: Level = {
  id: 'glowshroom-disco',
  name: 'Glow-Bug Disco',
  world: 'glowshroom',
  lengthSecs: 84,
  checkpoints: [42],
  scenery: 'glowshroom-disco',
  music: 'disco',
  intro: 'A secret disco! Light every lamp on the dance floor!',
  clearLine: 'I did the robot. I am very good at the robot.',
  story: { before: 'glowshroom-disco-before', after: 'glowshroom-disco-after' },
  scrapBonus: 2,
  flyers: { enemies: ['glowshroom-midge', 'rustfall-glint'], every: [2, 3.5], quietNear: 1 },
  ground: [
    g(3, 'lantern', 190),
    g(7, 'lantern', 580),
    g(13, 'lantern', 384),
    g(19, 'lantern', 190),
    g(25, 'lantern', 580),
    g(30, 'soggy-crate', 384),
    g(35, 'lantern', 190),
    g(41, 'lantern', 580),
    g(47, 'lantern', 384),
    g(52, 'soggy-crate', 180),
    g(57, 'lantern', 580),
    g(63, 'lantern', 190),
    g(68, 'soggy-crate', 590),
    g(71, 'lantern', 384),
  ],
  carriers: [{ at: 20, enemy: 'midge', boost: 'zoom-juice' }, { at: 62, enemy: 'bigcap', boost: 'full-blast' }],
  waves: [
    // --- Side A ---
    w(3, 'midge', 8, 'circle', 'straight', MID, { spacing: 80 }), // the ring dance
    w(8, 'moth', 4, 'box', 'straight', MID, { spacing: 150 }),
    w(13, 'rustfall-glint', 3, 'line', 'zigzag', MID, { spacing: 190 }),
    ...sp.conveyor(17, 'puffcap', 3), // SET PIECE: Puffcaps boogie down in pairs, then split
    w(20, 'midge', 6, 'box', 'sway', MID, { spacing: 110 }),
    w(27, 'skimmer', 5, 'v', 'pulse', MID, { spacing: 130 }),
    ...sp.crossfire(32, 'midge', 4), // SET PIECE: midges swap places, left and right
    w(37, 'moth', 5, 'arc', 'straight', MID, { spacing: 120 }),

    // --- Checkpoint (42 s): side B ---
    w(45, 'midge', 8, 'circle', 'sway', MID, { spacing: 80 }),
    w(50, 'rustfall-glint', 4, 'box', 'zigzag', MID, { spacing: 150 }),
    w(55, 'puffcap', 4, 'circle', 'sway', MID, { spacing: 150 }),
    w(62, 'bigcap', 1, 'single', 'hover', 220, { mirror: true }), // the bouncers
    w(66, 'moth', 8, 'circle', 'straight', MID, { spacing: 95 }),
    w(71, 'rustfall-glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(75, 'midge', 10, 'circle', 'straight', MID, { spacing: 75 }),
  ],
};
