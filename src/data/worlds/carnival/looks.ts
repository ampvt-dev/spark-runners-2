/**
 * CARNIVAL COMET LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the midway  → painted planks in faded diamonds
 *   the parade  → dark paving with a row of stars down each side
 *   the derby   → shiny metal sheets with tyre marks
 *   the Big Top → raked sawdust
 *   the mirrors → silver glass diamonds
 *   plus Twinkle, the bulbs, the wonky mirror, the robots and the bosses
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, HAZARD_BLACK, HAZARD_YELLOW, INK, darken, lighten, mottle, seeded, strip, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const GOLD = 0xe0b040;
const BRASS = 0xc9913f;
const CREAM = 0xf4e6c8;
const PLUM = 0x7a4a86;
const TEAL = 0x3a9a96;
const STEEL = 0xb8c0cc;
const RED = 0xc8504a;
const RUBBER = 0x2a2432;

const TAU = Math.PI * 2;
const p = (w: number, h: number, pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));

/** A star with `points` points. `inner` is how deep its valleys are. */
function star(cx: number, cy: number, r: number, inner = 0.5, points = 5, turn = -Math.PI / 2) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const a = turn + (i / (points * 2)) * TAU;
    const rr = i % 2 ? r * inner : r;
    return v(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  });
}

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const diamonds = (cols: number, rows: number, pale: number): Drawer => (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  const [cw, rh] = [w / cols, h / rows];
  for (let row = 0; row <= rows * 2; row++) {
    for (let col = 0; col <= cols; col++) {
      // (the bottom row is drawn in the same shade as the top one, so the seam can't be seen)
      const shade = seeded(`${key}${row % (rows * 2)}-${col}`)();
      const x = col * cw + (row % 2 ? cw / 2 : 0);
      const y = (row * rh) / 2;
      const tone = shade > 0.5 ? lighten(color, shade * pale) : darken(color, shade * pale);
      g.fillStyle(tone).fillPoints([v(x, y - rh / 2 + 2), v(x + cw / 2 - 2, y), v(x, y + rh / 2 - 2), v(x - cw / 2 + 2, y)], true);
    }
  }
  mottle(g, w, h, color, rand, 14, 40);
};

const parade: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 36, 70);
  for (let i = 0; i < 6; i++) {
    for (const x of [0.11, 0.89]) g.fillStyle(lighten(color, 11)).fillPoints(star(w * x, ((i + 0.5) / 6) * h, 48), true);
  }
  // Confetti, swept to the sides
  for (let i = 0; i < 90; i++) {
    const x = rand() < 0.5 ? w * rand() * 0.2 : w * (0.8 + rand() * 0.2);
    g.fillStyle([GOLD, TEAL, CREAM, PLUM][i % 4], 0.5).fillRect(x, rand() * (h - 8), 8, 5);
  }
};

const derby: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 8; col++) g.fillStyle((row + col) % 2 ? lighten(color, 3) : darken(color, 3)).fillRect((col * w) / 8, (row * h) / 12, w / 8 + 1, h / 12 + 1);
  }
  // Long curvy tyre marks
  for (let i = 0; i < 4; i++) {
    const at = w * (0.2 + i * 0.2);
    const lean = rand() * 6;
    for (const side of [-9, 9]) strip(g, h, (y) => at + side + wave(h, y, 60, 1 + (i % 2), lean), () => 3.5, darken(color, 14), 0.7);
  }
  // A rail along each edge
  for (const x of [0, w - 22]) {
    g.fillStyle(HAZARD_YELLOW).fillRect(x, 0, 22, h);
    for (let i = 0; i < 24; i++) g.fillStyle(HAZARD_BLACK).fillRect(x, (i * h) / 24, 22, h / 48);
  }
};

const sawdust: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 50, 50);
  for (let i = 0; i < 11; i++) strip(g, h, (y) => w * (0.06 + i * 0.088) + wave(h, y, 16, 2, 0), () => 2.5, darken(color, 6), 0.8);
  // Folded tent cloth along the edges
  for (const side of [0, 1]) {
    for (let i = 0; i < 4; i++) {
      const at = side ? w - i * 20 - 10 : i * 20 + 10;
      strip(g, h, (y) => at + wave(h, y, 6, 3, i), () => 10, i % 2 ? darken(CREAM, 34) : darken(RED, 22));
    }
  }
};

