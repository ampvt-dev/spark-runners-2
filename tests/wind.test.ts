/** Cloudtop's wind: it warns first, then pushes, then stops. */
import { describe, expect, it } from 'vitest';
import type { Gust } from '../src/data/types';
import { BOSSES, LEVELS } from '../src/data/worlds';
import { WIND, bossWind, windAt } from '../src/systems/wind';

const gusts: Gust[] = [{ at: 10, secs: 3, push: 150 }, { at: 20, secs: 2, push: -100 }];

describe('gusts', () => {
  it('are calm, then warn, then blow, then calm again', () => {
    expect(windAt(gusts, 5)).toEqual({ push: 0, way: 0, show: 0 });
    const warning = windAt(gusts, 10 - WIND.warnSecs / 2);
    expect(warning.push).toBe(0); // the warning never pushes
    expect(warning.way).toBe(1);
    expect(warning.show).toBeGreaterThan(0);
    expect(windAt(gusts, 11.5)).toEqual({ push: 150, way: 1, show: 1 });
    expect(windAt(gusts, 13.1).way).toBe(0);
    expect(windAt(gusts, 21).push).toBe(-100);
  });

  it('start gently and stop gently', () => {
    expect(windAt(gusts, 10.1).push).toBeLessThan(60);
    expect(windAt(gusts, 12.95).push).toBeLessThan(60);
  });

  it('are just calm in a level without any', () => {
    expect(windAt(undefined, 30).way).toBe(0);
  });
});

describe('a boss that makes wind', () => {
  const own = { every: 8, secs: 2, push: 140 };
  it('never blows straight away, then goes right, left, right', () => {
    for (let t = 0; t < 8 - WIND.warnSecs; t += 0.1) expect(bossWind(own, t).way, `${t}`).toBe(0);
    expect(bossWind(own, 7.5)).toMatchObject({ push: 0, way: 1 });
    expect(bossWind(own, 9).push).toBe(140);
    expect(bossWind(own, 17).push).toBe(-140);
    expect(bossWind(own, 25).push).toBe(140);
    expect(bossWind(undefined, 25).way).toBe(0);
  });
});

describe('the gusts in the game', () => {
  const windy = LEVELS.filter((l) => l.gusts);
  it('are never too strong, too long, or too close together', () => {
    for (const level of windy) {
      let calmFrom = 0;
      for (const gust of level.gusts!) {
        expect(Math.abs(gust.push), `${level.id} ${gust.at}`).toBeLessThanOrEqual(WIND.most);
        expect(gust.secs, `${level.id} ${gust.at}`).toBeLessThanOrEqual(4);
        expect(gust.at - WIND.warnSecs, `${level.id} ${gust.at}`).toBeGreaterThanOrEqual(calmFrom + 2);
        calmFrom = gust.at + gust.secs;
      }
      expect(calmFrom, level.id).toBeLessThan(level.lengthSecs);
    }
  });

  it('come from bosses with a rest in between', () => {
    for (const boss of BOSSES) {
      for (const phase of boss.phases) {
        if (!phase.gusts) continue;
        expect(Math.abs(phase.gusts.push), boss.id).toBeLessThanOrEqual(WIND.most);
        expect(phase.gusts.every - phase.gusts.secs - WIND.warnSecs, boss.id).toBeGreaterThanOrEqual(2.5);
      }
    }
  });
});
