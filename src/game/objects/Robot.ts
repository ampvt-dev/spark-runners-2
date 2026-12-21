/**
 * A ROBOT ENEMY
 *
 * Follows its path (src/systems/paths.ts), shoots at the player now and
 * then, and bursts into scrap when its armor runs out.
 *
 * SUPERNOVA: an ELITE robot (src/systems/elites.ts) glows gold: a gold
 * outline (its own picture, a bit bigger, filled gold) pulses behind it.
 *
 * GROUND TARGETS (scrap heaps, gun turrets, little bases) are robots too:
 * ones that sit still on the ground and scroll with it (the 'parked' path).
 * See src/systems/groundTargets.ts.
 *
 * CARRIERS: a robot that carries a rare power-up glows and wears a badge
 * (src/game/CarrierBadge.ts), and always drops its power-up (src/systems/boosts.ts).
 *
 * LANTERNS are ground targets that light up instead of bursting (light()).
 * MOTH DRONES are flown by src/game/Moths.ts.
 * A RUNAWAY (the Pelican) can't be scrapped: worn out, it flees (src/systems/chase.ts).
 * BUMPER CARS roll away when they bump you (roll(), src/game/Bumpers.ts).
 * A robot that's WEAK to fire, frost or zap wears a little icon (src/systems/elements.ts).
 * THIEVES (Magpie Bots) are flown by src/game/Magpies.ts, not by a path.
 * In DECEMBER some robots wear a bow, and drop a present (src/systems/holiday.ts).
 */
import Phaser from 'phaser';
import type { BoostKind, Enemy, PathName, WeaponStats } from '../../data/types';
import { CarrierBadge } from '../CarrierBadge';
import { GAME_W, GAME_H } from '../../config/display';
import { artScale, tex } from '../art';
import type { Point } from '../../systems/motion';
import { fireAimed, fireFan, fireRing } from '../attacks';
import { pathOffset } from '../../systems/paths';
import { DIZZY_SPEED } from '../../systems/shipMoves';
import { BUMP, rollSpeed } from '../../systems/bumpers';
import { CHILL_SPEED } from '../../systems/gizmos';
import { ELEMENTS, burnStep, ignite, type Burning } from '../../systems/elements';
import type { BulletPool } from './Bullet';
import { ELITE } from '../../systems/elites';
import { bowFor } from '../../systems/holiday';

/** Keeps score of one formation, so wiping out the whole group can earn a bonus. */
export class WaveGroup {
  destroyed = 0;
  escaped = 0;
  constructor(readonly size: number) {}

  /** True the moment every robot in the group has been scrapped by you. */
  get wipedOut(): boolean {
    return this.destroyed === this.size && this.escaped === 0;
  }
}

export interface RobotSpawn {
  kind: Enemy;
  x: number;
  y: number;
  path: PathName;
  side: 1 | -1; // -1 for the mirrored copy of a wave
  armorMult: number; // from difficulty
  group: WaveGroup | null;
  tag: string | null; // from the wave, for secrets
  id: string; // its name, the same on both iPads in co-op (src/systems/coop.ts)
  elite?: boolean; // a gold Midnight elite (its `kind` is already the tougher elite version)
}

/** An elite robot's light gold tint, and how much bigger its gold outline is. */
const ELITE_TINT = 0xffe8b0;
const ELITE_OUTLINE = 1.16;

const FACES_MOTION: PathName[] = ['swoop', 'cross'];
/** A dizzy robot looks washed out, like it's been staring at a lamp. */
const DIZZY_TINT = 0xffe98a;
/** A robot on fire glows orange. */
const FIRE_TINT = 0xffa060;
/** Chilly robots look a bit blue. */
const CHILL_TINT = 0x8fd8ff;

/** Ground robots get a little darker in tinted scenery, like the ground they sit on. */
let groundTint = 0xffffff;
export function setGroundTint(tint: number): void {
  groundTint = tint;
}

