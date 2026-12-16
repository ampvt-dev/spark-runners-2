/**
 * WIND (Cloudtop Isles): gusts that push everything sideways.
 *
 *    calm  ->  WARNING (pale streaks, all going one way)  ->  WHOOSH!  ->  calm
 *
 *  - The gust pushes SHIPS, ROBOT BULLETS and YOUR SHOTS. Shots are lighter,
 *    so you can curve yours round a corner. Robots have propellers, and don't
 *    care.
 *  - Nobody gets hurt by wind. It only makes you steer.
 *  - Levels write their gusts down (Level.gusts). Some bosses make their own
 *    (BossPhase.gusts): those blow right, then left, then right...
 *  - What the wind is doing is worked out from the clock, so in co-op every
 *    iPad feels the same gust.
 *
 * No Phaser here, so tests/wind.test.ts can check every rule.
 */
import type { BossPhase, Gust } from '../data/types';

export const WIND = {
  warnSecs: 1.3, // the streaks show up this long before it blows
  easeSecs: 0.4, // how long it takes to get to full strength (and to die down)
  bullets: 0.45, // robot bullets get this share of a ship's push
  shots: 1.1, // your shots get a bit more
  most: 210, // no gust pushes harder than this (units a second)
};

export interface WindNow {
  /** What a ship feels right now, in units a second: minus is left, plus is right. */
  push: number;
  /** Which way the wind blows, or is about to: -1, 1, or 0 when it's calm. */
  way: -1 | 0 | 1;
  /** How much of it you can see, 0 (calm) to 1 (blowing hard). The warning is about a third. */
  show: number;
}

export const CALM: WindNow = { push: 0, way: 0, show: 0 };

/** What one gust is doing, `t` seconds after it starts to blow (minus = it's still on its way). */
function gustNow(gust: Omit<Gust, 'at'>, t: number): WindNow {
  if (t < -WIND.warnSecs || t > gust.secs) return CALM;
  const way = gust.push < 0 ? -1 : 1;
  if (t < 0) return { push: 0, way, show: 0.15 + 0.2 * (1 + t / WIND.warnSecs) };
  const strength = Math.min(1, t / WIND.easeSecs, (gust.secs - t) / WIND.easeSecs);
  return { push: gust.push * strength, way, show: 0.35 + 0.65 * strength };
}

/** The level's wind at this time. */
export function windAt(gusts: readonly Gust[] | undefined, time: number): WindNow {
  for (const gust of gusts ?? []) {
    const now = gustNow(gust, time - gust.at);
    if (now.way !== 0) return now;
  }
  return CALM;
}

/** A boss's wind, `t` seconds into its phase: one gust every `every` seconds, right, then left... */
export function bossWind(gusts: BossPhase['gusts'], t: number): WindNow {
  if (!gusts) return CALM;
  const number = Math.round(t / gusts.every); // the gust we're nearest to (there's no gust 0)
  for (const n of [number, number + 1]) {
    if (n < 1) continue;
    const now = gustNow({ secs: gusts.secs, push: n % 2 ? gusts.push : -gusts.push }, t - n * gusts.every);
    if (now.way !== 0) return now;
  }
  return CALM;
}
