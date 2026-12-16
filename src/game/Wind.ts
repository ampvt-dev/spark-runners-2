/**
 * THE WIND, drawn: pale streaks rushing across the screen, and two or three
 * chevrons at the edge it blows from. When it blows is in src/systems/wind.ts.
 *
 * Few pale streaks = it's coming.   Lots of bright ones = hold on to your hat.
 */
import Phaser from 'phaser';
import { GAME_H, GAME_W } from '../config/display';
import type { WindNow } from '../systems/wind';
import { playSound } from './audio';

const STREAKS = 34;
const WHITE = 0xe6f2ff;

interface Streak {
  img: Phaser.GameObjects.Image;
  speed: number;
  from: number; // it shows up once the wind is at least this strong
}

export class Wind {
  private streaks: Streak[] = [];
  private arrows: Phaser.GameObjects.Graphics;
  private age = 0;
  private last: WindNow['way'] = 0;

  constructor(
    private scene: Phaser.Scene,
    /** A gust is on its way (said once per gust). */
    private coming: () => void,
  ) {
    if (!scene.textures.exists('px-wind')) {
      // A long soft line, brightest in the middle
      const g = scene.make.graphics({}, false);
      for (let i = 0; i < 24; i++) g.fillStyle(0xffffff, Math.sin(((i + 0.5) / 24) * Math.PI)).fillRect(i * 8, 0, 8, 4);
      g.generateTexture('px-wind', 192, 4);
      g.destroy();
    }
    for (let i = 0; i < STREAKS; i++) {
      const img = scene.add.image(Math.random() * GAME_W, ((i + 0.5) / STREAKS) * GAME_H, 'px-wind').setTint(WHITE).setDepth(14.4).setAlpha(0);
      img.setScale(0.6 + Math.random() * 0.9, i % 3 ? 0.7 : 1.2);
      this.streaks.push({ img, speed: 900 + Math.random() * 700, from: ((i * 7) % STREAKS) / STREAKS });
    }
    this.arrows = scene.add.graphics().setDepth(14.5);
  }

  update(dt: number, wind: WindNow): void {
    this.age += dt;
    if (wind.way !== 0 && this.last === 0) {
      playSound(this.scene, 'sfx-gust');
      this.coming();
    }
    this.last = wind.way;
    for (const s of this.streaks) {
      const { img } = s;
      const want = wind.way !== 0 && s.from < wind.show ? 0.2 + wind.show * 0.35 : 0;
      img.setAlpha(img.alpha + (want - img.alpha) * Math.min(1, dt * 7));
      if (wind.way === 0) continue;
      img.x += wind.way * s.speed * (0.4 + wind.show * 0.6) * dt;
      img.y += Math.sin(this.age * 3 + s.from * 20) * 14 * dt; // (wind wobbles)
      const edge = img.displayWidth / 2 + 10;
      if (img.x > GAME_W + edge) img.x = -edge;
      else if (img.x < -edge) img.x = GAME_W + edge;
    }
    this.drawArrows(wind);
  }

  /** ">>>" at the edge it comes from, blinking while it's still on its way. */
  private drawArrows(wind: WindNow): void {
    const g = this.arrows.clear();
    if (wind.way === 0 || wind.push !== 0) return;
    const start = wind.way > 0 ? 30 : GAME_W - 30;
    for (let i = 0; i < 3; i++) {
      const on = 0.35 + 0.65 * Math.max(0, Math.sin(this.age * 10 - i * 1.1));
      const x = start + wind.way * i * 34;
      for (const y of [GAME_H * 0.3, GAME_H * 0.56]) {
        for (const [width, color] of [[12, 0x211a2b], [6, WHITE]] as const) {
          g.lineStyle(width, color, on).strokePoints([new Phaser.Math.Vector2(x, y - 24), new Phaser.Math.Vector2(x + wind.way * 20, y), new Phaser.Math.Vector2(x, y + 24)], false);
        }
      }
    }
  }
}
