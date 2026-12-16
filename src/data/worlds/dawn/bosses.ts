/**
 * THE SNOOZE'S BOSS: the very last one. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   Lord Snooze: the galaxy's alarm clock. His job is waking up the sun. For nine
 *     thousand mornings he rang, and every time somebody thumped him on the head.
 *     So he's put the sun to bed, and got in. His two bells are WEAK POINTS. Then
 *     he YAWNS at us (wind) and throws pillows. Then he tells us off with a big
 *     beam of torchlight. Then he hides in his duvet: it's a Spark shield, so only
 *     a Spark Burst gets it off him.
 */
import type { Boss, BossPart } from '../../types';

const PILLOW = 'bosspart-dawn-pillow';
const HAND = 'bosspart-dawn-hand';

/** The two bells, one on each side, like big brass ears. They do the ringing. */
const BELLS: BossPart[] = [
  { id: 'bell-left', sprite: 'bosspart-dawn-bell', x: -182, y: -40, hitRadius: 54, share: 0.18, weakPoint: true, attack: { kind: 'aimed', every: [2.3, 3.1], bulletSpeed: 290 } },
  { id: 'bell-right', sprite: 'bosspart-dawn-bell', x: 182, y: -40, hitRadius: 54, share: 0.18, weakPoint: true, flip: true, attack: { kind: 'aimed', every: [2.3, 3.1], bulletSpeed: 290 } },
];

export const DAWN_BOSSES: Boss[] = [
  {
    id: 'dawn-lord-snooze',
    name: 'Lord Snooze',
    hitRadius: 146,
    scrap: 1600,
    intro: 'That is the biggest alarm clock I have EVER seen!',
    music: 'lord-snooze',
    supernovaPhase: 'none', // he's only ever fought at Midnight, so all his phases are here
    needsSparkBurst: true,
    sunrise: true,
    phases: [
      {
        armor: 320,
        sprite: 'boss-dawn-lord-snooze',
        move: { y: 300, range: 140, rate: 0.5 },
        line: 'Pop his two big bells first! They do the ringing!',
        shout: 'FIVE MORE MINUTES! IS THAT SO MUCH TO ASK?',
        parts: BELLS,
        attacks: [
          { kind: 'ring', every: [2.2, 2.9], bulletSpeed: 230, count: 14 },
          { kind: 'summon', every: [8, 10], enemy: 'dawn-sheep', count: 4, formation: 'arc', path: 'sway' },
          { kind: 'lunge', every: [6, 8], reach: 640, sprite: HAND, from: { x: 0, y: 30 }, say: 'His big hand is LONG! Look out, it points!' },
        ],
      },
      {
        armor: 340,
        sprite: 'boss-dawn-lord-snooze-attack',
        move: { y: 292, range: 190, rate: 0.8 },
        gusts: { every: 8, secs: 2.8, push: 175 },
        line: 'He is YAWNING at us! Do not join in!',
        shout: 'YAAAAAWN! THERE! NOW YOU ARE SLEEPY TOO!',
        attacks: [
          { kind: 'drop', every: [6, 8], sprite: PILLOW, count: 4, shots: 6, say: 'PILLOW FIGHT! They go PUFF! Give them room!' },
          { kind: 'aimed', every: [0.8, 1.1], bulletSpeed: 330, at: [{ x: -100, y: 60 }, { x: 100, y: 60 }] },
          { kind: 'spread', every: [2.4, 3.2], bulletSpeed: 270, count: 7, angle: 13 },
        ],
      },
      {
        armor: 360,
        sprite: 'boss-dawn-lord-snooze-attack',
        move: { y: 292, range: 170, rate: 0.7 },
        line: 'Oh. Nobody ever said thank you. Poor old clock!',
        shout: 'NINE THOUSAND MORNINGS! AND ALL I GET IS THUMPED!',
        attacks: [
          { kind: 'charge', every: [9, 11], say: 'He fell out of BED! Move! MOVE!' },
          { kind: 'sweep', every: [7.5, 9.5], gap: 200, color: 0xffe9a8, say: 'He has a bedtime TORCH! Get in the gap!' },
          { kind: 'ring', every: [2.6, 3.4], bulletSpeed: 225, count: 16 },
          { kind: 'summon', every: [10, 12], enemy: 'dawn-clock', count: 3, formation: 'line', path: 'tick' },
        ],
      },
      {
        armor: 380,
        sprite: 'boss-dawn-lord-snooze-damaged',
        move: { y: 286, range: 210, rate: 1 },
        line: 'He is under the duvet! Spark Burst it off him!',
        shout: 'LA LA LA! I AM ASLEEP! I CANNOT HEAR YOU!',
        attacks: [
          { kind: 'spiral', every: [0.12, 0.12], bulletSpeed: 220, arms: 3, turn: 15 },
          { kind: 'aimed', every: [0.9, 1.2], bulletSpeed: 330 },
          { kind: 'summon', every: [8, 10], enemy: 'dawn-feather', count: 6, formation: 'arc', path: 'sway' },
        ],
      },
    ],
  },
];
