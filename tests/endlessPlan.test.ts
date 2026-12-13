/**
 * ENDLESS PLAN: Endless is built only from what the worlds already have
 * (their waves, set pieces, flyers, ground targets, scenery, songs and
 * bosses), every world's robots are evened out to about the same toughness,
 * and the guards rotate so you meet every boss.
 */
import { describe, expect, it } from 'vitest';
import { getEnemy, getGroundTarget, getScenery, getSong } from '../src/data/registry';
import { WORLD_MODULES } from '../src/data/worlds';
import {
  ENDLESS_WORLDS,
  ENDLESS_WORLD_LIST,
  MAX_FORMATION,
  chunksOf,
  endlessLevel,
  growWave,
  seededRng,
  stretchAt } from '../src/systems/endlessPlan';

describe('the worlds in Endless', () => {
  it('are every campaign world plus the secret world and the Far Rift, in campaign order', () => {
    expect(ENDLESS_WORLDS).toEqual(WORLD_MODULES.map((m) => m.world.id));
  });

  it('each bring waves, flyers, ground targets, scenery and at least one guard', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      expect(w.chunks.length, w.id).toBeGreaterThan(15); // (the Junk Dimension has just one trail level)
      expect(w.flyers.length, w.id).toBeGreaterThan(0);
      expect(w.ground.length, w.id).toBe(3);
      expect(w.looks.length, w.id).toBeGreaterThan(1);
      expect(w.bosses.length, w.id).toBeGreaterThan(0);
    }
  });

  it("only use robots that exist, and never secret robots or Supernova-only waves", () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const chunk of w.chunks) {
        for (const wave of chunk.waves) {
          expect(() => getEnemy(wave.enemy)).not.toThrow();
          expect(wave.tag).toBeUndefined();
          expect(wave.supernovaOnly).toBeFalsy();
        }
      }
      for (const id of w.flyers) expect(() => getEnemy(id)).not.toThrow();
      for (const id of w.ground) expect(() => getGroundTarget(id)).not.toThrow();
    }
  });

  it('chunks start at 0, are in time order, and are short', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const chunk of w.chunks) {
        expect(chunk.waves[0].at).toBe(0);
        for (let i = 1; i < chunk.waves.length; i++) expect(chunk.waves[i].at).toBeGreaterThanOrEqual(chunk.waves[i - 1].at);
        expect(chunk.length).toBeLessThanOrEqual(8);
      }
    }
  });

  it("keeps each set piece's waves together in one chunk", () => {
    const level = {
      ...endlessLevel(stretchAt(0, 1)),
      waves: [
        { at: 10, enemy: 'rustfall-drone', count: 3, formation: 'line' as const, path: 'cross' as const, x: 0, setPiece: 'crossfire' as const },
        { at: 12.5, enemy: 'rustfall-drone', count: 3, formation: 'line' as const, path: 'cross' as const, x: 0, setPiece: 'crossfire' as const },
        { at: 20, enemy: 'rustfall-drone', count: 5, formation: 'v' as const, path: 'sway' as const, x: 384 },
        { at: 20.5, enemy: 'rustfall-swooper', count: 4, formation: 'line' as const, path: 'swoop' as const, x: 200 },
        { at: 30, enemy: 'rustfall-glint', count: 1, formation: 'single' as const, path: 'sway' as const, x: 200, tag: 'glint' },
      ],
    };
    const chunks = chunksOf([level]);
    expect(chunks).toHaveLength(2); // the crossfire, then the two close waves (the secret robot is left out)
    expect(chunks[0].waves.map((w) => w.at)).toEqual([0, 2.5]);
    expect(chunks[1].waves.map((w) => w.at)).toEqual([0, 0.5]);
  });

  it('use scenery and songs that exist (never upside-down or lightning scenery)', () => {
    for (const w of ENDLESS_WORLD_LIST) {
      for (const look of w.looks) {
        const s = getScenery(look.scenery);
        expect(s.reverse).toBeFalsy();
        expect(s.light).not.toBe('lightning');
        expect(() => getSong(look.music)).not.toThrow();
      }
    }
  });
});

describe('stretches and guards', () => {
  it('are the same for the same seed', () => {
    for (let i = 0; i < 12; i++) expect(stretchAt(i, 7)).toEqual(stretchAt(i, 7));
  });

  it('pick different scenery on different runs', () => {
    const looks = new Set(Array.from({ length: 30 }, (_, seed) => stretchAt(0, seed).scenery));
    expect(looks.size).toBeGreaterThan(1);
  });

});

describe('heat makes formations grow', () => {
  const v = { at: 0, enemy: 'rustfall-drone', count: 5, formation: 'v' as const, path: 'sway' as const, x: 384 };

  it('adds robots to plain formations, up to a limit', () => {
    expect(growWave(v, 2).count).toBe(7);
    expect(growWave({ ...v, count: 9 }, 3).count).toBe(MAX_FORMATION);
    expect(growWave(v, 0)).toBe(v);
  });

  it('leaves set pieces and single robots alone (a wall keeps its gap)', () => {
    expect(growWave({ ...v, setPiece: 'wall' }, 3).count).toBe(5);
    expect(growWave({ ...v, formation: 'single', count: 1 }, 3).count).toBe(1);
  });
});

describe('seeded random numbers', () => {
  it('repeat for the same seed and stay between 0 and 1', () => {
    const a = seededRng(99);
    const b = seededRng(99);
    for (let i = 0; i < 100; i++) {
      const n = a();
      expect(n).toBe(b());
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });
});
