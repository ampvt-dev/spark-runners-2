/**
 * CLOUDTOP ISLES' BOSSES. (How bosses work is at the top of ../rustfall/bosses.ts.)
 *
 *   Postmaster Pelican (mini-boss, Special Delivery): you chase him all level,
 *     and every hit counts (src/systems/chase.ts). Two PROPELLERS hold him up
 *     (WEAK POINTS). His beak SNAPS (a LUNGE), he DROPS parcels, and he SWOOPS
 *     (a CHARGE).
 *   Baron Weathervane (the world's boss): a giant golden rooster on top of the
 *     tallest tower. He tells the wind what to do. Two FANS guard him (WEAK
 *     POINTS), then he makes his own gusts, aims a stolen lighthouse (a SWEEP),
 *     jabs with his arrow (a LUNGE) and... lays eggs. (DROPS.) Nobody knows how.
 */
import type { Boss, BossPart } from '../../types';

/** The light of a stolen lighthouse: pale gold. */
const LIGHTHOUSE = 0xfff0b0;

const PARCEL = 'bosspart-cloudtop-parcel';
const BEAK = 'bosspart-cloudtop-pelican-beak';
const ARROW = 'bosspart-cloudtop-baron-arrow';
const EGG = 'bosspart-cloudtop-golden-egg';

/** The Pelican's two propellers. */
const PROPELLERS: BossPart[] = [
  { id: 'prop-left', sprite: 'bosspart-cloudtop-pelican-propeller', x: -112, y: -6, hitRadius: 42, share: 0.17, weakPoint: true },
  { id: 'prop-right', sprite: 'bosspart-cloudtop-pelican-propeller', x: 112, y: -6, hitRadius: 42, share: 0.17, weakPoint: true, flip: true },
];

/** The Baron's two big fans. */
const fans = (weakPoint: boolean): BossPart[] => [
  { id: 'fan-left', sprite: 'bosspart-cloudtop-baron-fan', x: -186, y: 40, hitRadius: 46, share: 0.15, weakPoint, attack: { kind: 'aimed', every: [2.6, 3.6], bulletSpeed: 280 } },
  { id: 'fan-right', sprite: 'bosspart-cloudtop-baron-fan', x: 186, y: 40, hitRadius: 46, share: 0.15, weakPoint, flip: true, attack: { kind: 'aimed', every: [2.6, 3.6], bulletSpeed: 280 } },
];

export const CLOUDTOP_BOSSES: Boss[] = [
  {
    id: 'cloudtop-pelican-fight',
    name: 'Postmaster Pelican',
    music: 'mini',
    hitRadius: 80,
    scrap: 420,
    intro: "He's turning round! This time he means business!",
    phases: [
      {
        armor: 200,
        sprite: 'miniboss-cloudtop-pelican',
        move: { y: 216, range: 190, rate: 0.7 },
        line: 'Knock off his propellers first! Then he has to flap!',
        parts: PROPELLERS,
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 265, count: 6, angle: 14 },
          { kind: 'drop', every: [5.5, 7.5], sprite: PARCEL, count: 3, shots: 6, say: 'Parcels! Do NOT sign for those!' },
          { kind: 'summon', every: [9, 11], enemy: 'cloudtop-kite', count: 4, formation: 'arc', path: 'sway' },
        ],
      },
      {
        armor: 215,
        sprite: 'miniboss-cloudtop-pelican',
        move: { y: 226, range: 230, rate: 0.95 },
        line: "He's flapping! Pelicans hate flapping!",
        attacks: [
          { kind: 'aimed', every: [0.8, 1.1], bulletSpeed: 320, at: [{ x: -90, y: 30 }, { x: 90, y: 30 }] },
          { kind: 'lunge', every: [5, 7], reach: 560, sprite: BEAK, from: { x: 0, y: 40 }, say: 'SNAP! That beak holds nine letters and one of us!' },
          { kind: 'charge', every: [7, 9], say: 'He is swooping! Get out from under him!' },
          { kind: 'drop', every: [7, 9], sprite: PARCEL, count: 3, shots: 6 },
        ],
      },
    ],
  },
  {
    id: 'cloudtop-baron-weathervane',
    name: 'Baron Weathervane',
    hitRadius: 140,
    scrap: 820,
    intro: 'A giant golden chicken! Do not call him a chicken!',
    music: 'baron',
    phases: [
      {
        armor: 290,
        sprite: 'boss-cloudtop-baron-weathervane',
        move: { y: 262, range: 120, rate: 0.5 },
        spinner: { sprite: 'boss-cloudtop-baron-weathervane-vane', speed: 24 },
        gusts: { every: 8, secs: 2.2, push: 130 },
        line: 'Those fans make the wind! Pop them both first!',
        parts: fans(true),
        attacks: [
          { kind: 'spread', every: [1.5, 2.1], bulletSpeed: 262, count: 7, angle: 12 },
          { kind: 'summon', every: [9, 11], enemy: 'cloudtop-gull', count: 3, formation: 'line', path: 'dive' },
          { kind: 'lunge', every: [5.5, 7.5], reach: 600, sprite: ARROW, from: { x: 0, y: 100 }, say: 'He jabs with his arrow! Dodge sideways!' },
        ],
      },
      {
        armor: 330,
        sprite: 'boss-cloudtop-baron-weathervane-attack',
        move: { y: 266, range: 150, rate: 0.7 },
        spinner: { sprite: 'boss-cloudtop-baron-weathervane-vane', speed: 70 },
        gusts: { every: 9, secs: 2.6, push: 160 },
        line: 'Cock-a-doodle-OH NO! He can do it without the fans!',
        attacks: [
          { kind: 'ring', every: [2.0, 2.6], bulletSpeed: 215, count: 16 },
          { kind: 'aimed', every: [0.9, 1.2], bulletSpeed: 320, at: [{ x: -110, y: 70 }, { x: 110, y: 70 }] },
          { kind: 'sweep', every: [7.5, 9.5], gap: 205, color: LIGHTHOUSE, say: 'He stole a lighthouse! Hide in the gap!' },
        ],
      },
      {
        armor: 370,
        sprite: 'boss-cloudtop-baron-weathervane-damaged',
        move: { y: 262, range: 180, rate: 0.9 },
        spinner: { sprite: 'boss-cloudtop-baron-weathervane-vane', speed: -150 },
        gusts: { every: 10, secs: 2.4, push: 185 },
        line: 'He has no idea which way is north! Finish him!',
        attacks: [
          { kind: 'spiral', every: [0.14, 0.14], bulletSpeed: 210, arms: 3, turn: 16 },
          { kind: 'drop', every: [6, 8], sprite: EGG, count: 3, shots: 7, say: 'He laid an EGG? He is a ROOSTER! Keep back!' },
          { kind: 'lunge', every: [5, 6.5], reach: 640, sprite: ARROW, from: { x: 0, y: 100 } },
          { kind: 'sweep', every: [9, 11], gap: 200, color: LIGHTHOUSE },
        ],
      },
    ],
  },
];
