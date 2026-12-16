/**
 * THE PLAYER'S SHIP
 *
 * Flies toward a target point (set by your finger) and fires automatically.
 * Guns and shield run on the Power Core's energy (src/systems/energy.ts):
 * the Nose Cannon gets first go, then the Tail Gun, then the shield.
 * Wingbots fly alongside on their own batteries.
 * Hits come off the shield first, then the armor.
 *
 * Two Nose Cannons work differently (each has its own little function below):
 *  - the Wrench Saw has no bullets: its blade bites robots (blades(), trySawBite()),
 *  - the Boom Tube fires missiles that start slow (fireMissiles()).
 *
 * SHIP MOVES (src/systems/shipMoves.ts): Spark Runners 2's ships have a
 * special trick on the button next to Spark (useMove()). During a Zip Dash, a
 * Blink or a Bonk the ship flies itself (a "trip"), and nothing can touch it.
 * A Split adds a twin ship, and the Launch Bay's Mini-Bees live in
 * src/game/MiniBees.ts. The level scene does the parts that touch other
 * things: bullets a Bubble Guard eats, robots a Bonk knocks over, pickups the
 * Scrap Magnet pulls in, and robots a Flare makes dizzy.
 *
 * Power-ups grabbed in a level make the guns stronger for free: they still use
 * energy like the power you bought in the Hangar (shotCost in src/systems/energy.ts).
 * Rare power-ups (src/systems/boosts.ts) run on timers: Full Blast puts every
 * gun at power 11, Shimmer Shell bounces every hit, Zoom Juice doubles the speed.
 */
import Phaser from 'phaser';
import type { MoveId } from '../../data/shipMoves';
import type { BoostKind, Hull, NoseCannon, PowerCore, ShieldCore, TailGun, WeaponStats, Wingbot } from '../../data/types';
import { ShipModel } from '../ShipModel';
import type { ShipLook } from '../../systems/shipLook';
import { stepToward, shotVelocity, swingAngle, type Bounds, type Point } from '../../systems/motion';
import { sunnySize } from '../../systems/streak';
import { absorbHit, chargePool, newEnergyState, rechargeShield, shotCost, trySpend, type EnergyState } from '../../systems/energy';
import { BiteTimer, bladeCenter, type Blade } from '../../systems/saw';
import { BoostTimers, MAX_POWER, powerLevelNow, topSpeed } from '../../systems/boosts';
import { BOOST_END_SOUND } from '../../data/boosts';
import { SHIP_MOVES } from '../../data/shipMoves';
import {
  DASH_GRACE, MoveTimer, SPLIT_SIZE, SteerMemory, TWIN_DAMAGE, blinkEnd, bonkAhead, bonkDamage, dashDirection, dashEnd, dashX, twinX,
} from '../../systems/shipMoves';
import { GAME_W } from '../../config/display';
import { gunDamage } from '../../systems/power';
import { MiniBees } from '../MiniBees';
import type { BulletPool } from './Bullet';
import { playSound } from '../audio';
import { BoostAura } from '../BoostAura';
import { MoveFx } from '../MoveFx';
import { WingbotHelper } from './WingbotHelper';

export interface ShipParts {
  hull: Hull;
  look: ShipLook; // 1–5: how cool the ship looks (src/systems/shipLook.ts)
  nose: NoseCannon;
  noseLevel: number; // 1–11
  tail: TailGun | null;
  tailLevel: number;
  tailMode: number; // 0 or 1
  wings: [Wingbot | null, Wingbot | null]; // left, right
  shield: ShieldCore;
  power: PowerCore;
  shieldBonus: number; // Cadets get a bigger shield
  // Built in the Workshop: the ships these pieces come from (see src/systems/workshop.ts)
  wingsFrom?: Hull | null;
  engineFrom?: Hull | null;
}

/** The bullet pools the ship's guns fire into. */
export interface ShipGuns {
  shots: BulletPool; // cannons and drones
  rockets: BulletPool; // homing rockets
}

const TAIL_MUZZLE_Y = 26; // the Tail Gun sits near the back of the ship