/** Bunting and tent edges leaning in from both sides. The middle stays empty. */
const bunting: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (let i = 0; i < 18; i++) {
    const side = i % 2 ? 1 : -1;
    const y = (i / 18) * h;
    const reach = w * (0.07 + rand() * 0.08);
    const x = side < 0 ? 0 : w;
    const tone = [color, darken(TEAL, 22), darken(CREAM, 30)][i % 3];
    wrapY(h, y, 70, (yy) => {
      shape(g, [v(x, yy - 34), v(x - side * reach, yy), v(x, yy + 34)], tone, ink * 0.5);
      g.lineStyle(ink * 0.5, INK, 0.8).lineBetween(x, yy - 50, x - side * reach * 0.6, yy - 50);
      g.fillStyle(0x4a4458).fillCircle(x - side * reach * 0.6, yy - 44, 7);
    });
  }
};

// --- Twinkle ------------------------------------------------------------------------------

function twinkle(g: G, w: number, h: number, ink: number, awake: boolean): void {
  const body = awake ? 0xffd86a : 0x8f9ac8;
  const [cx, cy] = [w / 2, h * 0.54];
  shape(g, star(cx, cy, w * 0.44, 0.6), body, ink);
  g.fillStyle(lighten(body, 16)).fillCircle(cx, cy, w * 0.2);
  for (const s of [-1, 1]) {
    const x = cx + s * w * 0.1;
    if (awake) {
      g.fillStyle(INK).fillCircle(x, cy - h * 0.02, w * 0.05);
      g.fillStyle(0xffffff).fillCircle(x - w * 0.015, cy - h * 0.035, w * 0.018);
    } else {
      g.lineStyle(ink, INK).beginPath().arc(x, cy - h * 0.03, w * 0.045, 0.2, Math.PI - 0.2).strokePath();
    }
    g.fillStyle(0xff9a5a, 0.7).fillCircle(cx + s * w * 0.18, cy + h * 0.06, w * 0.035);
  }
  g.lineStyle(ink, INK).beginPath().arc(cx, cy + h * 0.04, w * 0.06, 0.2, Math.PI - 0.2).strokePath();
  const tip = awake ? 0.5 : 0.62;
  shape(g, p(w, h, [[tip - 0.1, 0.2], [tip, 0.02], [tip + 0.1, 0.2]]), TEAL, ink * 0.8); // her party hat
}

// --- Things on the ground -----------------------------------------------------------------

/** One giant light bulb in a socket. Both pictures use this, so they line up exactly. */
function bigBulb(g: G, w: number, h: number, ink: number, glass: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.56, w * 0.84, h * 0.8);
  litBall(g, c, c, w * 0.4, ink, darken(BRASS, 16));
  g.fillStyle(glass).fillCircle(c, c, w * 0.29);
  g.lineStyle(ink * 1.4, INK).strokeCircle(c, c, w * 0.29);
  g.lineStyle(ink * 1.6, middle).strokePoints(p(w, h, [[0.36, 0.56], [0.43, 0.42], [0.5, 0.56], [0.57, 0.42], [0.64, 0.56]]), false);
  g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.4, h * 0.36, w * 0.1, h * 0.06);
  for (let i = 0; i < 4; i++) g.fillStyle(INK).fillCircle(c + Math.cos((i / 4) * TAU + 0.8) * w * 0.35, c + Math.sin((i / 4) * TAU + 0.8) * w * 0.35, w * 0.022);
}

const wonkyMirror: Drawer = (g, w, h, ink) => {
  const edge = (side: number, inset: number) => Array.from({ length: 13 }, (_, i) => v(w * (0.5 + side * (0.26 - inset + Math.sin(i * 0.9) * 0.05)), h * (0.08 + inset + (i / 12) * (0.84 - inset * 2))));
  const loop = (inset: number) => [...edge(-1, inset), ...edge(1, inset).reverse()];
  shape(g, loop(0), BRASS, ink);
  shape(g, loop(0.05), 0xa8c0e0, ink * 0.7);
  for (const x of [0.4, 0.52]) g.lineStyle(ink * 1.6, 0xffffff, 0.7).strokePoints(p(w, h, [[x, 0.2], [x + 0.05, 0.36], [x - 0.02, 0.52], [x + 0.04, 0.7]]), false);
};

