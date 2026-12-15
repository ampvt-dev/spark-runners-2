/**
 * RUSTFALL BY NIGHT LOOKS: code-drawn placeholders for the first level's
 * Party Lanterns, the Magpie Bot and the party props.
 * Only the game loads this (it draws with Phaser), through looks.ts.
 */
import { type Drawer, type G, INK, darken, lighten, v } from '../../../game/drawKit';
import { ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const BRASS = 0xc9913f;
const WOOD = 0x6a4630;
const CREAM = 0xf6ead0;
const CORAL = 0xe46a53;

/** A glass lantern in a brass frame, from above. Both pictures use this, so they line up exactly. */
function lantern(g: G, w: number, h: number, ink: number, glass: number, shine: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.55, w * 0.84, h * 0.8); // its shadow
  g.fillStyle(WOOD).fillCircle(c, c, w * 0.4);
  g.lineStyle(ink, INK).strokeCircle(c, c, w * 0.4);
  g.fillStyle(glass).fillCircle(c, c, w * 0.3);
  g.fillStyle(middle).fillCircle(c, c, w * 0.16);
  g.lineStyle(ink * 2.6, INK).strokeCircle(c, c, w * 0.3);
  g.lineStyle(ink * 1.5, BRASS).strokeCircle(c, c, w * 0.3);
  // Four brass bars, and a ring in the middle to hang it by
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    g.lineStyle(ink * 2.2, INK).lineBetween(c + Math.cos(a) * w * 0.09, c + Math.sin(a) * w * 0.09, c + Math.cos(a) * w * 0.36, c + Math.sin(a) * w * 0.36);
    g.lineStyle(ink * 1.2, BRASS).lineBetween(c + Math.cos(a) * w * 0.09, c + Math.sin(a) * w * 0.09, c + Math.cos(a) * w * 0.36, c + Math.sin(a) * w * 0.36);
  }
  g.lineStyle(ink * 2.4, INK).strokeCircle(c, c, w * 0.08);
  g.lineStyle(ink * 1.3, lighten(BRASS, 16)).strokeCircle(c, c, w * 0.08);
  g.fillStyle(shine, 0.9).fillEllipse(c - w * 0.15, c - w * 0.17, w * 0.1, w * 0.06);
}

/** A cheeky robot bird, flying down the screen with a stolen bolt on its back. */
const magpie: Drawer = (g, w, h, ink) => {
  const dark = darken(PALETTE.nullGunmetal, 12);
  const p = (pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));
  shape(g, p([[0.42, 0.3], [0.36, 0.04], [0.5, 0.1], [0.64, 0.04], [0.58, 0.3]]), dark, ink); // tail
  for (const side of [1, -1]) {
    const m = (pts: [number, number][]) => p(pts.map(([x, y]) => [0.5 + (x - 0.5) * side, y]));
    shape(g, m([[0.56, 0.36], [0.78, 0.2], [0.98, 0.3], [0.94, 0.46], [0.86, 0.44], [0.8, 0.58], [0.7, 0.54], [0.58, 0.64]]), dark, ink); // wing
    shape(g, m([[0.6, 0.4], [0.76, 0.3], [0.82, 0.36], [0.68, 0.5], [0.6, 0.54]]), 0xf2f0ea, ink * 0.7); // its white patch
  }
  g.fillStyle(PALETTE.nullGunmetalLight).fillEllipse(w * 0.5, h * 0.48, w * 0.28, h * 0.44);
  g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.48, w * 0.28, h * 0.44);
  shape(g, p([[0.4, 0.8], [0.6, 0.8], [0.5, 0.99]]), BRASS, ink); // beak
  g.fillStyle(PALETTE.nullGunmetal).fillCircle(w * 0.5, h * 0.72, w * 0.13);
  g.lineStyle(ink, INK).strokeCircle(w * 0.5, h * 0.72, w * 0.13);
  ringEye(g, w * 0.5, h * 0.72, w * 0.085);
  // The stolen bolt: big and very shiny
  g.fillStyle(0xf4f8fc).fillRect(w * 0.455, h * 0.36, w * 0.09, h * 0.22);
  g.lineStyle(ink, INK).strokeRect(w * 0.455, h * 0.36, w * 0.09, h * 0.22);
  shape(g, p([[0.4, 0.34], [0.45, 0.28], [0.55, 0.28], [0.6, 0.34], [0.55, 0.4], [0.45, 0.4]]), 0xffffff, ink);
};