/**
 * Seconds of safety after a hit. A hit that dents the ARMOR gives a long
 * flash, so you can get clear. A hit the SHIELD soaks up gives only a short
 * one (playtest, Dec 2026): before, every bullet bought almost a second of
 * safety, so flying through a stream of bullets barely hurt. Now dodging matters.
 */
export const SAFE_AFTER_HIT = 0.8;
export const SAFE_AFTER_SHIELD_HIT = 0.3;

/** Extra settings. A co-pilot's ship (in co-op) is quiet: its own iPad plays its sounds. */
export interface PlayerOptions {
  quiet?: boolean;
  depth?: number;
}

export class Player {
  readonly model: ShipModel;
  private bubble: Phaser.GameObjects.Arc;
  private fireCooldown = 0;
  private gunClock = 0; // seconds of shooting, for a gun that swings
  /** How full our Streak meter is, 0 to 1: the Sunbeam grows with it. */
  streak = 0;
  private tailCooldown = 0.2;
  private hurtTimer = 0;
  private heart?: Phaser.GameObjects.Container; // the glowing spot bullets can hit
  /** Hits that landed this level (shield or armor; not the ones a Shimmer Shell bounced). */
  hitsTaken = 0;
  /** The Wrench Saw's bites (it only makes one if the Nose Cannon is a saw). */
  private sawTimer = new BiteTimer(1);
  readonly wings: WingbotHelper[] = [];
  tailMode: number;
  readonly hull: Hull;
  readonly energy: EnergyState;
  readonly shieldCapacity: number;
  armor: number;
  /** The Nose Cannon's power level right now (power 11 during Full Blast). */
  noseLevel: number;
  /** The power level you've got: what you bought, plus power-ups grabbed in this level. */
  private earnedLevel: number;
  /** Extra power levels from Static Jr's song (0 when it isn't playing). */
  private songPower = 0;
  /** Rare power-ups, and how long each one has left. */
  readonly boosts = new BoostTimers();
  private aura: BoostAura; // the Shimmer Shell bubble and power-up glows
  private bounceWait = 0; // Shimmer Shell: a short wait between bounced hits, like the flash after a real hit
  destroyed = false;
  /** Safe under a Lantern Dome (ours or a friend's): nothing can hurt us. The level scene sets it. */
  domed = false;
  target: Point;
  /** The ship's special move and its rest timer (null if this ship doesn't have one). */
  readonly move: MoveTimer | null;
  private moveFx: MoveFx | null = null;
  private steering = new SteerMemory(); // which way you just steered, so a dash knows where to go
  private steeringUpDown = new SteerMemory(); // the same, up and down (for a Blink)
  private lastTarget: Point;
  private trip: { from: Point; to: Point; minY: number } | null = null; // a Zip Dash, Blink or Bonk that's happening now
  private twin: ShipModel | null = null; // a Split's second ship
  private twinSpot: Point; // where it is
  private twinSaw = new BiteTimer(1); // if it has a Wrench Saw, that bites by itself
  private bees: MiniBees | null = null; // the Launch Bay's helpers
  private dashGrace = 0; // still untouchable for a blink after a dash

  constructor(
    private scene: Phaser.Scene,
    x: number,
    y: number,
    readonly parts: ShipParts,
    private guns: ShipGuns,
    private opts: PlayerOptions = {},
  ) {
    this.hull = parts.hull;
    this.armor = parts.hull.armor;
    this.noseLevel = parts.noseLevel;
    this.earnedLevel = parts.noseLevel;
    this.tailMode = parts.tailMode;
    this.shieldCapacity = Math.round(parts.shield.capacity * parts.shieldBonus);
    this.energy = newEnergyState(parts.power, this.shieldCapacity);

    // The ship's picture: hull, guns, flame and glow (src/game/ShipModel.ts)
    const depth = opts.depth ?? 30;
    this.model = new ShipModel(scene, x, y, parts, { depth });
    this.bubble = scene.add.circle(x, y, 54).setStrokeStyle(4, 0x8fd8ff, 1).setDepth(depth + 1).setAlpha(0);
    // The ship's HEART: the only spot robot bullets can hit (exactly the hull's hitRadius).
    // Seeing it is how you learn to weave through bullets. (A co-pilot's ship doesn't show one.)
    if (!opts.quiet) this.heart = heartMarker(scene, x, y, parts.hull.hitRadius, depth + 2);
    this.aura = new BoostAura(scene, depth);
    this.target = { x, y };
    this.lastTarget = { x, y };
    this.twinSpot = { x, y };
    this.move = parts.hull.move ? new MoveTimer(SHIP_MOVES[parts.hull.move]) : null;
    if (this.move) this.moveFx = new MoveFx(scene, this.model, this.move, depth);
    if (this.move?.move.id === 'launch-bay') this.bees = new MiniBees(scene, this.move, depth);
    parts.wings.forEach((wing, i) => {
      if (wing) this.wings.push(new WingbotHelper(scene, wing, i === 0 ? -1 : 1, { x, y }));
    });
  }

