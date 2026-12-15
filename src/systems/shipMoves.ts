/**
 * SHIP MOVES: the rules for the special trick each ship can do
 * (the list is in src/data/shipMoves.ts).
 *
 *  - Every move lasts a moment, then rests. You can't use it again until it's rested.
 *  - ZIP DASH: a quick dash sideways. Nothing can touch the ship while it
 *    lasts, and a tiny bit after. It goes the way you were just steering. If
 *    you weren't, or there's no room that way, it goes where there's more room.
 *    Dash THROUGH a bullet and it counts as a close call!
 *  - BUBBLE GUARD: a round shield in front of the ship that eats robot
 *    bullets for 2 seconds. It doesn't cover your back.
 *
 * No Phaser here, so tests/shipMoves.test.ts can check every rule.
 */
import type { ShipMove } from '../data/shipMoves';
import type { Point } from './motion';

/** How far a Zip Dash goes, in game units (the screen is 768 wide). */
export const DASH_DISTANCE = 230;
/** If there's less room than this on one side, the dash goes the other way. */
export const DASH_MIN_ROOM = 90;
/** You're still untouchable for this long after a dash ends, so it never ends in a nasty surprise. */
export const DASH_GRACE = 0.14;
/** Steering counts as "just now" for this many seconds. */
export const STEER_MEMORY = 0.7;

/** How far the Bubble Guard reaches from the middle of the ship. */
export const GUARD_RADIUS = 82;
/** The bubble covers the front, and this far behind the ship's middle. */
export const GUARD_BACK = 6;

/** Counts a move's time and its rest. */
export class MoveTimer {
  private left = 0; // seconds of the move still to go
  private rest = 0; // seconds of rest still to go

  constructor(readonly move: ShipMove) {}

  /** The move is happening right now. */
  get active(): boolean {
    return this.left > 0;
  }
  /** Rested, and ready to go. */
  get ready(): boolean {
    return this.left <= 0 && this.rest <= 0;
  }
  /** For the ring around the button: 0 just after the move, up to 1 when it's ready. */
  get charge(): number {
    if (this.active) return 0;
    return 1 - this.rest / this.move.rest;
  }
  /** How far through the move we are: 0 at the start, 1 at the end (and when it isn't happening). */
  get progress(): number {
    return 1 - this.left / this.move.secs;
  }

  /** Starts the move. Returns false if it isn't ready yet. */
  use(): boolean {
    if (!this.ready) return false;
    this.left = this.move.secs;
    return true;
  }

  /** Time passes. Returns true at the moment the move ends. */
  tick(dt: number): boolean {
    if (this.left > 0) {
      this.left -= dt;
      if (this.left > 0) return false;
      this.left = 0;
      this.rest = this.move.rest;
      return true;
    }
    this.rest = Math.max(0, this.rest - dt);
    return false;
  }

  /** Rested straight away (a ship that just rebooted). */
  reset(): void {
    this.left = 0;
    this.rest = 0;
  }
}

// --- Zip Dash -------------------------------------------------------------------------

/** Remembers which way you last steered, so a dash knows where to go. */
export class SteerMemory {
  private dir: 1 | -1 | 0 = 0;
  private age = Infinity;

  /** The ship was steered sideways by `dx`. Tiny wobbles don't count. */
  steer(dx: number): void {
    if (Math.abs(dx) < 0.5) return;
    this.dir = dx > 0 ? 1 : -1;
    this.age = 0;
  }
  tick(dt: number): void {
    this.age += dt;
  }
  /** 1 = right, -1 = left, 0 = you weren't steering just now. */
  get recent(): 1 | -1 | 0 {
    return this.age <= STEER_MEMORY ? this.dir : 0;
  }
}

/** Which way a dash goes: 1 = right, -1 = left. */
export function dashDirection(x: number, steered: 1 | -1 | 0, bounds: { minX: number; maxX: number }): 1 | -1 {
  const right = bounds.maxX - x;
  const left = x - bounds.minX;
  const roomier = right >= left ? 1 : -1;
  if (steered === 0) return roomier;
  const room = steered === 1 ? right : left;
  return room >= DASH_MIN_ROOM ? steered : roomier;
}

/** Where a dash ends up: DASH_DISTANCE away, but never past the edge. */
export function dashEnd(x: number, dir: 1 | -1, bounds: { minX: number; maxX: number }): number {
  return Math.min(bounds.maxX, Math.max(bounds.minX, x + dir * DASH_DISTANCE));
}

/** Where the ship is during a dash: fast at first, then slowing down into the landing. `progress` goes 0 → 1. */
export function dashX(from: number, to: number, progress: number): number {
  const p = Math.min(1, Math.max(0, progress));
  return from + (to - from) * (1 - (1 - p) * (1 - p));
}

// --- Bubble Guard ---------------------------------------------------------------------

/** Does the Bubble Guard eat this bullet? Yes if it touches the bubble, at the front of the ship. */
export function guardEats(ship: Point, bullet: Point, bulletRadius: number): boolean {
  if (bullet.y > ship.y + GUARD_BACK) return false; // behind us: the bubble only covers the front
  return Math.hypot(bullet.x - ship.x, bullet.y - ship.y) <= GUARD_RADIUS + bulletRadius;
}
