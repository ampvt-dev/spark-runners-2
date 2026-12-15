/**
 * EMBER FORGE LOOKS: code-drawn placeholders, until the designer's pictures arrive.
 *
 *   the rock   → dark plates with dull glowing cracks
 *   the river  → lava down the middle, with plates of cooled skin floating on it
 *   the works  → iron floor plates and conveyor belts
 *   the mine   → soft marshmallow, a bit toasted
 *   plus the lamps, the vent, and the robots you need to tell apart
 *
 * Grounds repeat top to bottom forever, so nothing may stop at a tile's edge.
 * Only the game loads this (it draws with Phaser), through ../looks.ts.
 */
import { type Drawer, type G, INK, crack, darken, lighten, mottle, seeded, strip, turnedRect, v, wave, wrapY } from '../../../game/drawKit';
import { type Touch, groundLooks, litBall, ringEye, shape } from '../../../game/groundLooks';
import { PALETTE } from '../../palette';

const LAVA = 0xff8a3c;
const IRON = 0x6a6270;
const BRASS = 0xc9913f;
const BRICK = 0xa85a44;
const CREAM = 0xfff2dc;
const TOAST = 0xd9a25a;

// --- Grounds (768 × 1152, repeats top to bottom) ------------------------------------------

const rock: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  mottle(g, w, h, color, rand, 60, 60);
  for (let i = 0; i < 16; i++) {
    const x = i % 2 ? w * (0.72 + rand() * 0.24) : w * (0.04 + rand() * 0.24);
    const y = rand() * h;
    const long = 90 + rand() * 130;
    crack(g, h, x, y, long, seeded(key + i), 0x6a2a1a, 9);
    crack(g, h, x, y, long, seeded(key + i), 0xc85a2a, 3);
  }
};

const lavaRiver: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(0x3a2c3c).fillRect(0, 0, w, h);
  mottle(g, w, h, 0x3a2c3c, rand, 40, 50);
  const mid = (y: number) => w / 2 + wave(h, y, 30, 1, 0.4);
  strip(g, h, mid, (y) => w * 0.29 + wave(h, y, 12, 3, 1.2), darken(color, 14));
  strip(g, h, mid, (y) => w * 0.26 + wave(h, y, 12, 3, 1.2), color);
  // Plates of cooled skin, floating along
  for (let i = 0; i < 26; i++) {
    const y = rand() * h;
    const r = 16 + rand() * 38;
    const x = mid(y) + (rand() - 0.5) * w * 0.44;
    const turn = rand() * 3;
    wrapY(h, y, r, (yy) => g.fillStyle(darken(color, 10 + (i % 3) * 5), 0.85).fillPoints(turnedRect(x, yy, r * 1.7, r, turn), true));
  }
};

const works: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  const size = w / 6;
  const rows = 8;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < 6; col++) {
      g.fillStyle(rand() > 0.5 ? lighten(color, 3) : darken(color, 3)).fillRect(col * size + 2, (row * h) / rows + 2, size - 4, h / rows - 4);
      for (const [dx, dy] of [[0.1, 0.08], [0.9, 0.92]]) g.fillStyle(darken(color, 12)).fillCircle((col + dx) * size, ((row + dy) * h) / rows, 4);
    }
  }
  // A conveyor belt near each edge
  for (const x of [0.1, 0.9]) {
    g.fillStyle(0x241d2c).fillRect(w * (x - 0.07), 0, w * 0.14, h);
    for (let i = 0; i < 24; i++) g.fillStyle(0x3c3446).fillRect(w * (x - 0.06), (i * h) / 24 + 4, w * 0.12, h / 24 - 10);
  }
};

const mallowGround: Drawer = (g, w, h, _ink, color, key) => {
  const rand = seeded(key);
  g.fillStyle(color).fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 30 + rand() * 60;
    const tone = rand() > 0.75 ? darken(TOAST, 14) : lighten(color, 2 + rand() * 5);
    wrapY(h, y, r, (yy) => g.fillStyle(tone, 0.5).fillEllipse(x, yy, r * 2, r * 1.4));
  }
};

