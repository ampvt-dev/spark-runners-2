/**
 * THE LANTERN ARK'S LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the garden    → mown stripes and stepping stones
 *   the corridor  → a long plum carpet
 *   the ballroom  → big shining diamond tiles
 *   the lamp room → midnight boards with faded gold stars, and jars down the sides
 *   the tea room  → one enormous tablecloth
 *   plus the furniture, the robots, the Countess, and Dot
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, darken, lighten, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const PLUM = 0x6a4468;
const TEAL = 0x4a9a98;
const MUSTARD = 0xd8a83c;
const CORAL = 0xe46a53;
const CREAM = 0xfff3dc;
const GOLD = 0xffd27a;
const BRASS = 0xc9913f;
const WOOD = 0x8a5a3c;
const GLASS = 0x9fd8e6;
const DIM = 0x4c4a66; // a lamp that's off
const METAL_LIGHT = PALETTE.nullGunmetalLight;

const TAU = Math.PI * 2;
const p = (w: number, h: number, pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));

function box(g: G, x: number, y: number, w: number, h: number, round: number, color: number, ink: number): void {
  g.fillStyle(color).fillRoundedRect(x, y, w, h, round);
  if (ink > 0) g.lineStyle(ink, INK).strokeRoundedRect(x, y, w, h, round);
}

function oval(g: G, x: number, y: number, w: number, h: number, color: number, ink: number): void {
  g.fillStyle(color).fillEllipse(x, y, w, h);
  if (ink > 0) g.lineStyle(ink, INK).strokeEllipse(x, y, w, h);
}

/** A five-pointed star. */
function star(g: G, x: number, y: number, r: number, color: number, ink: number): void {
  shape(g, Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const reach = i % 2 ? r * 0.52 : r;
    return v(x + Math.cos(a) * reach, y + Math.sin(a) * reach);
  }), color, ink);
}

/** A glass jar with a lid. `light` is the color of the little light inside. */
function jar(g: G, x: number, y: number, r: number, ink: number, light: number, lid = CORAL): void {
  g.fillStyle(GLASS, 0.4).fillRoundedRect(x - r, y - r * 0.85, r * 2, r * 1.9, r * 0.5);
  g.fillStyle(light, 0.35).fillCircle(x, y + r * 0.12, r * 0.78);
  g.fillStyle(light).fillCircle(x, y + r * 0.12, r * 0.42);
  g.lineStyle(ink, INK).strokeRoundedRect(x - r, y - r * 0.85, r * 2, r * 1.9, r * 0.5);
  g.fillStyle(0xffffff, 0.55).fillEllipse(x - r * 0.6, y - r * 0.1, r * 0.2, r * 0.9);
  box(g, x - r * 0.72, y - r * 1.2, r * 1.44, r * 0.42, r * 0.14, lid, ink);
}

/** A lampshade with a fringe, its middle at (x, y). */
function shade(g: G, x: number, y: number, wide: number, tall: number, color: number, ink: number): void {
  shape(g, [v(x - wide * 0.28, y - tall / 2), v(x + wide * 0.28, y - tall / 2), v(x + wide / 2, y + tall / 2), v(x - wide / 2, y + tall / 2)], color, ink);
  for (const k of [-0.24, 0, 0.24]) g.lineStyle(ink * 0.6, darken(color, 14)).lineBetween(x + wide * k * 0.6, y - tall * 0.42, x + wide * k, y + tall * 0.44);
  g.fillStyle(lighten(color, 12)).fillRect(x - wide / 2 + ink, y + tall * 0.34, wide - ink * 2, tall * 0.13);
}

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const garden: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i += 2) g.fillStyle(lighten(color, 3)).fillRect((i * w) / 8, 0, w / 8, h); // mown stripes
  for (let i = 0; i < 9; i++) {
    const y = ((i + 0.5) / 9) * h;
    oval(g, w * 0.5 + wave(h, y, 70, 1, 0.4), y, 96, 66, lighten(color, 9), 0); // stepping stones
    oval(g, w * 0.5 + wave(h, y, 70, 1, 0.4), y - 4, 84, 52, lighten(color, 12), 0);
  }
  for (const side of [0, 1]) {
    strip(g, h, (y) => (side ? w * 0.97 : w * 0.03) + wave(h, y, 8, 3, side), () => 62, darken(color, 8));
    for (let i = 0; i < 16; i++) {
      const [x, y] = [side ? w * (0.9 + rand() * 0.08) : w * (0.02 + rand() * 0.08), 30 + (i / 16) * (h - 50)];
      g.fillStyle([CORAL, MUSTARD, 0xb48cff, CREAM][i % 4], 0.75).fillCircle(x, y, 7 + rand() * 5);
      g.fillStyle(darken(color, 14)).fillCircle(x, y, 3);
    }
  }
  for (let i = 0; i < 5; i++) box(g, i % 2 ? w * 0.84 : w * 0.13, 120 + i * 210, 14, 60, 6, darken(CREAM, 34), ink * 0.4);
};

