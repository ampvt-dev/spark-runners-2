/**
 * SHIELD CORES and POWER CORES: the two "inside the ship" slots.
 *
 * The Power Core makes energy. Guns spend it first; the shield recharges
 * with whatever is left over (see src/systems/energy.ts).
 *
 * Every world's shop has a Shield Core and a Power Core (some added in the
 * depth pass), each a step up from the world before (tiers: src/data/tiers.ts).
 * The rule for Power Cores: a tier's best core can run that tier's best Nose
 * Cannon at power 11 (tests/balance.test.ts checks it).
 * New cores go at the END of their lists (save codes number them by place).
 */
import type { PowerCore, ShieldCore } from './types';

export const SHIELD_CORES: ShieldCore[] = [
  {
    id: 'shield.tin-dome',
    slot: 'shield',
    name: 'Tin Dome',
    blurb: 'A small shield. Better than a hat!',
    icon: 'icon-shield-tin-dome',
    price: 0,
    unlock: { kind: 'start' },
    // Refills fast enough to notice, and you can SEE it drink from the energy gauge
    capacity: 8,
    rechargePerSec: 2,
    energyPerPoint: 4,
    rechargeDelay: 1.5,
  },
  {
    id: 'shield.hubcap',
    slot: 'shield',
    name: 'Hubcap',
    blurb: 'Holds more and recharges faster. Very shiny.',
    icon: 'icon-shield-hubcap',
    price: 450,
    unlock: { kind: 'level', level: 'rustfall-1' },
    capacity: 12,
    rechargePerSec: 3,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // Glowshroom Bog (World 2)
    id: 'shield.toadstool',
    slot: 'shield',
    name: 'Toadstool',
    blurb: 'A springy shield. Bullets go boing. Do not lick.',
    icon: 'icon-shield-toadstool',
    price: 1000,
    unlock: { kind: 'level', level: 'glowshroom-2' },
    capacity: 17,
    rechargePerSec: 4,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
];

export const POWER_CORES: PowerCore[] = [
  {
    id: 'power.battery-can',
    slot: 'power',
    name: 'Battery Can',
    blurb: 'Barely enough juice. It hums nervously.',
    icon: 'icon-power-battery-can',
    price: 0,
    unlock: { kind: 'start' },
    outputPerSec: 18,
    flame: 0xffa040, // orange: an old battery
    capacity: 40,
  },
  {
    id: 'power.dynamo',
    slot: 'power',
    name: 'Dynamo',
    blurb: 'More energy for bigger guns. Spins like crazy.',
    icon: 'icon-power-dynamo',
    price: 400,
    unlock: { kind: 'start' },
    outputPerSec: 28,
    flame: 0x5fe8ff, // cyan: a proper dynamo
    capacity: 60,
  },
  {
    // Rustfall (World 1): runs any Rustfall cannon at power 11
    id: 'power.turbo-kettle',
    slot: 'power',
    name: 'Turbo Kettle',
    blurb: 'Tons of energy. Whistles when it works hard.',
    icon: 'icon-power-turbo-kettle',
    price: 1000,
    unlock: { kind: 'level', level: 'rustfall-2' },
    outputPerSec: 40,
    flame: 0xd8f4ff, // white-hot blue: full steam!
    capacity: 80,
  },
  {
    // Glowshroom Bog (World 2): runs any Bog cannon at power 11
    id: 'power.bog-burner',
    slot: 'power',
    name: 'Bog Burner',
    blurb: 'Runs on swamp bubbles. Please do not ask which bubbles.',
    icon: 'icon-power-bog-burner',
    price: 2000,
    unlock: { kind: 'level', level: 'glowshroom-1' },
    outputPerSec: 56,
    flame: 0x9be86b, // swampy green
    capacity: 104,
  },
];
