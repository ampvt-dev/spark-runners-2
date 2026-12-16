/**
 * SECRET LEVEL: the Sock Seam.
 *
 * Opens when you grab the three keys in Echo Cavern. Have you ever lost one sock?
 * It's here. They're ALL here, packed into the rock like gold. And one of them,
 * Lefty, remembers a very small night-light.
 *
 * It breaks the usual rules: it's short, and until you clear it every robot drops
 * double scrap.
 */
import type { Level } from '../../../types';
import { MID, c, g, sp, w } from './helpers';

export const GEODE_SOCKS: Level = {
  id: 'geode-socks',
  name: 'The Sock Seam',
  world: 'geode',
  lengthSecs: 86,
  checkpoints: [43],
  scenery: 'geode-seam',
  music: 'sock-seam',
  intro: 'Nine million socks! And not one single pair!',
  clearLine: 'I found my sock! I do not have feet, but still!',
  story: { before: 'geode-socks-before', after: 'geode-socks-after' },
  scrapBonus: 2,
  flyers: { enemies: ['geode-sock'], every: [2, 3.5], quietNear: 1 },
  pillars: [c(13, MID), c(21, 260), c(27, 510), c(36, MID), c(52, 230), c(52, 540), c(61, MID, 60), c(67, 270)],
  ground: [
    g(3, 'lantern', 590),
    g(10, 'lantern', 180),
    g(17, 'ore-heap', 590),
    g(24, 'lantern', 160),
    g(32, 'lantern', 590),
    g(40, 'ore-heap', 180),
    g(48, 'lantern', 590),
    g(57, 'lantern', 180),
    g(64, 'ore-heap', 590),
    g(70, 'lantern', 590),
  ],
  carriers: [{ at: 19, enemy: 'sock', boost: 'zoom-juice' }, { at: 60, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    ...sp.conveyor(3, 'sock', 4), // SET PIECE: socks in two lines, nearly pairs, but not quite
    w(13, 'sock', 5, 'arc', 'pulse', MID, { spacing: 120 }),
    w(19, 'sock', 7, 'v', 'sway', MID, { spacing: 90 }),
    w(26, 'pogo', 3, 'line', 'tick', MID, { spacing: 190 }),
    ...sp.rush(33, 'sock', 4), // SET PIECE: socks coming UP. Somebody's doing the washing
    w(38, 'bat', 4, 'line', 'sway', MID, { spacing: 140 }),

    // --- Checkpoint (43 s): spin cycle ---
    ...sp.bombingRun(46, 'sock', 6), // SET PIECE: one sock at a time, like they get lost
    w(55, 'sock', 8, 'circle', 'straight', MID, { spacing: 100 }),
    w(60, 'hauler', 1, 'single', 'hover', MID),
    w(67, 'beetle', 4, 'v', 'zigzag', MID, { spacing: 130 }),
    w(73, 'sock', 8, 'box', 'sway', MID, { spacing: 95 }),
    w(80, 'sock', 1, 'single', 'sway', MID), // the odd one out
  ],
};
