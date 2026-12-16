/**
 * BULLETS and the BULLET POOL
 *
 * Shooters fire lots of bullets. Making and deleting thousands of objects
 * would make the game stutter, so we keep a "pool": bullets that leave the
 * screen are switched off and reused for the next shot.
 *
 * Some bullets are special:
 *  - pierce: goes through several robots before it stops (Bolt Driver)
 *  - homing: steers toward the nearest robot (Rocket Pod rockets)
 *  - missile: creeps out slowly, then rockets off, and goes boom when it
 *    hits (Boom Tube). The level scene does the boom.
 *  - boomerang: flies out, then back to the ship that threw it (Boomerang Blades)
 *  - zap: when it hits, lightning hops on to more robots (Lightning Fork)
 *  - popcorn: pops into little shots after a moment (Popcorn Popper)
 *    (For both of those, the level scene does the hopping and popping.)
 *  - mine: rolls to a stop and waits for a robot (Mine Layer)
 *  - vortex: sucks robots in as it floats past (Vortex Vac)
 *  - GIZMOS (src/systems/gizmos.ts) add more: bounce, split in two, big, freeze
 *
 * DRAW ORDER: every bullet is drawn at its pool's depth. Player shots (15)
 * fly over all the scenery, the ground targets and the robots, and they wear
 * a soft glow and a thin dark outline so they show up on any ground
 * (src/game/shotGlow.ts).
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../../config/display';
import type { BoomerangStats, MissileStats, PopStats, WeaponStats, ZapStats } from '../../data/types';
import { artScale, tex } from '../art';
import { glowShot, wantsGlow, type GlowShot } from '../shotGlow';
import { BLADE_LIFE, bladeSpeed, caught, comingBack, homeward } from '../../systems/boomerang';
import { mineBlinks, mineSpeed } from '../../systems/mines';
import type { VortexStats } from '../../systems/vortex';
import { missileSpeed } from '../../systems/missiles';
import type { Point } from '../../systems/motion';

export interface ShotOptions {
  damage?: number;
  texture?: string; // a different picture than the pool's usual one
  pierce?: number; // robots it can go through (1 = stops at the first)
  homing?: number; // how fast it turns toward robots, radians per second (0 = flies straight)
  /** A missile: it starts slow and speeds up to (vx, vy), see src/systems/missiles.ts. */
  missile?: MissileStats;
  /** A boomerang: it comes back `home` (the ship that threw it, wherever it is by then). */
  boomerang?: { stats: BoomerangStats; home: Point };
  zap?: ZapStats;
  popcorn?: PopStats;
  mine?: number; // rolls to a stop, and waits this many seconds
  vortex?: VortexStats; // sucks robots in as it floats past
  scale?: number; // drawn this much bigger or smaller than usual (1 = normal size)
  // What gizmos add
  bounce?: number; // bounces off the edges this many times
  splits?: number; // splits in two when it's done hitting; each half does this share of the damage
  big?: number; // this many times bigger, to look at AND to hit
  freeze?: number; // robots it hits are chilly for this many seconds
  burn?: WeaponStats['burn']; // robots it hits catch fire (src/systems/elements.ts)
  string?: boolean; // a boomerang on a string (the Yo-Yo Cannon)
}

/** A boomerang blade spins this many degrees a second. */
const BLADE_SPIN = 1100;

export class Bullet extends Phaser.GameObjects.Image {
  vx = 0;
  vy = 0;
  radius = 4;
  damage = 1;
  pierce = 1;
  homing = 0;
  /** Robots this bullet already went through, so it can't hit the same one twice. */
  hits: object[] = [];
  /** Missiles only: how it flies and how big its boom is (null for ordinary bullets). */
  missile: MissileStats | null = null;
  /** Boomerangs only: how it flies, and the ship it comes back to. */
  boomerang: { stats: BoomerangStats; home: Point } | null = null;
  zap: ZapStats | null = null;
  popcorn: PopStats | null = null;
  mine = 0;
  vortex: VortexStats | null = null;
  bounce = 0;
  splits = 0;
  freeze = 0;
  burn: WeaponStats['burn'] | null = null;
  string = false;
  topSpeed = 0; // a missile's or boomerang's full speed
  age = 0; // seconds since it was fired
  /** Robot bullets: it's passing close to the ship's heart (a close call, once it flies clear; src/systems/closeCalls.ts). */
  close = false;