  get x(): number {
    return this.model.x;
  }
  get y(): number {
    return this.model.y;
  }
  /** True for a moment after each hit, while the ship flashes and can't be hurt (and after the Shimmer Shell bounces one). */
  get isFlashing(): boolean {
    return this.hurtTimer > 0 || this.bounceWait > 0 || this.isDashing || this.domed;
  }
  /** Zip Dashing, Blinking, Bonking or on Tiptoe (or only just landed): everything flies right through us. */
  get isDashing(): boolean {
    return this.trip !== null || this.dashGrace > 0 || this.doing('tiptoe');
  }
  /** Is this move happening right now? */
  private doing(move: MoveId): boolean {
    return this.move?.move.id === move && this.move.active && !this.destroyed;
  }
  /** The Bubble Guard is up: it eats bullets in front (see guardEats in src/systems/shipMoves.ts). */
  get isGuarding(): boolean {
    return this.doing('bubble-guard');
  }
  /** Charging forward: the level scene knocks over every robot we touch. */
  get isBonking(): boolean {
    return this.doing('bonk');
  }
  /** The Scrap Magnet is on: every pickup on the screen flies to us. */
  get isMagnet(): boolean {
    return this.doing('scrap-magnet');
  }
  /** The twin ship, during a Split (null the rest of the time). */
  get twinAt(): Point | null {
    return this.doing('split') ? this.twinSpot : null;
  }
  /** How big the spot is that bullets can hit: smaller while we're split in two. */
  get hitRadius(): number {
    return this.hull.hitRadius * (this.doing('split') ? SPLIT_SIZE : 1);
  }
  /** What a Bonk does to each robot. */
  get bonkDamage(): number {
    return bonkDamage(this.noseDamage);
  }
  /** The Nose Cannon's damage a second right now (a Bonk, the Mini-Bees and Spark Bursts all grow with it). */
  get noseDamage(): number {
    return gunDamage(this.weapon);
  }
  get weapon(): WeaponStats {
    return this.parts.nose.levels[this.noseLevel - 1];
  }
  /** The Tail Gun at its power level (power 11 during Full Blast), in the mode it's in now (null if there isn't one). */
  get tailWeapon(): WeaponStats | null {
    const tail = this.parts.tail;
    const level = powerLevelNow(this.parts.tailLevel, this.boosts.has('full-blast'));
    return tail ? tail.modes[this.tailMode].levels[level - 1] : null;
  }
  /** Energy one Nose Cannon volley costs: like the level you bought, however powered up it is now. */
  get noseCost(): number {
    return shotCost(this.parts.nose.levels[this.parts.noseLevel - 1], this.weapon);
  }
  /** Energy one Tail Gun volley costs (0 without a Tail Gun): also like the level you bought. */
  get tailCost(): number {
    const tail = this.parts.tail;
    const now = this.tailWeapon;
    if (!tail || !now) return 0;
    return shotCost(tail.modes[this.tailMode].levels[this.parts.tailLevel - 1], now);
  }
  /** Energy the guns need for their next shots. The shield leaves this much alone. */
  get gunReserve(): number {
    return this.noseCost + this.tailCost;
  }

  /** Flips the Tail Gun between its two modes. */
  switchTailMode(): void {
    if (!this.parts.tail) return;
    this.tailMode = this.tailMode === 0 ? 1 : 0;
  }

