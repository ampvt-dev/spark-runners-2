/**
 * STAND-IN PICTURES for the Workshop: Spark Burst icons, gizmos and
 * Wingmates, drawn by code until the designer's art arrives
 * (src/game/placeholders.ts uses them when a picture is missing).
 */
import { PALETTE } from '../data/palette';
import { INK, lighten, v, type Drawer, type G } from './drawKit';

const STEEL = 0xd9e6f2;
const BRASS = 0xd9a441;
const CORAL = 0xe46a53;
const CREAM = 0xfff6e0;

function poly(g: G, w: number, h: number, pts: [number, number][], color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.fillStyle(color).fillPoints(at, true);
  g.lineStyle(ink, INK).strokePoints(at, true);
}

function disc(g: G, x: number, y: number, r: number, color: number, ink: number): void {
  g.fillStyle(color).fillCircle(x, y, r);
  g.lineStyle(ink, INK).strokeCircle(x, y, r);
}

/** A friendly round eye that glows cyan. */
function eye(g: G, x: number, y: number, r: number, ink: number, color: number = PALETTE.playerShot): void {
  disc(g, x, y, r, 0x1b1527, ink);
  g.fillStyle(color).fillCircle(x, y, r * 0.72);
  g.fillStyle(0xffffff).fillCircle(x - r * 0.25, y - r * 0.25, r * 0.26);
}

/** Every gizmo sits on the same little plug with two prongs. */
function plug(g: G, w: number, h: number, ink: number): void {
  for (const x of [0.4, 0.54]) poly(g, w, h, [[x, 0.84], [x + 0.06, 0.84], [x + 0.06, 0.97], [x, 0.97]], STEEL, ink);
  g.fillStyle(BRASS).fillRoundedRect(w * 0.28, h * 0.72, w * 0.44, h * 0.15, w * 0.04);
  g.lineStyle(ink, INK).strokeRoundedRect(w * 0.28, h * 0.72, w * 0.44, h * 0.15, w * 0.04);
}

/** A thick line with a dark edge. */
function line(g: G, w: number, h: number, pts: [number, number][], width: number, color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.lineStyle(width + ink * 2, INK).strokePoints(at, false);
  g.lineStyle(width, color).strokePoints(at, false);
}

const BOLT: [number, number][] = [[0.6, 0], [0.2, 0.55], [0.46, 0.55], [0.36, 1], [0.8, 0.4], [0.54, 0.4]];
const bolt = (x: number, y: number, s: number): [number, number][] => BOLT.map(([bx, by]) => [x + (bx - 0.5) * s, y + (by - 0.5) * s]);

/** Two see-through wings, one each side. */
function wings(g: G, x: number, y: number, wide: number, tall: number, color: number, ink: number, alpha = 0.9): void {
  for (const side of [-1, 1]) {
    g.fillStyle(color, alpha).fillEllipse(x + side * wide * 0.5, y, wide, tall);
    g.lineStyle(ink, INK).strokeEllipse(x + side * wide * 0.5, y, wide, tall);
  }
}

