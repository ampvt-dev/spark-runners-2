/**
 * SECRET LEVEL: the Hall of Mirrors.
 *
 * Opens when you fly through both wonky mirrors in the Star Parade. Everything in
 * here is the wrong way round: the floor scrolls UP, and robots sneak up from
 * BEHIND you. Nearly every wave has a mirror copy. Of course it does.
 *
 * It breaks the usual rules: it's short, hardly anything shoots, and until you
 * clear it every robot drops double scrap.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const CARNIVAL_MIRRORS: Level = {
  id: 'carnival-mirrors',
  name: 'The Hall of Mirrors',
  world: 'carnival',
  lengthSecs: 84,
  checkpoints: [42],
  scenery: 'carnival-mirrors',
  music: 'mirrors',
  intro: 'Everything is backwards! !sdrawkcab si gnihtyrevE',
  clearLine: 'I waved at myself. I waved back. What a nice droid.',
  story: { before: 'carnival-mirrors-before', after: 'carnival-mirrors-after' },
  scrapBonus: 2,
  flyers: { enemies: ['carnival-wobbly', 'carnival-balloon'], every: [2, 3.5], quietNear: 1 },
  ground: [
    g(3, 'lantern', 180),
    g(9, 'lantern', 590),
    g(17, 'prize-heap', 180),
    g(22, 'lantern', 590),
    g(33, 'lantern', 180),
    g(40, 'prize-heap', 590),
    g(47, 'lantern', 590),
    g(56, 'lantern', 180),
    g(63, 'prize-heap', 180),
    g(68, 'lantern', 590),
  ],
  carriers: [{ at: 19, enemy: 'wobbly', boost: 'zoom-juice' }, { at: 61, enemy: 'strongbot', boost: 'full-blast' }],
  waves: [
    w(3, 'wobbly', 3, 'v', 'sway', 220, { mirror: true, spacing: 90 }),
    w(8, 'balloon', 4, 'arc', 'sway', 210, { mirror: true, spacing: 80 }),
    ...sp.rush(13, 'wobbly', 3), // SET PIECE: they climb up from behind you!
    w(19, 'wobbly', 4, 'box', 'zigzag', MID, { spacing: 150 }),
    w(25, 'bumper', 1, 'single', 'sway', 220, { mirror: true }),
    w(30, 'teacup', 1, 'single', 'zigzag', 230, { mirror: true }),
    ...sp.crossfire(35, 'wobbly', 3, { spacing: 110 }), // SET PIECE: wobblies swap sides

    // --- Checkpoint (42 s): deeper in ---
    ...sp.rush(45, 'balloon', 4), // SET PIECE: balloons floating UP. Well, they would
    w(51, 'wobbly', 3, 'arc', 'sway', 210, { mirror: true, spacing: 90 }),
    w(56, 'pony', 2, 'line', 'pulse', 220, { mirror: true, spacing: 130 }),
    w(61, 'strongbot', 1, 'single', 'hover', MID), // he thinks his reflection is stronger
    w(66, 'wobbly', 8, 'circle', 'straight', MID, { spacing: 100 }),
    w(72, 'bumper', 2, 'line', 'zigzag', MID, { spacing: 260 }),
    w(77, 'wobbly', 4, 'v', 'sway', 220, { mirror: true, spacing: 80 }),
  ],
};
