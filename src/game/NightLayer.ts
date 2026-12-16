/**
 * THE NIGHT: a see-through dark layer, with lights cut out of it.
 * The rules (how dark, how far each light reaches) are in src/systems/light.ts.
 *
 * How it works (fancy graphics): there's a small picture the size of the
 * screen divided by SHRINK. Every frame it's filled with night blue, then
 * each light's soft shape is RUBBED OUT of it, like an eraser. Stretched back
 * over the screen, the holes look like soft light. Because the picture is
 * tiny, it's quick to draw, and the blur comes for free.
 *
 * Where it sits: above the ground, robots and bosses, but BELOW your shots,
 * the pickups and robot bullets. So the things you must see always glow.
 *
 * Fast graphics: no rubbing out. The dark only lies over the GROUND (under
 * the robots), and the headlight and lanterns are simple see-through glows.
 */
import Phaser from 'phaser';
import { FANCY_FX, GAME_H, GAME_W } from '../config/display';
import type { Scenery } from '../data/types';
import { FLASH_SECS, HEADLIGHT, LANTERN_GLINT, LANTERN_GLOW, ROBOT_GLOW, SHIP_GLOW, darknessNow, flashLeft } from '../systems/light';
import { gloomy } from '../systems/blackout';
import type { Point } from '../systems/motion';

/** Above robots (10) and bosses (12, and their parts), below your shots (15). */
const DARK_DEPTH = 13.5;
/** Fast graphics: over the ground and props, under the robots. */
const FAST_DARK_DEPTH = 8;
const NIGHT_BLUE = 0x101638;
/** The dark picture is this many times smaller than the screen. */
const SHRINK = 4;
/** It reaches a little past the edges, so a camera shake never shows a gap. */
const EDGE = 48;

const LAMP = 0xffe6b0; // the headlight's warm white
const FLAME = 0xffb050; // lantern light

/** An open drawer takes away this share of the dark. */
const DRAWER_LIGHT = 0.75;
/** The last sunrise takes this many seconds. */
const SUNRISE_SECS = 2.5;

/** What the night needs to know about a robot (or a lantern). */
export interface NightRobot extends Point {
  kind: { hitRadius: number; lantern?: string };
  lit?: boolean;
}

/** A round light that isn't a ship or a robot (a Glow-Bug). */
interface Lamp extends Point {
  radius: number;
}

export class NightLayer {
  private readonly depth = FANCY_FX ? DARK_DEPTH : FAST_DARK_DEPTH;
  private dark: Phaser.GameObjects.RenderTexture | Phaser.GameObjects.Rectangle;
  private erasers: Phaser.GameObjects.Image[] = []; // light shapes to rub out (never shown themselves)
  private used = 0;
  private beams: Phaser.GameObjects.Image[] = []; // the warm color in each headlight
  private glows: Phaser.GameObjects.Image[] = []; // the warm color around each lit lantern
  private flashes: { x: number; y: number; size: number; age: number }[] = [];
  private sinceBurst = Infinity;
  private time = 0;
  /** 0 = the level's own night, 1 = somebody switched the lights off (src/systems/blackout.ts). */
  gloom = 0;
  /** 1 = somebody opened the drawer, and light is pouring in (the Dark Drawer). */
  daylight = 0;
  private morning: number | null = null; // the sun is coming up: 0 = still night, 1 = day, for good
  /** How far the headlights shine, next to the usual 1 (the Night Run: src/systems/nightRun.ts). */
  reach = 1;

