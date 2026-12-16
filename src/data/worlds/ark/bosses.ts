/**
 * THE LANTERN ARK'S BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   The Old Gang (the Old Gang level): a BOSS RUSH. The bosses of six worlds, one
 *     after another, and every one of them is an old friend now. They only want a
 *     rematch. (And biscuits.) See src/systems/bossRush.ts.
 *   Countess Candela (the last boss): each phase borrows a trick from the worlds
 *     you've been to. Two light jars guard her dress (WEAK POINTS) and she calls
 *     MOTHS (the Bog). Then WIND and dropped jars (Cloudtop). Then CRYSTALS and
 *     a SWEEP (the Mines). Then everything at once.
 *     And then the dress is empty, and inside is a very small night-light. The last
 *     phase is GENTLE: don't shoot Dot. Light the four lamps round her.
 */
import { rematch } from '../../../systems/bossRush';
import type { Boss, BossPart } from '../../types';
import { CARNIVAL_BOSSES } from '../carnival/bosses';
import { CLOUDTOP_BOSSES } from '../cloudtop/bosses';
import { EMBERFORGE_BOSSES } from '../emberforge/bosses';
import { GEODE_BOSSES } from '../geode/bosses';
import { GLOWSHROOM_BOSSES } from '../glowshroom/bosses';
import { RUSTFALL_BOSSES } from '../rustfall/bosses';

/** Candlelight: warm gold. */
const CANDLELIGHT = 0xffdf9a;

const JAR = 'bosspart-ark-jar';
const FAN = 'bosspart-ark-fan';

const OLD_BOSSES = [...RUSTFALL_BOSSES, ...GLOWSHROOM_BOSSES, ...EMBERFORGE_BOSSES, ...CARNIVAL_BOSSES, ...CLOUDTOP_BOSSES, ...GEODE_BOSSES];
const old = (id: string): Boss => OLD_BOSSES.find((b) => b.id === id)!;

/** The two great big light jars on her dress. */
const DRESS_JARS: BossPart[] = [
  { id: 'jar-left', sprite: 'bosspart-ark-dress-jar', x: -176, y: 70, hitRadius: 48, share: 0.16, weakPoint: true, attack: { kind: 'aimed', every: [2.4, 3.2], bulletSpeed: 290 } },
  { id: 'jar-right', sprite: 'bosspart-ark-dress-jar', x: 176, y: 70, hitRadius: 48, share: 0.16, weakPoint: true, flip: true, attack: { kind: 'aimed', every: [2.4, 3.2], bulletSpeed: 290 } },
];

/** The four little lamps round Dot. Shoot one and it lights up (its '-stub' picture is the lit lamp). */
const lamp = (id: string, x: number, y: number): BossPart => ({ id, sprite: 'bosspart-ark-lamp', x, y, hitRadius: 46, share: 0.25, stub: true });
const LAMPS: BossPart[] = [lamp('lamp-1', -210, 40), lamp('lamp-2', -80, 150), lamp('lamp-3', 80, 150), lamp('lamp-4', 210, 40)];

