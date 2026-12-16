/**
 * THE DARK DRAWER'S LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   down the back    → wooden boards, pencil doodles, one sticky ring
 *   the button box   → a floor of buttons
 *   under the fluff  → soft grey hills
 *   plus the lost things, the robots, and the Dust Bunny (with and without his fluff)
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, box, darken, fluffy, lighten, oval, pts, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';

const FLUFF = 0xa8a0b8;
const TEAL = 0x4a9a98;
const MUSTARD = 0xd8a83c;
const CORAL = 0xe46a53;
const PLUM = 0x7a5a8a;
const CREAM = 0xfff3dc;
const GOLD = 0xffd27a;
const BRASS = 0xc9913f;
const WOOD = 0x8a5a3c;
const TIN = 0x9fc4d8;
const STEEL = 0xb8c0cc;
const TAU = Math.PI * 2;

/** A coat button: a rim, a dip, and its holes. */
function coatButton(g: G, x: number, y: number, r: number, color: number, ink: number, holes = 4): void {
  litBall(g, x, y, r, ink, color);
  g.fillStyle(darken(color, 10)).fillCircle(x, y, r * 0.72);
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * TAU + Math.PI / 4;
    g.fillStyle(INK).fillCircle(x + Math.cos(a) * r * 0.32, y + Math.sin(a) * r * 0.32, r * 0.13);
  }
}

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const boards: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    g.fillStyle(i % 2 ? lighten(color, 2) : darken(color, 2)).fillRect((i * w) / 7, 0, w / 7 - 3, h);
    for (let k = 0; k < 3; k++) strip(g, h, (y) => ((i + 0.2 + k * 0.28) * w) / 7 + wave(h, y, 7, 2, i + k), () => 1.4, darken(color, 7)); // the grain
  }
  g.lineStyle(9, darken(color, 9)).strokeCircle(w * 0.84, h * 0.3, 60); // somebody put a glass down
  for (const [x, y] of [[0.14, 0.18], [0.86, 0.62], [0.12, 0.78]]) {
    // A pencil star
    const star = Array.from({ length: 11 }, (_, i) => v(w * x + Math.cos(-Math.PI / 2 + (i * Math.PI) / 5) * (i % 2 ? 13 : 28), h * y + Math.sin(-Math.PI / 2 + (i * Math.PI) / 5) * (i % 2 ? 13 : 28)));
    g.lineStyle(3, lighten(color, 10)).strokePoints(star, false);
  }
  for (let i = 0; i < 30; i++) g.fillStyle(lighten(color, 12), 0.5).fillCircle(rand() * w, 8 + rand() * (h - 16), 1 + rand() * 2.5); // crumbs
};

const buttonFloor: Drawer = (g, w, h, _ink, color, key) => {
  g.fillStyle(darken(color, 10)).fillRect(0, 0, w, h);
  const [cols, rows] = [6, 10];
  const r = w / cols / 2;
  const shades = [color, lighten(color, 4), 0x4a5a66, 0x5e5648, darken(color, 3)];
  for (let row = 0; row < rows; row++) {
    for (let c = -1; c <= cols; c++) {
      const tone = Math.floor(seeded(`${key}${row}-${c}`)() * shades.length);
      wrapY(h, ((row + 0.5) * h) / rows, r, (y) => {
        const x = (c + (row % 2 ? 1 : 0.5)) * r * 2;
        g.fillStyle(shades[tone]).fillCircle(x, y, r * 0.95);
        g.fillStyle(darken(shades[tone], 4)).fillCircle(x, y, r * 0.7);
        for (let i = 0; i < (tone % 2 ? 2 : 4); i++) {
          const a = (i / (tone % 2 ? 2 : 4)) * TAU + tone;
          g.fillStyle(darken(shades[tone], 14)).fillCircle(x + Math.cos(a) * r * 0.28, y + Math.sin(a) * r * 0.28, r * 0.1);
        }
      });
    }
  }
};

const fluffFloor: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) {
    const [x, r, tone] = [rand() * w, 50 + rand() * 80, (rand() - 0.5) * 8];
    wrapY(h, rand() * h, r, (y) => g.fillStyle(tone > 0 ? lighten(color, tone) : darken(color, -tone), 0.55).fillCircle(x, y, r));
  }
  for (let i = 0; i < 8; i++) g.fillStyle([GOLD, TEAL, CORAL][i % 3], 0.6).fillCircle(i % 2 ? w * (0.86 + rand() * 0.12) : w * rand() * 0.14, 20 + rand() * (h - 40), 5);
};

