/**
 * THE RACE DASHBOARD: the clock, your five lamps, how fast you're going, and
 * a little map of the track with everybody on it.
 */
import Phaser from 'phaser';
import { GAME_W } from '../../config/display';
import { PALETTE } from '../../data/palette';
import type { LevelLayout } from '../../systems/hudLayout';
import { RACE, timeText } from '../../systems/race';
import { HUD_COLORS, drawTopBand } from '../../ui/hudPanels';
import { addText, box, roundButton } from '../../ui/widgets';

const MAP_W = 320;

export interface DashNews {
  time: number; // hundredths
  lamps: number;
  speed: number;
  share: number; // how far along the track, 0 to 1
  others: { share: number; color: number }[];
}

export class RaceDash {
  private g: Phaser.GameObjects.Graphics;
  private clock: Phaser.GameObjects.Text;
  private speed: Phaser.GameObjects.Text;
  private lampY: number;
  private mapY: number;
  private lastLamps = 0;
  private pop = 0; // a lamp just lit (or they went out): how much longer the row is big

  constructor(scene: Phaser.Scene, layout: LevelLayout, name: string, onPause: (() => void) | null) {
    drawTopBand(scene, layout);
    const back = scene.add.graphics().setDepth(100);
    const bottom = layout.viewBottom + 40;
    back.fillStyle(HUD_COLORS.metal).fillRect(0, layout.dashTop, GAME_W, bottom - layout.dashTop);
    back.lineStyle(6, HUD_COLORS.metalLight).lineBetween(0, layout.dashTop + 3, GAME_W, layout.dashTop + 3);
    back.lineStyle(3, HUD_COLORS.amber).lineBetween(0, layout.dashTop + 3, GAME_W, layout.dashTop + 3);
    const y = layout.blockTop + 82;
    box(scene, 130, y, 220, 108).setDepth(100);
    box(scene, GAME_W / 2, y, 280, 108).setDepth(100);
    box(scene, GAME_W - 130, y, 220, 108).setDepth(100);
    this.clock = addText(scene, 130, y + 12, '0.00', 40, '#FFE9A8').setDepth(102);
    addText(scene, 130, y - 32, 'TIME', 16, '#B4BCDD').setDepth(102);
    addText(scene, GAME_W / 2, y - 32, 'LAMPS = SPEED', 16, '#B4BCDD').setDepth(102);
    this.lampY = y + 14;
    this.speed = addText(scene, GAME_W - 130, y + 12, '0', 40, '#8FF3FF').setDepth(102);
    addText(scene, GAME_W - 130, y - 32, 'ZOOMS AN HOUR', 16, '#B4BCDD').setDepth(102);
    addText(scene, GAME_W / 2, layout.stripY + 32, name, 20, '#F4ECD8').setDepth(102);
    this.mapY = layout.stripY;
    if (onPause) roundButton(scene, GAME_W - 54 - layout.insetRight, layout.stripY + 30, 'icon-btn-pause', onPause).setScale(0.8);
    this.g = scene.add.graphics().setDepth(101);
  }

  update(dt: number, n: DashNews): void {
    const g = this.g.clear();
    this.clock.setText(timeText(n.time));
    this.speed.setText(`${Math.round(n.speed)}`);
    if (n.lamps !== this.lastLamps) this.pop = 0.2;
    this.lastLamps = n.lamps;
    this.pop = Math.max(0, this.pop - dt);
    // The lamps
    for (let i = 0; i < RACE.lamps; i++) {
      const x = GAME_W / 2 + (i - 2) * 48;
      const lit = i < n.lamps;
      const r = 17 + (lit ? this.pop * 18 : 0);
      if (lit) g.fillStyle(PALETTE.supernovaGold, 0.25).fillCircle(x, this.lampY, r + 9);
      g.fillStyle(PALETTE.outline).fillCircle(x, this.lampY, r + 3);
      g.fillStyle(lit ? PALETTE.supernovaGold : 0x39406a).fillCircle(x, this.lampY, r);
      if (lit) g.fillStyle(0xffffff, 0.8).fillCircle(x - r * 0.3, this.lampY - r * 0.3, r * 0.25);
    }
    // The map: a line with a flag at the end
    const left = GAME_W / 2 - MAP_W / 2;
    const y = this.mapY + 5;
    g.fillStyle(PALETTE.outline, 0.9).fillRoundedRect(left - 3, y - 8, MAP_W + 6, 16, 8);
    g.fillStyle(0x39406a).fillRoundedRect(left, y - 5, MAP_W, 10, 5);
    for (let i = 0; i < 4; i++) g.fillStyle(i % 3 === 0 ? 0xffffff : PALETTE.outline).fillRect(left + MAP_W + 8 + (i % 2) * 8, y - 8 + Math.floor(i / 2) * 8, 8, 8);
    for (const other of n.others) this.dot(g, left + MAP_W * other.share, y, 7, other.color);
    this.dot(g, left + MAP_W * n.share, y, 9, PALETTE.heroEnamel);
  }

  private dot(g: Phaser.GameObjects.Graphics, x: number, y: number, r: number, color: number): void {
    g.fillStyle(PALETTE.outline).fillCircle(x, y, r + 2);
    g.fillStyle(color).fillCircle(x, y, r);
  }
}
