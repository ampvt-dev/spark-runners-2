/**
 * CLOUDTOP ISLES LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the isles → moonlit cloud with islands at the edges
 *   the post  → rows of slate tiles
 *   the row   → dark water and jetties
 *   the tower → stone blocks down both sides, stars below
 *   Cloud Nine → a quilt made of cloud
 *   plus the little lighthouses, the robots and the bosses
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, darken, lighten, mottle, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const GOLD = 0xe0b040;
const BRASS = 0xc9913f;
const CREAM = 0xf4ecd8;
const PLUM = 0x7a4a86;
const TEAL = 0x3a9a96;
const CORAL = 0xe0705a;
const STEEL = 0xb8c0cc;
const STONE = 0x8a90a8;
const ORANGE = 0xe89a3c;
const PAPER = 0xb98a5a;

const TAU = Math.PI * 2;
const p = (w: number, h: number, pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));

/** A puffy cloud: a few balls with one outline. */
function puff(g: G, x: number, y: number, r: number, color: number, ink: number): void {
  const balls: [number, number, number][] = [[-0.62, 0.12, 0.5], [0.62, 0.12, 0.5], [-0.24, -0.26, 0.62], [0.3, -0.2, 0.56], [0, 0.22, 0.62]];
  if (ink > 0) for (const [bx, by, br] of balls) g.fillStyle(INK).fillCircle(x + bx * r, y + by * r, br * r + ink);
  for (const [bx, by, br] of balls) g.fillStyle(darken(color, 7)).fillCircle(x + bx * r, y + by * r, br * r);
  for (const [bx, by, br] of balls) g.fillStyle(color).fillCircle(x + bx * r - r * 0.05, y + by * r - r * 0.07, br * r * 0.86);
}

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

/** A soft sea of cloud. */
function cloudSea(g: G, w: number, h: number, color: number, key: string, count = 26): () => number {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 20, 90);
  for (let i = 0; i < count; i++) {
    const [x, y, r] = [rand() * w, rand() * h, 60 + rand() * 70];
    wrapY(h, y, r * 1.4, (yy) => puff(g, x, yy, r, lighten(color, 2 + rand() * 3), 0));
  }
  return rand;
}

const isles: Drawer = (g, w, h, ink, color, key) => {
  const rand = cloudSea(g, w, h, color, key);
  for (let i = 0; i < 5; i++) {
    const r = 60 + rand() * 40;
    const x = i % 2 ? w - r * 0.7 : r * 0.7;
    wrapY(h, ((i + 0.5) / 5) * h, r + 30, (yy) => {
      g.fillStyle(0x1c2a48, 0.35).fillCircle(x + 14, yy + 22, r);
      litBall(g, x, yy, r, ink * 0.6, 0x5a4a44);
      g.fillStyle(0x4f8a5c).fillCircle(x - 3, yy - 5, r * 0.86);
      g.fillStyle(0x3d7350).fillCircle(x - r * 0.2, yy - r * 0.1, r * 0.24);
    });
  }
};

const post: Drawer = (g, w, h, _ink, color, key) => {
  g.fillStyle(color).fillRect(0, 0, w, h);
  const [cols, rows] = [9, 18];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col <= cols; col++) {
      const shade = seeded(`${key}${row}-${col}`)();
      const x = (col - (row % 2 ? 0.5 : 0)) * (w / cols);
      g.fillStyle(shade > 0.5 ? lighten(color, shade * 4) : darken(color, shade * 5)).fillRoundedRect(x + 2, (row * h) / rows + 2, w / cols - 4, h / rows - 4, 10);
    }
  }
  const rand = seeded(key);
  for (let i = 0; i < 16; i++) {
    const x = rand() < 0.5 ? rand() * w * 0.2 : w * (0.8 + rand() * 0.18);
    const y = 20 + rand() * (h - 60);
    g.fillStyle(darken(CREAM, 28)).fillRect(x, y, 34, 22);
    g.lineStyle(2, darken(CREAM, 45)).strokePoints([v(x, y), v(x + 17, y + 12), v(x + 34, y)], false);
  }
};

const row: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 24, 80);
  for (let i = 0; i < 12; i++) strip(g, h, (y) => w * (0.04 + i * 0.084) + wave(h, y, 18, 2, i), () => 2, lighten(color, 5), 0.5);
  for (let i = 0; i < 6; i++) {
    const left = i % 2 === 0;
    const reach = w * (0.1 + rand() * 0.07);
    const y = ((i + 0.5) / 6) * h;
    for (let k = 0; k < 4; k++) g.fillStyle(darken(0x7a6048, 14)).fillRect(left ? 0 : w - reach, y + k * 13, reach, 11);
    litBall(g, left ? reach : w - reach, y + 24, 9, ink * 0.5, 0x5a4636);
  }
};