// --- Robots -------------------------------------------------------------------------------

const balloon: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink, INK).lineBetween(w * 0.5, h * 0.64, w * 0.5, h * 0.82);
  shape(g, p(w, h, [[0.4, 0.8], [0.6, 0.8], [0.6, 0.96], [0.4, 0.96]]), PALETTE.nullGunmetalLight, ink);
  litBall(g, w * 0.5, h * 0.36, w * 0.32, ink, TEAL);
  shape(g, p(w, h, [[0.45, 0.7], [0.5, 0.62], [0.55, 0.7]]), TEAL, ink * 0.8);
  ringEye(g, w * 0.5, h * 0.4, w * 0.13);
};

const dart: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.46, 0.66], [0.54, 0.66], [0.5, 0.99]]), STEEL, ink * 0.8);
  shape(g, p(w, h, [[0.38, 0.3], [0.62, 0.3], [0.6, 0.7], [0.4, 0.7]]), PALETTE.nullGunmetalLight, ink);
  for (const [a, b, c] of [[0.12, 0.2, 0.4], [0.88, 0.8, 0.6]]) shape(g, p(w, h, [[a, 0.04], [c, 0.3], [c, 0.46], [b, 0.3]]), RED, ink);
  shape(g, p(w, h, [[0.42, 0.04], [0.58, 0.04], [0.56, 0.32], [0.44, 0.32]]), CREAM, ink);
  ringEye(g, w * 0.5, h * 0.5, w * 0.11);
};

const bumper: Drawer = (g, w, h, ink) => {
  g.fillStyle(RUBBER).fillCircle(w / 2, h / 2, w * 0.47); // the rubber ring
  g.lineStyle(ink * 1.6, 0x5a5266).strokeCircle(w / 2, h / 2, w * 0.43);
  g.fillStyle(HAZARD_YELLOW).fillRoundedRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64, w * 0.2);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.22, h * 0.18, w * 0.56, h * 0.64, w * 0.2);
  g.fillStyle(0x3a3346).fillRoundedRect(w * 0.32, h * 0.26, w * 0.36, h * 0.2, w * 0.06); // the seat
  shape(g, star(w * 0.5, h * 0.56, w * 0.08), CREAM, ink * 0.6);
  g.lineStyle(ink * 1.6, STEEL).lineBetween(w * 0.5, h * 0.24, w * 0.5, h * 0.06);
  g.fillStyle(0xbff6ff).fillPoints(star(w * 0.5, h * 0.07, w * 0.07, 0.4, 4), true);
  ringEye(g, w * 0.5, h * 0.72, w * 0.1);
};

const pony: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 3, INK).lineBetween(w * 0.5, h * 0.02, w * 0.5, h * 0.98);
  g.lineStyle(ink * 1.4, GOLD).lineBetween(w * 0.5, h * 0.02, w * 0.5, h * 0.98);
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.12 * s, 0.6], [0.5 + 0.3 * s, 0.7], [0.5 + 0.26 * s, 0.92], [0.5 + 0.14 * s, 0.88]]), CREAM, ink);
  litBall(g, w * 0.5, h * 0.6, w * 0.24, ink, CREAM);
  shape(g, p(w, h, [[0.3, 0.56], [0.7, 0.56], [0.66, 0.7], [0.34, 0.7]]), PLUM, ink * 0.8);
  shape(g, p(w, h, [[0.36, 0.14], [0.64, 0.14], [0.66, 0.4], [0.58, 0.54], [0.42, 0.54], [0.34, 0.4]]), CREAM, ink);
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.06 * s, 0.14], [0.5 + 0.2 * s, 0.02], [0.5 + 0.18 * s, 0.2]]), GOLD, ink * 0.8);
  ringEye(g, w * 0.5, h * 0.32, w * 0.11);
};

