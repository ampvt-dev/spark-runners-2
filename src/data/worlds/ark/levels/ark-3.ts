/**
 * ARK 3: the Old Gang. One of the two paths after Mind the Step.
 *
 * A NEW KIND OF LEVEL: a BOSS RUSH. The Countess asked everybody you've ever beaten
 * to come and stop you. They came. But you rebuilt them all, and they're not cross
 * any more. They just want a rematch, in the ballroom. And then biscuits.
 *
 * Six bosses, one after another, with a present from each of them in between
 * (src/systems/bossRush.ts).
 */
import type { Level } from '../../../types';
import { MID, clap, g, sp, w } from './helpers';

export const ARK_3: Level = {
  id: 'ark-3',
  name: 'The Old Gang',
  world: 'ark',
  lengthSecs: 66,
  checkpoints: [52],
  boss: 'ark-old-gang',
  miniBoss: true, // (not the world's own boss: that's the Countess)
  scenery: 'ark-ballroom',
  music: 'ark',
  intro: 'A ballroom! I love dancing! Why is the floor shaking?',
  clearLine: 'Good game, everybody! Same time next week?',
  story: { before: 'ark-3-before', after: 'ark-3-after' },
  starCatcher: { at: 30, x: MID },
  flyers: { enemies: ['ark-teacup', 'ark-duster'], every: [4, 6], quietNear: 2 },
  blackouts: [clap(40, 8)],
  ground: [
    g(3, 'lantern', 590),
    g(9, 'lantern', 180),
    g(15, 'lamp-heap', 600),
    g(20, 'lantern', 180),
    g(26, 'candle-cannon', 600),
    g(33, 'lantern', 590),
    g(41, 'lantern', 180),
    g(47, 'lantern', 590),
    g(53, 'lamp-heap', 170),
  ],
  carriers: [{ at: 24, enemy: 'music-box', boost: 'shimmer-shell' }, { at: 48, enemy: 'piano', boost: 'full-blast' }],
  waves: [
    w(4, 'teacup', 6, 'circle', 'straight', MID, { spacing: 95 }), // the teacups are waltzing
    ...sp.crossfire(11, 'duster', 3), // SET PIECE: somebody's dusting the dance floor
    w(18, 'butler', 3, 'v', 'sway', MID, { spacing: 170 }),
    w(24, 'music-box', 4, 'line', 'tick', MID, { spacing: 160 }),
    // 30: the STAR CATCHER
    ...sp.conveyor(36, 'croquet', 4), // SET PIECE: two lines of croquet balls. Indoors!
    w(42, 'jar', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(48, 'piano', 1, 'single', 'hover', MID), // it's playing the music
    // --- Checkpoint (52 s): the doors open ---
    w(56, 'teacup', 8, 'box', 'sway', MID, { spacing: 95 }),
    // 66: CLAWDIUS. And KING CROAK. And OLD SMELTY. And...
  ],
};
