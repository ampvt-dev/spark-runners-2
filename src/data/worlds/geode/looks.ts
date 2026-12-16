/**
 * THE GEODE MINES' LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the shaft  → rock with cracks and little crystals
 *   the rails  → seven tracks side by side
 *   the cavern → dark rock and a still lake
 *   the deep   → big flat crystal facets
 *   the seam   → rock with socks in it
 *   plus the crystal pillars, the mine cart, the robots and the bosses
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, crack, darken, lighten, mottle, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const VIOLET = 0xb48cff;
const TEAL = 0x4ab8b0;
const CORAL = 0xe0705a;
const GOLD = 0xe8b040;
const BRASS = 0xc9913f;
const CREAM = 0xf4ecd8;
const STEEL = 0xb8c0cc;
const WOOD = 0x8a6a4a;
const PLUM = 0x6a4a80;
const ROCK = 0x8a7a9a;
const YELLOW = 0xf2c840;
const METAL = PALETTE.nullGunmetal;
const METAL_LIGHT = PALETTE.nullGunmetalLight;

const TAU = Math.PI * 2;
const p = (w: number, h: number, pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));

/** One pointy crystal standing on (x, y), leaning a bit: a light side and a dark side. */
function crystal(g: G, x: number, y: number, wide: number, tall: number, lean: number, color: number, ink: number): void {
  const tip = v(x + lean, y - tall);
  const [l, r] = [v(x - wide / 2, y), v(x + wide / 2, y)];
  const [sl, sr] = [v(x - wide / 2 + lean * 0.7, y - tall * 0.72), v(x + wide / 2 + lean * 0.7, y - tall * 0.72)];
  const mid = v(x + wide * 0.1, y + wide * 0.16);
  const ridge = v(x + wide * 0.1 + lean * 0.7, y - tall * 0.66);
  shape(g, [l, sl, tip, sr, r, mid], color, ink);
  shape(g, [l, sl, ridge, mid], lighten(color, 12), 0.5);
  shape(g, [sl, tip, ridge], lighten(color, 22), 0.5);
  shape(g, [ridge, sr, r, mid], darken(color, 14), 0.5);
  if (ink > 0) g.lineStyle(ink, INK).strokePoints([l, sl, tip, sr, r, mid], true);
}

/** A little bunch of crystals. */
function bunch(g: G, x: number, y: number, size: number, color: number, ink: number): void {
  crystal(g, x - size * 0.42, y, size * 0.36, size * 0.7, -size * 0.2, darken(color, 8), ink);
  crystal(g, x + size * 0.42, y, size * 0.36, size * 0.6, size * 0.22, darken(color, 5), ink);
  crystal(g, x, y + size * 0.08, size * 0.46, size, 0, color, ink);
}

/** A stripy sock, `size` tall, toe pointing right. */
function sock(g: G, x: number, y: number, size: number, a: number, b: number, ink: number): void {
  const at = (pts: [number, number][]) => pts.map(([px, py]) => v(x + (px - 0.5) * size, y + (py - 0.5) * size));
  shape(g, at([[0.26, 0.04], [0.6, 0.04], [0.6, 0.54], [0.86, 0.64], [0.9, 0.84], [0.76, 0.95], [0.4, 0.92], [0.26, 0.74]]), a, ink);
  for (const top of [0.16, 0.36]) shape(g, at([[0.26, top], [0.6, top], [0.6, top + 0.1], [0.26, top + 0.1]]), b, 0.5);
  shape(g, at([[0.74, 0.6], [0.86, 0.64], [0.9, 0.84], [0.76, 0.95], [0.7, 0.94]]), b, 0.5);
}

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

/** Mine rock: mottled, with cracks. */
function rockFloor(g: G, w: number, h: number, color: number, key: string, cracks = 16): () => number {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 44, 90);
  for (let i = 0; i < cracks; i++) crack(g, h, 40 + rand() * (w - 80), 90 + rand() * (h - 180), 30 + rand() * 34, rand, darken(color, 8), 3);
  return rand;
}

