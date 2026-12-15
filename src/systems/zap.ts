/**
 * LIGHTNING: how the Lightning Fork's zap hops from robot to robot.
 *
 * The bolt hits one robot. Then the zap hops to the closest robot it hasn't
 * zapped yet, if there's one near enough, and from there to the next one, and
 * so on. `robots` is the most it can zap altogether, counting the first.
 *
 * No Phaser here, so tests/zap.test.ts can check the rules.
 */
import type { Point } from './motion';

/**
 * The robots a zap hops to after the first one, in order. `first` was hit by
 * the bolt itself, so it isn't in the answer.
 */
export function zapChain<T extends Point>(first: T, others: T[], robots: number, reach: number): T[] {
  const chain: T[] = [];
  let from = first;
  while (chain.length < robots - 1) {
    let next: T | null = null;
    let nearest = reach;
    for (const r of others) {
      if (r === first || chain.includes(r)) continue;
      const away = Math.hypot(r.x - from.x, r.y - from.y);
      if (away <= nearest) {
        nearest = away;
        next = r;
      }
    }
    if (!next) break; // nobody close enough: the zap fizzles out
    chain.push(next);
    from = next;
  }
  return chain;
}

/**
 * A zig-zag line from `from` to `to`, for drawing the zap. `wiggle()` gives a
 * random number from 0 to 1 (Math.random in the game).
 */
export function zigzag(from: Point, to: Point, wiggle: () => number, steps = 6, size = 13): Point[] {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const points: Point[] = [{ x: from.x, y: from.y }];
  for (let i = 1; i < steps; i++) {
    const off = (wiggle() * 2 - 1) * size; // pushed out to one side of the straight line
    points.push({ x: from.x + (dx * i) / steps - (dy / length) * off, y: from.y + (dy * i) / steps + (dx / length) * off });
  }
  points.push({ x: to.x, y: to.y });
  return points;
}