const corridor: Drawer = (g, w, h, _ink, color) => {
  g.fillStyle(0x30222e).fillRect(0, 0, w, h);
  for (const side of [0, 1]) for (let i = 0; i < 4; i++) g.fillStyle(i % 2 ? 0x3a2a34 : 0x342630).fillRect(side ? w - (i + 1) * 28 : i * 28, 0, 26, h);
  g.fillStyle(darken(BRASS, 26)).fillRect(116, 0, w - 232, h);
  g.fillStyle(color).fillRect(124, 0, w - 248, h);
  g.fillStyle(lighten(color, 3)).fillRect(160, 0, w - 320, h);
  for (let i = 0; i < 8; i++) {
    const y = ((i + 0.5) / 8) * h;
    for (const x of [142, w - 142]) shape(g, [v(x, y - 16), v(x + 10, y), v(x, y + 16), v(x - 10, y)], darken(BRASS, 22), 0.5);
  }
};

const ballroom: Drawer = (g, w, h, _ink, color, key) => {
  g.fillStyle(color).fillRect(0, 0, w, h);
  const [tw, th] = [w / 4, h / 6];
  for (let r = 0; r <= 12; r++) {
    for (let c = 0; c <= 4; c++) {
      const [x, y] = [(c + (r % 2 ? 0.5 : 0)) * tw, (r * th) / 2];
      const tone = seeded(`${key}${c}-${r % 12}`)();
      const at = [v(x, y - th / 2), v(x + tw / 2, y), v(x, y + th / 2), v(x - tw / 2, y)];
      g.fillStyle(r % 2 ? lighten(color, 3 + tone * 2) : darken(color, 2 + tone * 2)).fillPoints(at, true);
    }
  }
  for (const [x, y] of [[0.08, 0.2], [0.93, 0.42], [0.07, 0.66], [0.92, 0.88]]) star(g, w * x, h * y, 26, darken(BRASS, 16), 0.5);
};

const lamproom: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) g.fillStyle(i % 2 ? lighten(color, 2) : darken(color, 2)).fillRect((i * w) / 12, 0, w / 12 - 2, h);
  for (let i = 0; i < 26; i++) star(g, w * (0.16 + rand() * 0.68), 24 + rand() * (h - 48), 6 + rand() * 9, lighten(color, 12), 0.5);
  g.fillStyle(lighten(color, 8)).fillCircle(w * 0.7, h * 0.3, 74);
  g.fillStyle(color).fillCircle(w * 0.74, h * 0.28, 62);
  for (const side of [0, 1]) {
    g.fillStyle(darken(WOOD, 24)).fillRect(side ? w - 96 : 0, 0, 96, h);
    for (let i = 0; i < 12; i++) jar(g, side ? w - 46 : 46, 60 + (i * h) / 12, 24, ink * 0.5, darken(GOLD, i % 4 === 1 ? 30 : 10), [CORAL, TEAL, MUSTARD][i % 3]);
  }
};

const tearoom: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) g.fillStyle(0xffffff, 0.09).fillRect(((i + 0.25) * w) / 6, 0, w / 12, h);
  for (let i = 0; i < 9; i++) g.fillStyle(0xffffff, 0.09).fillRect(0, ((i + 0.25) * h) / 9, w, h / 18);
  g.lineStyle(9, darken(WOOD, 4), 0.35).strokeCircle(w * 0.86, h * 0.36, 52); // somebody didn't use a saucer
  for (let i = 0; i < 40; i++) g.fillStyle(darken(MUSTARD, 8), 0.6).fillCircle(rand() < 0.5 ? rand() * w * 0.25 : w * (0.75 + rand() * 0.25), 12 + rand() * (h - 24), 2 + rand() * 4);
};

/** Patchwork curtains down both sides. The middle stays empty. */
const curtains: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (const side of [0, 1]) {
    const edge = side ? w : 0;
    const wide = (y: number) => w * 0.14 + wave(h, y, w * 0.02, 4, side * 2) + wave(h, y, w * 0.012, 9, side);
    strip(g, h, () => edge, wide, INK);
    strip(g, h, () => edge, (y) => wide(y) - ink * 2, color);
    strip(g, h, () => edge, (y) => wide(y) * 0.66, darken(color, 6));
    strip(g, h, () => edge, (y) => wide(y) * 0.3, lighten(color, 3));
    for (let i = 0; i < 7; i++) {
      const x = side ? w - 20 - rand() * 50 : 20 + rand() * 50;
      box(g, x - 22, 40 + (i * h) / 7, 44, 44, 5, darken([TEAL, MUSTARD, CORAL][i % 3], 14), ink * 0.5); // patches
    }
  }
  for (let i = 0; i < 6; i++) {
    wrapY(h, ((i + 0.4) / 6) * h, 40, (y) => {
      const x = i % 2 ? w * 0.87 : w * 0.13;
      g.lineStyle(ink, INK).lineBetween(x, y - 26, x, y - 8);
      litBall(g, x, y, 11, ink * 0.7, MUSTARD); // a tassel
    });
  }
};