  /** `targets` are robots on screen, for the Wingbots' rockets. */
  update(dt: number, targets: Point[] = []): void {
    if (this.destroyed) return;

    // Rare power-ups count down (when Full Blast ends, the guns go back)
    this.tickBoosts(dt);

    // Fly toward the target, no faster than the hull's top speed (twice that with Zoom Juice)
    const speed = topSpeed(this.hull.speed, this.boosts.has('zoom-juice'));
    const next = this.tickMove(dt, stepToward(this.model, this.target, speed, dt)); // (during a trip the ship flies itself)
    this.model.setPosition(next.x, next.y);
    this.model.update(dt);
    this.updateTwin(dt);
    this.bees?.update(dt, next, targets, this.guns.shots, this.noseDamage);
    this.moveFx?.update(dt);
    this.bubble.setPosition(next.x, next.y);
    this.heart?.setPosition(next.x, next.y);

    // Flashing after a hit
    if (this.hurtTimer > 0) {
      this.hurtTimer -= dt;
      this.model.setAlpha(Math.floor(this.hurtTimer * 20) % 2 ? 0.35 : 1);
      if (this.hurtTimer <= 0) this.model.setAlpha(1);
    }
    if (this.bubble.alpha > 0) this.bubble.setAlpha(Math.max(0, this.bubble.alpha - dt * 3));
    this.bounceWait = Math.max(0, this.bounceWait - dt);
    this.aura.update(dt, next.x, next.y, this.boosts, true);

    // Energy: the core charges, the gun fires if it can, the shield gets the rest.
    // Power-ups don't cost extra: each volley costs like the level you bought (noseCost).
    const { power, shield } = this.parts;
    chargePool(this.energy, power, dt);
    this.fireCooldown -= dt;
    this.gunClock += dt;
    if (this.weapon.saw) {
      this.tickSaw(dt); // the Wrench Saw has no bullets: its blade bites instead
    } else if (this.fireCooldown <= 0) {
      if (trySpend(this.energy, this.noseCost)) {
        this.fireCooldown += 1 / this.weapon.fireRate;
        this.fire(this.weapon, this.parts.nose.shotSprite, this.hull.muzzle.y, this.hull.muzzle.x);
        if (!this.opts.quiet) playSound(this.scene, shotSound(this.weapon));
      } else {
        this.fireCooldown = 0; // try again next frame, as soon as there's energy
      }
    }

    // The Tail Gun goes second
    const tail = this.tailWeapon;
    if (tail && this.parts.tail) {
      this.tailCooldown -= dt;
      if (this.tailCooldown <= 0) {
        if (trySpend(this.energy, this.tailCost)) {
          this.tailCooldown += 1 / tail.fireRate;
          this.fire(tail, this.parts.tail.shotSprite, TAIL_MUZZLE_Y, 0);
        } else {
          this.tailCooldown = 0;
        }
      }
    }

    rechargeShield(this.energy, shield, this.shieldCapacity, this.gunReserve, dt);

    for (const wing of this.wings) wing.update(dt, this, this.guns.shots, this.guns.rockets, targets);
  }

  /** Fires one volley of `weapon` from (muzzleX, muzzleY) relative to the ship. During a Split the twin's Nose Cannon fires too. */
  private fire(weapon: WeaponStats, texture: string, muzzleY: number, muzzleX: number): void {
    this.volley(this, weapon, texture, muzzleY, muzzleX, 1);
    const twin = weapon === this.weapon ? this.twinAt : null;
    if (twin) this.volley(twin, weapon, texture, muzzleY * SPLIT_SIZE, muzzleX * SPLIT_SIZE, TWIN_DAMAGE);
  }

