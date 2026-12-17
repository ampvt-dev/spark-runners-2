/**
 * BOSSES: big robots with phases. Knock out one phase's armor and the boss
 * changes what it does. The health bar shows one segment per phase.
 * These are Rustfall's: the Magnet Crane (mini-boss), Clawdius the claw machine
 * (the world's boss), and Scrapjaw, who runs the secret snack bar these days.
 *
 * SIGNATURE MOVES (src/systems/bossMoves.ts) and PARTS (src/systems/bossParts.ts):
 *   Magnet Crane: its magnet wave SWEEPS down the lanes. Fly through the gap!
 *   Clawdius: two padlocks guard his prize box: they're WEAK POINTS. His claw
 *     shoots down on a chain (a LUNGE), and he DROPS prize capsules that pop.
 *   Scrapjaw: armor plates bolted on his jaws are WEAK POINTS: shoot them off
 *     before his middle can be hurt. He fires his chomper jaw on a chain at
 *     you (a LUNGE), and when he's falling apart he DROPS junk that pops.
 *
 * A boss arrives when its level's waves are done (at the level's lengthSecs).
 * Gun spots and parts are measured from the boss's middle; +y is down, toward you.
 */
import type { Boss, BossPart } from '../../types';

/** The Magnet Crane's magnet wave: a crackly violet beam. */
const MAGNET_WAVE = 0x9b8cff;

/** Clawdius's claw (on a chain), and the prize capsules he drops. */
const CLAW = 'bosspart-rustfall-clawdius-claw';
const CAPSULE = 'bosspart-rustfall-clawdius-capsule';

