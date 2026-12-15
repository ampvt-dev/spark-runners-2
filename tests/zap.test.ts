/** LIGHTNING (src/systems/zap.ts): how a zap hops from robot to robot. */
import { describe, expect, it } from 'vitest';
import { zapChain, zigzag } from '../src/systems/zap';

const at = (x: number, y = 0) => ({ x, y });

describe('a zap', () => {
  it('hops to the closest robot each time', () => {
    const first = at(0);
    const [near, next, far] = [at(50), at(110), at(170)];
    expect(zapChain(first, [far, next, near], 4, 80)).toEqual([near, next, far]);
  });

  it('counts the first robot, so a 2-robot zap hops once', () => {
    const first = at(0);
    expect(zapChain(first, [at(50), at(90)], 2, 80)).toHaveLength(1);
    expect(zapChain(first, [at(50)], 1, 80)).toHaveLength(0);
  });

  it('stops when nobody is close enough, and never zaps anybody twice', () => {
    const first = at(0);
    const a = at(50);
    expect(zapChain(first, [first, a, at(400)], 5, 80)).toEqual([a]);
  });
});

describe('the zig-zag line', () => {
  it('starts and ends exactly on the robots', () => {
    const line = zigzag(at(10, 20), at(110, 220), () => 0.9);
    expect(line[0]).toEqual(at(10, 20));
    expect(line[line.length - 1]).toEqual(at(110, 220));
    expect(line).toHaveLength(7);
  });

  it('wiggles no further than its size', () => {
    for (const p of zigzag(at(0), at(100), () => 1, 6, 13)) expect(Math.abs(p.y)).toBeLessThanOrEqual(13);
  });

  it('copes with two robots in the same spot', () => {
    for (const p of zigzag(at(5, 5), at(5, 5), () => 0.5)) expect(Number.isFinite(p.x + p.y)).toBe(true);
  });
});