/** Jagged rocks leaning in from both sides. The middle stays empty. */
const rockEdges: Drawer = (g, w, h, ink, color, key) => {
  const rand = seeded(key);
  for (let i = 0; i < 24; i++) {
    const side = i % 2 ? 1 : -1;
    const y = (i / 24) * h;
    const reach = w * (0.05 + rand() * 0.11);
    const tall = 44 + rand() * 46;
    const x = side < 0 ? 0 : w;
    const tone = [color, darken(color, 7), lighten(color, 5)][i % 3];
    const bump = rand() * 0.3;
    wrapY(h, y, tall + reach, (yy) => {
      const spike = [v(x, yy - tall), v(x - side * reach * 0.6, yy - tall * (0.5 - bump)), v(x - side * reach, yy + tall * 0.1), v(x - side * reach * 0.5, yy + tall * 0.6), v(x, yy + tall)];
      shape(g, spike, tone, ink * 0.5);
      g.lineStyle(ink * 0.5, LAVA, 0.6).lineBetween(x - side * reach * 0.62, yy - tall * (0.46 - bump), x - side * reach * 0.96, yy + tall * 0.08);
    });
  }
};

// --- Things on the ground -----------------------------------------------------------------

/** An iron miner's lamp from above. Both pictures use this, so they line up exactly. */
function minersLamp(g: G, w: number, h: number, ink: number, glass: number, middle: number): void {
  const c = w / 2;
  g.fillStyle(0x000000, 0.28).fillEllipse(c + w * 0.03, h * 0.56, w * 0.84, h * 0.8);
  shape(g, turnedRect(c, c, w * 0.74, h * 0.74, 0), darken(IRON, 12), ink);
  g.fillStyle(glass).fillCircle(c, c, w * 0.28);
  g.fillStyle(middle).fillCircle(c, c, w * 0.15);
  g.lineStyle(ink * 2.6, INK).strokeCircle(c, c, w * 0.28);
  g.lineStyle(ink * 1.4, IRON).strokeCircle(c, c, w * 0.28);
  for (const a of [0, Math.PI / 2]) {
    const [dx, dy] = [Math.cos(a) * w * 0.3, Math.sin(a) * w * 0.3];
    g.lineStyle(ink * 2.4, INK).lineBetween(c - dx, c - dy, c + dx, c + dy);
    g.lineStyle(ink * 1.2, IRON).lineBetween(c - dx, c - dy, c + dx, c + dy);
  }
}

const ventHole: Drawer = (g, w, h, ink) => {
  const rand = seeded('vent');
  const ring = (r: number, wobble: number) => Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const rr = w * (r + (rand() - 0.5) * wobble);
    return v(w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr);
  });
  shape(g, ring(0.42, 0.1), 0x4a3640, ink * 0.8);
  shape(g, ring(0.25, 0.06), 0x7a2c1a, ink * 0.8);
  g.fillStyle(0xb84a20).fillCircle(w / 2, h / 2, w * 0.1);
};

// --- Robots -------------------------------------------------------------------------------

const p = (w: number, h: number, pts: [number, number][]) => pts.map(([x, y]) => v(x * w, y * h));

const cinder: Drawer = (g, w, h, ink) => {
  for (const s of [1, -1]) shape(g, p(w, h, [[0.5 + 0.2 * s, 0.36], [0.5 + 0.48 * s, 0.2], [0.5 + 0.44 * s, 0.56], [0.5 + 0.2 * s, 0.6]]), PALETTE.nullGunmetalLight, ink);
  shape(g, p(w, h, [[0.3, 0.24], [0.56, 0.14], [0.76, 0.3], [0.8, 0.58], [0.62, 0.82], [0.36, 0.82], [0.2, 0.6]]), 0x4a4050, ink);
  g.lineStyle(ink * 1.4, LAVA).strokePoints(p(w, h, [[0.3, 0.32], [0.46, 0.4], [0.56, 0.28], [0.72, 0.38]]), false);
  ringEye(g, w * 0.5, h * 0.6, w * 0.13);
};

const anvil: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 3, 0xcfd6e0, 0.8).lineBetween(w * 0.12, h * 0.14, w * 0.88, h * 0.14);
  g.fillStyle(INK).fillRect(w * 0.47, h * 0.12, w * 0.06, h * 0.2);
  shape(g, p(w, h, [[0.04, 0.36], [0.2, 0.3], [0.94, 0.3], [0.94, 0.48], [0.68, 0.54], [0.64, 0.7], [0.8, 0.78], [0.8, 0.92], [0.2, 0.92], [0.2, 0.78], [0.36, 0.7], [0.32, 0.54]]), 0x77707f, ink);
  ringEye(g, w * 0.5, h * 0.62, w * 0.11);
};

