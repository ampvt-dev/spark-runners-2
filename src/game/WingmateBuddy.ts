/**
 * A WINGMATE in the level: the little buddy flying with a ship
 * (who they are: src/data/wingmates.ts; how strong each level is:
 * src/systems/wingmates.ts).
 *
 *  - Glow-Bug hovers behind you, glowing, and throws sparks at robots.
 *  - Mini Magpie zooms off to fetch pickups, and pecks Magpie Bots.
 *  - Cloud Puff floats in front and gets in the way of bullets.
 *  - Owlet throws feathers that find robots, and makes secrets shine.
 *  - Static Jr plays a song now and then that powers up your Nose Cannon.
 *  - Bear gives you a hug when your shield is low, and tops it up.
 *
 * In co-op your friends' buddies fly here too, but only for show: fetching,
 * soaking up bullets and damage all happen on their own iPad.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import type { Wingmate } from '../data/wingmates';
import type { Point } from '../systems/motion';
import { bear, cloudPuff, glowBug, miniMagpie, owlet, staticJr } from '../systems/wingmates';
import { addArt } from './art';
import { playSound } from './audio';
import type { Bullet, BulletPool } from './objects/Bullet';
import type { Pickup } from './objects/Pickup';
import type { Player } from './objects/Player';
import type { Robot } from './objects/Robot';

/** What a buddy can do in the level. */
export interface BuddyWorld {
  robots(): Robot[];
  bullets(): Bullet[];
  pickups(): Pickup[];
  shots(mine: boolean): BulletPool;
  collect(item: Pickup): void;
  hitRobot(robot: Robot, damage: number): void;
  sparkle(x: number, y: number): void;
  revealSecrets(): void;
}

/** Where a buddy hangs out, from the ship's middle. */
const HOME: Record<string, Point> = {
  'mate.glow-bug': { x: -44, y: 58 },
  'mate.mini-magpie': { x: 46, y: 58 },
  'mate.cloud-puff': { x: 0, y: -84 },
  'mate.owlet': { x: -50, y: 50 },
  'mate.static-jr': { x: 48, y: 52 },
  'mate.bear': { x: 46, y: 56 },
};
/** A Mini Magpie grabs what it touches this close, and pecks this often. */
const GRAB = 26;
const PECK_EVERY = 0.4;
/** A Cloud Puff is this big around. */
const PUFF_RADIUS = 30;

export class WingmateBuddy {
  private sprite: Phaser.GameObjects.Image;
  private size: number;
  private time = Math.random() * 5;
  private wait = 0.6; // until its next shot, peck, squish or song
  private singing = 0; // seconds left of Static Jr's song
  private noteIn = 0;
  private hugging = 0; // seconds left of Bear's hug

  constructor(
    private scene: Phaser.Scene,
    readonly data: Wingmate,
    readonly level: number,
    private ship: Player,
    private mine: boolean,
    private world: BuddyWorld,
  ) {
    this.sprite = addArt(scene, ship.x, ship.y + 60, data.icon).setDepth(mine ? 31 : 27);
    this.size = this.sprite.scale * (0.88 + 0.06 * level); // they really do grow
    this.sprite.setScale(this.size);
    if (data.id === 'mate.static-jr') this.wait = 4;
  }

  /** How far its light reaches at night (0 = it doesn't glow). */
  get light(): number {
    return this.data.id === 'mate.glow-bug' && this.sprite.visible ? glowBug(this.level).light : 0;
  }
  get at(): Point {
    return this.sprite;
  }

  /** Every frame, after the ship has moved. `targets` are the robots a shot could aim at. */
  update(dt: number, targets: Point[]): void {
    this.time += dt;
    const here = !this.ship.destroyed;
    this.sprite.setVisible(here);
    if (!here) {
      this.singing = 0;
      return;
    }
    this.wait -= dt;
    switch (this.data.id) {
      case 'mate.glow-bug': {
        const g = glowBug(this.level);
        this.flyHome(dt);
        this.shoot(targets, g.perSec, g.share, 2.4, 0xd8ff7a);
        break;
      }
      case 'mate.owlet': {
        const o = owlet(this.level);
        this.flyHome(dt);
        this.shoot(targets, o.perSec, o.share, o.turn, 0xffc98a);
        if (this.mine) this.world.revealSecrets();
        break;
      }
      case 'mate.mini-magpie':
        this.fetch(dt);
        break;
      case 'mate.cloud-puff':
        this.squish(dt);
        break;
      case 'mate.static-jr':
        this.flyHome(dt);
        this.sing(dt);
        break;
      case 'mate.bear':
        this.hug(dt);
        break;
    }
  }

