/**
 * SHIP MODEL: how the player's ship looks, built from pieces.
 *
 *   shadow → glow → engine flame → hull → paint → stickers → guns bolted on top
 *
 * The better the parts, the cooler it looks:
 *  - the hull picture changes with the ship's look (1 junky ... 4 high-tech),
 *  - the Nose Cannon and Tail Gun you bought show on the ship,
 *  - the engine flame burns the color of your Power Core, and gets bigger,
 *  - looks 3 and 4 get a soft energy glow and a sparkly engine trail
 *    (the trail is skipped in Fast graphics, to help older iPads).
 *
 * And it wears the pilot's paint job and sticker from the Paint Shop:
 *  - paint is a see-through layer over the hull's enamel (src/game/paintLayer.ts),
 *  - the sticker goes on both wings, at the hull's decal spot.
 *
 * A ship built in the Workshop wears another ship's wings or engine: the outer
 * part (or the bottom) of that ship's own picture, peeking out from behind the
 * body. So every mix works, at every look, and wears the same paint.
 *
 * A Wrench Saw's blade spins in front of the nose. The blade is one still
 * picture: the code turns it round and round, and makes it a little bigger
 * at higher power levels. On a big preview ship (the Hangar, the Paint Shop,
 * the co-op lobby) the blade sits snug on the nose tip instead, so it
 * doesn't poke into the writing above the ship.
 *
 * In December every ship wears a knitted bobble hat on its cockpit, and a
 * striped scarf that flaps out behind it (src/systems/holiday.ts). The scarf
 * goes under the ship, so only its ends show, and the hat sits under the
 * glowing heart, so you can still see where bullets hit.
 *
 * Used in levels (src/game/objects/Player.ts) and in the Hangar preview.
 */
import Phaser from 'phaser';
import type { Decal, Hull, NoseCannon, Paint, PowerCore, SawStats, TailGun } from '../data/types';
import { wornDecal, wornPaint } from '../systems/cosmetics';
import { lookSprite, type ShipLook } from '../systems/shipLook';
import { FANCY_FX } from '../config/display';
import { addArt } from './art';
import { makeGlowTexture } from './fxTextures';
import { trailTexture, trailTint } from './engineTrails';
import { enamelColor, paintMask } from './paintLayer';
import { activeProfile } from './session';
import { isHolidayTime } from '../systems/holiday';

export interface ShipModelParts {
  hull: Hull;
  look: ShipLook;
  nose: NoseCannon;
  noseLevel?: number; // 1–11 (only changes how big a Wrench Saw's blade is; 1 if left out)
  tail: TailGun | null;
  power: PowerCore;
  /**
   * The paint job and sticker. Levels leave these out (src/scenes/LevelScene.ts
   * builds the parts), and then the ship wears the playing pilot's own.
   */
  paint?: Paint;
  decal?: Decal | null;
  /** The ships the wings and the engine come from, if they're not the hull's own (src/systems/workshop.ts). */
  wingsFrom?: Hull | null;
  engineFrom?: Hull | null;
}

/** The Christmas hat sits this far up from the ship's middle, on the cockpit (in units, at normal size). */
const HAT_UP = 6;
/** The scarf: how much longer than its picture's size it's drawn, and how far it swings (degrees). */
const SCARF_LONGER = 1.3;
const SCARF_SWING = 7;

/** How big the engine flame is for each look. */
const FLAME_SIZE = [1, 1.12, 1.3, 1.5, 1.6];
/** Where the gun pictures sit, from the ship's center. */
const NOSE_MOUNT_BACK = 10; // this far behind the muzzle
const TAIL_MOUNT_Y = 22;
/** How far a shimmering paint fades toward white, at its brightest (0–1). */
const SHIMMER = 0.55;
/** A Wrench Saw's blade spins this many degrees a second. */
const BLADE_SPIN = 720;
/** The blade picture's teeth stick out past the biting circle: picture size ÷ (radius × 2). */
const BLADE_ART_PER_SIZE = 1.2;
/** On a big preview ship the blade sits on the nose tip, this big compared to in a level. */
const PREVIEW_BLADE = 0.85;
/** Swapped wings: this much of each side of the other ship's picture, drawn a bit bigger and lower so they show. */
const WING_CUT = 0.34;
const WING_SIZE = 1.22;
const WING_DOWN = 7;
/** A swapped engine: this much of the bottom of the other ship's picture, this far below the body. */
const ENGINE_CUT = 0.3;
const ENGINE_DOWN = 9;