  /** One volley from `ship` (us, or our twin). `strength` makes every shot weaker or stronger. */
  private volley(ship: Point, weapon: WeaponStats, texture: string, muzzleY: number, muzzleX: number, strength: number): void {
    if (weapon.missile) {
      this.fireMissiles(ship, weapon, texture, muzzleY, muzzleX, strength);
      return;
    }
    const { popcorn } = weapon;
    const swing = swingAngle(weapon.swing, this.gunClock);
    for (const shot of weapon.shots) {
      const v = shotVelocity(shot.angle + swing, shot.speed);
      this.guns.shots.fire(ship.x + muzzleX + shot.offsetX, ship.y + muzzleY, v.x, v.y, {
        damage: weapon.damage * strength,
        texture,
        pierce: weapon.pierce,
        zap: weapon.zap,
        popcorn: popcorn && { ...popcorn, damage: popcorn.damage * strength },
        boomerang: weapon.boomerang ? { stats: weapon.boomerang, home: ship } : undefined,
        homing: weapon.seek,
        bounce: weapon.bounce,
        splits: weapon.splits,
        big: sunnySize(weapon, this.streak),
        freeze: weapon.freeze,
        burn: weapon.burn && { ...weapon.burn, perSec: weapon.burn.perSec * strength },
        string: weapon.string,
        mine: weapon.mine,
        vortex: weapon.vortex,
      });
    }
  }

  // --- The ship's special move (src/systems/shipMoves.ts) -----------------------

  /** Does the ship's move, if it has one and it's rested. `bounds` is how far it can fly. Returns false if it can't yet. */
  useMove(bounds: Bounds): boolean {
    if (!this.move || this.destroyed || !this.move.use()) return false;
    const from = { x: this.x, y: this.y };
    const id = this.move.move.id;
    if (id === 'zip-dash') {
      this.startTrip(from, { x: dashEnd(from.x, dashDirection(from.x, this.steering.recent, bounds), bounds), y: this.target.y }, bounds);
    } else if (id === 'blink') {
      this.startTrip(from, { x: this.target.x, y: blinkEnd(from.y, this.steeringUpDown.recent, bounds) }, bounds);
      this.moveFx?.puff(from);
    } else if (id === 'bonk') {
      this.trip = { from, to: from, minY: bounds.minY }; // it springs back by itself, so your finger keeps its place
    }
    playSound(this.scene, this.move.move.sound);
    return true;
  }

  /** Co-op: the co-pilot used their ship's move. Show it (their iPad flies a dash, a Blink or a Bonk itself). */
  showMove(): void {
    this.move?.reset();
    this.move?.use();
    if (this.move?.move.id === 'blink') this.moveFx?.puff(this);
  }

  /** The Bubble Guard just ate a bullet. */
  guardAte(): void {
    this.moveFx?.ate();
  }

  /** Off we go! The ship lands at `to`, and you carry on steering from there. */
  private startTrip(from: Point, to: Point, bounds: Bounds): void {
    this.trip = { from, to, minY: bounds.minY };
    this.target = { ...to };
    this.lastTarget = { ...to };
  }

  /**
   * The move's timer, every frame. `next` is where steering wants the ship to
   * go. Returns where it really goes: during a trip, the ship flies itself.
   */
  private tickMove(dt: number, next: Point): Point {
    this.steering.tick(dt);
    this.steeringUpDown.tick(dt);
    this.steering.steer(this.target.x - this.lastTarget.x);
    this.steeringUpDown.steer(this.target.y - this.lastTarget.y);
    this.lastTarget = { ...this.target };
    this.dashGrace = Math.max(0, this.dashGrace - dt);
    if (!this.move) return next;
    const over = this.move.tick(dt);
    if (this.move.move.id === 'tiptoe') this.model.setAlpha(this.move.active ? 0.35 : 1); // you can hardly see us!
    if (over && this.move.move.id === 'tiptoe') this.dashGrace = DASH_GRACE;
    if (!this.trip) return next;
    const { from, to, minY } = this.trip;
    const id = this.move.move.id;
    const progress = over ? 1 : this.move.progress;
    if (over) {
      this.trip = null;
      this.dashGrace = DASH_GRACE;
    }
    if (id === 'bonk') return { x: next.x, y: Math.max(minY, from.y - bonkAhead(progress)) };
    if (id === 'blink') {
      this.model.setAlpha(over ? 1 : 0.15); // barely there on the way
      if (over) this.moveFx?.puff(to);
      return { x: next.x, y: dashX(from.y, to.y, progress) };
    }
    return { x: dashX(from.x, to.x, progress), y: next.y };
  }

  // --- Split: the twin ship ---------------------------------------------------------