// --- Lamps --------------------------------------------------------------------------------

/** A bedside table lamp. Both pictures use this, so they line up exactly. */
function tableLamp(g: G, w: number, h: number, ink: number, color: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.62, w * 0.84, h * 0.7);
  litBall(g, c, h * 0.6, w * 0.3, ink, BRASS);
  oval(g, c, h * 0.48, w * 0.8, h * 0.62, color, ink);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    g.lineStyle(ink * 0.6, darken(color, 12)).lineBetween(c + Math.cos(a) * w * 0.16, h * 0.48 + Math.sin(a) * h * 0.12, c + Math.cos(a) * w * 0.38, h * 0.48 + Math.sin(a) * h * 0.29);
  }
  oval(g, c, h * 0.48, w * 0.32, h * 0.24, middle, ink);
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.36, h * 0.36, w * 0.1, h * 0.05);
}

/** One of the four little lamps round Dot, on its wire, with a moon cut out of it. */
const moonLamp = (color: number, moon: number): Drawer => (g, w, h, ink) => {
  g.lineStyle(ink, INK).lineBetween(w / 2, 0, w / 2, h * 0.2);
  litBall(g, w / 2, h * 0.82, w * 0.14, ink, BRASS);
  shade(g, w / 2, h * 0.48, w * 0.86, h * 0.6, color, ink);
  g.fillStyle(moon).fillCircle(w * 0.5, h * 0.5, w * 0.14);
  g.fillStyle(color).fillCircle(w * 0.56, h * 0.47, w * 0.12);
};

// --- Robots -------------------------------------------------------------------------------

const teacup: Drawer = (g, w, h, ink) => {
  oval(g, w * 0.5, h * 0.8, w * 0.86, h * 0.24, darken(CREAM, 8), ink);
  g.lineStyle(ink * 3, INK).strokeCircle(w * 0.82, h * 0.48, w * 0.12);
  g.lineStyle(ink * 1.3, CREAM).strokeCircle(w * 0.82, h * 0.48, w * 0.12);
  shape(g, p(w, h, [[0.14, 0.3], [0.8, 0.3], [0.72, 0.68], [0.58, 0.82], [0.36, 0.82], [0.22, 0.68]]), CREAM, ink);
  g.fillStyle(TEAL).fillRect(w * 0.18, h * 0.38, w * 0.58, h * 0.06);
  oval(g, w * 0.47, h * 0.3, w * 0.66, h * 0.16, 0x9a6a44, ink); // tea!
  ringEye(g, w * 0.47, h * 0.58, w * 0.12);
};

const duster: Drawer = (g, w, h, ink) => {
  box(g, w * 0.44, h * 0.03, w * 0.12, h * 0.4, w * 0.04, WOOD, ink);
  for (const [x, y, r, c] of [[0.28, 0.5, 0.18, TEAL], [0.72, 0.5, 0.18, TEAL], [0.32, 0.72, 0.18, PLUM], [0.68, 0.72, 0.18, PLUM], [0.5, 0.82, 0.16, TEAL], [0.5, 0.56, 0.24, lighten(TEAL, 8)]] as const) litBall(g, w * x, h * y, w * r, ink, c);
  ringEye(g, w * 0.5, h * 0.6, w * 0.12);
};

const butler: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 1.4, INK).lineBetween(w * 0.5, h * 0.04, w * 0.5, h * 0.16);
  box(g, w * 0.28, h * 0.14, w * 0.44, h * 0.76, w * 0.1, CREAM, ink);
  for (const [x, y] of [[0.32, 0.34], [0.46, 0.26], [0.64, 0.38]]) g.fillStyle(darken(CREAM, 9)).fillRoundedRect(w * x, h * 0.16, w * 0.08, h * y, w * 0.04); // drips
  shape(g, p(w, h, [[0.24, 0.62], [0.5, 0.7], [0.76, 0.62], [0.8, 0.94], [0.56, 0.9], [0.5, 0.78], [0.44, 0.9], [0.2, 0.94]]), 0x3a3048, ink); // tails
  shape(g, p(w, h, [[0.36, 0.58], [0.5, 0.64], [0.64, 0.58], [0.64, 0.72], [0.5, 0.66], [0.36, 0.72]]), CORAL, ink * 0.8); // the bow tie
  ringEye(g, w * 0.5, h * 0.42, w * 0.13);
};

const lamppost: Drawer = (g, w, h, ink) => {
  box(g, w * 0.44, h * 0.6, w * 0.12, h * 0.32, w * 0.03, 0x3f4a5a, ink);
  box(g, w * 0.3, h * 0.88, w * 0.4, h * 0.09, w * 0.04, 0x3f4a5a, ink);
  for (const s of [-1, 1]) g.lineStyle(ink * 2, INK).lineBetween(w * (0.5 + s * 0.06), h * 0.68, w * (0.5 + s * 0.3), h * 0.8);
  shape(g, p(w, h, [[0.24, 0.2], [0.76, 0.2], [0.68, 0.64], [0.32, 0.64]]), 0x5a6a88, ink);
  shape(g, p(w, h, [[0.18, 0.2], [0.5, 0.03], [0.82, 0.2]]), 0x3f4a5a, ink);
  ringEye(g, w * 0.5, h * 0.42, w * 0.14);
};

