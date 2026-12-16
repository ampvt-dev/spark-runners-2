/**
 * EMOTE STICKERS on screen (co-op only): a smiley button under the pause
 * button opens a column of six stickers. Tap one, and it pops up over your
 * ship on everybody's iPad.
 *
 * The stickers are in src/data/emotes.ts (there's no typing, ever), and the
 * rules are in src/systems/teamwork.ts.
 */
import Phaser from 'phaser';
import { GAME_W } from '../../config/display';
import { EMOTES, type Emote } from '../../data/emotes';
import { PALETTE } from '../../data/palette';
import type { LevelLayout } from '../../systems/hudLayout';
import type { Point } from '../../systems/motion';
import { EmoteRest, emoteFrom } from '../../systems/teamwork';
import { addText, roundButton } from '../../ui/widgets';
import { addArt } from '../art';
import { playSound } from '../audio';

const SCALE = 0.7;
const STEP = 74; // from one sticker in the column to the next
const OPEN_SECS = 5; // the column closes by itself
const SHOW_SECS = 2.4; // how long a sticker stays over a ship
const ABOVE = 84; // how far over the ship

interface Bubble {
  box: Phaser.GameObjects.Container;
  ship: () => Point | null;
  left: number;
}

const now = () => performance.now() / 1000;

export class Emotes {
  private menu: Phaser.GameObjects.Container[] = [];
  private openFor = 0;
  private bubbles = new Map<number, Bubble>();
  private rests = new Map<number, EmoteRest>();
  private readonly x: number;
  private readonly y: number;
  private button: Phaser.GameObjects.Container;

  constructor(
    private scene: Phaser.Scene,
    layout: LevelLayout,
    private mySeat: number,
    /** Where a seat's ship is (null = it isn't flying). */
    private shipAt: (seat: number) => Point | null,
    /** We picked a sticker: tell the others. */
    private send: (id: number) => void,
  ) {
    this.x = GAME_W - 54 - layout.insetRight;
    this.y = layout.stripY + 108;
    this.button = roundButton(scene, this.x, this.y, 'icon-emote-ha', () => (this.menu.length ? this.close() : this.open())).setScale(SCALE);
  }

  private open(): void {
    this.openFor = OPEN_SECS;
    this.menu = EMOTES.map((emote, i) => {
      const y = this.y + (i + 1) * STEP;
      const item = roundButton(this.scene, this.x, y, emote.icon, () => this.pick(i)).setDepth(106);
      const words = addText(this.scene, -50, 0, emote.words, 24).setOrigin(1, 0.5);
      item.add(words);
      item.setScale(0.2);
      this.scene.tweens.add({ targets: item, scale: SCALE, duration: 160, delay: i * 25, ease: 'Back.easeOut' });
      return item;
    });
  }

  private close(): void {
    for (const item of this.menu) {
      this.scene.tweens.killTweensOf(item);
      item.destroy();
    }
    this.menu = [];
  }

  private pick(id: number): void {
    // (The button being tapped goes away with the column, so wait until the tap is over)
    this.scene.time.delayedCall(0, () => this.close());
    if (this.show(this.mySeat, id)) this.send(id);
  }

  /** A sticker over that seat's ship. Returns false if it's too soon after their last one. */
  show(seat: number, id: unknown): boolean {
    const emote = emoteFrom(id);
    if (!emote) return false;
    if (!this.rests.has(seat)) this.rests.set(seat, new EmoteRest());
    if (!this.rests.get(seat)!.ready(now())) return false;
    this.bubbles.get(seat)?.box.destroy();
    const box = this.draw(emote);
    this.bubbles.set(seat, { box, ship: () => this.shipAt(seat), left: SHOW_SECS });
    playSound(this.scene, emote.sound);
    return true;
  }

  /** A speech bubble: the sticker's picture, then its words. */
  private draw(emote: Emote): Phaser.GameObjects.Container {
    const words = addText(this.scene, 0, 0, emote.words, 26, '#211A2B').setOrigin(0, 0.5);
    words.setStroke('#211A2B', 0).setShadow(0, 0, '#211A2B', 0);
    const w = words.width + 70;
    const h = 52;
    const g = this.scene.add.graphics();
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 24);
    g.fillTriangle(-16, h / 2, 16, h / 2, 0, h / 2 + 24);
    g.fillStyle(emote.color, 1).fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    g.fillTriangle(-10, h / 2 - 2, 10, h / 2 - 2, 0, h / 2 + 15);
    const icon = addArt(this.scene, -w / 2 + 30, 0, emote.icon);
    icon.setScale(icon.scale * 0.85);
    words.setPosition(-w / 2 + 56, 0);
    const box = this.scene.add.container(0, -500, [g, icon, words]).setDepth(44).setScale(0.3);
    this.scene.tweens.add({ targets: box, scale: 1, duration: 220, ease: 'Back.easeOut' });
    return box;
  }

  update(dt: number): void {
    if (this.menu.length) {
      this.openFor -= dt;
      if (this.openFor <= 0) this.close();
    }
    for (const [seat, b] of this.bubbles) {
      b.left -= dt;
      const at = b.ship();
      if (b.left <= 0 || !at) {
        b.box.destroy();
        this.bubbles.delete(seat);
        continue;
      }
      // Keep the whole bubble on the screen (a ship near the edge, or right at the top)
      const half = (b.box.getBounds().width || 160) / 2 + 6;
      const y = at.y - ABOVE < 130 ? at.y + ABOVE : at.y - ABOVE;
      b.box.setPosition(Phaser.Math.Clamp(at.x, half, GAME_W - half), y).setAlpha(Math.min(1, b.left * 3));
    }
  }

  destroy(): void {
    this.close();
    this.button.destroy();
    for (const b of this.bubbles.values()) b.box.destroy();
    this.bubbles.clear();
  }
}
