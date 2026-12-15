/**
 * SECRET LEVEL: Scrapjaw's Snack Bar.
 *
 * Opens when you scrap all three Glint Drones in Lantern Canyon. Spark
 * Runners 1's very first boss went straight, and runs a snack bar now. The
 * robots are after his bolts and buns, and he gets a bit... carried away.
 *
 * It breaks the usual rules: it's short, the robots are mostly harmless, and
 * until you clear it, every robot drops double scrap (scrapBonus).
 * (Its id says "vault" because save codes remember levels by their place.)
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_VAULT: Level = {
  id: 'rustfall-vault',
  name: "Scrapjaw's Snack Bar",
  world: 'rustfall',
  lengthSecs: 62,
  checkpoints: [61],
  boss: 'rustfall-scrapjaw',
  miniBoss: true, // he hasn't got a Lost Star. He checked. Twice. With his mouth
  scenery: 'rustfall-snack-bar',
  music: 'den',
  intro: 'A secret snack bar! Protect the buns!',
  clearLine: 'He says sorry. He also says: want fries with that?',
  story: { before: 'rustfall-vault-before', after: 'rustfall-vault-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'rustfall-swooper'], every: [2, 3.5], quietNear: 1 },
  ground: [
    g(4, 'junk-heap', 160),
    g(18, 'junk-heap', 610),
    g(34, 'junk-heap', 590),
    g(50, 'junk-heap', 160),
  ],
  carriers: [{ at: 29, enemy: 'swooper', boost: 'zoom-juice' }, { at: 47, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    w(2, 'swooper', 5, 'v', 'swoop', MID),
    w(6, 'glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    ...sp.crossfire(11, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(16, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),
    w(18, 'magpie', 2, 'line', 'straight', MID, { spacing: 300 }),
    w(23, 'glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(35, 'drone', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(41, 'glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(47, 'hauler', 1, 'single', 'hover', MID),
    ...sp.conveyor(52, 'swooper', 4), // SET PIECE: swoopers roll down the middle in pairs, then split

    // --- 62 s: Scrapjaw gets the munchies ---
  ],
};
