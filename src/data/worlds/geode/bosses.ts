/**
 * THE GEODE MINES' BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   The 3:15 (mini-boss, the Mine Cart): a steam train that has never once been on
 *     time. Two LAMPS light its way (WEAK POINTS). Its coupling hook JABS (a LUNGE),
 *     it DROPS hot coal, and it comes straight down the track (a CHARGE).
 *   The Big Digger (the world's boss): a giant robot mole who can't see the problem,
 *     because he can't see anything. His glasses are on his head. Two DRILL PAWS
 *     guard him (WEAK POINTS). Then he digs up CRYSTAL PILLARS (BossPhase.digs):
 *     hide behind them! Plus a nose that JABS, rocks, and a head-lamp SWEEP.
 */
import type { Boss, BossPart } from '../../types';

/** Lamp light: warm gold. */
const LAMPLIGHT = 0xffdf9a;

const COAL = 'bosspart-geode-coal';
const HOOK = 'bosspart-geode-train-hook';
const NOSE = 'bosspart-geode-digger-nose';
const ROCK = 'bosspart-geode-rock';

/** The train's two big headlamps. */
const LAMPS: BossPart[] = [
  { id: 'lamp-left', sprite: 'bosspart-geode-train-lamp', x: -108, y: -10, hitRadius: 42, share: 0.17, weakPoint: true },
  { id: 'lamp-right', sprite: 'bosspart-geode-train-lamp', x: 108, y: -10, hitRadius: 42, share: 0.17, weakPoint: true, flip: true },
];

/** The Digger's two drill paws. */
const PAWS: BossPart[] = [
  { id: 'paw-left', sprite: 'bosspart-geode-digger-paw', x: -188, y: 56, hitRadius: 48, share: 0.15, weakPoint: true, attack: { kind: 'aimed', every: [2.5, 3.4], bulletSpeed: 285 } },
  { id: 'paw-right', sprite: 'bosspart-geode-digger-paw', x: 188, y: 56, hitRadius: 48, share: 0.15, weakPoint: true, flip: true, attack: { kind: 'aimed', every: [2.5, 3.4], bulletSpeed: 285 } },
];

export const GEODE_BOSSES: Boss[] = [
  {
    id: 'geode-three-fifteen',
    name: 'The 3:15',
    hitRadius: 82,
    scrap: 470,
    intro: 'A train! On OUR track! It is very late and very cross!',
    phases: [
      {
        armor: 235,
        sprite: 'miniboss-geode-train',
        move: { y: 216, range: 180, rate: 0.75 },
        line: 'Pop its lamps first! Then it cannot see us!',
        parts: LAMPS,
        attacks: [
          { kind: 'spread', every: [1.5, 2.0], bulletSpeed: 270, count: 6, angle: 14 },
          { kind: 'drop', every: [5.5, 7.5], sprite: COAL, count: 3, shots: 6, say: 'Hot coal! Do not catch it! I tried!' },
          { kind: 'summon', every: [9, 11], enemy: 'geode-bat', count: 4, formation: 'arc', path: 'sway' },
        ],
      },
      {
        armor: 255,
        sprite: 'miniboss-geode-train',
        move: { y: 226, range: 220, rate: 1.0 },
        line: 'All steam and no lamps! Choo choo, you big kettle!',
        attacks: [
          { kind: 'aimed', every: [0.8, 1.1], bulletSpeed: 325, at: [{ x: -90, y: 30 }, { x: 90, y: 30 }] },
          { kind: 'charge', every: [6.5, 8.5], say: 'It is coming down the track! Get off the track!' },
          { kind: 'lunge', every: [5, 7], reach: 560, sprite: HOOK, from: { x: 0, y: 60 }, say: 'A hook! It wants to take us to the seaside!' },
          { kind: 'drop', every: [7, 9], sprite: COAL, count: 3, shots: 6 },
        ],
      },
    ],
  },
  {
    id: 'geode-big-digger',
    name: 'The Big Digger',
    hitRadius: 140,
    scrap: 900,
    intro: 'A giant mole! HELLO! I do not think he can see us!',
    music: 'big-digger',
    phases: [
      {
        armor: 290,
        sprite: 'boss-geode-big-digger',
        move: { y: 262, range: 120, rate: 0.5 },
        line: 'Those drill paws are tough! Crack them both first!',
        parts: PAWS,
        attacks: [
          { kind: 'spread', every: [1.5, 2.0], bulletSpeed: 265, count: 7, angle: 12 },
          { kind: 'summon', every: [9, 11], enemy: 'geode-pogo', count: 3, formation: 'line', path: 'tick' },
          { kind: 'lunge', every: [5.5, 7.5], reach: 600, sprite: NOSE, from: { x: 0, y: 70 }, say: 'Mind his nose! It is a DRILL nose!' },
        ],
      },
      {
        armor: 330,
        sprite: 'boss-geode-big-digger-attack',
        move: { y: 262, range: 160, rate: 0.7 },
        digs: { every: 5.5, xs: [210, 570, 384] },
        line: 'He is digging up crystals! Quick, hide behind one!',
        attacks: [
          { kind: 'ring', every: [1.8, 2.4], bulletSpeed: 220, count: 18 },
          { kind: 'aimed', every: [0.8, 1.1], bulletSpeed: 325, at: [{ x: -120, y: 70 }, { x: 120, y: 70 }] },
          { kind: 'sweep', every: [8, 10], gap: 205, color: LAMPLIGHT, say: 'He switched his head-lamp on! Get in the gap!' },
        ],
      },
      {
        armor: 370,
        sprite: 'boss-geode-big-digger-damaged',
        move: { y: 262, range: 190, rate: 0.95 },
        digs: { every: 5, xs: [570, 210, 480, 300] },
        line: 'His glasses are on his HEAD! Nobody tell him! Finish this!',
        attacks: [
          { kind: 'spiral', every: [0.13, 0.13], bulletSpeed: 215, arms: 3, turn: 15 },
          { kind: 'drop', every: [6, 8], sprite: ROCK, count: 4, shots: 6, say: 'Falling rocks! The sign was RIGHT!' },
          { kind: 'lunge', every: [5, 6.5], reach: 640, sprite: NOSE, from: { x: 0, y: 70 } },
          { kind: 'charge', every: [9, 11], say: 'He is looking for the door! WE ARE NOT THE DOOR!' },
        ],
      },
    ],
  },
];
