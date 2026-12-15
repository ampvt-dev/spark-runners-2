/**
 * ZAP LINES: the crackly lightning between robots (the Lightning Fork).
 * Which robots get zapped is worked out in src/systems/zap.ts; this only draws.
 * Every line is drawn with one shared pen, wiped clean each frame.
 */
import Phaser from 'phaser';
import type { Point } from '../systems/motion';
import { zigzag } from '../systems/zap';

/** How long a zap stays on the screen, in seconds. */
const ZAP_SECS = 0.16;
/** Never more than this many at once (older iPads). */
const MOST = 24;

export class ZapLines {
  private g: Phaser.GameObjects.Graphics;
  private lines: { points: Point[]; left: number }[] = [];

  constructor(scene: Phaser.Scene) {
    this.g = scene.add.graphics().setDepth(43);
  }

  /** Lightning through these spots, in order. */
  zap(spots: Point[]): void {
    for (let i = 1; i < spots.length && this.lines.length < MOST; i++) {
      this.lines.push({ points: zigzag(spots[i - 1], spots[i], Math.random), left: ZAP_SECS });
    }
  }

  update(dt: number): void {
    if (this.lines.length === 0) return;
    const g = this.g.clear();
    for (const line of this.lines) line.left -= dt;
    this.lines = this.lines.filter((line) => line.left > 0);
    for (const { points, left } of this.lines) {
      const fade = left / ZAP_SECS;
      const path = points.map((p) => new Phaser.Math.Vector2(p.x, p.y));
      g.lineStyle(11, 0x43edff, 0.35 * fade).strokePoints(path, false);
      g.lineStyle(5, 0x9ff6ff, 0.9 * fade).strokePoints(path, false);
      g.lineStyle(2, 0xffffff, fade).strokePoints(path, false);
    }
  }
}
