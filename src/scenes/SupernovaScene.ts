/**
 * MIDNIGHT'S BIG NEWS: three short, sparkly moments. (The code calls Midnight mode
 * "supernova", its old name: see src/systems/supernova.ts.)
 *
 *   'unlock'     The story is done, but the sun didn't come up. Midnight mode opens
 *                (and switches on). Plays the first time you open the galaxy map.
 *   'snooze'     You beat the Lantern Ark at Midnight: the Snooze opens.
 *   'trueEnding' You woke Lord Snooze: here are the true ending's rewards, the
 *                Dawnbreaker (free in the Hangar) and Sunrise Gold paint (already
 *                on your ship).
 *
 * The rules (what unlocks, what you get) are in src/systems/supernova.ts;
 * this screen only shows them. Tap the button to carry on.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import { PAINTS } from '../data/cosmetics';
import { DROID_NAME } from '../data/names';
import { PALETTE } from '../data/palette';
import { getHull, getPowerCore } from '../data/registry';
import { noseOf } from '../systems/evolution';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile, commit } from '../game/session';
import { ShipModel } from '../game/ShipModel';
import { GOLD_PAINT, LEGEND_HULL, unlockSupernova } from '../systems/supernova';
import { addText, Button, coverScreen } from '../ui/widgets';

export type SupernovaShow = 'unlock' | 'snooze' | 'trueEnding';

/** What each scene says: a big title, a few short lines, and where the button goes. */
export const SHOWS: Record<SupernovaShow, { title: string; lines: string[]; button: string; next: string; dark: number; glow: number }> = {
  unlock: {
    title: 'MIDNIGHT!',
    lines: [
      'The stars are home. But the sun never got up!',
      'So it is STILL midnight. And all the robots are overtired.',
      'Fly every world again! Grumpy gold robots, and 2.5 times the scrap.',
      'Keep your ship and your scrap. Flip the switch any time.',
      `${DROID_NAME}: "I have never been up this late. My eye is twitching!"`,
    ],
    button: "Let's go!",
    next: 'Galaxy',
    dark: 0x0c1030,
    glow: PALETTE.supernovaGold,
  },
  snooze: {
    title: 'YOU FOUND THE SUN!',
    lines: [
      'It is fast asleep, in the biggest bed in the galaxy.',
      'Somebody is in there with it. Somebody who snores.',
      'Find the Snooze on the galaxy map, at Midnight.',
    ],
    button: 'To the galaxy!',
    next: 'Galaxy',
    dark: 0x1c1440,
    glow: 0xc9b8ff,
  },
  trueEnding: {
    title: 'GOOD MORNING!',
    lines: [
      'The sun is up. The stars are home. You did it all!',
      'Sunrise Gold paint: it is on your ship now.',
      'The Dawnbreaker is waiting in the Hangar. Free!',
    ],
    button: 'To the Hangar',
    next: 'Hangar',
    dark: 0x5a3020,
    glow: PALETTE.supernovaGold,
  },
};

export class SupernovaScene extends Phaser.Scene {
  private ship: ShipModel | null = null;

  constructor() {
    super('Supernova');
  }

  create(data: { show?: SupernovaShow } = {}): void {
    setupCamera(this);
    const show = data.show ?? 'unlock';
    const profile = activeProfile();
    if (show === 'unlock') {
      unlockSupernova(profile); // opens Midnight mode and flips its switch on
      commit();
    }
    const words = SHOWS[show];
    const cx = GAME_W / 2;
    this.ship = null;

    coverScreen(this, words.dark);
    music.play(this, show === 'trueEnding' ? 'night-light' : 'dawn');
    playSound(this, 'sfx-level-clear');
    if (show === 'trueEnding') this.sunrise(cx);
    this.sparkles(words.glow);
    this.burst(cx, 250, words.glow);

    // The big title pops in
    const title = addText(this, cx, 250, words.title, show === 'unlock' ? 84 : 52, '#FFD277').setScale(0.2).setAlpha(0);
    this.tweens.add({ targets: title, scale: 1, alpha: 1, duration: 700, ease: 'Back.easeOut' });

    // The true ending shows off the legendary ship in its gold paint
    let y = 380;
    if (show === 'trueEnding') {
      this.showShip(cx, 430);
      y = 600;
    }
    // Then the lines, one after another (a long line wraps, so each goes under the last)
    words.lines.forEach((line, i) => {
      const text = addText(this, cx, y, line, 26, '#FFF3D0').setWordWrapWidth(660).setOrigin(0.5, 0).setAlpha(0);
      this.tweens.add({ targets: text, alpha: 1, delay: 700 + i * 450, duration: 400 });
      y += text.height + 22;
    });

    // The button comes last, so nobody skips by accident
    const done = 700 + words.lines.length * 450 + 300;
    this.time.delayedCall(done, () => {
      new Button(this, cx, GAME_H - 130, words.button, () => this.scene.start(words.next), { width: 380, height: 88, size: 34, style: 'gold' });
    });
  }

  update(_time: number, deltaMs: number): void {
    this.ship?.update(deltaMs / 1000); // the gold paint shimmers
  }

  /** The sun comes up behind everything, nice and slowly. */
  private sunrise(x: number): void {
    for (const [size, alpha] of [[900, 0.14], [640, 0.18], [420, 0.25]]) {
      const sun = this.add.circle(x, GAME_H + 500, size, 0xffc46b, alpha);
      this.tweens.add({ targets: sun, y: GAME_H + 60, duration: 5000, ease: 'Sine.easeOut' });
    }
  }

  /** The Dawnbreaker wearing Sunrise Gold (look 3: look 4 is mostly white armor, which hides the paint). */
  private showShip(x: number, y: number): void {
    const profile = activeProfile();
    this.add.circle(x, y, 120, PALETTE.supernovaGold, 0.15);
    this.ship = new ShipModel(
      this,
      x,
      y,
      {
        hull: getHull(LEGEND_HULL),
        look: 3,
        nose: noseOf(profile.loadout),
        tail: null,
        power: getPowerCore(profile.loadout.power),
        paint: PAINTS.find((p) => p.id === GOLD_PAINT),
        decal: null,
      },
      { depth: 10, scale: 1.8, shadow: false },
    );
  }

  /** Twinkly stars all over the screen. */
  private sparkles(color: number): void {
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(20, GAME_W - 20);
      const y = Phaser.Math.Between(40, GAME_H - 40);
      const star = this.add.star(x, y, 4, 2, Phaser.Math.Between(5, 11), i % 3 === 0 ? 0xffffff : color).setAlpha(0);
      this.tweens.add({ targets: star, alpha: 0.9, duration: Phaser.Math.Between(500, 1400), delay: Phaser.Math.Between(0, 1200), yoyo: true, repeat: -1 });
    }
  }

  /** A ring of gold rays bursting out from behind the title. */
  private burst(x: number, y: number, color: number): void {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const ray = this.add.star(x, y, 5, 6, 16, color);
      this.tweens.add({
        targets: ray,
        x: x + Math.cos(a) * 300,
        y: y + Math.sin(a) * 220,
        alpha: 0,
        duration: 1200,
        delay: 150,
        ease: 'Quad.easeOut',
        onComplete: () => ray.destroy(),
      });
    }
  }
}
