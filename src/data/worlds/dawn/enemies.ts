/**
 * THE SNOOZE'S ROBOTS.
 * What each number means is explained in src/data/types.ts (see Enemy).
 * They should all have been in bed hours ago, and it shows. Wool and feathers
 * are weak to FIRE. Anything that ticks is weak to ZAP. Anything hot and cozy is
 * weak to FROST.
 */
import type { Enemy, GroundTarget } from '../../types';

export const DAWN_ENEMIES: Enemy[] = [
  {
    // Number 4,012. It has been counted nine times tonight.
    id: 'dawn-sheep',
    name: 'Counting Sheep',
    sprite: 'enemy-dawn-sheep',
    armor: 8,
    scrap: 14,
    speed: 190,
    hitRadius: 27,
    wobble: 150,
    attack: { kind: 'aimed', every: [1.6, 2.4], bulletSpeed: 325 },
    drops: [{ kind: 'spark-shard', chance: 0.05 }],
    upright: true,
    weakTo: 'fire',
  },
  {
    // One half of a pair. Cross about it.
    id: 'dawn-slipper',
    name: 'Cross Slipper',
    sprite: 'enemy-dawn-slipper',
    armor: 8,
    scrap: 18,
    speed: 430,
    hitRadius: 27,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.3], bulletSpeed: 375, count: 3, angle: 12 },
    drops: [{ kind: 'spark-shard', chance: 0.07 }],
    weakTo: 'fire',
  },
  {
    // A nightcap with nobody under it. It's looking for a head.
    id: 'dawn-nightcap',
    name: 'Nightcap',
    sprite: 'enemy-dawn-nightcap',
    armor: 9,
    scrap: 16,
    speed: 200,
    hitRadius: 27,
    wobble: 170,
    attack: { kind: 'aimed', every: [1.5, 2.3], bulletSpeed: 330 },
    drops: [{ kind: 'spark-shard', chance: 0.08 }],
    upright: true,
    weakTo: 'frost',
  },
  {
    // Goes off every few seconds. Nobody has ever found the off switch.
    id: 'dawn-clock',
    name: 'Little Alarm',
    sprite: 'enemy-dawn-clock',
    armor: 18,
    scrap: 27,
    speed: 110,
    hitRadius: 35,
    wobble: 110,
    attack: { kind: 'ring', every: [2.2, 3.1], bulletSpeed: 235, count: 12 },
    drops: [{ kind: 'shield', chance: 0.18 }],
    upright: true,
    weakTo: 'zap',
  },
  {
    // Full of warm water and bad temper. It burps.
    id: 'dawn-bottle',
    name: 'Hot-Water Bottle',
    sprite: 'enemy-dawn-bottle',
    armor: 20,
    scrap: 28,
    speed: 105,
    hitRadius: 36,
    wobble: 110,
    attack: { kind: 'spread', every: [1.9, 2.7], bulletSpeed: 300, count: 5, angle: 14 },
    drops: [{ kind: 'repair', chance: 0.14 }],
    upright: true,
    weakTo: 'frost',
  },
  {
    // Started the pillow fight. Pop it, and it's just three feathers and a zip.
    id: 'dawn-pillow',
    name: 'Pillow',
    sprite: 'enemy-dawn-pillow',
    armor: 24,
    scrap: 34,
    speed: 95,
    hitRadius: 40,
    wobble: 120,
    attack: { kind: 'ring', every: [2.5, 3.4], bulletSpeed: 230, count: 10 },
    drops: [{ kind: 'spark-shard', chance: 0.2 }],
    split: { enemy: 'dawn-feather', count: 3 },
    weakTo: 'fire',
  },
  {
    // It tickles. That's its whole plan.
    id: 'dawn-feather',
    name: 'Feather',
    sprite: 'enemy-dawn-feather',
    armor: 7,
    scrap: 10,
    speed: 130,
    hitRadius: 25,
    wobble: 200,
    attack: { kind: 'none' },
    drops: [{ kind: 'repair', chance: 0.07 }],
    spin: 60,
    weakTo: 'fire',
  },
  {
    // Takes up the whole bed. Always ends up on the floor.
    id: 'dawn-duvet',
    name: 'The Big Duvet',
    sprite: 'enemy-dawn-duvet',
    armor: 52,
    scrap: 80,
    speed: 72,
    hitRadius: 58,
    wobble: 80,
    attack: { kind: 'spread', every: [1.6, 2.4], bulletSpeed: 290, count: 8, angle: 12 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
    upright: true,
    weakTo: 'fire',
  },
  {
    // Cocoa, very hot, coming through. Beep beep.
    id: 'dawn-trolley',
    name: 'Cocoa Trolley',
    sprite: 'enemy-dawn-trolley',
    armor: 27,
    scrap: 38,
    speed: 18,
    hitRadius: 40,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.3, 1.9], bulletSpeed: 320 },
    drops: [{ kind: 'repair', chance: 0.16 }],
    ground: true,
    turret: 'enemy-dawn-trolley-turret',
    weakTo: 'frost',
  },
];

/** GROUND TARGETS: things left lying on the bed, to blow up as you fly over. */
export const DAWN_GROUND_TARGETS: GroundTarget[] = [
  {
    id: 'dawn-pillow-heap',
    name: 'Pillow Heap',
    kind: 'heap',
    sprite: 'ground-dawn-pillow-heap',
    armor: 17,
    scrap: 40,
    hitRadius: 38,
  },
  {
    id: 'dawn-cocoa-cannon',
    name: 'Cocoa Cannon',
    kind: 'turret',
    sprite: 'ground-dawn-cocoa-cannon',
    gun: 'ground-dawn-cocoa-cannon-gun',
    armor: 25,
    scrap: 30,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.0, 2.9], bulletSpeed: 280 },
  },
  {
    id: 'dawn-blanket-fort',
    name: 'Blanket Fort',
    kind: 'base',
    sprite: 'ground-dawn-blanket-fort',
    armor: 53,
    scrap: 72,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.0, 2.8], bulletSpeed: 280, count: 6, angle: 13 },
  },
  {
    id: 'dawn-lantern',
    name: 'Little Moon Lamp',
    kind: 'lantern',
    sprite: 'ground-dawn-lantern',
    lit: 'ground-dawn-lantern-lit',
    armor: 1,
    scrap: 8,
    hitRadius: 36,
  },
];
