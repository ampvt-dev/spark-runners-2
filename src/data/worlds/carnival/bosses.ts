/**
 * CARNIVAL COMET'S BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   Big Wheely (mini-boss, the Bumper Derby): a Ferris wheel. Its cabins ride
 *     ROUND AND ROUND its face. First they guard it (WEAK POINTS), then they
 *     shoot. It DROPS balloons, and when it's cross it ROLLS at you (a CHARGE).
 *   Razzle Dazzle (the world's boss): a giant jack-in-the-box. Two LATCHES keep
 *     the lid shut (WEAK POINTS). Then POP! He punches with a boxing glove on a
 *     spring (a LUNGE), juggles (parts that orbit), and turns the spotlights on
 *     you (a SWEEP).
 */
import type { Boss, BossPart } from '../../types';

/** A spotlight: warm gold. */
const SPOTLIGHT = 0xffe38a;

const CABIN = 'bosspart-carnival-cabin';
const BALLOON = 'bosspart-carnival-balloon-bomb';
const GLOVE = 'bosspart-carnival-razzle-glove';
const BALL = 'bosspart-carnival-razzle-ball';

/** `count` parts in a ring round the boss, riding round at `speed` degrees a second. */
function ring(count: number, out: number, speed: number, part: Omit<BossPart, 'id' | 'x' | 'y' | 'orbit'>, name: string): BossPart[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return { ...part, id: `${name}-${i + 1}`, x: Math.round(Math.sin(angle) * out), y: Math.round(Math.cos(angle) * out), orbit: speed };
  });
}

/** Razzle Dazzle's box: the two brass latches that hold the lid down. */
const LATCHES: BossPart[] = [
  { id: 'latch-left', sprite: 'bosspart-carnival-razzle-latch', x: -92, y: 112, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'latch-right', sprite: 'bosspart-carnival-razzle-latch', x: 92, y: 112, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

export const CARNIVAL_BOSSES: Boss[] = [
  {
    id: 'carnival-big-wheely',
    name: 'Big Wheely',
    hitRadius: 78,
    scrap: 350,
    intro: 'A Ferris wheel! And it looks very, very cross!',
    phases: [
      {
        armor: 160,
        sprite: 'miniboss-carnival-big-wheely',
        move: { y: 226, range: 130, rate: 0.5 },
        spinner: { sprite: 'miniboss-carnival-big-wheely-wheel', speed: 34 },
        line: 'Pop the four cabins first! They come round to you!',
        parts: ring(4, 160, 34, { sprite: CABIN, hitRadius: 36, share: 0.1, weakPoint: true }, 'cabin'),
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 255, count: 5, angle: 15 },
          { kind: 'summon', every: [8, 10], enemy: 'carnival-balloon', count: 4, formation: 'arc', path: 'sway' },
          { kind: 'drop', every: [6, 8], sprite: BALLOON, count: 2, shots: 6, say: 'Balloons! They go POP! Keep back!' },
        ],
      },
      {
        armor: 180,
        sprite: 'miniboss-carnival-big-wheely',
        move: { y: 236, range: 160, rate: 0.75 },
        spinner: { sprite: 'miniboss-carnival-big-wheely-wheel', speed: -62 },
        line: 'Now it spins the other way! And the cabins shoot!',
        parts: ring(6, 160, -62, { sprite: CABIN, hitRadius: 36, share: 0.06, attack: { kind: 'aimed', every: [3.2, 4.6], bulletSpeed: 280 } }, 'cabin'),
        attacks: [
          { kind: 'ring', every: [2.6, 3.2], bulletSpeed: 205, count: 12 },
          { kind: 'charge', every: [7, 9], say: "It's going to ROLL at us! Get out of the way!" },
          { kind: 'drop', every: [7, 9], sprite: BALLOON, count: 3, shots: 6 },
        ],
      },
    ],
  },
  {
    id: 'carnival-razzle-dazzle',
    name: 'Razzle Dazzle',
    hitRadius: 148,
    scrap: 700,
    intro: 'What a lovely big present! Why is it... ticking?',
    music: 'razzle',
    phases: [
      {
        armor: 280,
        sprite: 'boss-carnival-razzle-dazzle',
        move: { y: 250, range: 140, rate: 0.5 },
        line: 'Two latches on the box! Shoot those off first!',
        parts: LATCHES,
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 258, count: 6, angle: 13, at: [{ x: 0, y: 130 }] },
          { kind: 'summon', every: [8, 10], enemy: 'carnival-bumper', count: 2, formation: 'line', path: 'zigzag' },
          // Signature move: a boxing glove on a spring pops out of the box
          { kind: 'lunge', every: [5, 7], reach: 600, sprite: GLOVE, from: { x: 0, y: 90 }, say: 'A boxing glove on a spring! Dodge sideways!' },
        ],
      },
      {
        armor: 310,
        sprite: 'boss-carnival-razzle-dazzle-attack',
        move: { y: 266, range: 180, rate: 0.7 },
        line: "POP! He's out! And now he's juggling?!",
        parts: ring(5, 196, 74, { sprite: BALL, hitRadius: 30, share: 0.06 }, 'ball'),
        attacks: [
          { kind: 'ring', every: [2.1, 2.7], bulletSpeed: 210, count: 16 },
          { kind: 'aimed', every: [0.9, 1.2], bulletSpeed: 310, at: [{ x: -120, y: 80 }, { x: 120, y: 80 }] },
          { kind: 'sweep', every: [7, 9], gap: 205, color: SPOTLIGHT, say: 'Spotlight! Hide in the gap! I have stage fright!' },
        ],
      },
      {
        armor: 350,
        sprite: 'boss-carnival-razzle-dazzle-damaged',
        move: { y: 266, range: 220, rate: 0.9 },
        line: 'His spring has gone all wobbly! Finish the show!',
        attacks: [
          { kind: 'spiral', every: [0.14, 0.14], bulletSpeed: 208, arms: 3, turn: 17 },
          { kind: 'lunge', every: [4.5, 6], reach: 640, sprite: GLOVE, from: { x: 0, y: 90 } },
          { kind: 'sweep', every: [8, 10], gap: 200, color: SPOTLIGHT },
          { kind: 'drop', every: [7, 9], sprite: BALLOON, count: 3, shots: 6, say: 'Party balloons! The exploding kind! Keep back!' },
        ],
      },
    ],
  },
];