const juggler: Drawer = (g, w, h, ink) => {
  for (const s of [-1, 1]) g.lineStyle(ink * 3, INK).strokePoints(p(w, h, [[0.5 + 0.18 * s, 0.6], [0.5 + 0.36 * s, 0.56], [0.5 + 0.4 * s, 0.38]]), false);
  litBall(g, w * 0.5, h * 0.86, w * 0.11, ink, RUBBER);
  litBall(g, w * 0.5, h * 0.62, w * 0.24, ink, PALETTE.nullGunmetal);
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    litBall(g, w * (0.5 + Math.cos(a) * 0.36), h * (0.4 + Math.sin(a) * 0.3), w * 0.075, ink * 0.8, [TEAL, GOLD, CREAM][i % 3]);
  }
  ringEye(g, w * 0.5, h * 0.6, w * 0.12);
};

const teacup: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 5, INK).strokeCircle(w * 0.86, h * 0.5, w * 0.09);
  g.lineStyle(ink * 2.6, TEAL).strokeCircle(w * 0.86, h * 0.5, w * 0.09);
  litBall(g, w * 0.46, h * 0.5, w * 0.38, ink, TEAL);
  g.lineStyle(ink * 2, GOLD).strokeCircle(w * 0.46, h * 0.5, w * 0.34);
  g.fillStyle(0x5a3a2c).fillCircle(w * 0.46, h * 0.5, w * 0.27);
  g.lineStyle(ink, INK).strokeCircle(w * 0.46, h * 0.5, w * 0.27);
  ringEye(g, w * 0.46, h * 0.5, w * 0.15);
};

const strongbot: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 4, INK).lineBetween(w * 0.1, h * 0.2, w * 0.9, h * 0.2);
  g.lineStyle(ink * 2, STEEL).lineBetween(w * 0.1, h * 0.2, w * 0.9, h * 0.2);
  for (const s of [-1, 1]) {
    g.lineStyle(ink * 7, INK).strokePoints(p(w, h, [[0.5 + 0.22 * s, 0.5], [0.5 + 0.36 * s, 0.42], [0.5 + 0.28 * s, 0.2]]), false);
    g.lineStyle(ink * 4, PALETTE.nullGunmetalLight).strokePoints(p(w, h, [[0.5 + 0.22 * s, 0.5], [0.5 + 0.36 * s, 0.42], [0.5 + 0.28 * s, 0.2]]), false);
    litBall(g, w * (0.5 + 0.38 * s), h * 0.18, w * 0.12, ink, 0x3a3346);
  }
  shape(g, p(w, h, [[0.26, 0.38], [0.74, 0.38], [0.7, 0.74], [0.62, 0.92], [0.38, 0.92], [0.3, 0.74]]), PALETTE.nullGunmetal, ink);
  shape(g, p(w, h, [[0.3, 0.72], [0.7, 0.72], [0.67, 0.82], [0.33, 0.82]]), GOLD, ink * 0.8);
  ringEye(g, w * 0.5, h * 0.5, w * 0.11);
  for (const s of [-1, 1]) g.lineStyle(ink * 1.6, INK).beginPath().arc(w * (0.5 + 0.07 * s), h * 0.63, w * 0.06, 0.2, Math.PI - 0.2).strokePath(); // his moustache
};

const hotdog: Drawer = (g, w, h, ink) => {
  for (const x of [0.16, 0.84]) for (const y of [0.28, 0.74]) litBall(g, w * x, h * y, w * 0.09, ink, RUBBER);
  g.fillStyle(CREAM).fillRoundedRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72, w * 0.08);
  for (const x of [0.28, 0.5, 0.72]) g.fillStyle(RED).fillRect(w * (x - 0.05), h * 0.14, w * 0.1, h * 0.18);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72, w * 0.08);
  ringEye(g, w * 0.5, h * 0.77, w * 0.07);
};

const mustard: Drawer = (g, w, h, ink) => {
  shape(g, p(w, h, [[0.42, 0.6], [0.58, 0.6], [0.54, 0.98], [0.46, 0.98]]), RED, ink);
  litBall(g, w / 2, h * 0.42, w * 0.32, ink, 0xe8bb34);
  litBall(g, w / 2, h * 0.42, w * 0.14, ink * 0.8, RED);
};