  destroy(): void {
    this.sprite.destroy();
  }

  // --- Flying ------------------------------------------------------------------------------

  /** Back to its spot by the ship, bobbing about. */
  private flyHome(dt: number, snappy = 7): void {
    const home = HOME[this.data.id];
    const x = Phaser.Math.Clamp(this.ship.x + home.x + Math.sin(this.time * 1.7) * 6, 20, GAME_W - 20);
    this.glide({ x, y: this.ship.y + home.y + Math.sin(this.time * 3.1) * 5 }, dt * snappy);
  }

  /** Glides a share `k` of the way to `goal`, leaning into the turn. */
  private glide(goal: Point, k: number): void {
    const dx = goal.x - this.sprite.x;
    this.sprite.x += dx * Math.min(1, k);
    this.sprite.y += (goal.y - this.sprite.y) * Math.min(1, k);
    this.sprite.setRotation(Phaser.Math.Clamp(dx / 160, -0.35, 0.35));
  }

  /** Zooms toward `goal` at a steady speed. Returns true once it's there. */
  private zoom(goal: Point, speed: number, dt: number, close: number): boolean {
    const dx = goal.x - this.sprite.x;
    const dy = goal.y - this.sprite.y;
    const away = Math.hypot(dx, dy);
    if (away <= close) return true;
    const step = Math.min(away, speed * dt);
    this.sprite.x += (dx / away) * step;
    this.sprite.y += (dy / away) * step;
    this.sprite.setRotation(Phaser.Math.Clamp(dx / 160, -0.5, 0.5));
    return false;
  }

  // --- Glow-Bug and Owlet: little shots that find robots --------------------------------------

  private shoot(targets: Point[], perSec: number, share: number, turn: number, color: number): void {
    if (this.wait > 0) return;
    if (!targets.some((t) => t.y > 0 && t.y < this.ship.y)) {
      this.wait = 0.2; // nobody to shoot at yet
      return;
    }
    this.wait = 1 / perSec;
    const side = this.sprite.x < this.ship.x ? -1 : 1;
    const shot = this.world.shots(this.mine).fire(this.sprite.x, this.sprite.y - 14, side * 90, -620, {
      damage: (this.ship.noseDamage * share) / perSec,
      texture: 'shot-player-pellet',
      homing: turn,
      scale: 0.8,
    });
    shot?.setTint(color);
  }

  // --- Mini Magpie: fetch! ------------------------------------------------------------------

  private fetch(dt: number): void {
    const m = miniMagpie(this.level);
    if (!this.mine) return this.flyHome(dt);
    // Thieves first: peck them until they drop the loot
    const thief = this.world.robots().find((r) => r.active && r.kind.thief && r.y > 20);
    if (thief) {
      if (this.zoom({ x: thief.x, y: thief.y + 20 }, m.speed * 1.3, dt, 34) && this.wait <= 0) {
        this.wait = PECK_EVERY;
        this.world.sparkle(thief.x, thief.y);
        this.world.hitRobot(thief, Math.max(1, this.ship.noseDamage * m.peck * PECK_EVERY));
      }
      return;
    }
    // Then the closest thing to fetch, as long as it isn't too far from home
    let best: Pickup | null = null;
    let nearest = Infinity;
    for (const item of this.world.pickups()) {
      if (item.isPulled || item.y < 0 || Math.hypot(item.x - this.ship.x, item.y - this.ship.y) > m.reach) continue;
      const away = Math.hypot(item.x - this.sprite.x, item.y - this.sprite.y);
      if (away < nearest) {
        nearest = away;
        best = item;
      }
    }
    if (!best) return this.flyHome(dt);
    if (this.zoom(best, m.speed, dt, GRAB)) this.world.collect(best);
  }

  // --- Cloud Puff: squish! -------------------------------------------------------------------

