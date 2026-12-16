/**
 * TEAMWORK: the co-op tricks that need a friend.
 *
 *  - MEGA BURST: two pilots set off their Spark Bursts within MEGA_WINDOW
 *    seconds of each other. KABOOM, twice as big: every robot bullet turns into
 *    scrap for everybody, and every robot takes another big hit.
 *  - WAKE-UP FLY-BY: a ship that goes down floats in a sleepy bubble until it
 *    reboots. A friend who flies over the bubble wakes it up at once, right there.
 *  - EMOTE STICKERS: the fixed list in src/data/emotes.ts, not too many at once.
 *
 * No Phaser here, so tests/teamwork.test.ts can check every rule.
 */
import { EMOTES, type Emote } from '../data/emotes';
import { novaBossDamage, novaDamage } from './bursts';
import type { Point } from './motion';

// --- Mega Burst -------------------------------------------------------------------------

/** Two Bursts this close together (in seconds) make a Mega Burst. */
export const MEGA_WINDOW = 2;

/**
 * What a Mega Burst does, on top of the two Bursts. Both pilots' iPads send
 * HALF of it each. (They can't agree on who was second, because messages take
 * a moment to arrive. This way it never matters.)
 */
export const MEGA_STRENGTH = 2;
export const megaDamage = (noseDamage: number) => (novaDamage(noseDamage) * MEGA_STRENGTH) / 2;
export const megaBossDamage = (noseDamage: number) => (novaBossDamage(noseDamage) * MEGA_STRENGTH) / 2;

/** Watches everybody's Bursts, and spots two that go off together. */
export class TeamBurst {
  private last: { seat: number; at: number } | null = null;

  /**
   * A pilot set off their Burst at `now` (seconds). Returns both seats if that
   * made a Mega Burst, or null. Each Burst only ever counts once.
   */
  burst(seat: number, now: number): [number, number] | null {
    const other = this.last;
    if (other && other.seat !== seat && now - other.at <= MEGA_WINDOW) {
      this.last = null;
      return [other.seat, seat];
    }
    this.last = { seat, at: now };
    return null;
  }

  /** Who is waiting for a friend to join in, or null. (For "Quick, burst with Bo!") */
  waiting(now: number): number | null {
    return this.last && now - this.last.at <= MEGA_WINDOW ? this.last.seat : null;
  }
}

// --- Waking up a friend -------------------------------------------------------------------

/** Fly this close to a sleeping friend's bubble to wake them up. */
export const WAKE_REACH = 78;
/** The bubble takes this long to blow up. Before that, you can't wake them. */
export const BUBBLE_SECS = 0.8;
/** Waking somebody up fills this much of your Spark meter. Good deeds pay! */
export const WAKE_SPARK = 0.25;

/** Are we close enough to wake them? `secs` is how long they've been asleep. */
export function canWake(me: Point, bubble: Point, secs: number): boolean {
  return secs >= BUBBLE_SECS && Math.hypot(me.x - bubble.x, me.y - bubble.y) <= WAKE_REACH;
}

/** Where a bubble floats: where the ship went down, but never so high up that nobody dares to go there. */
export function bubbleSpot(at: Point, box: { minX: number; maxX: number; minY: number; maxY: number }): Point {
  const highest = box.minY + (box.maxY - box.minY) * 0.3;
  return { x: Math.round(Math.min(box.maxX, Math.max(box.minX, at.x))), y: Math.round(Math.min(box.maxY, Math.max(highest, at.y))) };
}

// --- Emote stickers --------------------------------------------------------------------------

/** You can't send another sticker for this many seconds. (Nobody likes a honk every second. Well. Nobody grown-up.) */
export const EMOTE_REST = 1.2;

/** The sticker with this number, or null if there isn't one (a newer game, or a mixed-up message). */
export function emoteFrom(id: unknown): Emote | null {
  return typeof id === 'number' && Number.isInteger(id) ? EMOTES[id] ?? null : null;
}

/** Keeps the stickers from piling up. One of these for each pilot, so a message storm can't cover the screen either. */
export class EmoteRest {
  private at = -Infinity;

  /** True if a sticker may show now (and then the rest starts again). */
  ready(now: number): boolean {
    if (now - this.at < EMOTE_REST) return false;
    this.at = now;
    return true;
  }
}