  constructor(
    private scene: Phaser.Scene,
    private night: NonNullable<Scenery['night']>,
  ) {
    makeLightTextures(scene);
    const color = night.color ?? NIGHT_BLUE;
    if (FANCY_FX) {
      const rt = scene.add.renderTexture(-EDGE, -EDGE, Math.ceil((GAME_W + EDGE * 2) / SHRINK), Math.ceil((GAME_H + EDGE * 2) / SHRINK));
      this.dark = rt.setOrigin(0).setScale(SHRINK);
      rt.texture.setFilter(Phaser.Textures.FilterMode.LINEAR); // smooth, not blocky
    } else {
      this.dark = scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W + EDGE * 2, GAME_H + EDGE * 2, color);
    }
    this.dark.setDepth(this.depth).setAlpha(darknessNow(night.dark, this.sinceBurst));
  }

  /** Every frame: where the ships, robots and lanterns are now. */
  update(dt: number, ships: Point[], robots: NightRobot[], lamps: Lamp[] = []): void {
    this.time += dt;
    this.sinceBurst += dt;
    for (const f of this.flashes) f.age += dt;
    this.flashes = this.flashes.filter((f) => f.age < FLASH_SECS);
    if (this.morning !== null) this.morning = Math.min(1, this.morning + dt / SUNRISE_SECS);
    this.dark.setAlpha(darknessNow(gloomy(this.night.dark, this.gloom) * (1 - DRAWER_LIGHT * this.daylight) * (1 - (this.morning ?? 0)), this.sinceBurst));
    if (this.dark instanceof Phaser.GameObjects.RenderTexture) this.cutLights(this.dark, ships, robots, lamps);
    this.colorLights(ships, robots);
  }

  /** A robot burst here: a blink of light. `size` is about how big it was. */
  flash(x: number, y: number, size: number): void {
    if (this.flashes.length < 12) this.flashes.push({ x, y, size, age: 0 });
  }

  /** The sun comes up (the true ending), and this time it stays up. */
  sunrise(): void {
    this.morning ??= 0;
  }

  /** A Spark Burst: daylight for a moment. */
  sparkBurst(): void {
    this.sinceBurst = 0;
  }

  // --- Cutting the light out of the dark ------------------------------------------------

  private cutLights(rt: Phaser.GameObjects.RenderTexture, ships: Point[], robots: NightRobot[], lamps: Lamp[]): void {
    this.used = 0;
    for (const ship of ships) {
      this.eraser('px-headlight', ship.x, ship.y, 1).setOrigin(0.5, 1).setDisplaySize((beamWidth() * this.reach) / SHRINK, (HEADLIGHT.reach * this.reach) / SHRINK);
      this.round(ship.x, ship.y, SHIP_GLOW * this.reach, 1);
    }
    for (const r of robots) {
      if (r.kind.lantern) this.round(r.x, r.y, r.lit ? LANTERN_GLOW * this.flicker(r.x) : r.kind.hitRadius * 2, r.lit ? 1 : LANTERN_GLINT);
      else this.round(r.x, r.y, r.kind.hitRadius * ROBOT_GLOW.size, ROBOT_GLOW.strength);
    }
    for (const lamp of lamps) this.round(lamp.x, lamp.y, lamp.radius, 0.9);
    for (const f of this.flashes) this.round(f.x, f.y, f.size * 1.8, flashLeft(f.age));
    rt.clear();
    rt.fill(this.night.color ?? NIGHT_BLUE, 1);
    rt.erase(this.erasers.slice(0, this.used));
  }

  /** A soft round light. */
  private round(x: number, y: number, radius: number, strength: number): void {
    this.eraser('px-light', x, y, strength).setOrigin(0.5).setDisplaySize((radius * 2) / SHRINK, (radius * 2) / SHRINK);
  }

  /** The next eraser from the pool, placed on the small dark picture. */
  private eraser(key: string, x: number, y: number, strength: number): Phaser.GameObjects.Image {
    let e = this.erasers[this.used];
    if (!e) {
      e = this.scene.make.image({ key, add: false });
      this.erasers.push(e);
    }
    this.used++;
    return e.setTexture(key).setPosition((x + EDGE) / SHRINK, (y + EDGE) / SHRINK).setAlpha(strength);
  }

  // --- Warm color in the light ------------------------------------------------------------

  private colorLights(ships: Point[], robots: NightRobot[]): void {
    const day = Math.min(1, this.dark.alpha / Math.max(0.01, this.night.dark)); // the warm color fades out in daylight
    ships.forEach((ship, i) => {
      const beam = (this.beams[i] ??= this.scene.add.image(0, 0, 'px-headlight').setOrigin(0.5, 1).setTint(LAMP).setBlendMode(Phaser.BlendModes.ADD));
      beam.setVisible(true).setDepth(this.depth + 0.1).setPosition(ship.x, ship.y).setDisplaySize(beamWidth() * this.reach, HEADLIGHT.reach * this.reach).setAlpha((FANCY_FX ? 0.15 : 0.3) * day);
    });
    for (let i = ships.length; i < this.beams.length; i++) this.beams[i].setVisible(false);

    let n = 0;
    for (const r of robots) {
      if (!r.lit) continue;
      const glow = (this.glows[n++] ??= this.scene.add.image(0, 0, 'px-light').setTint(FLAME).setBlendMode(Phaser.BlendModes.ADD));
      const size = LANTERN_GLOW * 2 * this.flicker(r.x);
      glow.setVisible(true).setDepth(this.depth + 0.1).setPosition(r.x, r.y).setDisplaySize(size, size).setAlpha((FANCY_FX ? 0.34 : 0.5) * day);
    }
    for (let i = n; i < this.glows.length; i++) this.glows[i].setVisible(false);
  }

  /** Lantern light sways a tiny bit, each lantern in its own time. */
  private flicker(seed: number): number {
    return 1 + Math.sin(this.time * 5 + seed) * 0.03;
  }
}

/** How wide the headlight picture is drawn: the beam's far end, plus its soft edges. */
const beamWidth = () => HEADLIGHT.endHalf * 2 * BEAM_SOFT;
/** The beam's picture is this much wider than the beam, to leave room for soft edges. */
const BEAM_SOFT = 1.35;

/** Smooth step: 0 below `from`, 1 above `to`, and a soft S-curve in between. */
function smooth(from: number, to: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/** Draws the two light shapes once, dot by dot: a round light, and the headlight's beam. */
function makeLightTextures(scene: Phaser.Scene): void {
  if (!scene.textures.exists('px-light')) {
    dots(scene, 'px-light', 128, 128, (x, y) => 1 - smooth(0.12, 1, Math.hypot(x - 0.5, y - 0.5) * 2));
  }
  if (!scene.textures.exists('px-headlight')) {
    dots(scene, 'px-headlight', 128, 256, (x, y) => {
      const far = 1 - y; // 0 at the ship (the bottom), 1 at the far end
      const half = (HEADLIGHT.startHalf + (HEADLIGHT.endHalf - HEADLIGHT.startHalf) * far) / (HEADLIGHT.endHalf * 2 * BEAM_SOFT);
      const across = Math.abs(x - 0.5) / half; // 1 at the beam's edge
      return (1 - smooth(0.55, 1.3, across)) * (1 - smooth(0.35, 1, far)) * 0.95;
    });
  }
}

/** A white picture whose see-through-ness is worked out for every dot. `x` and `y` go from 0 to 1. */
function dots(scene: Phaser.Scene, key: string, w: number, h: number, alpha: (x: number, y: number) => number): void {
  const canvas = scene.textures.createCanvas(key, w, h)!;
  const ctx = canvas.getContext();
  const data = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      data.data[i] = data.data[i + 1] = data.data[i + 2] = 255;
      data.data[i + 3] = Math.round(alpha((x + 0.5) / w, (y + 0.5) / h) * 255);
    }
  }
  ctx.putImageData(data, 0, 0);
  canvas.refresh();
}