const musicBox: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.16, 0.42], [0.2, 0.08], [0.8, 0.08], [0.84, 0.42]]), darken(PLUM, 4), ink); // the lid
  g.lineStyle(ink * 1.2, 0xb8c0cc).strokePoints(p(w, h, [[0.5, 0.46], [0.44, 0.4], [0.56, 0.36], [0.46, 0.32], [0.5, 0.28]]), false);
  shape(g, p(w, h, [[0.5, 0.16], [0.62, 0.32], [0.38, 0.32]]), CORAL, ink * 0.8); // the dancer
  litBall(g, w * 0.5, h * 0.17, w * 0.05, ink * 0.8, CREAM);
  box(g, w * 0.14, h * 0.44, w * 0.72, h * 0.46, w * 0.05, WOOD, ink);
  g.fillStyle(GOLD).fillRect(w * 0.18, h * 0.5, w * 0.64, h * 0.035);
  for (const y of [0.6, 0.72]) litBall(g, w * 0.92, h * y, w * 0.06, ink * 0.8, BRASS); // the key
  ringEye(g, w * 0.5, h * 0.7, w * 0.13);
};

const jarGuard: Drawer = (g, w, h, ink) => {
  for (const x of [0.36, 0.64]) box(g, w * (x - 0.07), h * 0.82, w * 0.14, h * 0.14, w * 0.04, 0x3a3346, ink);
  jar(g, w * 0.5, h * 0.52, w * 0.33, ink, GOLD, TEAL);
  for (const s of [-1, 1]) g.lineStyle(ink * 2, INK).lineBetween(w * (0.5 + s * 0.34), h * 0.56, w * (0.5 + s * 0.14), h * 0.74);
  ringEye(g, w * 0.5, h * 0.52, w * 0.13);
};

const croquet: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.44, ink, lighten(WOOD, 10));
  g.lineStyle(w * 0.15, MUSTARD).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.9);
  for (const s of [-1, 1]) g.lineStyle(ink * 0.7, INK).lineBetween(w * (0.5 + s * 0.075), h * 0.1, w * (0.5 + s * 0.075), h * 0.9);
  g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.44);
  ringEye(g, w / 2, h / 2, w * 0.15);
};

const piano: Drawer = (g, w, h, ink) => {
  for (const [x, y] of [[0.16, 0.66], [0.84, 0.66], [0.6, 0.08]]) litBall(g, w * x, h * y, w * 0.07, ink, BRASS);
  shape(g, p(w, h, [[0.1, 0.8], [0.1, 0.3], [0.2, 0.12], [0.4, 0.06], [0.56, 0.16], [0.62, 0.36], [0.82, 0.44], [0.9, 0.6], [0.9, 0.8]]), darken(PLUM, 8), ink);
  shape(g, p(w, h, [[0.17, 0.72], [0.17, 0.32], [0.25, 0.17], [0.4, 0.13], [0.5, 0.2], [0.56, 0.4], [0.78, 0.5], [0.83, 0.62], [0.83, 0.72]]), PLUM, ink * 0.6);
  box(g, w * 0.08, h * 0.78, w * 0.84, h * 0.16, w * 0.02, CREAM, ink);
  for (let i = 1; i < 10; i++) g.lineStyle(ink * 0.5, INK).lineBetween(w * (0.08 + i * 0.084), h * 0.79, w * (0.08 + i * 0.084), h * 0.93);
  for (const i of [0, 1, 3, 4, 5, 7, 8]) g.fillStyle(INK).fillRect(w * (0.142 + i * 0.084), h * 0.78, w * 0.044, h * 0.09);
  ringEye(g, w * 0.42, h * 0.5, w * 0.14);
};

const note: Drawer = (g, w, h, ink) => {
  box(g, w * 0.68, h * 0.1, w * 0.09, h * 0.56, w * 0.02, MUSTARD, ink);
  shape(g, p(w, h, [[0.74, 0.1], [0.96, 0.28], [0.9, 0.44], [0.74, 0.28]]), MUSTARD, ink);
  oval(g, w * 0.46, h * 0.68, w * 0.68, h * 0.42, PLUM, ink); // a bit flat
  ringEye(g, w * 0.44, h * 0.68, w * 0.12);
};

