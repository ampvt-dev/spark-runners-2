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
  {
    // Ember Forge (World 3)
    id: 'shield.oven-glove',
    slot: 'shield',
    name: 'Oven Glove',
    blurb: 'Catches hot things. Has a picture of a duck on it.',
    icon: 'icon-shield-oven-glove',
    price: 1800,
    unlock: { kind: 'level', level: 'emberforge-2' },
    capacity: 23,
    rechargePerSec: 5,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // Carnival Comet (World 4)
    id: 'shield.big-top',
    slot: 'shield',
    name: 'Big Top',
    blurb: 'A whole circus tent around your ship. Roomy!',
    icon: 'icon-shield-big-top',
    price: 3000,
    unlock: { kind: 'level', level: 'carnival-2' },
    capacity: 31,
    rechargePerSec: 6.5,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // Cloudtop Isles (World 5)
    id: 'shield.thundercloud',
    slot: 'shield',
    name: 'Thundercloud',
    blurb: 'A grumpy cloud that hugs your ship. Slightly damp.',
    icon: 'icon-shield-thundercloud',
    price: 4600,
    unlock: { kind: 'level', level: 'cloudtop-2' },
    capacity: 41,
    rechargePerSec: 8.5,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // Geode Mines (World 6)
    id: 'shield.geode-shell',
    slot: 'shield',
    name: 'Geode Shell',
    blurb: 'Boring rock outside. Sparkly disco inside.',
    icon: 'icon-shield-geode-shell',
    price: 6900,
    unlock: { kind: 'level', level: 'geode-2' },
    capacity: 54,
    rechargePerSec: 11,
    energyPerPoint: 4,
    rechargeDelay: 1.2,
  },
  {
    // The Lantern Ark (World 7)
    id: 'shield.chandelier-dome',
    slot: 'shield',
    name: 'Chandelier Dome',
    blurb: 'Three hundred crystals. Goes tinkle when you are hit.',
    icon: 'icon-shield-chandelier-dome',
    price: 9800,
    unlock: { kind: 'level', level: 'ark-3' },
    capacity: 66,
    rechargePerSec: 13,
    energyPerPoint: 4,
    rechargeDelay: 1.1,
  },
  {
    // Midnight mode (tier 8)
    id: 'shield.big-duvet',
    slot: 'shield',
    name: 'Big Duvet',
    blurb: 'Nothing can get you under the duvet. That is science.',
    icon: 'icon-shield-big-duvet',
    price: 13500,
    unlock: { kind: 'supernova' },
    capacity: 80,
    rechargePerSec: 15.5,
    energyPerPoint: 4,
    rechargeDelay: 1,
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
  {
    // Ember Forge (World 3): runs any Forge cannon at power 11
    id: 'power.lava-lamp',
    slot: 'power',
    name: 'Lava Lamp',
    blurb: 'Hot, blobby and very relaxing. Do not drink it.',
    icon: 'icon-power-lava-lamp',
    price: 3200,
    unlock: { kind: 'level', level: 'emberforge-1' },
    outputPerSec: 74,
    flame: 0xff6a3c, // lava red
    capacity: 130,
  },
  {
    // Carnival Comet (World 4): runs any Carnival cannon at power 11
    id: 'power.carousel',
    slot: 'power',
    name: 'Carousel',
    blurb: 'Round and round it goes. The horses make the power.',
    icon: 'icon-power-carousel',
    price: 5000,
    unlock: { kind: 'level', level: 'carnival-1' },
    outputPerSec: 94,
    flame: 0xffd84d, // light-bulb gold
    capacity: 162,
  },
  {
    // Cloudtop Isles (World 5): runs any Cloudtop cannon at power 11
    id: 'power.windmill',
    slot: 'power',
    name: 'Windmill',
    blurb: 'In space there is no wind. It has not noticed.',
    icon: 'icon-power-windmill',
    price: 7400,
    unlock: { kind: 'level', level: 'cloudtop-1' },
    outputPerSec: 116,
    flame: 0x7fb2ff, // sky blue
    capacity: 200,
  },
  {
    // Geode Mines (World 6): runs any Mines cannon at power 11
    id: 'power.crystal-heart',
    slot: 'power',
    name: 'Crystal Heart',
    blurb: 'It hums. Nobody knows the words.',
    icon: 'icon-power-crystal-heart',
    price: 11000,
    unlock: { kind: 'level', level: 'geode-1' },
    outputPerSec: 140,
    flame: 0xb48cff, // crystal violet
    capacity: 245,
  },
  {
    // The Lantern Ark (World 7): runs the Sunbeam at power 11
    id: 'power.fairy-lights',
    slot: 'power',
    name: 'Fairy Lights',
    blurb: 'Ninety tiny bulbs. One is blinking. Ignore it.',
    icon: 'icon-power-fairy-lights',
    price: 15500,
    unlock: { kind: 'level', level: 'ark-1' },
    outputPerSec: 168,
    flame: 0xffe9a0, // candlelight
    capacity: 300,
  },
  {
    // Midnight mode (tier 8): runs the Alarm Clock at power 11
    id: 'power.midnight-oil',
    slot: 'power',
    name: 'Midnight Oil',
    blurb: 'For staying up very, very late. Smells of toast.',
    icon: 'icon-power-midnight-oil',
    price: 21500,
    unlock: { kind: 'supernova' },
    outputPerSec: 200,
    flame: 0x8ab0ff, // midnight blue
    capacity: 360,
  },
];