/** The padlocks on Clawdius's prize box. Weak points: they guard his middle. */
const PADLOCKS: BossPart[] = [
  { id: 'lock-left', sprite: 'bosspart-rustfall-clawdius-lock', x: -74, y: 112, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'lock-right', sprite: 'bosspart-rustfall-clawdius-lock', x: 74, y: 112, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

/** Scrapjaw's chomper: a little jaw on a chain that shoots out from between his big jaws. */
const CHOMPER = 'bosspart-rustfall-scrapjaw-chomper';

/** The armor plates bolted onto Scrapjaw's two big jaws. Weak points: they guard his middle. */
const JAW_PLATES: BossPart[] = [
  { id: 'plate-left', sprite: 'bosspart-rustfall-scrapjaw-plate', x: -68, y: 116, hitRadius: 40, share: 0.15, weakPoint: true },
  { id: 'plate-right', sprite: 'bosspart-rustfall-scrapjaw-plate', x: 68, y: 116, hitRadius: 40, share: 0.15, weakPoint: true, flip: true },
];

export const RUSTFALL_BOSSES: Boss[] = [
  {
    id: 'rustfall-magnet-crane',
    name: 'Magnet Crane',
    music: 'mini',
    hitRadius: 80,
    scrap: 200,
    intro: "A Magnet Crane! Don't let it pull you in!",
    phases: [
      {
        armor: 80,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 180, range: 200, rate: 0.6 },
        pull: 45,
        line: 'Fly against the pull! Like swimming upstream. In space.',
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 250, count: 3, angle: 16 },
          { kind: 'aimed', every: [1.2, 1.6], bulletSpeed: 300, at: [{ x: -60, y: 60 }, { x: 60, y: 60 }] },
          // Signature move: its magnet wave sweeps down every lane, with one gap
          { kind: 'sweep', every: [7, 9], gap: 210, color: MAGNET_WAVE, say: 'Its magnet wave sweeps down! Fly into the gap!' },
        ],
      },
      {
        armor: 90,
        sprite: 'miniboss-rustfall-magnet-crane',
        move: { y: 200, range: 240, rate: 0.85 },
        pull: 75,
        line: "It's mad now! Its magnet got stronger!",
        attacks: [
          { kind: 'ring', every: [2.4, 3.0], bulletSpeed: 200, count: 10 },
          { kind: 'spread', every: [1.8, 2.4], bulletSpeed: 270, count: 5, angle: 14 },
          { kind: 'sweep', every: [6, 7.5], gap: 190, color: MAGNET_WAVE },
        ],
      },
    ],
  },
  {
    id: 'rustfall-clawdius',
    name: 'Clawdius',
    hitRadius: 150,
    scrap: 400,
    intro: "A giant claw machine! And WE'RE the teddy!",
    phases: [
      {
        armor: 190,
        sprite: 'boss-rustfall-clawdius',
        move: { y: 190, range: 150, rate: 0.5 },
        line: 'Two padlocks guard his prize box! Shoot those first!',
        parts: PADLOCKS,
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 240, count: 5, angle: 14, at: [{ x: 0, y: 130 }] },
          { kind: 'summon', every: [8, 10], enemy: 'rustfall-swooper', count: 3, formation: 'v', path: 'swoop' },
          // Signature move: the claw drops down on its chain. Just like at the fair!
          { kind: 'lunge', every: [5, 7], reach: 580, sprite: CLAW, from: { x: 0, y: 60 }, say: "Here comes the claw! Don't be a prize!" },
        ],
      },
      {
        armor: 215,
        sprite: 'boss-rustfall-clawdius-attack',
        move: { y: 210, range: 190, rate: 0.7 },
        line: 'His prize door is open! Aim for the middle!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 200, count: 14 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 300, at: [{ x: -120, y: 90 }, { x: 120, y: 90 }] },
          // Prize capsules roll out, blink, and pop. Nobody wants what's inside
          { kind: 'drop', every: [6, 8], sprite: CAPSULE, count: 2, shots: 6, say: 'Prize capsules! They pop, so keep back!' },
        ],
      },
      {
        armor: 240,
        sprite: 'boss-rustfall-clawdius-damaged',
        move: { y: 190, range: 220, rate: 0.9 },
        line: "He's stuck on FREE PLAY! One more big push!",
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 200, arms: 3, turn: 17 },
          { kind: 'lunge', every: [4, 5.5], reach: 620, sprite: CLAW, from: { x: 0, y: 60 } },
          { kind: 'summon', every: [10, 12], enemy: 'rustfall-catcher', count: 2, formation: 'line', path: 'sway' },
          { kind: 'drop', every: [7, 9], sprite: CAPSULE, count: 3, shots: 6 },
        ],
      },
    ],
  },
  {
    // He's really sorry about this. He gets like this when he's hungry.
    id: 'rustfall-scrapjaw',
    name: 'Scrapjaw',
    music: 'mini',
    hitRadius: 150,
    scrap: 400,
    intro: 'Uh-oh. Scrapjaw skipped lunch. And now WE look tasty!',
    phases: [
      {
        armor: 150,
        sprite: 'boss-rustfall-scrapjaw',
        move: { y: 190, range: 150, rate: 0.5 },
        line: 'Shoot the plates off his jaws first! Then his middle!',
        parts: JAW_PLATES, // shoot these off first: they guard his middle
        attacks: [
          { kind: 'spread', every: [1.6, 2.2], bulletSpeed: 240, count: 5, angle: 14, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [8, 10], enemy: 'rustfall-swooper', count: 3, formation: 'v', path: 'swoop' },
          // Signature move: CHOMP! His chomper shoots out on a chain, then reels back
          { kind: 'lunge', every: [5, 7], reach: 560, sprite: CHOMPER, from: { x: 0, y: 120 }, say: 'He fires his jaw on a chain! Dodge sideways!' },
        ],
      },
      {
        armor: 170,
        sprite: 'boss-rustfall-scrapjaw-attack',
        move: { y: 210, range: 190, rate: 0.7 },
        line: 'Its mouth is open! Gross. Keep shooting!',
        attacks: [
          { kind: 'ring', every: [2.2, 2.8], bulletSpeed: 200, count: 14 },
          { kind: 'aimed', every: [0.9, 1.3], bulletSpeed: 300, at: [{ x: -110, y: 120 }, { x: 110, y: 120 }] },
          { kind: 'lunge', every: [4, 5.5], reach: 600, sprite: CHOMPER, from: { x: 0, y: 110 } }, // mouth wide open: CHOMP more often
        ],
      },
      {
        armor: 190,
        sprite: 'boss-rustfall-scrapjaw-damaged',
        move: { y: 190, range: 220, rate: 0.9 },
        line: "It's falling apart! One more big push!",
        attacks: [
          { kind: 'spiral', every: [0.15, 0.15], bulletSpeed: 200, arms: 3, turn: 17 },
          { kind: 'spread', every: [2.4, 3.0], bulletSpeed: 260, count: 7, angle: 12, at: [{ x: 0, y: 150 }] },
          { kind: 'summon', every: [10, 12], enemy: 'rustfall-drone', count: 4, formation: 'line', path: 'sway' },
          // Falling apart: he drops lumps of junk that land, blink, and pop into shots
          { kind: 'drop', every: [7, 9], sprite: 'bosspart-rustfall-junk', count: 3, shots: 6, say: "He's dropping junk! It pops, so keep back!" },
        ],
      },
    ],
  },
];