const wobbly: Drawer = (g, w, h, ink) => {
  const side = (s: number) => Array.from({ length: 13 }, (_, i) => v(w * (0.5 + s * (0.2 + Math.cos((i / 12) * TAU) * 0.13)), h * (0.06 + (i / 12) * 0.88)));
  shape(g, [...side(-1), ...side(1).reverse()], 0xa9bddb, ink);
  g.lineStyle(ink * 1.6, 0xffffff, 0.6).lineBetween(w * 0.36, h * 0.12, w * 0.43, h * 0.4);
  g.fillStyle(INK).fillEllipse(w * 0.5, h * 0.3, w * 0.22, h * 0.32);
  g.lineStyle(ink * 2.2, PALETTE.nullRingEye).strokeEllipse(w * 0.5, h * 0.3, w * 0.14, h * 0.22);
  g.lineStyle(ink * 1.4, INK).strokePoints(p(w, h, [[0.38, 0.72], [0.44, 0.78], [0.5, 0.72], [0.56, 0.78], [0.62, 0.72]]), false);
};

// --- Bosses -------------------------------------------------------------------------------

const wheelyFace: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.36, ink, PLUM);
  g.lineStyle(ink * 3, GOLD).strokeCircle(w / 2, h / 2, w * 0.32);
  for (let i = 0; i < 12; i++) litBall(g, w / 2 + Math.cos((i / 12) * TAU) * w * 0.32, h / 2 + Math.sin((i / 12) * TAU) * w * 0.32, w * 0.025, ink * 0.5, i % 2 ? 0x3a3346 : 0xffe08a);
  ringEye(g, w * 0.5, h * 0.46, w * 0.12);
  for (const s of [-1, 1]) shape(g, p(w, h, [[0.5 + 0.02 * s, 0.35], [0.5 + 0.2 * s, 0.27], [0.5 + 0.21 * s, 0.33], [0.5 + 0.03 * s, 0.41]]), 0x3a3346, ink * 0.6);
  shape(g, p(w, h, [[0.38, 0.63], [0.62, 0.63], [0.6, 0.71], [0.4, 0.71]]), STEEL, ink * 0.8);
  for (const x of [0.44, 0.5, 0.56]) g.lineStyle(ink * 0.7, INK).lineBetween(w * x, h * 0.63, w * x, h * 0.71);
};

const wheelyWheel: Drawer = (g, w, h, ink) => {
  const c = w / 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const [x, y] = [c + Math.cos(a) * w * 0.42, h / 2 + Math.sin(a) * h * 0.42];
    g.lineStyle(ink * 4, INK).lineBetween(c, h / 2, x, y);
    g.lineStyle(ink * 2, i % 2 ? PLUM : GOLD).lineBetween(c, h / 2, x, y);
  }
  for (const r of [0.42, 0.3]) {
    g.lineStyle(ink * 5, INK).strokeCircle(c, h / 2, w * r);
    g.lineStyle(ink * 3, r > 0.4 ? PLUM : GOLD).strokeCircle(c, h / 2, w * r);
  }
  for (let i = 0; i < 24; i++) litBall(g, c + Math.cos((i / 24) * TAU) * w * 0.42, h / 2 + Math.sin((i / 24) * TAU) * h * 0.42, w * 0.015, ink * 0.5, i % 2 ? 0x4a4458 : 0xffe08a);
};

const cabin: Drawer = (g, w, h, ink) => {
  g.fillStyle(TEAL).fillRoundedRect(w * 0.16, h * 0.28, w * 0.68, h * 0.6, w * 0.2);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.16, h * 0.28, w * 0.68, h * 0.6, w * 0.2);
  shape(g, p(w, h, [[0.08, 0.34], [0.5, 0.06], [0.92, 0.34]]), GOLD, ink);
  litBall(g, w * 0.5, h * 0.56, w * 0.15, ink, RED);
};

const balloonBomb: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h * 0.5, w * 0.4, ink, 0x4660b0);
  for (const x of [0.36, 0.64]) g.lineStyle(ink * 1.8, GOLD).lineBetween(w * x, h * 0.18, w * x, h * 0.82);
  shape(g, p(w, h, [[0.42, 0.02], [0.58, 0.02], [0.5, 0.14]]), 0x4660b0, ink * 0.8);
  litBall(g, w / 2, h * 0.9, w * 0.07, ink * 0.7, 0xffe14d);
};

