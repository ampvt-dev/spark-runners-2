/**
 * CARNIVAL 4: the Big Top. Where both paths meet.
 *
 * Every bulb from the whole fair is piled up in the biggest tent, next to a very
 * large present with a handle on the side. Razzle Dazzle is the world's boss. He
 * has this level's Lost Star.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const CARNIVAL_4: Level = {
  id: 'carnival-4',
  name: 'The Big Top',
  world: 'carnival',
  lengthSecs: 98,
  checkpoints: [47, 97],
  boss: 'carnival-razzle-dazzle',
  scenery: 'carnival-bigtop',
  music: 'carnival',
  intro: 'The Big Top! I brought popcorn. I ate the popcorn.',
  clearLine: 'Again! Again! Wait. No. Not again.',
  story: { before: 'carnival-4-before', after: 'carnival-4-after' },
  flyers: { enemies: ['carnival-balloon', 'carnival-dart'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 590),
    g(15, 'lantern', 180),
    g(24, 'popgun', 170),
    g(35, 'lantern', 590),
    g(49, 'lantern', 180),
    g(58, 'ticket-fort', 180),
    g(69, 'lantern', 590),
    g(77, 'popgun', 590),
    g(80, 'lantern', 180),
  ],
  carriers: [{ at: 32, enemy: 'balloon', boost: 'shimmer-shell' }, { at: 86, enemy: 'strongbot', boost: 'full-blast' }],
  waves: [
    // --- Ladies and gentlebots ---
    w(2, 'balloon', 6, 'arc', 'sway', MID),
    w(7, 'juggler', 2, 'line', 'sway', MID, { spacing: 260 }),
    w(13, 'bumper', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    w(15, 'balloon', 5, 'line', 'straight', MID, { spacing: 110 }),
    ...sp.bombingRun(20, 'dart', 5), // SET PIECE: darts drop in one by one
    w(26, 'pony', 5, 'circle', 'pulse', MID, { spacing: 130 }), // a merry-go-round
    w(32, 'balloon', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(39, 'teacup', 3, 'line', 'zigzag', MID, { spacing: 200 }),

    // --- Checkpoint 1 (47 s): the main event ---
    ...sp.snipers(50, 'strongbot', 'dart', { swoopPath: 'dive' }), // SET PIECE: a Boris at each edge, darts down the middle
    w(58, 'rustfall-catcher', 4, 'box', 'sway', MID, { spacing: 170 }),
    w(64, 'bumper', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(70, 'juggler', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(76, 'dart', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(81, 'balloon', 9, 'v', 'sway', MID, { spacing: 70 }),
    w(86, 'strongbot', 1, 'single', 'hover', MID),

    // --- 98 s: Razzle Dazzle (checkpoint just before him) ---
  ],
};
