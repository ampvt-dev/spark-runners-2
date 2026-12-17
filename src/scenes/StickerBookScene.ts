/**
 * THE STICKER BOOK (the Trophy Room in the Spark Station opens it).
 *
 * Twelve stickers to a page, three across. The ones you have are bright, on a
 * gold-edged card. The others are dark shapes with how close you are.
 * What's on each page is worked out in src/systems/stickerBook.ts.
 *
 * Screen layout (768 × 1024): title 60, how many 106, the page's name 160,
 * four rows from 270, the page buttons and Done 960.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, setupCamera } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile } from '../game/session';
import { pinBottom, pinTop, type MenuLayout } from '../systems/screenLayout';
import { bookPages, bookTotal, isStuck, splitPages, type BookPage, type Sticker } from '../systems/stickerBook';
import { addText, box, Button, fitImage } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { paintBlob } from './PaintShop';

const ACROSS = 3;
const DOWN = 4;
const CARD_W = 232;
const SHADOW = 0x55629c; // the shape of a sticker you don't have yet
const GOLD_TEXT = '#FFD277';

export class StickerBookScene extends Phaser.Scene {
  private pages: BookPage[] = [];
  private page = 0;
  private m!: MenuLayout;
  private drawn: Phaser.GameObjects.GameObject[] = [];

  constructor() {
    super('StickerBook');
  }

  preload(): void {
    loadBigArt(this, menuBackgroundArt(true));
  }

  create(data: { page?: number } = {}): void {
    setupCamera(this);
    this.m = currentMenuLayout();
    this.drawn = [];
    music.play(this, 'station');
    drawMenuBackground(this, true);

    const all = bookPages(activeProfile());
    this.pages = splitPages(all, ACROSS * DOWN);
    this.page = Phaser.Math.Clamp(data.page ?? 0, 0, this.pages.length - 1);
    const total = bookTotal(all);
    addText(this, GAME_W / 2, pinTop(this.m, 60), 'The Sticker Book', 46, GOLD_TEXT);
    addText(this, GAME_W / 2, pinTop(this.m, 108), total.got >= total.of ? 'EVERY sticker! You are a legend!' : `${total.got} of ${total.of} stickers`, 24, '#F4ECD8');
    new Button(this, GAME_W / 2, pinBottom(this.m, 964), 'Done', () => this.scene.start('Station'), { width: 280, height: 80, size: 32, style: 'quiet' });
    this.draw();
  }

  private keep<T extends Phaser.GameObjects.GameObject>(obj: T): T {
    this.drawn.push(obj);
    return obj;
  }

  private draw(): void {
    for (const obj of this.drawn) obj.destroy();
    this.drawn = [];
    const page = this.pages[this.page];
    const top = pinTop(this.m, 164);
    this.keep(addText(this, GAME_W / 2, top, page.title, 30, '#8FF3FF'));

    // The rows share the room between the page's name and the buttons
    const room = pinBottom(this.m, 906) - (top + 30);
    const step = room / DOWN;
    page.stickers.forEach((sticker, i) => {
      const x = GAME_W / 2 + ((i % ACROSS) - 1) * (CARD_W + 14);
      this.card(x, top + 30 + (Math.floor(i / ACROSS) + 0.5) * step, step - 12, sticker);
    });

    const y = pinBottom(this.m, 964);
    const opts = { width: 130, height: 80, size: 40 };
    this.keep(new Button(this, 110, y, '<', () => this.turn(-1), opts).setEnabled(this.page > 0).container);
    this.keep(new Button(this, GAME_W - 110, y, '>', () => this.turn(1), opts).setEnabled(this.page < this.pages.length - 1).container);
  }

  private turn(by: number): void {
    this.page += by;
    playSound(this, 'sfx-ui-tap');
    this.draw();
  }

  private card(x: number, y: number, h: number, sticker: Sticker): void {
    const stuck = isStuck(sticker);
    this.keep(box(this, x, y, CARD_W, h, stuck ? PALETTE.supernovaGold : 0x56608c));
    const hasBar = !stuck && sticker.need > 1;

    // From the top: the picture (bigger on a phone's tall cards), the name, how to get it, the bar
    const size = Phaser.Math.Clamp(h * 0.42, 60, 130);
    const artY = y - h / 2 + 10 + size / 2;
    if (sticker.paint !== undefined) {
      this.keep(paintBlob(this, x, artY, stuck ? sticker.paint : SHADOW, size * 0.4));
    } else {
      const art = this.keep(fitImage(addArt(this, x, artY, sticker.art!), size));
      if (!stuck) art.setTintFill(SHADOW);
    }
    if (stuck) this.keep(this.add.star(x + 88, y - h / 2 + 24, 5, 7, 15, PALETTE.supernovaGold).setStrokeStyle(3, PALETTE.outline));
    const name = this.keep(addText(this, x, artY + size / 2 + 12, sticker.name, 20, stuck ? GOLD_TEXT : '#FFFFFF'));
    if (name.width > CARD_W - 16) name.setScale((CARD_W - 16) / name.width);
    const from = name.y + 11;
    const to = y + h / 2 - (hasBar ? 30 : 10);
    const how = this.keep(addText(this, x, (from + to) / 2, sticker.how, 15, '#C9CFEA').setWordWrapWidth(CARD_W - 20));
    if (how.height > to - from) how.setScale((to - from) / how.height);
    if (!hasBar) return;

    // How close: a little bar, with the numbers on it
    const barY = y + h / 2 - 18;
    const w = CARD_W - 36;
    const g = this.keep(this.add.graphics());
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(x - w / 2 - 2, barY - 10, w + 4, 20, 10);
    const share = sticker.have / sticker.need;
    if (share > 0) g.fillStyle(PALETTE.canopy, 1).fillRoundedRect(x - w / 2, barY - 8, Math.max(16, w * share), 16, 8);
    const count = this.keep(addText(this, x, barY, `${sticker.have.toLocaleString('en-US')} / ${sticker.need.toLocaleString('en-US')}`, 15));
    if (count.height > 22) count.setScale(22 / count.height);
  }
}
