/**
 * STATION LOOKS: code-drawn pictures of the Spark Station's ten rooms, until
 * the designer's arrive. Each one is the LIT room, 344 × 128. The screen
 * darkens the rooms that aren't lit yet (src/scenes/StationScene.ts).
 *
 * The left side stays empty: that's where whoever lives there stands.
 */
import { PALETTE } from '../data/palette';
import { type Drawer, type G, INK, darken, lighten, v } from './drawKit';

const WOOD = 0x9a6a48;
const CREAM = 0xfff0d0;
const TEAL = 0x3f9c98;
const RED = 0xd9564a;
const GOLD = PALETTE.supernovaGold;

/** A room: wallpaper with stripes, a wooden floor, and a hanging lamp. */
function room(g: G, w: number, h: number, ink: number, wall: number): void {
  g.fillStyle(wall).fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) g.fillStyle(lighten(wall, 4), i % 2 ? 1 : 0).fillRect((i * w) / 12, 0, w / 12, h);
  g.fillStyle(WOOD).fillRect(0, h * 0.82, w, h * 0.18);
  g.fillStyle(darken(WOOD, 12)).fillRect(0, h * 0.82, w, h * 0.03);
  const x = w * 0.4;
  g.lineStyle(ink, INK).lineBetween(x, 0, x, h * 0.14);
  g.fillStyle(GOLD, 0.18).fillTriangle(x, h * 0.16, x - w * 0.2, h * 0.82, x + w * 0.2, h * 0.82);
  g.fillStyle(0xfff6d8).fillCircle(x, h * 0.24, h * 0.06);
  poly(g, w, h, [[0.37, 0.24], [0.385, 0.12], [0.415, 0.12], [0.43, 0.24]], RED, ink);
}

function poly(g: G, w: number, h: number, pts: [number, number][], color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.fillStyle(color).fillPoints(at, true);
  g.lineStyle(ink, INK).strokePoints(at, true);
}

/** A box with an ink outline. All in shares of the room's width and height. */
function block(g: G, w: number, h: number, x: number, y: number, bw: number, bh: number, color: number, ink: number): void {
  g.fillStyle(color).fillRect(x * w, y * h, bw * w, bh * h);
  g.lineStyle(ink, INK).strokeRect(x * w, y * h, bw * w, bh * h);
}

function dot(g: G, w: number, h: number, x: number, y: number, r: number, color: number, ink = 0): void {
  g.fillStyle(color).fillCircle(x * w, y * h, r * h);
  if (ink) g.lineStyle(ink, INK).strokeCircle(x * w, y * h, r * h);
}