const shaft: Drawer = (g, w, h, ink, color, key) => {
  const rand = rockFloor(g, w, h, color, key);
  for (let i = 0; i < 7; i++) {
    const x = i % 2 ? w * (0.86 + rand() * 0.1) : w * (0.04 + rand() * 0.1);
    const y = 90 + ((i + 0.3) / 7) * (h - 160);
    if (i % 3 === 2) for (let k = 0; k < 4; k++) g.fillStyle(darken(WOOD, 22)).fillRoundedRect(x - 60, y + k * 17, 120, 14, 4);
    else bunch(g, x, y, 46 + rand() * 22, i % 3 ? darken(VIOLET, 22) : darken(TEAL, 14), ink * 0.5);
  }
};

const rails: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) g.fillStyle(rand() > 0.5 ? lighten(color, 5) : darken(color, 6)).fillCircle(rand() * w, 8 + rand() * (h - 16), 2 + rand() * 5);
  const tracks = 7;
  for (let t = 0; t < tracks; t++) {
    const x = ((t + 0.5) / tracks) * w;
    for (let k = 0; k < 24; k++) g.fillStyle(darken(WOOD, 24 + (k % 3) * 2)).fillRoundedRect(x - 40, (k * h) / 24 + 14, 80, 18, 4);
    for (const s of [-1, 1]) {
      g.fillStyle(darken(STEEL, 40)).fillRect(x + s * 24 - 5, 0, 10, h);
      g.fillStyle(darken(STEEL, 18)).fillRect(x + s * 24 - 2, 0, 4, h);
    }
  }
};

const cavern: Drawer = (g, w, h, ink, color, key) => {
  const rand = rockFloor(g, w, h, color, key, 8);
  // A still lake down the middle
  strip(g, h, (y) => w * 0.5 + wave(h, y, 40, 1, 0.6), (y) => w * 0.48 + wave(h, y, 44, 2, 2), darken(color, 7));
  strip(g, h, (y) => w * 0.5 + wave(h, y, 40, 1, 0.6), (y) => w * 0.42 + wave(h, y, 40, 2, 2.2), darken(color, 10));
  for (let i = 0; i < 26; i++) {
    const x = rand() < 0.5 ? rand() * w * 0.16 : w * (0.84 + rand() * 0.16);
    g.fillStyle(i % 3 ? lighten(VIOLET, 5) : TEAL, 0.5).fillCircle(x, rand() * h, 2 + rand() * 4);
  }
  for (let i = 0; i < 4; i++) bunch(g, i % 2 ? w * 0.93 : w * 0.06, 160 + i * 260, 54, darken(VIOLET, 28), ink * 0.5);
};

const deep: Drawer = (g, w, h, _ink, color, key) => {
  g.fillStyle(color).fillRect(0, 0, w, h);
  // Facets: a grid of points, each nudged (the edges match up, so it repeats)
  const [cols, rows] = [4, 6];
  const at = (c: number, r: number) => {
    const rand = seeded(`${key}${c}-${((r % rows) + rows) % rows}`);
    return v((c + (c === 0 || c === cols ? 0 : (rand() - 0.5) * 0.6)) * (w / cols), (r + (rand() - 0.5) * 0.5) * (h / rows));
  };
  for (let r = -1; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = seeded(`${key}f${c}-${((r % rows) + rows) % rows}`);
      const tri = (a: ReturnType<typeof v>, b: ReturnType<typeof v>, d: ReturnType<typeof v>) => {
        const s = shade();
        g.fillStyle(s > 0.5 ? lighten(color, (s - 0.5) * 12) : darken(color, (0.5 - s) * 14)).fillPoints([a, b, d], true);
      };
      tri(at(c, r), at(c + 1, r), at(c, r + 1));
      tri(at(c + 1, r), at(c + 1, r + 1), at(c, r + 1));
    }
  }
  for (const x of [0.03, 0.08, 0.92, 0.97]) strip(g, h, (y) => w * x + wave(h, y, 6, 3, x * 9), () => 12, darken(color, 12), 0.7);
};