const stall: Drawer = (g, w, h, ink) => {
  g.fillStyle(0x000000, 0.25).fillRect(w * 0.14, h * 0.2, w * 0.78, h * 0.7);
  for (let i = 0; i < 6; i++) g.fillStyle(i % 2 ? CREAM : CORAL).fillRect(w * (0.1 + i * 0.13), h * 0.14, w * 0.13, h * 0.58);
  g.lineStyle(ink, INK).strokeRect(w * 0.1, h * 0.14, w * 0.78, h * 0.58);
  g.lineStyle(ink, INK, 0.5).lineBetween(w * 0.1, h * 0.42, w * 0.88, h * 0.42);
  g.fillStyle(WOOD).fillRect(w * 0.2, h * 0.72, w * 0.58, h * 0.14);
  g.lineStyle(ink, INK).strokeRect(w * 0.2, h * 0.72, w * 0.58, h * 0.14);
  for (let i = 0; i < 4; i++) g.fillStyle(i % 2 ? 0xd9a05a : 0xb3a3d3).fillCircle(w * (0.28 + i * 0.14), h * 0.79, w * 0.045);
};

const bunting: Drawer = (g, w, h, ink) => {
  const rope = Array.from({ length: 9 }, (_, i) => v(w * (0.12 + i * 0.095), h * (0.34 + Math.sin((i / 8) * Math.PI) * 0.26)));
  g.lineStyle(ink * 1.4, INK).strokePoints(rope, false);
  rope.slice(0, -1).forEach((at, i) => {
    shape(g, [v(at.x, at.y), v(at.x + w * 0.09, at.y + h * 0.01), v(at.x + w * 0.045, at.y + h * 0.16)], [CORAL, CREAM, 0x5fb0c8, 0xf2d36b][i % 4], ink * 0.7);
    g.fillStyle(0x3a4468).fillCircle(at.x, at.y, w * 0.022); // a bulb that's switched off
  });
  for (const x of [0.12, 0.88]) {
    g.fillStyle(WOOD).fillCircle(w * x, h * 0.34, w * 0.055);
    g.lineStyle(ink, INK).strokeCircle(w * x, h * 0.34, w * 0.055);
  }
};

const speaker: Drawer = (g, w, h, ink) => {
  g.fillStyle(0x000000, 0.25).fillRect(w * 0.2, h * 0.14, w * 0.68, h * 0.8);
  for (const [x, y, size, color] of [[0.14, 0.08, 0.46, 0x66557f], [0.4, 0.46, 0.44, 0x8a5a3a]] as const) {
    g.fillStyle(color).fillRect(w * x, h * y, w * size, h * size);
    g.lineStyle(ink, INK).strokeRect(w * x, h * y, w * size, h * size);
    g.fillStyle(0x2a2438).fillCircle(w * (x + size / 2), h * (y + size / 2), w * size * 0.36);
    g.lineStyle(ink, 0xb3a3d3).strokeCircle(w * (x + size / 2), h * (y + size / 2), w * size * 0.36);
    g.fillStyle(0x8a8f96).fillCircle(w * (x + size / 2), h * (y + size / 2), w * size * 0.12);
  }
};

export const RUSTFALL_NIGHT_LOOKS: Record<string, Drawer> = {
  'ground-rustfall-lantern': (g, w, h, ink) => lantern(g, w, h, ink, 0x2c3660, 0xbfd0ff, 0x222a4c),
  'ground-rustfall-lantern-lit': (g, w, h, ink) => lantern(g, w, h, ink, 0xf2a33a, 0xffffff, 0xfff0c0),
  'enemy-rustfall-magpie': magpie,
  'prop-rustfall-stall': stall,
  'prop-rustfall-bunting': bunting,
  'prop-rustfall-speaker': speaker,
};
