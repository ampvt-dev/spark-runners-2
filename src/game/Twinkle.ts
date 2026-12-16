/**
 * TWINKLE, the littlest star, floating along in an escort level (Carnival
 * Comet's Star Parade). How her light works is in src/systems/escort.ts.
 *
 * She's drawn with a soft glow and a ring of light round her: the more of the
 * ring is lit, the more light she has left. Her glow lights up the night too.
 *
 * In co-op every iPad looks after its own Twinkle, so each pilot's thank-you
 * scrap is for what happened on their own screen.
 */
import Phaser from 'phaser';
import { GAME_H, GAME_W } from '../config/display';
import { ESCORT, StarEscort, twinkleAt } from '../systems/escort';
import { circlesOverlap, type Point } from '../systems/motion';
import { addArt, artScale, tex } from './art';
import { makeGlowTexture } from './fxTextures';
import type { Bullet } from './objects/Bullet';
import type { Robot } from './objects/Robot';

const GOLD = 0xffe38a;
const SLEEPY = 0x9fb4e8;
const RING = 50; // how big her ring of light is

export interface TwinkleHooks {
  hit(x: number, y: number): void; // something bonked her light
  nap(x: number, y: number): void;
  woke(x: number, y: number): void;
}

export class Twinkle {
  private star = new StarEscort();
  private glow: Phaser.GameObjects.Image;
  private body: Phaser.GameObjects.Image;
  private ring: Phaser.GameObjects.Graphics;
  private age = 0;
  private blink = 0; // a quick shake after a hit
  private bumped = new Set<Robot>(); // each robot only bumps her once

  constructor(
    private scene: Phaser.Scene,
    private hooks: TwinkleHooks,
  ) {
    makeGlowTexture(scene);
    this.glow = scene.add.image(GAME_W / 2, -80, 'px-glow').setTint(GOLD).setBlendMode(Phaser.BlendModes.ADD).setDepth(13.9);
    this.body = addArt(scene, GAME_W / 2, -80, 'star-twinkle').setDepth(14.2); // over the dark: you must always see her
    this.ring = scene.add.graphics().setDepth(14.1);
  }

  get x(): number {
    return this.body.x;
  }
  get y(): number {
    return this.body.y;
  }

  /** Would this robot rather shoot at her? Every other robot would, while she's awake and on the screen. */
  tempts(robot: Robot): boolean {
    if (this.star.asleep || this.y < 60) return false;
    let sum = 0;
    for (let i = 0; i < robot.id.length; i++) sum += robot.id.charCodeAt(i);
    return sum % 2 === 0;
  }

  update(dt: number, shots: Bullet[], robots: Robot[]): void {
    this.age += dt;
    const at = twinkleAt(this.age, GAME_W);
    this.blink = Math.max(0, this.blink - dt);
    const shake = Math.sin(this.blink * 70) * this.blink * 16;
    if (this.star.tick(dt)) {
      this.hooks.woke(at.x, at.y);
      this.showAwake(true);
    }
    this.checkHits(shots, robots);

    const asleep = this.star.asleep;
    const breathe = 1 + Math.sin(this.age * (asleep ? 1.6 : 3)) * 0.06;
    this.body.setPosition(at.x + shake, at.y).setRotation(Math.sin(this.age * 1.1) * (asleep ? 0.05 : 0.16));
    this.glow.setPosition(at.x, at.y).setTint(asleep ? SLEEPY : GOLD).setAlpha(asleep ? 0.22 : 0.35 + this.star.share * 0.5);
    this.glow.setDisplaySize(230 * breathe, 230 * breathe);
    this.drawRing(at);
  }

  /** Her light in the night. */
  lamps(): { x: number; y: number; radius: number }[] {
    return [{ x: this.x, y: this.y, radius: this.star.asleep ? 90 : 120 + this.star.share * 130 }];
  }

  /** Her thank-you scrap at the end of the level, before difficulty. */
  get bonus(): number {
    return this.star.bonus;
  }

  get light(): number {
    return this.star.light;
  }

  private checkHits(shots: Bullet[], robots: Robot[]): void {
    if (this.star.asleep || this.y < 0 || this.y > GAME_H) return;
    for (const b of shots) {
      if (!circlesOverlap(b.x, b.y, b.radius, this.x, this.y, ESCORT.radius)) continue;
      b.kill();
      this.hurt('shot');
      if (this.star.asleep) return;
    }
    for (const r of robots) {
      if (!r.active || r.kind.ground || this.bumped.has(r)) continue;
      if (!circlesOverlap(r.x, r.y, r.kind.hitRadius * 0.8, this.x, this.y, ESCORT.radius)) continue;
      this.bumped.add(r);
      this.hurt('bump');
      if (this.star.asleep) return;
    }
  }

  private hurt(by: 'shot' | 'bump'): void {
    this.blink = 0.3;
    const nap = this.star.hit(by);
    this.hooks.hit(this.x, this.y);
    if (!nap) return;
    this.hooks.nap(this.x, this.y);
    this.showAwake(false);
  }

  private showAwake(awake: boolean): void {
    const key = awake ? 'star-twinkle' : 'star-twinkle-asleep';
    this.body.setTexture(tex(this.scene, key)).setScale(artScale(this.scene, key));
  }

  /** The ring of light round her: a dark track, with her light on top. */
  private drawRing(at: Point): void {
    const g = this.ring.clear();
    g.lineStyle(7, 0x1b1527, 0.45).strokeCircle(at.x, at.y, RING);
    if (this.star.asleep) return;
    const from = -Math.PI / 2;
    const dim = this.star.mood === 'dim';
    g.lineStyle(5, dim ? 0xff9f5f : GOLD, 0.95);
    g.beginPath().arc(at.x, at.y, RING, from, from + Math.PI * 2 * Math.max(0.02, this.star.share)).strokePath();
  }
}