const seam: Drawer = (g, w, h, ink, color, key) => {
  const rand = rockFloor(g, w, h, color, key, 10);
  const wools = [CORAL, TEAL, GOLD, 0x6f8fd8, 0x9a6ac0, 0x7ab060];
  for (const [line, x] of [0.07, 0.17, 0.84, 0.94].entries()) {
    strip(g, h, (y) => w * x + wave(h, y, 16, 2, line), () => 66, darken(color, 9));
    for (let i = 0; i < 11; i++) {
      const y = 60 + (i / 11) * (h - 60);
      const tone = darken(wools[Math.floor(rand() * wools.length)], 16);
      sock(g, w * x + wave(h, y, 16, 2, line), y, 62, tone, i % 2 ? darken(CREAM, 22) : lighten(tone, 14), ink * 0.5);
    }
  }
};

/** Rock walls leaning in from both sides. The middle stays empty. */
const walls: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const edge = side ? w : 0;
    strip(g, h, () => edge, (y) => w * 0.17 + wave(h, y, w * 0.035, 3, side * 2) + wave(h, y, w * 0.014, 7, side), INK);
    strip(g, h, () => edge, (y) => w * 0.17 - ink * 2 + wave(h, y, w * 0.035, 3, side * 2) + wave(h, y, w * 0.014, 7, side), color);
    strip(g, h, () => edge, (y) => w * 0.09 + wave(h, y, w * 0.03, 3, side * 2 + 0.4), darken(color, 7));
  }
  for (let i = 0; i < 6; i++) {
    const y = ((i + 0.6) / 6) * h;
    const size = 40 + rand() * 20;
    wrapY(h, y, size * 1.5, (yy) => bunch(g, i % 2 ? w * 0.95 : w * 0.05, yy, size, i % 3 ? darken(VIOLET, 10) : TEAL, ink * 0.5));
  }
};

// --- Crystals, the cart and the lamps -----------------------------------------------------

const pillar: Drawer = (g, w, h, ink) => {
  g.fillStyle(0x000000, 0.28).fillEllipse(w * 0.54, h * 0.82, w * 0.92, h * 0.28);
  for (const [x, r] of [[0.2, 0.13], [0.8, 0.12], [0.5, 0.15]] as const) litBall(g, w * x, h * 0.84, w * r, ink * 0.7, darken(ROCK, 14));
  crystal(g, w * 0.24, h * 0.86, w * 0.3, h * 0.5, -w * 0.08, darken(VIOLET, 10), ink);
  crystal(g, w * 0.78, h * 0.86, w * 0.28, h * 0.44, w * 0.08, darken(VIOLET, 6), ink);
  crystal(g, w * 0.5, h * 0.88, w * 0.5, h * 0.84, w * 0.02, VIOLET, ink);
  g.fillStyle(0xffffff, 0.75).fillEllipse(w * 0.42, h * 0.36, w * 0.05, h * 0.18);
};

const mineCart: Drawer = (g, w, h, ink) => {
  for (const x of [0.07, 0.93]) for (const y of [0.24, 0.76]) {
    g.fillStyle(0x2a2432).fillRoundedRect(w * x - w * 0.06, h * y - h * 0.1, w * 0.12, h * 0.2, w * 0.04);
    g.lineStyle(ink, INK).strokeRoundedRect(w * x - w * 0.06, h * y - h * 0.1, w * 0.12, h * 0.2, w * 0.04);
  }
  g.fillStyle(WOOD).fillRoundedRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9, w * 0.1);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9, w * 0.1);
  g.fillStyle(0x3a2c34).fillRoundedRect(w * 0.2, h * 0.14, w * 0.6, h * 0.72, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.14, w * 0.6, h * 0.72, w * 0.06);
  for (const [x, y] of [[0.15, 0.1], [0.85, 0.1], [0.15, 0.9], [0.85, 0.9]]) litBall(g, w * x, h * y, w * 0.035, ink * 0.6, STEEL);
};

/** A miner's lamp. Both pictures use this, so they line up exactly. */
function minersLamp(g: G, w: number, h: number, ink: number, glass: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.6, w * 0.84, h * 0.72);
  litBall(g, c, c, w * 0.4, ink, darken(ROCK, 8)); // the rock
  litBall(g, c, c, w * 0.3, ink, BRASS);
  g.fillStyle(glass).fillCircle(c, c, w * 0.21);
  g.lineStyle(ink, INK).strokeCircle(c, c, w * 0.21);
  g.fillStyle(middle).fillCircle(c, c, w * 0.1);
  for (const turn of [0, Math.PI / 2]) {
    const [dx, dy] = [Math.cos(turn) * w * 0.28, Math.sin(turn) * w * 0.28];
    g.lineStyle(ink * 1.3, darken(BRASS, 14)).lineBetween(c - dx, c - dy, c + dx, c + dy); // the cage
  }
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.43, h * 0.41, w * 0.07, h * 0.04);
}

