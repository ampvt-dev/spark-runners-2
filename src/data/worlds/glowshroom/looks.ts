/**
 * GLOWSHROOM BOG LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the lane   → mossy mud with a plank path and little puddles
 *   the water  → slow ripples and duckweed
 *   the disco  → a checkerboard of mushroom tiles
 *   plus the glowshrooms you light, the Moth Drones, Puffcaps, Mothilda and King Croak
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, darken, lighten, mottle, seeded, turnedRect, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const MOSS = 0x4f7a3a;
const CREAM = 0xf6ead0;
const PLUM = 0x6a4a7a;
const CORAL = 0xd8705a;

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const lane: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 70, 46);
  // Moss along both sides
  for (let i = 0; i < 60; i++) {
    const side = i % 2;
    const x = side ? w - rand() * w * 0.22 : rand() * w * 0.22;
    const r = 14 + rand() * 34;
    const y = rand() * h;
    wrapY(h, y, r, (yy) => g.fillStyle(rand() > 0.5 ? MOSS : darken(MOSS, 12), 0.5).fillEllipse(x, yy, r * 2, r * 1.3));
  }
  // A plank path winding down the middle
  const planks = 36;
  for (let i = 0; i < planks; i++) {
    const y = (i + 0.5) * (h / planks);
    const x = w / 2 + wave(h, y, 40, 1, 0.6);
    const pts = turnedRect(x, y, w * 0.3 + rand() * 18, h / planks - 7, (rand() - 0.5) * 0.06);
    g.fillStyle(darken(0x5a4a3a, 6 + rand() * 8), 0.75).fillPoints(pts, true);
  }
  // Puddles with a bit of moon in them
  for (let i = 0; i < 9; i++) {
    const x = i % 2 ? w * (0.74 + rand() * 0.2) : w * (0.06 + rand() * 0.2);
    const y = rand() * h;
    const r = 20 + rand() * 22;
    wrapY(h, y, r, (yy) => {
      g.fillStyle(0x1b3440, 0.9).fillEllipse(x, yy, r * 2.2, r * 1.2);
      g.fillStyle(0xbfd8e8, 0.35).fillEllipse(x - r * 0.4, yy - r * 0.18, r * 0.6, r * 0.16);
    });
  }
};

const water: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 50, 70);
  // Slow ripples
  for (let i = 0; i < 26; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 24 + rand() * 60;
    wrapY(h, y, r, (yy) => g.lineStyle(2, lighten(color, 14), 0.4).strokeEllipse(x, yy, r * 2, r * 0.7));
  }
  // Duckweed and drowned leaves near the edges
  for (let i = 0; i < 90; i++) {
    const x = i % 2 ? w - rand() * w * 0.24 : rand() * w * 0.24;
    const y = rand() * h;
    const r = 3 + rand() * 7;
    wrapY(h, y, r, (yy) => g.fillStyle(rand() > 0.3 ? MOSS : 0x7a6a3a, 0.75).fillCircle(x, yy, r));
  }
};

const danceFloor: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  const size = w / 6;
  const rows = 8; // a multiple of 4, so the pattern of colors repeats cleanly
  const rowH = h / rows;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < 6; col++) {
      const tile = [0x3f3560, 0x24505a, 0x3a5638, 0x4a3458][(row + col * 2) % 4];
      g.fillStyle(tile).fillRoundedRect(col * size + 4, row * rowH + 4, size - 8, rowH - 8, 30);
      g.fillStyle(lighten(tile, 8), 0.6).fillEllipse(col * size + size * (0.35 + rand() * 0.1), row * rowH + rowH * 0.32, size * 0.4, rowH * 0.2);
    }
  }
};

/** Big leaves and roots leaning in from both sides. The middle stays empty, so you can see the ground. */
const swampEdges: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (let i = 0; i < 26; i++) {
    const side = i % 2 ? 1 : -1;
    const y = (i / 26) * h;
    const reach = w * (0.06 + rand() * 0.1);
    const tall = 34 + rand() * 40;
    const x = side < 0 ? 0 : w;
    const tone = [color, darken(color, 8), lighten(color, 6)][i % 3];
    wrapY(h, y, tall + reach, (yy) => {
      const leaf = [v(x, yy - tall * 0.6), v(x - side * reach * 0.7, yy - tall * 0.2), v(x - side * reach, yy + tall * 0.5), v(x - side * reach * 0.4, yy + tall * 0.5), v(x, yy + tall * 0.7)];
      shape(g, leaf, tone, ink * 0.5);
      g.lineStyle(ink * 0.4, lighten(tone, 14), 0.7).lineBetween(x, yy, x - side * reach * 0.8, yy + tall * 0.34);
    });
  }
};

