/** The worlds' new tricks: moths, lava vents, weak spots, fire, forks and plating. */
import { describe, expect, it } from 'vitest';
import { PLATINGS } from '../src/data/platings';
import type { MothStats, World } from '../src/data/types';
import { LEVELS, WORLDS } from '../src/data/worlds';
import { WEAK_DAMAGE, burnStep, carries, elementMult, ignite } from '../src/systems/elements';
import { CORE_OUTPUT, climb, climbTail, curveDamage } from '../src/systems/gunCurve';
import { gunDamage } from '../src/systems/gunDamage';
import { mapLinks, mapSpots, forkSecretSpot } from '../src/systems/galaxy';
import { LANTERN_PULL, favoriteLight, mothStep, turnBetween } from '../src/systems/moths';
import { buyPlating, nextPlating, platedArmor, repairPlating } from '../src/systems/plating';
import { newProfile } from '../src/systems/save';
import { forksAfter, levelsBefore, nextLevel, openLevels } from '../src/systems/unlocks';
import { VENT_HURTS, VENT_RADIUS, VENT_SECS, spurtNumber, ventAt, ventHits, ventState } from '../src/systems/vents';
import { shipOf } from '../src/systems/workshop';

const moth: MothStats = { turn: 2, reach: 400, orbit: 60 };

describe('Moth Drones', () => {
  it('like the nearest light, but a lantern best of all', () => {
    const ship = { x: 100, y: 0, lantern: false };
    const lantern = { x: 250, y: 0, lantern: true };
    expect(favoriteLight({ x: 0, y: 0 }, [ship], moth)).toBe(ship);
    expect(favoriteLight({ x: 0, y: 0 }, [ship, lantern], moth)).toBe(lantern);
    expect(favoriteLight({ x: 0, y: 0 }, [ship, { x: 399, y: 0, lantern: true }], moth)).toBe(ship); // too far, even at a third
    expect(LANTERN_PULL).toBeGreaterThan(1);
  });

  it("don't see a light that's out of reach: then they just drift down", () => {
    expect(favoriteLight({ x: 0, y: 0 }, [{ x: 500, y: 0, lantern: true }], moth)).toBeNull();
    const next = mothStep({ x: 0, y: 0, heading: Math.PI / 2 }, [], moth, 100, 0.5);
    expect(next.y).toBeCloseTo(50);
    expect(next.x).toBeCloseTo(0);
  });

  it('turn the short way round, and only so fast', () => {
    expect(turnBetween(3, -3)).toBeCloseTo(Math.PI * 2 - 6);
    const next = mothStep({ x: 0, y: 0, heading: Math.PI / 2 }, [{ x: 300, y: 0, lantern: false }], moth, 100, 0.1);
    expect(Math.abs(next.heading - Math.PI / 2)).toBeCloseTo(0.2);
  });

  it('circle a lit lantern instead of sitting on it', () => {
    let m = { x: 0, y: 0, heading: Math.PI / 2 };
    const lights = [{ x: 200, y: 150, lantern: true }];
    for (let i = 0; i < 60 * 8; i++) m = mothStep(m, lights, { turn: 4, reach: 500, orbit: 70 }, 140, 1 / 60);
    const away = Math.hypot(m.x - 200, m.y - 150);
    expect(away).toBeGreaterThan(25);
    expect(away).toBeLessThan(160);
  });
});

describe('lava vents', () => {
  it('go quiet, glow, spurt, and round again', () => {
    expect(ventState(0).state).toBe('quiet');
    expect(ventState(VENT_SECS.quiet + 0.1).state).toBe('glow');
    expect(ventState(VENT_SECS.quiet + VENT_SECS.glow + 0.1).state).toBe('spurt');
    const loop = VENT_SECS.quiet + VENT_SECS.glow + VENT_SECS.spurt;
    expect(ventState(loop + 0.1).state).toBe('quiet');
    expect(spurtNumber(loop + 0.1)).toBe(1);
    expect(VENT_SECS.glow).toBeGreaterThanOrEqual(1); // always a fair warning
  });

  it('only splash while spurting, and only up close', () => {
    const spot = { at: 0, x: 300 };
    const spurting = VENT_SECS.quiet + VENT_SECS.glow + 0.2;
    const vent = ventAt(spot, spurting);
    expect(ventHits(spot, spurting, { x: 300, y: vent.y }, 20)).toBe(true);
    expect(ventHits(spot, spurting, { x: 300 + VENT_RADIUS + 30, y: vent.y }, 20)).toBe(false);
    expect(ventHits(spot, 0.2, ventAt(spot, 0.2), 20)).toBe(false);
  });

  it('hurt robots much more than they hurt you', () => {
    expect(VENT_HURTS.robot).toBeGreaterThan(VENT_HURTS.ship * 3);
  });

  it('keep off each other, and stay on the screen', () => {
    for (const level of LEVELS) {
      for (const v of level.vents ?? []) {
        expect(v.x, level.id).toBeGreaterThan(60);
        expect(v.x, level.id).toBeLessThan(708);
        expect(v.at, level.id).toBeLessThan(level.lengthSecs);
      }
    }
  });
});