// --- Robots -------------------------------------------------------------------------------

/** A mining helmet, sitting on (x, y). */
function hardHat(g: G, x: number, y: number, wide: number, ink: number, color = YELLOW): void {
  g.fillStyle(INK).slice(x, y, wide / 2 + ink, Math.PI, TAU).fillPath();
  g.fillStyle(color).slice(x, y, wide / 2, Math.PI, TAU).fillPath();
  g.fillStyle(INK).fillRoundedRect(x - wide * 0.62 - ink, y - ink * 1.6, wide * 1.24 + ink * 2, wide * 0.12 + ink * 2, wide * 0.06);
  g.fillStyle(darken(color, 6)).fillRoundedRect(x - wide * 0.62, y - ink * 0.6, wide * 1.24, wide * 0.12, wide * 0.05);
}

const bat: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.12 * s, 0.4], [0.5 + 0.34 * s, 0.24], [0.5 + 0.48 * s, 0.4], [0.5 + 0.36 * s, 0.48], [0.5 + 0.34 * s, 0.62], [0.5 + 0.2 * s, 0.56]]), PLUM, ink);
  litBall(g, w * 0.5, h * 0.52, w * 0.22, ink, METAL_LIGHT);
  hardHat(g, w * 0.5, h * 0.4, w * 0.34, ink);
  ringEye(g, w * 0.5, h * 0.55, w * 0.11);
  for (const x of [0.45, 0.55]) g.fillStyle(CREAM).fillCircle(w * x, h * 0.72, w * 0.028);
};

const canary: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.14 * s, 0.3], [0.5 + 0.42 * s, 0.1], [0.5 + 0.36 * s, 0.4], [0.5 + 0.16 * s, 0.58]]), darken(YELLOW, 10), ink);
  litBall(g, w * 0.5, h * 0.46, w * 0.26, ink, YELLOW);
  shape(g, p(w, h, [[0.38, 0.68], [0.5, 0.74], [0.44, 0.95]]), CORAL, ink);
  shape(g, p(w, h, [[0.62, 0.68], [0.5, 0.74], [0.56, 0.95]]), CORAL, ink);
  ringEye(g, w * 0.5, h * 0.52, w * 0.12);
};

const pete: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 3, INK).lineBetween(w * 0.72, h * 0.84, w * 0.86, h * 0.14);
  g.lineStyle(ink * 1.6, WOOD).lineBetween(w * 0.72, h * 0.84, w * 0.86, h * 0.14);
  shape(g, p(w, h, [[0.66, 0.2], [0.86, 0.08], [0.99, 0.28], [0.86, 0.18]]), STEEL, ink);
  for (const x of [0.36, 0.56]) shape(g, p(w, h, [[x - 0.08, 0.8], [x + 0.08, 0.8], [x + 0.1, 0.95], [x - 0.1, 0.95]]), 0x3a3346, ink);
  litBall(g, w * 0.46, h * 0.56, w * 0.31, ink, METAL_LIGHT);
  hardHat(g, w * 0.46, h * 0.36, w * 0.44, ink, CORAL);
  ringEye(g, w * 0.46, h * 0.53, w * 0.13);
  shape(g, p(w, h, [[0.46, 0.68], [0.68, 0.72], [0.62, 0.8], [0.46, 0.75], [0.3, 0.8], [0.24, 0.72]]), WOOD, ink * 0.8); // the moustache
};

const lampy: Drawer = (g, w, h, ink) => {
  for (const x of [0.36, 0.64]) shape(g, p(w, h, [[x - 0.09, 0.78], [x + 0.09, 0.78], [x + 0.11, 0.96], [x - 0.11, 0.96]]), CORAL, ink);
  litBall(g, w * 0.5, h * 0.66, w * 0.25, ink, METAL);
  ringEye(g, w * 0.5, h * 0.72, w * 0.12);
  hardHat(g, w * 0.5, h * 0.58, w * 0.7, ink);
  litBall(g, w * 0.5, h * 0.34, w * 0.12, ink, 0x5a5668);
};

