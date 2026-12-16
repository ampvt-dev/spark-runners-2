/**
 * SLEEPY BUBBLES: where a ship went down in co-op, a bubble floats with a
 * little snore in it. Fly over a friend's bubble to wake them up at once
 * (src/systems/teamwork.ts). The ring round it is the time left until the ship
 * reboots by itself.
 */
import Phaser from 'phaser';
import { REBOOT_SECS } from '../../systems/coop';
import type { Point } from '../../systems/motion';
import { BUBBLE_SECS, canWake } from '../../systems/teamwork';
import { addText } from '../../ui/widgets';

interface Bubble {
  at: Point;
  color: number;
  secs: number; // how long they've been asleep
  woken: boolean; // we've already sent them a wake-up
  zzz: Phaser.GameObjects.Text;
}

const RADIUS = 40;
const DEPTH = 27;

export class SleepyBubbles {
  private bubbles = new Map<number, Bubble>();
  private paper: Phaser.GameObjects.Graphics;

  constructor(private scene: Phaser.Scene) {
    this.paper = scene.add.graphics().setDepth(DEPTH);
  }

  /** The ship in `seat` went down at `at`. `color` is its pilot's seat color. */
  add(seat: number, at: Point, color: string): void {
    this.remove(seat);
    const zzz = addText(this.scene, at.x, at.y, 'zZz', 26, color).setDepth(DEPTH + 0.1);
    this.bubbles.set(seat, { at, color: Phaser.Display.Color.HexStringToColor(color).color, secs: 0, woken: false, zzz });
  }

  /** Where that seat's bubble is, if there is one. */
  spot(seat: number): Point | null {
    return this.bubbles.get(seat)?.at ?? null;
  }

  /** They're awake (or they left): pop! */
  remove(seat: number): void {
    const bubble = this.bubbles.get(seat);
    if (!bubble) return;
    bubble.zzz.destroy();
    this.bubbles.delete(seat);
    const pop = this.scene.add.circle(bubble.at.x, bubble.at.y, RADIUS).setStrokeStyle(4, bubble.color).setDepth(DEPTH);
    this.scene.tweens.add({ targets: pop, scale: 1.7, alpha: 0, duration: 260, onComplete: () => pop.destroy() });
  }

  clear(): void {
    for (const bubble of this.bubbles.values()) bubble.zzz.destroy();
    this.bubbles.clear();
    this.paper.clear();
  }

  /**
   * Every frame. `me` is our ship (null if it can't wake anybody right now)
   * and `mySeat` is our own seat: you can't wake yourself up, however hard you
   * try. Returns the seats we've just flown over.
   */
  update(dt: number, me: Point | null, mySeat: number): number[] {
    const g = this.paper.clear();
    const woke: number[] = [];
    for (const [seat, b] of this.bubbles) {
      b.secs += dt;
      if (me && seat !== mySeat && !b.woken && canWake(me, b.at, b.secs)) {
        b.woken = true;
        woke.push(seat);
      }
      const r = RADIUS * Math.min(1, b.secs / BUBBLE_SECS) * (1 + Math.sin(b.secs * 3) * 0.05); // it breathes
      const { x } = b.at;
      const y = b.at.y + Math.sin(b.secs * 2) * 5;
      g.fillStyle(b.color, 0.2).fillCircle(x, y, r);
      g.lineStyle(3, 0x211a2b, 0.8).strokeCircle(x, y, r + 2);
      g.lineStyle(3, 0xffffff, 0.85).strokeCircle(x, y, r);
      g.fillStyle(0xffffff, 0.8).fillEllipse(x - r * 0.4, y - r * 0.5, r * 0.35, r * 0.2);
      const left = Math.max(0, 1 - b.secs / REBOOT_SECS);
      if (left > 0) g.lineStyle(6, b.color, 1).beginPath().arc(x, y, r + 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left).strokePath();
      b.zzz.setPosition(x, y).setScale(0.9 + Math.sin(b.secs * 2.4) * 0.12);
    }
    return woke;
  }
}