const tower: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 80; i++) g.fillStyle(0xdfe8ff, 0.25 + rand() * 0.4).fillCircle(w * (0.2 + rand() * 0.6), rand() * h, 1 + rand() * 2);
  for (let i = 0; i < 7; i++) {
    const [x, y] = [w * (0.28 + rand() * 0.44), rand() * h];
    wrapY(h, y, 50, (yy) => puff(g, x, yy, 34, lighten(color, 5), 0));
  }
  for (let r = 0; r < 18; r++) {
    for (const side of [0, 1]) {
      for (let c = 0; c < 2; c++) {
        const wide = w * 0.09;
        const x = side ? w - wide * (c + 1) + (r % 2 ? 14 : 0) : wide * c - (r % 2 ? 14 : 0);
        const shade = seeded(`${key}${r}-${side}-${c}`)();
        g.fillStyle(darken(STONE, 10 + shade * 12)).fillRoundedRect(x + 2, (r * h) / 18 + 2, wide - 4, h / 18 - 4, 8);
      }
    }
  }
};

const quilt: Drawer = (g, w, h, _ink, color, key) => {
  g.fillStyle(darken(color, 8)).fillRect(0, 0, w, h);
  const [cols, rows] = [4, 6];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const [cw, rh] = [w / cols, h / rows];
      const shade = seeded(`${key}${r}-${c}`)();
      const tone = lighten(color, (shade - 0.5) * 8);
      g.fillStyle(tone).fillRoundedRect(c * cw + 4, r * rh + 4, cw - 8, rh - 8, 40);
      g.fillStyle(lighten(tone, 3)).fillEllipse((c + 0.45) * cw, (r + 0.42) * rh, cw * 0.6, rh * 0.55);
      if ((r + c) % 2) {
        g.fillStyle(lighten(color, 10)).fillCircle((c + 0.5) * cw, (r + 0.5) * rh, 20);
        g.fillStyle(lighten(tone, 3)).fillCircle((c + 0.5) * cw + 10, (r + 0.5) * rh - 5, 17);
      }
    }
  }
};

/** Cloud banks leaning in from both sides. The middle stays empty. */
const banks: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : 0;
    const r = w * (0.07 + rand() * 0.05);
    wrapY(h, (i / 12) * h, r * 1.5, (yy) => puff(g, side ? w - r * 0.2 : r * 0.2, yy, r, i % 3 ? color : lighten(color, 7), ink * 0.5));
  }
};

// --- Things on the ground -----------------------------------------------------------------

/** A little striped lighthouse from above. Both pictures use this, so they line up exactly. */
function littleLighthouse(g: G, w: number, h: number, ink: number, glass: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.58, w * 0.86, h * 0.78);
  litBall(g, c, c, w * 0.42, ink, STONE); // the rock
  litBall(g, c, c, w * 0.34, ink, CREAM);
  for (let i = 0; i < 4; i++) g.fillStyle(0xd0483e).slice(c, c, w * 0.33, (i / 4) * TAU, (i / 4) * TAU + TAU / 8).fillPath();
  litBall(g, c, c, w * 0.22, ink, 0x3a3346); // the balcony
  g.fillStyle(glass).fillCircle(c, c, w * 0.17);
  g.lineStyle(ink, INK).strokeCircle(c, c, w * 0.17);
  g.fillStyle(middle).fillCircle(c, c, w * 0.08);
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.45, h * 0.43, w * 0.06, h * 0.04);
}

// --- Robots -------------------------------------------------------------------------------

const kite: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink, INK).strokePoints(p(w, h, [[0.5, 0.3], [0.46, 0.16], [0.54, 0.02]]), false);
  shape(g, p(w, h, [[0.5, 0.14], [0.9, 0.42], [0.5, 0.97], [0.1, 0.42]]), TEAL, ink);
  shape(g, p(w, h, [[0.5, 0.14], [0.9, 0.42], [0.5, 0.42]]), CREAM, ink * 0.6);
  shape(g, p(w, h, [[0.5, 0.42], [0.5, 0.97], [0.1, 0.42]]), CREAM, ink * 0.6);
  for (const y of [0.06, 0.15]) shape(g, p(w, h, [[0.4, y - 0.03], [0.6, y + 0.03], [0.6, y - 0.03], [0.4, y + 0.03]]), CORAL, ink * 0.5);
  ringEye(g, w * 0.5, h * 0.45, w * 0.14);
};