const pram: Drawer = (g, w, h, ink) => {
  for (const [x, y, r] of [[0.14, 0.24, 0.1], [0.86, 0.24, 0.08], [0.14, 0.78, 0.08], [0.86, 0.78, 0.1]] as const) litBall(g, w * x, h * y, w * r, ink, 0x2a2432);
  box(g, w * 0.16, h * 0.08, w * 0.68, h * 0.82, w * 0.2, TEAL, ink);
  box(g, w * 0.23, h * 0.15, w * 0.54, h * 0.6, w * 0.15, darken(TEAL, 16), ink * 0.7);
  for (let i = 0; i < 6; i++) litBall(g, w * (0.25 + i * 0.1), h * 0.1, w * 0.045, ink * 0.5, CREAM); // a frill
  ringEye(g, w * 0.5, h * 0.82, w * 0.07);
};

const bonnet: Drawer = (g, w, h, ink) => {
  box(g, w * 0.4, h * 0.56, w * 0.2, h * 0.4, w * 0.04, 0x3f4a5a, ink);
  for (let i = 0; i < 9; i++) litBall(g, w / 2 + Math.cos((i / 9) * TAU) * w * 0.28, h * 0.44 + Math.sin((i / 9) * TAU) * w * 0.28, w * 0.09, ink * 0.6, CREAM);
  litBall(g, w / 2, h * 0.44, w * 0.27, ink, CORAL);
};

const biscuit: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + s * 0.32, 0.44], [0.5 + s * 0.48, 0.24], [0.5 + s * 0.48, 0.5], [0.5 + s * 0.36, 0.6]]), CREAM, ink);
  const bite = (a: number) => (a > 5.2 && a < 5.9 ? 0.25 : 0.36);
  shape(g, Array.from({ length: 26 }, (_, i) => v(w / 2 + Math.cos((i / 26) * TAU) * w * bite((i / 26) * TAU), h * 0.52 + Math.sin((i / 26) * TAU) * h * bite((i / 26) * TAU))), 0xdca45c, ink);
  for (const [x, y] of [[0.32, 0.4], [0.46, 0.3], [0.34, 0.66], [0.62, 0.74], [0.74, 0.58]]) g.fillStyle(0x5a3826).fillCircle(w * x, h * y, w * 0.045);
  ringEye(g, w * 0.5, h * 0.52, w * 0.13);
};

// --- The Countess, and Dot ----------------------------------------------------------------

const DRESS = [CORAL, MUSTARD, TEAL, PLUM];

/** The Countess: grand, then showing off, then coming undone. */
function countess(g: G, w: number, h: number, ink: number, mood: 'grand' | 'showing off' | 'undone'): void {
  const lit = mood === 'showing off';
  const wide = lit ? 0.47 : 0.43;
  // The dress: one enormous bell, in patchwork curtains
  const hem: [number, number][] = Array.from({ length: 13 }, (_, i) => [0.5 + wide - (i / 12) * wide * 2, 0.9 + (i % 2 ? 0.035 : 0)]);
  shape(g, p(w, h, [[0.4, 0.36], [0.6, 0.36], [0.5 + wide * 0.8, 0.6], ...hem, [0.5 - wide * 0.8, 0.6]]), PLUM, ink);
  for (let i = 0; i < 4; i++) {
    const [a, b] = [-1 + i * 0.5, -0.5 + i * 0.5];
    shape(g, p(w, h, [[0.5 + a * 0.08, 0.42], [0.5 + b * 0.08, 0.42], [0.5 + b * wide * 0.86, 0.86], [0.5 + a * wide * 0.86, 0.86]]), darken(DRESS[i], 6), ink * 0.6);
  }
  // Rows of lanterns all round it
  for (const [row, count, y] of [[0.34, 4, 0.58], [0.5, 5, 0.7], [0.66, 6, 0.82]] as const) {
    for (let i = 0; i < count; i++) {
      const on = lit || (mood === 'undone' ? (i + count) % 3 === 0 : i % 2 === 0);
      const x = 0.5 + (i / (count - 1) - 0.5) * row * (wide / 0.43) * 1.12;
      if (on) g.fillStyle(GOLD, 0.3).fillCircle(w * x, h * y, w * 0.05);
      litBall(g, w * x, h * y, w * 0.028, ink * 0.7, on ? GOLD : DIM);
    }
  }
  if (mood === 'undone') {
    // Somebody is in there
    g.fillStyle(INK).fillEllipse(w * 0.5, h * 0.68, w * 0.2, h * 0.26);
    g.fillStyle(GOLD, 0.4).fillCircle(w * 0.5, h * 0.7, w * 0.08);
    g.fillStyle(CREAM).fillCircle(w * 0.5, h * 0.7, w * 0.04);
  }
  // Arms, collar, head
  for (const s of [-1, 1]) {
    const hand: [number, number] = lit ? [0.5 + s * 0.4, 0.26] : [0.5 + s * 0.26, 0.52];
    g.lineStyle(ink * 5, INK).lineBetween(w * (0.5 + s * 0.08), h * 0.39, w * hand[0], h * hand[1]);
    g.lineStyle(ink * 3, CREAM).lineBetween(w * (0.5 + s * 0.08), h * 0.39, w * hand[0], h * hand[1]);
    litBall(g, w * hand[0], h * hand[1], w * 0.03, ink, CREAM);
  }
  shape(g, p(w, h, [[0.5, 0.42], [0.3, 0.2], [0.36, 0.38], [0.5, 0.46], [0.64, 0.38], [0.7, 0.2]]), CORAL, ink);
  oval(g, w * 0.5, h * 0.27, w * 0.2, h * 0.21, CREAM, ink);
  litBall(g, w * 0.5, h * 0.27, w * 0.052, ink, lit ? 0xfff0b0 : GOLD);
  g.fillStyle(INK).fillCircle(w * 0.5, h * 0.27, w * 0.02);
  g.lineStyle(ink * 1.2, BRASS).strokeCircle(w * 0.5, h * 0.27, w * 0.066); // the monocle
  shade(g, w * (mood === 'undone' ? 0.54 : 0.5), h * (mood === 'undone' ? 0.1 : 0.13), w * 0.3, h * 0.15, lit ? lighten(GOLD, 4) : MUSTARD, ink);
}

