/**
 * THE POWER CURVE (PLAN.md decision D8, G1): tiers, toughness and Ship Power.
 *
 *  - Each world's shop sells gear from its tier (src/data/tiers.ts), and each
 *    tier's best gear is a clear step up from the tier before.
 *  - Each world's robots are tougher (src/systems/toughness.ts), so you need it.
 *  - Ship Power (src/systems/power.ts) adds a ship up into one number, and the
 *    galaxy map compares it with each world's suggestion.
 */
import { describe, expect, it } from 'vitest';
import { HULLS } from '../src/data/hulls';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';
import { WINGBOTS } from '../src/data/wingbots';
import { ITEMS } from '../src/data/items';
import { DIFFICULTY, type DifficultyId } from '../src/data/difficulty';
import { SUPERNOVA_TIER, WORLD_TIERS, worldTier } from '../src/data/tiers';
import type { Item, ItemSlot } from '../src/data/types';
import { gunDrain } from '../src/systems/energy';
import {
  type PowerParts,
  READY_AT,
  TOUGH_AT,
  gunDamage,
  newShipPower,
  readiness,
  shipPower,
  shipPowerOf,
  suggestedPower,
  tailDamage,
  tierOf,
  wingDamage,
} from '../src/systems/power';
import { newProfile } from '../src/systems/save';
import { difficultyFor } from '../src/systems/supernova';
import { MIDNIGHT_CLIMB, SUPERNOVA_TOUGHNESS, TOUGHNESS, robotArmorMult, toughnessFor, toughnessOf } from '../src/systems/toughness';

/** The campaign worlds in the order you fly them, then World 7. */
const CAMPAIGN = ['rustfall', 'glowshroom', 'emberforge', 'carnival', 'cloudtop', 'geode', 'ark'];
const ALL_WORLDS = CAMPAIGN;
const DIFFICULTIES: DifficultyId[] = ['cadet', 'ace'];
const TIERS = [1, 2, 3, 4, 5, 6, 7];

/** The best score among parts of exactly this tier (undefined if the tier has none). */
function bestOfTier<T extends Item>(list: T[], tier: number, score: (x: T) => number): number | undefined {
  const scores = list.filter((x) => tierOf(x) === tier).map(score);
  return scores.length ? Math.max(...scores) : undefined;
}

/** The best part with a tier up to `maxTier`. */
function bestUpTo<T extends Item>(list: T[], maxTier: number, score: (x: T) => number): T {
  return [...list].filter((x) => tierOf(x) <= maxTier).sort((a, b) => score(b) - score(a))[0];
}

/** The best gear you can buy up to `maxTier`, with the Nose Cannon at `noseLevel` and two Wingbots. */
function gearedShip(maxTier: number, noseLevel: number, tailLevel = 3): PowerParts {
  const wing = bestUpTo(WINGBOTS, maxTier, (w) => wingDamage(w.behavior));
  return {
    hull: bestUpTo(HULLS, maxTier, (h) => h.armor + h.speed / 100),
    nose: bestUpTo(NOSE_CANNONS, maxTier, (n) => gunDamage(n.levels[noseLevel - 1])),
    noseLevel,
    tail: bestUpTo(TAIL_GUNS, maxTier, (t) => tailDamage(t, tailLevel)),
    tailLevel,
    shield: bestUpTo(SHIELD_CORES, maxTier, (s) => s.capacity + s.rechargePerSec * 3),
    power: bestUpTo(POWER_CORES, maxTier, (c) => c.outputPerSec),
    wings: [wing, wing],
  };
}

