/**
 * GLOWSHROOM BOG'S BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   Mothilda (mini-boss, the Moth Parade): a very big, very gentle moth robot.
 *     Her wings blow you about, and a flap of glittery dust SWEEPS down the screen.
 *   King Croak (the world's boss): a giant robot frog whose belly is a glass jar
 *     full of stolen glow-bugs. Two buckles hold the lid on: they're WEAK POINTS.
 *     He flicks his tongue at you (a LUNGE), DROPS tadpole pods, and at the end
 *     he does a belly flop (a CHARGE).
 */
import type { Boss, BossPart } from '../../types';

/** Mothilda's wing dust: glittery green-gold. */
const WING_DUST = 0xc8e86a;

const TONGUE = 'bosspart-glowshroom-croak-tongue';
const TADPOLE = 'bosspart-glowshroom-croak-tadpole';

/** The buckles on King Croak's belly jar. Weak points: they guard his middle. */
const BUCKLES: BossPart[] = [
  { id: 'buckle-left', sprite: 'bosspart-glowshroom-croak-buckle', x: -78, y: 114, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'buckle-right', sprite: 'bosspart-glowshroom-croak-buckle', x: 78, y: 114, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

export const GLOWSHROOM_BOSSES: Boss[] = [
  {
    id: 'glowshroom-mothilda',
    name: 'Mothilda',
    music: 'mini',
    hitRadius: 92,
    scrap: 260,
    intro: 'A moth as big as a bus! And she likes our headlight!',
    phases: [
      {
        armor: 125,
        sprite: 'miniboss-glowshroom-mothilda',
        move: { y: 190, range: 210, rate: 0.55 },
        pull: -45, // her wings blow you away
        line: 'Her wings push us about. Fly into the wind!',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 240, count: 4, angle: 18 },
          { kind: 'summon', every: [8, 10], enemy: 'glowshroom-moth', count: 3, formation: 'v', path: 'straight' },
          { kind: 'sweep', every: [7, 9], gap: 220, color: WING_DUST, say: 'Glitter dust! Pretty, but OUCH. Find the gap!' },
        ],
      },
      {
        armor: 145,
        sprite: 'miniboss-glowshroom-mothilda',
        move: { y: 210, range: 250, rate: 0.8 },
        pull: -70,
        line: "She's dancing now! Dance faster!",
        attacks: [
          { kind: 'spiral', every: [0.2, 0.2], bulletSpeed: 190, arms: 2, turn: 19 },
          { kind: 'aimed', every: [1.3, 1.8], bulletSpeed: 290, at: [{ x: -80, y: 40 }, { x: 80, y: 40 }] },
          { kind: 'sweep', every: [6, 7.5], gap: 200, color: WING_DUST },
        ],
      },
    ],
  },
  {
    id: 'glowshroom-king-croak',
    name: 'King Croak',
    hitRadius: 150,
    scrap: 520,
    intro: 'A giant frog! With a jar for a tummy! Why?!',
    music: 'croak',
    phases: [
      {
        armor: 250,
        sprite: 'boss-glowshroom-king-croak',
        move: { y: 190, range: 140, rate: 0.45 },
        line: 'Two buckles hold his jar shut! Shoot those first!',
        parts: BUCKLES,
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 245, count: 5, angle: 15, at: [{ x: 0, y: 130 }] },
          { kind: 'summon', every: [8, 10], enemy: 'glowshroom-midge', count: 4, formation: 'arc', path: 'sway' },
          // Signature move: SLURP! His tongue shoots out, then rolls back in
          { kind: 'lunge', every: [5, 7], reach: 600, sprite: TONGUE, from: { x: 0, y: 70 }, say: 'TONGUE! We are NOT a fly! Dodge sideways!' },
        ],
      },
      {
        armor: 280,
        sprite: 'boss-glowshroom-king-croak-attack',
        move: { y: 210, range: 190, rate: 0.65 },
        line: 'The lid is loose! Aim for his big glowing tummy!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 200, count: 14 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 300, at: [{ x: -110, y: 100 }, { x: 110, y: 100 }] },
          { kind: 'drop', every: [6, 8], sprite: TADPOLE, count: 2, shots: 7, say: 'Tadpole pods! They pop, so keep back!' },
        ],
      },
      {
        armor: 315,
        sprite: 'boss-glowshroom-king-croak-damaged',
        move: { y: 190, range: 220, rate: 0.85 },
        line: 'The glow-bugs are getting out! Keep going!',
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 200, arms: 3, turn: -17 },
          { kind: 'lunge', every: [4.5, 6], reach: 640, sprite: TONGUE, from: { x: 0, y: 70 } },
          // BELLY FLOP! The whole frog comes down
          { kind: 'charge', every: [8, 10], say: 'BELLY FLOP! Get out from under him!' },
          { kind: 'drop', every: [7, 9], sprite: TADPOLE, count: 3, shots: 6 },
        ],
      },
    ],
  },
];