const beetle: Drawer = (g, w, h, ink) => {
  for (const y of [0.34, 0.5, 0.66]) g.lineStyle(ink * 2.4, INK).lineBetween(w * 0.06, h * (y - 0.06), w * 0.5, h * y).lineBetween(w * 0.94, h * (y - 0.06), w * 0.5, h * y);
  g.fillStyle(INK).fillEllipse(w * 0.5, h * 0.46, w * 0.68 + ink * 2, h * 0.74 + ink * 2);
  g.fillStyle(PLUM).fillEllipse(w * 0.5, h * 0.46, w * 0.68, h * 0.74);
  g.lineStyle(ink, INK).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.7);
  for (const [x, y, r, c] of [[0.34, 0.28, 0.09, TEAL], [0.66, 0.28, 0.09, GOLD], [0.3, 0.5, 0.1, CORAL], [0.7, 0.5, 0.1, TEAL], [0.5, 0.2, 0.07, VIOLET]] as const) {
    shape(g, Array.from({ length: 6 }, (_, i) => v(w * x + Math.cos((i / 6) * TAU) * w * r, h * y + Math.sin((i / 6) * TAU) * w * r)), c, ink * 0.8);
    g.fillStyle(0xffffff, 0.5).fillCircle(w * (x - r * 0.3), h * (y - r * 0.35), w * r * 0.3);
  }
  litBall(g, w * 0.5, h * 0.8, w * 0.16, ink, METAL_LIGHT);
  ringEye(g, w * 0.5, h * 0.82, w * 0.1);
};

const pogo: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2.4, INK).strokePoints(p(w, h, [[0.5, 0.56], [0.36, 0.64], [0.64, 0.7], [0.36, 0.76], [0.64, 0.82], [0.5, 0.92]]), false);
  g.lineStyle(ink * 1.1, STEEL).strokePoints(p(w, h, [[0.5, 0.56], [0.36, 0.64], [0.64, 0.7], [0.36, 0.76], [0.64, 0.82], [0.5, 0.92]]), false);
  shape(g, p(w, h, [[0.26, 0.56], [0.74, 0.56], [0.74, 0.62], [0.26, 0.62]]), CORAL, ink);
  litBall(g, w * 0.5, h * 0.36, w * 0.28, ink, 0x7a6a78);
  for (const x of [0.38, 0.62]) litBall(g, w * x, h * 0.16, w * 0.1, ink, TEAL);
  ringEye(g, w * 0.5, h * 0.36, w * 0.12);
  litBall(g, w * 0.5, h * 0.52, w * 0.06, ink * 0.8, 0xd8a890);
};

const boulder: Drawer = (g, w, h, ink) => {
  shape(g, Array.from({ length: 11 }, (_, i) => v(w / 2 + Math.cos((i / 11) * TAU) * w * (i % 2 ? 0.45 : 0.4), h / 2 + Math.sin((i / 11) * TAU) * h * (i % 2 ? 0.45 : 0.4))), ROCK, ink);
  for (const [x, y, r] of [[0.3, 0.3, 0.1], [0.72, 0.36, 0.08], [0.62, 0.76, 0.1], [0.28, 0.68, 0.07]] as const) g.fillStyle(darken(ROCK, 12)).fillCircle(w * x, h * y, w * r);
  ringEye(g, w / 2, h / 2, w * 0.16);
};

const hauler: Drawer = (g, w, h, ink) => {
  for (const x of [0.12, 0.88]) for (const y of [0.22, 0.48, 0.8]) litBall(g, w * x, h * y, w * 0.08, ink, 0x2a2432);
  g.fillStyle(0xc87a3c).fillRoundedRect(w * 0.14, h * 0.06, w * 0.72, h * 0.88, w * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.14, h * 0.06, w * 0.72, h * 0.88, w * 0.06);
  g.fillStyle(0x4a3644).fillRoundedRect(w * 0.21, h * 0.12, w * 0.58, h * 0.46, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.21, h * 0.12, w * 0.58, h * 0.46, w * 0.04);
  for (const [x, y] of [[0.36, 0.28], [0.62, 0.26], [0.5, 0.44]]) litBall(g, w * x, h * y, w * 0.13, ink, ROCK);
  for (let i = 0; i < 5; i++) shape(g, p(w, h, [[0.18 + i * 0.13, 0.94], [0.24 + i * 0.13, 0.94], [0.28 + i * 0.13, 0.87], [0.22 + i * 0.13, 0.87]]), YELLOW, 0.5);
  ringEye(g, w * 0.5, h * 0.73, w * 0.13);
};