/** Dot: a very small night-light, in a very big collar. */
const dot: Drawer = (g, w, h, ink) => {
  const [x, y, r] = [w * 0.5, h * 0.48, w * 0.1];
  g.fillStyle(GOLD, 0.16).fillCircle(x, y, r * 2);
  shape(g, [v(x - r * 1.5, y - r * 0.3), v(x - r * 0.9, y + r * 0.9), v(x, y + r * 1.4), v(x + r * 0.9, y + r * 0.9), v(x + r * 1.5, y - r * 0.3), v(x + r * 1.1, y + r * 1.5), v(x, y + r * 2), v(x - r * 1.1, y + r * 1.5)], CORAL, ink * 0.8);
  box(g, x - r * 0.62, y + r * 0.6, r * 1.24, r * 0.62, r * 0.16, WOOD, ink * 0.8);
  for (const s of [-1, 1]) box(g, x + s * r * 0.32 - r * 0.16, y + r * 1.16, r * 0.32, r * 0.3, r * 0.1, WOOD, ink * 0.7);
  g.fillStyle(0xffe9b8).fillCircle(x, y, r);
  g.fillStyle(0xfffbe8).fillCircle(x, y, r * 0.66);
  g.lineStyle(ink * 0.9, INK).strokeCircle(x, y, r);
  for (const s of [-1, 1]) {
    g.fillStyle(INK).fillEllipse(x + s * r * 0.34, y - r * 0.02, r * 0.2, r * 0.32);
    g.fillStyle(0xffffff).fillCircle(x + s * r * 0.34 - r * 0.03, y - r * 0.09, r * 0.06);
  }
  g.lineStyle(ink * 0.7, INK).beginPath().arc(x, y + r * 0.5, r * 0.14, Math.PI + 0.4, -0.4).strokePath();
};

const dressJar: Drawer = (g, w, h, ink) => {
  g.fillStyle(GOLD, 0.3).fillCircle(w / 2, h * 0.56, w * 0.46);
  jar(g, w / 2, h * 0.58, w * 0.34, ink, 0xfff0b0, BRASS);
  g.lineStyle(ink * 1.6, INK).strokeCircle(w / 2, h * 0.1, w * 0.06);
};

const fan: Drawer = (g, w, h, ink) => {
  const c = v(w / 2, h * 0.14);
  const tip = (i: number, r: number) => v(c.x + Math.cos(0.35 + (i / 6) * (Math.PI - 0.7)) * r, c.y + Math.sin(0.35 + (i / 6) * (Math.PI - 0.7)) * r);
  for (let i = 0; i < 6; i++) shape(g, [c, tip(i, w * 0.72), tip(i + 1, w * 0.72)], i % 2 ? CORAL : MUSTARD, ink);
  litBall(g, c.x, c.y, w * 0.09, ink, BRASS);
};

// --- Furniture ----------------------------------------------------------------------------

