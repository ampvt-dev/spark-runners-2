/**
 * LAVA VENTS on the ground: draws each one, and says who got splashed.
 * When they glow and spurt is worked out in src/systems/vents.ts.
 *
 * The crack itself is a picture (ground-emberforge-vent). The glow and the
 * spurt are drawn by code, so the warning always looks the same:
 * a glow that grows = get off it!   A bright column = OUCH.
 */
import Phaser from 'phaser';
import { GAME_H } from '../config/display';
import type { VentSpot } from '../data/types';
import { spurtNumber, ventAt, ventHits, ventState, VENT_RADIUS } from '../systems/vents';
import { addArt } from './art';
import { playSound } from './audio';
import { makeGlowTexture } from './fxTextures';
import type { Point } from '../systems/motion';

const LAVA = 0xff8a3c;
const HOT = 0xffe08a;

interface Vent {
  spot: VentSpot;
  crack: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  hot: Phaser.GameObjects.Image;
  hits: Map<object, number>; // who it has splashed, and in which spurt (once each)
  age: number;
}

export class LavaVents {
  private waiting: VentSpot[];
  private vents: Vent[] = [];

  constructor(
    private scene: Phaser.Scene,
    spots: VentSpot[] = [],
    startAt = 0,
  ) {
    makeGlowTexture(scene);
    this.waiting = [...spots].filter((s) => s.at >= startAt).sort((a, b) => a.at - b.at);
  }

  /** Every frame: `time` is the level's clock, so every iPad agrees. */
  update(time: number): void {
    while (this.waiting.length > 0 && this.waiting[0].at <= time) this.open(this.waiting.shift()!);
    for (const vent of this.vents) {
      const before = ventState(vent.age).state;
      vent.age = time - vent.spot.at;
      const { state, through } = ventState(vent.age);
      const at = ventAt(vent.spot, vent.age);
      if (state === 'spurt' && before !== 'spurt' && at.y > 0 && at.y < GAME_H) playSound(this.scene, 'sfx-lava-spurt');
      vent.crack.setPosition(at.x, at.y);
      const wide = VENT_RADIUS * 2;
      if (state === 'quiet') {
        vent.glow.setPosition(at.x, at.y).setDisplaySize(wide, wide).setAlpha(0.18);
        vent.hot.setVisible(false);
      } else if (state === 'glow') {
        const blink = 0.5 + Math.sin(through * through * 26) * 0.2; // it blinks faster and faster
        vent.glow.setPosition(at.x, at.y).setDisplaySize(wide * (1.2 + through), wide * (1.2 + through)).setAlpha(blink * (0.4 + through * 0.6));
        vent.hot.setVisible(false);
      } else {
        const pop = Math.sin(Math.min(1, through * 1.25) * Math.PI) ** 0.5;
        vent.glow.setPosition(at.x, at.y).setDisplaySize(wide * 2.6 * pop, wide * 2.6 * pop).setAlpha(1);
        vent.hot.setVisible(true).setPosition(at.x, at.y).setDisplaySize(wide * 1.5 * pop, wide * 1.5 * pop).setAlpha(0.95);
      }
    }
    const gone = this.vents.filter((v) => v.crack.y > GAME_H + 120);
    for (const vent of gone) for (const picture of [vent.crack, vent.glow, vent.hot]) picture.destroy();
    this.vents = this.vents.filter((v) => !gone.includes(v));
  }

  /** Is this ship or robot caught in a spurt right now? Each spurt only counts once for each of them. */
  splashes(who: object & Point, radius: number): boolean {
    for (const vent of this.vents) {
      if (!ventHits(vent.spot, vent.age, who, radius)) continue;
      const spurt = spurtNumber(vent.age);
      if (vent.hits.get(who) === spurt) continue;
      vent.hits.set(who, spurt);
      return true;
    }
    return false;
  }

  /** The vents' light, for the night. */
  lamps(): { x: number; y: number; radius: number }[] {
    return this.vents.map((v) => ({ x: v.crack.x, y: v.crack.y, radius: ventState(v.age).state === 'quiet' ? 70 : 170 }));
  }

  private open(spot: VentSpot): void {
    const glow = () => this.scene.add.image(spot.x, -200, 'px-glow').setBlendMode(Phaser.BlendModes.ADD);
    this.vents.push({
      spot,
      crack: addArt(this.scene, spot.x, -200, 'ground-emberforge-vent').setDepth(3.5),
      glow: glow().setTint(LAVA).setDepth(13.7), // over the dark: the warning must always show
      hot: glow().setTint(HOT).setDepth(13.8).setVisible(false),
      hits: new Map(),
      age: 0,
    });
  }
}
