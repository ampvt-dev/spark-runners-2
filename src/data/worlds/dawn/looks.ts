/**
 * THE SNOOZE'S LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the rug    → wide woven stripes       the quilt → patchwork
 *   the sky    → lilac and rose, with gold coming in at the edges
 *   plus the bedtime things, the robots, and Lord Snooze (cross, yawning, and hiding)
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, box, darken, fluffy, lighten, oval, pts, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';

const WOOL = 0xf4ead8;
const BRASS = 0xe0b04a;
const CORAL = 0xe46a53;
const TEAL = 0x4a9a98;
const PLUM = 0x7a4f8a;
const BLUE = 0x5a78b8;
const MUSTARD = 0xd8a83c;
const COCOA = 0x7a4a32;
const WOOD = 0x9a6a44;
const TIN = 0x4a4a62;
const GOLD = 0xffd27a;
const TAU = Math.PI * 2;

/** A five-pointed star's corners. */
const star = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => v(x + Math.cos(-Math.PI / 2 + (i * Math.PI) / 5) * r * (i % 2 ? 0.55 : 1), y + Math.sin(-Math.PI / 2 + (i * Math.PI) / 5) * r * (i % 2 ? 0.55 : 1)));

/** A plump pillow: a square with its sides sucked in a bit and its corners out. */
const plump = (x: number, y: number, rw: number, rh: number) =>
  Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * TAU;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const out = 1 / Math.max(Math.abs(c), Math.abs(s)) ** 0.82;
    return v(x + c * out * rw, y + s * out * rh);
  });

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const rug: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  const bands = [color, darken(color, 4), 0x3a5a6c, darken(color, 4), lighten(color, 3), darken(color, 4), 0x3a5a6c, darken(color, 4), color];
  bands.forEach((c, i) => g.fillStyle(c).fillRect((i * w) / bands.length, 0, w / bands.length + 1, h));
  for (let y = 0; y < h; y += 12) g.fillStyle(0x000000, 0.08).fillRect(0, y, w, 3); // the weave
  for (let i = 1; i < bands.length; i++) strip(g, h, (y) => (i * w) / bands.length + wave(h, y, 3, 24, i), () => 2, lighten(color, 10), 0.5);
  for (let i = 0; i < 18; i++) g.fillStyle(0xd8b484, 0.7).fillCircle(i % 2 ? w * (0.84 + rand() * 0.14) : w * rand() * 0.16, 12 + rand() * (h - 24), 2 + rand() * 4); // biscuit crumbs
};

const quilt: Drawer = (g, w, h, _ink, color, key) => {
  const [cols, rows] = [6, 9];
  const [pw, ph] = [w / cols, h / rows];
  const shades = [color, 0x4c5486, 0x74505e, 0x6a5c4c, darken(color, 5)];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const pick = seeded(`${key}${r}-${c}`);
      const tone = shades[Math.floor(pick() * shades.length)];
      g.fillStyle(tone).fillRect(c * pw, r * ph, pw + 1, ph + 1);
      g.fillStyle(lighten(tone, 3), 0.8).fillRoundedRect(c * pw + 12, r * ph + 12, pw - 24, ph - 24, 22); // puffed up in the middle
      if (pick() > 0.72) g.fillStyle(lighten(tone, 9)).fillPoints(star((c + 0.5) * pw, (r + 0.5) * ph, 22), true);
    }
  }
  // Little running stitches down every seam
  for (let c = 0; c <= cols; c++) for (let y = 6; y < h; y += 24) g.lineStyle(2, WOOL, 0.22).lineBetween(c * pw + 6, y, c * pw + 6, y + 12);
  for (let r = 0; r < rows; r++) for (let x = 6; x < w; x += 24) g.lineStyle(2, WOOL, 0.22).lineBetween(x, r * ph + 6, x + 12, r * ph + 6);
};