const PROPS: Record<string, Drawer> = {
  pram: (g, w, h, ink) => {
    for (const [x, y, r] of [[0.28, 0.8, 0.12], [0.7, 0.8, 0.08]] as const) litBall(g, w * x, h * y, w * r, ink, 0x3a3346);
    box(g, w * 0.16, h * 0.4, w * 0.66, h * 0.34, w * 0.14, TEAL, ink);
    g.fillStyle(PLUM).slice(w * 0.36, h * 0.42, w * 0.26, Math.PI, TAU).fillPath();
    g.lineStyle(ink, INK).beginPath().arc(w * 0.36, h * 0.42, w * 0.26, Math.PI, TAU).strokePath();
    g.lineStyle(ink * 1.6, BRASS).lineBetween(w * 0.8, h * 0.44, w * 0.94, h * 0.24);
  },
  hedge: (g, w, h, ink) => {
    const green = 0x4f8a5a;
    shape(g, p(w, h, [[0.7, 0.5], [0.94, 0.3], [0.9, 0.46], [0.72, 0.64]]), green, ink);
    g.lineStyle(ink * 4, INK).strokeCircle(w * 0.2, h * 0.54, w * 0.12);
    g.lineStyle(ink * 2, green).strokeCircle(w * 0.2, h * 0.54, w * 0.12);
    litBall(g, w * 0.48, h * 0.56, w * 0.28, ink, green);
    litBall(g, w * 0.48, h * 0.25, w * 0.07, ink, lighten(green, 8));
  },
  teapot: (g, w, h, ink) => {
    shape(g, p(w, h, [[0.68, 0.56], [0.92, 0.28], [0.97, 0.34], [0.78, 0.7]]), CREAM, ink);
    g.lineStyle(ink * 4, INK).strokeCircle(w * 0.18, h * 0.52, w * 0.13);
    g.lineStyle(ink * 2, CREAM).strokeCircle(w * 0.18, h * 0.52, w * 0.13);
    litBall(g, w * 0.46, h * 0.56, w * 0.3, ink, CREAM);
    g.fillStyle(CORAL).fillCircle(w * 0.46, h * 0.6, w * 0.09);
    litBall(g, w * 0.46, h * 0.22, w * 0.07, ink, TEAL);
  },
  doormat: (g, w, h, ink) => {
    box(g, w * 0.1, h * 0.28, w * 0.8, h * 0.46, w * 0.04, darken(WOOD, 4), ink);
    for (const s of [-1, 1]) g.fillStyle(CORAL).fillCircle(w * (0.5 + s * 0.06), h * 0.46, w * 0.075);
    shape(g, p(w, h, [[0.37, 0.49], [0.63, 0.49], [0.5, 0.65]]), CORAL, 0.5);
  },
  chimney: (g, w, h, ink) => {
    for (const [x, y] of [[0.24, 0.6], [0.54, 0.44], [0.8, 0.64]]) {
      box(g, w * (x - 0.12), h * (y - 0.16), w * 0.24, h * 0.34, w * 0.03, 0xa85a4a, ink);
      g.fillStyle(0x2a2432).fillRect(w * (x - 0.06), h * (y - 0.1), w * 0.12, h * 0.1);
    }
    shade(g, w * 0.54, h * 0.28, w * 0.34, h * 0.2, MUSTARD, ink);
  },
  painting: (g, w, h, ink) => {
    box(g, w * 0.08, h * 0.16, w * 0.84, h * 0.66, w * 0.03, BRASS, ink);
    box(g, w * 0.17, h * 0.25, w * 0.66, h * 0.48, 2, 0x3a4a78, ink * 0.7);
    g.fillStyle(WOOD).fillRect(w * 0.26, h * 0.46, w * 0.48, h * 0.04); // the shelf
    g.fillStyle(0x9a6a44).fillCircle(w * 0.34, h * 0.4, w * 0.055); // a bear
    g.fillStyle(CORAL).fillRect(w * 0.46, h * 0.35, w * 0.05, h * 0.11); // a sock
    g.fillStyle(GOLD, 0.5).fillCircle(w * 0.64, h * 0.4, w * 0.08);
    g.fillStyle(CREAM).fillCircle(w * 0.64, h * 0.4, w * 0.04); // and a night-light
  },
  armchair: (g, w, h, ink) => {
    box(g, w * 0.16, h * 0.16, w * 0.68, h * 0.64, w * 0.12, darken(CORAL, 12), ink);
    for (const x of [0.08, 0.76]) box(g, w * x, h * 0.34, w * 0.16, h * 0.5, w * 0.07, CORAL, ink);
    box(g, w * 0.28, h * 0.38, w * 0.44, h * 0.4, w * 0.06, lighten(CORAL, 6), ink * 0.7);
    shape(g, p(w, h, [[0.5, 0.36], [0.64, 0.52], [0.5, 0.68], [0.36, 0.52]]), TEAL, ink * 0.8);
  },
  'coat-stand': (g, w, h, ink) => {
    g.lineStyle(ink * 3, WOOD).lineBetween(w * 0.5, h * 0.06, w * 0.5, h * 0.94);
    shape(g, p(w, h, [[0.36, 0.24], [0.64, 0.24], [0.84, 0.82], [0.5, 0.9], [0.16, 0.82]]), darken(TEAL, 10), ink);
    for (const y of [0.42, 0.56, 0.7]) litBall(g, w * 0.5, h * y, w * 0.03, ink * 0.6, MUSTARD);
    oval(g, w * 0.5, h * 0.17, w * 0.3, h * 0.07, PLUM, ink);
    box(g, w * 0.42, h * 0.05, w * 0.16, h * 0.11, 3, PLUM, ink);
  },
  'lamp-off': (g, w, h, ink) => {
    g.lineStyle(ink * 2.4, INK).lineBetween(w * 0.5, h * 0.4, w * 0.5, h * 0.88);
    oval(g, w * 0.5, h * 0.9, w * 0.4, h * 0.1, BRASS, ink);
    shade(g, w * 0.5, h * 0.28, w * 0.64, h * 0.38, DIM, ink);
  },
  'piano-stool': (g, w, h, ink) => {
    for (const [x, y] of [[0.22, 0.8], [0.78, 0.8]]) litBall(g, w * x, h * y, w * 0.07, ink, WOOD);
    litBall(g, w * 0.5, h * 0.5, w * 0.34, ink, 0xb8443c);
    litBall(g, w * 0.5, h * 0.5, w * 0.05, ink * 0.7, GOLD);
  },
  'cake-stand': (g, w, h, ink) => {
    for (const [y, r] of [[0.78, 0.42], [0.5, 0.31], [0.26, 0.2]] as const) {
      oval(g, w * 0.5, h * y, w * r * 2, h * r * 0.6, CREAM, ink);
      for (const k of y === 0.5 ? [-0.6, 0.6] : [-0.6, 0, 0.6]) litBall(g, w * (0.5 + k * r), h * (y - 0.05), w * 0.065, ink * 0.7, [CORAL, MUSTARD, TEAL][Math.round(k + 1)]);
    }
  },
  'jar-shelf': (g, w, h, ink) => {
    box(g, w * 0.04, h * 0.62, w * 0.92, h * 0.12, 4, WOOD, ink);
    for (let i = 0; i < 4; i++) jar(g, w * (0.17 + i * 0.22), h * 0.48, w * 0.09, ink * 0.8, GOLD, [CORAL, TEAL, MUSTARD, PLUM][i]);
  },
  'star-jar': (g, w, h, ink) => {
    jar(g, w * 0.5, h * 0.56, w * 0.34, ink, darken(GOLD, 6), CORAL);
    star(g, w * 0.5, h * 0.58, w * 0.2, CREAM, ink * 0.8);
  },
  'biscuit-tin': (g, w, h, ink) => {
    litBall(g, w * 0.5, h * 0.5, w * 0.42, ink, TEAL);
    g.fillStyle(0x2a2432).fillCircle(w * 0.5, h * 0.5, w * 0.34);
    for (const [x, y] of [[0.38, 0.38], [0.62, 0.4], [0.5, 0.6], [0.32, 0.58], [0.68, 0.62]]) litBall(g, w * x, h * y, w * 0.1, ink * 0.7, 0xdca45c);
  },
};

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x8a6a5a, trim: 0x5a4058, junk: [MUSTARD, TEAL, CORAL, CREAM] };