// --- The glowshrooms you light ------------------------------------------------------------

/** One big mushroom cap from above. Both pictures use this, so they line up exactly. */
function glowshroom(g: G, w: number, h: number, ink: number, cap: number, spots: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.56, w * 0.84, h * 0.78);
  g.fillStyle(darken(cap, 14)).fillCircle(c, c, w * 0.4);
  g.fillStyle(cap).fillCircle(c - w * 0.02, c - w * 0.03, w * 0.36);
  g.fillStyle(middle).fillCircle(c - w * 0.03, c - w * 0.04, w * 0.14);
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05 + 0.3;
    g.fillStyle(spots).fillCircle(c + Math.cos(a) * w * 0.26, c + Math.sin(a) * w * 0.26, w * (i % 2 ? 0.05 : 0.07));
  }
  g.lineStyle(ink, INK).strokeCircle(c, c, w * 0.4);
}

// --- Robots -------------------------------------------------------------------------------

/** A moth from above, flying DOWN. Mothilda is the same moth, only bigger and fancier. */
function moth(g: G, w: number, h: number, ink: number, wing: number, trim: number): void {
  const p = (pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));
  for (const side of [1, -1]) {
    const m = (pts: [number, number][]) => p(pts.map(([x, y]) => [0.5 + (x - 0.5) * side, y]));
    shape(g, m([[0.55, 0.34], [0.72, 0.1], [0.9, 0.14], [0.86, 0.34], [0.66, 0.44]]), darken(wing, 10), ink); // back wing
    shape(g, m([[0.55, 0.42], [0.84, 0.34], [0.98, 0.5], [0.94, 0.72], [0.76, 0.76], [0.56, 0.62]]), wing, ink); // front wing
    g.fillStyle(trim).fillCircle(w * (0.5 + 0.3 * side), h * 0.55, w * 0.085);
    g.fillStyle(INK).fillCircle(w * (0.5 + 0.3 * side), h * 0.55, w * 0.04);
    g.lineStyle(ink * 1.2, INK).lineBetween(w * (0.5 + 0.06 * side), h * 0.8, w * (0.5 + 0.2 * side), h * 0.95); // antenna
    g.fillStyle(trim).fillCircle(w * (0.5 + 0.2 * side), h * 0.95, w * 0.028);
  }
  g.fillStyle(PALETTE.nullGunmetal).fillEllipse(w * 0.5, h * 0.46, w * 0.15, h * 0.5);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.46, w * 0.15, h * 0.5);
  litBall(g, w * 0.5, h * 0.7, w * 0.12, ink, PALETTE.nullGunmetalLight);
  ringEye(g, w * 0.5, h * 0.72, w * 0.07);
}

/** A mushroom robot from above: a round cap with bolts round the rim and an eye peeping out at the front. */
function capBot(g: G, w: number, h: number, ink: number, cap: number, spots: number): void {
  litBall(g, w * 0.5, h * 0.47, w * 0.42, ink, cap);
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.2;
    const r = i % 2 ? 0.14 : 0.28;
    g.fillStyle(spots).fillCircle(w * (0.5 + Math.cos(a) * r), h * (0.47 + Math.sin(a) * r), w * (i % 3 ? 0.045 : 0.065));
  }
  litBall(g, w * 0.5, h * 0.82, w * 0.13, ink, PALETTE.nullGunmetal);
  ringEye(g, w * 0.5, h * 0.83, w * 0.08);
}

