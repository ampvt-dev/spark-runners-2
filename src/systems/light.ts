/**
 * LIGHT AND DARK: the rules for flying at night.
 *
 * A level is a night level when its scenery has a `night` (see Scenery in
 * src/data/types.ts). Then a see-through dark layer lies over the ground and
 * the robots, and light cuts holes in it:
 *  - your ship's HEADLIGHT: a long beam up the screen, and a soft glow around the ship,
 *  - every LANTERN you've lit (shoot it and it lights up for good),
 *  - robots bursting, for a blink, and a Spark Burst lights up the whole sky.
 *
 * Two promises, so the dark never cheats:
 *  - It's MOONLIT, never pitch black: no scenery may be darker than DARKEST.
 *  - Robot bullets, your shots and pickups are drawn ON TOP of the dark, so
 *    they always glow. Every robot's eye glows a little too.
 *
 * The drawing is in src/game/NightLayer.ts. No Phaser here, so
 * tests/light.test.ts can check every rule.
 */
import type { GroundSpot, GroundTarget } from '../data/types';
import type { Point } from './motion';

/** The darkest a night may ever be (0 = day, 1 = pitch black). */
export const DARKEST = 0.65;

/** The soft round glow around your ship, in game units. */
export const SHIP_GLOW = 150;
/** The headlight's beam: how far up the screen it reaches, and how wide it gets at the far end. */
export const HEADLIGHT = { reach: 640, startHalf: 30, endHalf: 170 };
/** How far a lit lantern's light reaches. */
export const LANTERN_GLOW = 215;
/** An unlit lantern glints this much, so you can find it in the dark (0–1). */
export const LANTERN_GLINT = 0.35;
/** A robot's eye lights this many times its own size, this brightly. */
export const ROBOT_GLOW = { size: 2.4, strength: 0.55 };
/** A bursting robot lights up the dark for this many seconds. */
export const FLASH_SECS = 0.4;
/** A Spark Burst turns night into day for this many seconds, then the dark comes back. */
export const SPARK_DAY_SECS = 1.6;

/** Extra scrap for lighting every lantern in a level. */
export const ALL_LANTERNS_BONUS = 75;

/** One round light in the dark. `strength` 1 clears the dark completely in the middle. */
export interface Light {
  x: number;
  y: number;
  radius: number;
  strength: number;
}

/** How wide the headlight's beam is (half its width), `ahead` units in front of the ship. 0 = out of reach. */
export function beamHalfWidth(ahead: number): number {
  if (ahead < 0 || ahead > HEADLIGHT.reach) return 0;
  return HEADLIGHT.startHalf + (HEADLIGHT.endHalf - HEADLIGHT.startHalf) * (ahead / HEADLIGHT.reach);
}

/** Is this spot in the headlight's beam? (The beam points up the screen, from the ship.) */
export function inHeadlight(ship: Point, spot: Point): boolean {
  const half = beamHalfWidth(ship.y - spot.y);
  return half > 0 && Math.abs(spot.x - ship.x) <= half;
}

/** How much of the light's strength reaches this spot: all of it in the middle, fading to nothing at the edge. */
export function lightAt(light: Light, spot: Point): number {
  const away = Math.hypot(spot.x - light.x, spot.y - light.y);
  return light.strength * Math.max(0, 1 - away / light.radius);
}

/**
 * How dark the night is right now. Normally that's the scenery's own darkness.
 * Just after a Spark Burst it's daylight, and then the dark creeps back in.
 * `sinceBurst` = seconds since the last Spark Burst.
 */
export function darknessNow(dark: number, sinceBurst: number): number {
  const night = Math.min(dark, DARKEST);
  const back = Math.min(1, Math.max(0, sinceBurst / SPARK_DAY_SECS));
  return night * back * back; // slow at first, so the daylight lasts a moment
}

/** How bright a burst's flash still is, `age` seconds after it: 1 down to 0. */
export function flashLeft(age: number): number {
  return Math.max(0, 1 - age / FLASH_SECS);
}

/** How many lanterns a level has. */
export function countLanterns(ground: GroundSpot[] | undefined, targets: GroundTarget[]): number {
  const lanterns = new Set(targets.filter((t) => t.kind === 'lantern').map((t) => t.id));
  return (ground ?? []).filter((spot) => lanterns.has(spot.target)).length;
}

/** The bonus for lanterns at the end of a level: only if you lit every one. */
export function lanternBonus(lit: number, total: number): number {
  return total > 0 && lit >= total ? ALL_LANTERNS_BONUS : 0;
}