const morningSky: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) strip(g, h, (y) => w * (0.14 + i * 0.145) + wave(h, y, 26, 2, i * 1.7), (y) => 34 + wave(h, y, 12, 3, i), i % 2 ? 0xa87a98 : 0x7c6494, 0.45);
  for (const side of [0, 1]) for (let i = 0; i < 4; i++) strip(g, h, () => side * w, (y) => w * (0.2 - i * 0.045) + wave(h, y, 14, 2, side * 2 + i), [0xc08a80, 0xd89a78, 0xe8b070, 0xf6c876][i], 0.5); // here comes the sun
  for (let i = 0; i < 16; i++) g.fillStyle(0xffffff, 0.25 + rand() * 0.3).fillCircle(w * (0.2 + rand() * 0.6), 10 + rand() * (h - 20), 1.5 + rand() * 2);
};

/** The hanging edge of a blanket, with a fringe. */
const blanketEdge: Drawer = (g, w, h, ink, color) => {
  for (const side of [0, 1]) {
    const x = side ? w : 0;
    const dir = side ? -1 : 1;
    for (let i = 0; i < 36; i++) {
      const y = ((i + 0.5) / 36) * h;
      g.lineStyle(ink * 2.4, INK).lineBetween(x + dir * w * 0.1, y, x + dir * w * 0.165, y + 8);
      g.lineStyle(ink * 1.2, WOOL).lineBetween(x + dir * w * 0.1, y, x + dir * w * 0.16, y + 7); // the fringe
    }
    strip(g, h, () => x, (y) => w * 0.12 + wave(h, y, 8, 4, side * 2), INK);
    strip(g, h, () => x, (y) => w * 0.12 - ink * 1.6 + wave(h, y, 8, 4, side * 2), color);
    for (const k of [0.09, 0.045]) strip(g, h, () => x + dir * w * k, () => 7, WOOL, 0.8);
  }
};

const pillowWall: Drawer = (g, w, h, ink, color, key) => {
  for (let i = 0; i < 14; i++) {
    const side = i % 2;
    const pick = seeded(`${key}${i}`);
    const tone = [color, 0xb8c4dc, 0xd8b0a8][Math.floor(pick() * 3)];
    const x = side ? w * 0.965 : w * 0.035;
    wrapY(h, ((i + 0.5) / 14) * h, h * 0.1, (y) => {
      shape(g, plump(x, y, w * 0.085, h * 0.066), tone, ink);
      g.fillStyle(lighten(tone, 6), 0.8).fillEllipse(x, y - h * 0.015, w * 0.09, h * 0.05);
      g.fillStyle(darken(tone, 20)).fillCircle(side ? w * 0.93 : w * 0.07, y, w * 0.007);
    });
  }
};

/** The turned-back duvet, lit gold from underneath. */
const duvetEdge: Drawer = (g, w, h, ink, color, key) => {
  for (const pass of [0, 1, 2]) {
    for (let i = 0; i < 22; i++) {
      const side = i % 2;
      const r = w * (0.075 + seeded(`${key}${i}`)() * 0.025);
      const x = side ? w * 0.985 : w * 0.015;
      wrapY(h, ((i + 0.5) / 22) * h, r * 1.5, (y) => {
        if (pass === 0) g.fillStyle(INK).fillCircle(x, y, r * 1.1 + ink);
        if (pass === 1) g.fillStyle(GOLD).fillCircle(x, y, r * 1.1);
        if (pass === 2) g.fillStyle(lighten(color, (i % 3) * 2)).fillCircle(side ? x + r * 0.2 : x - r * 0.2, y, r);
      });
    }
  }
};

// --- Robots -------------------------------------------------------------------------------

const moonLamp = (glass: number, shine: number): Drawer => (g, w, h, ink) => {
  g.fillStyle(0x000000, 0.28).fillEllipse(w * 0.53, h * 0.66, w * 0.76, h * 0.6);
  box(g, w * 0.34, h * 0.74, w * 0.32, h * 0.16, w * 0.05, WOOD, ink);
  litBall(g, w / 2, h * 0.44, w * 0.35, ink, glass);
  g.fillStyle(shine).fillCircle(w * 0.46, h * 0.42, w * 0.2);
  for (const [x, y, r] of [[0.62, 0.34, 0.05], [0.66, 0.52, 0.035], [0.4, 0.62, 0.045]]) g.fillStyle(darken(glass, 8)).fillCircle(w * x, h * y, w * r); // craters
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.37, h * 0.28, w * 0.1, h * 0.05);
};

