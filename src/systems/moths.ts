/**
 * MOTH DRONES: they can't help it, they just LOVE lights.
 *
 *  - A moth flies toward the nearest light it can see. Your headlight is a
 *    light, so moths fly at YOU.
 *  - A lit lantern is a much better light. Light one, and every moth near it
 *    forgets about you and flutters round it. Easy to scrap!
 *  - With no light in reach, a moth just drifts down the screen.
 *  - Moths turn slowly, so a quick sidestep always works.
 *
 * No Phaser here, so tests/moths.test.ts can check every rule.
 */
import type { MothStats } from '../data/types';
import type { Point } from './motion';

/** A light a moth can see. */
export interface MothLight extends Point {
  lantern: boolean; // a lit lantern (not a ship)
}

/** A lantern looks this many times closer than it is, so it beats a ship's headlight. */
export const LANTERN_PULL = 3;
/** Moths only leave for a light that's on the screen or just about. */
export const DRIFT_ANGLE = Math.PI / 2; // straight down the screen

/** Where a moth is and which way it's flying (an angle: 0 = right, a quarter turn = down). */
export interface Moth extends Point {
  heading: number;
}

/** The light this moth likes best, or null if it can't see any. */
export function favoriteLight(moth: Point, lights: MothLight[], stats: MothStats): MothLight | null {
  let best: MothLight | null = null;
  let bestAway = Infinity;
  for (const light of lights) {
    const away = Math.hypot(light.x - moth.x, light.y - moth.y);
    if (away > stats.reach) continue;
    const feels = light.lantern ? away / LANTERN_PULL : away;
    if (feels < bestAway) {
      best = light;
      bestAway = feels;
    }
  }
  return best;
}

/** The shortest way round from one angle to another (−half a turn to +half a turn). */
export function turnBetween(from: number, to: number): number {
  const full = Math.PI * 2;
  return ((((to - from + Math.PI) % full) + full) % full) - Math.PI;
}

/** Moves a moth for `dt` seconds. `speed` is in units per second. */
export function mothStep(moth: Moth, lights: MothLight[], stats: MothStats, speed: number, dt: number): Moth {
  const light = favoriteLight(moth, lights, stats);
  let want = DRIFT_ANGLE;
  if (light) {
    const toLight = Math.atan2(light.y - moth.y, light.x - moth.x);
    const away = Math.hypot(light.x - moth.x, light.y - moth.y);
    // Close to a lantern it flies AROUND it instead of into it
    const round = light.lantern && away < stats.orbit * 1.6;
    want = round ? toLight + (Math.PI / 2) * (away < stats.orbit ? 1.25 : 0.8) : toLight;
  }
  const most = stats.turn * dt;
  const heading = moth.heading + Math.min(most, Math.max(-most, turnBetween(moth.heading, want)));
  return { x: moth.x + Math.cos(heading) * speed * dt, y: moth.y + Math.sin(heading) * speed * dt, heading };
}
