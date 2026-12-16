/** WINGMATES (src/systems/wingmates.ts): buddies who grow when you clear levels together. */
import { describe, expect, it } from 'vitest';
import { WINGMATES, findWingmate } from '../src/data/wingmates';
import { getLevel } from '../src/data/registry';
import { newProfile } from '../src/systems/save';
import { activeMateLevel, adoptWingmate, bear, bringWingmate, cloudPuff, countFlight, flightsToGrow, flightsWith, glowBug, LEVEL_AT, mateLevel, miniMagpie, owlet, ownsWingmate, repairFlights, staticJr, TOP_LEVEL } from '../src/systems/wingmates';

const pilot = (scrap = 9999) => Object.assign(newProfile(1, 'Bolt', 'hero-3', 'ace'), { scrap });
const [bug, magpie] = WINGMATES;

describe('the list of Wingmates', () => {
  it('has real levels and short, friendly words', () => {
    for (const m of WINGMATES) {
      if (m.unlock.kind === 'level') getLevel(m.unlock.level);
      for (const words of [m.blurb, m.hello, m.grew]) expect(words.split(' ').length, words).toBeLessThanOrEqual(12);
    }
    expect(new Set(WINGMATES.map((m) => m.id)).size).toBe(WINGMATES.length);
  });

  it('gives everybody a first buddy for free', () => {
    expect(ownsWingmate(pilot(), bug)).toBe(true);
    expect(bug.unlock.kind).toBe('start');
  });
});

describe('growing up', () => {
  it('goes from level 1 to 5, at the right number of flights', () => {
    expect(mateLevel(0)).toBe(1);
    LEVEL_AT.forEach((flights, i) => expect(mateLevel(flights)).toBe(i + 1));
    expect(mateLevel(500)).toBe(TOP_LEVEL);
  });

  it('says how many flights are left, and nothing at the top', () => {
    expect(flightsToGrow(0)).toBe(2);
    expect(flightsToGrow(3)).toBe(2);
    expect(flightsToGrow(14)).toBeNull();
  });

  it('counts a flight for the ship and for the buddy, and says when the buddy grew', () => {
    const p = pilot();
    expect(countFlight(p)).toBeNull(); // nobody along: only the ship gets one
    bringWingmate(p, bug);
    expect(countFlight(p)).toBeNull();
    expect(countFlight(p)).toBe(bug);
    expect(flightsWith(p, bug.id)).toBe(2);
    expect(flightsWith(p, p.loadout.hull)).toBe(3);
    expect(activeMateLevel(p)).toBe(2);
  });

  it('makes every buddy better at every level', () => {
    for (let level = 1; level < TOP_LEVEL; level++) {
      expect(glowBug(level + 1).share).toBeGreaterThan(glowBug(level).share);
      expect(miniMagpie(level + 1).speed).toBeGreaterThan(miniMagpie(level).speed);
      expect(cloudPuff(level + 1).rest).toBeLessThan(cloudPuff(level).rest);
      expect(owlet(level + 1).share).toBeGreaterThan(owlet(level).share);
      expect(staticJr(level + 1).every).toBeLessThan(staticJr(level).every);
      expect(bear(level + 1).share / bear(level + 1).every).toBeGreaterThan(bear(level).share / bear(level).every);
    }
    expect(cloudPuff(TOP_LEVEL).rest).toBeGreaterThan(1); // helpful, not a wall
    expect(bear(TOP_LEVEL).share).toBeLessThanOrEqual(0.3); // a hug, not a whole new shield
  });

  it('keeps buddies helpers: none does more than a quarter of your Nose Cannon', () => {
    expect(glowBug(TOP_LEVEL).share).toBeLessThanOrEqual(0.25);
    expect(owlet(TOP_LEVEL).share).toBeLessThanOrEqual(0.25);
  });
});

describe('bringing a buddy', () => {
  it('buys one with scrap, and it comes along straight away', () => {
    const p = pilot(magpie.price);
    expect(bringWingmate(p, magpie)).toEqual({ ok: false, reason: 'not-owned' });
    expect(adoptWingmate(p, magpie, 1)).toEqual({ ok: true, spent: magpie.price });
    expect(p.scrap).toBe(0);
    expect(p.loadout.mate).toBe(magpie.id);
    expect(adoptWingmate(p, magpie, 1)).toEqual({ ok: false, reason: 'owned' });
    expect(adoptWingmate(p, WINGMATES[2], 1)).toEqual({ ok: false, reason: 'scrap' });
    bringWingmate(p, null);
    expect(p.loadout.mate).toBeNull();
    expect(findWingmate(null)).toBeUndefined();
  });

  it('tidies a muddled save', () => {
    const p = pilot();
    p.flights = { 'mate.glow-bug': 3.7, 'hull.zipwing': -2, 'mate.owlet': 'lots' as unknown as number };
    p.loadout.mate = 'mate.owlet'; // not bought
    repairFlights(p);
    expect(p.flights).toEqual({ 'mate.glow-bug': 3 });
    expect(p.loadout.mate).toBeNull();
  });
});
