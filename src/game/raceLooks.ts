/**
 * STAND-IN PICTURES for Spark Runs: gate posts, Conebots and cups, drawn by
 * code until the designer's art arrives (src/game/placeholders.ts uses them).
 */
import { PALETTE } from '../data/palette';
import { INK, v, type Drawer, type G } from './drawKit';

function poly(g: G, w: number, h: number, pts: [number, number][], color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.fillStyle(color).fillPoints(at, true);
  g.lineStyle(ink, INK).strokePoints(at, true);
}

/** A lantern on a stubby brass post, seen from above and a bit in front. */
const post = (glass: number, rim: number): Drawer => (g, w, h, ink) => {
  poly(g, w, h, [[0.42, 0.6], [0.58, 0.6], [0.62, 0.95], [0.38, 0.95]], 0x6f5a3a, ink);
  g.fillStyle(INK).fillCircle(w / 2, h * 0.38, w * 0.34);
  g.fillStyle(rim).fillCircle(w / 2, h * 0.38, w * 0.34 - ink);
  g.fillStyle(INK).fillCircle(w / 2, h * 0.38, w * 0.25);
  g.fillStyle(glass).fillCircle(w / 2, h * 0.38, w * 0.25 - ink * 0.6);
  g.fillStyle(0xffffff, 0.7).fillCircle(w * 0.43, h * 0.31, w * 0.06);
};

/** A traffic cone with one purple eye and tiny boots. Grumpy, or dizzy after a bump. */
const conebot = (dizzy: boolean): Drawer => (g, w, h, ink) => {
  for (const x of [0.3, 0.58]) poly(g, w, h, [[x, 0.84], [x + 0.12, 0.84], [x + 0.14, 0.96], [x - 0.02, 0.96]], 0x4a3f63, ink);
  poly(g, w, h, [[0.1, 0.74], [0.9, 0.74], [0.94, 0.86], [0.06, 0.86]], 0xd9531e, ink);
  poly(g, w, h, [[0.43, 0.06], [0.57, 0.06], [0.8, 0.76], [0.2, 0.76]], 0xff7a1f, ink);
  poly(g, w, h, [[0.37, 0.26], [0.63, 0.26], [0.68, 0.4], [0.32, 0.4]], 0xfff6e0, ink);
  const x = w / 2;
  const y = h * 0.55;
  g.fillStyle(INK).fillCircle(x, y, w * 0.13);
  g.fillStyle(0xfff6e0).fillCircle(x, y, w * 0.1);
  if (dizzy) g.lineStyle(ink * 0.8, 0x8a4dff).lineBetween(x - w * 0.06, y - h * 0.05, x + w * 0.06, y + h * 0.05).lineBetween(x + w * 0.06, y - h * 0.05, x - w * 0.06, y + h * 0.05);
  else {
    g.fillStyle(0x8a4dff).fillCircle(x, y, w * 0.07);
    g.fillStyle(INK).fillCircle(x, y, w * 0.035);
    g.lineStyle(ink * 1.6, INK).lineBetween(x - w * 0.14, h * 0.47, x + w * 0.12, h * 0.43); // a cross eyebrow
  }
  g.lineStyle(ink, INK).lineBetween(w * 0.42, h * 0.69, w * 0.58, h * 0.69);
};

const cup = (color: number): Drawer => (g, w, h, ink) => {
  for (const s of [-1, 1]) g.lineStyle(ink * 3.4, INK).strokeCircle(w * (0.5 + s * 0.27), h * 0.34, w * 0.11).lineStyle(ink * 1.6, color).strokeCircle(w * (0.5 + s * 0.27), h * 0.34, w * 0.11);
  poly(g, w, h, [[0.24, 0.14], [0.76, 0.14], [0.7, 0.46], [0.56, 0.6], [0.56, 0.72], [0.7, 0.8], [0.7, 0.9], [0.3, 0.9], [0.3, 0.8], [0.44, 0.72], [0.44, 0.6], [0.3, 0.46]], color, ink);
  g.fillStyle(0xffffff, 0.6).fillRect(w * 0.33, h * 0.2, w * 0.06, h * 0.22);
};

export const RACE_LOOKS: Record<string, Drawer> = {
  'race-post': post(0x3a4468, 0x8a7a5a),
  'race-post-lit': post(0xffe9a8, PALETTE.heroEnamel),
  'race-post-gold': post(PALETTE.supernovaGold, 0xfff3b0),
  'race-conebot': conebot(false),
  'race-conebot-dizzy': conebot(true),
  'race-cup-bronze': cup(0xc87a45),
  'race-cup-silver': cup(0xc4ccd8),
  'race-cup-gold': cup(PALETTE.supernovaGold),
};