const bottler: Drawer = (g, w, h, ink) => {
  litBall(g, w * 0.5, h * 0.36, w * 0.3, ink, PALETTE.nullGunmetal);
  ringEye(g, w * 0.5, h * 0.36, w * 0.12);
  for (const s of [1, -1]) g.lineStyle(ink * 3, INK).lineBetween(w * (0.5 + 0.28 * s), h * 0.46, w * (0.5 + 0.2 * s), h * 0.72);
  litBall(g, w * 0.5, h * 0.74, w * 0.2, ink, LAVA);
  g.fillStyle(0xffe0a0).fillCircle(w * 0.5, h * 0.76, w * 0.09);
  shape(g, p(w, h, [[0.43, 0.5], [0.57, 0.5], [0.56, 0.58], [0.44, 0.58]]), BRASS, ink * 0.8);
};

const sparkler: Drawer = (g, w, h, ink) => {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const [x, y] = [w / 2 + Math.cos(a) * w * 0.42, h / 2 + Math.sin(a) * h * 0.42];
    g.lineStyle(ink * 3, INK).lineBetween(w / 2, h / 2, x, y);
    g.lineStyle(ink * 1.5, BRASS).lineBetween(w / 2, h / 2, x, y);
    litBall(g, x, y, w * 0.07, ink * 0.8, 0xffe14d);
  }
  litBall(g, w / 2, h / 2, w * 0.22, ink, PALETTE.nullGunmetal);
  ringEye(g, w / 2, h / 2, w * 0.13);
};

const kiln: Drawer = (g, w, h, ink) => {
  for (const x of [0.24, 0.76]) litBall(g, w * x, h * 0.14, w * 0.09, ink, IRON);
  shape(g, p(w, h, [[0.1, 0.26], [0.24, 0.14], [0.76, 0.14], [0.9, 0.26], [0.9, 0.86], [0.1, 0.86]]), BRICK, ink);
  for (let row = 0; row < 4; row++) g.lineStyle(ink * 0.6, darken(BRICK, 16)).lineBetween(w * 0.12, h * (0.3 + row * 0.14), w * 0.88, h * (0.3 + row * 0.14));
  shape(g, p(w, h, [[0.3, 0.92], [0.3, 0.68], [0.4, 0.58], [0.6, 0.58], [0.7, 0.68], [0.7, 0.92]]), LAVA, ink);
  ringEye(g, w * 0.5, h * 0.36, w * 0.13);
};

const mallow: Drawer = (g, w, h, ink) => {
  g.lineStyle(ink * 2, INK).lineBetween(w * 0.88, h * 0.1, w * 0.8, h * 0.86);
  g.fillStyle(CREAM).fillRoundedRect(w * 0.2, h * 0.18, w * 0.56, h * 0.66, w * 0.18);
  g.fillStyle(TOAST).fillRoundedRect(w * 0.2, h * 0.18, w * 0.56, h * 0.2, w * 0.1);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.18, w * 0.56, h * 0.66, w * 0.18);
  ringEye(g, w * 0.48, h * 0.52, w * 0.12);
  g.lineStyle(ink, INK).beginPath().arc(w * 0.48, h * 0.66, w * 0.08, 0.2, Math.PI - 0.2).strokePath();
};

const huffAndPuff: Drawer = (g, w, h, ink) => {
  const bellows = (cx: number, fat: number, color: number) => {
    shape(g, p(w, h, [[cx - fat, 0.2], [cx, 0.06], [cx + fat, 0.2], [cx + fat * 0.9, 0.56], [cx + 0.05, 0.78], [cx + 0.05, 0.95], [cx - 0.05, 0.95], [cx - 0.05, 0.78], [cx - fat * 0.9, 0.56]]), color, ink);
    for (let i = 0; i < 3; i++) g.lineStyle(ink * 0.8, darken(color, 18)).lineBetween(w * (cx - fat * 0.85), h * (0.28 + i * 0.1), w * (cx + fat * 0.85), h * (0.28 + i * 0.1));
    ringEye(g, w * cx, h * 0.38, w * 0.075);
  };
  g.fillStyle(BRASS).fillRect(w * 0.3, h * 0.28, w * 0.4, h * 0.1);
  g.lineStyle(ink, INK).strokeRect(w * 0.3, h * 0.28, w * 0.4, h * 0.1);
  bellows(0.27, 0.24, 0xa8643c);
  bellows(0.76, 0.16, 0x8a5a7a);
};