/** A piece of another ship: its picture and its paint, and how far below the middle they sit. */
interface KitPart {
  images: Phaser.GameObjects.Image[];
  down: number;
}

export class ShipModel {
  readonly hull: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image | null;
  private flame: Phaser.GameObjects.Image;
  private glow: Phaser.GameObjects.Image | null = null;
  private noseMount: Phaser.GameObjects.Image | null = null;
  private tailMount: Phaser.GameObjects.Image | null = null;
  private blade: Phaser.GameObjects.Image | null = null; // a Wrench Saw's spinning blade
  private saw: SawStats | null = null; // its size and reach at the current power level
  private size: number; // 1 in levels, 2 in the Hangar
  private preview: boolean; // a big ship to look at (Hangar, Paint Shop), not one that flies
  private paint: Phaser.GameObjects.Image | null = null;
  private decals: Phaser.GameObjects.Image[] = [];
  private hat: Phaser.GameObjects.Image | null = null; // December only
  private scarf: Phaser.GameObjects.Image | null = null; // December only
  private kit: KitPart[] = []; // another ship's wings or engine, behind the body
  private shimmer: number | null = null; // the paint color, if it shimmers
  private trail: Phaser.GameObjects.Particles.ParticleEmitter | null = null;
  private flameScale: number;
  private shrunk = 1; // see resize()
  private time = 0;

  constructor(
    private scene: Phaser.Scene,
    x: number,
    y: number,
    private parts: ShipModelParts,
    opts: { depth: number; scale?: number; shadow?: boolean },
  ) {
    const d = opts.depth;
    const size = opts.scale ?? 1;
    this.size = size;
    this.preview = size > 1;
    const key = lookSprite(parts.hull.sprites, parts.look);
    makeGlowTexture(scene);

    this.shadow = opts.shadow === false ? null : addArt(scene, x, y, key).setTintFill(0x000000).setAlpha(0.28).setDepth(d - 2);

    // Looks 3 and 4: a soft glow of energy around the ship
    if (parts.look >= 3) {
      const color = parts.look >= 4 ? 0xffe08a : 0x43edff;
      this.glow = scene.add.image(x, y, 'px-glow').setDepth(d - 1).setBlendMode(Phaser.BlendModes.ADD).setTint(color);
      this.glow.setScale((parts.look >= 4 ? 1.6 : 1.3) * size).setAlpha(0.35);
    }

    // The engine flame hangs from the bottom of the engine, in the Power Core's color
    this.flame = addArt(scene, x, y, 'fx-thruster').setDepth(d - 1).setOrigin(0.5, 0.08).setTint(parts.power.flame);
    this.flameScale = this.flame.scale * FLAME_SIZE[parts.look - 1] * size;
    this.flame.setScale(this.flameScale);

    this.hull = addArt(scene, x, y, key).setDepth(d);
    if (size !== 1) {
      this.hull.setScale(this.hull.scale * size);
      this.shadow?.setScale(this.shadow.scale * size);
    }

    // The paint job and sticker: the ones passed in (the Hangar's preview), or else the playing pilot's own
    const paint = parts.paint ?? wornPaint(activeProfile().loadout);
    const decal = parts.paint ? (parts.decal ?? null) : wornDecal(activeProfile().loadout);

    // The paint is a layer in the paint's color over the hull's enamel.
    // If the hull is already drawn in that color (amber, the starter paint), it needs no layer.
    const mask = paint.color === enamelColor(key) ? null : paintMask(scene, key);
    if (mask) {
      this.paint = scene.add.image(x, y, mask).setDepth(d + 0.1).setTint(paint.color);
      this.paint.setDisplaySize(this.hull.displayWidth, this.hull.displayHeight);
      if (paint.shimmer) this.shimmer = paint.color;
    }

    // Built in the Workshop: another ship's wings and engine, peeking out from behind
    if (parts.wingsFrom) {
      const side = (from: number) => this.addKit(parts.wingsFrom!, paint, { x: from, y: 0, w: WING_CUT, h: 1 }, WING_SIZE, WING_DOWN);
      side(0);
      side(1 - WING_CUT);
    }
    if (parts.engineFrom) this.addKit(parts.engineFrom, paint, { x: 0.18, y: 1 - ENGINE_CUT, w: 0.64, h: ENGINE_CUT }, 1, ENGINE_DOWN);

    // The sticker, on both wings
    if (decal) {
      for (let i = 0; i < 2; i++) {
        const sticker = addArt(scene, x, y, decal.art).setDepth(d + 0.2);
        this.decals.push(sticker.setScale(sticker.scale * size));
      }
    }

    // The guns you bought, bolted on top
    if (parts.nose.mount) this.noseMount = addArt(scene, x, y, parts.nose.mount).setDepth(d + 0.5);
    if (parts.tail?.mount) this.tailMount = addArt(scene, x, y, parts.tail.mount).setDepth(d + 0.5);
    for (const m of [this.noseMount, this.tailMount]) m?.setScale(m.scale * size);

    // December: a bobble hat on the cockpit, and a scarf trailing out behind (under the ship)
    if (isHolidayTime()) {
      this.scarf = addArt(scene, x, y, 'holiday-ship-scarf').setOrigin(0.5, 0).setDepth(d - 0.6);
      this.scarf.setScale(this.scarf.scale * SCARF_LONGER * size);
      this.hat = addArt(scene, x, y, 'holiday-ship-hat').setDepth(d + 0.55);
      this.hat.setScale(this.hat.scale * size);
    }

    // A Wrench Saw: its blade spins in front of the nose (shotSprite is the blade picture)
    if (parts.nose.levels.some((level) => level.saw)) {
      this.blade = addArt(scene, x, y, parts.nose.shotSprite).setDepth(d + 0.6);
      this.setNoseLevel(parts.noseLevel ?? 1);
    }

    // Looks 3 and 4: sparkles streaming from the engine
    // (A swapped engine shows off its own trail at any look.)
    const engine = parts.engineFrom ?? parts.hull;
    if ((parts.look >= 3 || parts.engineFrom) && FANCY_FX) {
      this.trail = scene.add.particles(0, 0, trailTexture(scene, engine.id), {
        speedY: { min: 120, max: 200 },
        speedX: { min: -20, max: 20 },
        scale: { start: (trailTint(engine.id) ? 0.5 : 0.18) * size, end: 0 },
        alpha: { start: 0.8, end: 0 },
        lifespan: parts.look >= 4 ? 500 : 350,
        frequency: (parts.look >= 4 ? 25 : 45) * (trailTint(engine.id) ? 1.8 : 1),
        rotate: { min: -25, max: 25 },
        tint: trailTint(engine.id) ?? [parts.power.flame, 0xffffff],
        blendMode: trailTint(engine.id) ? 'NORMAL' : 'ADD',
      });
      this.trail.setDepth(d - 1.5);
    }
    this.setPosition(x, y);
  }