/** The drawer's two wooden sides, with string caught on them. */
const sides: Drawer = (g, w, h, ink, color) => {
  for (const side of [0, 1]) {
    const edge = side ? w : 0;
    strip(g, h, () => edge, () => w * 0.13, INK);
    strip(g, h, () => edge, () => w * 0.13 - ink * 2, color);
    strip(g, h, () => edge, () => w * 0.1, lighten(color, 4));
    strip(g, h, () => edge, () => w * 0.035, darken(color, 8));
    strip(g, h, (y) => (side ? w * 0.9 : w * 0.1) + wave(h, y, w * 0.03, 3, side * 2), () => 5, INK);
    strip(g, h, (y) => (side ? w * 0.9 : w * 0.1) + wave(h, y, w * 0.03, 3, side * 2), () => 2.6, CREAM); // string
  }
  for (let i = 0; i < 4; i++) wrapY(h, ((i + 0.5) / 4) * h, 30, (y) => coatButton(g, i % 2 ? w * 0.94 : w * 0.06, y, 22, [CORAL, TEAL, MUSTARD, PLUM][i], ink * 0.7));
};

const banks: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (const pass of [0, 1]) {
    for (let i = 0; i < 26; i++) {
      const x = i % 2 ? w * (0.9 + seeded(`${key}x${i}`)() * 0.1) : w * seeded(`${key}x${i}`)() * 0.1;
      const r = w * 0.07;
      wrapY(h, ((i + 0.5) / 26) * h, r * 1.3, (y) => g.fillStyle(pass ? lighten(color, (i % 3) * 2) : INK).fillCircle(x, y, pass ? r : r + ink));
    }
  }
  for (let i = 0; i < 5; i++) wrapY(h, ((i + 0.3) / 5) * h, 24, (y) => coatButton(g, i % 2 ? w * 0.93 : w * (0.04 + rand() * 0.04), y, 18, [MUSTARD, CORAL, TEAL][i % 3], ink * 0.6, 2));
};

// --- Robots -------------------------------------------------------------------------------

const torch = (glass: number, shine: number): Drawer => (g, w, h, ink) => {
  g.fillStyle(0x000000, 0.28).fillEllipse(w * 0.53, h * 0.64, w * 0.8, h * 0.66);
  litBall(g, w / 2, h * 0.58, w * 0.34, ink, darken(CORAL, 14));
  litBall(g, w / 2, h * 0.46, w * 0.38, ink, CORAL);
  oval(g, w / 2, h * 0.42, w * 0.56, h * 0.5, glass, ink);
  oval(g, w / 2, h * 0.42, w * 0.24, h * 0.2, shine, 0);
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.38, h * 0.32, w * 0.1, h * 0.05);
};

const buttonBot: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.43, ink, TEAL);
  g.fillStyle(darken(TEAL, 8)).fillCircle(w / 2, h / 2, w * 0.32);
  for (const [x, y] of [[0.37, 0.37], [0.37, 0.63], [0.63, 0.63]]) g.fillStyle(INK).fillCircle(w * x, h * y, w * 0.06);
  ringEye(g, w * 0.62, h * 0.38, w * 0.12);
};

const paperclip: Drawer = (g, w, h, ink) => {
  const wire = (width: number, color: number) => {
    g.lineStyle(width, color).strokePoints(pts(w, h, [[0.36, 0.62], [0.36, 0.26], [0.42, 0.14], [0.5, 0.1], [0.6, 0.14], [0.68, 0.26], [0.68, 0.74], [0.5, 0.94], [0.28, 0.74], [0.28, 0.3]]), false);
  };
  wire(ink * 4, INK);
  wire(ink * 2, STEEL);
  ringEye(g, w * 0.5, h * 0.34, w * 0.14);
};

