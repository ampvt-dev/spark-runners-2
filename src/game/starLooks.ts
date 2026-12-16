/**
 * STAR LOOKS: code-drawn placeholders for the Lost Stars and the people (and
 * robots) who care about them: Catchers with their jars, the little "weak to"
 * icons, Countess Candela, Vega Vroom and Dot.
 * When the designer's pictures arrive, the game uses those instead.
 */
import { PALETTE } from '../data/palette';
import { type Drawer, type G, INK, darken, lighten, v } from './drawKit';
import { ringEye, shape } from './groundLooks';

const CREAM = 0xfff3c4;
const GOLD = 0xffd27a;
const CORAL = 0xe46a53;
const BRASS = 0xc9913f;
const GLASS = 0x9fd8e6;
const NIGHT = 0x1b2444;

/** The points of a plump star. */
function starPoints(x: number, y: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const reach = i % 2 ? r * 0.56 : r;
    return v(x + Math.cos(a) * reach, y + Math.sin(a) * reach);
  });
}

/** A sleepy, happy star. */
export function drawStar(g: G, x: number, y: number, r: number, ink: number): void {
  g.fillStyle(GOLD, 0.3).fillCircle(x, y, r * 1.2);
  shape(g, starPoints(x, y, r), GOLD, ink);
  g.fillStyle(CREAM).fillPoints(starPoints(x, y, r * 0.62), true);
  g.lineStyle(ink * 0.8, INK);
  for (const side of [-1, 1]) g.beginPath().arc(x + side * r * 0.2, y - r * 0.02, r * 0.1, 0.2, Math.PI - 0.2).strokePath(); // closed eyes
  g.beginPath().arc(x, y + r * 0.14, r * 0.12, 0.3, Math.PI - 0.3).strokePath();
}

/** A corked glass jar, with something glowing inside (drawn by `inside`). */
function jar(g: G, x: number, y: number, r: number, ink: number, inside: () => void): void {
  g.fillStyle(GLASS, 0.35).fillRoundedRect(x - r, y - r * 0.9, r * 2, r * 2, r * 0.5);
  inside();
  g.lineStyle(ink, INK).strokeRoundedRect(x - r, y - r * 0.9, r * 2, r * 2, r * 0.5);
  g.fillStyle(0xffffff, 0.6).fillEllipse(x - r * 0.55, y - r * 0.2, r * 0.24, r * 0.9);
  g.fillStyle(0xb98a5a).fillRect(x - r * 0.5, y - r * 1.25, r, r * 0.4);
  g.lineStyle(ink, INK).strokeRect(x - r * 0.5, y - r * 1.25, r, r * 0.4);
}

/** A Catcher's round body, seen from above: wings, one ring eye. */
function catcherBody(g: G, w: number, h: number, ink: number, cape: boolean): void {
  if (cape) shape(g, [v(w * 0.24, h * 0.06), v(w * 0.76, h * 0.06), v(w * 0.84, h * 0.42), v(w * 0.16, h * 0.42)], CORAL, ink);
  for (const side of [-1, 1]) {
    shape(g, [v(w * (0.5 + side * 0.18), h * 0.26), v(w * (0.5 + side * 0.48), h * 0.14), v(w * (0.5 + side * 0.44), h * 0.38), v(w * (0.5 + side * 0.2), h * 0.44)], PALETTE.nullGunmetalLight, ink);
  }
  g.fillStyle(PALETTE.nullGunmetal).fillCircle(w * 0.5, h * 0.36, w * 0.23);
  g.lineStyle(ink, INK).strokeCircle(w * 0.5, h * 0.36, w * 0.23);
  ringEye(g, w * 0.5, h * 0.36, w * 0.12);
}

const catcher: Drawer = (g, w, h, ink) => {
  catcherBody(g, w, h, ink, false);
  // The net, out on its pole
  g.lineStyle(ink * 1.6, BRASS).lineBetween(w * 0.66, h * 0.48, w * 0.82, h * 0.7);
  g.fillStyle(0xffffff, 0.25).fillCircle(w * 0.82, h * 0.78, w * 0.14);
  g.lineStyle(ink, INK).strokeCircle(w * 0.82, h * 0.78, w * 0.14);
  // The jar of glow-bugs
  jar(g, w * 0.32, h * 0.74, w * 0.15, ink, () => {
    for (const [dx, dy] of [[-0.06, -0.03], [0.05, 0.02], [-0.02, 0.07], [0.07, -0.07]]) g.fillStyle(0xd8ff8a).fillCircle(w * (0.32 + dx), h * (0.74 + dy), w * 0.026);
  });
};

