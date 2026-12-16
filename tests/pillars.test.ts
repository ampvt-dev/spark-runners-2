/** The Geode Mines: crystal pillars, gates with gaps, and the mine cart. */
import { describe, expect, it } from 'vitest';
import { BOSSES, GROUND_TARGETS, LEVELS } from '../src/data/worlds';
import { GROUND_SPEED, pathOffset } from '../src/systems/paths';
import { CART_SCROLL, GATE_LEFT, GATE_RIGHT, PILLAR, digSpot, dugUp, gate, groundHurry, pillarRows, pillarTouching, pillarY, widestGap } from '../src/systems/pillars';

describe('crystal pillars', () => {
  it('block anything that touches them, and nothing else', () => {
    const pillars = [{ x: 300, y: 400, r: 46 }];
    expect(pillarTouching(pillars, 300, 440, 6)).toBe(pillars[0]);
    expect(pillarTouching(pillars, 300, 460, 6)).toBeNull();
    expect(pillarTouching([], 300, 400, 6)).toBeNull();
  });

  it('scroll with the ground, so they go three times as fast past a mine cart', () => {
    expect(pillarY(10) - pillarY(0)).toBe(GROUND_SPEED * 10);
    expect(pillarY(10, CART_SCROLL) - pillarY(0, CART_SCROLL)).toBe(GROUND_SPEED * 30);
    expect(groundHurry({ cart: true })).toBe(CART_SCROLL);
    expect(groundHurry({})).toBe(1);
    // Things parked on the ground keep up with it
    const parked = { speed: 0, wobble: 0, side: 1 as const, scroll: CART_SCROLL };
    expect(pathOffset('parked', 10, parked).y).toBe(pillarY(10, CART_SCROLL) - pillarY(0));
  });
});

describe('a gate', () => {
  it('goes right across, with one gap where you said', () => {
    for (const x of [200, 384, 600]) {
      const gap = widestGap(gate(5, x));
      expect(gap.x).toBeCloseTo(x);
      expect(gap.wide).toBeCloseTo(PILLAR.gateGap);
      const row = gate(5, x);
      expect(Math.min(...row.map((p) => p.x - p.r))).toBeLessThanOrEqual(GATE_LEFT + 10);
      expect(Math.max(...row.map((p) => p.x + p.r))).toBeGreaterThanOrEqual(GATE_RIGHT - 10);
    }
  });
});

describe('a boss that digs', () => {
  const digs = { every: 5, xs: [200, 560] };
  it('digs one up every few seconds, at each place in turn', () => {
    expect(dugUp(digs, 4.9)).toBe(0);
    expect(dugUp(digs, 5)).toBe(1);
    expect(dugUp(digs, 16)).toBe(3);
    expect([1, 2, 3].map((n) => digSpot(digs, n))).toEqual([200, 560, 200]);
    expect(dugUp(undefined, 99)).toBe(0);
  });
  it('never digs too fast, or where you cannot get round it', () => {
    for (const boss of BOSSES) {
      for (const phase of boss.phases) {
        if (!phase.digs) continue;
        expect(phase.digs.every, boss.id).toBeGreaterThanOrEqual(4);
        for (const x of phase.digs.xs) expect(widestGap([{ at: 0, x, r: PILLAR.radius }]).wide, boss.id).toBeGreaterThanOrEqual(PILLAR.least);
      }
    }
  });
});

describe('the pillars in the game', () => {
  for (const level of LEVELS.filter((l) => l.pillars)) {
    const rows = pillarRows(level.pillars!);
    const speed = GROUND_SPEED * groundHurry(level);

    it(`${level.id}: there is always a gap big enough to fly through`, () => {
      for (const { at, row } of rows) expect(widestGap(row).wide, `${at} s`).toBeGreaterThanOrEqual(PILLAR.least);
    });

    it(`${level.id}: you never have to steer too fast from one gate to the next`, () => {
      const gates = rows.filter(({ row }) => row.length >= 4);
      for (let i = 1; i < gates.length; i++) {
        const move = Math.abs(widestGap(gates[i].row).x - widestGap(gates[i - 1].row).x);
        expect(move / (gates[i].at - gates[i - 1].at), `${gates[i].at} s`).toBeLessThanOrEqual(PILLAR.steer);
      }
    });

    it(`${level.id}: none of them stands on a ground target`, () => {
      for (const p of level.pillars!) {
        for (const spot of level.ground ?? []) {
          const target = GROUND_TARGETS.find((t) => t.id === spot.target)!;
          const apart = Math.hypot(p.x - spot.x, (p.at - spot.at) * speed);
          expect(apart, `pillar ${p.at} s and ${spot.target} ${spot.at} s`).toBeGreaterThan(p.r + target.hitRadius);
        }
      }
    });

    it(`${level.id}: the last one has gone before a boss comes`, () => {
      const last = Math.max(...level.pillars!.map((p) => p.at));
      expect(last, level.id).toBeLessThan(level.lengthSecs - (level.boss ? 1000 / speed : 0));
    });
  }
});
