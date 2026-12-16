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

/** A cut crystal, pointing up: one side in the light. */
const gem = (color: number): Drawer => (g, w, h, ink) => {
  poly(g, w, h, [[0.5, 0.02], [0.92, 0.3], [0.78, 0.96], [0.22, 0.96], [0.08, 0.3]], color, ink);
  poly(g, w, h, [[0.5, 0.06], [0.5, 0.92], [0.26, 0.92], [0.14, 0.32]], 0xffffff, 0.01);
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

const pinball: Drawer = (g, w, h, ink) => {
  ball(g, w / 2, h / 2, w * 0.42, STEEL, ink);
  g.lineStyle(ink * 1.6, CYAN).strokeCircle(w / 2, h / 2, w * 0.36);
};

const disco: Drawer = (g, w, h, ink) => {
  ball(g, w / 2, h / 2, w * 0.44, CYAN, ink);
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) if ((x + y) % 2) g.fillStyle(0xffffff, 0.9).fillRect(w * (0.2 + x * 0.155), h * (0.2 + y * 0.155), w * 0.13, h * 0.13);
  }
  g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.44);
};

const mine: Drawer = (g, w, h, ink) => {
  for (let i = 0; i < 8; i++) ball(g, w * (0.5 + Math.cos((i / 8) * Math.PI * 2) * 0.38), h * (0.5 + Math.sin((i / 8) * Math.PI * 2) * 0.38), w * 0.09, CYAN, ink * 0.7);
  ball(g, w / 2, h / 2, w * 0.33, STEEL, ink);
  ball(g, w / 2, h / 2, w * 0.13, 0xffffff, ink * 0.7);
};

const hatch: Drawer = (g, w, h, ink) => {
  ball(g, w / 2, h * 0.46, w * 0.34, PALETTE.nullGunmetalLight, ink);
  for (const x of [0.3, 0.7]) poly(g, w, h, [[x - 0.06, 0.1], [x + 0.06, 0.1], [x + 0.06, 0.26], [x - 0.06, 0.26]], BRASS, ink);
  mine(g, w, h * 0.94, ink, 0, '');
};