const gull: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.1 * s, 0.36], [0.5 + 0.44 * s, 0.08], [0.5 + 0.48 * s, 0.22], [0.5 + 0.14 * s, 0.64]]), STEEL, ink);
  shape(g, p(w, h, [[0.36, 0.14], [0.64, 0.14], [0.66, 0.6], [0.5, 0.8], [0.34, 0.6]]), 0xf2f4f8, ink);
  shape(g, p(w, h, [[0.4, 0.68], [0.6, 0.68], [0.5, 0.99]]), ORANGE, ink);
  ringEye(g, w * 0.5, h * 0.54, w * 0.12);
};

const brolly: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).lineBetween(w * 0.5, h * 0.2, w * 0.5, h * 0.62);
  const top = Array.from({ length: 13 }, (_, i) => v(w * (0.5 - Math.cos((i / 12) * Math.PI) * 0.46), h * (0.46 - Math.sin((i / 12) * Math.PI) * 0.4)));
  shape(g, top, PLUM, ink);
  for (const x of [0.3, 0.5, 0.7]) g.lineStyle(ink * 0.7, INK, 0.7).lineBetween(w * 0.5, h * 0.06, w * x, h * 0.46);
  litBall(g, w * 0.5, h * 0.76, w * 0.19, ink, PALETTE.nullGunmetalLight);
  shape(g, p(w, h, [[0.4, 0.5], [0.6, 0.5], [0.62, 0.61], [0.38, 0.61]]), 0x3a3346, ink * 0.7);
  ringEye(g, w * 0.5, h * 0.77, w * 0.1);
};

const grump: Drawer = (g, w, h, ink) => {
  puff(g, w * 0.5, h * 0.46, w * 0.42, 0x6f7690, ink);
  ringEye(g, w * 0.5, h * 0.5, w * 0.12);
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.03 * s, 0.37], [0.5 + 0.22 * s, 0.28], [0.5 + 0.23 * s, 0.33], [0.5 + 0.04 * s, 0.42]]), INK, 0.5);
  for (const x of [0.28, 0.5, 0.72]) shape(g, p(w, h, [[x, 0.78], [x + 0.04, 0.9], [x, 0.95], [x - 0.04, 0.9]]), 0x7fc4ee, ink * 0.7);
};

const whirligig: Drawer = (g, w, h, ink) => {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const at = (r: number, turn: number) => v(w / 2 + Math.cos(a + turn) * w * r, h / 2 + Math.sin(a + turn) * h * r);
    shape(g, [at(0.12, 0), at(0.46, -0.1), at(0.46, 0.42), at(0.2, 0.6)], i % 2 ? CREAM : CORAL, ink);
  }
  litBall(g, w / 2, h / 2, w * 0.2, ink, PALETTE.nullGunmetal);
  ringEye(g, w / 2, h / 2, w * 0.13);
};

const blimp: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.2 * s, 0.12], [0.5 + 0.44 * s, 0.04], [0.5 + 0.42 * s, 0.26], [0.5 + 0.26 * s, 0.32]]), PLUM, ink);
  g.fillStyle(INK).fillEllipse(w * 0.5, h * 0.52, w * 0.72 + ink * 2, h * 0.86 + ink * 2);
  g.fillStyle(0x9a8cc8).fillEllipse(w * 0.5, h * 0.52, w * 0.72, h * 0.86);
  g.fillStyle(0xb4a8dc).fillEllipse(w * 0.44, h * 0.46, w * 0.42, h * 0.62);
  shape(g, p(w, h, [[0.66, 0.32], [0.78, 0.36], [0.75, 0.48], [0.63, 0.44]]), CREAM, ink * 0.6);
  shape(g, p(w, h, [[0.34, 0.86], [0.66, 0.86], [0.58, 0.95], [0.42, 0.95]]), BRASS, ink);
  ringEye(g, w * 0.5, h * 0.64, w * 0.12);
  shape(g, p(w, h, [[0.36, 0.42], [0.64, 0.42], [0.6, 0.5], [0.4, 0.5]]), 0x2c3658, ink * 0.8);
};

