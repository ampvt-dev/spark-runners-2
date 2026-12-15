/**
 * NOSE TRICKS: what Spark Runners 2's special shots do when they hit
 * (or when they've flown far enough).
 *
 *  - LIGHTNING hops on from the robot it hit to the next ones (src/systems/zap.ts).
 *  - POPCORN pops into a fan of little shots (src/systems/popcorn.ts).
 *
 * (Boomerangs do their own flying: see Bullet.ts.)
 * The level scene tells this class about hits, and passes in how to hurt a robot.
 */
import type Phaser from 'phaser';
import { canBeHit } from '../systems/groundTargets';
import { popShots, readyToPop } from '../systems/popcorn';
import type { Point } from '../systems/motion';
import { zapChain } from '../systems/zap';
import { playSound } from './audio';
import type { Effects } from './fx';
import type { Bullet, BulletPool } from './objects/Bullet';
import type { Robot } from './objects/Robot';
import { ZapLines } from './ZapLines';

/** The little shots a kernel pops into. */
const POPPED = 'shot-player-popcorn';

export class NoseTricks {
  private lines: ZapLines;

  constructor(
    private scene: Phaser.Scene,
    private fx: Effects,
  ) {
    this.lines = new ZapLines(scene);
  }

  /** Every frame: lightning fades, and kernels that have flown far enough pop. */
  update(dt: number, pools: BulletPool[]): void {
    this.lines.update(dt);
    for (const pool of pools) {
      for (const b of pool.live()) if (b.popcorn && readyToPop(b.age, b.popcorn)) this.pop(b, pool);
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

  /** POP! The kernel turns into little shots. They skip whatever the kernel already hit. */
  pop(b: Bullet, pool: BulletPool): void {
    const { popcorn, x, y } = b;
    if (!popcorn) return;
    const alreadyHit = [...b.hits];
    b.kill();
    this.fx.hitSpark(x, y);
    playSound(this.scene, 'sfx-popcorn');
    for (const shot of popShots(popcorn)) {
      const little = pool.fire(x, y, shot.vx, shot.vy, { damage: popcorn.damage, texture: POPPED });
      little?.hits.push(...alreadyHit);
    }
  }
}