/** A chimney and four little windows on the doll's house roof. */
const roof: Touch = (g, w, h, ink) => {
  box(g, w * 0.66, h * 0.16, w * 0.12, h * 0.14, 2, 0xa85a4a, ink);
  for (const x of [0.28, 0.72]) box(g, w * (x - 0.05), h * 0.62, w * 0.1, h * 0.1, 2, GOLD, ink * 0.7);
};

export const ARK_LOOKS: Record<string, Drawer> = {
  ...groundLooks('ark', { heap: 'lamp-heap', turret: 'candle-cannon', base: 'dolls-house' }, COLORS, { base: roof, barrels: 1 }),
  ...Object.fromEntries(Object.entries(PROPS).map(([name, draw]) => [`prop-ark-${name}`, draw])),
  'bg-ark-garden-far': garden,
  'bg-ark-corridor-far': corridor,
  'bg-ark-ballroom-far': ballroom,
  'bg-ark-lamproom-far': lamproom,
  'bg-ark-tearoom-far': tearoom,
  'bg-ark-mid': curtains,
  'ground-ark-lantern': (g, w, h, ink) => tableLamp(g, w, h, ink, DIM, 0x6a6a84),
  'ground-ark-lantern-lit': (g, w, h, ink) => tableLamp(g, w, h, ink, 0xf6b84a, 0xfff6d8),
  'enemy-ark-teacup': teacup,
  'enemy-ark-duster': duster,
  'enemy-ark-butler': butler,
  'enemy-ark-lamppost': lamppost,
  'enemy-ark-music-box': musicBox,
  'enemy-ark-jar': jarGuard,
  'enemy-ark-croquet': croquet,
  'enemy-ark-piano': piano,
  'enemy-ark-note': note,
  'enemy-ark-pram': pram,
  'enemy-ark-pram-turret': bonnet,
  'enemy-ark-biscuit': biscuit,
  'boss-ark-candela': (g, w, h, ink) => countess(g, w, h, ink, 'grand'),
  'boss-ark-candela-attack': (g, w, h, ink) => countess(g, w, h, ink, 'showing off'),
  'boss-ark-candela-damaged': (g, w, h, ink) => countess(g, w, h, ink, 'undone'),
  'boss-ark-dot': dot,
  'bosspart-ark-dress-jar': dressJar,
  'bosspart-ark-fan': fan,
  'bosspart-ark-jar': (g, w, h, ink) => jar(g, w / 2, h * 0.56, w * 0.36, ink, 0xe0483c, METAL_LIGHT),
  'bosspart-ark-lamp': moonLamp(DIM, 0x6a6a84),
  'bosspart-ark-lamp-stub': moonLamp(0xf6b84a, 0xfff6d8),
};