/** The Countess herself. (No more surprises in here: read the top of the file first!) */
const COUNTESS: Boss = {
  id: 'ark-candela',
  name: 'Countess Candela',
  hitRadius: 150,
  scrap: 1400,
  intro: 'There she is. She is much bigger than I remembered.',
  music: 'candela',
  phases: [
    {
      armor: 320,
      sprite: 'boss-ark-candela',
      move: { y: 300, range: 120, rate: 0.5 },
      line: 'Those big jars guard her! Pop them both first!',
      shout: 'GOOD EVENING. PLEASE DO NOT TAKE MY LIGHTS.',
      parts: DRESS_JARS,
      attacks: [
        { kind: 'spread', every: [1.4, 1.9], bulletSpeed: 270, count: 7, angle: 12 },
        { kind: 'summon', every: [9, 11], enemy: 'glowshroom-moth', count: 4, formation: 'arc', path: 'sway' },
        { kind: 'lunge', every: [6, 8], reach: 600, sprite: FAN, from: { x: 0, y: 80 }, say: 'She has a very big fan! And not the cheering kind!' },
      ],
    },
    {
      armor: 340,
      sprite: 'boss-ark-candela-attack',
      move: { y: 300, range: 180, rate: 0.8 },
      gusts: { every: 9, secs: 2.4, push: 165 },
      line: 'That is the Baron\'s wind! She borrowed it!',
      shout: 'SHOO! SHOO! IT IS PAST YOUR BEDTIME!',
      attacks: [
        { kind: 'aimed', every: [0.8, 1.1], bulletSpeed: 330, at: [{ x: -120, y: 60 }, { x: 120, y: 60 }] },
        { kind: 'drop', every: [6, 8], sprite: JAR, count: 4, shots: 6, say: 'Falling jars! They pop! Give them room!' },
        { kind: 'ring', every: [3.4, 4.4], bulletSpeed: 215, count: 16 },
      ],
    },
    {
      armor: 360,
      sprite: 'boss-ark-candela-attack',
      move: { y: 300, range: 160, rate: 0.7 },
      digs: { every: 5.5, xs: [210, 560, 384] },
      line: 'Crystals from the Mines! Hide behind them, {pilot}!',
      shout: 'IF I HOLD ALL THE LIGHT, IT CAN NEVER GET DARK.',
      attacks: [
        { kind: 'spread', every: [1.2, 1.6], bulletSpeed: 285, count: 8, angle: 12 },
        { kind: 'sweep', every: [7.5, 9.5], gap: 200, color: CANDLELIGHT, say: 'She is shining ALL her lanterns! Get in the gap!' },
        { kind: 'summon', every: [10, 12], enemy: 'ark-jar', count: 3, formation: 'line', path: 'zigzag' },
      ],
    },
    {
      armor: 400,
      sprite: 'boss-ark-candela-damaged',
      move: { y: 300, range: 200, rate: 1 },
      line: 'Her dress is coming undone! There is somebody IN there!',
      shout: 'DO NOT LOOK! PLEASE! I AM GRAND! I AM VERY GRAND!',
      attacks: [
        { kind: 'spiral', every: [0.12, 0.12], bulletSpeed: 220, arms: 3, turn: 15 },
        { kind: 'drop', every: [6, 8], sprite: JAR, count: 4, shots: 6 },
        { kind: 'charge', every: [9, 11], say: 'Here comes the whole dress! Out of the way!' },
        { kind: 'lunge', every: [5.5, 7], reach: 640, sprite: FAN, from: { x: 0, y: 80 } },
      ],
    },
    {
      // THE GENTLE ONE. Nobody shoots anybody. She's only shivering.
      armor: 120,
      sprite: 'boss-ark-dot',
      hitRadius: 60,
      move: { y: 290, range: 60, rate: 0.35 },
      gentle: true,
      music: 'night-light',
      line: "It's DOT! Don't shoot her! Light the lamps!",
      shout: 'oh. oh no. it is so dark.',
      parts: LAMPS,
      attacks: [{ kind: 'ring', every: [4.5, 5.5], bulletSpeed: 130, count: 8 }],
    },
  ],
};

export const ARK_BOSSES: Boss[] = [
  {
    id: 'ark-old-gang',
    name: 'Clawdius',
    hitRadius: 150,
    scrap: 900,
    intro: 'It is the whole old gang! They want a REMATCH!',
    music: 'old-gang',
    supernovaPhase: 'none', // six bosses is plenty
    phases: rematch(
      [
        { boss: old('rustfall-clawdius'), phase: 0, line: 'Clawdius! We rebuilt you! Padlocks first, like old times!' },
        { boss: old('glowshroom-king-croak'), phase: 0, line: 'King Croak! He wrote us a poem! Buckles first!' },
        { boss: old('emberforge-old-smelty'), phase: 1, line: 'Old Smelty! He has a new hat! Mind the hot bits!' },
        { boss: old('carnival-razzle-dazzle'), phase: 1, line: 'Razzle Dazzle! The show must go ON! And on!' },
        { boss: old('cloudtop-baron-weathervane'), phase: 2, line: 'The Baron! He brought his own weather! Hold on tight!' },
        { boss: old('geode-big-digger'), phase: 1, line: 'The Big Digger! With his glasses ON! Hello! HELLO!' },
      ],
      [150, 160, 170, 180, 190, 210],
    ),
  },
  COUNTESS,
  {
    // Endless only: the dress went on without her
    ...COUNTESS,
    id: 'ark-grand-dress',
    name: 'The Grand Dress',
    intro: 'That is just her DRESS! There is nobody IN it!',
    phases: COUNTESS.phases.filter((p) => !p.gentle),
  },
];
