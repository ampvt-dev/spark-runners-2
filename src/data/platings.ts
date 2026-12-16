/**
 * PLATING: tougher armor for EVERY ship you own, so a ship you love never
 * gets left behind. Each planet's shop sells the next one.
 *
 * You always have the best plating you've bought. It isn't a part you swap:
 * it goes on all your ships at once. (The sum: src/systems/plating.ts.)
 *
 * Save codes store how many you've bought, so only ever add to the END.
 */
import type { UnlockRule } from './types';

export interface Plating {
  name: string;
  blurb: string;
  price: number;
  unlock: UnlockRule;
}

const after = (level: string): UnlockRule => ({ kind: 'level', level });

export const PLATINGS: Plating[] = [
  { name: 'Biscuit Tin Plating', blurb: 'Still smells of biscuits. +20% armor.', price: 800, unlock: after('rustfall-4') },
  { name: 'Frying Pan Plating', blurb: 'Nothing sticks to it. +40% armor.', price: 1500, unlock: after('glowshroom-4') },
  { name: 'Oven Door Plating', blurb: 'Warm on the inside. +60% armor.', price: 2600, unlock: after('emberforge-4') },
  { name: 'Bumper Plating', blurb: 'Goes boing. +80% armor.', price: 4200, unlock: after('carnival-4') },
  { name: 'Silver Lining Plating', blurb: 'Every cloud has one. +100% armor.', price: 6400, unlock: after('cloudtop-4') },
  { name: 'Diamond Plating', blurb: 'Very hard. Very shiny. Very smug. +120% armor.', price: 9600, unlock: after('geode-4') },
  { name: 'Grand Piano Plating', blurb: 'Plays a tune when you get hit. +140% armor.', price: 13500, unlock: after('ark-4') },
];

/** Every plating adds this share of a ship's own armor. */
export const PLATING_STEP = 0.2;
