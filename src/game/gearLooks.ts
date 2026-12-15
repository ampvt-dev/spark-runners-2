/**
 * GEAR LOOKS: code-drawn placeholders for the guns, shots and Wingbots the new
 * worlds sell (Glowshroom Bog and on). When the designer's pictures arrive,
 * the game uses those instead.
 */
import { PALETTE } from '../data/palette';
import { type Drawer, type G, INK, darken, v } from './drawKit';

const CYAN = PALETTE.playerShot;
const STEEL = 0xdfe6ee;
const BRASS = 0xc9913f;
const PAPER = 0xfdfbf2;
const CORAL = 0xe46a53;
const GLOW = 0x8fe36b;
const ICE = 0xb8dcf0;

/** Fills a shape and outlines it in ink. */
function poly(g: G, w: number, h: number, pts: [number, number][], color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.fillStyle(color).fillPoints(at, true);
  g.lineStyle(ink, INK).strokePoints(at, true);
}

function ball(g: G, x: number, y: number, r: number, color: number, ink: number): void {
  g.fillStyle(color).fillCircle(x, y, r);
  g.fillStyle(0xffffff, 0.55).fillEllipse(x - r * 0.35, y - r * 0.4, r * 0.6, r * 0.36);
  g.lineStyle(ink, INK).strokeCircle(x, y, r);
}

/** A short barrel, pointing up, sitting on a round base. */
function barrel(g: G, w: number, h: number, ink: number, color: number, wide = 0.2): void {
  poly(g, w, h, [[0.5 - wide, 0.12], [0.5 + wide, 0.12], [0.5 + wide * 0.8, 0.6], [0.5 - wide * 0.8, 0.6]], color, ink);
  ball(g, w / 2, h * 0.64, w * 0.22, PALETTE.nullGunmetalLight, ink);
}

const PLANE: [number, number][] = [[0.5, 0.02], [0.96, 0.82], [0.58, 0.7], [0.5, 0.96], [0.42, 0.7], [0.04, 0.82]];

const yoyo: Drawer = (g, w, h, ink) => {
  ball(g, w / 2, h / 2, w * 0.46, CORAL, ink);
  g.lineStyle(ink * 2, CYAN).strokeCircle(w / 2, h / 2, w * 0.34);
  ball(g, w / 2, h / 2, w * 0.14, STEEL, ink);
};

const plane: Drawer = (g, w, h, ink) => {
  poly(g, w, h, PLANE, PAPER, ink);
  g.lineStyle(ink, CYAN).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.84);
};

const snowball: Drawer = (g, w, h, ink) => {
  ball(g, w / 2, h / 2, w * 0.44, 0xf2fbff, ink);
  g.lineStyle(ink * 1.6, CYAN).strokeCircle(w / 2, h / 2, w * 0.36);
};

/** A drop of fire, or a spark: pointed at both ends, hot in the middle. */
const drop = (outside: number, inside: number): Drawer => (g, w, h, ink) => {
  poly(g, w, h, [[0.5, 0.02], [0.9, 0.56], [0.72, 0.88], [0.5, 0.97], [0.28, 0.88], [0.1, 0.56]], outside, ink);
  poly(g, w, h, [[0.5, 0.24], [0.7, 0.6], [0.5, 0.84], [0.3, 0.6]], inside, 0.01);
};

const toast: Drawer = (g, w, h, ink) => {
  poly(g, w, h, [[0.12, 0.3], [0.22, 0.08], [0.78, 0.08], [0.88, 0.3], [0.8, 0.44], [0.8, 0.94], [0.2, 0.94], [0.2, 0.44]], 0xe0a860, ink);
  g.lineStyle(ink, CYAN).strokeRect(w * 0.28, h * 0.22, w * 0.44, h * 0.62);
  g.fillStyle(0xffe98a).fillRect(w * 0.38, h * 0.42, w * 0.24, h * 0.2);
};

/** A garden sprinkler: three brass arms with a drop of light on each. */
const sprinkler: Drawer = (g, w, h, ink) => {
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 + (i / 3) * Math.PI * 2;
    const [x, y] = [w / 2 + Math.cos(a) * w * 0.36, h / 2 + Math.sin(a) * h * 0.36];
    g.lineStyle(ink * 4, INK).lineBetween(w / 2, h / 2, x, y);
    g.lineStyle(ink * 2, BRASS).lineBetween(w / 2, h / 2, x, y);
    ball(g, x, y, w * 0.09, CYAN, ink);
  }
  ball(g, w / 2, h / 2, w * 0.17, BRASS, ink);
};

