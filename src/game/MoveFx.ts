/**
 * MOVE EFFECTS: what a ship's special move looks like
 * (the rules are in src/systems/shipMoves.ts).
 *
 *  - Zip Dash: a trail of see-through copies of the ship, fading away.
 *  - Bubble Guard: a big shiny dome in front of the ship. It blinks just
 *    before it pops, and wobbles when it eats a bullet.
 */
import Phaser from 'phaser';
import { GUARD_RADIUS, type MoveTimer } from '../systems/shipMoves';
import type { ShipModel } from './ShipModel';

/** A new see-through copy of the ship this often during a dash, and how long it takes to fade. */
const GHOST_EVERY = 0.028;
const GHOST_FADE = 0.28;
/** The bubble blinks when this many seconds (or fewer) are left. */
const BLINK_FROM = 0.5;

const BUBBLE = 'px-guard-bubble';

export class MoveFx {
  private ghosts: { image: Phaser.GameObjects.Image; left: number }[] = [];
  private nextGhost = 0;
  private bubble: Phaser.GameObjects.Image | null = null;
  private wobble = 0;
  private time = 0;

  constructor(
    private scene: Phaser.Scene,
    private model: ShipModel,
    private move: MoveTimer,
    private depth: number,
  ) {}

  /** Every frame, after the ship has moved. */
  update(dt: number): void {
    this.time += dt;
    if (this.move.move.id === 'zip-dash') this.trail(dt);
    else this.showBubble(dt);
  }

  /** The bubble just ate a bullet: it wobbles. */
  ate(): void {
    this.wobble = 1;
  }

  hide(): void {
    for (const g of this.ghosts) g.image.setVisible(false);
    this.bubble?.setVisible(false);
  }

  destroy(): void {
    for (const g of this.ghosts) g.image.destroy();
    this.bubble?.destroy();
  }

  // --- Zip Dash -------------------------------------------------------------------------

  private trail(dt: number): void {
    for (const g of this.ghosts) {
      if (g.left <= 0) continue;
      g.left -= dt;
      g.image.setAlpha(Math.max(0, g.left / GHOST_FADE) * 0.55);
      if (g.left <= 0) g.image.setVisible(false);
    }
    if (!this.move.active) {
      this.nextGhost = 0;
      return;
    }
    this.nextGhost -= dt;
    if (this.nextGhost > 0) return;
    this.nextGhost = GHOST_EVERY;
    // Use a faded copy again if there is one
    let ghost = this.ghosts.find((g) => g.left <= 0);
    if (!ghost) {
      ghost = { image: this.scene.add.image(0, 0, this.model.hull.texture.key), left: 0 };
      this.ghosts.push(ghost);
    }
    ghost.left = GHOST_FADE;
    ghost.image.setPosition(this.model.x, this.model.y).setScale(this.model.hull.scaleX).setTintFill(this.move.move.color);
    ghost.image.setDepth(this.depth - 3).setAlpha(0.55).setVisible(true);
  }

  // --- Bubble Guard ---------------------------------------------------------------------

  private showBubble(dt: number): void {
    if (!this.move.active) {
      this.bubble?.setVisible(false);
      return;
    }
    if (!this.bubble) {
      makeBubble(this.scene);
      this.bubble = this.scene.add.image(0, 0, BUBBLE).setDepth(this.depth + 1.5);
    }
    this.wobble = Math.max(0, this.wobble - dt * 4);
    const opening = Math.min(1, this.move.progress * 8 + 0.3); // it puffs up as it opens
    const left = (1 - this.move.progress) * this.move.move.secs;
    const blink = left < BLINK_FROM && Math.floor(this.time * 14) % 2 === 0;
    const size = opening * (1 + Math.sin(this.time * 30) * 0.06 * this.wobble + Math.sin(this.time * 4) * 0.015);
    this.bubble.setVisible(true).setPosition(this.model.x, this.model.y).setScale(size, size * (2 - size)).setAlpha(blink ? 0.35 : 0.95);
  }
}

/** Draws the dome once: the front (top) part of a circle, with a thick shiny edge. */
function makeBubble(scene: Phaser.Scene): void {
  if (scene.textures.exists(BUBBLE)) return;
  const r = GUARD_RADIUS;
  const size = r * 2 + 16;
  const c = size / 2;
  // Just past half a circle, so the ends curl round the wings a little
  const from = Phaser.Math.DegToRad(176);
  const to = Phaser.Math.DegToRad(364);
  const g = scene.make.graphics({}, false);
  g.fillStyle(0x9fe8ff, 0.2).slice(c, c, r, from, to).fillPath();
  g.lineStyle(9, 0x43b8ff, 0.4).beginPath().arc(c, c, r - 2, from, to).strokePath();
  g.lineStyle(4, 0xe8fbff, 1).beginPath().arc(c, c, r - 2, from, to).strokePath();
  // Two shiny streaks, like a soap bubble
  g.lineStyle(6, 0xffffff, 0.75).beginPath().arc(c, c, r - 18, Phaser.Math.DegToRad(205), Phaser.Math.DegToRad(242)).strokePath();
  g.lineStyle(4, 0xffb8e8, 0.6).beginPath().arc(c, c, r - 16, Phaser.Math.DegToRad(300), Phaser.Math.DegToRad(330)).strokePath();
  g.generateTexture(BUBBLE, size, size);
  g.destroy();
}