const cart: Drawer = (g, w, h, ink) => {
  for (const x of [0.16, 0.84]) for (const y of [0.28, 0.74]) litBall(g, w * x, h * y, w * 0.09, ink, 0x2a2432);
  for (const [x, y] of [[0.1, 0.5], [0.9, 0.46], [0.5, 0.08]]) shape(g, p(w, h, [[x - 0.09, y - 0.06], [x + 0.09, y - 0.06], [x + 0.09, y + 0.06], [x - 0.09, y + 0.06]]), CREAM, ink * 0.6);
  g.fillStyle(0xc8504a).fillRoundedRect(w * 0.18, h * 0.12, w * 0.64, h * 0.74, w * 0.08);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.18, h * 0.12, w * 0.64, h * 0.74, w * 0.08);
  ringEye(g, w * 0.5, h * 0.77, w * 0.07);
};

const stamper: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.4, 0.6], [0.6, 0.6], [0.6, 0.97], [0.4, 0.97]]), STEEL, ink);
  litBall(g, w / 2, h * 0.44, w * 0.32, ink, PLUM);
  litBall(g, w / 2, h * 0.44, w * 0.14, ink * 0.8, BRASS);
};

const sheep: Drawer = (g, w, h, ink) => {
  for (const x of [0.32, 0.44, 0.58, 0.7]) shape(g, p(w, h, [[x - 0.04, 0.72], [x + 0.04, 0.72], [x + 0.04, 0.94], [x - 0.04, 0.94]]), PALETTE.nullGunmetal, ink * 0.8);
  puff(g, w * 0.5, h * 0.5, w * 0.4, CREAM, ink);
  litBall(g, w * 0.5, h * 0.54, w * 0.19, ink, PALETTE.nullGunmetalLight);
  ringEye(g, w * 0.5, h * 0.56, w * 0.1);
  g.fillStyle(PALETTE.nullGunmetal).slice(w * 0.5, h * 0.56, w * 0.11, Math.PI, TAU).fillPath(); // a sleepy eyelid
  shape(g, p(w, h, [[0.34, 0.36], [0.62, 0.34], [0.8, 0.14]]), 0x5f7fd0, ink); // its nightcap
  litBall(g, w * 0.8, h * 0.14, w * 0.05, ink * 0.8, CREAM);
};

// --- Bosses -------------------------------------------------------------------------------

const pelican: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.16 * s, 0.3], [0.5 + 0.48 * s, 0.34], [0.5 + 0.46 * s, 0.56], [0.5 + 0.18 * s, 0.6]]), STEEL, ink);
  litBall(g, w * 0.5, h * 0.4, w * 0.25, ink, CREAM);
  shape(g, p(w, h, [[0.3, 0.16], [0.7, 0.16], [0.66, 0.28], [0.34, 0.28]]), 0x2c3658, ink); // his cap
  shape(g, p(w, h, [[0.36, 0.28], [0.64, 0.28], [0.7, 0.33], [0.3, 0.33]]), GOLD, ink * 0.7);
  shape(g, p(w, h, [[0.32, 0.52], [0.68, 0.52], [0.74, 0.72], [0.5, 0.97], [0.26, 0.72]]), ORANGE, ink); // the pouch
  for (const [x, y] of [[0.4, 0.62], [0.56, 0.6], [0.48, 0.72]]) shape(g, p(w, h, [[x - 0.07, y - 0.04], [x + 0.07, y - 0.04], [x + 0.07, y + 0.05], [x - 0.07, y + 0.05]]), CREAM, ink * 0.5);
  ringEye(g, w * 0.5, h * 0.42, w * 0.1);
};

const propeller: Drawer = (g, w, h, ink) => {
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU - 0.5;
    shape(g, [v(w / 2, h / 2), v(w / 2 + Math.cos(a - 0.25) * w * 0.46, h / 2 + Math.sin(a - 0.25) * h * 0.46), v(w / 2 + Math.cos(a + 0.25) * w * 0.46, h / 2 + Math.sin(a + 0.25) * h * 0.46)], STEEL, ink);
  }
  litBall(g, w / 2, h / 2, w * 0.22, ink, BRASS);
  litBall(g, w / 2, h / 2, w * 0.1, ink * 0.8, 0xe0483c);
};

const beak: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.07, w * 0.05);
  shape(g, p(w, h, [[0.2, 0.14], [0.46, 0.12], [0.46, 0.9], [0.34, 0.7]]), ORANGE, ink);
  shape(g, p(w, h, [[0.8, 0.14], [0.54, 0.12], [0.54, 0.9], [0.66, 0.7]]), lighten(ORANGE, 8), ink);
  shape(g, p(w, h, [[0.4, 0.3], [0.6, 0.34], [0.58, 0.48], [0.38, 0.44]]), CREAM, ink * 0.6);
};