/** How the ground scrolls: 1 = down the screen, -1 = up (an upside-down level), 3 = a mine cart. Parked ground targets go with it. */
let groundScroll = 1;
export function setGroundScroll(dir: number): void {
  groundScroll = dir;
}

export class Robot extends Phaser.GameObjects.Image {
  kind!: Enemy;
  armor = 0;
  group: WaveGroup | null = null;
  tag: string | null = null; // secrets watch for robots with special tags
  id = ''; // the same name on both iPads in co-op
  shadow?: Phaser.GameObjects.Image;
  turret?: Phaser.GameObjects.Image;
  elite = false; // a gold Midnight elite
  private aura?: Phaser.GameObjects.Image; // an elite's gold outline, behind it
  lit = false; // a lantern that's been lit
  carries: BoostKind | null = null; // a rare power-up it carries (it always drops it)
  private badge?: CarrierBadge; // a carrier's glow and badge
  private path: PathName = 'straight';
  private side: 1 | -1 = 1;
  private origin: Point = { x: 0, y: 0 };
  private t = 0;
  private entered = false;
  private fireIn = 0;
  private flash = 0;
  private chillFor = 0; // seconds of being chilly (a Brr Box's shots): slow to fly and slow to shoot
  private dizzyFor = 0; // seconds of seeing stars (a Lantern Moth's Flare)
  private rollFor = 0; // seconds left of rolling away after a bump (a bumper car)
  private rollTo: Point = { x: 0, y: 0 }; // which way it rolls, units a second
  private fullArmor = 1;
  private fleeFor = -1; // seconds since it turned and fled (a runaway; -1 = it hasn't)
  private fire: Burning | null = null; // it's burning (a fire gun's shots)
  private weakIcon?: Phaser.GameObjects.Image; // what it's weak to, for everyone to see
  gift = false; // December: it wears a bow, and drops a present when scrapped
  private bow?: Phaser.GameObjects.Image;

  /** Sets up a pooled robot as a fresh one. */
  spawn(s: RobotSpawn): this {
    const { kind } = s;
    this.kind = kind;
    this.armor = Math.max(1, Math.round(kind.armor * s.armorMult));
    this.fullArmor = this.armor;
    this.fleeFor = -1;
    this.group = s.group;
    this.tag = s.tag;
    this.id = s.id;
    this.path = s.path;
    this.side = s.side;
    this.origin = { x: s.x, y: s.y };
    this.t = 0;
    this.entered = false;
    this.flash = 0;
    this.dizzyFor = 0;
    this.chillFor = 0;
    this.rollFor = 0;
    this.fire = null;
    this.elite = s.elite === true;
    this.lit = false;
    this.fireIn = kind.attack.kind === 'none' ? Infinity : Phaser.Math.FloatBetween(...kind.attack.every) * 0.6;

    const scene = this.scene;
    this.setTexture(tex(scene, kind.sprite)).setScale(artScale(scene, kind.sprite));
    this.setPosition(s.x, s.y).setRotation(0).setActive(true).setVisible(true);
    this.restoreTint();
    this.setDepth(kind.ground ? 4 : 10);

    // Flyers cast a shadow on the ground; ground robots sit on it
    if (!this.shadow) this.shadow = scene.add.image(0, 0, this.texture.key).setTintFill(0x000000).setAlpha(0.22).setDepth(9);
    this.shadow.setTexture(this.texture.key).setScale(this.scaleX * 0.9).setVisible(!kind.ground);

    if (kind.turret) {
      if (!this.turret) this.turret = scene.add.image(0, 0, tex(scene, kind.turret));
      this.turret.setTexture(tex(scene, kind.turret)).setScale(artScale(scene, kind.turret)).setDepth(5).setVisible(true).clearTint();
    } else {
      this.turret?.setVisible(false);
    }

    // An elite's gold outline
    if (this.elite) {
      if (!this.aura) this.aura = scene.add.image(0, 0, this.texture.key);
      this.aura.setTexture(this.texture.key).setTintFill(ELITE.glow).setScale(this.scaleX * ELITE_OUTLINE).setDepth(this.depth - 0.5).setVisible(true);
    } else {
      this.aura?.setVisible(false);
    }
    if (kind.weakTo) {
      const icon = ELEMENTS[kind.weakTo].icon;
      if (!this.weakIcon) this.weakIcon = scene.add.image(0, 0, tex(scene, icon));
      this.weakIcon.setTexture(tex(scene, icon)).setScale(artScale(scene, icon)).setDepth(14).setVisible(true); // (over the dark)
    } else {
      this.weakIcon?.setVisible(false);
    }
    // December: some robots wear a bow (the same ones on every iPad in co-op)
    const bow = bowFor(s.id, kind, s.tag !== null);
    this.gift = bow !== null;
    if (bow) {
      const key = `holiday-bow-${bow}`;
      if (!this.bow) this.bow = scene.add.image(0, 0, tex(scene, key));
      this.bow.setTexture(tex(scene, key)).setScale(artScale(scene, key)).setDepth(this.depth + 0.6).setVisible(true);
    } else {
      this.bow?.setVisible(false);
    }
    this.carries = null; // (the level makes it a carrier afterwards, if it is one)
    this.badge?.hide();
    return this;
  }

