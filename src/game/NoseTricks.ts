/**
 * NOSE TRICKS: what Spark Runners 2's special shots do when they hit
 * (or when they've flown far enough).
 *
 *  - LIGHTNING hops on from the robot it hit to the next ones (src/systems/zap.ts).
 *  - POPCORN pops into a fan of little shots (src/systems/popcorn.ts).
 *  - A shot from a gun with a Wishbone Chip SPLITS in two (src/systems/gizmos.ts).
 *
 *  - A VORTEX sucks robots in as it floats past (src/systems/vortex.ts).
 *  - A CRYSTAL shatters: it's popcorn with sharper shots (PopStats.look).
 *  - A YO-YO is a boomerang on a string: this draws the string.
 *
 * (Boomerangs do their own flying: see Bullet.ts.)
 * The level scene tells this class about hits, and passes in how to hurt a robot.
 */
import type Phaser from 'phaser';
import { PALETTE } from '../data/palette';
import { canBeHit } from '../systems/groundTargets';
import { popShots, readyToPop, secondPop } from '../systems/popcorn';
import type { Point } from '../systems/motion';
import { vortexPull } from '../systems/vortex';
import { zapChain } from '../systems/zap';
import { playSound } from './audio';
import type { Effects } from './fx';
import type { Bullet, BulletPool } from './objects/Bullet';
import type { Robot } from './objects/Robot';
import { ZapLines } from './ZapLines';

/** The little shots a kernel pops into. */
const POPPED = 'shot-player-popcorn';
/** A split shot's two halves fly this far apart from the old way (radians). */
const SPLIT_ANGLE = 0.6;

export class NoseTricks {
  private lines: ZapLines;
  private strings: Phaser.GameObjects.Graphics; // the Yo-Yo Cannon's strings

  constructor(
    private scene: Phaser.Scene,
    private fx: Effects,
  ) {
    this.lines = new ZapLines(scene);
    this.strings = scene.add.graphics().setDepth(14.8);
  }

  /** Every frame: lightning fades, yo-yo strings follow, and kernels that have flown far enough pop. */
  update(dt: number, pools: BulletPool[]): void {
    this.lines.update(dt);
    this.strings.clear().lineStyle(3, PALETTE.playerShot, 0.8);
    for (const pool of pools) {
      for (const b of pool.live()) {
        if (b.popcorn && readyToPop(b.age, b.popcorn)) this.pop(b, pool);
        if (b.string && b.boomerang) this.strings.lineBetween(b.boomerang.home.x, b.boomerang.home.y - 30, b.x, b.y);
      }
    }
  }

  /** Vortex orbs pull flying robots in. Runaways and things on the ground hold on tight. */
  suck(dt: number, pool: BulletPool, robots: Robot[]): void {
    for (const b of pool.live()) {
      if (!b.vortex) continue;
      for (const r of robots) {
        if (!r.active || r.kind.ground || r.kind.runaway || r.y < 0 || b.hits.includes(r)) continue;
        const by = vortexPull(b, r, r.kind.hitRadius, b.vortex, dt);
        r.nudge(by.x, by.y);
      }
    }
  }

  /**
   * A lightning bolt hit `first` (a robot, or a boss). Draws the zap, and
   * returns the robots it hops on to, for the level scene to hurt.
   */
  zap(b: Bullet, first: Point, robots: Robot[]): Robot[] {
    if (!b.zap) return [];
    const near = robots.filter((r) => r.active && canBeHit(r) && r.y > 0);
    const chain = zapChain<Point>(first, near, b.zap.robots, b.zap.reach) as Robot[];
    this.lines.zap([first, ...chain]);
    for (const r of chain) this.fx.hitSpark(r.x, r.y);
    return chain;
  }

  /** SNAP! A shot that's done hitting splits in two. The halves skip whatever it already hit. */
  split(b: Bullet, pool: BulletPool): void {
    const { splits, x, y, damage, freeze, burn } = b;
    const alreadyHit = [...b.hits];
    const speed = Math.hypot(b.vx, b.vy);
    const way = Math.atan2(b.vy, b.vx);
    b.kill();
    for (const turn of [-SPLIT_ANGLE, SPLIT_ANGLE]) {
      const half = pool.fire(x, y, Math.cos(way + turn) * speed, Math.sin(way + turn) * speed, { damage: damage * splits, freeze, burn: burn ?? undefined, scale: 0.75 });
      half?.hits.push(...alreadyHit);
    }
  }

  /** POP! The kernel turns into little shots. They skip whatever the kernel already hit. */
  pop(b: Bullet, pool: BulletPool): void {
    const { popcorn, x, y } = b;
    if (!popcorn) return;
    const alreadyHit = [...b.hits];
    b.kill();
    this.fx.hitSpark(x, y);
    playSound(this.scene, 'sfx-popcorn');
    for (const shot of popShots(popcorn)) {
      const little = pool.fire(x, y, shot.vx, shot.vy, { damage: popcorn.damage, texture: popcorn.look ?? POPPED, popcorn: secondPop(popcorn) });
      little?.hits.push(...alreadyHit);
    }
  }
}
