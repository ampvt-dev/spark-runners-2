/**
 * NIGHT-LIGHT LOGS: read the pages of Dot's bedtime diary you've found.
 *
 * Every chip has a card. Found ones show their title and a Read button;
 * missing ones show "???" and, once you can play the level it's hidden in,
 * a hint saying which level to search.
 *
 * On a tall phone the cards get taller (their text is bigger), the title
 * goes to the top edge and the buttons to the bottom (src/systems/screenLayout.ts).
 *
 * Chips found in the campaign AND in Midnight all show here (the Snooze's
 * chips can only be found in Midnight).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { NIGHT_LOGS, type NightLog } from '../data/nightLogs';
import { getLevel } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { loadBigArt, tex } from '../game/art';
import { activeProfile } from '../game/session';
import { music } from '../game/music';
import { isLevelOpen } from '../systems/unlocks';
import { logsFound } from '../systems/supernova';
import { pinBottom, pinTop } from '../systems/screenLayout';
import { addText, box, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { replayStory } from './StoryScene';

const PER_PAGE = 10; // 2 columns of 5
const CARD_W = 340;
/** Card height, and where things sit inside it: taller on a phone, where the text is bigger. */
const LOOKS = {
  ipad: { h: 130, labelY: -34, titleY: -4, bottomY: 38 },
  phone: { h: 176, labelY: -60, titleY: -16, bottomY: 48 },
};

export class NightLogsScene extends Phaser.Scene {
  private page = 0;
  private back = 'Galaxy'; // the screen you came from

  constructor() {
    super('NightLogs');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt(true));
  }

  create(data: { page?: number; back?: string } = {}): void {
    this.back = data.back ?? 'Galaxy';
    setupCamera(this);
    music.play(this, 'night-light');
    this.page = data.page ?? 0;
    this.draw();
  }

  private draw(): void {
    this.children.removeAll(true);
    drawMenuBackground(this, true);
    const owned = logsFound(activeProfile()); // from both modes
    const found = NIGHT_LOGS.filter((c) => owned.includes(c.id)).length;
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    const look = isSmallScreen() ? LOOKS.phone : LOOKS.ipad;
    addText(this, cx, pinTop(m, 70), 'Dot\'s Night-Light Logs', 46, '#E3D2FF');
    addText(this, cx, pinTop(m, 124), `${found} of ${NIGHT_LOGS.length} found. Catch the pages that float by!`, 22, '#F4ECD8');

    const pages = Math.max(1, Math.ceil(NIGHT_LOGS.length / PER_PAGE));
    const onPage = NIGHT_LOGS.slice(this.page * PER_PAGE, (this.page + 1) * PER_PAGE);
    onPage.forEach((chip, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const top = pinTop(m, 230) + (look.h - LOOKS.ipad.h) / 2; // just under the title
      this.card(cx + (col === 0 ? -1 : 1) * (CARD_W / 2 + 10), top + row * (look.h + 14), chip, owned.includes(chip.id));
    });

    if (pages > 1) {
      const pageY = pinBottom(m, 900);
      addText(this, cx, pageY, `Page ${this.page + 1} of ${pages}`, 22, '#B4BCDD');
      new Button(this, cx - 200, pageY, '<', () => this.turn(-1), { width: 90, height: 64, size: 30 }).setEnabled(this.page > 0);
      new Button(this, cx + 200, pageY, '>', () => this.turn(1), { width: 90, height: 64, size: 30 }).setEnabled(this.page < pages - 1);
    }
    new Button(this, cx, pinBottom(m, 970), this.back === 'Station' ? 'Back to the Station' : 'Back to the galaxy', () => this.scene.start(this.back), { width: 340, height: 70, size: 26, style: 'quiet' });
  }

  /** One chip: its number, its title (or ???) and a Read button or a hint. */
  private card(x: number, y: number, chip: NightLog, have: boolean): void {
    const n = NIGHT_LOGS.indexOf(chip) + 1;
    const look = isSmallScreen() ? LOOKS.phone : LOOKS.ipad;
    box(this, x, y, CARD_W, look.h);
    this.add.image(x - CARD_W / 2 + 44, y, tex(this, 'icon-night-log')).setDisplaySize(56, 56).setAlpha(have ? 1 : 0.3);
    addText(this, x + 30, y + look.labelY, `Page ${n}`, 18, '#B4BCDD');
    if (have) {
      addText(this, x + 30, y + look.titleY, chip.scene.title, 22, '#FFD277').setWordWrapWidth(CARD_W - 110);
      new Button(this, x + 30, y + look.bottomY, 'Read', () => replayStory(this, [chip.id], 'NightLogs'), { width: 150, height: 44, size: 20, style: 'gold' });
    } else {
      addText(this, x + 30, y + look.titleY, '???', 30, '#7F88AE');
      const p = activeProfile();
      const open = isLevelOpen(p.campaign, WORLDS, chip.levelId) || (p.supernova.unlocked && isLevelOpen(p.supernova, WORLDS, chip.levelId));
      addText(this, x + 30, y + look.bottomY, open ? `Hidden in ${getLevel(chip.levelId).name}` : 'Keep exploring!', 18, '#98A1C8').setWordWrapWidth(CARD_W - 110);
    }
  }

  private turn(by: number): void {
    this.page += by;
    this.draw();
  }
}