const latch: Drawer = (g, w, h, ink) => {
  g.fillStyle(BRASS).fillRoundedRect(w * 0.14, h * 0.1, w * 0.72, h * 0.8, w * 0.16);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.14, h * 0.1, w * 0.72, h * 0.8, w * 0.16);
  shape(g, p(w, h, [[0.38, 0.16], [0.62, 0.16], [0.56, 0.56], [0.44, 0.56]]), lighten(BRASS, 16), ink * 0.8);
  litBall(g, w * 0.5, h * 0.64, w * 0.15, ink, 0xe0483c);
};

const glove: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).strokeCircle(w * 0.5, h * 0.08, w * 0.06);
  shape(g, p(w, h, [[0.32, 0.14], [0.68, 0.14], [0.66, 0.32], [0.34, 0.32]]), CREAM, ink);
  litBall(g, w * 0.5, h * 0.62, w * 0.34, ink, RED);
  litBall(g, w * 0.2, h * 0.5, w * 0.13, ink, RED);
  shape(g, star(w * 0.52, h * 0.6, w * 0.13), GOLD, ink * 0.8);
};

const ball: Drawer = (g, w, h, ink) => {
  litBall(g, w / 2, h / 2, w * 0.44, ink, TEAL);
  g.fillStyle(CREAM).slice(w / 2, h / 2, w * 0.43, 0, Math.PI).fillPath();
  g.lineStyle(ink * 3, GOLD).lineBetween(w * 0.07, h / 2, w * 0.93, h / 2);
  g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.44);
};

/** Razzle Dazzle from the front: a painted box; then the lid pops and he bounces out. */
function razzle(g: G, w: number, h: number, ink: number, mood: 'shut' | 'out' | 'worn'): void {
  const lean = mood === 'worn' ? 0.07 : 0;
  // The crank on the side
  g.lineStyle(ink * 3.4, INK).strokePoints(p(w, h, [[0.84, 0.66], [0.94, 0.66], [0.94, mood === 'worn' ? 0.78 : 0.54]]), false);
  litBall(g, w * 0.94, h * (mood === 'worn' ? 0.79 : 0.53), w * 0.03, ink, RED);
  // The box
  shape(g, p(w, h, [[0.16, 0.46], [0.84, 0.46], [0.84, 0.92], [0.16, 0.92]]), PLUM, ink);
  for (const y of [0.48, 0.88]) shape(g, p(w, h, [[0.16, y], [0.84, y], [0.84, y + 0.04], [0.16, y + 0.04]]), GOLD, ink * 0.6);
  for (const x of [0.26, 0.74]) shape(g, star(w * x, h * 0.62, w * 0.06), GOLD, ink * 0.6);
  if (mood === 'shut') {
    shape(g, p(w, h, [[0.12, 0.34], [0.88, 0.34], [0.86, 0.47], [0.14, 0.47]]), lighten(PLUM, 10), ink); // the lid
    shape(g, star(w * 0.5, h * 0.67, w * 0.15, 0.62), INK, ink);
    ringEye(g, w * 0.5, h * 0.68, w * 0.085);
    return;
  }
  g.fillStyle(0x2a2036).fillEllipse(w * 0.5, h * 0.47, w * 0.6, h * 0.07); // the hole
  shape(g, p(w, h, [[0.1, 0.3], [0.2, 0.18], [0.24, 0.44], [0.16, 0.46]]), lighten(PLUM, 10), ink); // the lid, thrown open
  for (let i = 0; i < 4; i++) g.lineStyle(ink * 2.6, i % 2 ? STEEL : darken(STEEL, 14)).strokeEllipse(w * (0.5 + lean * (1 - i / 4)), h * (0.47 - i * 0.035), w * 0.2, h * 0.045); // the spring
  const [x, y] = [0.5 + lean, 0.26];
  for (const s of [-1, 1]) {
    g.lineStyle(ink * 3, INK).lineBetween(w * (x + 0.12 * s), h * (y + 0.06), w * (x + 0.28 * s), h * (y + (mood === 'worn' ? 0.16 : -0.02)));
    litBall(g, w * (x + 0.3 * s), h * (y + (mood === 'worn' ? 0.17 : -0.03)), w * 0.045, ink, 0xfdfbf2);
  }
  litBall(g, w * x, h * y, w * 0.14, ink, PALETTE.nullGunmetalLight);
  const squash = mood === 'worn' ? 0.06 : 0.14;
  shape(g, p(w, h, [[x - 0.1, y - 0.1 - squash], [x + 0.1, y - 0.1 - squash], [x + 0.09, y - 0.1], [x - 0.09, y - 0.1]]), GOLD, ink); // his top hat
  shape(g, p(w, h, [[x - 0.16, y - 0.11], [x + 0.16, y - 0.11], [x + 0.16, y - 0.085], [x - 0.16, y - 0.085]]), GOLD, ink);
  ringEye(g, w * x, h * y, w * 0.075);
  for (const s of [-1, 1]) shape(g, p(w, h, [[x, y + 0.14], [x + 0.1 * s, y + 0.1], [x + 0.1 * s, y + 0.18]]), RED, ink * 0.8); // and bow tie
}

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x8a5a92, trim: 0x4c4060, junk: [GOLD, TEAL, CREAM, 0xb8c0cc] };