  get x(): number {
    return this.hull.x;
  }
  get y(): number {
    return this.hull.y;
  }

  setPosition(x: number, y: number): void {
    const s = this.hullSize(); // pieces sit further apart when the ship is drawn bigger
    const { muzzle, thruster } = this.parts.hull;
    this.hull.setPosition(x, y);
    this.shadow?.setPosition(x + 14 * s, y + 20 * s);
    this.glow?.setPosition(x, y);
    const engineDown = this.parts.engineFrom ? ENGINE_DOWN * 0.7 : 0;
    this.flame.setPosition(x + thruster.x * s, y + (thruster.y + engineDown) * s);
    for (const k of this.kit) for (const image of k.images) image.setPosition(x, y + k.down * s);
    this.noseMount?.setPosition(x + muzzle.x * s, y + (muzzle.y + NOSE_MOUNT_BACK) * s);
    if (this.blade && this.saw) {
      const reach = this.preview ? 0 : this.saw.reach; // a preview's blade sits on the nose tip
      this.blade.setPosition(x + muzzle.x * s, y + (muzzle.y - reach) * s);
    }
    this.tailMount?.setPosition(x, y + TAIL_MOUNT_Y * s);
    this.hat?.setPosition(x, y - HAT_UP * s);
    this.scarf?.setPosition(x, y - HAT_UP * s);
    this.paint?.setPosition(x, y);
    const spot = this.parts.hull.decalSpot;
    this.decals.forEach((sticker, i) => sticker.setPosition(x + (i === 0 ? -spot.x : spot.x) * s, y + spot.y * s));
    this.trail?.setPosition(x + thruster.x * s, y + (thruster.y + 14) * s);
  }

  /**
   * The Nose Cannon's power level changed (a power-up). A Wrench Saw's blade
   * grows to the new size and reach. Other cannons look the same at every level.
   */
  setNoseLevel(level: number): void {
    if (!this.blade) return;
    const saw = this.parts.nose.levels[level - 1]?.saw ?? null;
    if (saw === this.saw) return;
    this.saw = saw;
    this.blade.setVisible(saw !== null);
    if (!saw) return;
    const across = saw.radius * 2 * BLADE_ART_PER_SIZE * (this.preview ? PREVIEW_BLADE : this.size);
    this.blade.setScale(across / this.blade.width);
    this.setPosition(this.x, this.y);
  }