/** Old Smelty from above: an iron belly, an oven door, two chimneys and a scarf. */
function smelty(g: G, w: number, h: number, ink: number, mood: 'shut' | 'open' | 'worn'): void {
  for (const s of [1, -1]) {
    shape(g, p(w, h, [[0.5 + 0.28 * s, 0.6], [0.5 + 0.46 * s, 0.66], [0.5 + 0.48 * s, 0.86], [0.5 + 0.32 * s, 0.84]]), darken(IRON, 10), ink); // a foot
    const lean = mood === 'worn' && s > 0 ? 0.12 : 0;
    shape(g, p(w, h, [[0.5 + 0.14 * s, 0.22], [0.5 + (0.16 + lean) * s, 0.03], [0.5 + (0.27 + lean) * s, 0.05], [0.5 + 0.28 * s, 0.26]]), IRON, ink); // a chimney
  }
  litBall(g, w * 0.5, h * 0.48, w * 0.36, ink, 0x8a7f8c);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.fillStyle(darken(IRON, 14)).fillCircle(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.48 + Math.sin(a) * w * 0.32, w * 0.014);
  }
  g.lineStyle(ink * 5, 0xc8504a).beginPath().arc(w * 0.5, h * 0.34, w * 0.3, 0.35, Math.PI - 0.35).strokePath(); // his scarf
  const door = p(w, h, [[0.36, 0.82], [0.36, 0.62], [0.43, 0.54], [0.57, 0.54], [0.64, 0.62], [0.64, 0.82]]);
  shape(g, door, mood === 'shut' ? darken(IRON, 18) : LAVA, ink);
  if (mood === 'shut') g.lineStyle(ink, LAVA).strokePoints(p(w, h, [[0.385, 0.8], [0.385, 0.635], [0.44, 0.565], [0.56, 0.565], [0.615, 0.635], [0.615, 0.8]]), false);
  else for (const x of [0.42, 0.5, 0.58]) litBall(g, w * x, h * 0.74, w * 0.032, ink * 0.5, 0xffe0a0);
  ringEye(g, w * 0.5, h * 0.3, w * 0.09);
}

// --- Ground targets -----------------------------------------------------------------------

const COLORS = { main: 0x8a5a4c, trim: 0x54485a, junk: [0xdfe6ee, 0xb8c0cc, 0xc9913f, 0x9a8f9a] };

/** A row of bricks, and a warm slit. */
const bricks: Touch = (g, w, h, ink) => {
  for (let i = 0; i < 4; i++) g.lineStyle(ink * 0.5, darken(BRICK, 16), 0.8).lineBetween(w * 0.16, h * (0.2 + i * 0.07), w * 0.84, h * (0.2 + i * 0.07));
  g.fillStyle(LAVA).fillRect(w * 0.38, h * 0.14, w * 0.24, h * 0.035);
};

export const EMBERFORGE_LOOKS: Record<string, Drawer> = {
  ...groundLooks('emberforge', { heap: 'spoon-heap', turret: 'spit-pipe', base: 'oven-fort' }, COLORS, { base: bricks, barrels: 1 }),
  'bg-emberforge-rock-far': rock,
  'bg-emberforge-lava-far': lavaRiver,
  'bg-emberforge-works-far': works,
  'bg-emberforge-mallow-far': mallowGround,
  'bg-emberforge-mid': rockEdges,
  'ground-emberforge-vent': ventHole,
  'ground-emberforge-lantern': (g, w, h, ink) => minersLamp(g, w, h, ink, 0x2c3048, 0x3a4060),
  'ground-emberforge-lantern-lit': (g, w, h, ink) => minersLamp(g, w, h, ink, 0xf2a33a, 0xfff0c0),
  'enemy-emberforge-cinder': cinder,
  'enemy-emberforge-anvil': anvil,
  'enemy-emberforge-bottler': bottler,
  'enemy-emberforge-sparkler': sparkler,
  'enemy-emberforge-kiln': kiln,
  'enemy-emberforge-mallow': mallow,
  'miniboss-emberforge-huff-and-puff': huffAndPuff,
  'boss-emberforge-old-smelty': (g, w, h, ink) => smelty(g, w, h, ink, 'shut'),
  'boss-emberforge-old-smelty-attack': (g, w, h, ink) => smelty(g, w, h, ink, 'open'),
  'boss-emberforge-old-smelty-damaged': (g, w, h, ink) => smelty(g, w, h, ink, 'worn'),
};