const lantern: Drawer = (g, w, h, ink) => {
  poly(g, w, h, [[0.3, 0.3], [0.7, 0.3], [0.78, 0.84], [0.22, 0.84]], BRASS, ink);
  ball(g, w / 2, h * 0.6, w * 0.19, GLOW, ink);
  g.lineStyle(ink * 1.6, INK).strokeEllipse(w / 2, h * 0.2, w * 0.24, h * 0.2);
};

export const GEAR_LOOKS: Record<string, Drawer> = {
  // --- Ember Forge ---
  'shot-player-snowball': snowball,
  'icon-nose-snowball-cannon': (g, w, h, ink) => {
    barrel(g, w, h * 1.2, ink, ICE, 0.3);
    snowball(g, w, h * 0.66, ink, 0, '');
  },
  'mount-nose-snowball-cannon': (g, w, h, ink) => barrel(g, w, h, ink, ICE, 0.28),
  'shot-player-ember': drop(0xffa53c, 0xfff6d8),
  'icon-nose-ember-spitter': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.36], [0.6, 0.36], [0.62, 0.54], [0.38, 0.54]], BRASS, ink);
    ball(g, w / 2, h * 0.72, w * 0.24, 0x4a4654, ink);
    poly(g, w, h, [[0.4, 0.7], [0.6, 0.7], [0.6, 0.82], [0.4, 0.82]], 0xffa53c, ink);
    for (const [x, y] of [[0.3, 0.22], [0.5, 0.12], [0.7, 0.24]]) ball(g, w * x, h * y, w * 0.07, 0xffa53c, ink);
  },
  'mount-nose-ember-spitter': (g, w, h, ink) => barrel(g, w, h, ink, 0x4a4654),
  'shot-player-spark': drop(CYAN, 0xffffff),
  'icon-tail-spark-sprinkler': sprinkler,
  'mount-tail-spark-sprinkler': sprinkler,
  'icon-tailmode-ring': (g, w, h, ink) => {
    for (let i = 0; i < 6; i++) {
      const [x, y] = [Math.cos((i / 6) * Math.PI * 2 + 0.5), Math.sin((i / 6) * Math.PI * 2 + 0.5)];
      for (const [wide, color] of [[4, INK], [2, 0xffffff]]) g.lineStyle(ink * wide, color).lineBetween(w * (0.5 + x * 0.18), h * (0.5 + y * 0.18), w * (0.5 + x * 0.42), h * (0.5 + y * 0.42));
    }
  },
  'icon-shield-oven-glove': (g, w, h, ink) => {
    poly(g, w, h, [[0.28, 0.5], [0.12, 0.36], [0.2, 0.24], [0.34, 0.34], [0.36, 0.14], [0.52, 0.06], [0.72, 0.14], [0.78, 0.36], [0.74, 0.7], [0.3, 0.7]], 0xd9534a, ink);
    poly(g, w, h, [[0.26, 0.7], [0.78, 0.7], [0.78, 0.92], [0.26, 0.92]], PAPER, ink);
    ball(g, w * 0.54, h * 0.42, w * 0.11, 0xffd84a, ink); // the duck
  },
  'icon-power-lava-lamp': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.08], [0.6, 0.08], [0.72, 0.66], [0.28, 0.66]], 0x6a2c58, ink);
    for (const [x, y, r] of [[0.5, 0.2, 0.06], [0.46, 0.38, 0.09], [0.56, 0.54, 0.1]]) g.fillStyle(0xff8a3c).fillCircle(w * x, h * y, w * r);
    poly(g, w, h, [[0.26, 0.66], [0.74, 0.66], [0.64, 0.8], [0.76, 0.94], [0.24, 0.94], [0.36, 0.8]], BRASS, ink);
  },
  'wing-toaster-bot': (g, w, h, ink) => {
    for (const s of [1, -1]) poly(g, w, h, [[0.5 + 0.3 * s, 0.44], [0.5 + 0.48 * s, 0.54], [0.5 + 0.46 * s, 0.74], [0.5 + 0.3 * s, 0.72]], BRASS, ink);
    for (const x of [0.36, 0.64]) poly(g, w, h, [[x - 0.1, 0.08], [x + 0.1, 0.08], [x + 0.1, 0.4], [x - 0.1, 0.4]], 0xe0a860, ink);
    poly(g, w, h, [[0.18, 0.34], [0.82, 0.34], [0.86, 0.84], [0.14, 0.84]], STEEL, ink);
    for (const x of [0.36, 0.64]) ball(g, w * x, h * 0.58, w * 0.09, CYAN, ink);
  },
  'shot-player-toast': toast,

  // --- Glowshroom Bog ---
  'shot-player-yoyo': yoyo,
  'icon-nose-yoyo-cannon': (g, w, h, ink) => {
    barrel(g, w, h * 1.2, ink, BRASS);
    yoyo(g, w, h * 0.78, ink, 0, '');
  },
  'mount-nose-yoyo-cannon': (g, w, h, ink) => barrel(g, w, h, ink, CORAL),
  'shot-player-plane': plane,
  'icon-nose-paper-plane-pod': (g, w, h, ink) => {
    poly(g, w, h, [[0.18, 0.56], [0.82, 0.56], [0.74, 0.96], [0.26, 0.96]], BRASS, ink);
    plane(g, w, h * 0.8, ink, 0, '');
  },
  'mount-nose-paper-plane-pod': (g, w, h, ink) => {
    for (const x of [0.3, 0.5, 0.7]) poly(g, w, h, [[x - 0.09, 0.2], [x + 0.09, 0.2], [x + 0.09, 0.74], [x - 0.09, 0.74]], STEEL, ink);
  },
  'shot-player-beam': (g, w, h) => {
    g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(CYAN).fillRoundedRect(w * 0.1, h * 0.03, w * 0.8, h * 0.94, w * 0.4);
    g.fillStyle(0xf4ffe0).fillRoundedRect(w * 0.28, h * 0.08, w * 0.44, h * 0.84, w * 0.22);
  },
  'icon-tail-rear-lantern': lantern,
  'mount-tail-rear-lantern': lantern,
  'icon-tailmode-wide': (g, w, h, ink) => {
    for (const x of [0.12, 0.5, 0.88]) {
      g.lineStyle(ink * 4, INK).lineBetween(w * 0.5, h * 0.16, w * x, h * 0.8);
      g.lineStyle(ink * 2, 0xffffff).lineBetween(w * 0.5, h * 0.16, w * x, h * 0.8);
      ball(g, w * x, h * 0.82, w * 0.1, 0xffffff, ink);
    }
  },
  'icon-shield-toadstool': (g, w, h, ink) => {
    poly(g, w, h, [[0.38, 0.56], [0.62, 0.56], [0.68, 0.92], [0.32, 0.92]], PAPER, ink);
    poly(g, w, h, [[0.06, 0.6], [0.12, 0.34], [0.32, 0.12], [0.5, 0.08], [0.68, 0.12], [0.88, 0.34], [0.94, 0.6]], CORAL, ink);
    for (const [x, y] of [[0.3, 0.36], [0.54, 0.24], [0.72, 0.44], [0.48, 0.5]]) g.fillStyle(PAPER).fillCircle(w * x, h * y, w * 0.06);
  },
  'icon-power-bog-burner': (g, w, h, ink) => {
    poly(g, w, h, [[0.26, 0.5], [0.74, 0.5], [0.84, 0.94], [0.16, 0.94]], darken(BRASS, 10), ink);
    ball(g, w / 2, h * 0.36, w * 0.28, GLOW, ink);
    ball(g, w * 0.34, h * 0.14, w * 0.08, GLOW, ink);
    ball(g, w * 0.64, h * 0.09, w * 0.06, GLOW, ink);
  },
  'wing-ribbit-bot': (g, w, h, ink) => {
    ball(g, w / 2, h * 0.56, w * 0.36, 0x6f9a55, ink);
    for (const x of [0.3, 0.7]) ball(g, w * x, h * 0.24, w * 0.13, 0xffffff, ink);
    g.fillStyle(CYAN).fillCircle(w * 0.3, h * 0.22, w * 0.06).fillCircle(w * 0.7, h * 0.22, w * 0.06);
    g.lineStyle(ink * 1.4, INK).lineBetween(w * 0.32, h * 0.6, w * 0.68, h * 0.6);
  },
};