  /** A lantern lights up: it gets its glowing picture, and stays lit until it scrolls away. */
  light(): void {
    this.lit = true;
    this.flash = 0;
    const picture = this.kind.lantern ?? this.kind.sprite;
    this.setTexture(tex(this.scene, picture)).setScale(artScale(this.scene, picture)).clearTint();
  }

  /** Makes this robot a CARRIER of power-up `boost`: it glows, wears a badge, and drops it when scrapped. */
  carry(boost: BoostKind): void {
    this.carries = boost;
    if (!this.badge) this.badge = new CarrierBadge(this.scene);
    this.badge.show(boost, this);
  }

  /**
   * Moves the robot and maybe fires. Returns false once it has left the screen for good.
   * `fireRate` comes from the difficulty: 1.3 means it shoots 30% more often.
   * `moveScale` makes flying robots faster (later worlds). Ground robots always drive with the
   * ground, and secret robots (with a tag) keep their written speed, so their puzzles stay fair.
   */
  step(dt: number, player: Point, bullets: BulletPool, bulletSpeedScale: number, fireRate = 1, moveScale = 1): boolean {
    const dizzy = this.dizzyFor > 0;
    const chilly = this.chillFor > 0;
    const slow = (dizzy ? DIZZY_SPEED : 1) * (chilly ? CHILL_SPEED : 1);
    const rolling = this.isRolling;
    if (rolling) this.rollOn(dt); // a bumped car forgets where it was going for a moment
    else this.t += this.kind.ground ? dt : dt * slow; // (ground robots roll with the ground, dizzy or not)
    const before = { x: this.x, y: this.y };
    const speed = this.kind.ground || this.tag ? this.kind.speed : this.kind.speed * moveScale;
    if (!this.kind.thief && !this.kind.moth) {
      const off = pathOffset(this.path, this.t, { speed, wobble: this.kind.wobble, side: this.side, scroll: groundScroll });
      this.setPosition(this.origin.x + off.x, this.origin.y + off.y);
    }

    if (this.fled) {
      this.fleeFor += dt;
      this.y -= this.fleeFor * this.fleeFor * 420; // off it goes, faster and faster
    }

    if (this.kind.spin) this.angle += this.kind.spin * dt;
    else if (!this.kind.upright && !this.kind.thief && !this.kind.moth && FACES_MOTION.includes(this.path)) {
      // Point the nose (which faces down in the art) the way it's flying
      const vx = this.x - before.x;
      const vy = this.y - before.y;
      if (vx * vx + vy * vy > 0.01) this.setRotation(Math.atan2(vy, vx) - Math.PI / 2);
    }

    if (dizzy) this.wobble(dt);
    if (rolling) this.setRotation(this.isRolling ? this.rollFor * 14 : 0); // wheeeee!

    this.shadow?.setPosition(this.x + 18, this.y + 24).setRotation(this.rotation);
    // The elite's gold outline follows it and gently pulses
    if (this.elite) this.aura?.setPosition(this.x, this.y).setRotation(this.rotation).setAlpha(0.45 + Math.sin(this.t * 6) * 0.2);
    if (this.carries) this.badge?.follow(this, this.t);
    if (this.gift) this.bow?.setPosition(this.x, this.y - this.displayHeight * 0.12);
    if (this.kind.weakTo) this.weakIcon?.setPosition(this.x - this.displayWidth * 0.4, this.y - this.displayHeight * 0.42 + Math.sin(this.t * 4) * 3);
    if (this.turret?.visible) {
      this.turret.setPosition(this.x, this.y);
      this.turret.setRotation(Math.atan2(player.y - this.y, player.x - this.x) - Math.PI / 2);
    }

    if (this.flash > 0) {
      this.flash -= dt;
      if (this.flash <= 0) this.clearFlash();
    }

    if (chilly) {
      this.chillFor -= dt;
      if (this.chillFor <= 0) this.restoreTint();
    }
    if (!dizzy && !rolling && !this.fled) this.fireIn -= dt * fireRate * (chilly ? CHILL_SPEED : 1);
    if (this.fireIn <= 0 && this.kind.attack.kind !== 'none') {
      this.fireIn = Phaser.Math.FloatBetween(...this.kind.attack.every);
      this.shoot(player, bullets, bulletSpeedScale);
    }

    const onScreen = this.x > 0 && this.x < GAME_W && this.y > 0 && this.y < GAME_H;
    if (onScreen) this.entered = true;
    const m = 140;
    const gone = this.x < -m || this.x > GAME_W + m || this.y < -m - 60 || this.y > GAME_H + m;
    return !(this.entered && gone) && this.t < 40;
  }

