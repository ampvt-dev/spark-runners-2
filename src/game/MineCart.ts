/**
 * THE MINE CART: every ship sits in a little cart in a cart level, with sparks
 * flying off its wheels. It's only for show. The speed comes from the ground,
 * which goes by three times as fast (CART_SCROLL in src/systems/pillars.ts).
 */
import Phaser from 'phaser';
import type { Point } from '../systems/motion';
import { addArt } from './art';

/** Just under the ships. */
const DEPTH = 27;

export class MineCart {
  private carts: Phaser.GameObjects.Image[] = [];
  private sparks: Phaser.GameObjects.Graphics;
  private age = 0;

  constructor(private scene: Phaser.Scene) {
    this.sparks = scene.add.graphics().setDepth(DEPTH + 0.1);
  }

  update(dt: number, ships: Point[]): void {
    this.age += dt;
    while (this.carts.length < ships.length) this.carts.push(addArt(this.scene, 0, 0, 'ground-geode-cart').setDepth(DEPTH));
    const g = this.sparks.clear();
    this.carts.forEach((cart, i) => {
      const ship = ships[i];
      cart.setVisible(ship !== undefined);
      if (!ship) return;
      const rattle = Math.sin(this.age * 46 + i) * 1.6;
      cart.setPosition(ship.x + rattle, ship.y + 12).setAngle(rattle * 0.8);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const long = 10 + Math.random() * 26;
          const [x, y] = [ship.x + side * (46 + Math.random() * 8), ship.y + 52 + Math.random() * 10];
          g.lineStyle(3, k ? 0xffd27a : 0xfff6d8, 0.4 + Math.random() * 0.6).lineBetween(x, y, x + side * long * 0.4, y + long);
        }
      }
    });
  }
}
