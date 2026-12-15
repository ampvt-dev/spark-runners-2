/**
 * MINI-BEES: the 4 little helpers inside the Hive Hauler (its Launch Bay move).
 *
 * They zip out, each picks its own robot, hover under it and shoot. For the
 * last moment they all fly home. Who chases what, and how hard they sting,
 * is in src/systems/shipMoves.ts.
 */
import Phaser from 'phaser';
import type { Point } from '../systems/motion';
import { BEE_BELOW, BEE_COUNT, BEE_HOME_SECS, BEE_RATE, beeDamage, beeTargets, type MoveTimer } from '../systems/shipMoves';
import { addArt } from './art';
import type { BulletPool } from './objects/Bullet';

const SPEED = 560; // how fast a bee flies, units per second
const SHOT_SPEED = 1000;
/** A bee shoots when its robot is no more than this far to the side. */
const AIM = 46;
/** With nothing to chase, the bees circle the ship this far out. */
const CIRCLE = 92;

interface Bee {
  sprite: Phaser.GameObjects.Image;
  nextShot: number;
}

export class MiniBees {
  private bees: Bee[] = [];
  private time = 0;

  constructor(
    private scene: Phaser.Scene,
    private move: MoveTimer,
    private depth: number,
  ) {}

  /** Every frame. `noseDamage` is the Nose Cannon's damage a second (the bees sting in step with it). */
  update(dt: number, ship: Point, targets: Point[], shots: BulletPool, noseDamage: number): void {
    if (!this.move.active) return this.hide();
    this.time += dt;
    if (this.bees.length === 0) this.hatch(ship);
    if (!this.bees[0].sprite.visible) {
      // Fresh out of the bay: they all start at the ship
      this.bees.forEach((bee, i) => {
        bee.sprite.setVisible(true).setPosition(ship.x + (i - 1.5) * 16, ship.y);
        bee.nextShot = 0.3 + i * 0.1;
      });
    }
    const goingHome = (1 - this.move.progress) * this.move.move.secs < BEE_HOME_SECS;
    const ahead = targets.filter((t) => t.y > 40 && t.y < ship.y - 60);
    const picks = goingHome ? this.bees.map(() => -1) : beeTargets(this.bees.map((b) => b.sprite), ahead);

    this.bees.forEach((bee, i) => {
      const robot = ahead[picks[i]];
      const spin = this.time * 3 + (i / BEE_COUNT) * Math.PI * 2;
      const out = goingHome ? 0 : CIRCLE;
      const goal = robot
        ? { x: robot.x + Math.sin(this.time * 5 + i * 2) * 14, y: Math.min(ship.y - 30, robot.y + BEE_BELOW) }
        : { x: ship.x + Math.cos(spin) * out, y: ship.y + Math.sin(spin) * out * 0.6 };
      this.fly(bee.sprite, goal, dt);

      bee.nextShot -= dt;
      if (!robot || bee.nextShot > 0 || Math.abs(robot.x - bee.sprite.x) > AIM) return;
      bee.nextShot = 1 / BEE_RATE;
      shots.fire(bee.sprite.x, bee.sprite.y - 14, 0, -SHOT_SPEED, { damage: beeDamage(noseDamage), scale: 0.7 });
    });
  }

  hide(): void {
    for (const bee of this.bees) bee.sprite.setVisible(false);
  }

  destroy(): void {
    for (const bee of this.bees) bee.sprite.destroy();
    this.bees = [];
  }

  private hatch(ship: Point): void {
    for (let i = 0; i < BEE_COUNT; i++) {
      this.bees.push({ sprite: addArt(this.scene, ship.x, ship.y, 'fx-mini-bee').setDepth(this.depth + 1).setVisible(false), nextShot: 0 });
    }
  }

  /** Flies toward `goal`, slowing down as it gets there, and leans into its turns. */
  private fly(sprite: Phaser.GameObjects.Image, goal: Point, dt: number): void {
    const dx = goal.x - sprite.x;
    const dy = goal.y - sprite.y;
    const away = Math.hypot(dx, dy);
    if (away < 0.5) return;
    const step = Math.min(away * Math.min(1, dt * 9), SPEED * dt);
    sprite.x += (dx / away) * step;
    sprite.y += (dy / away) * step;
    sprite.setRotation(Phaser.Math.Clamp(dx / 200, -0.5, 0.5));
  }
}
