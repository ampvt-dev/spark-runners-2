/**
 * CLAP CLAP! Countess Candela's trick, on the Lantern Ark: she claps twice and
 * the lights go off.
 *
 *  - The dark comes down quickly (FADE_SECS), but never past DARKEST
 *    (src/systems/light.ts): it's always moonlit.
 *  - It lasts as long as the level says (`secs`), and then they come back on.
 *  - Light a LANTERN while they're off and they come back on straight away,
 *    and that pays extra scrap (CLAP_BONUS).
 *
 * No Phaser here, so tests/blackout.test.ts can check every rule.
 */
import type { Blackout } from '../data/types';
import { DARKEST } from './light';

/** How long the lights take to go off, or come back on. */
export const FADE_SECS = 0.5;
/** The lights are never off for longer than this. */
export const LONGEST_BLACKOUT = 10;
/** Scrap for getting the lights back on with a lantern (before difficulty). */
export const CLAP_BONUS = 40;

export class Blackouts {
  /** 0 = the lights are on, 1 = all the way off. */
  gloom = 0;
  private offUntil = -1;
  private left: Blackout[];

  constructor(list: Blackout[] = [], startAt = 0) {
    this.left = [...list].sort((a, b) => a.at - b.at).filter((b) => b.at >= startAt);
  }

  /** Are the lights off right now? */
  get off(): boolean {
    return this.offUntil > 0;
  }

  /** Every frame. `time` is seconds into the level. Says when the lights have just gone off, or come back on. */
  update(dt: number, time: number): 'off' | 'on' | null {
    let news: 'off' | 'on' | null = null;
    if (this.off && time >= this.offUntil) {
      this.offUntil = -1;
      news = 'on';
    }
    if (this.left.length > 0 && time >= this.left[0].at) {
      const { secs } = this.left.shift()!;
      this.offUntil = time + Math.min(LONGEST_BLACKOUT, secs);
      news = 'off';
    }
    const step = dt / FADE_SECS;
    this.gloom = this.off ? Math.min(1, this.gloom + step) : Math.max(0, this.gloom - step);
    return news;
  }

  /** A lantern was lit. Returns true if that got the lights back on. */
  lanternLit(): boolean {
    if (!this.off) return false;
    this.offUntil = -1;
    return true;
  }
}

/** How dark it is: the level's own night, sliding toward the darkest night there is. */
export const gloomy = (dark: number, gloom: number): number => dark + (Math.max(dark, DARKEST) - dark) * gloom;