const starCatcher: Drawer = (g, w, h, ink) => {
  catcherBody(g, w, h, ink, true);
  jar(g, w * 0.5, h * 0.74, w * 0.2, ink, () => drawStar(g, w * 0.5, h * 0.75, w * 0.13, ink * 0.6));
};

// ---------------------------------------------------------------------------
// The "weak to" icons
// ---------------------------------------------------------------------------

const flame: Drawer = (g, w, h, ink) => {
  shape(g, [v(w * 0.5, h * 0.08), v(w * 0.72, h * 0.36), v(w * 0.82, h * 0.64), v(w * 0.66, h * 0.9), v(w * 0.34, h * 0.9), v(w * 0.18, h * 0.64), v(w * 0.34, h * 0.46), v(w * 0.4, h * 0.3)], 0xff8a3c, ink);
  g.fillStyle(0xffe14d).fillEllipse(w * 0.5, h * 0.7, w * 0.26, h * 0.34);
};

const snowflake: Drawer = (g, w, h, ink) => {
  for (const [width, color] of [[ink * 5, INK], [ink * 2.6, 0xcfeeff]] as const) {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6;
      g.lineStyle(width, color).lineBetween(w / 2 - Math.cos(a) * w * 0.38, h / 2 - Math.sin(a) * h * 0.38, w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * h * 0.38);
    }
  }
  g.fillStyle(0xffffff).fillCircle(w / 2, h / 2, w * 0.1);
};

const bolt: Drawer = (g, w, h, ink) =>
  shape(g, ([[0.62, 0.06], [0.2, 0.56], [0.46, 0.56], [0.36, 0.94], [0.82, 0.42], [0.55, 0.42]] as const).map(([x, y]) => v(x * w, y * h)), 0xffe14d, ink);

// ---------------------------------------------------------------------------
// Portraits
// ---------------------------------------------------------------------------

/** Countess Candela: a grand standing lamp with a lampshade hat, a monocle and a curtain for a collar. */
const candela: Drawer = (g, w, h, ink, _color, key) => {
  const worried = key.endsWith('worried');
  g.fillStyle(0x3a2440).fillCircle(w / 2, h / 2, w / 2);
  g.fillStyle(GOLD, worried ? 0.12 : 0.3).fillCircle(w / 2, h * 0.46, w * 0.42);
  shape(g, [v(w * 0.16, h), v(w * 0.26, h * 0.66), v(w * 0.5, h * 0.78), v(w * 0.74, h * 0.66), v(w * 0.84, h)], CORAL, ink);
  g.fillStyle(0xfff0dc).fillEllipse(w * 0.5, h * 0.54, w * 0.36, h * 0.42);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.54, w * 0.36, h * 0.42);
  shape(g, [v(w * 0.36, h * 0.1), v(w * 0.64, h * 0.1), v(w * 0.78, h * 0.38), v(w * 0.22, h * 0.38)], GOLD, ink); // the lampshade
  for (let i = 1; i < 5; i++) g.lineStyle(ink * 0.5, darken(GOLD, 20)).lineBetween(w * (0.36 + i * 0.056), h * 0.11, w * (0.22 + i * 0.112), h * 0.37);
  for (const side of [-1, 1]) {
    g.fillStyle(INK).fillCircle(w * (0.5 + side * 0.08), h * 0.52, w * (worried ? 0.034 : 0.026));
  }
  g.lineStyle(ink, BRASS).strokeCircle(w * 0.58, h * 0.52, w * 0.066); // the monocle
  g.lineStyle(ink, INK).beginPath();
  if (worried) g.arc(w * 0.5, h * 0.67, w * 0.03, 0, Math.PI * 2);
  else g.arc(w * 0.5, h * 0.61, w * 0.06, 0.2, Math.PI - 0.2);
  g.strokePath();
};

