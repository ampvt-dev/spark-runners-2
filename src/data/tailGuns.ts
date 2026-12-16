/**
 * TAIL GUNS (Tyrian's "rear gun").
 * A Tail Gun has two modes. Tap the arrow button on the dashboard (or press T)
 * to switch between them while you fly. Both modes share one power level.
 *
 * On the power curve (see src/data/noseCannons.ts), each mode does about a
 * third (35%) of what its tier's best Nose Cannon does at the same power
 * level, and both modes do about the same. It needs 3.5 energy a second at
 * power 1, and 20 to 28 at power 11 (more for later worlds).
 */
import { climbTail } from '../systems/gunCurve';
import type { Shot, TailGun } from './types';

/** Shots at these angles. 180 = straight back, 90 = right, -90 = left. */
const at = (speed: number, ...angles: number[]): Shot[] =>
  angles.map((a) => ({ angle: a, speed, offsetX: a === 180 ? 0 : Math.sign(a) * 14 }));

export const TAIL_GUNS: TailGun[] = [
  {
    id: 'tail.back-blaster',
    slot: 'tail',
    name: 'Back Blaster',
    blurb: 'Shoots behind you. Or sideways! Sneaky robots beware.',
    icon: 'icon-tail-back-blaster',
    price: 300,
    powerPrice: 90,
    shotSprite: 'shot-player-dash',
    mount: 'mount-tail-back-blaster',
    unlock: { kind: 'level', level: 'rustfall-1' },
    modes: [
      {
        label: 'Back',
        icon: 'icon-tailmode-back',
        levels: [
          /*  1 */ { fireRate: 2.8, energyPerShot: 1.25, damage: 2, shots: at(900, 180) },
          /*  2 */ { fireRate: 3.5, energyPerShot: 1.19, damage: 2, shots: at(900, 180) },
          /*  3 */ { fireRate: 2.2, energyPerShot: 2.25, damage: 2, shots: at(900, 176, 184) },
          /*  4 */ { fireRate: 2.8, energyPerShot: 2.1, damage: 2, shots: at(900, 176, 184) },
          /*  5 */ { fireRate: 4.75, energyPerShot: 1.47, damage: 1, shots: at(900, 170, 180, 190) },
          /*  6 */ { fireRate: 2.95, energyPerShot: 2.83, damage: 2, shots: at(900, 170, 180, 190) },
          /*  7 */ { fireRate: 2.8, energyPerShot: 3.55, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /*  8 */ { fireRate: 3.5, energyPerShot: 3.38, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /*  9 */ { fireRate: 4.5, energyPerShot: 3.13, damage: 2, shots: at(900, 165, 175, 185, 195) },
          /* 10 */ { fireRate: 4.5, energyPerShot: 3.73, damage: 2, shots: at(900, 160, 170, 180, 190, 200) },
          /* 11 */ { fireRate: 5.75, energyPerShot: 3.47, damage: 2, shots: at(900, 160, 170, 180, 190, 200) },
        ],
      },
      {
        label: 'Sides',
        icon: 'icon-tailmode-sides',
        levels: [
          /*  1 */ { fireRate: 2.8, energyPerShot: 1.25, damage: 1, shots: at(900, -90, 90) },
          /*  2 */ { fireRate: 3.5, energyPerShot: 1.19, damage: 1, shots: at(900, -90, 90) },
          /*  3 */ { fireRate: 2.2, energyPerShot: 2.25, damage: 1, shots: at(900, -85, -95, 85, 95) },
          /*  4 */ { fireRate: 2.8, energyPerShot: 2.1, damage: 1, shots: at(900, -85, -95, 85, 95) },
          /*  5 */ { fireRate: 2.35, energyPerShot: 2.99, damage: 1, shots: at(900, -80, -90, -100, 80, 90, 100) },
          /*  6 */ { fireRate: 2.95, energyPerShot: 2.83, damage: 1, shots: at(900, -80, -90, -100, 80, 90, 100) },
          /*  7 */ { fireRate: 3.75, energyPerShot: 2.65, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /*  8 */ { fireRate: 4.75, energyPerShot: 2.49, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /*  9 */ { fireRate: 6, energyPerShot: 2.35, damage: 1, shots: at(900, -60, -90, -120, 60, 90, 120) },
          /* 10 */ { fireRate: 5.5, energyPerShot: 3.05, damage: 1, shots: at(900, -45, -70, -100, -125, 45, 70, 100, 125) },
          /* 11 */ { fireRate: 7, energyPerShot: 2.85, damage: 1, shots: at(900, -45, -70, -100, -125, 45, 70, 100, 125) },
        ],
      },
    ],
  },
  {
    // REAR LANTERN: a big lamp on your tail. One bright beam that goes through
    // robots, or a wide glow that covers everything behind you.
    id: 'tail.rear-lantern',
    slot: 'tail',
    name: 'Rear Lantern',
    blurb: 'A lamp for your tail. Moths think it is lovely.',
    icon: 'icon-tail-rear-lantern',
    price: 900,
    powerPrice: 140,
    shotSprite: 'shot-player-beam',
    mount: 'mount-tail-rear-lantern',
    unlock: { kind: 'level', level: 'glowshroom-3' },
    modes: [
      {
        label: 'Beam',
        icon: 'icon-tailmode-back',
        levels: climbTail(2, [
          { from: 1, fireRate: 3, pierce: 3, shots: at(1200, 180) },
          { from: 5, fireRate: 3, pierce: 4, shots: at(1200, 177, 183) },
          { from: 9, fireRate: 3.5, pierce: 4, shots: at(1200, 174, 180, 186) },
        ]),
      },
      {
        label: 'Glow',
        icon: 'icon-tailmode-wide',
        levels: climbTail(2, [
          { from: 1, fireRate: 2.5, shots: at(850, 150, 180, 210) },
          { from: 4, fireRate: 2.5, shots: at(850, 130, 155, 180, 205, 230) },
          { from: 8, fireRate: 3, shots: at(850, 110, 133, 157, 180, 203, 227, 250) },
        ]),
      },
    ],
  },
  {
    // Ember Forge (World 3)
    id: 'tail.spark-sprinkler',
    slot: 'tail',
    name: 'Spark Sprinkler',
    blurb: 'Waters the garden with sparks. The garden is robots.',
    icon: 'icon-tail-spark-sprinkler',
    price: 1500,
    powerPrice: 200,
    shotSprite: 'shot-player-spark',
    mount: 'mount-tail-spark-sprinkler',
    unlock: { kind: 'level', level: 'emberforge-2' },
    modes: [
      {
        label: 'Sides',
        icon: 'icon-tailmode-sides',
        levels: climbTail(3, [
          { from: 1, fireRate: 3, shots: at(950, -90, 90) },
          { from: 4, fireRate: 3.2, shots: at(950, -100, -80, 80, 100) },
          { from: 8, fireRate: 3.4, shots: at(950, -115, -90, -65, 65, 90, 115) },
        ]),
      },
      {
        label: 'All round',
        icon: 'icon-tailmode-ring',
        levels: climbTail(3, [
          { from: 1, fireRate: 2, shots: at(850, 60, 120, 180, 240, 300) },
          { from: 6, fireRate: 2.2, shots: at(850, 45, 90, 135, 180, 225, 270, 315) },
        ]),
      },
    ],
  },
  {
    // Carnival Comet (World 4): shots that stop and wait for somebody to fly into them
    id: 'tail.mine-layer',
    slot: 'tail',
    name: 'Mine Layer',
    blurb: 'Leaves little surprises behind. Like a very rude chicken.',
    icon: 'icon-tail-mine-layer',
    price: 2400,
    powerPrice: 270,
    shotSprite: 'shot-player-mine',
    mount: 'mount-tail-mine-layer',
    unlock: { kind: 'level', level: 'carnival-2' },
    modes: [
      {
        label: 'Trail',
        icon: 'icon-tailmode-back',
        levels: climbTail(4, [
          { from: 1, fireRate: 1.6, mine: 4, big: 2, shots: at(260, 180) },
          { from: 5, fireRate: 1.8, mine: 4.5, big: 2.1, shots: at(300, 160, 200) },
          { from: 9, fireRate: 2, mine: 5, big: 2.2, shots: at(320, 150, 180, 210) },
        ]),
      },
      {
        label: 'Scatter',
        icon: 'icon-tailmode-ring',
        levels: climbTail(4, [
          { from: 1, fireRate: 0.8, mine: 4, big: 2, shots: at(620, -60, 60) },
          { from: 4, fireRate: 0.8, mine: 4.5, big: 2, shots: at(640, -100, -35, 35, 100) },
          { from: 8, fireRate: 0.9, mine: 5, big: 2.1, shots: at(680, -120, -70, -22, 22, 70, 120) },
        ]),
      },
    ],
  },
  {
    // Geode Mines (World 6): slow, heavy drills that go straight through everything
    id: 'tail.mole-drill',
    slot: 'tail',
    name: 'Mole Drill',
    blurb: 'Goes through robots. And walls. And teatime.',
    icon: 'icon-tail-mole-drill',
    price: 5400,
    powerPrice: 440,
    shotSprite: 'shot-player-drill',
    mount: 'mount-tail-mole-drill',
    unlock: { kind: 'level', level: 'geode-2' },
    modes: [
      {
        label: 'Dig back',
        icon: 'icon-tailmode-back',
        levels: climbTail(6, [
          { from: 1, fireRate: 2, pierce: 6, shots: at(620, 180) },
          { from: 4, fireRate: 2, pierce: 7, shots: at(620, 170, 190) },
          { from: 8, fireRate: 2.2, pierce: 9, shots: at(640, 162, 180, 198) },
        ]),
      },
      {
        label: 'Dig sideways',
        icon: 'icon-tailmode-sides',
        levels: climbTail(6, [
          { from: 1, fireRate: 1.6, pierce: 6, shots: at(620, -90, 90) },
          { from: 5, fireRate: 1.7, pierce: 7, shots: at(620, -105, -75, 75, 105) },
          { from: 9, fireRate: 1.8, pierce: 9, shots: at(640, -115, -90, -65, 65, 90, 115) },
        ]),
      },
    ],
  },
  {
    // The Lantern Ark (World 7): a wide, sparkly tail, like a comet's
    id: 'tail.comet-tail',
    slot: 'tail',
    name: 'Comet Tail',
    blurb: 'Sparkles come out of the back. Pretty AND rude.',
    icon: 'icon-tail-comet-tail',
    price: 7800,
    powerPrice: 500,
    shotSprite: 'shot-player-comet',
    mount: 'mount-tail-comet-tail',
    unlock: { kind: 'level', level: 'ark-2' },
    modes: [
      {
        label: 'Long tail',
        icon: 'icon-tailmode-back',
        levels: climbTail(7, [
          { from: 1, fireRate: 4, shots: at(820, 172, 188) },
          { from: 4, fireRate: 4.5, shots: at(820, 166, 180, 194) },
          { from: 8, fireRate: 5, pierce: 2, shots: at(840, 156, 168, 180, 192, 204) },
        ]),
      },
      {
        label: 'Wide tail',
        icon: 'icon-tailmode-wide',
        levels: climbTail(7, [
          { from: 1, fireRate: 3.5, shots: at(820, -135, 135) },
          { from: 5, fireRate: 4, shots: at(820, -150, -120, 120, 150) },
          { from: 9, fireRate: 4.5, shots: at(840, -160, -130, -100, 100, 130, 160) },
        ]),
      },
    ],
  },
];