const lostKey: Drawer = (g, w, h, ink) => {
  box(g, w * 0.43, h * 0.42, w * 0.14, h * 0.52, w * 0.03, BRASS, ink);
  for (const y of [0.7, 0.84]) box(g, w * 0.55, h * y, w * 0.2, h * 0.09, w * 0.02, BRASS, ink);
  litBall(g, w * 0.5, h * 0.28, w * 0.25, ink, BRASS);
  ringEye(g, w * 0.5, h * 0.28, w * 0.13);
  g.lineStyle(ink, INK).lineBetween(w * 0.28, h * 0.34, w * 0.18, h * 0.52);
  box(g, w * 0.06, h * 0.52, w * 0.22, h * 0.16, w * 0.02, CREAM, ink * 0.8); // the tag: nobody filled it in
};

const battery: Drawer = (g, w, h, ink) => {
  for (const x of [0.36, 0.64]) box(g, w * (x - 0.08), h * 0.84, w * 0.16, h * 0.12, w * 0.04, 0x3a3346, ink);
  box(g, w * 0.4, h * 0.04, w * 0.2, h * 0.1, w * 0.03, STEEL, ink);
  box(g, w * 0.22, h * 0.12, w * 0.56, h * 0.76, w * 0.09, 0x4a5066, ink);
  g.fillStyle(MUSTARD).fillRect(w * 0.22 + ink / 2, h * 0.2, w * 0.56 - ink, h * 0.12);
  shape(g, pts(w, h, [[0.54, 0.62], [0.42, 0.74], [0.5, 0.74], [0.46, 0.85], [0.6, 0.71], [0.52, 0.71]]), GOLD, ink * 0.6);
  ringEye(g, w * 0.5, h * 0.46, w * 0.14);
  g.fillStyle(0x4a5066).fillRect(w * 0.34, h * 0.33, w * 0.32, h * 0.07); // a sleepy eyelid
  g.lineStyle(ink, INK).lineBetween(w * 0.36, h * 0.4, w * 0.64, h * 0.4);
};

const yoyo: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink, CREAM).beginPath().arc(w * 0.74, h * 0.2, w * 0.16, 2.6, 5.8).strokePath();
  litBall(g, w / 2, h / 2, w * 0.42, ink, CORAL);
  shape(g, Array.from({ length: 10 }, (_, i) => v(w / 2 + Math.cos(-Math.PI / 2 + (i * Math.PI) / 5) * w * (i % 2 ? 0.2 : 0.34), h / 2 + Math.sin(-Math.PI / 2 + (i * Math.PI) / 5) * h * (i % 2 ? 0.2 : 0.34))), CREAM, ink * 0.6);
  ringEye(g, w / 2, h / 2, w * 0.14);
};

const bandBall: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) g.lineStyle(ink * 2, s > 0 ? MUSTARD : TEAL).strokeEllipse(w * (0.5 + s * 0.4), h * 0.2, w * 0.16, h * 0.12);
  litBall(g, w / 2, h * 0.52, w * 0.43, ink, PLUM);
  const colors = [CORAL, TEAL, MUSTARD, PLUM, CREAM];
  for (let i = 0; i < 12; i++) {
    const squash = Math.abs(Math.cos(i * 1.3)) * 0.7 + 0.16;
    const wide = i % 2 === 0;
    g.lineStyle(ink * 1.8, darken(colors[i % 5], 6)).strokeEllipse(w / 2, h * 0.52, w * 0.8 * (wide ? 1 : squash), h * 0.8 * (wide ? squash : 1));
  }
  g.lineStyle(ink, INK).strokeCircle(w / 2, h * 0.52, w * 0.43);
  ringEye(g, w / 2, h * 0.52, w * 0.15);
};

const band: Drawer = (g, w, h, ink) => {
  const loop = Array.from({ length: 25 }, (_, i) => v(w / 2 + Math.cos((i / 24) * TAU) * w * (0.36 + Math.sin((i / 24) * TAU * 3) * 0.05), h / 2 + Math.sin((i / 24) * TAU) * h * (0.32 + Math.cos((i / 24) * TAU * 2) * 0.06)));
  g.lineStyle(ink * 4.6, INK).strokePoints(loop, true);
  g.lineStyle(ink * 2.6, MUSTARD).strokePoints(loop, true);
  ringEye(g, w / 2, h * 0.5, w * 0.15);
};