describe('tiers', () => {
  it('are written down once: Rustfall 1 up to the Lantern Ark 7', () => {
    expect(CAMPAIGN.map(worldTier)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(SUPERNOVA_TIER).toBe(8);
    expect(worldTier('darkdrawer')).toBe(6);
    expect(Object.keys(WORLD_TIERS).sort()).toEqual([...ALL_WORLDS, 'darkdrawer', 'dawn'].sort());
  });

});

describe('the power curve', () => {
  it('power levels never make a cannon or tail gun weaker, and power 11 is many times power 1', () => {
    for (const n of NOSE_CANNONS) {
      n.levels.forEach((w, i) => {
        if (i > 0) expect(gunDamage(w), `${n.id} power ${i + 1}`).toBeGreaterThan(gunDamage(n.levels[i - 1]));
      });
      expect(gunDamage(n.levels[10]) / gunDamage(n.levels[0]), n.id).toBeGreaterThan(8);
    }
    for (const t of TAIL_GUNS) {
      for (let level = 2; level <= 11; level++) expect(tailDamage(t, level), `${t.id} power ${level}`).toBeGreaterThan(tailDamage(t, level - 1));
    }
  });

  it("the Scatter Pipe is a tier 1 cannon: weaker than the tier's best (it hits everything, so each shot is weaker)", () => {
    const scatter = NOSE_CANNONS.find((n) => n.id === 'nose.scatter-pipe')!;
    for (let level = 1; level <= 11; level++) {
      const best = bestOfTier(NOSE_CANNONS, 1, (n) => gunDamage(n.levels[level - 1]))!;
      expect(gunDamage(scatter.levels[level - 1]) / best, `power ${level}`).toBeLessThanOrEqual(0.85);
    }
  });

});

describe('Power Cores, prices and new parts', () => {
  it("every tier's best Power Core runs every Nose Cannon of that tier (or older) at every power level", () => {
    for (const tier of TIERS) {
      const core = bestUpTo(POWER_CORES, tier, (c) => c.outputPerSec);
      for (const n of NOSE_CANNONS.filter((x) => tierOf(x) <= tier)) {
        n.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `${core.id} vs ${n.id} power ${i + 1}`).toBeLessThanOrEqual(core.outputPerSec));
      }
    }
  });

  it("prices climb with tier: everything in a tier's shop costs more than the tier before's", () => {
    const slots: ItemSlot[] = ['hull', 'nose', 'tail', 'shield', 'power', 'wing'];
    for (const slot of slots) {
      const forSale = ITEMS.filter((i) => i.slot === slot && i.price > 0 && i.unlock.kind !== 'start' && i.unlock.kind !== 'gift');
      for (const tier of TIERS.slice(1)) {
        const now = forSale.filter((i) => tierOf(i) === tier).map((i) => i.price);
        const before = forSale.filter((i) => tierOf(i) < tier).map((i) => i.price);
        if (now.length && before.length) expect(Math.min(...now), `${slot} tier ${tier}`).toBeGreaterThan(Math.max(...before));
      }
    }
  });

});

describe('toughness', () => {
  it('climbs world by world, starting at 1 in Rustfall', () => {
    expect(toughnessOf('rustfall')).toBe(1);
    for (let i = 1; i < ALL_WORLDS.length; i++) {
      expect(toughnessOf(ALL_WORLDS[i]), ALL_WORLDS[i]).toBeGreaterThan(toughnessOf(ALL_WORLDS[i - 1]));
    }
    expect(toughnessOf('darkdrawer')).toBe(toughnessOf('geode')); // the same tier
    expect(toughnessOf('somewhere-new')).toBe(1);
    expect(Object.keys(TOUGHNESS).sort()).toEqual(Object.keys(WORLD_TIERS).sort());
  });

  it('in Supernova, every world is at least as tough as the Lantern Ark', () => {
    expect(SUPERNOVA_TOUGHNESS).toBe(toughnessOf('ark'));
    for (const w of CAMPAIGN) expect(toughnessFor(w, true), w).toBeGreaterThanOrEqual(SUPERNOVA_TOUGHNESS);
    for (const w of CAMPAIGN) expect(toughnessFor(w, false), w).toBe(toughnessOf(w));
  });

  it('in Supernova, robots get tougher world by world, and Lord Snooze is the toughest', () => {
    expect(toughnessFor('rustfall', true)).toBe(SUPERNOVA_TOUGHNESS); // Midnight starts as tough as the story ended
    const order = [...CAMPAIGN, 'dawn'];
    for (let i = 1; i < order.length; i++) expect(toughnessFor(order[i], true), order[i]).toBeGreaterThan(toughnessFor(order[i - 1], true));
    expect(Object.keys(MIDNIGHT_CLIMB).sort()).toEqual(Object.keys(TOUGHNESS).sort()); // every world has its step
  });

  it("matches what the level uses: Cadet or Ace (and Supernova's own multiplier) times the world's toughness", () => {
    for (const d of DIFFICULTIES) {
      for (const supernova of [false, true]) {
        for (const w of ALL_WORLDS) {
          const inLevel = difficultyFor(d, supernova).enemyArmor * toughnessFor(w, supernova);
          expect(robotArmorMult(w, DIFFICULTY[d].enemyArmor, supernova), `${d} ${w} ${supernova}`).toBeCloseTo(inLevel, 9);
        }
      }
    }
  });
});