  /** During a Split both ships are small, and the twin flies mirror-image. */
  private updateTwin(dt: number): void {
    if (this.move?.move.id !== 'split') return;
    const on = this.doing('split');
    if (!on) {
      if (this.twin?.hull.visible) {
        this.twin.setVisible(false);
        this.model.resize(1);
        this.heart?.setScale(1);
        this.moveFx?.puff(this.twinSpot);
      }
      return;
    }
    if (!this.twin) {
      this.twin = new ShipModel(this.scene, this.x, this.y, this.parts, { depth: (this.opts.depth ?? 30) - 1 });
      this.twin.resize(SPLIT_SIZE);
      this.twin.setVisible(false);
    }
    if (!this.twin.hull.visible) {
      // Pop! It starts right where we are, then swings over to its side
      this.twin.setVisible(true);
      this.model.resize(SPLIT_SIZE);
      this.heart?.setScale(SPLIT_SIZE);
      this.twinSpot.x = this.x;
      this.twinSpot.y = this.y;
      this.moveFx?.puff(this);
    }
    const k = Math.min(1, dt * 11);
    this.twinSpot.x += (twinX(this.x, GAME_W) - this.twinSpot.x) * k;
    this.twinSpot.y += (this.y - this.twinSpot.y) * k;
    this.twin.setNoseLevel(this.noseLevel);
    this.twin.setPosition(this.twinSpot.x, this.twinSpot.y);
    this.twin.setAlpha(0.85);
    this.twin.update(dt);
    this.twinSaw.perSec = this.weapon.fireRate;
    this.twinSaw.tick(dt);
  }

  // --- The Boom Tube ---------------------------------------------------------

  /**
   * Missiles go into the rocket pool. Each one creeps out of its tube, then
   * its rocket kicks in (src/systems/missiles.ts). The level scene makes the boom.
   */
  private fireMissiles(ship: Point, weapon: WeaponStats, texture: string, muzzleY: number, muzzleX: number, strength: number): void {
    if (!this.opts.quiet) playSound(this.scene, 'sfx-missile-launch');
    const { missile } = weapon;
    for (const shot of weapon.shots) {
      const v = shotVelocity(shot.angle, shot.speed);
      this.guns.rockets.fire(ship.x + muzzleX + shot.offsetX, ship.y + muzzleY, v.x, v.y, {
        damage: weapon.damage * strength,
        texture,
        missile: missile && { ...missile, blastDamage: missile.blastDamage * strength },
        homing: weapon.seek,
        bounce: weapon.bounce,
        big: weapon.big,
        freeze: weapon.freeze,
      });
    }
  }

  // --- The Wrench Saw -------------------------------------------------------

  /** Every frame: the saw's bite timer counts down, at this power level's bite speed. */
  private tickSaw(dt: number): void {
    this.sawTimer.perSec = this.weapon.fireRate;
    this.sawTimer.tick(dt);
  }

  /**
   * One bite from the Wrench Saw, if it's ready and there's energy for it.
   * The saw only uses energy when it actually bites something.
   */
  private trySawBite(): boolean {
    if (!this.sawTimer.ready || !trySpend(this.energy, this.noseCost)) return false;
    this.sawTimer.bite();
    return true;
  }

  /**
   * Every saw on this ship, for the level scene to check what it's touching:
   * the Wrench Saw's blade (in front of the nose) and any Saw Bots.
   */
  blades(): Blade[] {
    if (this.destroyed) return [];
    const list: Blade[] = [];
    const saw = this.weapon.saw;
    if (saw) {
      const nose = { x: this.x + this.hull.muzzle.x, y: this.y + this.hull.muzzle.y };
      const middle = bladeCenter(nose, saw.reach);
      list.push({
        x: middle.x,
        y: middle.y,
        radius: saw.radius,
        damage: this.weapon.damage,
        eatsShots: saw.eatsShots ?? false,
        freeze: this.weapon.freeze,
        tryBite: () => this.trySawBite(),
      });
    }
    const twin = this.twinAt;
    if (saw && twin) {
      const middle = bladeCenter({ x: twin.x, y: twin.y + this.hull.muzzle.y * SPLIT_SIZE }, saw.reach * SPLIT_SIZE);
      list.push({
        x: middle.x,
        y: middle.y,
        radius: saw.radius * SPLIT_SIZE,
        damage: this.weapon.damage * TWIN_DAMAGE,
        eatsShots: false,
        tryBite: () => {
          if (!this.twinSaw.ready) return false;
          this.twinSaw.bite();
          return true;
        },
      });
    }
    for (const wing of this.wings) {
      const blade = wing.blade();
      if (blade) list.push(blade);
    }
    return list;
  }

