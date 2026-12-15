/**
 * EMBER FORGE'S ROBOTS.
 * What each number means is explained in src/data/types.ts (see Enemy).
 * Lots of them are weak to FROST, so the Snowball Cannon is a very good idea here.
 */
import type { Enemy, GroundTarget } from '../../types';

export const EMBERFORGE_ENEMIES: Enemy[] = [
  {
    // A lump of coal with a job. Comes in crowds.
    id: 'emberforge-cinder',
    name: 'Cinder',
    sprite: 'enemy-emberforge-cinder',
    armor: 4,
    scrap: 7,
    speed: 165,
    hitRadius: 26,
    wobble: 50,
    attack: { kind: 'aimed', every: [1.9, 3.0], bulletSpeed: 300 },
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
    weakTo: 'frost',
  },
  {
    // A pair of flying tongs: dives in, SNAP, dives on.
    id: 'emberforge-tongs',
    name: 'Tongs',
    sprite: 'enemy-emberforge-tongs',
    armor: 5,
    scrap: 12,
    speed: 385,
    hitRadius: 28,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.3], bulletSpeed: 350, count: 3, angle: 9 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
    weakTo: 'zap',
  },
  {
    // An anvil with a propeller. It can't shoot. It can't dodge either. It's an anvil.
    id: 'emberforge-anvil',
    name: 'Anvil',
    sprite: 'enemy-emberforge-anvil',
    armor: 20,
    scrap: 24,
    speed: 105,
    hitRadius: 42,
    wobble: 30,
    attack: { kind: 'none' },
    drops: [{ kind: 'shield', chance: 0.25 }],
    upright: true,
  },
  {
    // Carries a bottle of lava glow. Scrap it and the bottle POPS into a ring of shots.
    id: 'emberforge-bottler',
    name: 'Bottler',
    sprite: 'enemy-emberforge-bottler',
    armor: 10,
    scrap: 16,
    speed: 115,
    hitRadius: 36,
    wobble: 80,
    attack: { kind: 'aimed', every: [2.4, 3.4], bulletSpeed: 260 },
    drops: [{ kind: 'repair', chance: 0.1 }],
    popRing: { count: 6, bulletSpeed: 200 },
    weakTo: 'frost',
  },
  {
    // A spinning whirligig of sparks, like the thing on a birthday cake that won't stop.
    id: 'emberforge-sparkler',
    name: 'Sparkler',
    sprite: 'enemy-emberforge-sparkler',
    armor: 9,
    scrap: 15,
    speed: 140,
    hitRadius: 36,
    wobble: 190,
    attack: { kind: 'ring', every: [2.6, 3.6], bulletSpeed: 225, count: 10 },
    drops: [{ kind: 'shield', chance: 0.15 }],
    spin: 300,
    weakTo: 'frost',
  },
  {
    // A flying oven. When you scrap it, the door falls open and Cinders tumble out.
    id: 'emberforge-kiln',
    name: 'Kiln',
    sprite: 'enemy-emberforge-kiln',
    armor: 30,
    scrap: 50,
    speed: 78,
    hitRadius: 54,
    wobble: 60,
    attack: { kind: 'spread', every: [1.9, 2.8], bulletSpeed: 270, count: 4, angle: 16 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
    split: { enemy: 'emberforge-cinder', count: 3 },
    weakTo: 'frost',
  },
  {
    // A coal cart on rails, with a gun on top.
    id: 'emberforge-cart',
    name: 'Coal Cart',
    sprite: 'enemy-emberforge-cart',
    armor: 16,
    scrap: 25,
    speed: 14,
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.5, 2.2], bulletSpeed: 300 },
    drops: [{ kind: 'repair', chance: 0.16 }],
    ground: true,
    turret: 'enemy-emberforge-cart-turret',
  },
  {
    // A marshmallow robot on a long fork, looking for somewhere warm to toast. It
    // never shoots. Scrap the three GOLDEN ones in Lava Lane and the Marshmallow
    // Mine opens (see secrets in emberforge-2.ts).
    id: 'emberforge-mallow',
    name: 'Mallow',
    sprite: 'enemy-emberforge-mallow',
    armor: 5,
    scrap: 28,
    speed: 190,
    hitRadius: 32,
    wobble: 110,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 1 }],
    upright: true,
  },
];

/** GROUND TARGETS: things sitting on the Forge's hot rock, to blow up as you fly over. */
export const EMBERFORGE_GROUND_TARGETS: GroundTarget[] = [
  {
    id: 'emberforge-spoon-heap',
    name: 'Spoon Heap',
    kind: 'heap',
    sprite: 'ground-emberforge-spoon-heap',
    armor: 8,
    scrap: 24,
    hitRadius: 36,
  },
  {
    id: 'emberforge-spit-pipe',
    name: 'Spit Pipe',
    kind: 'turret',
    sprite: 'ground-emberforge-spit-pipe',
    gun: 'ground-emberforge-spit-pipe-gun',
    armor: 12,
    scrap: 18,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.4, 3.4], bulletSpeed: 260 },
  },
  {
    id: 'emberforge-oven-fort',
    name: 'Oven Fort',
    kind: 'base',
    sprite: 'ground-emberforge-oven-fort',
    armor: 30,
    scrap: 42,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.4, 3.2], bulletSpeed: 260, count: 4, angle: 14 },
  },
  {
    id: 'emberforge-lantern',
    name: "Miner's Lamp",
    kind: 'lantern',
    sprite: 'ground-emberforge-lantern',
    lit: 'ground-emberforge-lantern-lit',
    armor: 1,
    scrap: 5,
    hitRadius: 36,
  },
];
