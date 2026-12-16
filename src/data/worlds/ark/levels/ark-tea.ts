/**
 * SECRET LEVEL: the Magpies' Tea Party.
 *
 * Opens when you grab the three gold keys in the Night Run. All the Magpie Bots
 * who built the Ark are having their tea. They've got nine hundred biscuits, and
 * they're not sharing. (They will be.)
 *
 * It breaks the usual rules: it's short, and until you clear it every robot drops
 * double scrap.
 */
import type { Level } from '../../../types';
import { MID, clap, g, sp, w } from './helpers';

export const ARK_TEA: Level = {
  id: 'ark-tea',
  name: "The Magpies' Tea Party",
  world: 'ark',
  lengthSecs: 88,
  checkpoints: [44],
  scenery: 'ark-tearoom',
  music: 'tea-party',
  intro: 'A tea party! And nobody invited ME? How RUDE!',
  clearLine: 'Nine hundred biscuits! I saved you one. It is broken.',
  story: { before: 'ark-tea-before', after: 'ark-tea-after' },
  scrapBonus: 2,
  flyers: { enemies: ['ark-biscuit', 'ark-teacup'], every: [2, 3.5], quietNear: 1 },
  blackouts: [clap(63, 6)], // (they thought it was somebody's birthday)
  ground: [
    g(3, 'lantern', 590),
    g(10, 'lantern', 180),
    g(17, 'lamp-heap', 590),
    g(24, 'lantern', 160),
    g(32, 'lantern', 590),
    g(40, 'lamp-heap', 180),
    g(48, 'lantern', 590),
    g(57, 'lantern', 180),
    g(64, 'lantern', 590),
    g(70, 'lamp-heap', 180),
  ],
  carriers: [{ at: 19, enemy: 'biscuit', boost: 'zoom-juice' }, { at: 60, enemy: 'piano', boost: 'full-blast' }],
  waves: [
    ...sp.conveyor(3, 'biscuit', 4), // SET PIECE: two lines of biscuits, straight from the oven
    w(13, 'teacup', 6, 'arc', 'sway', MID, { spacing: 105 }),
    w(19, 'biscuit', 7, 'v', 'sway', MID, { spacing: 90 }),
    w(26, 'rustfall-magpie', 4, 'line', 'sway', MID, { spacing: 160 }),
    ...sp.rush(33, 'biscuit', 4), // SET PIECE: biscuits coming UP. Somebody dunked too deep
    w(39, 'music-box', 3, 'line', 'tick', MID, { spacing: 190 }),

    // --- Checkpoint (44 s): more tea? ---
    ...sp.bombingRun(47, 'biscuit', 6), // SET PIECE: biscuits, one at a time (that's good manners)
    w(55, 'teacup', 8, 'circle', 'straight', MID, { spacing: 100 }),
    w(60, 'piano', 1, 'single', 'hover', MID),
    w(68, 'rustfall-magpie', 5, 'arc', 'sway', MID, { spacing: 125 }),
    w(74, 'biscuit', 9, 'box', 'sway', MID, { spacing: 90 }),
    w(82, 'biscuit', 1, 'single', 'sway', MID), // the last one. Nobody wants to be rude and take it
  ],
};