/** King Croak from above: big feet, a crown, and a jar of glow-bugs for a belly. */
function kingCroak(g: G, w: number, h: number, ink: number, mood: 'calm' | 'open' | 'cracked'): void {
  const green = 0x5f7f52;
  const p = (pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));
  for (const side of [1, -1]) {
    const m = (pts: [number, number][]) => p(pts.map(([x, y]) => [0.5 + (x - 0.5) * side, y]));
    shape(g, m([[0.72, 0.5], [0.9, 0.42], [0.99, 0.6], [0.9, 0.66], [0.94, 0.8], [0.82, 0.76], [0.76, 0.88], [0.7, 0.7]]), darken(green, 8), ink); // webbed foot
  }
  g.fillStyle(green).fillEllipse(w * 0.5, h * 0.48, w * 0.68, h * 0.72);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.48, w * 0.68, h * 0.72);
  // The belly jar, full of glow-bugs
  const rand = seeded('croak-jar');
  g.fillStyle(0x24463c).fillCircle(w * 0.5, h * 0.6, w * 0.2);
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const r = rand() * 0.16;
    g.fillStyle(0xd6ff8a).fillCircle(w * (0.5 + Math.cos(a) * r), h * (0.6 + Math.sin(a) * r), w * 0.012);
  }
  g.lineStyle(ink * 1.6, 0xd9efe6, 0.9).strokeCircle(w * 0.5, h * 0.6, w * 0.2);
  g.lineStyle(ink, INK).strokeCircle(w * 0.5, h * 0.6, w * 0.212);
  if (mood === 'cracked') g.lineStyle(ink, 0xffffff, 0.9).strokePoints(p([[0.38, 0.5], [0.46, 0.58], [0.42, 0.64], [0.54, 0.74]]), false);
  // Eyes and crown
  for (const side of [1, -1]) litBall(g, w * (0.5 + 0.2 * side), h * 0.24, w * 0.08, ink, lighten(green, 10));
  ringEye(g, w * 0.5, h * 0.3, w * 0.085);
  if (mood !== 'calm') g.fillStyle(INK).fillEllipse(w * 0.5, h * 0.42, w * 0.26, h * 0.05);
  const tilt = mood === 'cracked' ? 0.06 : 0;
  shape(g, p([[0.38 + tilt, 0.19], [0.36 + tilt, 0.05], [0.43 + tilt, 0.12], [0.5 + tilt, 0.03], [0.57 + tilt, 0.12], [0.64 + tilt, 0.05], [0.62 + tilt, 0.19]]), 0xf2c230, ink);
}

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x5a7a4a, trim: 0x6a5a44, junk: [0x6a5a44, 0x66557f, 0x7a9a6a, 0x9a8f80] };

/** Blobs of moss on the robots' walls. */
const mossy: Touch = (g, w, h, _ink, rand) => {
  for (let i = 0; i < 6; i++) g.fillStyle(MOSS, 0.9).fillCircle(w * (0.16 + rand() * 0.68), h * (0.12 + rand() * 0.2), w * (0.03 + rand() * 0.04));
};

export const GLOWSHROOM_LOOKS: Record<string, Drawer> = {
  ...groundLooks('glowshroom', { heap: 'soggy-crate', turret: 'snapper', base: 'stump-fort' }, COLORS, { turret: mossy, base: mossy, barrels: 1 }),
  'bg-glowshroom-lane-far': lane,
  'bg-glowshroom-water-far': water,
  'bg-glowshroom-disco-far': danceFloor,
  'bg-glowshroom-mid': swampEdges,
  'ground-glowshroom-lantern': (g, w, h, ink) => glowshroom(g, w, h, ink, 0x3a5a6a, 0x6f8fa0, 0x47697a),
  'ground-glowshroom-lantern-lit': (g, w, h, ink) => glowshroom(g, w, h, ink, 0x8fe36b, 0xfff0a0, 0xd6ffb0),
  'enemy-glowshroom-moth': (g, w, h, ink) => moth(g, w, h, ink, 0xb9a6d0, CREAM),
  'miniboss-glowshroom-mothilda': (g, w, h, ink) => moth(g, w, h, ink, PLUM, 0xe0b24a),
  'enemy-glowshroom-puffcap': (g, w, h, ink) => capBot(g, w, h, ink, CREAM, PLUM),
  'enemy-glowshroom-bigcap': (g, w, h, ink) => capBot(g, w, h, ink, CORAL, CREAM),
  'boss-glowshroom-king-croak': (g, w, h, ink) => kingCroak(g, w, h, ink, 'calm'),
  'boss-glowshroom-king-croak-attack': (g, w, h, ink) => kingCroak(g, w, h, ink, 'open'),
  'boss-glowshroom-king-croak-damaged': (g, w, h, ink) => kingCroak(g, w, h, ink, 'cracked'),
};
