/**
 * NOSE CANNONS (Tyrian's "front gun").
 * Each one has 11 power levels. Higher levels fire more and hit harder,
 * but they also need more energy, so a bigger Power Core helps.
 *
 * THE POWER CURVE: every cannon sits on one curve, so a cannon from a later
 * world is always a real step up (tiers: src/data/tiers.ts).
 *  - A tier's best cannon does about 16 damage a second at power 1 in
 *    Rustfall (tier 1), and 1.5 times as much for each tier after that.
 *  - Each power level adds about a quarter (power 11 is about 10 times power 1).
 *  - Every cannon needs about 12.75 energy a second at power 1. At power 11 it
 *    needs about what its own tier's best Power Core makes (src/data/cores.ts).
 * Each cannon keeps its own style (fan, V, saw, missiles...), so some are a
 * little under the curve: the Rivet Blaster, the Scatter Pipe (it hits
 * everything, so each shot is weaker), the Bolt Driver and the Wishbone.
 * Ship Power (src/systems/power.ts) adds it all up.
 *
 * Cannons from Glowshroom Bog on use climb() (src/systems/gunCurve.ts): you say
 * what it SHOOTS, and it works out the damage and the energy for all 11 levels.
 *
 * Want to invent a cannon? Copy one, change the id and name, and play
 * with the numbers. Then add its icon to src/data/assets.ts.
 *
 * New cannons go at the END of the list (save codes number them by their place).
 * Why each one is the way it is: design/notes/new-weapons.md.
 */
import type { NoseCannon, PopStats, Shot } from './types';
import { climb } from '../systems/gunCurve';
import { vShots } from '../systems/shotPatterns';

/** A quick way to write a shot: angle, sideways offset, speed. */
const s = (angle: number, offsetX: number, speed = 1100): Shot => ({ angle, speed, offsetX });

/** A fan of shots at these angles (the offset follows the angle a little). */
const fan = (speed: number, ...angles: number[]): Shot[] => angles.map((a) => s(a, a * 0.6, speed));

/** A boomerang cuts through every robot in its way. */
const CUTS_ALL = 99;

/** What a Popcorn Popper kernel pops into: 4 little shots that each do `damage`. */
const pops = (damage: number): PopStats => ({ after: 0.45, count: 4, spread: 33, speed: 900, damage });
/** A crystal (the Crystal Chucker): it shatters into `count` shards that fly off up to `spread` degrees each way. */
const shatter = (count: number, spread: number, damage: number): PopStats => ({ after: 0.75, count, spread, speed: 820, damage, look: 'shot-player-shard' });

/** A clock going off (the Alarm Clock): `count` rings of sound fly out, evenly, in EVERY direction. */
const brrring = (count: number, damage: number): PopStats => ({ after: 0.6, count, spread: (180 * (count - 1)) / count, speed: 640, damage, look: 'shot-player-brrring' });

