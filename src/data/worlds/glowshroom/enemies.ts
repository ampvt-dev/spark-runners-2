/**
 * GLOWSHROOM BOG'S ROBOTS.
 * What each number means is explained in src/data/types.ts (see Enemy).
 *
 * (Catchers, Magpie Bots and the Star Catcher come here too. They live in
 * Rustfall's enemies.ts, and levels borrow them: 'rustfall-catcher'.)
 */
import type { Enemy, GroundTarget } from '../../types';

export const GLOWSHROOM_ENEMIES: Enemy[] = [
  {
    // Tiny, buzzy, everywhere. The Bog's smallest robot.
    id: 'glowshroom-midge',
    name: 'Midge',
    sprite: 'enemy-glowshroom-midge',
    armor: 3,
    scrap: 6,
    speed: 160,
    hitRadius: 24,
    wobble: 60,
    attack: { kind: 'aimed', every: [2.0, 3.2], bulletSpeed: 290 },
    drops: [{ kind: 'spark-shard', chance: 0.04 }],
  },
  {
    // MOTH DRONE: it flies at the nearest light, and that's your headlight! Light
    // a lantern and it flutters round that instead (src/systems/moths.ts).
    // It never shoots. It just really wants a cuddle with your ship.
    id: 'glowshroom-moth',
    name: 'Moth Drone',
    sprite: 'enemy-glowshroom-moth',
    armor: 5,
    scrap: 10,
    speed: 165,
    hitRadius: 30,
    wobble: 0,
    attack: { kind: 'none' },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
    moth: { turn: 1.5, reach: 620, orbit: 90 },
    weakTo: 'zap',
  },
  {
    // Zooms in, stops, fires a quick double shot, zooms off.
    id: 'glowshroom-dragonfly',
    name: 'Dragonfly',
    sprite: 'enemy-glowshroom-dragonfly',
    armor: 4,
    scrap: 11,
    speed: 370,
    hitRadius: 26,
    wobble: 0,
    attack: { kind: 'spread', every: [0.9, 1.4], bulletSpeed: 340, count: 2, angle: 7 },
    drops: [{ kind: 'spark-shard', chance: 0.06 }],
    weakTo: 'frost',
  },
  {
    // A mushroom full of hot air. Scrap it and it POPS into a ring of shots, so do it from far away.
    id: 'glowshroom-puffcap',
    name: 'Puffcap',
    sprite: 'enemy-glowshroom-puffcap',
    armor: 8,
    scrap: 14,
    speed: 95,
    hitRadius: 36,
    wobble: 90,
    attack: { kind: 'none' },
    drops: [{ kind: 'shield', chance: 0.2 }],
    popRing: { count: 8, bulletSpeed: 190 },
  },
  {
    // A big fat toadstool robot that splits into Puffcaps. It's soggy, but it still burns.
    id: 'glowshroom-bigcap',
    name: 'Big Cap',
    sprite: 'enemy-glowshroom-bigcap',
    armor: 26,
    scrap: 45,
    speed: 78,
    hitRadius: 54,
    wobble: 60,
    attack: { kind: 'spread', every: [2.0, 3.0], bulletSpeed: 260, count: 3, angle: 18 },
    drops: [
      { kind: 'power', chance: 0.35 },
      { kind: 'spark-shard', chance: 0.3 },
    ],
    split: { enemy: 'glowshroom-midge', count: 3 },
    weakTo: 'fire',
  },
  {
    // A water-skater: it glides, stops, glides... like it's on ice.
    id: 'glowshroom-skimmer',
    name: 'Skimmer',
    sprite: 'enemy-glowshroom-skimmer',
    armor: 7,
    scrap: 12,
    speed: 135,
    hitRadius: 34,
    wobble: 130,
    attack: { kind: 'ring', every: [2.8, 3.8], bulletSpeed: 210, count: 8 },
    drops: [{ kind: 'shield', chance: 0.15 }],
  },
  {
    // A robot frog sitting on a lily pad, drifting along with the water.
    id: 'glowshroom-croaker',
    name: 'Croaker',
    sprite: 'enemy-glowshroom-croaker',
    armor: 13,
    scrap: 22,
    speed: 8,
    hitRadius: 42,
    wobble: 0,
    attack: { kind: 'aimed', every: [1.6, 2.4], bulletSpeed: 290 },
    drops: [{ kind: 'repair', chance: 0.16 }],
    ground: true,
    turret: 'enemy-glowshroom-croaker-turret',
  },
];

/** GROUND TARGETS: things sitting on the Bog's mud and water, to blow up as you fly over. */
export const GLOWSHROOM_GROUND_TARGETS: GroundTarget[] = [
  {
    id: 'glowshroom-soggy-crate',
    name: 'Soggy Crate',
    kind: 'heap',
    sprite: 'ground-glowshroom-soggy-crate',
    armor: 6,
    scrap: 20,
    hitRadius: 36,
  },
  {
    id: 'glowshroom-snapper',
    name: 'Snapper Pod',
    kind: 'turret',
    sprite: 'ground-glowshroom-snapper',
    gun: 'ground-glowshroom-snapper-gun',
    armor: 10,
    scrap: 15,
    hitRadius: 34,
    attack: { kind: 'aimed', every: [2.5, 3.5], bulletSpeed: 250 },
  },
  {
    id: 'glowshroom-stump-fort',
    name: 'Stump Fort',
    kind: 'base',
    sprite: 'ground-glowshroom-stump-fort',
    armor: 26,
    scrap: 36,
    hitRadius: 50,
    attack: { kind: 'spread', every: [2.5, 3.3], bulletSpeed: 250, count: 3, angle: 16 },
  },
  {
    // A glowshroom that Candela's robots have switched off. Shoot it and it lights
    // up for good, and every moth nearby forgets about you.
    id: 'glowshroom-lantern',
    name: 'Glowshroom',
    kind: 'lantern',
    sprite: 'ground-glowshroom-lantern',
    lit: 'ground-glowshroom-lantern-lit',
    armor: 1,
    scrap: 5,
    hitRadius: 38,
  },
];