  /** Time is frozen: the robot hangs there, and only the white flash of a hit fades. */
  holdStill(dt: number): void {
    if (this.flash <= 0) return;
    this.flash -= dt;
    if (this.flash <= 0) this.clearFlash();
  }

  /** A Flare went off: this robot sees stars. It slows down, wobbles, and can't shoot for `secs` seconds. */
  dizzy(secs: number): void {
    if (this.kind.lantern) return;
    this.dizzyFor = Math.max(this.dizzyFor, secs);
    this.restoreTint();
  }

  /** Brr! A shot from a gun with a Brr Box: this robot is slow for `secs` seconds. */
  chill(secs: number): void {
    if (this.kind.lantern) return;
    this.chillFor = Math.max(this.chillFor, secs);
  }

  /** Something pulled it along (a Vortex Vac's orb). It carries on flying from there. */
  nudge(dx: number, dy: number): void {
    this.origin.x += dx;
    this.origin.y += dy;
  }

  /** BOING! It rolls away at this speed (units a second), slowing down, then carries on as if nothing happened. */
  roll(vx: number, vy: number): void {
    this.rollFor = BUMP.secs;
    this.rollTo = { x: vx, y: vy };
  }

  get isRolling(): boolean {
    return this.rollFor > 0;
  }

  /** Rolls on, and bounces off the sides and the top of the screen, like a pinball. */
  private rollOn(dt: number): void {
    const speed = rollSpeed(this.rollFor);
    this.rollFor -= dt;
    this.origin.x += this.rollTo.x * speed * dt;
    this.origin.y += this.rollTo.y * speed * dt;
    const edge = this.kind.hitRadius;
    if ((this.x < edge && this.rollTo.x < 0) || (this.x > GAME_W - edge && this.rollTo.x > 0)) this.rollTo.x *= -1;
    if (this.y < edge && this.rollTo.y < 0) this.rollTo.y *= -1;
  }

  /** A runaway who's had enough, and is leaving. */
  get fled(): boolean {
    return this.fleeFor >= 0;
  }

  /** How worn out it is: 0 is fresh, 1 is all out of puff. */
  get tired(): number {
    return this.fled ? 1 : 1 - this.armor / this.fullArmor;
  }