const sheep: Drawer = (g, w, h, ink) => {
  for (const x of [0.28, 0.42, 0.58, 0.72]) box(g, w * (x - 0.045), h * 0.74, w * 0.09, h * 0.18, w * 0.03, TIN, ink);
  fluffy(g, w / 2, h * 0.5, w * 0.43, h * 0.34, WOOL, ink, 11);
  for (const s of [-1, 1]) oval(g, w * (0.5 + s * 0.26), h * 0.42, w * 0.16, h * 0.09, TIN, ink);
  oval(g, w / 2, h * 0.5, w * 0.4, h * 0.42, TIN, ink);
  ringEye(g, w / 2, h * 0.47, w * 0.13);
  fluffy(g, w / 2, h * 0.26, w * 0.15, h * 0.08, WOOL, ink * 0.8, 7);
};

const slipper: Drawer = (g, w, h, ink) => {
  shape(g, pts(w, h, [[0.26, 0.2], [0.74, 0.2], [0.78, 0.56], [0.74, 0.82], [0.6, 0.95], [0.4, 0.95], [0.26, 0.82], [0.22, 0.56]]), CORAL, ink);
  for (const k of [0.38, 0.5, 0.62]) g.lineStyle(ink, darken(CORAL, 14)).lineBetween(w * k, h * 0.5, w * k, h * 0.92);
  g.lineStyle(ink, MUSTARD).lineBetween(w * 0.24, h * 0.56, w * 0.76, h * 0.56);
  oval(g, w / 2, h * 0.26, w * 0.34, h * 0.28, darken(COCOA, 8), ink);
  fluffy(g, w / 2, h * 0.16, w * 0.34, h * 0.11, WOOL, ink * 0.8, 9);
  ringEye(g, w / 2, h * 0.73, w * 0.14);
  g.lineStyle(ink * 1.6, INK).lineBetween(w * 0.34, h * 0.56, w * 0.47, h * 0.62).lineBetween(w * 0.66, h * 0.56, w * 0.53, h * 0.62); // cross eyebrows
};

const CAP: readonly (readonly [number, number])[] = [[0.18, 0.72], [0.28, 0.36], [0.5, 0.14], [0.74, 0.16], [0.9, 0.42], [0.76, 0.36], [0.74, 0.5], [0.82, 0.72]];

const nightcap: Drawer = (g, w, h, ink) => {
  shape(g, pts(w, h, CAP), BLUE, ink);
  g.lineStyle(ink * 2.4, WOOL).lineBetween(w * 0.32, h * 0.4, w * 0.72, h * 0.46).lineBetween(w * 0.46, h * 0.24, w * 0.74, h * 0.28);
  fluffy(g, w * 0.89, h * 0.46, w * 0.09, w * 0.09, WOOL, ink * 0.8, 7);
  box(g, w * 0.12, h * 0.66, w * 0.76, h * 0.2, w * 0.09, WOOL, ink);
  ringEye(g, w * 0.5, h * 0.58, w * 0.15);
};

const littleAlarm: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) {
    g.lineStyle(ink * 3, INK).lineBetween(w * (0.5 + s * 0.2), h * 0.8, w * (0.5 + s * 0.28), h * 0.94);
    litBall(g, w * (0.5 + s * 0.23), h * 0.17, w * 0.13, ink, BRASS);
  }
  box(g, w * 0.46, h * 0.04, w * 0.08, h * 0.14, w * 0.02, CORAL, ink);
  litBall(g, w / 2, h * 0.53, w * 0.37, ink, BRASS);
  oval(g, w / 2, h * 0.53, w * 0.58, h * 0.58, WOOL, ink * 0.8);
  for (let i = 0; i < 12; i++) g.fillStyle(INK).fillCircle(w / 2 + Math.cos((i / 12) * TAU) * w * 0.24, h * 0.53 + Math.sin((i / 12) * TAU) * w * 0.24, w * 0.014);
  g.lineStyle(ink * 1.6, INK).lineBetween(w / 2, h * 0.53, w * 0.7, h * 0.4).lineBetween(w / 2, h * 0.53, w * 0.36, h * 0.36);
  ringEye(g, w / 2, h * 0.55, w * 0.13);
};