const toyCar: Drawer = (g, w, h, ink) => {
  for (const [x, y] of [[0.16, 0.24], [0.84, 0.24], [0.16, 0.76], [0.84, 0.76]]) box(g, w * (x - 0.08), h * (y - 0.11), w * 0.16, h * 0.22, w * 0.05, 0x2a2432, ink);
  box(g, w * 0.18, h * 0.06, w * 0.64, h * 0.88, w * 0.18, TEAL, ink);
  box(g, w * 0.26, h * 0.2, w * 0.48, h * 0.48, w * 0.1, darken(TEAL, 14), ink * 0.7);
  g.fillStyle(CREAM).fillRect(w * 0.46, h * 0.08, w * 0.08, h * 0.1);
  for (const x of [0.28, 0.72]) litBall(g, w * x, h * 0.88, w * 0.05, ink * 0.7, GOLD);
  ringEye(g, w * 0.5, h * 0.8, w * 0.08);
};

const bottleTop: Drawer = (g, w, h, ink) => {
  box(g, w * 0.42, h * 0.55, w * 0.16, h * 0.41, w * 0.04, CORAL, ink);
  for (let i = 0; i < 10; i++) litBall(g, w / 2 + Math.cos((i / 10) * TAU) * w * 0.28, h * 0.44 + Math.sin((i / 10) * TAU) * w * 0.28, w * 0.07, ink * 0.6, BRASS);
  litBall(g, w / 2, h * 0.44, w * 0.27, ink, BRASS);
};

const fluff: Drawer = (g, w, h, ink) => {
  for (const x of [0.38, 0.62]) oval(g, w * x, h * 0.88, w * 0.18, h * 0.12, STEEL, ink);
  fluffy(g, w / 2, h * 0.5, w * 0.42, h * 0.38, FLUFF, ink, 10);
  ringEye(g, w / 2, h * 0.5, w * 0.13);
};

// --- The Dust Bunny -----------------------------------------------------------------------

/** One long ear, from (x, y) up to its tip. */
function ear(g: G, x: number, y: number, tipX: number, tipY: number, wide: number, color: number, ink: number): void {
  const [dx, dy] = [tipX - x, tipY - y];
  const long = Math.hypot(dx, dy);
  const [nx, ny] = [-dy / long, dx / long];
  const petal = (size: number) => Array.from({ length: 17 }, (_, i) => {
    const t = i <= 8 ? i / 8 : (16 - i) / 8;
    const side = (i <= 8 ? 1 : -1) * Math.sin(Math.PI * (0.12 + t * 0.88)) * wide * size;
    return v(x + dx * t * (0.9 + size * 0.1) + nx * side, y + dy * t * (0.9 + size * 0.1) + ny * side);
  });
  shape(g, petal(1), color, ink);
  g.fillStyle(CORAL, 0.8).fillPoints(petal(0.5), true);
}

function bunny(g: G, w: number, h: number, ink: number, mood: 'sleepy' | 'hopping'): void {
  const up = mood === 'hopping';
  for (const s of [-1, 1]) ear(g, w * (0.5 + s * 0.13), h * 0.32, w * (0.5 + s * (up ? 0.22 : 0.36)), h * (up ? 0.02 : 0.1), w * 0.07, FLUFF, ink);
  // The wind-up key
  g.lineStyle(ink * 4, INK).lineBetween(w * 0.86, h * 0.56, w * 0.95, h * 0.56);
  for (const dy of up ? [-0.02, 0.02] : [-0.06, 0.06]) litBall(g, w * 0.95, h * (0.56 + dy), w * 0.035, ink, BRASS);
  fluffy(g, w * 0.5, h * 0.6, w * 0.42, h * 0.33, FLUFF, ink, 18);
  // Things that got stuck in him
  coatButton(g, w * 0.24, h * 0.7, w * 0.04, CORAL, ink * 0.7);
  coatButton(g, w * 0.72, h * 0.77, w * 0.032, TEAL, ink * 0.7, 2);
  shape(g, pts(w, h, [[0.67, 0.46], [0.71, 0.44], [0.75, 0.49], [0.79, 0.47], [0.77, 0.52], [0.73, 0.52]]), MUSTARD, ink * 0.7);
  ringEye(g, w * 0.5, h * 0.52, w * 0.1);
  if (!up) {
    g.fillStyle(FLUFF).fillEllipse(w * 0.5, h * 0.462, w * 0.22, h * 0.07); // half asleep
    g.lineStyle(ink * 1.2, INK).lineBetween(w * 0.4, h * 0.494, w * 0.6, h * 0.494);
  }
  for (const s of [-1, 1]) g.fillStyle(CORAL, 0.4).fillEllipse(w * (0.5 + s * 0.18), h * 0.62, w * (up ? 0.12 : 0.09), h * 0.06);
  litBall(g, w * 0.5, h * 0.64, w * 0.026, ink, STEEL);
  for (const s of [-1, 1]) for (const k of [0, 1]) g.lineStyle(ink * 0.7, INK).lineBetween(w * (0.5 + s * 0.06), h * (0.65 + k * 0.02), w * (0.5 + s * 0.17), h * (0.64 + k * 0.045));
}

