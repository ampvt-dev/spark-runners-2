/**
 * EMBER FORGE'S BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   Huff and Puff (mini-boss, the Bottle Works): two giant bellows bolted
 *     together. First Huff BLOWS you away, then Puff SUCKS you in. They never
 *     agree on anything. Hot air SWEEPS down, and they cough up coals (DROP).
 *   Old Smelty (the world's boss): a walking furnace. The two taps on his tank are
 *     WEAK POINTS. He swings his ladle on a chain (a LUNGE), DROPS bottles of
 *     lava glow, and STOMPS (a CHARGE) when he's really cross.
 */
import type { Boss, BossPart } from '../../types';

/** Hot air: orange. */
const HOT_AIR = 0xff9a4a;

const COAL = 'bosspart-emberforge-coal';
const LADLE = 'bosspart-emberforge-smelty-ladle';
const BOTTLE = 'bosspart-emberforge-smelty-bottle';

/** The taps on Old Smelty's tank. Weak points: they guard his middle. */
const TAPS: BossPart[] = [
  { id: 'tap-left', sprite: 'bosspart-emberforge-smelty-tap', x: -84, y: 112, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'tap-right', sprite: 'bosspart-emberforge-smelty-tap', x: 84, y: 112, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

export const EMBERFORGE_BOSSES: Boss[] = [
  {
    id: 'emberforge-huff-and-puff',
    name: 'Huff and Puff',
    music: 'mini',
    hitRadius: 94,
    scrap: 320,
    intro: 'Giant bellows! One blows and one sucks. Rude, both ways.',
    phases: [
      {
        armor: 150,
        sprite: 'miniboss-emberforge-huff-and-puff',
        move: { y: 185, range: 200, rate: 0.6 },
        pull: -60, // Huff's turn: he blows you away
        line: "That's Huff! He blows us away. Lean into it!",
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 250, count: 5, angle: 15 },
          { kind: 'sweep', every: [7, 9], gap: 215, color: HOT_AIR, say: 'Hot air coming down! Fly into the gap!' },
          { kind: 'summon', every: [9, 11], enemy: 'emberforge-cinder', count: 4, formation: 'arc', path: 'sway' },
        ],
      },
      {
        armor: 170,
        sprite: 'miniboss-emberforge-huff-and-puff',
        move: { y: 205, range: 230, rate: 0.8 },
        pull: 65, // Puff's turn: he sucks you in
        line: "Now it's Puff! He sucks us IN. Fly away!",
        attacks: [
          { kind: 'ring', every: [2.3, 2.9], bulletSpeed: 205, count: 12 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 300, at: [{ x: -80, y: 50 }, { x: 80, y: 50 }] },
          { kind: 'sweep', every: [6.5, 8], gap: 200, color: HOT_AIR },
          { kind: 'drop', every: [7, 9], sprite: COAL, count: 2, shots: 6, say: 'They coughed up coals! Those pop, so keep back!' },
        ],
      },
    ],
  },
  {
    id: 'emberforge-old-smelty',
    name: 'Old Smelty',
    hitRadius: 150,
    scrap: 640,
    intro: 'A furnace with LEGS! Who gave the furnace legs?!',
    music: 'smelty',
    phases: [
      {
        armor: 265,
        sprite: 'boss-emberforge-old-smelty',
        move: { y: 226, range: 140, rate: 0.45 },
        line: 'Two taps feed his tank! Shoot those off first!',
        parts: TAPS,
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 255, count: 6, angle: 13, at: [{ x: 0, y: 130 }] },
          { kind: 'summon', every: [8, 10], enemy: 'emberforge-bottler', count: 2, formation: 'line', path: 'sway' },
          // Signature move: he swings his big soup ladle on its chain
          { kind: 'lunge', every: [5, 7], reach: 600, sprite: LADLE, from: { x: 0, y: 80 }, say: 'Ladle! He wants to SERVE us! Dodge sideways!' },
        ],
      },
      {
        armor: 295,
        sprite: 'boss-emberforge-old-smelty-attack',
        move: { y: 236, range: 190, rate: 0.65 },
        line: 'His oven door is open! Aim for the fire!',
        attacks: [
          { kind: 'ring', every: [2.1, 2.7], bulletSpeed: 205, count: 16 },
          { kind: 'aimed', every: [0.9, 1.2], bulletSpeed: 305, at: [{ x: -120, y: 90 }, { x: 120, y: 90 }] },
          { kind: 'drop', every: [6, 8], sprite: BOTTLE, count: 2, shots: 8, say: 'Bottled lava! The corks pop! Keep back!' },
        ],
      },
      {
        armor: 330,
        sprite: 'boss-emberforge-old-smelty-damaged',
        move: { y: 226, range: 220, rate: 0.85 },
        line: "He's running out of puff! One more push!",
        attacks: [
          { kind: 'spiral', every: [0.14, 0.14], bulletSpeed: 205, arms: 3, turn: 16 },
          // STOMP! Down he comes, then he climbs back up, very out of breath
          { kind: 'charge', every: [8, 10], say: 'He is going to STOMP! Get out from under!' },
          { kind: 'lunge', every: [4.5, 6], reach: 640, sprite: LADLE, from: { x: 0, y: 80 } },
          { kind: 'drop', every: [7, 9], sprite: BOTTLE, count: 3, shots: 6 },
        ],
      },
    ],
  },
];