const bottle: Drawer = (g, w, h, ink) => {
  for (const [x, r] of [[0.4, 0.05], [0.54, 0.065], [0.64, 0.045]]) g.fillStyle(0xffffff, 0.55).fillCircle(w * x, h * 0.07, w * r); // steam
  box(g, w * 0.4, h * 0.1, w * 0.2, h * 0.16, w * 0.03, MUSTARD, ink);
  box(g, w * 0.19, h * 0.22, w * 0.62, h * 0.7, w * 0.2, CORAL, ink);
  for (let i = 0; i < 4; i++) g.lineStyle(ink, darken(CORAL, 12)).lineBetween(w * (0.32 + i * 0.12), h * 0.62, w * (0.32 + i * 0.12), h * 0.84);
  ringEye(g, w / 2, h * 0.43, w * 0.14);
  oval(g, w / 2, h * 0.61, w * 0.12, h * 0.07, COCOA, ink * 0.8); // ...burp
};

const pillow: Drawer = (g, w, h, ink) => {
  shape(g, pts(w, h, [[0.8, 0.16], [0.94, 0.02], [0.92, 0.18]]), 0xffffff, ink * 0.7);
  shape(g, plump(w / 2, h / 2, w * 0.35, h * 0.31), WOOL, ink);
  for (const x of [0.26, 0.38, 0.62, 0.74]) g.lineStyle(ink * 0.9, BLUE, 0.7).lineBetween(w * x, h * 0.24, w * x, h * 0.76);
  ringEye(g, w / 2, h * 0.46, w * 0.14);
  g.lineStyle(ink, INK).lineBetween(w * 0.42, h * 0.68, w * 0.58, h * 0.68);
  for (const s of [-1, 1]) litBall(g, w * (0.5 + s * 0.38), h * 0.68, w * 0.09, ink, TIN); // fists up!
};

const feather: Drawer = (g, w, h, ink) => {
  shape(g, pts(w, h, [[0.5, 0.06], [0.68, 0.16], [0.74, 0.38], [0.66, 0.5], [0.7, 0.6], [0.56, 0.74], [0.44, 0.74], [0.3, 0.58], [0.36, 0.5], [0.26, 0.36], [0.34, 0.16]]), 0xffffff, ink);
  g.lineStyle(ink * 1.2, 0xb8c4dc).lineBetween(w * 0.5, h * 0.14, w * 0.5, h * 0.74);
  g.lineStyle(ink * 2.4, INK).lineBetween(w * 0.5, h * 0.74, w * 0.5, h * 0.94);
  ringEye(g, w / 2, h * 0.46, w * 0.13);
};

/** Quilted squares on a puffy shape. */
function puffs(g: G, x: number, y: number, w: number, h: number, cols: number, rows: number, ink: number): void {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      box(g, x + (c * w) / cols, y + (r * h) / rows, w / cols - 1, h / rows - 1, w / cols / 3.2, (r + c) % 2 ? PLUM : BLUE, ink * 0.7);
      g.fillStyle(0xffffff, 0.16).fillEllipse(x + ((c + 0.42) * w) / cols, y + ((r + 0.32) * h) / rows, (w / cols) * 0.5, (h / rows) * 0.26);
    }
  }
}

const bigDuvet: Drawer = (g, w, h, ink) => {
  for (const x of [0.36, 0.64]) oval(g, w * x, h * 0.9, w * 0.16, h * 0.11, TIN, ink);
  box(g, w * 0.08, h * 0.16, w * 0.84, h * 0.7, w * 0.18, darken(PLUM, 14), ink * 1.6);
  puffs(g, w * 0.11, h * 0.19, w * 0.78, h * 0.64, 4, 3, ink);
  oval(g, w / 2, h * 0.5, w * 0.46, h * 0.28, darken(PLUM, 22), ink);
  ringEye(g, w / 2, h * 0.5, w * 0.12);
  g.fillStyle(darken(PLUM, 22)).fillRect(w * 0.36, h * 0.37, w * 0.28, h * 0.08); // half asleep
  g.lineStyle(ink, INK).lineBetween(w * 0.36, h * 0.45, w * 0.64, h * 0.45);
};

