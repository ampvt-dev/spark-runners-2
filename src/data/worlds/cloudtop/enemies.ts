/**
 * CLOUDTOP ISLES' ROBOTS.
 * What each number means is explained in src/data/types.ts (see Enemy).
 * Anything made of paper or cloth is weak to FIRE. Anything wet is weak to ZAP.
 */
import type { Enemy, GroundTarget } from '../../types';

export const CLOUDTOP_ENEMIES: Enemy[] = [
  {
    // A kite that cut its own string. Free at last! No idea what to do next.
    id: 'cloudtop-kite',
    name: 'Stunt Kite',
    sprite: 'enemy-cloudtop-kite',
    armor: 5,
    scrap: 9,
    speed: 165,
    hitRadius: 28,
    wobble: 120,
    attack: { kind: 'aimed', every: [1.9, 3.0], bulletSpeed: 305 },
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
    weakTo: 'fire',
  },
  {
    // A robot seagull. It wants your chips. You have no chips. It dives anyway.
    id: 'cloudtop-gull',
    name: 'Chip Gull',
    sprite: 'enemy-cloudtop-gull',
    armor: 6,
    scrap: 14,
    speed: 400,
    hitRadius: 27,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.3], bulletSpeed: 355, count: 3, angle: 11 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
  },
  {
    // Floats down under its own umbrella. Very polite. Still shoots at you.
    id: 'cloudtop-brolly',
    name: 'Brolly Bot',
    sprite: 'enemy-cloudtop-brolly',
    armor: 12,
    scrap: 18,
    speed: 105,
    hitRadius: 36,
    wobble: 110,
    attack: { kind: 'aimed', every: [1.7, 2.6], bulletSpeed: 300 },
    drops: [{ kind: 'repair', chance: 0.12 }],
    upright: true,
    weakTo: 'fire',
  },
  {
    // A small cloud with a big grudge. It rains in every direction at once.
    id: 'cloudtop-grump',
    name: 'Grump Cloud',
    sprite: 'enemy-cloudtop-grump',
    armor: 14,
    scrap: 21,
    speed: 95,
    hitRadius: 40,
    wobble: 130,
    attack: { kind: 'ring', every: [2.7, 3.7], bulletSpeed: 215, count: 12 },
    drops: [{ kind: 'shield', chance: 0.16 }],
    upright: true,
    weakTo: 'zap',
  },
  {
    // Half windmill, half hat. Mostly dizzy.
    id: 'cloudtop-whirligig',
    name: 'Whirligig',
    sprite: 'enemy-cloudtop-whirligig',
    armor: 11,
    scrap: 18,
    speed: 160,
    hitRadius: 36,
    wobble: 200,
    attack: { kind: 'ring', every: [2.2, 3.0], bulletSpeed: 235, count: 6 },
    drops: [{ kind: 'shield', chance: 0.14 }],
    spin: 340,
    weakTo: 'zap',
  },
  {
    // A very proud airship. Pop it and three kites fall out, like it was a party.
    id: 'cloudtop-blimp',
    name: 'Captain Puff',
    sprite: 'enemy-cloudtop-blimp',
    armor: 36,
    scrap: 60,
    speed: 74,
    hitRadius: 56,
    wobble: 70,
    attack: { kind: 'spread', every: [1.9, 2.7], bulletSpeed: 275, count: 6, angle: 14 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
    split: { enemy: 'cloudtop-kite', count: 3 },
  },
  {
    // Delivers parcels on the rope bridges. Its stamp machine is far too keen.
    id: 'cloudtop-cart',
    name: 'Mail Cart',
    sprite: 'enemy-cloudtop-cart',
    armor: 19,
    scrap: 29,
    speed: 14,
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.5, 2.1], bulletSpeed: 305 },
    drops: [{ kind: 'repair', chance: 0.16 }],
    ground: true,
    turret: 'enemy-cloudtop-cart-turret',
  },
  {
    // Lives on Cloud Nine. People count them at bedtime. They count people.
    id: 'cloudtop-sheep',
    name: 'Counting Sheep',
    sprite: 'enemy-cloudtop-sheep',
    armor: 7,
    scrap: 32,
    speed: 150,
    hitRadius: 36,
    wobble: 110,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 0.8 }],
    upright: true,
  },
  {
    // THE POSTMASTER, running away with the mail (Special Delivery). He can't be
    // scrapped yet, only worn out: see src/systems/chase.ts. His fight is in bosses.ts.
    id: 'cloudtop-pelican',
    name: 'Postmaster Pelican',
    sprite: 'miniboss-cloudtop-pelican',
    armor: 130,
    scrap: 0,
    speed: 120,
    hitRadius: 76,
    wobble: 250,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 265, count: 5, angle: 15 },
    upright: true,
    runaway: true,
  },
];

/** GROUND TARGETS: things on the islands, to blow up as you fly over. */
export const CLOUDTOP_GROUND_TARGETS: GroundTarget[] = [
  {
    id: 'cloudtop-lost-mail',
    name: 'Lost Mail',
    kind: 'heap',
    sprite: 'ground-cloudtop-lost-mail',
    armor: 12,
    scrap: 30,
    hitRadius: 36,
  },
  {
    id: 'cloudtop-foghorn',
    name: 'Foghorn',
    kind: 'turret',
    sprite: 'ground-cloudtop-foghorn',
    gun: 'ground-cloudtop-foghorn-gun',
    armor: 17,
    scrap: 22,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.3, 3.2], bulletSpeed: 265 },
  },
  {
    id: 'cloudtop-bell-tower',
    name: 'Bell Tower',
    kind: 'base',
    sprite: 'ground-cloudtop-bell-tower',
    armor: 39,
    scrap: 54,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.3, 3.1], bulletSpeed: 265, count: 6, angle: 13 },
  },
  {
    id: 'cloudtop-lantern',
    name: 'Little Lighthouse',
    kind: 'lantern',
    sprite: 'ground-cloudtop-lantern',
    lit: 'ground-cloudtop-lantern-lit',
    armor: 1,
    scrap: 6,
    hitRadius: 36,
  },
];
