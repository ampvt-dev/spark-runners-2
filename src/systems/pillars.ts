/**
 * CRYSTAL PILLARS (Geode Mines): tall crystals standing up out of the ground.
 *
 *  - NOTHING shoots through one. Not you, and not the robots. So hide behind it!
 *  - Bump into one and it SHATTERS on you. That hurts, but then it's gone.
 *  - A dashing ship smashes straight through, and doesn't feel a thing.
 *  - They scroll with the ground. On the Mine Cart the ground goes three times as
 *    fast, and the pillars come in GATES: a row of crystals with one gap.
 *  - The Big Digger digs up new ones while you fight it (BossPhase.digs).
 *
 * No Phaser here, so tests/pillars.test.ts can check every rule.
 */
import type { BossPhase, Level, PillarSpot } from '../data/types';
import { GROUND_START_GAP } from './groundTargets';
import { GROUND_SPEED } from './paths';
import { circlesOverlap } from './motion';

/** How many times faster the ground goes by when you're on a mine cart. */
export const CART_SCROLL = 3;

export const PILLAR = {
  hurtsShip: 2, // what a bump does (times the world's punch): the same as flying into a robot
  radius: 46, // a normal pillar
  gateGap: 230, // the gap in a gate, from crystal to crystal
  least: 190, // no gap may be smaller than this (a test checks)
  steer: 250, // and you never have to steer faster than this from one gap to the next (units a second)
};

/** Where the pillars of a gate can stand: from the left edge of the sky to the right. */
export const GATE_LEFT = 30;
export const GATE_RIGHT = 738;

export interface Standing {
  x: number;
  y: number;
  r: number;
}

/** How fast the ground goes by in this level: 1 is normal, 3 on a mine cart. */
export const groundHurry = (level: Pick<Level, 'cart'>): number => (level.cart ? CART_SCROLL : 1);

/** Where a pillar is, `age` seconds after it scrolled in. */
export const pillarY = (age: number, hurry = 1): number => -GROUND_START_GAP + GROUND_SPEED * hurry * age;

/** The first pillar that this circle touches. */
export function pillarTouching<P extends Standing>(pillars: readonly P[], x: number, y: number, radius: number): P | null {
  return pillars.find((p) => circlesOverlap(p.x, p.y, p.r, x, y, radius)) ?? null;
}

/**
 * A GATE: a row of crystals right across the mine, with a gap at gapX.
 *   gate(20, 300) = at 20 seconds, a gate you fly through at x = 300
 */
export function gate(at: number, gapX: number, gap = PILLAR.gateGap): PillarSpot[] {
  const r = PILLAR.radius;
  const spots: PillarSpot[] = [];
  // Going out from the gap both ways, shoulder to shoulder
  for (let x = gapX - gap / 2 - r; x > GATE_LEFT - r; x -= r * 2 + 4) spots.push({ at, x, r });
  for (let x = gapX + gap / 2 + r; x < GATE_RIGHT + r; x += r * 2 + 4) spots.push({ at, x, r });
  return spots;
}

/** The widest gap in a row of pillars: where its middle is, and how wide. */
export function widestGap(row: readonly PillarSpot[]): { x: number; wide: number } {
  const sorted = [...row].sort((a, b) => a.x - b.x);
  let from = GATE_LEFT;
  let best = { x: 0, wide: 0 };
  for (const edge of [...sorted.map((p) => ({ left: p.x - p.r, right: p.x + p.r })), { left: GATE_RIGHT, right: GATE_RIGHT }]) {
    if (edge.left - from > best.wide) best = { x: (from + edge.left) / 2, wide: edge.left - from };
    from = Math.max(from, edge.right);
  }
  return best;
}

/** The level's pillars, sorted into rows (pillars that scroll in together). */
export function pillarRows(pillars: readonly PillarSpot[]): { at: number; row: PillarSpot[] }[] {
  const rows = new Map<number, PillarSpot[]>();
  for (const p of pillars) rows.set(p.at, [...(rows.get(p.at) ?? []), p]);
  return [...rows].map(([at, row]) => ({ at, row })).sort((a, b) => a.at - b.at);
}

/** How many pillars a digging boss has dug up, `t` seconds into its phase, and where number `n` (1, 2, 3...) goes. */
export const dugUp = (digs: BossPhase['digs'], t: number): number => (digs ? Math.floor(t / digs.every) : 0);
export const digSpot = (digs: NonNullable<BossPhase['digs']>, n: number): number => digs.xs[(n - 1) % digs.xs.length];
