/**
 * CRYSTAL PILLARS, drawn: each crystal, its glow, and the shards when it breaks.
 * What they do is worked out in src/systems/pillars.ts.
 */
import Phaser from 'phaser';
import { FANCY_FX, GAME_H } from '../config/display';
import type { PillarSpot } from '../data/types';
import { PILLAR, pillarTouching, pillarY, type Standing } from '../systems/pillars';
import { addArt } from './art';
import { playSound } from './audio';
import { makeGlowTexture } from './fxTextures';

const VIOLET = 0xb48cff;

interface Pillar extends Standing {
  age: number;
  picture: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
}

export class CrystalPillars {
  private waiting: PillarSpot[];
  private pillars: Pillar[] = [];

  constructor(
    private scene: Phaser.Scene,
    spots: PillarSpot[] = [],
    startAt = 0,
    private hurry = 1, // the mine cart goes three times as fast
  ) {
    makeGlowTexture(scene);
    this.waiting = spots.filter((s) => s.at >= startAt).sort((a, b) => a.at - b.at);
  }

  get any(): boolean {
    return this.pillars.length > 0;
  }

  /** Every frame. `time` is the level's clock: it says when each one scrolls in. */
  update(dt: number, time: number): void {
    while (this.waiting.length > 0 && this.waiting[0].at <= time) {
      const spot = this.waiting.shift()!;
      this.stand(spot.x, spot.r);
    }
    for (const p of this.pillars) {
      p.age += dt;
      p.y = pillarY(p.age, this.hurry);
      p.picture.setPosition(p.x, p.y - p.r * 0.12);
      p.glow.setPosition(p.x, p.y).setAlpha(0.16 + Math.sin(p.age * 2 + p.x) * 0.05);
    }
    const gone = this.pillars.filter((p) => p.y > GAME_H + 120);
    for (const p of gone) this.remove(p);
  }

  /** A new pillar at the top of the screen (the Big Digger pushes these up too). */
  stand(x: number, r = PILLAR.radius): void {
    const picture = addArt(this.scene, x, -200, 'ground-geode-pillar').setDepth(9.6);
    picture.setScale((picture.scale * r) / PILLAR.radius).setFlipX(Math.round(x) % 2 === 0);
    const glow = this.scene.add.image(x, -200, 'px-glow').setBlendMode(Phaser.BlendModes.ADD).setTint(VIOLET).setDepth(13.6).setDisplaySize(r * 4.4, r * 4.4);
    this.pillars.push({ x, y: pillarY(0), r, age: 0, picture, glow });
  }

  /** The pillar this circle touches, if there is one. */
  touching(x: number, y: number, radius: number): object | null {
    return pillarTouching(this.pillars, x, y, radius);
  }

  /** A ship flew into one: SMASH! Returns true if there was one to smash. */
  smash(x: number, y: number, radius: number): boolean {
    const hit = pillarTouching(this.pillars, x, y, radius);
    if (!hit) return false;
    playSound(this.scene, 'sfx-crystal');
    const bits = FANCY_FX ? 12 : 6;
    for (let i = 0; i < bits; i++) {
      const way = (i / bits) * Math.PI * 2 + Math.random() * 0.4;
      const shard = this.scene.add.triangle(hit.x, hit.y, 0, 26, 9, 0, 18, 26, i % 2 ? VIOLET : 0xe4d4ff).setStrokeStyle(2, 0x211a2b).setDepth(31);
      this.scene.tweens.add({
        targets: shard,
        x: hit.x + Math.cos(way) * (90 + Math.random() * 90),
        y: hit.y + Math.sin(way) * (90 + Math.random() * 90),
        angle: 360 * (i % 2 ? 1 : -1),
        scale: 0.2,
        duration: 520,
        ease: 'Quad.easeOut',
        onComplete: () => shard.destroy(),
      });
    }
    this.remove(hit);
    return true;
  }

  /** Crystals glow a little, so you can always see them in the dark. */
  lamps(): { x: number; y: number; radius: number }[] {
    return this.pillars.map((p) => ({ x: p.x, y: p.y, radius: p.r * 2.2 }));
  }

  private remove(p: Pillar): void {
    p.picture.destroy();
    p.glow.destroy();
    this.pillars = this.pillars.filter((other) => other !== p);
  }
}
