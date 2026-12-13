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
 * Want to invent a cannon? Copy one, change the id and name, and play
 * with the numbers. Then add its icon to src/data/assets.ts.
 *
 * New cannons go at the END of the list (save codes number them by their place).
 * Why each one is the way it is: design/notes/new-weapons.md.
 */
import type { NoseCannon, Shot } from './types';
import { vShots } from '../systems/shotPatterns';

/** A quick way to write a shot: angle, sideways offset, speed. */
const s = (angle: number, offsetX: number, speed = 1100): Shot => ({ angle, speed, offsetX });

/** A fan of shots at these angles (the offset follows the angle a little). */
const fan = (speed: number, ...angles: number[]): Shot[] => angles.map((a) => s(a, a * 0.6, speed));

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
];
