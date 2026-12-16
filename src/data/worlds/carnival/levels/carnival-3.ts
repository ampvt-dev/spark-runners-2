/**
 * CARNIVAL 3: the Bumper Derby. One of the two paths after Step Right Up.
 *
 * Bumper cars, bumper cars, bumper cars. They nearly always come with a crowd of
 * something small, so line them up and BOING! At the end of the track: Big
 * Wheely, a Ferris wheel nobody rides any more.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const CARNIVAL_3: Level = {
  id: 'carnival-3',
  name: 'The Bumper Derby',
  world: 'carnival',
  lengthSecs: 152,
  checkpoints: [50, 102, 151],
  boss: 'carnival-big-wheely',
  miniBoss: true, // he only wanted somebody to ride him
  scenery: 'carnival-derby',
  music: 'carnival',
  intro: 'Bumper cars! The only place crashing is the POINT!',
  clearLine: 'Boing! Boing! Sorry. I cannot stop. Boing!',
  story: { before: 'carnival-3-before', after: 'carnival-3-after' },
  starCatcher: { at: 72, x: MID },
  flyers: { enemies: ['carnival-balloon', 'carnival-bumper'], every: [3.5, 5.5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 590),
    g(13, 'lantern', 180),
    g(21, 'popgun', 180),
    g(33, 'lantern', 590),
    g(42, 'prize-heap', 180),
    g(47, 'lantern', 180),
    g(64, 'lantern', 590),
    g(70, 'ticket-fort', 180),
    g(82, 'lantern', 180),
    g(90, 'popgun', 590),
    g(99, 'lantern', 590),
    g(111, 'lantern', 170),
    g(124, 'prize-heap', 590),
    g(131, 'lantern', 180),
    g(138, 'popgun', 180),
  ],
  carriers: [{ at: 38, enemy: 'balloon', boost: 'zoom-juice' }, { at: 125, enemy: 'strongbot', boost: 'shimmer-shell' }],
  waves: [
    // --- Seat belts on ---
    w(3, 'bumper', 2, 'line', 'straight', MID, { spacing: 240 }),
    w(5, 'balloon', 6, 'line', 'straight', MID, { spacing: 110 }),
    w(11, 'bumper', 3, 'v', 'zigzag', MID, { spacing: 160 }),
    w(17, 'dart', 4, 'line', 'dive', MID, { spacing: 140 }),
    w(23, 'hotdog', 2, 'column', 'ground', 140, { mirror: true, spacing: 200 }),
    ...sp.conveyor(29, 'bumper', 4), // SET PIECE: cars roll down in pairs, then split
    w(38, 'balloon', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(44, 'strongbot', 1, 'single', 'hover', MID),

    // --- Checkpoint 1 (50 s): the fast lane ---
    ...sp.wall(53, 'bumper', 384), // SET PIECE: a wall of bumper cars with one gap. Or just... BOING!
    w(60, 'teacup', 3, 'v', 'zigzag', MID, { spacing: 170 }),
    w(66, 'balloon', 7, 'arc', 'sway', MID, { spacing: 85 }),
    // 72: the STAR CATCHER
    w(77, 'pony', 4, 'line', 'pulse', MID, { spacing: 150 }),
    w(83, 'bumper', 4, 'box', 'sway', MID, { spacing: 200 }),
    w(89, 'juggler', 3, 'v', 'sway', MID, { spacing: 160 }),
    w(96, 'balloon', 9, 'v', 'sway', MID, { spacing: 70 }),

    // --- Checkpoint 2 (102 s): demolition time ---
    ...sp.crossfire(105, 'bumper', 2, { spacing: 150 }), // SET PIECE: cars race across the screen, both ways
    w(112, 'balloon', 8, 'circle', 'straight', MID, { spacing: 85 }),
    w(114, 'bumper', 1, 'single', 'straight', MID), // strike!
    w(119, 'dart', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(125, 'strongbot', 1, 'single', 'hover', MID),
    w(130, 'teacup', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(135, 'bumper', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    w(141, 'balloon', 9, 'arc', 'sway', MID, { spacing: 70 }),

    // --- 152 s: Big Wheely (checkpoint just before him) ---
  ],
};