/** No fluff on: an old tin toy, feeling the cold. */
const tinBunny: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) ear(g, w * (0.5 + s * 0.07), h * 0.34, w * (0.5 + s * 0.14), h * 0.04, w * 0.045, TIN, ink);
  g.lineStyle(ink * 4, INK).lineBetween(w * 0.66, h * 0.66, w * 0.8, h * 0.66);
  for (const dy of [-0.05, 0.05]) litBall(g, w * 0.82, h * (0.66 + dy), w * 0.04, ink, BRASS);
  for (const s of [-1, 1]) oval(g, w * (0.5 + s * 0.1), h * 0.9, w * 0.16, h * 0.09, darken(TIN, 8), ink);
  oval(g, w * 0.5, h * 0.7, w * 0.36, h * 0.4, TIN, ink);
  g.fillStyle(CREAM).fillEllipse(w * 0.5, h * 0.74, w * 0.2, h * 0.24);
  oval(g, w * 0.5, h * 0.42, w * 0.36, h * 0.3, TIN, ink);
  ringEye(g, w * 0.5, h * 0.4, w * 0.1);
  litBall(g, w * 0.5, h * 0.52, w * 0.02, ink * 0.8, CORAL);
  for (const s of [-1, 1]) {
    g.lineStyle(ink * 4, INK).lineBetween(w * (0.5 + s * 0.17), h * 0.62, w * (0.5 - s * 0.07), h * 0.7); // hugging himself
    g.lineStyle(ink * 2.2, darken(TIN, 6)).lineBetween(w * (0.5 + s * 0.17), h * 0.62, w * (0.5 - s * 0.07), h * 0.7);
  }
  for (const [x, y, r] of [[0.32, 0.8, 0.05], [0.66, 0.5, 0.04], [0.36, 0.3, 0.035]]) fluffy(g, w * x, h * y, w * r, w * r, FLUFF, ink * 0.8, 6);
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.42, h * 0.33, w * 0.06, h * 0.03);
};

const foot: Drawer = (g, w, h, ink) => {
  fluffy(g, w / 2, h * 0.5, w * 0.36, h * 0.44, lighten(FLUFF, 4), ink, 12);
  for (const x of [0.3, 0.5, 0.7]) oval(g, w * x, h * (x === 0.5 ? 0.8 : 0.74), w * 0.14, h * 0.13, CORAL, ink * 0.8);
  oval(g, w * 0.5, h * 0.5, w * 0.34, h * 0.26, CORAL, ink * 0.8);
};

