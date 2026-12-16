/**
 * THE DARK DRAWER'S BOSS. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   The Dust Bunny: a wind-up toy rabbit, somewhere under nine years of fluff.
 *     He isn't cross. He's looking after somebody, and he thinks we've come to
 *     hoover. His big feet are his WEAK POINTS (he's very ticklish). Then he
 *     HOPS at us, and buttons rain down while the drawer slides about. Then all
 *     the fluff blows off, and he goes round and round with nothing on but a key.
 */
import type { Boss, BossPart } from '../../types';

const BUTTON = 'bosspart-darkdrawer-button';
const EAR = 'bosspart-darkdrawer-ear';

/** Two enormous feet. They stick out of the fluff. */
const FEET: BossPart[] = [
  { id: 'foot-left', sprite: 'bosspart-darkdrawer-foot', x: -100, y: 158, hitRadius: 52, share: 0.18, weakPoint: true, attack: { kind: 'aimed', every: [2.4, 3.2], bulletSpeed: 285 } },
  { id: 'foot-right', sprite: 'bosspart-darkdrawer-foot', x: 100, y: 158, hitRadius: 52, share: 0.18, weakPoint: true, flip: true, attack: { kind: 'aimed', every: [2.4, 3.2], bulletSpeed: 285 } },
];

export const DARKDRAWER_BOSSES: Boss[] = [
  {
    id: 'darkdrawer-dust-bunny',
    name: 'The Dust Bunny',
    hitRadius: 140,
    scrap: 1000,
    intro: 'That hill has FEET! That hill is a RABBIT!',
    music: 'dust-bunny',
    phases: [
      {
        armor: 260,
        sprite: 'boss-darkdrawer-dust-bunny',
        move: { y: 262, range: 150, rate: 0.55 },
        line: 'Tickle his great big feet first! He is SO ticklish!',
        shout: 'SHHH! SOMEBODY IS ASLEEP IN HERE!',
        parts: FEET,
        attacks: [
          { kind: 'spread', every: [1.4, 1.9], bulletSpeed: 265, count: 7, angle: 12 },
          { kind: 'summon', every: [8, 10], enemy: 'darkdrawer-fluff', count: 4, formation: 'arc', path: 'sway' },
          { kind: 'lunge', every: [6, 8], reach: 620, sprite: EAR, from: { x: 70, y: -40 }, say: 'Look out for his ears! They go FLOP!' },
        ],
      },
      {
        armor: 280,
        sprite: 'boss-darkdrawer-dust-bunny-attack',
        move: { y: 262, range: 200, rate: 0.9 },
        gusts: { every: 8, secs: 2.4, push: 165 },
        line: 'Somebody is opening the drawer AGAIN! We are all sliding!',
        shout: 'NO HOOVERING! NO HOOVERING! NO HOOVERING!',
        attacks: [
          { kind: 'charge', every: [7, 9], say: 'He HOPS! Get out from under him!' },
          { kind: 'drop', every: [6, 8], sprite: BUTTON, count: 4, shots: 6, say: 'It is raining buttons! They go POP!' },
          { kind: 'aimed', every: [0.9, 1.2], bulletSpeed: 320, at: [{ x: -90, y: 60 }, { x: 90, y: 60 }] },
        ],
      },
      {
        armor: 300,
        sprite: 'boss-darkdrawer-dust-bunny-damaged',
        move: { y: 250, range: 220, rate: 1.1 },
        line: 'All his fluff came off! He is just a little toy!',
        shout: 'BRRR! IT IS CHILLY! WHERE DID MY FLUFF GO?',
        attacks: [
          { kind: 'spiral', every: [0.13, 0.13], bulletSpeed: 220, arms: 3, turn: 14 },
          { kind: 'charge', every: [8, 10] },
          { kind: 'summon', every: [8, 10], enemy: 'darkdrawer-fluff', count: 5, formation: 'v', path: 'sway' },
        ],
      },
    ],
  },
];