  /** Moves the bullet. Switches it off once it leaves the screen. */
  step(dt: number): void {
    if (this.boomerang) return this.boomerangStep(dt);
    this.age += dt;
    if (this.missile) this.missileThrust();
    if (this.mine > 0) this.mineWait(dt);
    if (this.vortex) this.setRotation(this.age * 7); // round and round it goes
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.bounce > 0) this.bounceEdge();
    const margin = 40;
    if (this.y < -margin || this.y > GAME_H + margin || this.x < -margin || this.x > GAME_W + margin) {
      this.kill();
    }
  }

  /** A Bouncer's shot: boing, off the sides and the top. Then it can hit everybody again. */
  private bounceEdge(): void {
    const side = (this.x < 0 && this.vx < 0) || (this.x > GAME_W && this.vx > 0);
    const top = this.y < 0 && this.vy < 0;
    if (!side && !top) return;
    if (side) this.vx = -this.vx;
    if (top) {
      this.vy = -this.vy;
      if (Math.abs(this.vx) < 60) this.vx = (this.x < GAME_W / 2 ? 1 : -1) * 130; // not straight back down the same line
    }
    this.bounce--;
    this.hits.length = 0;
    this.setRotation(Math.atan2(this.vx, -this.vy));
  }

  /** Turns a homing bullet a little toward `target`, keeping its speed. */
  steer(target: Point, dt: number): void {
    const speed = Math.hypot(this.vx, this.vy);
    const now = Math.atan2(this.vy, this.vx);
    const want = Math.atan2(target.y - this.y, target.x - this.x);
    const turn = Phaser.Math.Angle.Wrap(want - now);
    const step = Phaser.Math.Clamp(turn, -this.homing * dt, this.homing * dt);
    this.vx = Math.cos(now + step) * speed;
    this.vy = Math.sin(now + step) * speed;
    this.setRotation(Math.atan2(this.vx, -this.vy));
  }

  /** A mine rolls to a stop, turns slowly while it waits, then blinks and fizzles out. */
  private mineWait(dt: number): void {
    const speed = mineSpeed(this.age, this.topSpeed);
    const now = Math.hypot(this.vx, this.vy) || 1;
    this.vx = (this.vx / now) * Math.max(speed, 0.001); // (never quite zero, so it remembers which way it was going)
    this.vy = (this.vy / now) * Math.max(speed, 0.001);
    this.angle += 70 * dt;
    this.setAlpha(mineBlinks(this.age, this.mine) ? 0.35 : 1);
    if (this.age > this.mine) this.kill();
  }

  /** A missile keeps its direction but changes speed: slow out of the tube, then WHOOSH. */
  private missileThrust(): void {
    const speed = missileSpeed(this.age, this.topSpeed, this.missile!);
    const now = Math.hypot(this.vx, this.vy) || 1;
    this.vx = (this.vx / now) * speed;
    this.vy = (this.vy / now) * speed;
  }

  // --- Boomerangs (src/systems/boomerang.ts) ------------------------------------------

  /** True for a boomerang on its way home. */
  get returning(): boolean {
    return this.boomerang !== null && comingBack(this.age, this.boomerang.stats.outSecs);
  }

  /** Out, round, and home to the ship. (It can fly off the edge: it'll be back!) */
  private boomerangStep(dt: number): void {
    const { stats, home } = this.boomerang!;
    const wasReturning = this.returning;
    this.age += dt;
    if (this.returning && !wasReturning) this.hits.length = 0; // it can hit everybody again on the way back
    const speed = bladeSpeed(this.age, this.topSpeed, stats.outSecs);
    if (this.returning) {
      const back = homeward(this, home, speed);
      this.vx = back.vx;
      this.vy = back.vy;
    } else {
      const now = Math.hypot(this.vx, this.vy) || 1;
      this.vx = (this.vx / now) * speed;
      this.vy = (this.vy / now) * speed;
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.angle += BLADE_SPIN * dt;
    if ((this.returning && caught(this, home)) || this.age > BLADE_LIFE) this.kill();
  }

  /**
   * A boomerang hit something too big to cut through (a boss). On the way out
   * it turns round there and then, and gets one more hit as it leaves.
   */
  bounceOff(target: object): void {
    if (this.returning) {
      this.hits.push(target);
      return;
    }
    this.age = this.boomerang!.stats.outSecs;
    this.hits.length = 0;
  }

  kill(): void {
    this.setActive(false).setVisible(false);
  }
}

