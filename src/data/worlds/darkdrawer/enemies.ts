/**
 * THE DARK DRAWER'S ROBOTS.
 * What each number means is explained in src/data/types.ts (see Enemy).
 * They're all the little things you find at the back of a drawer. Plastic and
 * fluff are weak to FIRE. Anything with a battery in it is weak to ZAP. Metal
 * gets brittle in the cold, so keys and cars are weak to FROST.
 */
import type { Enemy, GroundTarget } from '../../types';

export const DARKDRAWER_ENEMIES: Enemy[] = [
  {
    // Has four holes. One of them is looking at you.
    id: 'darkdrawer-button',
    name: 'Button Bot',
    sprite: 'enemy-darkdrawer-button',
    armor: 7,
    scrap: 12,
    speed: 185,
    hitRadius: 26,
    wobble: 140,
    attack: { kind: 'aimed', every: [1.7, 2.6], bulletSpeed: 320 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
    weakTo: 'fire',
  },
  {
    // Was holding some paper once. Let go. Feels terrible about it.
    id: 'darkdrawer-paperclip',
    name: 'Paperclip',
    sprite: 'enemy-darkdrawer-paperclip',
    armor: 7,
    scrap: 16,
    speed: 430,
    hitRadius: 26,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.3], bulletSpeed: 370, count: 3, angle: 12 },
    drops: [{ kind: 'spark-shard', chance: 0.07 }],
    weakTo: 'frost',
  },
  {
    // A key to something. It has tried every lock there is.
    id: 'darkdrawer-key',
    name: 'Lost Key',
    sprite: 'enemy-darkdrawer-key',
    armor: 14,
    scrap: 22,
    speed: 140,
    hitRadius: 33,
    wobble: 150,
    attack: { kind: 'aimed', every: [1.4, 2.2], bulletSpeed: 335 },
    drops: [{ kind: 'spark-shard', chance: 0.2 }],
    upright: true,
    weakTo: 'frost',
  },
  {
    // Everybody says it's flat. It's actually quite round.
    id: 'darkdrawer-battery',
    name: 'Flat Battery',
    sprite: 'enemy-darkdrawer-battery',
    armor: 19,
    scrap: 25,
    speed: 100,
    hitRadius: 36,
    wobble: 110,
    attack: { kind: 'ring', every: [2.4, 3.4], bulletSpeed: 225, count: 12 },
    drops: [{ kind: 'shield', chance: 0.18 }],
    upright: true,
    weakTo: 'zap',
  },
  {
    // Goes down. Comes back up. Goes down. Has never been anywhere else.
    id: 'darkdrawer-yoyo',
    name: 'Yo-Yo',
    sprite: 'enemy-darkdrawer-yoyo',
    armor: 15,
    scrap: 22,
    speed: 150,
    hitRadius: 33,
    wobble: 100,
    attack: { kind: 'ring', every: [2.1, 3.0], bulletSpeed: 245, count: 8 },
    drops: [{ kind: 'repair', chance: 0.12 }],
    spin: 260,
    weakTo: 'fire',
  },
  {
    // Forty rubber bands having a cuddle. Pop it and three of them let go.
    id: 'darkdrawer-band-ball',
    name: 'Rubber Band Ball',
    sprite: 'enemy-darkdrawer-band-ball',
    armor: 46,
    scrap: 70,
    speed: 75,
    hitRadius: 56,
    wobble: 80,
    attack: { kind: 'spread', every: [1.7, 2.5], bulletSpeed: 285, count: 7, angle: 13 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
    split: { enemy: 'darkdrawer-band', count: 3 },
    weakTo: 'fire',
  },
  {
    // BOING.
    id: 'darkdrawer-band',
    name: 'Rubber Band',
    sprite: 'enemy-darkdrawer-band',
    armor: 8,
    scrap: 11,
    speed: 210,
    hitRadius: 26,
    wobble: 170,
    attack: { kind: 'aimed', every: [2.0, 3.0], bulletSpeed: 310 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
    spin: 180,
  },
  {
    // A toy car with no driver. The driver is under the sofa.
    id: 'darkdrawer-car',
    name: 'Toy Car',
    sprite: 'enemy-darkdrawer-car',
    armor: 24,
    scrap: 35,
    speed: 22,
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.4, 2.0], bulletSpeed: 315 },
    drops: [{ kind: 'repair', chance: 0.16 }],
    ground: true,
    turret: 'enemy-darkdrawer-car-turret',
    weakTo: 'frost',
  },
  {
    // Dust that has been left alone for so long it woke up. The Dust Bunny calls them his babies.
    id: 'darkdrawer-fluff',
    name: 'Fluff',
    sprite: 'enemy-darkdrawer-fluff',
    armor: 6,
    scrap: 9,
    speed: 130,
    hitRadius: 28,
    wobble: 190,
    attack: { kind: 'none' },
    drops: [{ kind: 'repair', chance: 0.07 }],
    upright: true,
    weakTo: 'fire',
  },
];

/** GROUND TARGETS: things on the bottom of the drawer, to blow up as you fly over. */
export const DARKDRAWER_GROUND_TARGETS: GroundTarget[] = [
  {
    id: 'darkdrawer-odds-heap',
    name: 'Odds and Ends',
    kind: 'heap',
    sprite: 'ground-darkdrawer-odds-heap',
    armor: 15,
    scrap: 36,
    hitRadius: 36,
  },
  {
    id: 'darkdrawer-pencil-cannon',
    name: 'Pencil Cannon',
    kind: 'turret',
    sprite: 'ground-darkdrawer-pencil-cannon',
    gun: 'ground-darkdrawer-pencil-cannon-gun',
    armor: 22,
    scrap: 27,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.1, 3.0], bulletSpeed: 275 },
  },
  {
    id: 'darkdrawer-shoebox-fort',
    name: 'Shoebox Fort',
    kind: 'base',
    sprite: 'ground-darkdrawer-shoebox-fort',
    armor: 47,
    scrap: 65,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.1, 2.9], bulletSpeed: 275, count: 6, angle: 13 },
  },
  {
    id: 'darkdrawer-lantern',
    name: 'Little Torch',
    kind: 'lantern',
    sprite: 'ground-darkdrawer-lantern',
    lit: 'ground-darkdrawer-lantern-lit',
    armor: 1,
    scrap: 8,
    hitRadius: 36,
  },
];