  private squish(dt: number): void {
    const c = cloudPuff(this.level);
    const dry = this.wait <= 0;
    // Small and see-through while it dries off
    const size = this.size * (dry ? 1 + Math.sin(this.time * 3) * 0.04 : 0.72);
    this.sprite.setScale(this.sprite.scaleX + (size - this.sprite.scaleX) * Math.min(1, dt * 8));
    this.sprite.setAlpha(dry ? 1 : 0.55);
    if (!dry || !this.mine) return this.flyHome(dt);
    // The closest bullet that's near the ship: get in its way
    let best: Bullet | null = null;
    let nearest = c.reach;
    for (const b of this.world.bullets()) {
      const away = Math.hypot(b.x - this.ship.x, b.y - this.ship.y);
      if (away < nearest) {
        nearest = away;
        best = b;
      }
    }
    if (!best) return this.flyHome(dt);
    this.glide(best, dt * 16);
    if (Math.hypot(best.x - this.sprite.x, best.y - this.sprite.y) > PUFF_RADIUS + best.radius) return;
    best.kill();
    this.wait = c.rest;
    this.world.sparkle(best.x, best.y);
    playSound(this.scene, 'sfx-mate-squish');
  }

  // --- Bear: a hug ------------------------------------------------------------------------------

  /** When the shield is under half, he flies right in for a squeeze. */
  private hug(dt: number): void {
    const b = bear(this.level);
    if (this.hugging > 0) {
      this.hugging -= dt;
      this.glide({ x: this.ship.x, y: this.ship.y + 14 }, dt * 12);
      this.sprite.setScale(this.size * (1 + Math.sin(this.hugging * 14) * 0.1)); // squeeze!
      if (this.hugging <= 0) this.sprite.setScale(this.size);
      return;
    }
    this.flyHome(dt);
    if (this.wait > 0 || this.ship.shieldShare > 0.5) return;
    this.hugging = 0.8;
    this.wait = b.every;
    if (!this.mine) return; // (a friend's shield is looked after on their iPad)
    this.ship.hugShield(b.share);
    this.world.sparkle(this.ship.x, this.ship.y);
    playSound(this.scene, 'sfx-mate-squish');
  }

  // --- Static Jr: la la la ---------------------------------------------------------------------

  private sing(dt: number): void {
    const s = staticJr(this.level);
    if (this.singing > 0) {
      this.singing -= dt;
      this.sprite.setScale(this.size * (1 + Math.abs(Math.sin(this.time * 9)) * 0.14)); // bopping along
      this.noteIn -= dt;
      if (this.noteIn <= 0) {
        this.noteIn = 0.28;
        this.note();
      }
      if (this.singing > 0) return;
      this.sprite.setScale(this.size);
      this.wait = s.every;
      if (this.mine) this.ship.sing(0);
      return;
    }
    if (this.wait > 0) return;
    this.singing = s.secs;
    this.noteIn = 0;
    if (!this.mine) return; // (a friend's power level comes from their iPad)
    this.ship.sing(s.power);
    playSound(this.scene, 'sfx-mate-song');
  }

  /** A music note floats up and fades. */
  private note(): void {
    const note = addArt(this.scene, this.sprite.x + Phaser.Math.Between(-10, 10), this.sprite.y - 18, 'fx-music-note').setDepth(31).setTint(Phaser.Utils.Array.GetRandom([0xff9fd8, 0xffd277, 0x9fe8ff]));
    this.scene.tweens.add({ targets: note, y: note.y - 60, x: note.x + Phaser.Math.Between(-24, 24), alpha: 0, duration: 900, onComplete: () => note.destroy() });
  }
}

/** Everybody's buddies in this level: ours, and (in co-op) each friend's whose ship is flying. */
export class Buddies {
  private flying = new Map<number, { ship: Player; buddy: WingmateBuddy }>();

  constructor(
    private scene: Phaser.Scene,
    private world: BuddyWorld,
  ) {}

  /** Every frame. `ships` says who's flying, and which buddy (and how grown up) is with them. */
  update(dt: number, ships: { seat: number; ship: Player; mate: Wingmate | undefined; level: number; mine: boolean }[], targets: Point[]): void {
    for (const s of ships) {
      const now = this.flying.get(s.seat);
      if (!s.mate || now?.ship === s.ship) continue;
      now?.buddy.destroy();
      this.flying.set(s.seat, { ship: s.ship, buddy: new WingmateBuddy(this.scene, s.mate, s.level, s.ship, s.mine, this.world) });
    }
    for (const [seat, { buddy }] of this.flying) {
      if (ships.some((s) => s.seat === seat)) {
        buddy.update(dt, targets);
        continue;
      }
      buddy.destroy(); // that ship is down, or gone
      this.flying.delete(seat);
    }
  }

  /** Round lights for the night: a Glow-Bug brings its own. */
  lamps(): { x: number; y: number; radius: number }[] {
    return [...this.flying.values()].filter(({ buddy }) => buddy.light > 0).map(({ buddy }) => ({ x: buddy.at.x, y: buddy.at.y, radius: buddy.light }));
  }
}