/** Vega Vroom: a racer in a mint helmet. */
const vega: Drawer = (g, w, h, ink, _color, key) => {
  g.fillStyle(0x2a5a6a).fillCircle(w / 2, h / 2, w / 2);
  g.fillStyle(0x3a2a24).fillCircle(w * 0.26, h * 0.62, w * 0.13).fillCircle(w * 0.74, h * 0.62, w * 0.13).fillCircle(w * 0.3, h * 0.74, w * 0.11).fillCircle(w * 0.7, h * 0.74, w * 0.11);
  g.fillStyle(0xa8704a).fillRoundedRect(w * 0.3, h * 0.42, w * 0.4, h * 0.38, w * 0.14);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.3, h * 0.42, w * 0.4, h * 0.38, w * 0.14);
  g.fillStyle(0x7cf2c9).fillEllipse(w * 0.5, h * 0.32, w * 0.52, h * 0.34);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.32, w * 0.52, h * 0.34);
  g.fillStyle(0xffffff).fillRect(w * 0.46, h * 0.155, w * 0.08, h * 0.25);
  g.fillStyle(INK).fillRoundedRect(w * 0.28, h * 0.38, w * 0.44, h * 0.08, w * 0.03);
  for (const side of [-1, 1]) g.fillStyle(INK).fillCircle(w * (0.5 + side * 0.09), h * 0.57, w * 0.028);
  g.lineStyle(ink, INK).beginPath();
  if (key.endsWith('worried')) g.arc(w * 0.5, h * 0.74, w * 0.06, Math.PI + 0.3, -0.3);
  else g.arc(w * 0.5, h * 0.65, w * 0.08, 0.1, Math.PI - 0.1);
  g.strokePath();
};

/** Dot: a tiny night-light with a face in the glow. */
const dot: Drawer = (g, w, h, ink, _color, key) => {
  const worried = key.endsWith('worried');
  g.fillStyle(NIGHT).fillCircle(w / 2, h / 2, w / 2);
  g.fillStyle(CREAM, worried ? 0.1 : 0.22).fillCircle(w / 2, h * 0.52, w * 0.4);
  g.fillStyle(0x8a5a3a).fillRoundedRect(w * 0.32, h * 0.68, w * 0.36, h * 0.14, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.32, h * 0.68, w * 0.36, h * 0.14, w * 0.04);
  g.fillStyle(worried ? darken(CREAM, 14) : CREAM).fillCircle(w / 2, h * 0.52, w * 0.21);
  g.fillStyle(lighten(CREAM, 10)).fillCircle(w * 0.45, h * 0.46, w * 0.07);
  g.lineStyle(ink, INK).strokeCircle(w / 2, h * 0.52, w * 0.21);
  for (const side of [-1, 1]) g.fillStyle(INK).fillCircle(w * (0.5 + side * 0.075), h * 0.53, w * (worried ? 0.026 : 0.02));
  g.lineStyle(ink * 0.8, INK).beginPath().arc(w * 0.5, h * (worried ? 0.625 : 0.57), w * 0.034, worried ? Math.PI + 0.3 : 0.3, worried ? -0.3 : Math.PI - 0.3).strokePath();
};

/** Lefty: an odd sock with two button eyes. */
const lefty: Drawer = (g, w, h, ink, _color, key) => {
  const worried = key.endsWith('worried');
  g.fillStyle(0x4a3a5a).fillCircle(w / 2, h / 2, w / 2);
  g.fillStyle(0xe0705a).fillRoundedRect(w * 0.32, h * 0.2, w * 0.36, h * 0.66, w * 0.17);
  for (const y of [0.62, 0.74]) g.fillStyle(CREAM).fillRect(w * 0.32, h * y, w * 0.36, h * 0.06);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.32, h * 0.2, w * 0.36, h * 0.66, w * 0.17);
  g.fillStyle(0x3a9a96).fillRect(w * 0.56, h * 0.24, w * 0.09, h * 0.09);
  for (const side of [-1, 1]) {
    g.fillStyle(CREAM).fillCircle(w * (0.5 + side * 0.075), h * 0.38, w * 0.055);
    g.lineStyle(ink * 0.7, INK).strokeCircle(w * (0.5 + side * 0.075), h * 0.38, w * 0.055);
    g.fillStyle(INK).fillCircle(w * (0.5 + side * 0.075), h * (worried ? 0.395 : 0.375), w * 0.022);
  }
  g.lineStyle(ink, INK).beginPath().arc(w * 0.5, h * (worried ? 0.54 : 0.46), w * 0.07, worried ? Math.PI + 0.3 : 0.2, worried ? -0.3 : Math.PI - 0.2).strokePath();
};

export const STAR_LOOKS: Record<string, Drawer> = {
  'pickup-lost-star': (g, w, h, ink) => drawStar(g, w / 2, h / 2, w * 0.4, ink),
  'enemy-rustfall-catcher': catcher,
  'enemy-rustfall-star-catcher': starCatcher,
  'hud-weak-fire': flame,
  'hud-weak-frost': snowflake,
  'hud-weak-zap': bolt,
  'portrait-candela-neutral': candela,
  'portrait-candela-happy': candela,
  'portrait-candela-worried': candela,
  'portrait-vega-happy': vega,
  'portrait-vega-worried': vega,
  'portrait-dot-happy': dot,
  'portrait-dot-worried': dot,
  'portrait-sock-happy': lefty,
  'portrait-sock-worried': lefty,
};