const parcel: Drawer = (g, w, h, ink) => {
  g.fillStyle(PAPER).fillRoundedRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76, w * 0.1);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76, w * 0.1);
  g.lineStyle(ink * 1.2, CREAM).lineBetween(w * 0.5, h * 0.14, w * 0.5, h * 0.86).lineBetween(w * 0.14, h * 0.5, w * 0.86, h * 0.5);
  litBall(g, w / 2, h / 2, w * 0.11, ink * 0.8, 0xe0483c);
};

const fan: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.45, ink, darken(BRASS, 22));
  for (let i = 0; i < 4; i++) g.fillStyle(STEEL).slice(w / 2, h / 2, w * 0.38, (i / 4) * TAU, (i / 4) * TAU + 0.8).fillPath();
  for (const r of [0.45, 0.3]) g.lineStyle(ink * 1.6, BRASS).strokeCircle(w / 2, h / 2, w * r);
  litBall(g, w / 2, h / 2, w * 0.13, ink, 0xe0483c);
};

const arrow: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.08, w * 0.06);
  shape(g, p(w, h, [[0.4, 0.14], [0.6, 0.14], [0.6, 0.46], [0.88, 0.46], [0.5, 0.97], [0.12, 0.46], [0.4, 0.46]]), GOLD, ink);
  g.lineStyle(ink, lighten(GOLD, 20)).lineBetween(w * 0.46, h * 0.2, w * 0.46, h * 0.6);
};

const egg: Drawer = (g, w, h, ink) => {
  g.fillStyle(INK).fillEllipse(w / 2, h * 0.52, w * 0.66 + ink * 2, h * 0.84 + ink * 2);
  g.fillStyle(GOLD).fillEllipse(w / 2, h * 0.52, w * 0.66, h * 0.84);
  g.fillStyle(lighten(GOLD, 22)).fillEllipse(w * 0.4, h * 0.36, w * 0.18, h * 0.26);
  litBall(g, w / 2, h * 0.66, w * 0.09, ink * 0.8, 0xe0483c);
};

/** Four golden arms, a different shape on each tip. */
const vane: Drawer = (g, w, h, ink) => {
  const c = w / 2;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU;
    const [x, y] = [c + Math.cos(a) * w * 0.43, c + Math.sin(a) * h * 0.43];
    g.lineStyle(ink * 6, INK).lineBetween(c, c, x, y);
    g.lineStyle(ink * 4, GOLD).lineBetween(c, c, x, y);
    if (i === 0) litBall(g, x, y, w * 0.06, ink, 0xffd84d);
    else if (i === 1) puff(g, x, y, w * 0.055, CREAM, ink);
    else if (i === 2) shape(g, Array.from({ length: 10 }, (_, k) => v(x + Math.cos((k / 10) * TAU) * w * (k % 2 ? 0.035 : 0.075), y + Math.sin((k / 10) * TAU) * w * (k % 2 ? 0.035 : 0.075))), 0xffe38a, ink);
    else {
      litBall(g, x, y, w * 0.06, ink, 0xdfe6ff);
      g.fillStyle(INK, 0.35).fillCircle(x + w * 0.025, y - w * 0.015, w * 0.04);
    }
  }
  g.lineStyle(ink * 4, INK).strokeCircle(c, c, w * 0.34);
  g.lineStyle(ink * 2.4, GOLD).strokeCircle(c, c, w * 0.34);
};

