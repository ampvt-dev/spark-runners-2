/**
 * THE LAMP METER: how much light is left in your lamp, in a Night Run
 * (src/systems/nightRun.ts). A little lamp and a warm bar under the progress bar.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import { NIGHT_RUN } from '../systems/nightRun';

const W = 210;
const WARM = 0xffd27a;
const LOW = 0xff9a4a;

export class LampMeter {
  private g: Phaser.GameObjects.Graphics;
  private clock = 0;

  constructor(
    scene: Phaser.Scene,
    private y: number,
  ) {
    this.g = scene.add.graphics().setDepth(101);
  }

  /** Every frame: `share` is how full the lamp is, 0 to 1. */
  update(dt: number, share: number): void {
    this.clock += dt;
    const low = share < NIGHT_RUN.lowAt;
    const color = low ? LOW : WARM;
    const x = GAME_W / 2 - W / 2 + 16;
    const g = this.g.clear();
    g.fillStyle(PALETTE.outline, 0.9).fillRoundedRect(x - 4, this.y - 11, W + 8, 22, 9);
    g.fillStyle(0x2c365c, 1).fillRoundedRect(x, this.y - 7, W, 14, 6);
    if (share > 0.02) g.fillStyle(color, 1).fillRoundedRect(x, this.y - 7, Math.max(12, W * share), 14, 6);
    // The lamp: a round bulb that pulses when it's low
    const r = 13 + (low ? Math.sin(this.clock * 8) * 2 : 0);
    g.fillStyle(color, 0.25 + share * 0.3).fillCircle(x - 20, this.y, r + 8);
    g.fillStyle(PALETTE.outline, 1).fillCircle(x - 20, this.y, r + 3);
    g.fillStyle(color, 1).fillCircle(x - 20, this.y, r);
    g.fillStyle(0xffffff, 0.8).fillCircle(x - 24, this.y - 4, 4);
  }
}
