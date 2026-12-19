/**
 * TITLE SCREEN: "Tap to start".
 *
 * That first tap also switches sound on (iPads only allow sound after a tap),
 * then goes to the Pilots screen ("Who's flying?").
 *
 * Grown-ups: hold the logo for 3 seconds, then answer a grown-up question
 * (like "23 × 4"), to open the Parent area.
 *
 * In December there's snow, colored lights and a holiday song, and on New
 * Year's Eve there are fireworks (src/systems/holiday.ts).
 *
 * On a tall phone the buttons go to the top and bottom edges and the logo,
 * ship and "Tap to start!" spread out to fill the screen (pinTop, pinBottom
 * and spread, from src/systems/screenLayout.ts). On an iPad they change nothing.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupCamera } from '../config/display';
import { PALETTE, toHex } from '../data/palette';
import { addArt, displaySize, hasRealArt, loadBigArt, tex } from '../game/art';
import { ScrollingLayer } from '../game/ScrollingLayer';
import { playSound } from '../game/audio';
import { fireworks, snowfall, stringLights } from '../game/holidayFx';
import { music } from '../game/music';
import { isHolidayTime, isNewYearsEve, titleSong } from '../systems/holiday';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { musicToggle } from '../ui/musicToggle';
import { askGrownUp } from '../ui/grownUpGate';
import { fullScreenPicture } from '../ui/screenFill';
import { addText, Button, textButton } from '../ui/widgets';
import { applyUpdate, checkForUpdate, isInstalled, whenUpdateReady } from '../pwa';
import { versionLine } from '../systems/version';

export class TitleScene extends Phaser.Scene {
  private ground?: ScrollingLayer;

  constructor() {
    super('Title');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, [hasRealArt('bg-title') ? 'bg-title' : 'bg-rustfall-far']);
  }

  create(): void {
    const m = setupCamera(this);
    music.duck(false);
    music.play(this, titleSong());

    // Background: the title picture once it exists, otherwise scrolling Rustfall ground
    this.ground = undefined;
    if (hasRealArt('bg-title')) {
      fullScreenPicture(this, 'bg-title');
    } else {
      this.ground = new ScrollingLayer(this, tex(this, 'bg-rustfall-far'), displaySize('bg-rustfall-far')[0], m.top, m.bottom);
    }

    // The holidays: all behind the logo and the buttons
    if (isNewYearsEve()) fireworks(this, m.top, m.bottom);
    if (isHolidayTime()) {
      snowfall(this, m.top, m.bottom);
      const y = m.top + 92; // just under the corner buttons
      stringLights(this, [{ x: -10, y }, { x: 200, y }, { x: 568, y }, { x: GAME_W + 10, y }], 22);
    }

    // Logo
    const logoY = spread(m, 250);
    if (hasRealArt('ui-logo')) {
      addArt(this, GAME_W / 2, logoY, 'ui-logo');
    } else {
      addText(this, GAME_W / 2, logoY - 20, 'SPARK\nRUNNERS 2', 104, toHex(PALETTE.heroEnamel)).setLineSpacing(-12);
    }

    // The hero ship, bobbing gently
    const shipY = spread(m, 560);
    const ship = addArt(this, GAME_W / 2, shipY, 'hull-scrapper-1');
    ship.setScale(ship.scale * 2);
    this.tweens.add({ targets: ship, y: shipY + 20, duration: 1200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    this.holdLogoForParents(logoY);

    const tap = addText(this, GAME_W / 2, spread(m, 790), 'Tap to start!', 48);
    this.tweens.add({ targets: tap, alpha: 0.35, duration: 700, yoyo: true, repeat: -1 });

    musicToggle(this, GAME_W - 120, pinTop(m, 50));
    new Button(this, 120, pinTop(m, 50), 'Settings', () => this.scene.start('Settings'), { width: 190, height: 56, size: 22, style: 'quiet' });
    const extras = [isInstalled() && 'installed', GRAPHICS.quality === 'fast' && 'fast graphics', GRAPHICS.fps === 30 && '30 fps'].filter((x): x is string => Boolean(x));
    const version = addText(this, GAME_W / 2, pinBottom(m, GAME_H - 40), versionLine(__APP_VERSION__, __BUILT_AT__, extras), 20, '#F4ECD8'); // see src/systems/version.ts
    const roomy = GAME_W - 40;
    if (version.width > roomy) version.setScale(roomy / version.width); // a long line (installed, fast graphics...) shrinks to fit
    addText(this, GAME_W / 2, pinBottom(m, GAME_H - 70), 'Grown-ups: hold the logo for 3 seconds', 18, '#B4BCDD');

    // A newer version is waiting: offer it here, never mid-game. If it finishes
    // downloading while this screen is up, the button pops in right then.
    const stopListening = whenUpdateReady(() => {
      const update = textButton(this, GAME_W / 2, spread(m, 888), 'Update game', () => applyUpdate(), 380, 80);
      update.setScale(0);
      this.tweens.add({ targets: update, scale: 1, duration: 300, ease: 'Back.easeOut' });
    });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, stopListening);
    checkForUpdate(); // coming back to the title is a good moment to ask (at most once a minute)

    this.input.on('pointerup', (_p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length > 0) return; // tapped a button instead
      playSound(this, 'sfx-ui-tap');
      this.scene.start('Pilots');
    });
    this.input.keyboard?.once('keydown-SPACE', () => this.scene.start('Pilots'));
  }

  /**
   * Holding the logo for 3 seconds asks the grown-up question, and the right answer
   * opens the Parent area. A bar fills up so grown-ups can see it's working.
   * A quick tap on the logo just starts the game, like anywhere else.
   */
  private holdLogoForParents(logoY: number): void {
    const HOLD_MS = 3000;
    const zone = this.add.zone(GAME_W / 2, logoY - 10, 420, 380).setInteractive();
    const barBack = this.add.rectangle(GAME_W / 2, logoY + 216, 300, 12, 0x000000, 0.5).setVisible(false);
    const bar = this.add.rectangle(GAME_W / 2 - 150, logoY + 216, 0, 12, 0xffd277).setOrigin(0, 0.5).setVisible(false);
    let heldSince: number | null = null;
    let timer: Phaser.Time.TimerEvent | undefined;

    const stop = () => {
      heldSince = null;
      timer?.remove();
      this.tweens.killTweensOf(bar);
      barBack.setVisible(false);
      bar.setVisible(false).setSize(0, 12);
    };
    zone.on('pointerdown', () => {
      stop(); // (a second finger starts the hold again, so only one question ever opens)
      heldSince = this.time.now;
      barBack.setVisible(true);
      bar.setVisible(true).setSize(0, 12);
      this.tweens.add({ targets: bar, width: 300, duration: HOLD_MS });
      timer = this.time.delayedCall(HOLD_MS, () => {
        stop();
        playSound(this, 'sfx-ui-tap');
        askGrownUp(this, () => this.scene.start('Parents'));
      });
    });
    zone.on('pointerup', () => {
      const quickTap = heldSince !== null && this.time.now - heldSince < 500;
      stop();
      if (quickTap) {
        playSound(this, 'sfx-ui-tap');
        this.scene.start('Pilots');
      }
    });
    zone.on('pointerout', stop);
  }

  update(_time: number, delta: number): void {
    this.ground?.scroll((delta / 1000) * 30);
  }
}