export const GEAR_LOOKS: Record<string, Drawer> = {
  // --- Geode Mines ---
  'shot-player-vortex': (g, w, h, ink) => {
    g.fillStyle(0x1f6a88).fillCircle(w / 2, h / 2, w * 0.46);
    for (let arm = 0; arm < 3; arm++) {
      const pts = Array.from({ length: 14 }, (_, i) => {
        const [a, r] = [(arm / 3) * Math.PI * 2 + i * 0.32, w * (0.05 + i * 0.031)];
        return v(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
      });
      g.lineStyle(ink * 2.6, arm ? CYAN : PAPER).strokePoints(pts, false);
    }
    g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.46);
  },
  'icon-nose-vortex-vac': (g, w, h, ink) => {
    ball(g, w * 0.5, h * 0.68, w * 0.27, CORAL, ink);
    poly(g, w, h, [[0.4, 0.5], [0.6, 0.5], [0.84, 0.14], [0.16, 0.14]], STEEL, ink);
    g.fillStyle(CYAN).fillEllipse(w * 0.5, h * 0.14, w * 0.66, h * 0.16);
    g.lineStyle(ink, INK).strokeEllipse(w * 0.5, h * 0.14, w * 0.66, h * 0.16);
    g.lineStyle(ink, PAPER).strokeEllipse(w * 0.5, h * 0.14, w * 0.36, h * 0.07);
    ball(g, w * 0.5, h * 0.7, w * 0.1, BRASS, ink);
  },
  'mount-nose-vortex-vac': (g, w, h, ink) => {
    barrel(g, w, h, ink, CORAL, 0.16);
    poly(g, w, h, [[0.38, 0.3], [0.62, 0.3], [0.78, 0.08], [0.22, 0.08]], STEEL, ink);
  },
  'shot-player-crystal': gem(0xa8f2ff),
  'shot-player-shard': gem(0xd8faff),
  'icon-nose-crystal-chucker': (g, w, h, ink) => {
    poly(g, w, h, [[0.18, 0.66], [0.82, 0.66], [0.74, 0.94], [0.26, 0.94]], BRASS, ink);
    for (const x of [0.14, 0.74]) poly(g, w, h, [[x, 0.4], [x + 0.12, 0.4], [x + 0.12, 0.8], [x, 0.8]], 0x8a6a4a, ink);
    poly(g, w, h, [[0.5, 0.04], [0.72, 0.28], [0.66, 0.66], [0.34, 0.66], [0.28, 0.28]], 0xa8f2ff, ink);
    poly(g, w, h, [[0.5, 0.04], [0.5, 0.66], [0.34, 0.66], [0.28, 0.28]], PAPER, ink * 0.6);
  },
  'mount-nose-crystal-chucker': (g, w, h, ink) => {
    barrel(g, w, h, ink, 0x8a6a4a, 0.18);
    poly(g, w, h, [[0.5, 0.02], [0.64, 0.16], [0.6, 0.36], [0.4, 0.36], [0.36, 0.16]], 0xa8f2ff, ink);
  },
  'shot-player-drill': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.02], [0.86, 0.7], [0.8, 0.96], [0.2, 0.96], [0.14, 0.7]], STEEL, ink);
    for (const y of [0.36, 0.54, 0.72]) g.lineStyle(ink * 1.8, CYAN).lineBetween(w * (0.5 - y * 0.4), h * (y + 0.08), w * (0.5 + y * 0.4), h * (y - 0.04));
  },
  'icon-tail-mole-drill': (g, w, h, ink) => {
    ball(g, w * 0.5, h * 0.3, w * 0.27, 0x9a7a6a, ink);
    for (const s of [1, -1]) g.lineStyle(ink * 0.7, INK).lineBetween(w * (0.5 + s * 0.2), h * 0.34, w * (0.5 + s * 0.46), h * 0.28).lineBetween(w * (0.5 + s * 0.2), h * 0.4, w * (0.5 + s * 0.46), h * 0.42);
    poly(g, w, h, [[0.28, 0.5], [0.72, 0.5], [0.5, 0.98]], STEEL, ink);
    g.lineStyle(ink, INK).lineBetween(w * 0.36, h * 0.66, w * 0.62, h * 0.58).lineBetween(w * 0.42, h * 0.8, w * 0.56, h * 0.74);
    for (const s of [1, -1]) g.fillStyle(INK).fillCircle(w * (0.5 + s * 0.09), h * 0.26, w * 0.03);
  },
  'mount-tail-mole-drill': (g, w, h, ink) => {
    ball(g, w / 2, h * 0.32, w * 0.24, BRASS, ink);
    poly(g, w, h, [[0.3, 0.42], [0.7, 0.42], [0.5, 0.94]], STEEL, ink);
  },
  'icon-shield-geode-shell': (g, w, h, ink) => {
    ball(g, w / 2, h / 2, w * 0.43, 0x8a8296, ink);
    poly(g, w, h, [[0.3, 0.2], [0.62, 0.16], [0.78, 0.46], [0.66, 0.76], [0.36, 0.78], [0.24, 0.5]], 0x6a4aa8, ink);
    for (const [x, y] of [[0.4, 0.34], [0.6, 0.38], [0.48, 0.58], [0.64, 0.62]]) poly(g, w, h, [[x, y - 0.1], [x + 0.06, y], [x, y + 0.1], [x - 0.06, y]], 0xd8c4ff, ink * 0.6);
  },
  'icon-power-crystal-heart': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.92], [0.12, 0.48], [0.14, 0.22], [0.32, 0.1], [0.5, 0.26], [0.68, 0.1], [0.86, 0.22], [0.88, 0.48]], 0xb48cff, ink);
    poly(g, w, h, [[0.5, 0.92], [0.12, 0.48], [0.34, 0.4]], 0x8a62d8, 0.01);
    poly(g, w, h, [[0.5, 0.26], [0.34, 0.4], [0.5, 0.92], [0.66, 0.4]], 0xd8c4ff, 0.01);
    g.lineStyle(ink * 1.6, BRASS).strokeCircle(w / 2, h * 0.48, w * 0.43);
  },

  // --- Cloudtop Isles ---
  'shot-player-lamplight': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.02], [0.9, 0.2], [0.84, 0.9], [0.5, 0.98], [0.16, 0.9], [0.1, 0.2]], CYAN, ink);
    poly(g, w, h, [[0.5, 0.1], [0.7, 0.24], [0.66, 0.84], [0.5, 0.9], [0.34, 0.84], [0.3, 0.24]], 0xfff8e0, 0.01);
  },
  'icon-nose-lighthouse-beam': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.2], [0.08, 0.02], [0.92, 0.02]], 0xffe9a8, 0.01);
    for (let i = 0; i < 4; i++) poly(g, w, h, [[0.34 - i * 0.02, 0.36 + i * 0.14], [0.66 + i * 0.02, 0.36 + i * 0.14], [0.68 + i * 0.02, 0.5 + i * 0.14], [0.32 - i * 0.02, 0.5 + i * 0.14]], i % 2 ? PAPER : CORAL, ink);
    ball(g, w / 2, h * 0.26, w * 0.15, 0xffe08a, ink);
  },
  'mount-nose-lighthouse-beam': (g, w, h, ink) => {
    barrel(g, w, h, ink, CORAL);
    poly(g, w, h, [[0.31, 0.28], [0.69, 0.28], [0.68, 0.42], [0.32, 0.42]], PAPER, ink);
    ball(g, w / 2, h * 0.14, w * 0.14, 0xffe08a, ink);
  },
  'shot-player-toot': (g, w, h, ink) => {
    for (const [x, y, r] of [[0.3, 0.8, 0.2], [0.7, 0.8, 0.2], [0.5, 0.74, 0.24]]) ball(g, w * x, h * y, w * r, PAPER, ink);
    poly(g, w, h, [[0.62, 0.02], [0.26, 0.5], [0.46, 0.5], [0.36, 0.86], [0.78, 0.38], [0.56, 0.38]], CYAN, ink);
  },
  'icon-nose-thunder-whistle': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.34], [0.94, 0.34], [0.94, 0.54], [0.4, 0.54]], BRASS, ink);
    ball(g, w * 0.4, h * 0.6, w * 0.27, BRASS, ink);
    ball(g, w * 0.4, h * 0.6, w * 0.1, 0x3a2f2a, ink);
    poly(g, w, h, [[0.3, 0.02], [0.14, 0.24], [0.25, 0.24], [0.18, 0.42], [0.42, 0.16], [0.3, 0.16]], CYAN, ink);
  },
  'mount-nose-thunder-whistle': (g, w, h, ink) => {
    barrel(g, w, h, ink, BRASS, 0.14);
    poly(g, w, h, [[0.4, 0.1], [0.6, 0.1], [0.6, 0.22], [0.4, 0.22]], CYAN, ink);
  },
  'wing-kite-bot': (g, w, h, ink) => {
    g.lineStyle(ink, INK).strokePoints([v(w * 0.5, h * 0.7), v(w * 0.56, h * 0.84), v(w * 0.46, h * 0.97)], false);
    poly(g, w, h, [[0.5, 0.04], [0.88, 0.4], [0.5, 0.8], [0.12, 0.4]], 0xf6a436, ink);
    poly(g, w, h, [[0.5, 0.04], [0.88, 0.4], [0.5, 0.4]], PAPER, ink);
    for (const x of [0.38, 0.62]) ball(g, w * x, h * 0.44, w * 0.08, CYAN, ink);
    poly(g, w, h, [[0.42, 0.84], [0.66, 0.9], [0.66, 0.8], [0.44, 0.92]], CORAL, ink * 0.7);
  },
  'icon-shield-thundercloud': (g, w, h, ink) => {
    for (const [x, y, r] of [[0.28, 0.56, 0.2], [0.72, 0.56, 0.2], [0.42, 0.38, 0.22], [0.62, 0.4, 0.2], [0.5, 0.6, 0.22]]) ball(g, w * x, h * y, w * r, 0x7f8fb8, ink);
    for (const [x, y, r] of [[0.3, 0.55, 0.16], [0.7, 0.55, 0.16], [0.5, 0.5, 0.24]]) g.fillStyle(0x7f8fb8).fillCircle(w * x, h * y, w * r);
    for (const s of [1, -1]) g.fillStyle(INK).fillCircle(w * (0.5 + s * 0.11), h * 0.5, w * 0.035);
    g.lineStyle(ink, INK).beginPath().arc(w * 0.5, h * 0.55, w * 0.07, 0.3, Math.PI - 0.3).strokePath();
    poly(g, w, h, [[0.56, 0.72], [0.42, 0.86], [0.5, 0.86], [0.44, 0.98], [0.62, 0.82], [0.54, 0.82]], 0xffe14d, ink * 0.8);
  },
  'icon-power-windmill': (g, w, h, ink) => {
    poly(g, w, h, [[0.36, 0.4], [0.64, 0.4], [0.74, 0.95], [0.26, 0.95]], BRASS, ink);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.5;
      const at = (r: number, turn: number): [number, number] => [0.5 + Math.cos(a + turn) * r, 0.4 + Math.sin(a + turn) * r];
      poly(g, w, h, [[0.5, 0.4], at(0.37, 0), at(0.37, 0.42), at(0.14, 0.6)], i % 2 ? PAPER : CORAL, ink);
    }
    ball(g, w / 2, h * 0.4, w * 0.07, STEEL, ink);
  },

  // --- Carnival Comet ---
  'shot-player-pinball': pinball,
  'icon-nose-pinball-launcher': (g, w, h, ink) => {
    poly(g, w, h, [[0.3, 0.2], [0.7, 0.2], [0.7, 0.94], [0.3, 0.94]], PALETTE.nullGunmetalLight, ink);
    for (let i = 0; i < 4; i++) g.lineStyle(ink * 1.8, CORAL).lineBetween(w * 0.36, h * (0.66 + i * 0.07), w * 0.64, h * (0.69 + i * 0.07));
    for (const s of [1, -1]) poly(g, w, h, [[0.5 + 0.1 * s, 0.24], [0.5 + 0.42 * s, 0.1], [0.5 + 0.4 * s, 0.22], [0.5 + 0.14 * s, 0.34]], CORAL, ink);
    ball(g, w / 2, h * 0.46, w * 0.15, STEEL, ink);
  },
  'mount-nose-pinball-launcher': (g, w, h, ink) => {
    barrel(g, w, h, ink, STEEL);
    ball(g, w / 2, h * 0.18, w * 0.13, 0xffffff, ink);
  },
  'shot-player-disco': disco,
  'icon-nose-disco-blaster': (g, w, h, ink) => {
    poly(g, w, h, [[0.2, 0.5], [0.8, 0.5], [0.72, 0.95], [0.28, 0.95]], 0x7a4a9a, ink);
    g.lineStyle(ink, INK).lineBetween(w / 2, 0, w / 2, h * 0.1);
    disco(g, w, h * 0.78, ink, 0, '');
  },
  'mount-nose-disco-blaster': (g, w, h, ink) => {
    barrel(g, w, h, ink, 0x7a4a9a, 0.28);
    ball(g, w / 2, h * 0.16, w * 0.16, CYAN, ink);
  },
  'shot-player-mine': mine,
  'icon-tail-mine-layer': hatch,
  'mount-tail-mine-layer': hatch,
  'icon-shield-big-top': (g, w, h, ink) => {
    for (let i = 0; i < 5; i++) poly(g, w, h, [[0.5, 0.14], [0.14 + i * 0.144, 0.5], [0.284 + i * 0.144, 0.5]], i % 2 ? PAPER : CORAL, ink * 0.5);
    for (let i = 0; i < 5; i++) poly(g, w, h, [[0.18 + i * 0.128, 0.5], [0.308 + i * 0.128, 0.5], [0.308 + i * 0.128, 0.86], [0.18 + i * 0.128, 0.86]], i % 2 ? PAPER : CORAL, ink * 0.5);
    poly(g, w, h, [[0.44, 0.6], [0.56, 0.6], [0.6, 0.86], [0.4, 0.86]], 0x3a2f4c, ink * 0.7);
    poly(g, w, h, [[0.5, 0.02], [0.68, 0.07], [0.5, 0.13]], 0xffd84a, ink * 0.7);
  },
  'icon-power-carousel': (g, w, h, ink) => {
    poly(g, w, h, [[0.08, 0.36], [0.5, 0.08], [0.92, 0.36]], CORAL, ink);
    poly(g, w, h, [[0.12, 0.8], [0.88, 0.8], [0.8, 0.93], [0.2, 0.93]], BRASS, ink);
    for (const x of [0.24, 0.5, 0.76]) {
      g.lineStyle(ink * 1.6, BRASS).lineBetween(w * x, h * 0.36, w * x, h * 0.8);
      ball(g, w * x, h * (x === 0.5 ? 0.54 : 0.62), w * 0.1, PAPER, ink);
    }
    ball(g, w / 2, h * 0.07, w * 0.06, CYAN, ink * 0.8);
  },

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
  // --- The Lantern Ark ---
  'shot-player-sunbeam': (g, w, h, ink) => {
    g.fillStyle(INK).fillRoundedRect(0, 0, w, h, w / 2);
    g.fillStyle(CYAN).fillRoundedRect(ink, ink, w - ink * 2, h - ink * 2, w * 0.42);
    g.fillStyle(0xfff4cc).fillRoundedRect(w * 0.22, h * 0.06, w * 0.56, h * 0.88, w * 0.28);
  },
  'icon-nose-sunbeam': (g, w, h, ink) => {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      poly(g, w, h, [[0.5 + Math.cos(a - 0.12) * 0.3, 0.44 + Math.sin(a - 0.12) * 0.3], [0.5 + Math.cos(a) * 0.43, 0.44 + Math.sin(a) * 0.43], [0.5 + Math.cos(a + 0.12) * 0.3, 0.44 + Math.sin(a + 0.12) * 0.3]], 0xffb84a, ink * 0.8);
    }
    ball(g, w * 0.5, h * 0.44, w * 0.28, 0xffd84d, ink);
    for (const s of [-1, 1]) g.fillStyle(INK).fillCircle(w * (0.5 + s * 0.09), h * 0.38, w * 0.028);
    poly(g, w, h, [[0.2, 0.5], [0.8, 0.5], [0.72, 0.95], [0.28, 0.95]], BRASS, ink);
    g.fillStyle(0xffffff, 0.35).fillRect(w * 0.3, h * 0.56, w * 0.08, h * 0.32);
  },
  'mount-nose-sunbeam': (g, w, h, ink) => {
    ball(g, w / 2, h * 0.2, w * 0.19, 0xffd84d, ink);
    barrel(g, w, h * 1.02, ink, BRASS, 0.2);
  },
  'shot-player-comet': (g, w, h, ink) => {
    poly(g, w, h, [[0.12, 0.3], [0.88, 0.3], [0.62, 0.7], [0.5, 0.98], [0.38, 0.7]], CYAN, ink);
    ball(g, w / 2, h * 0.28, w * 0.4, 0xffffff, ink);
  },
  'icon-tail-comet-tail': (g, w, h, ink) => {
    for (const [x, y, c] of [[0.2, 0.9, CYAN], [0.5, 0.97, PAPER], [0.8, 0.9, 0xffd84d]] as const) poly(g, w, h, [[0.3 + x * 0.1, 0.34], [0.6 + x * 0.1, 0.34], [x + 0.06, y], [x - 0.08, y - 0.04]], c, ink);
    ball(g, w / 2, h * 0.3, w * 0.25, ICE, ink);
  },
  'mount-tail-comet-tail': (g, w, h, ink) => {
    for (const x of [0.26, 0.5, 0.74]) poly(g, w, h, [[0.36, 0.4], [0.64, 0.4], [x, 0.94]], x === 0.5 ? PAPER : CYAN, ink);
    ball(g, w / 2, h * 0.3, w * 0.24, ICE, ink);
  },
  'icon-shield-chandelier-dome': (g, w, h, ink) => {
    g.fillStyle(ICE, 0.35).fillCircle(w / 2, h / 2, w * 0.45);
    g.lineStyle(ink * 1.4, BRASS).lineBetween(w * 0.5, h * 0.1, w * 0.5, h * 0.46);
    g.lineStyle(ink * 2.4, INK).beginPath().arc(w * 0.5, h * 0.38, w * 0.28, 0.1, Math.PI - 0.1).strokePath();
    g.lineStyle(ink * 1.3, 0xffd84d).beginPath().arc(w * 0.5, h * 0.38, w * 0.28, 0.1, Math.PI - 0.1).strokePath();
    for (const [x, y] of [[0.22, 0.42], [0.36, 0.64], [0.5, 0.72], [0.64, 0.64], [0.78, 0.42]]) poly(g, w, h, [[x, y], [x + 0.06, y + 0.09], [x, y + 0.18], [x - 0.06, y + 0.09]], 0xd8faff, ink * 0.8);
    g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.45);
  },
  'icon-power-fairy-lights': (g, w, h, ink) => {
    for (const [x, y, rx, ry] of [[0.5, 0.5, 0.78, 0.5], [0.5, 0.5, 0.5, 0.78], [0.48, 0.52, 0.66, 0.66]]) g.lineStyle(ink * 1.3, 0x4f8a5a).strokeEllipse(w * x, h * y, w * rx, h * ry);
    const colors = [0xffd84d, 0x4ac8c0, CORAL, 0x565470];
    for (let i = 0; i < 12; i++) {
      const [a, r] = [i * 2.4, 0.12 + (i / 12) * 0.28];
      ball(g, w * (0.5 + Math.cos(a) * r), h * (0.5 + Math.sin(a) * r), w * 0.075, colors[i % 4], ink * 0.8);
    }
  },
  'shot-player-glowbug': (g, w, h, ink) => {
    for (const s of [-1, 1]) g.fillStyle(0xffffff, 0.75).fillEllipse(w * (0.5 + s * 0.3), h * 0.4, w * 0.34, h * 0.5);
    ball(g, w / 2, h * 0.55, w * 0.3, GLOW, ink);
    g.fillStyle(CYAN).fillCircle(w / 2, h * 0.66, w * 0.14);
    for (const s of [-1, 1]) g.fillStyle(INK).fillCircle(w * (0.5 + s * 0.1), h * 0.42, w * 0.05);
  },
  'wing-jar-bot': (g, w, h, ink) => {
    for (const s of [-1, 1]) poly(g, w, h, [[0.5 + s * 0.26, 0.5], [0.5 + s * 0.48, 0.64], [0.5 + s * 0.26, 0.74]], STEEL, ink);
    ball(g, w / 2, h * 0.56, w * 0.32, ICE, ink);
    ball(g, w / 2, h * 0.66, w * 0.13, GLOW, ink);
    poly(g, w, h, [[0.3, 0.12], [0.7, 0.12], [0.74, 0.3], [0.26, 0.3]], CORAL, ink);
    for (const s of [-1, 1]) g.fillStyle(CYAN).fillCircle(w * (0.5 + s * 0.12), h * 0.44, w * 0.06);
  },
  // --- Midnight mode ---
  'shot-player-clock': (g, w, h, ink) => {
    for (const s of [-1, 1]) ball(g, w * (0.5 + s * 0.26), h * 0.17, w * 0.14, CYAN, ink);
    ball(g, w / 2, h * 0.56, w * 0.42, CYAN, ink);
    g.fillStyle(0xffffff).fillCircle(w / 2, h * 0.56, w * 0.28);
    g.lineStyle(ink * 1.3, INK).lineBetween(w / 2, h * 0.56, w / 2, h * 0.36).lineBetween(w / 2, h * 0.56, w * 0.66, h * 0.62);
  },
  'shot-player-brrring': (g, w, h, ink) => {
    const arc = (r: number, width: number, color: number) => g.lineStyle(width, color).beginPath().arc(w / 2, h * 1.1, r, Math.PI * 1.2, Math.PI * 1.8).strokePath();
    arc(h * 0.86, h * 0.26 + ink * 2, INK);
    arc(h * 0.86, h * 0.26, CYAN);
    arc(h * 0.5, h * 0.2, 0xffffff);
  },
  'icon-nose-alarm-clock': (g, w, h, ink) => {
    for (const s of [-1, 1]) ball(g, w * (0.5 + s * 0.2), h * 0.14, w * 0.1, BRASS, ink);
    poly(g, w, h, [[0.26, 0.56], [0.74, 0.56], [0.7, 0.95], [0.3, 0.95]], 0x3f9a98, ink);
    ball(g, w / 2, h * 0.43, w * 0.31, BRASS, ink);
    ball(g, w / 2, h * 0.43, w * 0.22, PAPER, ink * 0.8);
    g.lineStyle(ink * 1.8, INK).lineBetween(w / 2, h * 0.43, w / 2, h * 0.28).lineBetween(w / 2, h * 0.43, w * 0.62, h * 0.48);
    for (const s of [-1, 1]) g.lineStyle(ink * 1.3, CYAN).beginPath().arc(w * (0.5 + s * 0.3), h * 0.2, w * 0.14, s > 0 ? -1 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 1).strokePath(); // BRRRING
  },
  'mount-nose-alarm-clock': (g, w, h, ink) => {
    barrel(g, w, h * 1.02, ink, 0x3f9a98, 0.17);
    for (const s of [-1, 1]) ball(g, w * (0.5 + s * 0.13), h * 0.07, w * 0.065, BRASS, ink);
    ball(g, w / 2, h * 0.24, w * 0.2, BRASS, ink);
    ball(g, w / 2, h * 0.24, w * 0.12, PAPER, ink * 0.7);
  },
  'icon-shield-big-duvet': (g, w, h, ink) => {
    g.fillStyle(ICE, 0.35).fillCircle(w / 2, h / 2, w * 0.45);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        g.fillStyle((r + c) % 2 ? PAPER : 0x4a5fa8).fillRoundedRect(w * (0.2 + c * 0.2), h * (0.24 + r * 0.18), w * 0.2, h * 0.18, w * 0.06);
        g.lineStyle(ink, INK).strokeRoundedRect(w * (0.2 + c * 0.2), h * (0.24 + r * 0.18), w * 0.2, h * 0.18, w * 0.06);
      }
    }
    g.lineStyle(ink, INK).strokeCircle(w / 2, h / 2, w * 0.45);
    g.fillStyle(0xffffff, 0.6).fillEllipse(w * 0.32, h * 0.2, w * 0.16, h * 0.07);
  },
  'icon-power-midnight-oil': (g, w, h, ink) => {
    g.fillStyle(ICE, 0.45).fillRoundedRect(w * 0.34, h * 0.08, w * 0.32, h * 0.5, w * 0.12);
    g.lineStyle(ink, INK).strokeRoundedRect(w * 0.34, h * 0.08, w * 0.32, h * 0.5, w * 0.12);
    poly(g, w, h, [[0.5, 0.16], [0.6, 0.38], [0.5, 0.52], [0.4, 0.38]], 0x8ab0ff, ink * 0.8);
    ball(g, w / 2, h * 0.4, w * 0.045, 0xffffff, 0);
    poly(g, w, h, [[0.3, 0.56], [0.7, 0.56], [0.88, 0.78], [0.7, 0.9], [0.3, 0.9], [0.12, 0.78]], BRASS, ink);
    g.lineStyle(ink * 2, INK).strokeCircle(w * 0.9, h * 0.7, w * 0.07);
    g.fillStyle(0xffffff, 0.35).fillEllipse(w * 0.36, h * 0.68, w * 0.12, h * 0.06);
  },
};