export const STATION_LOOKS: Record<string, Drawer> = {
  // A page of Dot's diary: a small blue book with a moon on the cover
  'icon-night-log': (g, w, h, ink) => {
    block(g, w, h, 0.2, 0.1, 0.64, 0.8, CREAM, ink);
    block(g, w, h, 0.14, 0.08, 0.64, 0.8, 0x4a5ea8, ink);
    block(g, w, h, 0.14, 0.08, 0.1, 0.8, 0x36468a, ink);
    dot(g, w, h, 0.52, 0.44, 0.18, 0xfff0b8);
    dot(g, w, h, 0.6, 0.38, 0.15, 0x4a5ea8);
  },
  // An empty shelf, a small bed, and a moon at the window
  'station-bedroom': (g, w, h, ink) => {
    room(g, w, h, ink, 0x5a5a9a);
    block(g, w, h, 0.08, 0.16, 0.16, 0.36, 0x26305c, ink);
    dot(g, w, h, 0.17, 0.32, 0.11, 0xfff6d8);
    block(g, w, h, 0.5, 0.4, 0.14, 0.04, WOOD, ink); // the shelf. Nothing on it
    block(g, w, h, 0.68, 0.58, 0.28, 0.24, 0x7fb2ff, ink);
    block(g, w, h, 0.64, 0.44, 0.04, 0.4, WOOD, ink);
    dot(g, w, h, 0.74, 0.56, 0.09, CREAM, ink);
  },
  // A big radio, records, and a microphone
  'station-radio': (g, w, h, ink) => {
    room(g, w, h, ink, 0x6a4a8a);
    block(g, w, h, 0.52, 0.42, 0.3, 0.4, TEAL, ink);
    dot(g, w, h, 0.6, 0.62, 0.13, 0x2a2238, ink);
    dot(g, w, h, 0.74, 0.62, 0.13, 0x2a2238, ink);
    block(g, w, h, 0.58, 0.46, 0.18, 0.06, GOLD, ink * 0.6);
    for (const [x, y] of [[0.88, 0.26], [0.93, 0.48]]) {
      dot(g, w, h, x, y, 0.12, 0x2a2238, ink);
      dot(g, w, h, x, y, 0.04, RED);
    }
  },
  // A screen, curtains and a bowl of popcorn
  'station-movies': (g, w, h, ink) => {
    room(g, w, h, ink, 0x7a3a4a);
    block(g, w, h, 0.52, 0.14, 0.38, 0.46, 0xe8f6ff, ink);
    poly(g, w, h, [[0.71, 0.24], [0.78, 0.48], [0.71, 0.43], [0.64, 0.48]], PALETTE.heroEnamel, ink);
    for (const x of [0.48, 0.9]) block(g, w, h, x, 0.08, 0.05, 0.66, RED, ink);
    block(g, w, h, 0.36, 0.64, 0.1, 0.18, CREAM, ink);
    for (const [x, y] of [[0.38, 0.62], [0.41, 0.58], [0.44, 0.62]]) dot(g, w, h, x, y, 0.06, 0xfff6c8, ink * 0.6);
  },
  // A cozy nest of blankets, and a perch
  'station-nest': (g, w, h, ink) => {
    room(g, w, h, ink, 0x4a7a62);
    g.lineStyle(ink * 3, WOOD).lineBetween(w * 0.5, h * 0.36, w * 0.94, h * 0.36);
    g.fillStyle(0xc9913f).fillEllipse(w * 0.72, h * 0.74, w * 0.34, h * 0.3);
    g.lineStyle(ink, INK).strokeEllipse(w * 0.72, h * 0.74, w * 0.34, h * 0.3);
    g.fillStyle(CREAM).fillEllipse(w * 0.72, h * 0.68, w * 0.26, h * 0.16);
  },
  // Shelves of cups
  'station-trophies': (g, w, h, ink) => {
    room(g, w, h, ink, 0x8a6a3a);
    for (const y of [0.44, 0.76]) {
      block(g, w, h, 0.5, y, 0.44, 0.04, WOOD, ink);
      for (const x of [0.56, 0.66, 0.76, 0.86]) {
        poly(g, w, h, [[x - 0.025, y - 0.22], [x + 0.025, y - 0.22], [x + 0.012, y - 0.08], [x - 0.012, y - 0.08]], GOLD, ink * 0.7);
        block(g, w, h, x - 0.015, y - 0.06, 0.03, 0.06, darken(GOLD, 20), ink * 0.6);
      }
    }
  },
  // Books and a big squashy chair
  'station-nook': (g, w, h, ink) => {
    room(g, w, h, ink, 0x3f6a8a);
    for (const y of [0.18, 0.46]) {
      for (let i = 0; i < 9; i++) block(g, w, h, 0.68 + i * 0.028, y + (i % 3) * 0.02, 0.024, 0.22 - (i % 3) * 0.02, [RED, GOLD, TEAL, CREAM][i % 4], ink * 0.5);
      block(g, w, h, 0.66, y + 0.22, 0.28, 0.03, WOOD, ink);
    }
    block(g, w, h, 0.47, 0.46, 0.15, 0.3, RED, ink);
    block(g, w, h, 0.45, 0.6, 0.19, 0.2, lighten(RED, 6), ink);
  },
  // Pots, a brush and three splats
  'station-paint': (g, w, h, ink) => {
    room(g, w, h, ink, 0x6a6a9a);
    for (const [x, y, c] of [[0.6, 0.3, TEAL], [0.74, 0.42, PALETTE.heroEnamel], [0.88, 0.28, 0xb48cff]] as const) {
      dot(g, w, h, x, y, 0.12, c);
      dot(g, w, h, x + 0.03, y + 0.12, 0.05, c);
    }
    for (const [x, c] of [[0.52, RED], [0.64, GOLD], [0.76, 0x9be27a], [0.88, 0x7fb2ff]] as const) {
      block(g, w, h, x, 0.64, 0.07, 0.18, 0xdfe6ee, ink);
      block(g, w, h, x, 0.64, 0.07, 0.05, c, ink);
    }
  },
  // A counter, stools and a soup pot
  'station-snacks': (g, w, h, ink) => {
    room(g, w, h, ink, 0x9a5a3a);
    block(g, w, h, 0.46, 0.56, 0.48, 0.26, darken(WOOD, 8), ink);
    block(g, w, h, 0.44, 0.52, 0.52, 0.06, CREAM, ink);
    block(g, w, h, 0.78, 0.32, 0.11, 0.2, 0x8a8a9a, ink); // the soup pot
    for (const x of [0.5, 0.58, 0.66]) {
      dot(g, w, h, x + 0.02, 0.46, 0.06, [GOLD, RED, 0x9be27a][Math.round((x - 0.5) / 0.08)], ink * 0.7);
    }
    g.lineStyle(ink * 2, 0xdfe6ee).lineBetween(w * 0.84, h * 0.14, w * 0.84, h * 0.32); // the spoon. Just the one
  },
  // A workbench, a wrench and a pair of wings
  'station-workshop': (g, w, h, ink) => {
    room(g, w, h, ink, 0x7a4e3a);
    block(g, w, h, 0.48, 0.58, 0.46, 0.06, WOOD, ink);
    for (const x of [0.5, 0.89]) block(g, w, h, x, 0.64, 0.03, 0.18, darken(WOOD, 10), ink);
    poly(g, w, h, [[0.71, 0.2], [0.94, 0.52], [0.71, 0.44], [0.48, 0.52]], PALETTE.heroEnamel, ink);
    dot(g, w, h, 0.71, 0.36, 0.05, TEAL, ink);
  },
  // A round airlock door, a doormat and a coat hook
  'station-door': (g, w, h, ink) => {
    room(g, w, h, ink, 0x4a5a7a);
    dot(g, w, h, 0.72, 0.48, 0.34, 0x8a93a8, ink);
    dot(g, w, h, 0.72, 0.48, 0.26, 0xb8c4d8, ink);
    dot(g, w, h, 0.72, 0.42, 0.11, 0x26305c, ink);
    dot(g, w, h, 0.73, 0.4, 0.03, 0xffffff);
    block(g, w, h, 0.6, 0.83, 0.24, 0.08, RED, ink);
  },
};