describe('weak spots and fire', () => {
  it('do half again the damage, only with the right element', () => {
    expect(elementMult({ burn: { secs: 2, perSec: 1 } }, 'fire')).toBe(WEAK_DAMAGE);
    expect(elementMult({ freeze: 0.5 }, 'frost')).toBe(WEAK_DAMAGE);
    expect(elementMult({ freeze: 0.5 }, 'fire')).toBe(1);
    expect(elementMult({}, 'zap')).toBe(1);
    expect(elementMult({ freeze: 1 }, undefined)).toBe(1);
    expect(carries({ freeze: 0 }, 'frost')).toBe(false);
  });

  it('burn for a while, then go out', () => {
    let fire = ignite(null, { secs: 1, perSec: 4 }) as ReturnType<typeof ignite> | null;
    let total = 0;
    for (let i = 0; i < 30 && fire; i++) {
      const step = burnStep(fire, 0.1);
      total += step.damage;
      fire = step.fire;
    }
    expect(fire).toBeNull();
    expect(total).toBeCloseTo(4);
    expect(ignite({ left: 0.2, perSec: 9 }, { secs: 1, perSec: 4 })).toEqual({ left: 1, perSec: 9 });
  });
});

describe('the gun curve', () => {
  it('works out 11 power levels that land on the curve', () => {
    for (const tier of [1, 2, 3, 4, 5, 6, 7]) {
      const levels = climb(tier, 1, [{ from: 1, fireRate: 5, shots: [{ offsetX: 0, angle: 0, speed: 900 }] }, { from: 6, fireRate: 6, shots: [{ offsetX: -9, angle: 0, speed: 900 }, { offsetX: 9, angle: 0, speed: 900 }] }]);
      expect(levels).toHaveLength(11);
      levels.forEach((w, i) => {
        expect(gunDamage(w) / curveDamage(tier, i + 1), `tier ${tier} level ${i + 1}`).toBeCloseTo(1, 1);
        expect(w.energyPerShot * w.fireRate).toBeLessThanOrEqual(CORE_OUTPUT[tier]);
      });
      expect(gunDamage(levels[10]) / gunDamage(levels[0])).toBeCloseTo(10, 0);
    }
  });

  it('gives a Tail Gun about a third of that', () => {
    const tail = climbTail(2, [{ from: 1, fireRate: 3, shots: [{ offsetX: 0, angle: 180, speed: 700 }] }]);
    expect(gunDamage(tail[4]) / curveDamage(2, 5)).toBeCloseTo(0.35, 1);
  });
});

const forked: World[] = [
  { id: 'a', name: 'A', blurb: '', backdrop: '', levels: ['a-1', 'a-2', 'a-3', 'a-4'], fork: { after: 'a-1', paths: ['a-2', 'a-3'], then: 'a-4' } },
  { id: 'b', name: 'B', blurb: '', backdrop: '', levels: ['b-1'] },
];
const progress = (done: string[]) => ({ levelsDone: done, levelsOpen: [], secretsFound: [], memoryChips: [] });

describe('picking a path', () => {
  it('opens both paths at once', () => {
    expect(openLevels(progress(['a-1']), forked).sort()).toEqual(['a-1', 'a-2', 'a-3']);
    expect(forksAfter('a-1', forked)).toBe(true);
    expect(forksAfter('a-2', forked)).toBe(false);
  });

  it('opens the boss when EITHER path is clear', () => {
    expect(openLevels(progress(['a-1', 'a-2']), forked)).toContain('a-4');
    expect(openLevels(progress(['a-1', 'a-3']), forked)).toContain('a-4');
    expect(openLevels(progress(['a-1']), forked)).not.toContain('a-4');
    expect(levelsBefore('a-4', forked)).toEqual(['a-2', 'a-3']);
    expect(levelsBefore('b-1', forked)).toEqual(['a-4']);
  });

  it('goes on to the boss from both paths', () => {
    expect(nextLevel('a-2', forked)).toBe('a-4');
    expect(nextLevel('a-3', forked)).toBe('a-4');
    expect(nextLevel('a-4', forked)).toBe('b-1');
  });

  it('draws the map as a diamond', () => {
    const spots = mapSpots(forked[0]);
    expect(spots[1].y).toBe(spots[2].y);
    expect(spots[1].x).toBeLessThan(spots[2].x);
    expect(spots[3].y).toBeLessThan(spots[1].y);
    expect(mapLinks(forked[0])).toEqual([[0, 1], [0, 2], [1, 3], [2, 3]]);
    expect(forkSecretSpot(spots[1], 768).x).toBe(100);
    expect(mapLinks(forked[1])).toEqual([]);
  });

  it('is in every world, with real levels', () => {
    for (const w of WORLDS) {
      if (w.hidden || w.supernovaOnly) continue; // (the little worlds are just three in a row)
      expect(w.fork, w.id).toBeDefined();
      for (const id of [w.fork!.after, ...w.fork!.paths, w.fork!.then]) expect(w.levels, id).toContain(id);
    }
  });
});

describe('plating', () => {
  it('makes every ship a fifth tougher each time', () => {
    expect(platedArmor(100, 0)).toBe(100);
    expect(platedArmor(100, 2)).toBe(140);
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    const before = shipOf(p.loadout).armor;
    p.loadout.plating = 1;
    expect(shipOf(p.loadout).armor).toBe(platedArmor(before, 1));
  });

  it('is bought in order, once its level is clear', () => {
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    p.scrap = 100000;
    expect(buyPlating(p, 1)).toEqual({ ok: false, reason: 'locked' });
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2', 'rustfall-4'];
    expect(buyPlating(p, 1)).toEqual({ ok: true, spent: PLATINGS[0].price });
    expect(nextPlating(p)).toBe(PLATINGS[1]);
    p.loadout.plating = 99;
    repairPlating(p);
    expect(p.loadout.plating).toBe(PLATINGS.length);
    expect(buyPlating(p, 1)).toEqual({ ok: false, reason: 'none' });
  });

  it('costs more each time, and the words stay short', () => {
    PLATINGS.forEach((plating, i) => {
      if (i > 0) expect(plating.price).toBeGreaterThan(PLATINGS[i - 1].price);
      expect(plating.blurb.split(/\s+/).length).toBeLessThanOrEqual(12);
    });
  });
});
