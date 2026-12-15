/** THE WORKSHOP (src/systems/workshop.ts): ships built from other ships. */
import { describe, expect, it } from 'vitest';
import { HULLS } from '../src/data/hulls';
import { getHull, getLevel } from '../src/data/registry';
import { buildShip, freshKit, KIT, kitUnlockedBy, markKitSeen, ownedShips, pieceFrom, repairPieces, shipName, shipOf, SPEED_FROM, swapPiece } from '../src/systems/workshop';
import { newProfile } from '../src/systems/save';

const fox = getHull('hull.blinkfox');
const turtle = getHull('hull.tin-turtle');
const hopper = getHull('hull.dune-hopper');
const pilot = () => newProfile(1, 'Bolt', 'hero-3', 'ace');

describe('a ship built from pieces', () => {
  it('is just itself with no swaps', () => {
    for (const hull of HULLS) {
      expect(buildShip(hull, null, null)).toBe(hull);
      const same = buildShip(hull, hull, hull);
      expect([same.armor, same.speed]).toEqual([hull.armor, hull.speed]);
    }
    expect(SPEED_FROM.body + SPEED_FROM.wings + SPEED_FROM.engine).toBeCloseTo(1);
  });

  it('gets armor from tough wings, and speed from a fast engine', () => {
    const tough = buildShip(hopper, turtle, null);
    expect(tough.armor).toBeGreaterThan(hopper.armor);
    expect(tough.speed).toBeLessThan(hopper.speed);
    const fast = buildShip(turtle, null, hopper);
    expect(fast.armor).toBe(turtle.armor);
    expect(fast.speed).toBeGreaterThan(turtle.speed);
  });

  it('keeps the body’s move, heart and picture', () => {
    const mix = buildShip(fox, turtle, hopper);
    expect([mix.id, mix.move, mix.hitRadius, mix.sprites]).toEqual([fox.id, fox.move, fox.hitRadius, fox.sprites]);
  });

  it('is never better than the best ship at anything', () => {
    const top = (of: 'armor' | 'speed') => Math.max(...HULLS.map((h) => h[of]));
    for (const a of HULLS) for (const b of HULLS) for (const c of HULLS) {
      const mix = buildShip(a, b, c);
      expect(mix.armor).toBeLessThanOrEqual(top('armor'));
      expect(mix.speed).toBeLessThanOrEqual(top('speed'));
    }
  });

  it('gets a silly name', () => {
    const l = pilot().loadout;
    l.hull = 'hull.zipwing';
    expect(shipName(l)).toBe('Zipwing');
    l.wingsFrom = 'hull.shellback';
    expect(shipName(l)).toBe('Zipback');
    l.wingsFrom = null;
    l.engineFrom = 'hull.blinkfox';
    expect(shipName(l)).toBe('Zipfox');
    const names = new Set(HULLS.map((h) => h.name.length));
    expect(names.size).toBeGreaterThan(1);
  });
});

describe('swapping pieces', () => {
  it('only uses ships you own, and swaps back for free', () => {
    const p = pilot();
    expect(swapPiece(p, 'wings', turtle.id)).toBe(false);
    p.partsOwned.push(turtle.id);
    expect(ownedShips(p).some((h) => h.id === turtle.id)).toBe(true);
    expect(swapPiece(p, 'wings', turtle.id)).toBe(true);
    expect(pieceFrom(p.loadout, 'wings')).toBe(turtle);
    expect(shipOf(p.loadout).armor).not.toBe(getHull(p.loadout.hull).armor);
    expect(swapPiece(p, 'wings', null)).toBe(true);
    expect(pieceFrom(p.loadout, 'wings')).toBeNull();
  });

  it('counts the body’s own piece as no swap, even after changing ships', () => {
    const p = pilot();
    swapPiece(p, 'engine', p.loadout.hull);
    expect(p.loadout.engineFrom).toBeNull();
    p.partsOwned.push(turtle.id);
    swapPiece(p, 'engine', turtle.id);
    p.loadout.hull = turtle.id;
    expect(pieceFrom(p.loadout, 'engine')).toBeNull();
  });

  it('tidies a muddled save', () => {
    const p = pilot();
    p.loadout.wingsFrom = 'hull.bathtub';
    p.loadout.engineFrom = turtle.id;
    repairPieces(p);
    expect([p.loadout.wingsFrom, p.loadout.engineFrom]).toEqual([null, null]);
  });
});

describe('what’s new in the Workshop', () => {
  it('is nothing for a new pilot, and something after a level', () => {
    const p = pilot();
    expect(freshKit(p)).toEqual([]);
    p.campaign.levelsDone.push('rustfall-1');
    const fresh = freshKit(p);
    expect(fresh.length).toBeGreaterThan(0);
    expect(fresh).toEqual(kitUnlockedBy('rustfall-1'));
    for (const tab of ['gizmos', 'burst', 'buddy'] as const) markKitSeen(p, tab);
    expect(freshKit(p)).toEqual([]);
    expect(markKitSeen(p, 'gizmos')).toBe(false);
  });

  it('only unlocks with levels that exist', () => {
    for (const k of KIT) if (k.unlock.kind === 'level') getLevel(k.unlock.level);
    expect(new Set(KIT.map((k) => k.id)).size).toBe(KIT.length);
  });
});