const teaTrolley: Drawer = (g, w, h, ink) => {
  for (const x of [0.16, 0.84]) for (const y of [0.26, 0.74]) litBall(g, w * x, h * y, w * 0.09, ink, 0x2a2432);
  g.fillStyle(CREAM).fillRoundedRect(w * 0.18, h * 0.1, w * 0.64, h * 0.78, w * 0.08);
  for (let i = 0; i < 4; i++) g.fillStyle(CORAL, 0.6).fillRect(w * (0.22 + i * 0.16), h * 0.1, w * 0.07, h * 0.78);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.18, h * 0.1, w * 0.64, h * 0.78, w * 0.08);
  for (const [x, y] of [[0.29, 0.2], [0.71, 0.2]]) {
    litBall(g, w * x, h * y, w * 0.07, ink * 0.8, TEAL);
    g.fillStyle(0x7a4a2c).fillCircle(w * x, h * y, w * 0.035);
  }
  ringEye(g, w * 0.5, h * 0.8, w * 0.07);
};

const teapot: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.42, 0.6], [0.58, 0.6], [0.56, 0.97], [0.44, 0.97]]), TEAL, ink);
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.12, w * 0.09);
  litBall(g, w / 2, h * 0.44, w * 0.32, ink, TEAL);
  litBall(g, w / 2, h * 0.44, w * 0.12, ink * 0.8, CREAM);
};

const oddSock: Drawer = (g, w, h, ink) => {
  sock(g, w * 0.48, h * 0.5, w * 0.96, CORAL, CREAM, ink);
  shape(g, p(w, h, [[0.3, 0.52], [0.42, 0.5], [0.43, 0.62], [0.31, 0.64]]), TEAL, ink * 0.7);
  ringEye(g, w * 0.62, h * 0.74, w * 0.12);
};

// --- Bosses -------------------------------------------------------------------------------

const train: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.42, 0.02], [0.58, 0.02], [0.56, 0.2], [0.44, 0.2]]), 0x3a3346, ink); // the funnel
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.2 * s, 0.44], [0.5 + 0.42 * s, 0.4], [0.5 + 0.42 * s, 0.54], [0.5 + 0.2 * s, 0.6]]), STEEL, ink);
  shape(g, p(w, h, [[0.2, 0.74], [0.8, 0.74], [0.9, 0.96], [0.5, 0.99], [0.1, 0.96]]), CORAL, ink); // the cow-catcher
  for (const x of [0.28, 0.39, 0.5, 0.61, 0.72]) g.lineStyle(ink, INK).lineBetween(w * x, h * 0.75, w * (0.5 + (x - 0.5) * 1.5), h * 0.96);
  litBall(g, w * 0.5, h * 0.5, w * 0.31, ink, PLUM);
  g.lineStyle(ink * 2, BRASS).strokeCircle(w * 0.5, h * 0.5, w * 0.25);
  shape(g, p(w, h, [[0.32, 0.22], [0.68, 0.22], [0.66, 0.31], [0.34, 0.31]]), 0x2c3658, ink); // his cap
  shape(g, p(w, h, [[0.3, 0.31], [0.7, 0.31], [0.74, 0.35], [0.26, 0.35]]), GOLD, ink * 0.7);
  ringEye(g, w * 0.5, h * 0.51, w * 0.14);
};

const trainLamp: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.45, ink, BRASS);
  litBall(g, w / 2, h / 2, w * 0.32, ink, CREAM);
  litBall(g, w / 2, h / 2, w * 0.16, ink, 0xe0483c);
};