/** Baron Weathervane: proud, then crowing, then very dizzy. */
function baron(g: G, w: number, h: number, ink: number, mood: 'proud' | 'crowing' | 'dizzy'): void {
  const open = mood !== 'proud';
  // His tail of metal feathers
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * (open ? 0.42 : 0.28);
    const tip = v(w * (0.5 + Math.cos(a) * 0.42), h * (0.44 + Math.sin(a) * 0.4));
    shape(g, [v(w * (0.46 + i * 0.02), h * 0.46), tip, v(w * (0.5 + i * 0.02), h * 0.5)], i % 2 ? GOLD : darken(GOLD, 12), ink);
  }
  // Wings
  for (const s of [-1, 1]) shape(g, p(w, h, open
    ? [[0.5 + 0.16 * s, 0.44], [0.5 + 0.46 * s, 0.3], [0.5 + 0.42 * s, 0.56], [0.5 + 0.18 * s, 0.68]]
    : [[0.5 + 0.18 * s, 0.46], [0.5 + 0.32 * s, 0.54], [0.5 + 0.28 * s, 0.74], [0.5 + 0.16 * s, 0.72]]), darken(GOLD, 8), ink);
  litBall(g, w * 0.5, h * 0.86, w * 0.16, ink, BRASS); // the swivel he stands on
  litBall(g, w * 0.5, h * 0.6, w * 0.24, ink, GOLD);
  shape(g, p(w, h, [[0.34, 0.56], [0.5, 0.64], [0.66, 0.56], [0.62, 0.78], [0.38, 0.78]]), PLUM, ink); // a waistcoat
  if (mood !== 'dizzy') for (const y of [0.68, 0.74]) litBall(g, w * 0.5, h * y, w * 0.016, ink * 0.6, CREAM);
  litBall(g, w * 0.5, h * 0.34, w * 0.15, ink, lighten(GOLD, 6));
  // The comb
  const lean = mood === 'dizzy' ? 0.07 : 0;
  for (const x of [-0.08, 0, 0.08]) litBall(g, w * (0.5 + x + lean), h * (0.2 - (x === 0 ? 0.04 : 0)), w * 0.05, ink, 0xd0483e);
  ringEye(g, w * 0.5, h * 0.33, w * 0.08);
  if (open) {
    shape(g, p(w, h, [[0.43, 0.42], [0.57, 0.42], [0.5, 0.47]]), ORANGE, ink);
    shape(g, p(w, h, [[0.44, 0.5], [0.56, 0.5], [0.5, 0.56]]), ORANGE, ink);
  } else {
    shape(g, p(w, h, [[0.44, 0.42], [0.56, 0.42], [0.5, 0.52]]), ORANGE, ink);
  }
}

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x7a86a8, trim: 0x4a5270, junk: [CREAM, PAPER, 0xc8504a, BRASS] };

/** A brass bell on the roof. */
const bell: Touch = (g, w, h, ink) => {
  litBall(g, w * 0.5, h * 0.26, w * 0.12, ink, BRASS);
  g.lineStyle(ink, INK).strokeCircle(w * 0.5, h * 0.26, w * 0.06);
};

export const CLOUDTOP_LOOKS: Record<string, Drawer> = {
  ...groundLooks('cloudtop', { heap: 'lost-mail', turret: 'foghorn', base: 'bell-tower' }, COLORS, { base: bell, barrels: 1 }),
  'bg-cloudtop-isles-far': isles,
  'bg-cloudtop-post-far': post,
  'bg-cloudtop-row-far': row,
  'bg-cloudtop-tower-far': tower,
  'bg-cloudtop-nine-far': quilt,
  'bg-cloudtop-mid': banks,
  'prop-cloudtop-cloud-bank': (g, w, h, ink) => puff(g, w / 2, h / 2, w * 0.4, 0x8fa4cc, ink),
  'ground-cloudtop-lantern': (g, w, h, ink) => littleLighthouse(g, w, h, ink, 0x2c3048, 0x555c78),
  'ground-cloudtop-lantern-lit': (g, w, h, ink) => littleLighthouse(g, w, h, ink, 0xf6b84a, 0xfff6d8),
  'enemy-cloudtop-kite': kite,
  'enemy-cloudtop-gull': gull,
  'enemy-cloudtop-brolly': brolly,
  'enemy-cloudtop-grump': grump,
  'enemy-cloudtop-whirligig': whirligig,
  'enemy-cloudtop-blimp': blimp,
  'enemy-cloudtop-cart': cart,
  'enemy-cloudtop-cart-turret': stamper,
  'enemy-cloudtop-sheep': sheep,
  'miniboss-cloudtop-pelican': pelican,
  'boss-cloudtop-baron-weathervane': (g, w, h, ink) => baron(g, w, h, ink, 'proud'),
  'boss-cloudtop-baron-weathervane-attack': (g, w, h, ink) => baron(g, w, h, ink, 'crowing'),
  'boss-cloudtop-baron-weathervane-damaged': (g, w, h, ink) => baron(g, w, h, ink, 'dizzy'),
  'boss-cloudtop-baron-weathervane-vane': vane,
  'bosspart-cloudtop-pelican-propeller': propeller,
  'bosspart-cloudtop-pelican-beak': beak,
  'bosspart-cloudtop-parcel': parcel,
  'bosspart-cloudtop-baron-fan': fan,
  'bosspart-cloudtop-baron-arrow': arrow,
  'bosspart-cloudtop-golden-egg': egg,
};