export const WORKSHOP_LOOKS: Record<string, Drawer> = {
  // Three plates on top of each other, with rivets
  'icon-plating': (g, w, h, ink) => {
    for (const [y, color] of [[0.56, 0x8a93a8], [0.34, 0xb8c4d8], [0.12, 0xf6a436]] as const) {
      g.fillStyle(color).fillRoundedRect(w * 0.12, h * y, w * 0.76, h * 0.34, { tl: 4, tr: 4, bl: h * 0.16, br: h * 0.16 });
      g.lineStyle(ink, INK).strokeRoundedRect(w * 0.12, h * y, w * 0.76, h * 0.34, { tl: 4, tr: 4, bl: h * 0.16, br: h * 0.16 });
      for (const x of [0.22, 0.78]) g.fillStyle(INK).fillCircle(w * x, h * (y + 0.08), w * 0.03);
    }
  },
  'icon-workshop': (g, w, h, ink) => {
    for (const side of [-1, 1]) {
      poly(g, w, h, [[0.5, 0.3], [0.5 + side * 0.44, 0.5], [0.5 + side * 0.4, 0.7], [0.5, 0.62]], PALETTE.heroEnamel, ink);
    }
    line(g, w, h, [[0.3, 0.88], [0.62, 0.36]], w * 0.12, CORAL, ink);
    poly(g, w, h, [[0.52, 0.38], [0.5, 0.14], [0.6, 0.06], [0.62, 0.22], [0.74, 0.28], [0.88, 0.18], [0.88, 0.34], [0.72, 0.48]], STEEL, ink);
  },

  // --- Spark Burst buttons: white symbols with a dark edge ---
  'icon-burst-time-freeze': (g, w, h, ink) => {
    for (const x of [0.28, 0.72]) disc(g, w * x, h * 0.2, w * 0.11, 0xffffff, ink * 1.4);
    disc(g, w / 2, h * 0.56, w * 0.36, 0xffffff, ink * 1.6);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI;
      g.lineStyle(ink * 2.4, 0x4fb8e8).lineBetween(w / 2 - Math.cos(a) * w * 0.24, h * 0.56 - Math.sin(a) * h * 0.24, w / 2 + Math.cos(a) * w * 0.24, h * 0.56 + Math.sin(a) * h * 0.24);
    }
  },
  'icon-burst-mega-beam': (g, w, h, ink) => {
    poly(g, w, h, [[0.32, 0.04], [0.68, 0.04], [0.62, 0.66], [0.38, 0.66]], 0xffffff, ink * 1.6);
    g.fillStyle(0x43edff).fillRect(w * 0.45, h * 0.07, w * 0.1, h * 0.56);
    poly(g, w, h, [[0.24, 0.64], [0.76, 0.64], [0.68, 0.94], [0.32, 0.94]], 0xffffff, ink * 1.6);
  },
  'icon-burst-magnet-storm': (g, w, h, ink) => {
    for (let arm = 0; arm < 3; arm++) {
      const pts = Array.from({ length: 12 }, (_, i): [number, number] => {
        const a = (arm / 3) * Math.PI * 2 + i * 0.2;
        const r = 0.12 + i * 0.03;
        return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r];
      });
      line(g, w, h, pts, w * 0.08, 0xffffff, ink * 1.2);
    }
    disc(g, w / 2, h / 2, w * 0.11, 0xff9f5a, ink * 1.4);
  },
  'icon-burst-lantern-dome': (g, w, h, ink) => {
    g.fillStyle(0xfff3b0, 0.5).fillCircle(w / 2, h / 2, w * 0.42);
    g.lineStyle(ink * 3, INK).strokeCircle(w / 2, h / 2, w * 0.42);
    g.lineStyle(ink * 1.6, 0xffffff).strokeCircle(w / 2, h / 2, w * 0.42).strokeEllipse(w / 2, h / 2, w * 0.42, h * 0.84);
    poly(g, w, h, [[0.5, 0.3], [0.68, 0.68], [0.5, 0.6], [0.32, 0.68]], 0xffffff, ink * 1.2);
  },

  // --- Gizmos, each on its plug ---
  'gizmo-bounce': (g, w, h, ink) => {
    plug(g, w, h, ink);
    line(g, w, h, [[0.34, 0.7], [0.66, 0.64], [0.34, 0.57], [0.66, 0.5], [0.34, 0.43], [0.6, 0.38]], w * 0.05, STEEL, ink);
    disc(g, w / 2, h * 0.22, w * 0.17, CORAL, ink);
    g.fillStyle(0xffffff, 0.7).fillEllipse(w * 0.44, h * 0.16, w * 0.1, h * 0.06);
  },
  'gizmo-pierce': (g, w, h, ink) => {
    plug(g, w, h, ink);
    poly(g, w, h, [[0.5, 0.02], [0.57, 0.5], [0.55, 0.72], [0.45, 0.72], [0.43, 0.5]], STEEL, ink);
    disc(g, w / 2, h * 0.42, w * 0.2, 0x7fd0c0, ink);
    for (const [x, y] of [[-0.07, -0.06], [0.07, -0.06], [-0.07, 0.07], [0.07, 0.07]]) g.fillStyle(INK).fillCircle(w * (0.5 + x), h * (0.42 + y), w * 0.026);
    poly(g, w, h, [[0.5, 0.02], [0.55, 0.3], [0.45, 0.3]], STEEL, ink);
  },
  'gizmo-split': (g, w, h, ink) => {
    plug(g, w, h, ink);
    g.fillStyle(0x4f9e6a).fillRoundedRect(w * 0.3, h * 0.5, w * 0.4, h * 0.24, w * 0.03);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.3, h * 0.5, w * 0.4, h * 0.24, w * 0.03);
    line(g, w, h, [[0.24, 0.08], [0.3, 0.3], [0.5, 0.46], [0.7, 0.3], [0.76, 0.08]], w * 0.08, BRASS, ink);
    disc(g, w / 2, h * 0.48, w * 0.07, BRASS, ink);
  },
  'gizmo-seek': (g, w, h, ink) => {
    plug(g, w, h, ink);
    g.fillStyle(0x4f9e6a).fillRoundedRect(w * 0.2, h * 0.3, w * 0.6, h * 0.44, w * 0.05);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.2, h * 0.3, w * 0.6, h * 0.44, w * 0.05);
    eye(g, w / 2, h * 0.5, w * 0.16, ink);
    line(g, w, h, [[0.7, 0.3], [0.78, 0.12]], w * 0.03, STEEL, ink);
    disc(g, w * 0.79, h * 0.12, w * 0.07, CORAL, ink);
  },
  'gizmo-big': (g, w, h, ink) => {
    plug(g, w, h, ink);
    g.fillStyle(0xf2c230).fillRoundedRect(w * 0.16, h * 0.46, w * 0.68, h * 0.28, w * 0.04);
    for (const x of [0.2, 0.4, 0.6]) poly(g, w, h, [[x, 0.72], [x + 0.1, 0.48], [x + 0.18, 0.48], [x + 0.08, 0.72]], 0x1b1527, 0.5);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.16, h * 0.46, w * 0.68, h * 0.28, w * 0.04);
    g.fillStyle(0xd8342c).fillEllipse(w / 2, h * 0.36, w * 0.5, h * 0.34);
    g.lineStyle(ink, INK).strokeEllipse(w / 2, h * 0.36, w * 0.5, h * 0.34);
    g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.42, h * 0.27, w * 0.16, h * 0.07);
  },
  'gizmo-freeze': (g, w, h, ink) => {
    plug(g, w, h, ink);
    g.fillStyle(CREAM).fillRoundedRect(w * 0.24, h * 0.08, w * 0.4, h * 0.66, w * 0.05);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.24, h * 0.08, w * 0.4, h * 0.66, w * 0.05);
    g.fillStyle(0x8fd8ff).fillRect(w * 0.3, h * 0.15, w * 0.28, h * 0.52);
    poly(g, w, h, [[0.64, 0.1], [0.84, 0.18], [0.84, 0.76], [0.64, 0.72]], STEEL, ink);
    for (const x of [0.32, 0.41, 0.5]) poly(g, w, h, [[x, 0.15], [x + 0.07, 0.15], [x + 0.035, 0.32]], 0xffffff, ink * 0.6);
  },
  'gizmo-zap': (g, w, h, ink) => {
    plug(g, w, h, ink);
    poly(g, w, h, [[0.34, 0.06], [0.62, 0.06], [0.62, 0.44], [0.8, 0.54], [0.78, 0.72], [0.4, 0.72], [0.34, 0.56]], 0xc79bff, ink);
    for (const y of [0.14, 0.28, 0.42]) g.fillStyle(CREAM).fillRect(w * 0.355, h * y, w * 0.25, h * 0.06);
    poly(g, w, h, bolt(0.2, 0.3, 0.3), PALETTE.playerShot, ink * 0.8);
    poly(g, w, h, bolt(0.84, 0.24, 0.3), PALETTE.playerShot, ink * 0.8);
  },

  // --- Wingmates ---
  'mate-glow-bug': (g, w, h, ink) => {
    g.fillStyle(0xd8ff7a, 0.35).fillCircle(w / 2, h * 0.64, w * 0.34);
    wings(g, w / 2, h * 0.42, w * 0.4, h * 0.24, 0xe8fbff, ink, 0.85);
    disc(g, w / 2, h * 0.64, w * 0.25, 0xd8ff7a, ink);
    g.fillStyle(0xffffff, 0.8).fillEllipse(w * 0.42, h * 0.56, w * 0.14, h * 0.1);
    disc(g, w / 2, h * 0.3, w * 0.2, 0x4a4460, ink);
    for (const x of [0.41, 0.59]) eye(g, w * x, h * 0.28, w * 0.08, ink * 0.7);
    for (const side of [-1, 1]) line(g, w, h, [[0.5 + side * 0.08, 0.12], [0.5 + side * 0.18, 0.03]], w * 0.02, 0x4a4460, ink * 0.5);
  },
  'mate-mini-magpie': (g, w, h, ink) => {
    for (const side of [-1, 1]) {
      poly(g, w, h, [[0.5, 0.34], [0.5 + side * 0.46, 0.5], [0.5 + side * 0.4, 0.7], [0.5, 0.62]], 0x2c3350, ink);
      poly(g, w, h, [[0.5 + side * 0.3, 0.5], [0.5 + side * 0.46, 0.5], [0.5 + side * 0.4, 0.68]], 0xffffff, ink * 0.8);
    }
    poly(g, w, h, [[0.42, 0.68], [0.58, 0.68], [0.56, 0.96], [0.44, 0.96]], 0x5f86ff, ink);
    disc(g, w / 2, h * 0.5, w * 0.23, 0x2c3350, ink);
    g.fillStyle(0xffffff).fillEllipse(w / 2, h * 0.6, w * 0.26, h * 0.2);
    poly(g, w, h, [[0.43, 0.26], [0.57, 0.26], [0.5, 0.1]], BRASS, ink);
    eye(g, w / 2, h * 0.4, w * 0.1, ink * 0.8);
    g.fillStyle(CORAL).fillRoundedRect(w * 0.58, h * 0.62, w * 0.16, h * 0.14, w * 0.02);
    g.lineStyle(ink * 0.8, INK).strokeRoundedRect(w * 0.58, h * 0.62, w * 0.16, h * 0.14, w * 0.02);
  },
  'mate-cloud-puff': (g, w, h, ink) => {
    const puffs: [number, number, number][] = [[0.28, 0.54, 0.18], [0.72, 0.54, 0.18], [0.42, 0.38, 0.2], [0.6, 0.4, 0.18], [0.5, 0.58, 0.22]];
    for (const [x, y, r] of puffs) g.fillStyle(INK).fillCircle(w * x, h * y, w * r + ink);
    for (const x of [0.32, 0.68]) line(g, w, h, [[x - 0.1, 0.84], [x + 0.1, 0.84]], w * 0.04, BRASS, ink * 0.8);
    for (const [x, y, r] of puffs) g.fillStyle(0xf2f8ff).fillCircle(w * x, h * y, w * r);
    for (const x of [0.42, 0.58]) g.fillStyle(INK).fillCircle(w * x, h * 0.5, w * 0.035);
    g.lineStyle(ink, INK).beginPath().arc(w / 2, h * 0.54, w * 0.07, 0.2, Math.PI - 0.2).strokePath();
    for (const x of [0.33, 0.67]) g.fillStyle(0xffb8c8, 0.9).fillCircle(w * x, h * 0.57, w * 0.035);
  },
  'mate-owlet': (g, w, h, ink) => {
    for (const side of [-1, 1]) {
      poly(g, w, h, [[0.5 + side * 0.18, 0.4], [0.5 + side * 0.46, 0.54], [0.5 + side * 0.36, 0.78], [0.5 + side * 0.16, 0.72]], 0x8a5a3c, ink);
      poly(g, w, h, [[0.5 + side * 0.26, 0.28], [0.5 + side * 0.3, 0.06], [0.5 + side * 0.08, 0.2]], 0x8a5a3c, ink);
    }
    g.fillStyle(0xb57a4e).fillEllipse(w / 2, h * 0.56, w * 0.58, h * 0.7);
    g.lineStyle(ink, INK).strokeEllipse(w / 2, h * 0.56, w * 0.58, h * 0.7);
    g.fillStyle(0xe8c49a).fillEllipse(w / 2, h * 0.72, w * 0.3, h * 0.28);
    for (const x of [0.36, 0.64]) eye(g, w * x, h * 0.4, w * 0.15, ink, 0xffc04a);
    poly(g, w, h, [[0.45, 0.48], [0.55, 0.48], [0.5, 0.6]], BRASS, ink * 0.8);
  },
  'mate-static-jr': (g, w, h, ink) => {
    wings(g, w / 2, h * 0.6, w * 0.46, h * 0.2, STEEL, ink);
    line(g, w, h, [[0.56, 0.26], [0.6, 0.12], [0.7, 0.06]], w * 0.03, STEEL, ink * 0.7);
    disc(g, w * 0.71, h * 0.06, w * 0.04, CORAL, ink * 0.7);
    disc(g, w / 2, h * 0.54, w * 0.3, 0xff9fd8, ink);
    disc(g, w / 2, h * 0.64, w * 0.15, 0x4a2a44, ink);
    disc(g, w / 2, h * 0.64, w * 0.06, 0xffc8ea, ink * 0.6);
    for (const x of [0.4, 0.6]) eye(g, w * x, h * 0.4, w * 0.075, ink * 0.7);
    for (const x of [0.2, 0.8]) disc(g, w * x, h * 0.46, w * 0.09, lighten(CORAL, 6), ink);
    g.lineStyle(ink * 1.6, INK).beginPath().arc(w / 2, h * 0.48, w * 0.32, Math.PI * 1.12, Math.PI * 1.88).strokePath();
  },
  'mate-bear': (g, w, h, ink) => {
    const fur = 0xc98a5a;
    for (const side of [-1, 1]) {
      disc(g, w * (0.5 + side * 0.2), h * 0.15, w * 0.1, fur, ink); // ears
      disc(g, w * (0.5 + side * 0.36), h * 0.5, w * 0.11, fur, ink); // arms, open wide
      disc(g, w * (0.5 + side * 0.17), h * 0.88, w * 0.1, fur, ink); // feet
    }
    disc(g, w / 2, h * 0.66, w * 0.27, fur, ink);
    poly(g, w, h, [[0.4, 0.6], [0.6, 0.58], [0.62, 0.76], [0.42, 0.78]], 0x4a9a98, ink * 0.7);
    disc(g, w / 2, h * 0.32, w * 0.25, fur, ink);
    g.fillStyle(0xf0c898).fillEllipse(w / 2, h * 0.4, w * 0.22, h * 0.15);
    disc(g, w * 0.5, h * 0.36, w * 0.035, INK, 0);
    disc(g, w * 0.4, h * 0.27, w * 0.035, INK, 0);
    disc(g, w * 0.61, h * 0.27, w * 0.055, 0x8a5a3c, ink * 0.6); // the button we found
    g.lineStyle(ink * 0.8, INK).beginPath().arc(w / 2, h * 0.4, w * 0.05, 0.3, Math.PI - 0.3).strokePath();
  },
  'fx-music-note': (g, w, h, ink) => {
    line(g, w, h, [[0.6, 0.72], [0.6, 0.14], [0.84, 0.3]], w * 0.1, 0xffffff, ink);
    g.fillStyle(0xffffff).fillEllipse(w * 0.44, h * 0.76, w * 0.4, h * 0.3);
    g.lineStyle(ink, INK).strokeEllipse(w * 0.44, h * 0.76, w * 0.4, h * 0.3);
  },
};