const trolley: Drawer = (g, w, h, ink) => {
  for (const [x, y] of [[0.14, 0.2], [0.86, 0.2], [0.14, 0.8], [0.86, 0.8]]) litBall(g, w * x, h * y, w * 0.09, ink, BRASS);
  box(g, w * 0.16, h * 0.08, w * 0.68, h * 0.84, w * 0.08, WOOD, ink);
  box(g, w * 0.24, h * 0.16, w * 0.52, h * 0.62, w * 0.05, WOOL, ink * 0.6);
  for (const x of [0.36, 0.64]) {
    litBall(g, w * x, h * 0.22, w * 0.1, ink * 0.8, TEAL);
    g.fillStyle(COCOA).fillCircle(w * x, h * 0.22, w * 0.06);
  }
  ringEye(g, w * 0.5, h * 0.86, w * 0.08);
};

const teapotLid: Drawer = (g, w, h, ink) => {
  box(g, w * 0.41, h * 0.55, w * 0.18, h * 0.41, w * 0.05, darken(TEAL, 8), ink);
  litBall(g, w / 2, h * 0.44, w * 0.32, ink, TEAL);
  litBall(g, w / 2, h * 0.44, w * 0.11, ink, MUSTARD);
};

// --- Lord Snooze --------------------------------------------------------------------------

/** His nightcap, flopped over or blown back. */
function lordsCap(g: G, w: number, h: number, ink: number, blown: boolean): void {
  const tip: [number, number] = blown ? [0.94, 0.1] : [0.84, 0.34];
  shape(g, pts(w, h, [[0.3, 0.26], [0.36, 0.1], [0.5, 0.02], [0.66, 0.03], [tip[0], tip[1] - 0.04], [tip[0] - 0.03, tip[1]], [0.68, 0.14], [0.7, 0.26]]), BLUE, ink);
  for (const [a, b, c, d] of [[0.36, 0.15, 0.66, 0.17], [0.46, 0.06, 0.67, 0.08]]) g.lineStyle(ink * 2.2, WOOL).lineBetween(w * a, h * b, w * c, h * d);
  fluffy(g, w * tip[0], h * tip[1], w * 0.045, w * 0.045, WOOL, ink, 8);
  box(g, w * 0.27, h * 0.2, w * 0.46, h * 0.08, w * 0.04, WOOL, ink);
}

function lordSnooze(g: G, w: number, h: number, ink: number, yawning: boolean): void {
  for (const s of [-1, 1]) oval(g, w * (0.5 + s * 0.17), h * 0.94, w * 0.2, h * 0.09, CORAL, ink); // slippers
  litBall(g, w / 2, h * 0.56, w * 0.38, ink * 1.3, BRASS);
  oval(g, w / 2, h * 0.54, w * 0.62, h * 0.6, WOOL, ink);
  for (let i = 0; i < 12; i++) g.fillStyle(INK).fillCircle(w / 2 + Math.cos((i / 12) * TAU) * w * 0.265, h * 0.54 + Math.sin((i / 12) * TAU) * h * 0.255, w * (i % 3 ? 0.008 : 0.014));
  // The dressing gown's collar
  for (const s of [-1, 1]) shape(g, pts(w, h, [[0.5, 0.94], [0.5 + s * 0.34, 0.74], [0.5 + s * 0.38, 0.84], [0.5 + s * 0.16, 0.95]]), PLUM, ink);
  litBall(g, w / 2, h * 0.91, w * 0.022, ink * 0.8, MUSTARD);
  // The clock hands: a very fine moustache
  for (const s of [-1, 1]) {
    const end = yawning ? [0.5 + s * 0.26, 0.4] : [0.5 + s * 0.24, 0.66];
    g.lineStyle(ink * 2.4, INK).lineBetween(w * (0.5 + s * 0.03), h * 0.56, w * end[0], h * end[1]);
    litBall(g, w * end[0], h * end[1], w * 0.018, ink * 0.6, INK);
  }
  ringEye(g, w / 2, h * 0.46, w * 0.095);
  const lid = (y: number, tall: number) => g.fillStyle(darken(WOOL, 8)).fillRect(w * 0.385, h * y, w * 0.23, h * tall);
  lid(0.36, yawning ? 0.09 : 0.06);
  g.lineStyle(ink * 1.2, INK).lineBetween(w * 0.385, h * (yawning ? 0.45 : 0.42), w * 0.615, h * (yawning ? 0.45 : 0.42));
  if (yawning) {
    lid(0.485, 0.05);
    g.lineStyle(ink * 1.2, INK).lineBetween(w * 0.385, h * 0.485, w * 0.615, h * 0.485);
    oval(g, w / 2, h * 0.68, w * 0.2, h * 0.19, 0x4a2438, ink);
    oval(g, w / 2, h * 0.735, w * 0.11, h * 0.06, CORAL, 0);
  } else {
    g.lineStyle(ink * 1.3, INK).beginPath().arc(w / 2, h * 0.76, w * 0.07, Math.PI + 0.4, -0.4).strokePath();
  }
  lordsCap(g, w, h, ink, yawning);
}