  /**
   * Something hit us. Returns the armor actually lost (0 if the shield took it all,
   * or if we're still flashing from the last hit).
   */
  hurt(damage: number): number {
    if (this.hurtTimer > 0 || this.destroyed || this.isDashing || this.domed) return 0;
    if (this.boosts.has('shimmer-shell')) return this.bounceHit();
    this.hitsTaken++;
    const lost = Math.min(this.armor, absorbHit(this.energy, this.parts.shield, damage));
    this.armor -= lost;
    this.hurtTimer = lost > 0 ? SAFE_AFTER_HIT : SAFE_AFTER_SHIELD_HIT;
    if (lost > 0) {
      this.scene.cameras.main.shake(140, 0.006);
      if (!this.opts.quiet) playSound(this.scene, 'sfx-armor-hit');
    } else {
      this.bubble.setAlpha(1);
      if (!this.opts.quiet) playSound(this.scene, 'sfx-shield-hit');
    }
    if (this.armor <= 0) this.destroyed = true;
    return lost;
  }

  /** A power-up: one more Nose Cannon level for the rest of this level (free: no extra energy). Returns false if already maxed. */
  powerUp(): boolean {
    if (this.earnedLevel >= this.parts.nose.levels.length) return false;
    this.earnedLevel++;
    if (!this.boosts.has('full-blast')) this.setLevelNow(this.usualLevel); // (during Full Blast it's already at the top)
    this.model.flash();
    return true;
  }

  // --- Rare power-ups (src/systems/boosts.ts) -----------------------------------

  /** Grabbed a rare power-up: its timer starts (or starts over). */
  startBoost(kind: BoostKind): void {
    this.boosts.start(kind);
    if (kind === 'full-blast') this.setLevelNow(Math.min(MAX_POWER, this.parts.nose.levels.length));
    this.model.flash();
  }

  /** Counts the power-ups down. When one runs out there's a little sound (and Full Blast puts the guns back). */
  private tickBoosts(dt: number): void {
    const hadBlast = this.boosts.has('full-blast');
    const hadShell = this.boosts.has('shimmer-shell');
    const hadZoom = this.boosts.has('zoom-juice');
    this.boosts.tick(dt);
    const blastOver = hadBlast && !this.boosts.has('full-blast');
    const shellOver = hadShell && !this.boosts.has('shimmer-shell');
    const zoomOver = hadZoom && !this.boosts.has('zoom-juice');
    if (blastOver) this.setLevelNow(this.usualLevel);
    if ((blastOver || shellOver || zoomOver) && !this.opts.quiet) playSound(this.scene, BOOST_END_SOUND);
  }

  /** The power level without a Full Blast: what we've got, plus Static Jr's song. */
  private get usualLevel(): number {
    return Math.min(this.parts.nose.levels.length, this.earnedLevel + this.songPower);
  }

  /** Static Jr starts a song (`power` extra levels, free like any power-up) or finishes one (0). */
  sing(power: number): void {
    if (power === this.songPower) return;
    if (power > 0) this.model.flash();
    this.songPower = power;
    if (!this.boosts.has('full-blast')) this.setLevelNow(this.usualLevel);
  }

  /** Changes the power level the Nose Cannon shoots at (a Wrench Saw's blade grows or shrinks to match). */
  private setLevelNow(level: number): void {
    this.noseLevel = level;
    this.model.setNoseLevel(level);
  }

  /** The Shimmer Shell bounces a hit away: nothing is lost, just a flash and a "boing". */
  private bounceHit(): number {
    if (this.bounceWait > 0) return 0;
    this.bounceWait = SAFE_AFTER_HIT;
    this.aura.bounce();
    if (!this.opts.quiet) playSound(this.scene, 'sfx-shield-hit');
    return 0;
  }