const hook: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.08, w * 0.06);
  shape(g, p(w, h, [[0.4, 0.14], [0.6, 0.14], [0.6, 0.56], [0.78, 0.64], [0.78, 0.46], [0.94, 0.52], [0.9, 0.82], [0.62, 0.97], [0.36, 0.84], [0.4, 0.5]]), STEEL, ink);
};

const coal: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.43, ink, 0x3a3238);
  for (const [x1, y1, x2, y2] of [[0.2, 0.36, 0.42, 0.3], [0.62, 0.22, 0.78, 0.44], [0.26, 0.68, 0.5, 0.8]]) g.lineStyle(ink * 1.4, 0xff8a3c).lineBetween(w * x1, h * y1, w * x2, h * y2);
  litBall(g, w / 2, h / 2, w * 0.13, ink * 0.8, 0xe0483c);
};

const paw: Drawer = (g, w, h, ink) => {
  for (const x of [0.24, 0.5, 0.76]) shape(g, p(w, h, [[x - 0.12, 0.54], [x + 0.12, 0.54], [x, 0.98]]), STEEL, ink);
  for (const x of [0.24, 0.5, 0.76]) g.lineStyle(ink * 0.8, INK).lineBetween(w * (x - 0.07), h * 0.7, w * (x + 0.07), h * 0.64);
  litBall(g, w / 2, h * 0.4, w * 0.38, ink, 0x9a7a5a);
  litBall(g, w / 2, h * 0.38, w * 0.14, ink, 0xe0483c);
};

const noseDrill: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.08, w * 0.06);
  shape(g, p(w, h, [[0.2, 0.16], [0.8, 0.16], [0.82, 0.32], [0.5, 0.98], [0.18, 0.32]]), STEEL, ink);
  for (const y of [0.34, 0.5, 0.66]) g.lineStyle(ink, INK).lineBetween(w * (0.5 - (0.98 - y) * 0.42), h * y, w * (0.5 + (0.98 - y) * 0.4), h * (y - 0.08));
};

const rock: Drawer = (g, w, h, ink) => {
  shape(g, Array.from({ length: 9 }, (_, i) => v(w / 2 + Math.cos((i / 9) * TAU) * w * 0.43, h / 2 + Math.sin((i / 9) * TAU) * h * (i % 2 ? 0.43 : 0.38))), ROCK, ink);
  litBall(g, w / 2, h / 2, w * 0.13, ink * 0.8, 0xe0483c);
};

/** The Big Digger: squinting, then digging, then very dizzy. */
function digger(g: G, w: number, h: number, ink: number, mood: 'squint' | 'digging' | 'dizzy'): void {
  const open = mood !== 'squint';
  for (const s of [-1, 1]) litBall(g, w * (0.5 + s * 0.22), h * 0.9, w * 0.11, ink, 0x9a7a5a); // feet
  litBall(g, w * 0.5, h * 0.56, w * 0.36, ink, 0x6f6278);
  g.fillStyle(0x857690).fillEllipse(w * 0.5, h * 0.7, w * 0.44, h * 0.36); // a round tummy
  for (const s of [-1, 1]) g.fillStyle(INK).fillCircle(w * (0.5 + s * 0.3), h * 0.5, w * 0.025); // brackets
  const tilt = mood === 'dizzy' ? 0.05 : 0;
  hardHat(g, w * (0.5 + tilt), h * 0.3, w * 0.42, ink);
  // His glasses: on his head, where he'll never find them
  const [gx, gy] = mood === 'dizzy' ? [0.66, 0.36] : [0.5, 0.2];
  for (const s of [-1, 1]) {
    g.fillStyle(0xcfeaf6, 0.6).fillCircle(w * (gx + s * 0.085), h * gy, w * 0.07);
    g.lineStyle(ink * 1.8, INK).strokeCircle(w * (gx + s * 0.085), h * gy, w * 0.07);
  }
  ringEye(g, w * 0.5, h * 0.45, w * (open ? 0.1 : 0.09));
  if (!open) {
    g.fillStyle(0x6f6278).slice(w * 0.5, h * 0.45, w * 0.1, Math.PI, TAU).fillPath(); // squinting
    g.lineStyle(ink, INK).lineBetween(w * 0.4, h * 0.45, w * 0.6, h * 0.45);
  }
  if (open) {
    g.fillStyle(INK).slice(w * 0.5, h * 0.72, w * 0.15, 0, Math.PI).fillPath();
    g.fillStyle(CORAL).slice(w * 0.5, h * 0.75, w * 0.1, 0, Math.PI).fillPath();
    for (const x of [0.46, 0.54]) g.fillStyle(CREAM).fillRect(w * x - w * 0.028, h * 0.72, w * 0.056, h * 0.045);
  }
  litBall(g, w * 0.5, h * 0.62, w * 0.1, ink, 0xd8a890); // the snout
  shape(g, p(w, h, [[0.45, 0.62], [0.55, 0.62], [0.5, 0.74]]), STEEL, ink);
  for (const s of [-1, 1]) for (const dy of [0, 0.035]) g.lineStyle(ink * 0.7, INK).lineBetween(w * (0.5 + s * 0.11), h * (0.61 + dy), w * (0.5 + s * 0.24), h * (0.585 + dy * 2));
}

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x8a7a6a, trim: 0x5a4a5e, junk: [ROCK, VIOLET, TEAL, GOLD] };