export class BulletPool {
  readonly group: Phaser.GameObjects.Group;
  /** Each shot picture's texture and scale, worked out once (player shots get their glowing copy). */
  private looks = new Map<string, GlowShot>();

  constructor(
    private scene: Phaser.Scene,
    private textureKey: string,
    private radius: number,
    maxSize: number,
    private depth: number,
  ) {
    this.group = scene.add.group({ classType: Bullet, maxSize, runChildUpdate: false });
  }

  /** The texture and scale a shot picture is drawn with. */
  private lookOf(key: string): GlowShot {
    let look = this.looks.get(key);
    if (!look) {
      look = wantsGlow(key) ? glowShot(this.scene, key) : { key: tex(this.scene, key), scale: artScale(this.scene, key) };
      this.looks.set(key, look);
    }
    return look;
  }

  /** Fires one bullet. Returns null if every bullet is already in use. */
  fire(x: number, y: number, vx: number, vy: number, opts: ShotOptions = {}): Bullet | null {
    const look = this.lookOf(opts.texture ?? this.textureKey);
    const b = this.group.get(x, y, look.key) as Bullet | null;
    if (!b) return null;
    b.clearTint(); // (a Glow-Bug's sparks are tinted)
    b.setTexture(look.key).setActive(true).setVisible(true).setScale(look.scale * (opts.scale ?? 1) * (opts.big ?? 1));
    b.setDepth(this.depth); // (a group's setDepth only reaches bullets that already exist, so each one is set here)
    b.setPosition(x, y);
    b.vx = vx;
    b.vy = vy;
    b.damage = opts.damage ?? 1;
    b.pierce = opts.pierce ?? 1;
    b.homing = opts.homing ?? 0;
    b.hits.length = 0;
    b.age = 0;
    b.close = false;
    b.missile = opts.missile ?? null;
    b.boomerang = opts.boomerang ?? null;
    b.zap = opts.zap ?? null;
    b.popcorn = opts.popcorn ?? null;
    b.mine = opts.mine ?? 0;
    b.vortex = opts.vortex ?? null;
    b.setAlpha(1); // (it may have been a blinking mine)
    b.bounce = opts.bounce ?? 0;
    b.splits = opts.splits ?? 0;
    b.freeze = opts.freeze ?? 0;
    b.burn = opts.burn ?? null;
    b.string = opts.string ?? false;
    b.topSpeed = Math.hypot(vx, vy);
    if (b.missile) {
      // A missile starts by creeping out of its tube
      const k = b.missile.launchSpeed / (b.topSpeed || 1);
      b.vx *= k;
      b.vy *= k;
    }
    b.radius = opts.boomerang?.stats.size ?? this.radius * (opts.big ?? 1);
    // Point long bullets the way they're flying (0 rad = up the screen)
    b.setRotation(Math.atan2(vx, -vy));
    return b;
  }

  /** Every bullet that's currently flying. */
  live(): Bullet[] {
    return this.group.getMatching('active', true) as Bullet[];
  }

  step(dt: number): void {
    for (const b of this.live()) b.step(dt);
  }

  /** Steers every homing bullet toward the nearest target. */
  steer(targets: Point[], dt: number): void {
    if (targets.length === 0) return;
    for (const b of this.live()) {
      if (b.homing <= 0) continue;
      let best = targets[0];
      let bestDist = Infinity;
      for (const t of targets) {
        const d = (t.x - b.x) ** 2 + (t.y - b.y) ** 2;
        if (d < bestDist && t.y < b.y + 60) {
          best = t;
          bestDist = d;
        }
      }
      if (bestDist < Infinity) b.steer(best, dt);
    }
  }

  clear(): void {
    for (const b of this.live()) b.kill();
  }
}
