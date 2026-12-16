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
 *  - SCRAP MAGNET: every pickup on the screen flies to the ship.
 *  - SPLIT: a twin flies on the other side of the screen, mirror-image, and
 *    shoots too. Both ships are small, so bullets miss more easily.
 *  - BLINK: a hop straight up the screen (or back, if you were steering back).
 *    Nothing can touch you on the way.
 *  - LAUNCH BAY: 4 Mini-Bees fly out, each to its own robot, and shoot at it.
 *  - FLARE: night turns into day, and small robots get dizzy: they slow down
 *    and can't shoot for a moment. Bosses wear sunglasses.
 *  - BONK: the ship charges forward and springs back. It knocks over every
 *    robot it touches and bats bullets away.
 *  - TIPTOE: the ship goes see-through, and nothing can touch it. (It can still shoot!)
 *  - SUNUP: night turns into day, and every robot bullet on the screen turns
 *    into a bit of scrap (up to SUNUP_SCRAP of them; the rest just pop).
 *
 * Moves that hurt robots (Split, Launch Bay, Bonk) hit as hard as the Nose
 * Cannon you're flying with, so they stay useful all the way to the finale.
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

/** The most bullets a Sunup turns into scrap. (Any more than this just pop.) */
export const SUNUP_SCRAP = 20;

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

// --- Blink ------------------------------------------------------------------------------

/** How far a Blink hops, and the least room it needs. */
export const BLINK_DISTANCE = 240;
export const BLINK_MIN_ROOM = 90;

/** Where a Blink ends up: up the screen, unless you were just steering back (or there's no room that way). */
export function blinkEnd(y: number, steered: 1 | -1 | 0, bounds: { minY: number; maxY: number }): number {
  const ahead = y - bounds.minY;
  const behind = bounds.maxY - y;
  let dir = steered === 1 ? 1 : -1; // 1 = back (down the screen), -1 = forward (up)
  if ((dir === -1 ? ahead : behind) < BLINK_MIN_ROOM) dir = -dir;
  return Math.min(bounds.maxY, Math.max(bounds.minY, y + dir * BLINK_DISTANCE));
}

// --- Bonk -------------------------------------------------------------------------------

/** How far forward a Bonk charges, and how wide the battering ram is (from a spot just ahead of the ship). */
export const BONK_REACH = 340;
export const BONK_RADIUS = 60;
export const BONK_AHEAD = 18;
/** A Bonk does as much damage as the Nose Cannon does in this many seconds (but never less than BONK_LEAST). */
export const BONK_SECS_OF_FIRE = 2.5;
export const BONK_LEAST = 12;

/** How far ahead of its starting spot the ship is during a Bonk: out fast, then springing back. `progress` goes 0 → 1. */
export function bonkAhead(progress: number): number {
  const p = Math.min(1, Math.max(0, progress));
  const out = 0.45; // the first part of the move is the charge
  if (p <= out) {
    const k = p / out;
    return BONK_REACH * (1 - (1 - k) * (1 - k));
  }
  const back = (p - out) / (1 - out);
  return BONK_REACH * (1 - back * back * (3 - 2 * back));
}

/** Does the battering ram touch this? */
export function bonkTouches(ship: Point, target: Point, radius: number): boolean {
  return Math.hypot(target.x - ship.x, target.y - (ship.y - BONK_AHEAD)) <= BONK_RADIUS + radius;
}

/** What a Bonk does to each robot it knocks over. `noseDamage` = the Nose Cannon's damage a second. */
export function bonkDamage(noseDamage: number): number {
  return Math.max(BONK_LEAST, noseDamage * BONK_SECS_OF_FIRE);
}

// --- Split ------------------------------------------------------------------------------

/** Both ships are this much smaller during a Split (the spot bullets can hit shrinks too). */
export const SPLIT_SIZE = 0.7;
/** The twin's shots do this much of your own shots' damage. */
export const TWIN_DAMAGE = 0.7;
/** The two ships never get closer than this. */
export const TWIN_GAP = 104;

/** Where the twin flies: mirror-image, on the other side of the screen. */
export function twinX(x: number, screenWidth: number): number {
  const mirror = screenWidth - x;
  if (Math.abs(mirror - x) >= TWIN_GAP) return mirror;
  return x <= screenWidth / 2 ? x + TWIN_GAP : x - TWIN_GAP; // you're in the middle: it keeps out of your way
}

// --- Launch Bay -------------------------------------------------------------------------

export const BEE_COUNT = 4;
/** Each bee shoots this often (shots a second). */
export const BEE_RATE = 2.5;
/** All 4 bees together do this much of the Nose Cannon's damage. */
export const BEES_SHARE = 0.6;
/** A bee hovers this far below its robot, and flies home for the last moment. */
export const BEE_BELOW = 130;
export const BEE_HOME_SECS = 0.7;

/** What one bee's shot does. */
export function beeDamage(noseDamage: number): number {
  return Math.max(0.5, (noseDamage * BEES_SHARE) / (BEE_COUNT * BEE_RATE));
}

/**
 * Which robot each bee goes for: the closest one nobody else has picked.
 * If there are more bees than robots, the extra bees share. Returns a target
 * number for each bee, or -1 if there's nothing to chase.
 */
export function beeTargets(bees: Point[], targets: Point[]): number[] {
  const taken = new Set<number>();
  return bees.map((bee) => {
    let best = -1;
    let bestScore = Infinity;
    targets.forEach((t, i) => {
      const score = Math.hypot(t.x - bee.x, t.y - bee.y) + (taken.has(i) ? 5000 : 0); // (a shared robot is the last choice)
      if (score < bestScore) {
        best = i;
        bestScore = score;
      }
    });
    if (best >= 0) taken.add(best);
    return best;
  });
}

// --- Flare ------------------------------------------------------------------------------

/** A dizzy robot moves at this share of its speed, and can't shoot. */
export const DIZZY_SPEED = 0.4;
/** Robots this tough or tougher are big machines: a Flare only makes them dizzy for half as long. */
export const FLARE_TOUGH = 20;

/** How long a Flare makes a robot dizzy. */
export function dizzySecs(flareSecs: number, robotArmor: number): number {
  return robotArmor >= FLARE_TOUGH ? flareSecs / 2 : flareSecs;
}