const PROPS: Record<string, Drawer> = {
  pencil: (g, w, h, ink) => {
    shape(g, pts(w, h, [[0.16, 0.7], [0.66, 0.2], [0.8, 0.34], [0.3, 0.84]]), MUSTARD, ink);
    shape(g, pts(w, h, [[0.66, 0.2], [0.94, 0.06], [0.8, 0.34]]), CREAM, ink);
    shape(g, pts(w, h, [[0.87, 0.095], [0.94, 0.06], [0.905, 0.13]]), INK, ink * 0.4);
    shape(g, pts(w, h, [[0.16, 0.7], [0.08, 0.78], [0.22, 0.92], [0.3, 0.84]]), CORAL, ink);
  },
  marble: (g, w, h, ink) => {
    litBall(g, w / 2, h / 2, w * 0.4, ink, 0xbfe4ea);
    g.lineStyle(w * 0.09, TEAL, 0.9).beginPath().arc(w * 0.34, h * 0.5, w * 0.24, -1.1, 1.1).strokePath();
    g.lineStyle(w * 0.05, CORAL, 0.9).beginPath().arc(w * 0.66, h * 0.5, w * 0.24, 2, 4.2).strokePath();
    g.fillStyle(0xffffff, 0.7).fillEllipse(w * 0.36, h * 0.28, w * 0.16, h * 0.08);
  },
  thimble: (g, w, h, ink) => {
    shape(g, pts(w, h, [[0.3, 0.16], [0.7, 0.16], [0.82, 0.8], [0.18, 0.8]]), STEEL, ink);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) g.fillStyle(darken(STEEL, 16)).fillCircle(w * (0.34 + c * 0.11 - r * 0.012 + (r % 2) * 0.02), h * (0.26 + r * 0.11), w * 0.018);
    box(g, w * 0.13, h * 0.76, w * 0.74, h * 0.1, w * 0.04, lighten(STEEL, 4), ink);
  },
  stamp: (g, w, h, ink) => {
    for (let i = 0; i < 7; i++) for (const [x, y] of [[0.16 + i * 0.113, 0.12], [0.16 + i * 0.113, 0.88], [0.14, 0.14 + i * 0.12], [0.86, 0.14 + i * 0.12]]) g.fillStyle(CREAM).fillCircle(w * x, h * y, w * 0.045);
    box(g, w * 0.14, h * 0.12, w * 0.72, h * 0.76, 2, CREAM, 0);
    box(g, w * 0.22, h * 0.2, w * 0.56, h * 0.6, 2, 0x3f5a8a, ink * 0.7);
    g.fillStyle(GOLD).fillCircle(w * 0.5, h * 0.5, w * 0.16);
    g.fillStyle(0x3f5a8a).fillCircle(w * 0.57, h * 0.46, w * 0.14);
  },
  sweet: (g, w, h, ink) => {
    for (const s of [-1, 1]) shape(g, pts(w, h, [[0.5 + s * 0.22, 0.5], [0.5 + s * 0.46, 0.3], [0.5 + s * 0.4, 0.5], [0.5 + s * 0.46, 0.7]]), CREAM, ink);
    litBall(g, w / 2, h / 2, w * 0.27, ink, CORAL);
    for (const x of [-0.12, 0.04]) g.lineStyle(w * 0.05, CREAM).lineBetween(w * (0.5 + x), h * 0.3, w * (0.58 + x), h * 0.7);
    fluffy(g, w * 0.66, h * 0.66, w * 0.07, w * 0.06, FLUFF, ink * 0.6, 6);
  },
  'big-button': (g, w, h, ink) => coatButton(g, w / 2, h / 2, w * 0.43, CORAL, ink),
  'cotton-reel': (g, w, h, ink) => {
    for (const y of [0.18, 0.82]) oval(g, w * 0.5, h * y, w * 0.7, h * 0.2, WOOD, ink);
    box(g, w * 0.24, h * 0.22, w * 0.52, h * 0.56, w * 0.05, MUSTARD, ink);
    for (let i = 1; i < 7; i++) g.lineStyle(ink * 0.5, darken(MUSTARD, 14)).lineBetween(w * 0.25, h * (0.22 + i * 0.08), w * 0.75, h * (0.2 + i * 0.08));
    g.lineStyle(ink, MUSTARD).strokePoints(pts(w, h, [[0.76, 0.6], [0.9, 0.64], [0.86, 0.8], [0.97, 0.92]]), false);
  },
  zip: (g, w, h, ink) => {
    for (let i = 0; i < 22; i++) {
      const a = i * 0.36;
      const r = 0.1 + i * 0.0155;
      box(g, w * (0.5 + Math.cos(a) * r) - w * 0.035, h * (0.5 + Math.sin(a) * r) - w * 0.035, w * 0.07, w * 0.07, 2, BRASS, ink * 0.6);
    }
    box(g, w * 0.44, h * 0.42, w * 0.12, h * 0.2, w * 0.03, STEEL, ink);
  },
  'fluff-hill': (g, w, h, ink) => {
    fluffy(g, w / 2, h * 0.54, w * 0.44, h * 0.36, darken(FLUFF, 8), ink, 12);
    g.lineStyle(ink, INK).beginPath().arc(w * 0.5, h * 0.5, w * 0.06, 0.3, Math.PI - 0.3).strokePath();
  },
  'old-photo': (g, w, h, ink) => {
    box(g, w * 0.1, h * 0.14, w * 0.8, h * 0.7, 3, CREAM, ink);
    box(g, w * 0.17, h * 0.21, w * 0.66, h * 0.5, 2, 0xb89a78, ink * 0.5);
    g.fillStyle(darken(WOOD, 4)).fillRect(w * 0.22, h * 0.56, w * 0.56, h * 0.04);
    g.fillStyle(0x7a5236).fillCircle(w * 0.64, h * 0.49, w * 0.07).fillCircle(w * 0.59, h * 0.42, w * 0.03).fillCircle(w * 0.69, h * 0.42, w * 0.03); // the bear
    g.fillStyle(CORAL).fillRect(w * 0.31, h * 0.42, w * 0.06, h * 0.14); // the sock
    g.fillStyle(GOLD).fillCircle(w * 0.48, h * 0.5, w * 0.055); // and the light
  },
};

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0xa07a56, trim: 0x6a5246, junk: [MUSTARD, CORAL, TEAL, CREAM] };