/** Under the duvet. You can't see him. (You can see him.) */
const hiding: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) oval(g, w * (0.5 + s * 0.17), h * 0.94, w * 0.2, h * 0.09, CORAL, ink);
  g.lineStyle(ink * 1.4, INK).strokePoints(Array.from({ length: 24 }, (_, i) => v(w * (0.9 + Math.cos(i * 0.9) * 0.025), h * (0.5 - i * 0.008))), false); // a spring
  shape(g, pts(w, h, [[0.1, 0.92], [0.08, 0.5], [0.2, 0.24], [0.4, 0.12], [0.6, 0.12], [0.8, 0.24], [0.92, 0.5], [0.9, 0.92]]), darken(PLUM, 12), ink * 1.4);
  puffs(g, w * 0.14, h * 0.52, w * 0.72, h * 0.38, 5, 3, ink);
  puffs(g, w * 0.26, h * 0.18, w * 0.48, h * 0.14, 4, 1, ink);
  oval(g, w / 2, h * 0.46, w * 0.46, h * 0.28, 0x2a1c38, ink);
  ringEye(g, w / 2, h * 0.46, w * 0.095);
  for (const s of [-1, 1]) for (const k of [0, 1]) litBall(g, w * (0.5 + s * (0.15 + k * 0.055)), h * 0.595, w * 0.028, ink * 0.8, BRASS); // holding on tight
  shape(g, pts(w, h, [[0.34, 0.14], [0.5, 0.06], [0.72, 0.08], [0.82, 0.14], [0.66, 0.17]]), BLUE, ink);
  fluffy(g, w * 0.83, h * 0.15, w * 0.04, w * 0.04, WOOL, ink, 8);
};