  repair(points: number): void {
    this.armor = Math.min(this.hull.armor, this.armor + points);
  }

  /** How full the shield is, 0 to 1. */
  get shieldShare(): number {
    return this.energy.shield / this.shieldCapacity;
  }

  /** A hug from Bear: gives back this share of the whole shield (src/systems/wingmates.ts). */
  hugShield(share: number): void {
    this.energy.shield = Math.min(this.shieldCapacity, this.energy.shield + this.shieldCapacity * share);
  }

  refillShield(): void {
    this.energy.shield = this.shieldCapacity;
    this.energy.shieldWait = 0;
    this.bubble.setAlpha(1);
  }

  /** Flashes as if hit, without losing anything (the co-pilot's ship, when their iPad says it was hit). */
  showHit(): void {
    this.hurtTimer = SAFE_AFTER_HIT;
  }

  /** Hides the ship (it's just burst into scrap). */
  hide(): void {
    this.model.setVisible(false);
    this.bubble.setVisible(false);
    this.heart?.setVisible(false);
    this.aura.hide();
    this.moveFx?.hide();
    this.move?.reset();
    this.trip = null;
    this.twin?.setVisible(false);
    this.model.resize(1);
    this.heart?.setScale(1);
    this.bees?.hide();
    this.boosts.clear(); // rare power-ups are lost when the ship bursts (they don't come back with a co-op reboot)
    this.songPower = 0;
    this.setLevelNow(this.earnedLevel);
    for (const wing of this.wings) wing.hide();
  }

  /**
   * Co-op: the ship reboots at (x, y) with full armor and shield, and can't be
   * hurt for `safeSecs` while it flashes.
   */
  revive(x: number, y: number, safeSecs: number): void {
    this.destroyed = false;
    this.armor = this.hull.armor;
    this.energy.shield = this.shieldCapacity;
    this.energy.shieldWait = 0;
    this.model.setPosition(x, y);
    this.model.setVisible(true);
    this.bubble.setVisible(true).setPosition(x, y);
    this.heart?.setVisible(true).setPosition(x, y);
    this.target = { x, y };
    this.lastTarget = { x, y };
    this.hurtTimer = safeSecs;
    for (const wing of this.wings) wing.show(this);
  }

  /** Removes the ship's pictures for good (the co-pilot left). */
  destroy(): void {
    this.model.destroy();
    this.bubble.destroy();
    this.heart?.destroy();
    this.aura.destroy();
    this.moveFx?.destroy();
    this.twin?.destroy();
    this.bees?.destroy();
    for (const wing of this.wings) wing.sprite.destroy();
  }
}

/** Each kind of Nose Cannon has its own sound. */
function shotSound(weapon: WeaponStats): string {
  if (weapon.zap) return 'sfx-zap';
  if (weapon.boomerang) return 'sfx-boomerang';
  if (weapon.popcorn) return 'sfx-kernel';
  return 'sfx-shot';
}

/**
 * The ship's heart: a thin ring exactly as big as the spot bullets can hit,
 * and a bright dot in the middle that gently glows. Small on purpose: the
 * bullets have to touch the RING, not the wings, so a ship can weave
 * through gaps that look too small.
 */
function heartMarker(scene: Phaser.Scene, x: number, y: number, radius: number, depth: number): Phaser.GameObjects.Container {
  const shade = scene.add.circle(0, 0, radius).setStrokeStyle(4, 0x1a1424, 0.55); // a dark edge, so the ring shows on any hull
  const ring = scene.add.circle(0, 0, radius).setStrokeStyle(2, 0x43edff, 0.9);
  const glow = scene.add.circle(0, 0, 8, 0x43edff, 0.5);
  const dot = scene.add.circle(0, 0, 4.5, 0xffffff, 1).setStrokeStyle(1.5, 0x1a1424, 1);
  scene.tweens.add({ targets: glow, scale: 1.6, alpha: 0.15, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  return scene.add.container(x, y, [shade, ring, glow, dot]).setDepth(depth);
}
