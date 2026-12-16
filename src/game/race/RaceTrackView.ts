/**
 * THE RACE TRACK, drawn: gates, Conebots and the finish line, sliding down
 * the screen as you fly. What's where is in src/data/races.ts.
 */
import Phaser from 'phaser';
import { FANCY_FX, GAME_H, GAME_W } from '../../config/display';
import { GATE_HALF, GOLD_HALF, itemX, type RaceEvent, type Track, type TrackItem } from '../../systems/race';
import { addArt, artScale, tex } from '../art';
import { makeGlowTexture } from '../fxTextures';

/** How high on the screen every racer's "now" line is: you pass a gate when it gets here. */
export const RACE_LINE = 690;
const DEPTH = 20;
/** How far past its light each post stands. */
const POST_OUT = 22;

interface Shown {
  item: TrackItem;
  parts: Phaser.GameObjects.Image[]; // two posts, or one Conebot
  light: Phaser.GameObjects.Image | null; // the light between the posts
  passed: boolean;
}

export class RaceTrackView {
  private shown = new Map<number, Shown>();
  private finish: Phaser.GameObjects.Graphics;

  constructor(
    private scene: Phaser.Scene,
    private track: Track,
  ) {
    makeGlowTexture(scene);
    for (const key of ['race-post', 'race-post-lit', 'race-post-gold', 'race-conebot', 'race-conebot-dizzy']) tex(scene, key); // draw them now, not in the middle of the race
    this.finish = scene.add.graphics().setDepth(DEPTH - 2);
    // The finish line: two rows of checkers
    const size = 48;
    for (let i = 0; i * size < GAME_W; i++) {
      for (const row of [0, 1]) this.finish.fillStyle((i + row) % 2 ? 0x211a2b : 0xfff6e0, 0.95).fillRect(i * size, row * size - size, size, size);
    }
    this.finish.lineStyle(6, 0xf6a436).lineBetween(0, -size, GAME_W, -size).lineBetween(0, size, GAME_W, size);
  }

  /** Where something at `at` is on the screen when our ship is at `d`. */
  static screenY(at: number, d: number): number {
    return RACE_LINE - (at - d);
  }

  update(d: number, secs: number): void {
    this.track.items.forEach((item, i) => {
      const y = RaceTrackView.screenY(item.at, d);
      const near = y > -90 && y < GAME_H + 60;
      const there = this.shown.get(i);
      if (!near) {
        if (there) this.remove(i, there);
        return;
      }
      this.place(there ?? this.add(i, item), itemX(item, secs), y, secs);
    });
    this.finish.setY(RaceTrackView.screenY(this.track.length, d));
  }

  private add(i: number, item: TrackItem): Shown {
    const { scene } = this;
    const gate = item.kind !== 'cone';
    const art = item.kind === 'gold' ? 'race-post-gold' : gate ? 'race-post' : 'race-conebot';
    const parts = (gate ? [0, 1] : [0]).map(() => addArt(scene, 0, 0, art).setDepth(DEPTH));
    const light = gate ? scene.add.image(0, 0, 'px-glow').setDepth(DEPTH - 1).setBlendMode(Phaser.BlendModes.ADD).setTint(item.kind === 'gold' ? 0xffd24a : 0x9be7ff) : null;
    const shown: Shown = { item, parts, light, passed: false };
    this.shown.set(i, shown);
    return shown;
  }

  private place(s: Shown, x: number, y: number, secs: number): void {
    if (s.item.kind === 'cone') {
      const hop = s.passed ? 0 : Math.abs(Math.sin(secs * 7 + s.item.at)) * 5; // stomp, stomp
      s.parts[0].setPosition(x, y - hop);
      return;
    }
    const half = this.half(s.item);
    s.parts[0].setPosition(x - half - POST_OUT, y);
    s.parts[1].setPosition(x + half + POST_OUT, y);
    if (!s.light) return;
    s.light.setPosition(x, y).setDisplaySize(half * 2.5, s.passed ? 60 : 26);
    if (!s.passed) s.light.setAlpha(FANCY_FX ? 0.55 + Math.sin(secs * 6) * 0.15 : 0.6);
  }

  /** The gates look as wide as an Ace's. (A Cadet's are a bit kinder than they look.) */
  private half(item: TrackItem): number {
    return (item.kind === 'gold' ? GOLD_HALF : GATE_HALF).ace;
  }

  /** We flew through (or past) something. `number` is its place on the track. */
  pass(number: number, { item, touched }: RaceEvent): void {
    const s = this.shown.get(number);
    if (!s) return;
    s.passed = true;
    const { scene } = this;
    if (item.kind === 'cone') {
      if (!touched) return;
      const cone = s.parts[0];
      cone.setTexture(tex(scene, 'race-conebot-dizzy')).setScale(artScale(scene, 'race-conebot-dizzy'));
      scene.tweens.add({ targets: cone, angle: 720, duration: 900, ease: 'Cubic.easeOut' });
      return;
    }
    if (!touched) {
      for (const part of s.parts) part.setTint(0x5a6284);
      s.light?.setVisible(false);
      return;
    }
    if (item.kind === 'gate') for (const part of s.parts) part.setTexture(tex(scene, 'race-post-lit')).setScale(artScale(scene, 'race-post-lit'));
    for (const part of s.parts) scene.tweens.add({ targets: part, scale: part.scale * 1.25, duration: 90, yoyo: true });
    if (s.light) scene.tweens.add({ targets: s.light, alpha: { from: 1, to: 0 }, duration: 420 });
  }

  private remove(i: number, s: Shown): void {
    for (const part of [...s.parts, s.light]) {
      if (!part) continue;
      this.scene.tweens.killTweensOf(part);
      part.destroy();
    }
    this.shown.delete(i);
  }

  /** Back to the start (Race again!). */
  clear(): void {
    for (const [i, s] of [...this.shown]) this.remove(i, s);
  }
}
