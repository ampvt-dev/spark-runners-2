/**
 * MAGPIE BOTS: Countess Candela's scrap thieves.
 *
 * A Magpie Bot doesn't shoot. It wants your SCRAP:
 *  1. ARRIVE: it flaps in from the top of the screen.
 *  2. HUNT: it flies to the nearest loose bit of scrap and snatches it, then
 *     the next one, and the next. No scrap around? It circles, waiting.
 *     (Scrap that's already flying to your ship is yours: it can't have that.)
 *  3. LEAVE: once its claws are full, or it gets bored, it flies off the top
 *     of the screen with everything it took.
 *
 * Scrap it before it leaves and it drops ALL of it, plus a bonus. So grab
 * your scrap quickly, or let it fill its claws and then blast it!
 *
 * No Phaser here, so tests/magpie.test.ts can check every rule.
 * The flying and the pictures are in src/game/Magpies.ts.
 */
import type { ThiefStats } from '../data/types';
import { stepToward, type Point } from './motion';

/** It flies down to this height before it starts hunting. */
export const ARRIVE_Y = 170;
/** It can snatch scrap this close to it. */
export const SNATCH_DIST = 30;
/** It never chases scrap lower than this: the bottom of the screen is yours. */
export const HUNT_FLOOR = 720;
/** It flies off this many times faster than it hunts. */
export const ESCAPE_SPEED = 1.35;
/** How it circles while it's waiting for scrap. */
const CIRCLE = { width: 190, height: 50, rate: 1.5 };

export type MagpieMood = 'arrive' | 'hunt' | 'leave';

/** What a Magpie Bot did this frame. */
export interface MagpieStep {
  x: number;
  y: number;
  /** The bit of scrap it just snatched: its place in the `loose` list (or null). */
  snatched: number | null;
}

/** One Magpie Bot's brain. */
export class MagpieBrain {
  mood: MagpieMood = 'arrive';
  /** The scrap it's carrying: what each bit is worth. */
  readonly loot: number[] = [];
  private hunting = 0; // seconds it has been hunting

  constructor(
    private readonly stats: ThiefStats,
    private readonly homeX: number, // it circles around here while it waits
  ) {}

  /** How much the scrap in its claws is worth. */
  get lootValue(): number {
    return this.loot.reduce((sum, value) => sum + value, 0);
  }

  /** What it drops when you scrap it: everything it took, plus the bonus if it took anything. */
  get dropValue(): number {
    return this.loot.length > 0 ? this.lootValue + this.stats.bonus : 0;
  }

  /** One frame. `loose` is the scrap lying around, with what each bit is worth. */
  step(dt: number, me: Point, speed: number, loose: (Point & { value: number })[]): MagpieStep {
    if (this.mood === 'arrive') {
      const next = stepToward(me, { x: me.x, y: ARRIVE_Y }, speed, dt);
      if (next.y >= ARRIVE_Y) this.mood = 'hunt';
      return { ...next, snatched: null };
    }
    if (this.mood === 'leave') return { x: me.x, y: me.y - speed * ESCAPE_SPEED * dt, snatched: null };

    this.hunting += dt;
    if (this.hunting >= this.stats.secs) this.mood = 'leave';

    const i = nearestScrap(me, loose);
    if (i === null) return { ...stepToward(me, this.waitingSpot(), speed * 0.6, dt), snatched: null };
    const next = stepToward(me, loose[i], speed, dt);
    if (Math.hypot(next.x - loose[i].x, next.y - loose[i].y) > SNATCH_DIST) return { ...next, snatched: null };
    this.loot.push(loose[i].value);
    if (this.loot.length >= this.stats.grabs) this.mood = 'leave'; // claws full!
    return { ...next, snatched: i };
  }

  /** Where it circles while there's nothing to steal. */
  private waitingSpot(): Point {
    const t = this.hunting * CIRCLE.rate;
    return { x: this.homeX + Math.sin(t) * CIRCLE.width, y: ARRIVE_Y + Math.sin(t * 2) * CIRCLE.height };
  }
}

/** The nearest bit of scrap it would go for (its place in the list), or null if there's none. */
export function nearestScrap(me: Point, loose: Point[]): number | null {
  let best: number | null = null;
  let nearest = Infinity;
  loose.forEach((bit, i) => {
    if (bit.y < 0 || bit.y > HUNT_FLOOR) return;
    const away = Math.hypot(bit.x - me.x, bit.y - me.y);
    if (away < nearest) {
      nearest = away;
      best = i;
    }
  });
  return best;
}
