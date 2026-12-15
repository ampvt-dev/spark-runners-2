/**
 * MOVE EFFECTS: what a ship's special move looks like
 * (the rules are in src/systems/shipMoves.ts).
 *
 *  - Zip Dash: a trail of see-through copies of the ship, fading away.
 *  - Bubble Guard: a big shiny dome in front of the ship. It blinks just
 *    before it pops, and wobbles when it eats a bullet.
 *  - Scrap Magnet: rings that shrink toward the ship, like a whirlpool.
 *  - Split, Blink: a puff of stars where a ship pops in or out.
 *  - Flare: one huge ring of light, and a glow round the ship.
 *  - Bonk: a trail, and a glowing bumper in front of the ship.
 * (The Launch Bay's Mini-Bees draw themselves: src/game/MiniBees.ts.)
 */
import Phaser from 'phaser';
import { BONK_AHEAD, BONK_RADIUS, GUARD_RADIUS, type MoveTimer } from '../systems/shipMoves';
import type { Point } from '../systems/motion';
import type { ShipModel } from './ShipModel';

/** A new see-through copy of the ship this often during a dash, and how long it takes to fade. */
const GHOST_EVERY = 0.028;
const GHOST_FADE = 0.28;
/** The bubble blinks when this many seconds (or fewer) are left. */
const BLINK_FROM = 0.5;

/** A puff of stars lasts this long and spreads this far. */
const PUFF_SECS = 0.35;
const PUFF_SIZE = 74;

const BUBBLE = 'px-guard-bubble';

export class MoveFx {
  private ghosts: { image: Phaser.GameObjects.Image; left: number }[] = [];
  private nextGhost = 0;
  private bubble: Phaser.GameObjects.Image | null = null;
  private wobble = 0;
  private time = 0;
  private paper: Phaser.GameObjects.Graphics | null = null; // rings, puffs and the bumper are drawn fresh every frame
  private puffs: { x: number; y: number; age: number }[] = [];

  constructor(
    private scene: Phaser.Scene,
    private model: ShipModel,
    private move: MoveTimer,
    private depth: number,
  ) {}

  /** Every frame, after the ship has moved. */
  update(dt: number): void {
    this.time += dt;
    const id = this.move.move.id;
    if (id === 'zip-dash' || id === 'bonk') this.trail(dt);
    if (id === 'bubble-guard') this.showBubble(dt);
    for (const p of this.puffs) p.age += dt;
    this.puffs = this.puffs.filter((p) => p.age < PUFF_SECS);
    this.paper?.clear();
    if (!this.move.active && this.puffs.length === 0) return;
    this.drawPuffs();
    if (!this.move.active) return;
    if (id === 'scrap-magnet') this.drawMagnet();
    if (id === 'flare') this.drawFlare();
    if (id === 'bonk') this.drawBumper();
  }

  /** Poof! A ship popped in or out here (a Blink, or a Split). */
  puff(at: Point): void {
    this.puffs.push({ x: at.x, y: at.y, age: 0 });
  }

  /** The bubble just ate a bullet: it wobbles. */
  ate(): void {
    this.wobble = 1;
  }

  hide(): void {
    for (const g of this.ghosts) g.image.setVisible(false);
    this.bubble?.setVisible(false);
    this.puffs = [];
    this.paper?.clear();
  }

  destroy(): void {
    for (const g of this.ghosts) g.image.destroy();
    this.bubble?.destroy();
    this.paper?.destroy();
  }

  // --- Rings, puffs and the bumper --------------------------------------------------------

  private get g(): Phaser.GameObjects.Graphics {
    return (this.paper ??= this.scene.add.graphics().setDepth(this.depth + 1.4).setBlendMode(Phaser.BlendModes.ADD));
  }

  /** Little stars flying out of a fading ring. */
  private drawPuffs(): void {
    for (const p of this.puffs) {
      const k = p.age / PUFF_SECS;
      const out = PUFF_SIZE * (1 - (1 - k) * (1 - k));
      this.g.lineStyle(5 * (1 - k) + 1, this.move.move.color, 1 - k).strokeCircle(p.x, p.y, out * 0.7);
      this.g.fillStyle(0xffffff, 1 - k);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        this.g.fillCircle(p.x + Math.cos(a) * out, p.y + Math.sin(a) * out, 5 * (1 - k) + 1);
      }
    }
  }

  /** Three rings, always shrinking toward the ship. */
  private drawMagnet(): void {
    for (let i = 0; i < 3; i++) {
      const k = (this.time * 1.4 + i / 3) % 1; // 0 = far out, 1 = at the ship
      const radius = 40 + (1 - k) * 260;
      this.g.lineStyle(2 + k * 5, this.move.move.color, k * 0.8).strokeCircle(this.model.x, this.model.y, radius);
    }
  }

  /** One huge ring that sweeps the whole screen, then a soft glow round the ship. */
  private drawFlare(): void {
    const secs = this.move.progress * this.move.move.secs;
    const { x, y } = this.model;
    if (secs < 0.6) {
      const k = secs / 0.6;
      this.g.lineStyle(26 * (1 - k) + 2, this.move.move.color, 1 - k).strokeCircle(x, y, 60 + k * 1100);
    }
    this.g.fillStyle(this.move.move.color, 0.22 * (1 - this.move.progress)).fillCircle(x, y, 90).fillCircle(x, y, 60);
  }

  /** A glowing bumper in front of the ship. */
  private drawBumper(): void {
    const { x } = this.model;
    const y = this.model.y - BONK_AHEAD;
    const from = Phaser.Math.DegToRad(205);
    const to = Phaser.Math.DegToRad(335);
    this.g.lineStyle(16, this.move.move.color, 0.5).beginPath().arc(x, y, BONK_RADIUS, from, to).strokePath();
    this.g.lineStyle(6, 0xffffff, 0.95).beginPath().arc(x, y, BONK_RADIUS, from, to).strokePath();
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