const PROPS: Record<string, Drawer> = {
  mug: (g, w, h, ink) => {
    g.lineStyle(w * 0.11, INK).strokeCircle(w * 0.8, h * 0.5, w * 0.13);
    g.lineStyle(w * 0.07, TEAL).strokeCircle(w * 0.8, h * 0.5, w * 0.13);
    litBall(g, w * 0.44, h / 2, w * 0.37, ink, TEAL);
    oval(g, w * 0.44, h / 2, w * 0.56, h * 0.56, COCOA, ink * 0.8);
    box(g, w * 0.4, h * 0.42, w * 0.18, h * 0.16, w * 0.05, WOOL, ink * 0.7);
  },
  book: (g, w, h, ink) => {
    box(g, w * 0.1, h * 0.2, w * 0.8, h * 0.6, w * 0.03, WOOL, ink);
    for (const s of [0, 1]) box(g, w * (0.08 + s * 0.43), h * 0.16, w * 0.41, h * 0.6, w * 0.03, PLUM, ink);
    g.fillStyle(GOLD).fillCircle(w * 0.71, h * 0.46, w * 0.1);
    g.fillStyle(PLUM).fillCircle(w * 0.75, h * 0.43, w * 0.085);
  },
  'slipper-pair': (g, w, h, ink) => {
    for (const [x, c] of [[0.3, CORAL], [0.7, TEAL]] as const) {
      box(g, w * (x - 0.16), h * 0.12, w * 0.32, h * 0.76, w * 0.15, c, ink);
      for (const k of [-0.07, 0.07]) g.lineStyle(ink * 0.8, darken(c, 14)).lineBetween(w * (x + k), h * 0.16, w * (x + k), h * 0.48);
      oval(g, w * x, h * 0.66, w * 0.22, h * 0.32, darken(c, 22), ink * 0.8);
    }
  },
  'moon-cushion': (g, w, h, ink) => {
    const moon = [...Array.from({ length: 17 }, (_, i) => -2.2 + (i / 16) * 4.4).map((a) => v(w * 0.44 - Math.cos(a) * -w * 0.4, h / 2 + Math.sin(a) * h * 0.42)), ...Array.from({ length: 13 }, (_, i) => 1.75 - (i / 12) * 3.5).map((a) => v(w * 0.28 + Math.cos(a) * w * 0.3, h / 2 + Math.sin(a) * h * 0.34))];
    shape(g, moon, MUSTARD, ink);
    g.lineStyle(ink, INK).beginPath().arc(w * 0.7, h * 0.44, w * 0.05, 0.2, Math.PI - 0.2).strokePath();
  },
  'star-cushion': (g, w, h, ink) => {
    shape(g, star(w / 2, h * 0.53, w * 0.45), WOOL, ink);
    g.fillStyle(0xffffff, 0.5).fillEllipse(w * 0.44, h * 0.42, w * 0.2, h * 0.14);
    box(g, w * 0.52, h * 0.5, w * 0.13, h * 0.13, 2, CORAL, ink * 0.6);
  },
  teapot: (g, w, h, ink) => {
    g.lineStyle(w * 0.1, INK).strokeCircle(w * 0.15, h * 0.52, w * 0.1);
    g.lineStyle(w * 0.06, CORAL).strokeCircle(w * 0.15, h * 0.52, w * 0.1);
    shape(g, pts(w, h, [[0.74, 0.44], [0.96, 0.24], [0.98, 0.36], [0.78, 0.64]]), CORAL, ink);
    litBall(g, w * 0.48, h * 0.54, w * 0.33, ink, CORAL);
    for (let i = 0; i < 4; i++) g.lineStyle(ink * 2, i % 2 ? MUSTARD : WOOL).lineBetween(w * 0.2, h * (0.42 + i * 0.08), w * 0.76, h * (0.42 + i * 0.08)); // knitted
    litBall(g, w * 0.48, h * 0.2, w * 0.06, ink, WOOL);
  },
  'pink-cloud': (g, w, h) => {
    fluffy(g, w / 2, h * 0.56, w * 0.42, h * 0.24, GOLD, 0, 10);
    fluffy(g, w / 2, h * 0.49, w * 0.42, h * 0.24, 0xf0b8b8, 0, 10);
  },
  sunbeam: (g, w, h) => {
    for (let i = 6; i > 0; i--) g.fillStyle(GOLD, 0.07).fillEllipse(w / 2, h / 2, w * 0.15 * i, h * 0.15 * i);
    for (let i = 0; i < 9; i++) g.fillStyle(0xffffff, 0.6).fillCircle(w * (0.5 + Math.cos(i * 2.4) * 0.035 * i), h * (0.5 + Math.sin(i * 2.4) * 0.035 * i), w * 0.012);
  },
};

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x8a94bc, trim: 0x5a5480, junk: [WOOL, CORAL, BLUE, MUSTARD] };

/** Warm light in the windows of the Blanket Fort, and a paper flag on top. */
const tent: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 1.4, INK).lineBetween(w * 0.74, h * 0.34, w * 0.74, h * 0.1);
  shape(g, pts(w, h, [[0.74, 0.1], [0.92, 0.16], [0.74, 0.23]]), MUSTARD, ink * 0.7);
  for (const x of [0.28, 0.72]) shape(g, pts(w, h, [[x - 0.07, 0.74], [x, 0.58], [x + 0.07, 0.74]]), GOLD, ink * 0.7);
};

