/**
 * GOLD PLATE: turns the bare metal in a picture to gold.
 *
 * Evolved cannons and mastered ships have their own pictures. Until the
 * designer has drawn one, the game takes the old picture and gold-plates it:
 *   - grey, white and cream dots → gold (as light or dark as they were)
 *   - ink lines, and anything with a real color → left alone
 * So a ship's paint and a shot's cyan rim stay just as they were.
 * src/game/art.ts does the drawing. No Phaser here, so tests/evolution.test.ts can check it.
 */
import { toHsv } from './paintMask';

/** Darker than this is ink. */
const INK_VALUE = 0.24;
/** Weaker color than this is bare metal; stronger than METAL_NONE is a real color. */
const METAL_FULL = 0.2;
const METAL_NONE = 0.38;

/** Gold from dark to light, by how bright the dot was. */
const GOLD: [number, [number, number, number]][] = [
  [0.24, [104, 66, 22]],
  [0.5, [186, 126, 34]],
  [0.75, [240, 182, 58]],
  [1, [255, 236, 160]],
];

/** The gold for a dot this bright (0 to 1). */
export function goldFor(value: number): [number, number, number] {
  const at = Math.max(1, GOLD.findIndex(([v]) => v >= value));
  const [[v0, a], [v1, b]] = [GOLD[at - 1], GOLD[at]];
  const k = Math.min(1, Math.max(0, (value - v0) / (v1 - v0)));
  return [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * k)) as [number, number, number];
}

/** Gold-plates RGBA pixels (4 numbers a dot, like a canvas gives), in place. */
export function goldPlate(pixels: Uint8ClampedArray): void {
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] === 0) continue;
    const { s, v } = toHsv(pixels[i], pixels[i + 1], pixels[i + 2]);
    if (v < INK_VALUE || s >= METAL_NONE) continue;
    const metal = Math.min(1, (METAL_NONE - s) / (METAL_NONE - METAL_FULL));
    const gold = goldFor(v);
    for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(pixels[i + c] + (gold[c] - pixels[i + c]) * metal);
  }
}
