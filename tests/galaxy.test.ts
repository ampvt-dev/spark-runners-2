import { describe, expect, it } from 'vitest';
import { WORLDS } from '../src/data/worlds';
import type { Level, World } from '../src/data/types';
import { PLANET_R, currentWorld, galaxySpots, isWorldOpen, mapOrder, pathPoint, secretSpot, trailSpots, worldStats } from '../src/systems/galaxy';
import type { Progress } from '../src/systems/save';

const worlds: World[] = [
  { id: 'a', name: 'A', blurb: '', levels: ['a1', 'a2'], secretLevels: ['a-secret'] } as World,
  { id: 'b', name: 'B', blurb: '', levels: ['b1', 'b2'] } as World,
];
// In these tests the next world opens when you clear the one before (like the real trail)
const progress = (done: string[], extra: Partial<Progress> = {}): Progress => ({
  levelsDone: done,
  levelsOpen: done.includes('a2') ? ['a1', 'b1'] : ['a1'],
  secretsFound: [],
  memoryChips: [],
  ...extra,
});
const levels = [{ id: 'a1', secrets: [{ id: 's1' }, { id: 's2' }] }, { id: 'a2' }, { id: 'b1' }] as unknown as Level[];

describe('the galaxy map', () => {
  it('opens a world once its first level is open', () => {
    expect(isWorldOpen(progress([]), worlds, worlds[0])).toBe(true);
    expect(isWorldOpen(progress([]), worlds, worlds[1])).toBe(false);
    expect(isWorldOpen(progress(['a1', 'a2']), worlds, worlds[1])).toBe(true);
  });

  it('counts levels, secrets left and chips found in a world', () => {
    const p = progress(['a1'], { secretsFound: ['s1'], memoryChips: ['c1'] });
    const chips = [
      { id: 'c1', levelId: 'a1' },
      { id: 'c2', levelId: 'a-secret' },
      { id: 'c3', levelId: 'b1' },
    ];
    expect(worldStats(p, worlds[0], levels, chips)).toEqual({ done: 1, total: 2, secretsLeft: 1, logsFound: 1, logsTotal: 2 });
  });

  it('starts on the checkpoint world, else the newest unfinished one', () => {
    expect(currentWorld(progress([]), worlds).id).toBe('a');
    expect(currentWorld(progress(['a1', 'a2']), worlds).id).toBe('b');
    expect(currentWorld(progress(['a1', 'a2'], { checkpoint: { level: 'a1', time: 30, armor: 5 } }), worlds).id).toBe('a');
    expect(currentWorld(progress(['a1', 'a2', 'b1', 'b2'], { levelsOpen: ['a1', 'b1'] }), worlds).id).toBe('b');
  });

  it('lays out a zig-zag trail from the bottom up', () => {
    const spots = trailSpots(4, 230, 650);
    expect(spots).toHaveLength(4);
    expect(spots[0].y).toBe(650);
    expect(spots[3].y).toBe(230);
    expect(spots[0].x).not.toBe(spots[1].x);
    expect(trailSpots(0)).toEqual([]);
    expect(trailSpots(1)).toHaveLength(1);
  });

  it('puts secret levels out toward the roomier side', () => {
    expect(secretSpot({ x: 210, y: 400 }, 768).x).toBeGreaterThan(384);
    expect(secretSpot({ x: 540, y: 400 }, 768).x).toBeLessThan(384);
  });

  it('keeps every planet on the screen', () => {
    for (const s of galaxySpots(9, 768)) {
      expect(s.x).toBeGreaterThan(80);
      expect(s.x).toBeLessThan(688);
    }
    expect(galaxySpots(0, 768)).toEqual([]);
  });

  it('leaves room under every planet for its name and two lines of stats', () => {
    const spots = galaxySpots(9, 768);
    for (const a of spots) {
      for (const b of spots) {
        if (a === b) continue;
        if (a.y === b.y) expect(Math.abs(a.x - b.x)).toBeGreaterThan(230); // as wide as "The Dark Drawer"
        else expect(Math.abs(a.y - b.y)).toBeGreaterThan(PLANET_R * 2 + 90);
      }
    }
  });

  it('winds like a snake, so the next world is always right beside the last one, or just above it', () => {
    const spots = galaxySpots(9, 768);
    for (let i = 1; i < spots.length; i++) {
      const [a, b] = [spots[i - 1], spots[i]];
      expect(a.x === b.x || a.y === b.y, `world ${i + 1}`).toBe(true);
    }
  });

  it('swings the path out to the edge between rows, but never off the screen', () => {
    const [, , c, d] = galaxySpots(9, 768);
    expect(pathPoint(c, d, 0, 768)).toEqual(c);
    expect(pathPoint(c, d, 1, 768)).toEqual(d);
    const middle = pathPoint(c, d, 0.5, 768);
    expect(middle.x).toBeGreaterThan(c.x + 80);
    expect(middle.x).toBeLessThan(768);
  });

  it('puts hidden worlds after the path, so the path never runs through them', () => {
    const order = mapOrder(WORLDS);
    const firstHidden = order.findIndex((w) => w.hidden);
    expect(order.slice(firstHidden).every((w) => w.hidden)).toBe(true);
    expect(order).toHaveLength(WORLDS.length);
  });
});