describe('Ship Power', () => {
  const starter = (d: DifficultyId) => newProfile(1, 'Test', 'hero-1', d).loadout;

  it('adds up damage, armor, shield and energy into one whole number', () => {
    const power = shipPowerOf(starter('ace'));
    expect(Number.isInteger(power.total)).toBe(true);
    expect(power.total).toBe(Math.round(power.damage + power.armor + power.shield + power.energy));
    expect(power.damage).toBeCloseTo(14); // the Rivet Blaster at power 1: 7 volleys of 2 rivets
    expect(newShipPower('ace')).toBe(power.total);
  });

  it("counts the guns for less when the Power Core can't keep up", () => {
    const hungry = { ...gearedShip(6, 11), tail: null };
    const fed = shipPower(hungry).damage;
    const starved = shipPower({ ...hungry, power: POWER_CORES[0] }).damage;
    expect(starved).toBeLessThan(fed);
  });

  it('green from 90% of the suggestion, yellow from 60%, red below', () => {
    expect(READY_AT).toBe(0.9);
    expect(TOUGH_AT).toBe(0.6);
    expect(readiness(90, 100)).toBe('ready');
    expect(readiness(89, 100)).toBe('tough');
    expect(readiness(60, 100)).toBe('tough');
    expect(readiness(59, 100)).toBe('upgrade');
  });
});

describe('suggested power for each world', () => {
  it('climbs world by world, on Cadet and Ace, in the campaign and in Supernova', () => {
    for (const d of DIFFICULTIES) {
      for (const supernova of [false, true]) {
        for (let i = 1; i < ALL_WORLDS.length; i++) {
          const now = suggestedPower(ALL_WORLDS[i], d, supernova);
          expect(now, `${d} ${supernova} ${ALL_WORLDS[i]}`).toBeGreaterThan(suggestedPower(ALL_WORLDS[i - 1], d, supernova));
        }
      }
    }
  });

  it('asks more of Aces than Cadets, and more in Supernova', () => {
    for (const w of ALL_WORLDS.slice(1)) {
      expect(suggestedPower(w, 'ace', false), w).toBeGreaterThan(suggestedPower(w, 'cadet', false));
      expect(suggestedPower(w, 'ace', true), w).toBeGreaterThan(suggestedPower(w, 'ace', false));
    }
  });

  it('a brand-new ship is ready for Rustfall, but must upgrade before Glowshroom Bog and after', () => {
    for (const d of DIFFICULTIES) {
      const ship = newShipPower(d);
      expect(readiness(ship, suggestedPower('rustfall', d, false)), d).toBe('ready');
      for (const w of CAMPAIGN.slice(1)) expect(readiness(ship, suggestedPower(w, d, false)), `${d} ${w}`).toBe('upgrade');
    }
  });

});