/** A cocktail-stick flag and two little windows on the shoebox. */
const lid: Touch = (g, w, h, ink) => {
  g.lineStyle(ink * 1.4, INK).lineBetween(w * 0.74, h * 0.34, w * 0.74, h * 0.1);
  shape(g, pts(w, h, [[0.74, 0.1], [0.92, 0.16], [0.74, 0.23]]), CORAL, ink * 0.7);
  for (const x of [0.28, 0.72]) box(g, w * (x - 0.05), h * 0.62, w * 0.1, h * 0.1, 2, GOLD, ink * 0.7);
};

export const DARKDRAWER_LOOKS: Record<string, Drawer> = {
  ...groundLooks('darkdrawer', { heap: 'odds-heap', turret: 'pencil-cannon', base: 'shoebox-fort' }, COLORS, { base: lid, barrels: 1 }),
  ...Object.fromEntries(Object.entries(PROPS).map(([name, draw]) => [`prop-darkdrawer-${name}`, draw])),
  'bg-darkdrawer-back-far': boards,
  'bg-darkdrawer-buttons-far': buttonFloor,
  'bg-darkdrawer-fluff-far': fluffFloor,
  'bg-darkdrawer-mid': sides,
  'bg-darkdrawer-fluff-mid': banks,
  'ground-darkdrawer-lantern': torch(0x4c4a66, 0x6a6a84),
  'ground-darkdrawer-lantern-lit': torch(0xf6b84a, 0xfff6d8),
  'enemy-darkdrawer-button': buttonBot,
  'enemy-darkdrawer-paperclip': paperclip,
  'enemy-darkdrawer-key': lostKey,
  'enemy-darkdrawer-battery': battery,
  'enemy-darkdrawer-yoyo': yoyo,
  'enemy-darkdrawer-band-ball': bandBall,
  'enemy-darkdrawer-band': band,
  'enemy-darkdrawer-car': toyCar,
  'enemy-darkdrawer-car-turret': bottleTop,
  'enemy-darkdrawer-fluff': fluff,
  'boss-darkdrawer-dust-bunny': (g, w, h, ink) => bunny(g, w, h, ink, 'sleepy'),
  'boss-darkdrawer-dust-bunny-attack': (g, w, h, ink) => bunny(g, w, h, ink, 'hopping'),
  'boss-darkdrawer-dust-bunny-damaged': tinBunny,
  'bosspart-darkdrawer-foot': foot,
  'bosspart-darkdrawer-ear': (g, w, h, ink) => ear(g, w / 2, h * 0.04, w / 2, h * 0.96, w * 0.2, FLUFF, ink),
  'bosspart-darkdrawer-button': (g, w, h, ink) => {
    coatButton(g, w / 2, h / 2, w * 0.42, MUSTARD, ink);
    litBall(g, w / 2, h / 2, w * 0.1, ink * 0.8, 0xe0483c);
  },
};