/** A striped awning, and a ticket slot. */
const stripes: Touch = (g, w, h, ink) => {
  for (let i = 0; i < 5; i++) g.fillStyle(i % 2 ? CREAM : RED, 0.9).fillRect(w * (0.18 + i * 0.128), h * 0.16, w * 0.128, h * 0.2);
  g.lineStyle(ink * 0.7, INK).strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.2);
};

export const CARNIVAL_LOOKS: Record<string, Drawer> = {
  ...groundLooks('carnival', { heap: 'prize-heap', turret: 'popgun', base: 'ticket-fort' }, COLORS, { base: stripes, barrels: 1 }),
  'bg-carnival-midway-far': diamonds(4, 6, 8),
  'bg-carnival-parade-far': parade,
  'bg-carnival-derby-far': derby,
  'bg-carnival-bigtop-far': sawdust,
  'bg-carnival-mirrors-far': diamonds(6, 8, 14),
  'bg-carnival-mid': bunting,
  'prop-carnival-mirror': wonkyMirror,
  'star-twinkle': (g, w, h, ink) => twinkle(g, w, h, ink, true),
  'star-twinkle-asleep': (g, w, h, ink) => twinkle(g, w, h, ink, false),
  'ground-carnival-lantern': (g, w, h, ink) => bigBulb(g, w, h, ink, 0x2c3048, 0x555c78),
  'ground-carnival-lantern-lit': (g, w, h, ink) => bigBulb(g, w, h, ink, 0xf6b84a, 0xfff6d8),
  'enemy-carnival-balloon': balloon,
  'enemy-carnival-dart': dart,
  'enemy-carnival-bumper': bumper,
  'enemy-carnival-pony': pony,
  'enemy-carnival-juggler': juggler,
  'enemy-carnival-teacup': teacup,
  'enemy-carnival-strongbot': strongbot,
  'enemy-carnival-hotdog': hotdog,
  'enemy-carnival-hotdog-turret': mustard,
  'enemy-carnival-wobbly': wobbly,
  'miniboss-carnival-big-wheely': wheelyFace,
  'miniboss-carnival-big-wheely-wheel': wheelyWheel,
  'boss-carnival-razzle-dazzle': (g, w, h, ink) => razzle(g, w, h, ink, 'shut'),
  'boss-carnival-razzle-dazzle-attack': (g, w, h, ink) => razzle(g, w, h, ink, 'out'),
  'boss-carnival-razzle-dazzle-damaged': (g, w, h, ink) => razzle(g, w, h, ink, 'worn'),
  'bosspart-carnival-cabin': cabin,
  'bosspart-carnival-balloon-bomb': balloonBomb,
  'bosspart-carnival-razzle-latch': latch,
  'bosspart-carnival-razzle-glove': glove,
  'bosspart-carnival-razzle-ball': ball,
};