export const NOSE_CANNONS: NoseCannon[] = [
  {
    id: 'nose.rivet-blaster',
    slot: 'nose',
    name: 'Rivet Blaster',
    blurb: 'Fires straight rivets. Simple and trusty.',
    icon: 'icon-nose-rivet-blaster',
    price: 0,
    powerPrice: 100,
    shotSprite: 'shot-player-dash',
    unlock: { kind: 'start' },
    levels: [
      /*  1 */ { fireRate: 7, energyPerShot: 1.82, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  2 */ { fireRate: 8.75, energyPerShot: 1.62, damage: 1, shots: [s(0, -10), s(0, 10)] },
      /*  3 */ { fireRate: 7.5, energyPerShot: 2.11, damage: 1, shots: [s(0, -16), s(0, 0), s(0, 16)] },
      /*  4 */ { fireRate: 9.25, energyPerShot: 1.91, damage: 1, shots: [s(-4, -16), s(0, 0), s(4, 16)] },
      /*  5 */ { fireRate: 8.75, energyPerShot: 2.25, damage: 1, shots: [s(-5, -22), s(0, -8), s(0, 8), s(5, 22)] },
      /*  6 */ { fireRate: 5.5, energyPerShot: 4, damage: 2, shots: [s(-6, -22), s(0, -8), s(0, 8), s(6, 22)] },
      /*  7 */ { fireRate: 5.5, energyPerShot: 4.46, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  8 */ { fireRate: 7, energyPerShot: 3.91, damage: 2, shots: [s(-8, -24), s(-3, -12), s(0, 0), s(3, 12), s(8, 24)] },
      /*  9 */ { fireRate: 9, energyPerShot: 3.39, damage: 2, shots: [s(-10, -26), s(-4, -12), s(0, 0), s(4, 12), s(10, 26)] },
      /* 10 */ { fireRate: 9.25, energyPerShot: 3.68, damage: 2, shots: [s(-12, -28), s(-6, -18), s(-2, -6), s(2, 6), s(6, 18), s(12, 28)] },
      /* 11 */ { fireRate: 10, energyPerShot: 3.8, damage: 2, shots: [s(-14, -30), s(-8, -20), s(-3, -10), s(0, 0), s(3, 10), s(8, 20), s(14, 30)] },
    ],
  },
  {
    id: 'nose.scatter-pipe',
    slot: 'nose',
    name: 'Scatter Pipe',
    blurb: 'Sprays pellets everywhere. Aiming is optional!',
    icon: 'icon-nose-scatter-pipe',
    price: 500,
    powerPrice: 120,
    shotSprite: 'shot-player-pellet',
    mount: 'mount-nose-scatter-pipe',
    unlock: { kind: 'level', level: 'rustfall-1' },
    levels: [
      /*  1 */ { fireRate: 4.25, energyPerShot: 3, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  2 */ { fireRate: 5.5, energyPerShot: 2.58, damage: 1, shots: fan(950, -12, 0, 12) },
      /*  3 */ { fireRate: 5, energyPerShot: 3.17, damage: 1, shots: fan(950, -18, -6, 6, 18) },
      /*  4 */ { fireRate: 5, energyPerShot: 3.53, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  5 */ { fireRate: 6.5, energyPerShot: 3.03, damage: 1, shots: fan(950, -20, -10, 0, 10, 20) },
      /*  6 */ { fireRate: 6.75, energyPerShot: 3.26, damage: 1, shots: fan(950, -25, -15, -5, 5, 15, 25) },
      /*  7 */ { fireRate: 7.25, energyPerShot: 3.38, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  8 */ { fireRate: 9.25, energyPerShot: 2.96, damage: 1, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /*  9 */ { fireRate: 10.25, energyPerShot: 2.97, damage: 1, shots: fan(950, -28, -20, -12, -4, 4, 12, 20, 28) },
      /* 10 */ { fireRate: 7.25, energyPerShot: 4.69, damage: 2, shots: fan(950, -27, -18, -9, 0, 9, 18, 27) },
      /* 11 */ { fireRate: 7.25, energyPerShot: 5.24, damage: 2, shots: fan(950, -32, -24, -16, -8, 0, 8, 16, 24, 32) },
    ],
  },
  {
    id: 'nose.bolt-driver',
    slot: 'nose',
    name: 'Bolt Driver',
    blurb: 'Big bolts that punch through robots. Ka-chunk!',
    icon: 'icon-nose-bolt-driver',
    price: 1100,
    powerPrice: 160,
    shotSprite: 'shot-player-bolt',
    mount: 'mount-nose-bolt-driver',
    unlock: { kind: 'level', level: 'rustfall-3' },
    levels: [
      /*  1 */ { fireRate: 4.5, energyPerShot: 2.83, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  2 */ { fireRate: 5.75, energyPerShot: 2.47, damage: 3, pierce: 2, shots: [s(0, 0, 1400)] },
      /*  3 */ { fireRate: 5, energyPerShot: 3.17, damage: 4, pierce: 3, shots: [s(0, 0, 1400)] },
      /*  4 */ { fireRate: 4.25, energyPerShot: 4.16, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  5 */ { fireRate: 5.25, energyPerShot: 3.75, damage: 3, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  6 */ { fireRate: 5, energyPerShot: 4.4, damage: 4, pierce: 3, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  7 */ { fireRate: 5.75, energyPerShot: 4.26, damage: 4, pierce: 4, shots: [s(0, -12, 1400), s(0, 12, 1400)] },
      /*  8 */ { fireRate: 5, energyPerShot: 5.47, damage: 4, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /*  9 */ { fireRate: 5, energyPerShot: 6.1, damage: 5, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 10 */ { fireRate: 6.25, energyPerShot: 5.45, damage: 5, pierce: 4, shots: [s(-3, -16, 1400), s(0, 0, 1400), s(3, 16, 1400)] },
      /* 11 */ { fireRate: 6.5, energyPerShot: 5.84, damage: 6, pierce: 5, shots: [s(-5, -20, 1400), s(0, 0, 1400), s(5, 20, 1400)] },
    ],
  },

  // --- Added after the kids asked for "weird on-theme weapons" -------------------

  {
    // A SAW, not a gun: no bullets at all. A spinning wrench-blade in front of
    // the nose bites every robot it touches. Fly close! (src/systems/saw.ts)
    // fireRate = bites per second, energyPerShot = energy per bite (only when it bites),
    // damage = per bite. From power 5 it also chews up robot bullets.
    id: 'nose.wrench-saw',
    slot: 'nose',
    name: 'Wrench Saw',
    blurb: 'A spinning wrench buzzsaw. Get close and chew robots!',
    icon: 'icon-nose-wrench-saw',
    price: 1400,
    powerPrice: 170,
    shotSprite: 'blade-wrench-saw', // for a saw: the blade (the game spins it)
    mount: 'mount-nose-wrench-saw',
    unlock: { kind: 'level', level: 'rustfall-4' },
    levels: [
      /*  1 */ { fireRate: 8, energyPerShot: 1.59, damage: 2, shots: [], saw: { reach: 40, radius: 30 } },
      /*  2 */ { fireRate: 6.75, energyPerShot: 2.1, damage: 3, shots: [], saw: { reach: 41, radius: 31 } },
      /*  3 */ { fireRate: 8.5, energyPerShot: 1.86, damage: 3, shots: [], saw: { reach: 42, radius: 32 } },
      /*  4 */ { fireRate: 8, energyPerShot: 2.21, damage: 4, shots: [], saw: { reach: 43, radius: 33 } },
      /*  5 */ { fireRate: 10, energyPerShot: 1.97, damage: 4, shots: [], saw: { reach: 44, radius: 34, eatsShots: true } },
      /*  6 */ { fireRate: 10.25, energyPerShot: 2.14, damage: 5, shots: [], saw: { reach: 45, radius: 35, eatsShots: true } },
      /*  7 */ { fireRate: 10.75, energyPerShot: 2.28, damage: 6, shots: [], saw: { reach: 46, radius: 36, eatsShots: true } },
      /*  8 */ { fireRate: 11.5, energyPerShot: 2.38, damage: 7, shots: [], saw: { reach: 47, radius: 37, eatsShots: true } },
      /*  9 */ { fireRate: 11.25, energyPerShot: 2.71, damage: 9, shots: [], saw: { reach: 48, radius: 38, eatsShots: true } },
      /* 10 */ { fireRate: 11.75, energyPerShot: 2.89, damage: 11, shots: [], saw: { reach: 49, radius: 39, eatsShots: true } },
      /* 11 */ { fireRate: 11.5, energyPerShot: 3.3, damage: 14, shots: [], saw: { reach: 50, radius: 40, eatsShots: true } },
    ],
  },
  {
    // A V of shots, like a wishbone: two arms angled out from the nose, and
    // NOTHING up the middle. Put a robot on an arm! Up close, both arms hit.
    // (The Scatter Pipe sprays a fan; this fires two strong arms with a gap.)
    id: 'nose.wishbone',
    slot: 'nose',
    name: 'Wishbone',
    blurb: 'Shoots a V. Line robots up on the arms!',
    icon: 'icon-nose-wishbone',
    price: 800,
    powerPrice: 140,
    shotSprite: 'shot-player-chevron',
    mount: 'mount-nose-wishbone',
    unlock: { kind: 'level', level: 'rustfall-2' },
    levels: [
      /*  1 */ { fireRate: 7.5, energyPerShot: 1.7, damage: 1, shots: vShots(1150, [10, 1]) },
      /*  2 */ { fireRate: 9.5, energyPerShot: 1.49, damage: 1, shots: vShots(1150, [10, 1]) },
      /*  3 */ { fireRate: 12, energyPerShot: 1.32, damage: 1, shots: vShots(1150, [11, 1]) },
      /*  4 */ { fireRate: 7.5, energyPerShot: 2.35, damage: 2, shots: vShots(1150, [11, 1]) },
      /*  5 */ { fireRate: 9.5, energyPerShot: 2.07, damage: 2, shots: vShots(1150, [12, 1]) },
      /*  6 */ { fireRate: 6, energyPerShot: 3.66, damage: 2, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  7 */ { fireRate: 7.5, energyPerShot: 3.27, damage: 2, shots: vShots(1150, [12, 1], [24, 1]) },
      /*  8 */ { fireRate: 9.5, energyPerShot: 2.88, damage: 2, shots: vShots(1150, [13, 1], [26, 1]) },
      /*  9 */ { fireRate: 8, energyPerShot: 3.81, damage: 3, shots: vShots(1150, [13, 1], [26, 1]) },
      /* 10 */ { fireRate: 6.75, energyPerShot: 5.04, damage: 3, shots: vShots(1150, [13, 2], [26, 1]) },
      /* 11 */ { fireRate: 9.5, energyPerShot: 4, damage: 2, shots: vShots(1150, [14, 2], [28, 1], [42, 1]) },
    ],
  },

  // --- Spark Runners 2 (design/sequel/spark-runners-2.md section 5) ------------

  {
    // LIGHTNING: the bolt hits one robot, then the zap hops to the nearest one,
    // and on again (3 robots, up to 5 at the top power levels). Great in a
    // crowd, so-so against one big robot. (src/systems/zap.ts)
    id: 'nose.lightning-fork',
    slot: 'nose',
    name: 'Lightning Fork',
    blurb: 'Zaps hop from robot to robot. Pass it on!',
    icon: 'icon-nose-lightning-fork',
    price: 900,
    powerPrice: 150,
    shotSprite: 'shot-player-zap',
    mount: 'mount-nose-lightning-fork',
    unlock: { kind: 'level', level: 'rustfall-1' },
    levels: [
      /*  1 */ { fireRate: 4.25, energyPerShot: 3, damage: 3, shots: [s(0, 0, 1500)], zap: { robots: 3, reach: 190 } },
      /*  2 */ { fireRate: 5.25, energyPerShot: 2.7, damage: 3, shots: [s(0, 0, 1500)], zap: { robots: 3, reach: 195 } },
      /*  3 */ { fireRate: 5, energyPerShot: 3.16, damage: 4, shots: [s(0, 0, 1500)], zap: { robots: 3, reach: 200 } },
      /*  4 */ { fireRate: 5, energyPerShot: 3.54, damage: 5, shots: [s(0, 0, 1500)], zap: { robots: 3, reach: 205 } },
      /*  5 */ { fireRate: 5.75, energyPerShot: 3.43, damage: 5, shots: [s(0, 0, 1500)], zap: { robots: 4, reach: 210 } },
      /*  6 */ { fireRate: 6.25, energyPerShot: 3.52, damage: 6, shots: [s(0, 0, 1500)], zap: { robots: 4, reach: 215 } },
      /*  7 */ { fireRate: 6.5, energyPerShot: 3.77, damage: 7, shots: [s(0, 0, 1500)], zap: { robots: 4, reach: 220 } },
      /*  8 */ { fireRate: 6.5, energyPerShot: 4.22, damage: 9, shots: [s(0, 0, 1500)], zap: { robots: 4, reach: 225 } },
      /*  9 */ { fireRate: 6.75, energyPerShot: 4.52, damage: 11, shots: [s(0, 0, 1500)], zap: { robots: 5, reach: 230 } },
      /* 10 */ { fireRate: 7.25, energyPerShot: 4.69, damage: 13, shots: [s(0, 0, 1500)], zap: { robots: 5, reach: 235 } },
      /* 11 */ { fireRate: 7.25, energyPerShot: 5.24, damage: 16, shots: [s(0, 0, 1500)], zap: { robots: 5, reach: 240 } },
    ],
  },
  {
    // BOOMERANGS: big slow blades that cut through every robot on the way out,
    // turn round, and cut through them all again on the way back to your ship.
    // Move while they're out and they follow you home! (src/systems/boomerang.ts)
    id: 'nose.boomerang-blades',
    slot: 'nose',
    name: 'Boomerang Blades',
    blurb: 'Spin out, spin back. Robots get hit twice!',
    icon: 'icon-nose-boomerang-blades',
    price: 650,
    powerPrice: 140,
    shotSprite: 'shot-player-boomerang',
    mount: 'mount-nose-boomerang-blades',
    unlock: { kind: 'start' },
    levels: [
      /*  1 */ { fireRate: 1.6, energyPerShot: 7.97, damage: 5, pierce: CUTS_ALL, shots: [s(0, 0, 900)], boomerang: { outSecs: 0.9, size: 20 } },
      /*  2 */ { fireRate: 1.6, energyPerShot: 8.87, damage: 6, pierce: CUTS_ALL, shots: [s(0, 0, 900)], boomerang: { outSecs: 0.9, size: 20 } },
      /*  3 */ { fireRate: 1.75, energyPerShot: 9.03, damage: 7, pierce: CUTS_ALL, shots: [s(0, 0, 900)], boomerang: { outSecs: 0.9, size: 21 } },
      /*  4 */ { fireRate: 1.5, energyPerShot: 11.8, damage: 5, pierce: CUTS_ALL, shots: [s(-9, -14, 900), s(9, 14, 900)], boomerang: { outSecs: 0.9, size: 21 } },
      /*  5 */ { fireRate: 1.6, energyPerShot: 12.31, damage: 6, pierce: CUTS_ALL, shots: [s(-9, -14, 900), s(9, 14, 900)], boomerang: { outSecs: 0.9, size: 22 } },
      /*  6 */ { fireRate: 1.75, energyPerShot: 12.57, damage: 7, pierce: CUTS_ALL, shots: [s(-9, -14, 900), s(9, 14, 900)], boomerang: { outSecs: 0.9, size: 22 } },
      /*  7 */ { fireRate: 1.75, energyPerShot: 14, damage: 9, pierce: CUTS_ALL, shots: [s(-9, -14, 900), s(9, 14, 900)], boomerang: { outSecs: 0.95, size: 23 } },
      /*  8 */ { fireRate: 1.6, energyPerShot: 17.12, damage: 8, pierce: CUTS_ALL, shots: [s(-16, -20, 900), s(0, 0, 900), s(16, 20, 900)], boomerang: { outSecs: 0.95, size: 24 } },
      /*  9 */ { fireRate: 1.65, energyPerShot: 18.48, damage: 10, pierce: CUTS_ALL, shots: [s(-16, -20, 900), s(0, 0, 900), s(16, 20, 900)], boomerang: { outSecs: 0.95, size: 24 } },
      /* 10 */ { fireRate: 1.75, energyPerShot: 19.43, damage: 12, pierce: CUTS_ALL, shots: [s(-16, -20, 900), s(0, 0, 900), s(16, 20, 900)], boomerang: { outSecs: 1, size: 25 } },
      /* 11 */ { fireRate: 1.85, energyPerShot: 20.54, damage: 14, pierce: CUTS_ALL, shots: [s(-16, -20, 900), s(0, 0, 900), s(16, 20, 900)], boomerang: { outSecs: 1, size: 26 } },
    ],
  },
  {
    // POPCORN: a kernel flies up, then POP! It turns into 4 little shots that
    // fan out. Hit a robot with the kernel and it pops right there, showering
    // the robots behind it. (src/systems/popcorn.ts)
    id: 'nose.popcorn-popper',
    slot: 'nose',
    name: 'Popcorn Popper',
    blurb: 'Kernels pop into little shots. Butter not included.',
    icon: 'icon-nose-popcorn-popper',
    price: 400,
    powerPrice: 120,
    shotSprite: 'shot-player-kernel',
    mount: 'mount-nose-popcorn-popper',
    unlock: { kind: 'start' },
    levels: [
      /*  1 */ { fireRate: 3.75, energyPerShot: 3.4, damage: 2, shots: [s(0, 0, 620)], popcorn: pops(1) },
      /*  2 */ { fireRate: 4.75, energyPerShot: 2.99, damage: 2, shots: [s(0, 0, 620)], popcorn: pops(1) },
      /*  3 */ { fireRate: 6, energyPerShot: 2.63, damage: 2, shots: [s(0, 0, 620)], popcorn: pops(1) },
      /*  4 */ { fireRate: 5, energyPerShot: 3.54, damage: 2, shots: [s(0, 0, 620)], popcorn: pops(2) },
      /*  5 */ { fireRate: 6.25, energyPerShot: 3.15, damage: 2, shots: [s(0, 0, 620)], popcorn: pops(2) },
      /*  6 */ { fireRate: 6, energyPerShot: 3.67, damage: 4, shots: [s(0, 0, 620)], popcorn: pops(2) },
      /*  7 */ { fireRate: 5, energyPerShot: 4.9, damage: 2, shots: [s(-5, -16, 620), s(5, 16, 620)], popcorn: pops(2) },
      /*  8 */ { fireRate: 6.25, energyPerShot: 4.38, damage: 2, shots: [s(-5, -16, 620), s(5, 16, 620)], popcorn: pops(2) },
      /*  9 */ { fireRate: 6, energyPerShot: 5.08, damage: 4, shots: [s(-5, -16, 620), s(5, 16, 620)], popcorn: pops(2) },
      /* 10 */ { fireRate: 6, energyPerShot: 5.67, damage: 4, shots: [s(-5, -16, 620), s(5, 16, 620)], popcorn: pops(3) },
      /* 11 */ { fireRate: 5.75, energyPerShot: 6.61, damage: 5, shots: [s(-5, -16, 620), s(5, 16, 620)], popcorn: pops(4) },
    ],
  },
  // --- Glowshroom Bog (tier 2) --------------------------------------------------------
  {
    // YO-YO: a boomerang on a string. It doesn't go as far, but it snaps straight
    // back, so it's out and home again in a blink. Walk the dog!
    id: 'nose.yoyo-cannon',
    slot: 'nose',
    name: 'Yo-Yo Cannon',
    blurb: 'Out on a string, SNAP, back again. Bonks twice!',
    icon: 'icon-nose-yoyo-cannon',
    price: 1900,
    powerPrice: 190,
    shotSprite: 'shot-player-yoyo',
    mount: 'mount-nose-yoyo-cannon',
    unlock: { kind: 'level', level: 'glowshroom-1' },
    levels: climb(2, 1, [
      { from: 1, fireRate: 2.2, pierce: CUTS_ALL, string: true, shots: [s(0, 0, 1150)], boomerang: { outSecs: 0.42, size: 21 } },
      { from: 4, fireRate: 2.2, pierce: CUTS_ALL, string: true, shots: [s(-7, -14, 1150), s(7, 14, 1150)], boomerang: { outSecs: 0.44, size: 21 } },
      { from: 8, fireRate: 2.4, pierce: CUTS_ALL, string: true, shots: [s(-13, -20, 1150), s(0, 0, 1200), s(13, 20, 1150)], boomerang: { outSecs: 0.46, size: 23 } },
    ]),
  },
  {
    // PAPER PLANES: they're slow, but they curve toward robots all by themselves.
    id: 'nose.paper-plane-pod',
    slot: 'nose',
    name: 'Paper Plane Pod',
    blurb: 'Planes that curve toward robots. Made from homework.',
    icon: 'icon-nose-paper-plane-pod',
    price: 2200,
    powerPrice: 200,
    shotSprite: 'shot-player-plane',
    mount: 'mount-nose-paper-plane-pod',
    unlock: { kind: 'level', level: 'glowshroom-2' },
    levels: climb(2, 0.92, [
      { from: 1, fireRate: 4, seek: 1.8, shots: fan(680, -14, 14) },
      { from: 4, fireRate: 4, seek: 2, shots: fan(680, -20, 0, 20) },
      { from: 8, fireRate: 4.5, seek: 2.2, shots: fan(700, -30, -12, 0, 12, 30) },
    ]),
  },
  // --- Ember Forge (tier 3) -----------------------------------------------------------
  {
    // SNOWBALLS: big, slow and COLD. Robots they hit get chilly and slow down, and
    // most of the Forge's robots are weak to frost.
    id: 'nose.snowball-cannon',
    slot: 'nose',
    name: 'Snowball Cannon',
    blurb: 'Big cold snowballs. Robots go "brrr" and slow down.',
    icon: 'icon-nose-snowball-cannon',
    price: 3000,
    powerPrice: 270,
    shotSprite: 'shot-player-snowball',
    mount: 'mount-nose-snowball-cannon',
    unlock: { kind: 'level', level: 'emberforge-1' },
    levels: climb(3, 0.92, [
      { from: 1, fireRate: 3.2, freeze: 1.2, shots: [s(0, 0, 820)] },
      { from: 3, fireRate: 3.4, freeze: 1.3, shots: [s(-2, -13, 820), s(2, 13, 820)] },
      { from: 7, fireRate: 3.6, freeze: 1.4, shots: [s(-7, -22, 820), s(0, 0, 840), s(7, 22, 820)] },
      { from: 10, fireRate: 4, freeze: 1.5, shots: [s(-11, -30, 820), s(-3, -11, 840), s(3, 11, 840), s(11, 30, 820)] },
    ]),
  },
  {
    // EMBER SPITTER: quick little embers that set robots on fire. They keep burning
    // after you've stopped shooting at them, so spread it around!
    id: 'nose.ember-spitter',
    slot: 'nose',
    name: 'Ember Spitter',
    blurb: 'Spits embers. Robots keep burning. Toast, anyone?',
    icon: 'icon-nose-ember-spitter',
    price: 3400,
    powerPrice: 280,
    shotSprite: 'shot-player-ember',
    mount: 'mount-nose-ember-spitter',
    unlock: { kind: 'level', level: 'emberforge-3' },
    levels: climb(3, 1, [
      { from: 1, fireRate: 6, burn: { secs: 2, perSec: 0.5 }, shots: [s(-3, -8, 980), s(3, 8, 980)] },
      { from: 4, fireRate: 6.5, burn: { secs: 2, perSec: 0.5 }, shots: fan(980, -8, 0, 8) },
      { from: 8, fireRate: 7, burn: { secs: 2.5, perSec: 0.5 }, shots: fan(1000, -13, -6, 0, 6, 13) },
    ]),
  },
  // --- Carnival Comet (tier 4) --------------------------------------------------------
  {
    // PINBALL: steel balls that bounce off the sides and the top, again and again.
    // Every bounce lets them hit everybody once more. Ding! Ding! Ding!
    id: 'nose.pinball-launcher',
    slot: 'nose',
    name: 'Pinball Launcher',
    blurb: 'Balls bounce off the walls. High score: you!',
    icon: 'icon-nose-pinball-launcher',
    price: 4400,
    powerPrice: 370,
    shotSprite: 'shot-player-pinball',
    mount: 'mount-nose-pinball-launcher',
    unlock: { kind: 'level', level: 'carnival-1' },
    levels: climb(4, 0.92, [
      { from: 1, fireRate: 4, bounce: 3, shots: fan(900, -9, 9) },
      { from: 4, fireRate: 4, bounce: 4, shots: fan(920, -16, 0, 16) },
      { from: 8, fireRate: 4.5, bounce: 5, shots: fan(940, -26, -9, 9, 26) },
    ]),
  },
  {
    // DISCO: a big slow ball of light. When it hits, it splits in two and the party spreads.
    id: 'nose.disco-blaster',
    slot: 'nose',
    name: 'Disco Blaster',
    blurb: 'Disco balls that split in two. Robots hate dancing.',
    icon: 'icon-nose-disco-blaster',
    price: 4900,
    powerPrice: 390,
    shotSprite: 'shot-player-disco',
    mount: 'mount-nose-disco-blaster',
    unlock: { kind: 'level', level: 'carnival-3' },
    levels: climb(4, 1, [
      { from: 1, fireRate: 3, big: 1.7, splits: 0.5, shots: [s(0, 0, 760)] },
      { from: 4, fireRate: 3, big: 1.7, splits: 0.5, shots: [s(-2, -18, 760), s(2, 18, 760)] },
      { from: 8, fireRate: 3.2, big: 1.8, splits: 0.55, shots: [s(-8, -28, 760), s(0, 0, 790), s(8, 28, 760)] },
    ]),
  },
  // --- Cloudtop Isles (tier 5) -------------------------------------------------------
  {
    // LIGHTHOUSE: a fast stream of light that swings from side to side all by itself.
    // It covers the whole sky, but not all at once. Watch where it's pointing!
    id: 'nose.lighthouse-beam',
    slot: 'nose',
    name: 'Lighthouse Beam',
    blurb: 'Swings left, swings right. Ships love it. Robots do not.',
    icon: 'icon-nose-lighthouse-beam',
    price: 6200,
    powerPrice: 500,
    shotSprite: 'shot-player-lamplight',
    mount: 'mount-nose-lighthouse-beam',
    unlock: { kind: 'level', level: 'cloudtop-1' },
    levels: climb(5, 1, [
      { from: 1, fireRate: 11, pierce: 2, swing: { angle: 15, secs: 2 }, shots: [s(0, 0, 1250)] },
      { from: 4, fireRate: 11, pierce: 2, swing: { angle: 18, secs: 1.8 }, shots: [s(0, -9, 1250), s(0, 9, 1250)] },
      { from: 8, fireRate: 12, pierce: 3, swing: { angle: 21, secs: 1.6 }, shots: [s(-2, -14, 1250), s(0, 0, 1280), s(2, 14, 1250)] },
    ]),
  },
  {
    // THUNDER WHISTLE: PHWEEEET! Lightning hops a long, long way from robot to robot.
    id: 'nose.thunder-whistle',
    slot: 'nose',
    name: 'Thunder Whistle',
    blurb: 'PHWEET! Lightning hops along the whole queue.',
    icon: 'icon-nose-thunder-whistle',
    price: 6800,
    powerPrice: 530,
    shotSprite: 'shot-player-toot',
    mount: 'mount-nose-thunder-whistle',
    unlock: { kind: 'level', level: 'cloudtop-3' },
    levels: climb(5, 1, [
      { from: 1, fireRate: 3.4, zap: { robots: 3, reach: 220, share: 0.6 }, shots: [s(0, 0, 980)] },
      { from: 4, fireRate: 3.4, zap: { robots: 4, reach: 240, share: 0.6 }, shots: [s(0, -16, 980), s(0, 16, 980)] },
      { from: 8, fireRate: 3.6, zap: { robots: 5, reach: 260, share: 0.65 }, shots: fan(980, -9, 0, 9) },
    ]),
  },
  // --- Geode Mines (tier 6) ----------------------------------------------------------
  {
    // VORTEX: a big slow orb that sucks robots in as it floats past. Once they're all
    // in a clump, it goes through the lot. (src/systems/vortex.ts)
    id: 'nose.vortex-vac',
    slot: 'nose',
    name: 'Vortex Vac',
    blurb: 'Sucks robots into a heap. Also finds lost coins.',
    icon: 'icon-nose-vortex-vac',
    price: 9200,
    powerPrice: 680,
    shotSprite: 'shot-player-vortex',
    mount: 'mount-nose-vortex-vac',
    unlock: { kind: 'level', level: 'geode-1' },
    levels: climb(6, 1, [
      { from: 1, fireRate: 1.8, pierce: 5, vortex: { reach: 150, pull: 170 }, shots: [s(0, 0, 420)] },
      { from: 4, fireRate: 2, pierce: 6, vortex: { reach: 170, pull: 190 }, shots: [s(-7, -14, 420), s(7, 14, 420)] },
      { from: 8, fireRate: 2.2, pierce: 8, vortex: { reach: 190, pull: 210 }, shots: fan(430, -14, 0, 14) },
    ]),
  },
  {
    // CRYSTAL: one big heavy crystal. When it hits, it shatters and the shards fly everywhere.
    id: 'nose.crystal-chucker',
    slot: 'nose',
    name: 'Crystal Chucker',
    blurb: 'Throws posh rocks. They break into tiny posh rocks.',
    icon: 'icon-nose-crystal-chucker',
    price: 9900,
    powerPrice: 720,
    shotSprite: 'shot-player-crystal',
    mount: 'mount-nose-crystal-chucker',
    unlock: { kind: 'level', level: 'geode-3' },
    levels: climb(6, 1, [
      { from: 1, fireRate: 3, popcorn: shatter(6, 80, 0.3), shots: [s(0, 0, 900)] },
      { from: 4, fireRate: 3, popcorn: shatter(6, 90, 0.3), shots: [s(0, -18, 900), s(0, 18, 900)] },
      { from: 8, fireRate: 3.2, popcorn: shatter(8, 120, 0.25), shots: fan(920, -9, 0, 9) },
    ]),
  },
  // --- The Lantern Ark (tier 7) ------------------------------------------------------
  {
    // LEGENDARY. A beam of real sunshine: the longer nothing hits you, the wider it gets.
    // A hit empties the Streak meter, and then it starts small again. (sunnySize, src/systems/streak.ts)
    id: 'nose.sunbeam',
    slot: 'nose',
    name: 'Sunbeam',
    blurb: 'The longer you dodge, the bigger it shines!',
    icon: 'icon-nose-sunbeam',
    price: 15000,
    powerPrice: 800,
    shotSprite: 'shot-player-sunbeam',
    mount: 'mount-nose-sunbeam',
    unlock: { kind: 'level', level: 'ark-1' },
    levels: climb(7, 1, [
      { from: 1, fireRate: 4.5, pierce: 3, sunny: 2.2, shots: [s(0, 0, 1250)] },
      { from: 4, fireRate: 4.5, pierce: 3, sunny: 2.4, shots: [s(0, -15, 1250), s(0, 15, 1250)] },
      { from: 8, fireRate: 5, pierce: 4, sunny: 2.6, shots: [s(-4, -24, 1250), s(0, 0, 1300), s(4, 24, 1250)] },
    ]),
  },
  // --- Midnight mode (tier 8) ----------------------------------------------------------
  {
    // Little clocks that bounce off the walls. When one hits something (or runs out of time) it goes BRRRING.
    id: 'nose.alarm-clock',
    slot: 'nose',
    name: 'Alarm Clock',
    blurb: 'Throws tiny clocks. They go BRRRING at robots.',
    icon: 'icon-nose-alarm-clock',
    price: 21000,
    powerPrice: 900,
    shotSprite: 'shot-player-clock',
    mount: 'mount-nose-alarm-clock',
    unlock: { kind: 'supernova' },
    levels: climb(8, 1, [
      { from: 1, fireRate: 3, bounce: 1, popcorn: brrring(6, 0.3), shots: [s(0, 0, 880)] },
      { from: 4, fireRate: 3, bounce: 1, popcorn: brrring(8, 0.25), shots: [s(-6, -16, 880), s(6, 16, 880)] },
      { from: 8, fireRate: 3.2, bounce: 2, popcorn: brrring(8, 0.25), shots: fan(900, -13, 0, 13) },
    ]),
  },
];