/** A chimney on the roof. */
const chimney: Touch = (g, w, h, ink) => {
  litBall(g, w * 0.72, h * 0.26, w * 0.09, ink, 0xa85a4a);
  g.fillStyle(0x2a2432).fillCircle(w * 0.72, h * 0.26, w * 0.045);
};

export const GEODE_LOOKS: Record<string, Drawer> = {
  ...groundLooks('geode', { heap: 'ore-heap', turret: 'rock-popper', base: 'site-office' }, COLORS, { base: chimney, barrels: 1 }),
  'bg-geode-shaft-far': shaft,
  'bg-geode-rails-far': rails,
  'bg-geode-cavern-far': cavern,
  'bg-geode-deep-far': deep,
  'bg-geode-seam-far': seam,
  'bg-geode-mid': walls,
  'prop-geode-crystals': (g, w, h, ink) => bunch(g, w / 2, h * 0.82, w * 0.62, VIOLET, ink),
  'prop-geode-giant-crystal': (g, w, h, ink) => crystal(g, w * 0.44, h * 0.92, w * 0.46, h * 0.84, w * 0.14, darken(VIOLET, 5), ink),
  'prop-geode-sock-pile': (g, w, h, ink) => {
    for (const [x, y, a, b] of [[0.28, 0.66, TEAL, CREAM], [0.7, 0.66, GOLD, CORAL], [0.5, 0.46, CORAL, CREAM], [0.48, 0.76, VIOLET, TEAL]] as const) sock(g, w * x, h * y, w * 0.48, a, b, ink);
  },
  'ground-geode-pillar': pillar,
  'ground-geode-cart': mineCart,
  'ground-geode-lantern': (g, w, h, ink) => minersLamp(g, w, h, ink, 0x2c3048, 0x555c78),
  'ground-geode-lantern-lit': (g, w, h, ink) => minersLamp(g, w, h, ink, 0xf6b84a, 0xfff6d8),
  'enemy-geode-bat': bat,
  'enemy-geode-canary': canary,
  'enemy-geode-pete': pete,
  'enemy-geode-lampy': lampy,
  'enemy-geode-beetle': beetle,
  'enemy-geode-pogo': pogo,
  'enemy-geode-boulder': boulder,
  'enemy-geode-hauler': hauler,
  'enemy-geode-cart': teaTrolley,
  'enemy-geode-cart-turret': teapot,
  'enemy-geode-sock': oddSock,
  'miniboss-geode-train': train,
  'boss-geode-big-digger': (g, w, h, ink) => digger(g, w, h, ink, 'squint'),
  'boss-geode-big-digger-attack': (g, w, h, ink) => digger(g, w, h, ink, 'digging'),
  'boss-geode-big-digger-damaged': (g, w, h, ink) => digger(g, w, h, ink, 'dizzy'),
  'bosspart-geode-train-lamp': trainLamp,
  'bosspart-geode-train-hook': hook,
  'bosspart-geode-coal': coal,
  'bosspart-geode-digger-paw': paw,
  'bosspart-geode-digger-nose': noseDrill,
  'bosspart-geode-rock': rock,
};