  /** Makes the whole ship bigger or smaller: 1 is normal size (a Split makes it 0.7). */
  resize(size: number): void {
    const k = size / this.shrunk;
    if (k === 1) return;
    this.shrunk = size;
    this.size *= k;
    this.flameScale *= k;
    for (const part of [this.hull, this.paint, ...this.kitImages, ...this.decals, this.shadow, this.glow, this.noseMount, this.tailMount, this.blade, this.hat, this.scarf]) part?.setScale(part.scaleX * k, part.scaleY * k);
    this.setPosition(this.x, this.y);
  }

  /** Flame flicker and glow pulse (and the saw spinning). Call every frame. */
  update(dt: number): void {
    this.time += dt;
    this.blade?.setAngle(this.blade.angle + BLADE_SPIN * dt);
    this.scarf?.setAngle(Math.sin(this.time * 7) * SCARF_SWING); // flapping in the wind
    this.flame.setScale(this.flameScale, this.flameScale * (0.75 + Math.random() * 0.5));
    if (this.glow) this.glow.setAlpha(0.28 + Math.sin(this.time * 4) * 0.1);
    const base = this.shimmer;
    if (this.paint && base !== null) {
      // Shimmering paint fades toward white and back, slowly: each of red, green
      // and blue moves part of the way to 255 (full brightness)
      const k = ((Math.sin(this.time * 2.5) + 1) / 2) * SHIMMER;
      const toWhite = (shift: number) => {
        const c = (base >> shift) & 255;
        return Math.round(c + (255 - c) * k) << shift;
      };
      const color = toWhite(16) | toWhite(8) | toWhite(0);
      this.paint.setTint(color);
      for (const k of this.kit) k.images[1]?.setTint(color);
    }
  }

  /** See-through while flashing after a hit. */
  setAlpha(a: number): void {
    for (const part of [this.hull, this.paint, ...this.kitImages, ...this.decals, this.noseMount, this.tailMount, this.blade, this.hat, this.scarf]) part?.setAlpha(a);
  }

  /** A quick bright flash, for power-ups. */
  flash(): void {
    if (!this.glow) {
      makeGlowTexture(this.scene);
      this.glow = this.scene.add.image(this.x, this.y, 'px-glow').setDepth(this.hull.depth - 1).setBlendMode(Phaser.BlendModes.ADD);
      this.glow.setAlpha(0);
    }
    this.scene.tweens.add({ targets: this.glow, alpha: { from: 0.9, to: 0.3 }, duration: 500 });
  }

  setVisible(on: boolean): void {
    for (const part of [this.hull, this.paint, ...this.kitImages, ...this.decals, this.shadow, this.flame, this.glow, this.noseMount, this.tailMount, this.hat, this.scarf]) part?.setVisible(on);
    this.blade?.setVisible(on && this.saw !== null);
    if (this.trail) this.trail.emitting = on;
  }

  destroy(): void {
    for (const part of [this.hull, this.paint, ...this.kitImages, ...this.decals, this.shadow, this.flame, this.glow, this.noseMount, this.tailMount, this.blade, this.trail, this.hat, this.scarf]) part?.destroy();
  }

  // --- Pieces of other ships ----------------------------------------------------------

  private get kitImages(): Phaser.GameObjects.Image[] {
    return this.kit.flatMap((k) => k.images);
  }

  /** Part of another ship's picture (`cut` is in shares of it, 0 to 1), and the same part of its paint, behind the body. */
  private addKit(from: Hull, paint: Paint, cut: { x: number; y: number; w: number; h: number }, bigger: number, down: number): void {
    const key = lookSprite(from.sprites, this.parts.look);
    const depth = this.hull.depth - 0.3;
    const image = addArt(this.scene, this.hull.x, this.hull.y, key).setDepth(depth);
    const across = this.hull.displayWidth * bigger;
    const mask = paint.color === enamelColor(key) ? null : paintMask(this.scene, key);
    const images = [image];
    if (mask) images.push(this.scene.add.image(image.x, image.y, mask).setDepth(depth + 0.1).setTint(paint.color));
    for (const part of images) {
      part.setDisplaySize(across, across).setCrop(cut.x * part.width, cut.y * part.height, cut.w * part.width, cut.h * part.height);
    }
    this.kit.push({ images, down });
  }

  /** How much bigger than normal this model is drawn (the Hangar shows it big). */
  private hullSize(): number {
    return this.hull.displayWidth / 96;
  }
}