  /** How fast it's flying right now: 1 is normal, less when it's chilly or dizzy. */
  get pace(): number {
    return (this.dizzyFor > 0 ? DIZZY_SPEED : 1) * (this.chillFor > 0 ? CHILL_SPEED : 1);
  }

  /** A fire shot hit: it burns for a while. */
  ignite(burn: NonNullable<WeaponStats['burn']>): void {
    if (this.kind.lantern) return;
    this.fire = ignite(this.fire, burn);
  }

  /** The fire burns on. Returns how much it hurts this frame (0 = it isn't burning). */
  burnOn(dt: number): number {
    if (!this.fire) return 0;
    const { damage, fire } = burnStep(this.fire, dt);
    this.fire = fire;
    if (!fire) this.restoreTint();
    return damage;
  }

  private wobble(dt: number): void {
    this.dizzyFor -= dt;
    const over = this.dizzyFor <= 0;
    if (over) this.restoreTint();
    if (this.kind.spin || this.kind.ground || this.kind.thief || this.kind.moth) return;
    const lean = over ? 0 : Math.sin(this.dizzyFor * 16) * 0.22;
    if (!this.kind.upright && FACES_MOTION.includes(this.path)) this.rotation += lean;
    else this.setRotation(lean);
  }

  private shoot(player: Point, bullets: BulletPool, speedScale: number): void {
    const attack = this.kind.attack;
    if (attack.kind === 'none') return;
    const speed = attack.bulletSpeed * speedScale;

    if (attack.kind === 'ring') {
      if (this.y < 60 || this.y > GAME_H * 0.65) return;
      // A spinning robot fires from where it's facing, so a fast spinner sprays like a sprinkler
      const turn = this.kind.spin ? this.rotation : undefined;
      fireRing(bullets, this, speed, attack.count, turn);
      return;
    }

    // Aimed shots: only while well on screen and above the player, so it's fair
    if (this.y < 40 || this.y > player.y - 160) return;
    const from = this.muzzle();
    if (attack.kind === 'aimed') fireAimed(bullets, from, player, speed);
    else fireFan(bullets, from, player, speed, attack.count, attack.angle);
  }

  /** Where shots come out: the turret's barrel tip, or the front of the robot. */
  private muzzle(): Point {
    if (this.turret?.visible) {
      const r = this.turret.rotation + Math.PI / 2;
      const len = this.turret.displayWidth * 0.45;
      return { x: this.x + Math.cos(r) * len, y: this.y + Math.sin(r) * len };
    }
    return { x: this.x, y: this.y + this.kind.hitRadius * 0.6 };
  }

  /** Takes damage. Returns true if this hit destroyed it. */
  hit(damage: number, flash = true): boolean {
    if (this.lit) return false; // already lit: nothing left to do to it
    if (this.fled) return false; // it's leaving already
    this.armor -= damage;
    if (this.kind.runaway && this.armor <= 0) {
      this.armor = 1; // it can't be scrapped...
      this.fleeFor = 0; // ...but it's had enough
    }
    if (!flash) return this.armor <= 0; // (burning: no white blink)
    this.flash = 0.06;
    this.setTintFill(0xffffff);
    this.turret?.setTintFill(0xffffff);
    return this.armor <= 0;
  }

  private clearFlash(): void {
    this.restoreTint();
    this.turret?.clearTint();
  }

  private restoreTint(): void {
    if (this.dizzyFor > 0) this.setTint(DIZZY_TINT);
    else if (this.fire) this.setTint(FIRE_TINT);
    else if (this.chillFor > 0) this.setTint(CHILL_TINT);
    else if (this.elite) this.setTint(ELITE_TINT);
    else if (this.kind.ground && groundTint !== 0xffffff) this.setTint(groundTint);
    else this.clearTint();
  }

  remove(): void {
    this.setActive(false).setVisible(false);
    this.shadow?.setVisible(false);
    this.turret?.setVisible(false);
    this.aura?.setVisible(false);
    this.badge?.hide();
    this.weakIcon?.setVisible(false);
    this.bow?.setVisible(false);
  }
}
