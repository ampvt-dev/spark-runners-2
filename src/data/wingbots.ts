/**
 * WINGBOTS: little helper bots that fly next to your ship.
 * You have a left and a right wing slot, and each takes any Wingbot.
 * They run on their own batteries, so they never use the Power Core.
 *
 * On the power curve (see src/data/noseCannons.ts), a tier's best Wingbot
 * does about 8 damage a second in Rustfall (tier 1), and 1.5 times as much
 * for each tier after that (src/data/tiers.ts). Saws only bite when they
 * touch, so they sit a little lower.
 *
 * New Wingbots go at the END of the list (save codes number them by their place).
 */
import type { Wingbot } from './types';

export const WINGBOTS: Wingbot[] = [
  {
    id: 'wing.buzz-drone',
    slot: 'wing',
    name: 'Buzz Drone',
    blurb: 'A tiny friend that never stops shooting.',
    icon: 'wing-buzz-drone',
    sprite: 'wing-buzz-drone',
    price: 350,
    unlock: { kind: 'start' },
    // Playtest: "side bots didn't seem to do much". Fewer, harder shots: 7 damage a second
    behavior: { kind: 'drone', fireRate: 3.5, damage: 2, shotSpeed: 1000 },
  },
  {
    id: 'wing.rocket-pod',
    slot: 'wing',
    name: 'Rocket Pod',
    blurb: '12 homing rockets, and it builds more. Fwoosh!',
    icon: 'wing-rocket-pod',
    sprite: 'wing-rocket-pod',
    price: 700,
    unlock: { kind: 'level', level: 'rustfall-2' },
    // Holds 12 rockets and builds a new one every 3 seconds, so it never runs dry for long.
    // 8 damage a second while it has rockets: tier 1's best Wingbot.
    behavior: { kind: 'launcher', ammo: 12, fireEvery: 1.0, damage: 8, shotSpeed: 560, turn: 4, reload: 3 },
  },
  {
    id: 'wing.ribbit-bot',
    slot: 'wing',
    name: 'Ribbit Bot',
    blurb: 'Spits a V of shots. Says ribbit after each one.',
    icon: 'wing-ribbit-bot',
    sprite: 'wing-ribbit-bot',
    price: 1300,
    unlock: { kind: 'level', level: 'glowshroom-3' },
    // 12 damage a second if both sides hit: tier 2's best Wingbot
    behavior: { kind: 'vee', fireRate: 3, damage: 2, shotSpeed: 1000, angle: 9 },
  },
  {
    id: 'wing.toaster-bot',
    slot: 'wing',
    name: 'Toaster Bot',
    blurb: 'Fires toast that finds robots. Crusts on. Sorry.',
    icon: 'wing-toaster-bot',
    sprite: 'wing-toaster-bot',
    price: 2200,
    unlock: { kind: 'level', level: 'emberforge-3' },
    // 18 damage a second while it has bread: tier 3's best Wingbot. DING!
    behavior: { kind: 'launcher', ammo: 14, fireEvery: 0.9, damage: 16, shotSpeed: 600, turn: 4.5, reload: 2.4, shot: 'shot-player-toast' },
  },
  {
    id: 'wing.kite-bot',
    slot: 'wing',
    name: 'Kite Bot',
    blurb: 'Spits a wide V. Loves windy days. Hates trees.',
    icon: 'wing-kite-bot',
    sprite: 'wing-kite-bot',
    price: 4200,
    unlock: { kind: 'level', level: 'cloudtop-2' },
    // 40 damage a second if both sides hit: tier 5's best Wingbot
    behavior: { kind: 'vee', fireRate: 4, damage: 5, shotSpeed: 1050, angle: 13 },
  },
  {
    id: 'wing.jar-bot',
    slot: 'wing',
    name: 'Jar Bot',
    blurb: 'Lets glow-bugs out. They chase robots. They LOVE it.',
    icon: 'wing-jar-bot',
    sprite: 'wing-jar-bot',
    price: 8800,
    unlock: { kind: 'level', level: 'ark-2' },
    // 90 damage a second while it has glow-bugs: tier 7's best Wingbot
    behavior: { kind: 'launcher', ammo: 18, fireEvery: 0.6, damage: 54, shotSpeed: 620, turn: 5, reload: 1.6, shot: 'shot-player-glowbug' },
  },
];