export const DAWN_LOOKS: Record<string, Drawer> = {
  ...groundLooks('dawn', { heap: 'pillow-heap', turret: 'cocoa-cannon', base: 'blanket-fort' }, COLORS, { base: tent, barrels: 1 }),
  ...Object.fromEntries(Object.entries(PROPS).map(([name, draw]) => [`prop-dawn-${name}`, draw])),
  'bg-dawn-rug-far': rug,
  'bg-dawn-quilt-far': quilt,
  'bg-dawn-sky-far': morningSky,
  'bg-dawn-mid': blanketEdge,
  'bg-dawn-pillow-mid': pillowWall,
  'bg-dawn-sky-mid': duvetEdge,
  'ground-dawn-lantern': moonLamp(0x4c4a66, 0x5e5e7a),
  'ground-dawn-lantern-lit': moonLamp(0xf6b84a, 0xfff6d8),
  'enemy-dawn-sheep': sheep,
  'enemy-dawn-slipper': slipper,
  'enemy-dawn-nightcap': nightcap,
  'enemy-dawn-clock': littleAlarm,
  'enemy-dawn-bottle': bottle,
  'enemy-dawn-pillow': pillow,
  'enemy-dawn-feather': feather,
  'enemy-dawn-duvet': bigDuvet,
  'enemy-dawn-trolley': trolley,
  'enemy-dawn-trolley-turret': teapotLid,
  'boss-dawn-lord-snooze': (g, w, h, ink) => lordSnooze(g, w, h, ink, false),
  'boss-dawn-lord-snooze-attack': (g, w, h, ink) => lordSnooze(g, w, h, ink, true),
  'boss-dawn-lord-snooze-damaged': hiding,
  'bosspart-dawn-bell': (g, w, h, ink) => {
    box(g, w * 0.43, h * 0.6, w * 0.14, h * 0.36, w * 0.03, TIN, ink);
    litBall(g, w / 2, h * 0.44, w * 0.38, ink, BRASS);
    g.lineStyle(ink, darken(BRASS, 16)).strokeCircle(w / 2, h * 0.44, w * 0.26);
    litBall(g, w / 2, h * 0.44, w * 0.08, ink * 0.8, CORAL);
  },
  'bosspart-dawn-hand': (g, w, h, ink) => {
    box(g, w * 0.44, h * 0.1, w * 0.12, h * 0.66, w * 0.03, TIN, ink);
    shape(g, pts(w, h, [[0.5, 0.98], [0.72, 0.78], [0.62, 0.66], [0.38, 0.66], [0.28, 0.78]]), TIN, ink);
    litBall(g, w / 2, h * 0.12, w * 0.15, ink, BRASS);
  },
  'bosspart-dawn-pillow': (g, w, h, ink) => {
    shape(g, plump(w / 2, h / 2, w * 0.34, h * 0.34), WOOL, ink);
    litBall(g, w / 2, h / 2, w * 0.11, ink * 0.8, 0xe0483c);
  },
};

/** Lord Snooze's face in the story: the same clock, close up. */
export const snoozePortrait: Drawer = (g, w, h, ink, _color, key) => {
  g.fillStyle(0x2a2a52).fillCircle(w / 2, h / 2, w / 2);
  const happy = key.endsWith('happy');
  litBall(g, w / 2, h * 0.56, w * 0.36, ink, BRASS);
  oval(g, w / 2, h * 0.55, w * 0.58, h * 0.58, WOOL, ink);
  for (const s of [-1, 1]) g.lineStyle(ink * 2, INK).lineBetween(w * (0.5 + s * 0.03), h * 0.6, w * (0.5 + s * 0.22), h * (happy ? 0.54 : 0.68));
  ringEye(g, w / 2, h * 0.48, w * 0.1);
  if (!happy) {
    g.fillStyle(darken(WOOL, 8)).fillRect(w * 0.38, h * 0.37, w * 0.24, h * 0.075);
    g.lineStyle(ink, INK).lineBetween(w * 0.38, h * 0.445, w * 0.62, h * 0.445);
  }
  g.lineStyle(ink, INK).beginPath().arc(w / 2, h * (happy ? 0.67 : 0.76), w * 0.07, happy ? 0.2 : Math.PI + 0.3, happy ? Math.PI - 0.2 : -0.3).strokePath();
  shape(g, pts(w, h, [[0.3, 0.28], [0.38, 0.12], [0.56, 0.05], [0.8, 0.16], [0.86, 0.34], [0.72, 0.22], [0.7, 0.28]]), BLUE, ink);
  fluffy(g, w * 0.86, h * 0.36, w * 0.045, w * 0.045, WOOL, ink * 0.8, 7);
  box(g, w * 0.27, h * 0.24, w * 0.46, h * 0.08, w * 0.04, WOOL, ink);
};
