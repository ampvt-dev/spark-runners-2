/**
 * HULLS (Tyrian's "ship"): armor, speed and looks.
 * The hitbox is the small circle in the middle of the ship, so near-misses
 * really are misses.
 * The decal spot is where stickers from the Paint Shop go, on each wing.
 *
 * Every world's shop has a hull (from Frostline on, added in the depth pass),
 * each a step up: 2 more armor and a bit more speed than the world before.
 * New hulls go at the END of the list (save codes number them by their place).
 *
 * SPARK RUNNERS 2's ships each have a special MOVE (src/data/shipMoves.ts):
 * the round button next to Spark. The first three here came along from
 * Spark Runners 1 and don't have one.
 */
import type { Hull } from './types';

export const HULLS: Hull[] = [
  {
    id: 'hull.scrapper',
    slot: 'hull',
    name: 'Scrapper',
    blurb: 'Built from junk. Flies anyway!',
    icon: 'hull-scrapper-1',
    price: 0,
    unlock: { kind: 'start' },
    armor: 10,
    speed: 900,
    hitRadius: 14,
    sprites: ['hull-scrapper-1', 'hull-scrapper-2', 'hull-scrapper-3', 'hull-scrapper-4'],
    muzzle: { x: 0, y: -38 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 22, y: 9 },
  },
  {
    id: 'hull.dune-hopper',
    slot: 'hull',
    name: 'Dune Hopper',
    blurb: "Light and zippy. Please don't scratch it.",
    icon: 'hull-dune-hopper-1',
    price: 600,
    unlock: { kind: 'level', level: 'rustfall-2' },
    armor: 7,
    speed: 1150,
    hitRadius: 12,
    sprites: ['hull-dune-hopper-1', 'hull-dune-hopper-2', 'hull-dune-hopper-3', 'hull-dune-hopper-4'],
    muzzle: { x: 0, y: -40 },
    thruster: { x: 0, y: 34 },
    decalSpot: { x: 19, y: 15 },
  },
  {
    id: 'hull.tin-turtle',
    slot: 'hull',
    name: 'Tin Turtle',
    blurb: 'Slow, tough, and very proud of its shell.',
    icon: 'hull-tin-turtle-1',
    price: 1300,
    unlock: { kind: 'level', level: 'rustfall-3' },
    armor: 16,
    speed: 720,
    hitRadius: 16,
    sprites: ['hull-tin-turtle-1', 'hull-tin-turtle-2', 'hull-tin-turtle-3', 'hull-tin-turtle-4'],
    muzzle: { x: 0, y: -36 },
    thruster: { x: 0, y: 34 },
    decalSpot: { x: 24, y: 10 },
  },

  // --- Spark Runners 2: every ship has a move -----------------------------------

  {
    id: 'hull.zipwing',
    slot: 'hull',
    name: 'Zipwing',
    blurb: 'Zip Dash: zips sideways so fast, bullets get confused.',
    icon: 'hull-zipwing-1',
    price: 0,
    unlock: { kind: 'start' },
    armor: 9,
    speed: 1050,
    hitRadius: 13,
    sprites: ['hull-zipwing-1', 'hull-zipwing-2', 'hull-zipwing-3', 'hull-zipwing-4'],
    muzzle: { x: 0, y: -40 },
    thruster: { x: 0, y: 36 },
    decalSpot: { x: 21, y: 14 },
    move: 'zip-dash',
  },
  {
    id: 'hull.shellback',
    slot: 'hull',
    name: 'Shellback',
    blurb: 'Bubble Guard: a big bubble that eats bullets for lunch.',
    icon: 'hull-shellback-1',
    price: 0,
    unlock: { kind: 'start' },
    armor: 14,
    speed: 780,
    hitRadius: 16,
    sprites: ['hull-shellback-1', 'hull-shellback-2', 'hull-shellback-3', 'hull-shellback-4'],
    muzzle: { x: 0, y: -36 },
    thruster: { x: 0, y: 34 },
    decalSpot: { x: 25, y: 10 },
    move: 'bubble-guard',
  },
];
