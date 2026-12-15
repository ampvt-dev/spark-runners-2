/**
 * RUSTFALL 4: The Prize Machine. Where both paths meet: the old fairground,
 * where a giant claw machine has woken up and started keeping all the prizes.
 * The world's boss: Clawdius. He has this level's Lost Star.
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_4: Level = {
  id: 'rustfall-4',
  name: 'The Prize Machine',
  world: 'rustfall',
  lengthSecs: 88,
  checkpoints: [42, 87],
  boss: 'rustfall-clawdius',
  scenery: 'rustfall-fair',
  music: 'den',
  intro: 'A fairground! Can we win a teddy? No? Robots? Fine.',
  clearLine: 'We WON! First prize: one whole planet with the lights on.',
  story: { before: 'rustfall-4-before', after: 'rustfall-4-after' },
  flyers: { enemies: ['rustfall-swooper', 'rustfall-zapper'], every: [3, 5], quietNear: 2 },
  ground: [
    g(3, 'lantern', 180),
    g(14, 'lantern', 590),
    g(22, 'gun-post', 600),
    g(33, 'lantern', 190),
    g(47, 'lantern', 580),
    g(58, 'scrap-fort', 590),
    g(64, 'lantern', 180),
    g(74, 'gun-post', 190),
    g(76, 'lantern', 590),
  ],
  carriers: [{ at: 31, enemy: 'drone', boost: 'zoom-juice' }, { at: 78, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- The queue ---
    w(2, 'drone', 5, 'v', 'sway', MID),
    w(6, 'swooper', 5, 'v', 'swoop', 200, { mirror: true }),
    w(11, 'catcher', 3, 'line', 'sway', MID, { spacing: 180 }),
    ...sp.bombingRun(15, 'zapper', 5), // SET PIECE: zappers drop in one by one, left to right
    w(20, 'sawbot', 2, 'line', 'zigzag', MID, { spacing: 280 }),
    ...sp.escort(25, 'hauler', 'drone'), // SET PIECE: a Hauler inside a ring of drones
    w(31, 'drone', 8, 'box', 'sway', MID, { spacing: 100 }),
    w(36, 'crawler', 2, 'column', 'ground', 120, { mirror: true, spacing: 200 }),
    w(38, 'zapper', 3, 'line', 'dive', 190, { mirror: true, spacing: 110 }),

    // --- Checkpoint 1 (42 s): roll up, roll up ---
    ...sp.ambush(45, 'swooper', 4), // SET PIECE: swoopers jump out from both sides
    w(50, 'hauler', 1, 'single', 'hover', 210, { mirror: true }),
    w(52, 'magpie', 2, 'line', 'straight', MID, { spacing: 260 }),
    w(56, 'drone', 6, 'pincer', 'sway', MID),
    ...sp.conveyor(60, 'catcher', 3), // SET PIECE: Catchers roll down the middle in pairs, then split
    w(67, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(72, 'zapper', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(75, 'drone', 7, 'arc', 'sway', MID, { spacing: 85 }),
    w(78, 'hauler', 1, 'single', 'hover', MID),

    // --- 88 s: Clawdius (checkpoint just before him) ---
  ],
};
