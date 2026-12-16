/**
 * NIGHT PARTS LOOKS: code-drawn placeholders for Spark Runners 2's new
 * cannons and their shots, the ship move buttons and the Streak icon.
 * When the designer's pictures arrive, the game uses those instead.
 */
import { PALETTE } from '../data/palette';
import { type Drawer, type G, INK, darken, seeded, v } from './drawKit';

const STEEL = 0xdfe6ee;
const BRASS = 0xc9913f;
const CREAM = 0xfff6d8;
const CORAL = 0xe46a53;
const BUTTER = 0xffd24a;

/** Fills a shape and outlines it in ink. */
function poly(g: G, w: number, h: number, pts: [number, number][], color: number, ink: number): void {
  const at = pts.map(([x, y]) => v(x * w, y * h));
  g.fillStyle(color).fillPoints(at, true);
  g.lineStyle(ink, INK).strokePoints(at, true);
}

const BOLT: [number, number][] = [[0.62, 0.02], [0.14, 0.56], [0.44, 0.56], [0.34, 0.98], [0.88, 0.4], [0.56, 0.4]];

/** A two-armed boomerang, point at the top. */
const BLADE: [number, number][] = [[0.5, 0.14], [0.62, 0.2], [0.94, 0.72], [0.9, 0.84], [0.78, 0.82], [0.5, 0.42], [0.22, 0.82], [0.1, 0.84], [0.06, 0.72], [0.38, 0.2]];

/** A puffy bit of popcorn. */
function puff(g: G, x: number, y: number, r: number): void {
  g.fillStyle(CREAM).fillCircle(x - r * 0.4, y, r * 0.6).fillCircle(x + r * 0.4, y - r * 0.1, r * 0.6).fillCircle(x, y - r * 0.45, r * 0.55).fillCircle(x, y + r * 0.35, r * 0.5);
  g.fillStyle(BUTTER).fillCircle(x, y, r * 0.24);
}

/** A round tank of popcorn. */
function tank(g: G, x: number, y: number, r: number, ink: number): void {
  const rand = seeded('popcorn');
  g.fillStyle(0xbfe6f2).fillCircle(x, y, r);
  for (let i = 0; i < 7; i++) {
    const a = rand() * Math.PI * 2;
    const away = r * 0.55 * Math.sqrt(rand());
    puff(g, x + Math.cos(a) * away, y + Math.sin(a) * away, r * 0.34);
  }
  g.fillStyle(0xffffff, 0.6).fillEllipse(x - r * 0.4, y - r * 0.5, r * 0.5, r * 0.26);
  g.lineStyle(ink, INK).strokeCircle(x, y, r);
}

/** A fork: a handle, a bar and three prongs with glowing tips. `x`, `y` and `s` place it on the picture. */
function fork(g: G, x: number, y: number, s: number, ink: number): void {
  const bar = (bx: number, by: number, bw: number, bh: number, color: number) => {
    g.fillStyle(color).fillRoundedRect(x + bx * s, y + by * s, bw * s, bh * s, Math.min(bw, bh) * s * 0.4);
    g.lineStyle(ink, INK).strokeRoundedRect(x + bx * s, y + by * s, bw * s, bh * s, Math.min(bw, bh) * s * 0.4);
  };
  for (const px of [-0.26, -0.06, 0.14]) bar(px, -0.46, 0.12, 0.42, STEEL);
  bar(-0.28, -0.12, 0.56, 0.16, STEEL);
  bar(-0.14, 0.02, 0.28, 0.34, BRASS);
  g.fillStyle(PALETTE.playerShot);
  for (const px of [-0.2, 0, 0.2]) g.fillCircle(x + px * s, y - 0.43 * s, 0.06 * s);
}

/** A Mini-Bee from above, facing up: a stripy ball with stubby wings and one big eye. */
function bee(g: G, x: number, y: number, r: number, ink: number): void {
  for (const side of [-1, 1]) {
    g.fillStyle(0xe8fbff, 0.85).fillEllipse(x + side * r * 0.8, y - r * 0.1, r * 0.9, r * 0.6);
    g.lineStyle(ink, INK).strokeEllipse(x + side * r * 0.8, y - r * 0.1, r * 0.9, r * 0.6);
  }
  g.fillStyle(BUTTER).fillEllipse(x, y + r * 0.1, r * 1.2, r * 1.6);
  g.fillStyle(INK).fillRect(x - r * 0.56, y + r * 0.16, r * 1.12, r * 0.2).fillRect(x - r * 0.46, y + r * 0.52, r * 0.92, r * 0.18);
  g.lineStyle(ink * 1.2, INK).strokeEllipse(x, y + r * 0.1, r * 1.2, r * 1.6);
  g.fillStyle(0xffffff).fillCircle(x, y - r * 0.3, r * 0.28);
  g.fillStyle(PALETTE.playerShot).fillCircle(x, y - r * 0.34, r * 0.16);
}

export const NIGHT_PARTS_LOOKS: Record<string, Drawer> = {
  // --- Lightning Fork ---
  'shot-player-zap': (g, w, h, ink) => {
    poly(g, w, h, BOLT, PALETTE.playerShot, ink);
    g.lineStyle(Math.max(1, ink), 0xffffff).strokePoints([v(w * 0.52, h * 0.2), v(w * 0.34, h * 0.48), v(w * 0.6, h * 0.48), v(w * 0.46, h * 0.78)], false);
  },
  'mount-nose-lightning-fork': (g, w, h, ink) => fork(g, w / 2, h * 0.5, w * 0.8, ink),
  'icon-nose-lightning-fork': (g, w, h, ink) => {
    fork(g, w / 2, h * 0.54, w * 0.94, ink);
    g.lineStyle(ink * 1.4, 0xffffff).strokePoints([v(w * 0.3, h * 0.14), v(w * 0.4, h * 0.05), v(w * 0.5, h * 0.15), v(w * 0.6, h * 0.05), v(w * 0.7, h * 0.14)], false);
  },

  // --- Boomerang Blades ---
  'shot-player-boomerang': (g, w, h, ink) => {
    poly(g, w, h, BLADE, STEEL, ink);
    g.lineStyle(ink * 1.2, PALETTE.playerShot).strokePoints([v(w * 0.14, h * 0.72), v(w * 0.42, h * 0.27), v(w * 0.5, h * 0.22), v(w * 0.58, h * 0.27), v(w * 0.86, h * 0.72)], false);
  },
  'mount-nose-boomerang-blades': (g, w, h, ink) => {
    poly(g, w, h, [[0.42, 0.8], [0.42, 0.4], [0.22, 0.22], [0.3, 0.12], [0.5, 0.28], [0.7, 0.12], [0.78, 0.22], [0.58, 0.4], [0.58, 0.8]], PALETTE.nullGunmetalLight, ink);
    g.fillStyle(PALETTE.playerShot).fillCircle(w / 2, h * 0.4, w * 0.06);
  },
  'icon-nose-boomerang-blades': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.94], [0.42, 0.56], [0.58, 0.56], [0.6, 0.94]], BRASS, ink);
    NIGHT_PARTS_LOOKS['shot-player-boomerang'](g, w, h * 0.8, ink, 0, '');
    g.fillStyle(CORAL).fillCircle(w / 2, h * 0.28, w * 0.06);
    g.lineStyle(ink, INK).strokeCircle(w / 2, h * 0.28, w * 0.06);
  },

  // --- Popcorn Popper ---
  'shot-player-kernel': (g, w, h) => {
    g.fillStyle(INK).fillCircle(w / 2, h / 2, w / 2);
    g.fillStyle(PALETTE.playerShot).fillCircle(w / 2, h / 2, w * 0.43);
    g.fillStyle(BUTTER).fillCircle(w / 2, h / 2, w * 0.32);
    g.fillStyle(0xffffff).fillCircle(w * 0.42, h * 0.4, w * 0.1);
  },
  'shot-player-popcorn': (g, w, h) => {
    g.fillStyle(PALETTE.playerShot).fillCircle(w / 2, h / 2, w * 0.48);
    puff(g, w / 2, h / 2, w * 0.42);
  },
  'mount-nose-popcorn-popper': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.46], [0.28, 0.1], [0.72, 0.1], [0.6, 0.46]], CORAL, ink);
    tank(g, w / 2, h * 0.56, w * 0.24, ink);
  },
  'icon-nose-popcorn-popper': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.4], [0.26, 0.06], [0.74, 0.06], [0.6, 0.4]], BRASS, ink);
    poly(g, w, h, [[0.2, 0.62], [0.8, 0.62], [0.74, 0.96], [0.26, 0.96]], CREAM, ink);
    for (const x of [0.28, 0.46, 0.64]) g.fillStyle(CORAL).fillRect(w * x, h * 0.66, w * 0.09, h * 0.28);
    tank(g, w / 2, h * 0.5, w * 0.27, ink);
  },

  // --- Ship move buttons: white symbols with a dark edge ---
  'icon-move-zip-dash': (g, w, h, ink) => {
    poly(g, w, h, [[0.94, 0.5], [0.5, 0.18], [0.6, 0.42], [0.36, 0.42], [0.36, 0.58], [0.6, 0.58], [0.5, 0.82]], 0xffffff, ink);
    for (const [x, y] of [[0.06, 0.34], [0.02, 0.5], [0.06, 0.66]]) {
      g.lineStyle(ink * 3.4, INK).lineBetween(w * x, h * y, w * (x + 0.24), h * y);
      g.lineStyle(ink * 1.8, 0x43edff).lineBetween(w * x, h * y, w * (x + 0.24), h * y);
    }
  },
  'icon-move-bubble-guard': (g, w, h, ink) => {
    g.fillStyle(0x9fe8ff, 0.45).fillCircle(w / 2, h / 2, w * 0.42);
    g.lineStyle(ink * 3, INK).strokeCircle(w / 2, h / 2, w * 0.42);
    g.lineStyle(ink * 1.6, 0xffffff).strokeCircle(w / 2, h / 2, w * 0.42);
    poly(g, w, h, [[0.5, 0.3], [0.7, 0.68], [0.5, 0.6], [0.3, 0.68]], 0xffffff, ink);
    g.lineStyle(ink * 1.8, 0xffffff).beginPath().arc(w / 2, h / 2, w * 0.31, Math.PI * 1.08, Math.PI * 1.36).strokePath();
  },

  'icon-move-scrap-magnet': (g, w, h, ink) => {
    const arc = (width: number, color: number) => {
      g.lineStyle(width, color).beginPath().arc(w / 2, h * 0.56, w * 0.26, 0, Math.PI).strokePath();
      g.lineBetween(w * 0.24, h * 0.57, w * 0.24, h * 0.3).lineBetween(w * 0.76, h * 0.57, w * 0.76, h * 0.3);
    };
    arc(w * 0.22, INK);
    arc(w * 0.15, 0xffffff);
    for (const x of [0.24, 0.76]) g.fillStyle(0xff9f5a).fillRect(w * x - w * 0.075, h * 0.27, w * 0.15, h * 0.1);
    for (const [x, y] of [[0.42, 0.16], [0.6, 0.26]]) g.fillStyle(INK).fillCircle(w * x, h * y, w * 0.07).fillStyle(0xffd277).fillCircle(w * x, h * y, w * 0.045);
  },
  'icon-move-split': (g, w, h, ink) => {
    for (const x of [-0.24, 0.24]) poly(g, w, h, [[0.5 + x, 0.22], [0.7 + x, 0.74], [0.5 + x, 0.64], [0.3 + x, 0.74]], 0xffffff, ink);
    for (const y of [0.14, 0.3, 0.86]) g.fillStyle(0xc79bff).fillCircle(w / 2, h * y, w * 0.045);
  },
  'icon-move-blink': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.06], [0.72, 0.48], [0.5, 0.4], [0.28, 0.48]], 0xffffff, ink);
    for (const [x, y] of [[0.5, 0.58], [0.6, 0.73], [0.7, 0.9], [0.4, 0.73], [0.3, 0.9], [0.5, 0.86]]) {
      g.fillStyle(INK).fillCircle(w * x, h * y, w * 0.065).fillStyle(0xffb347).fillCircle(w * x, h * y, w * 0.04);
    }
  },
  'icon-move-launch-bay': (g, w, h, ink) => bee(g, w / 2, h / 2, w * 0.42, ink),
  'icon-move-flare': (g, w, h, ink) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const ray = (from: number, to: number) => [w / 2 + Math.cos(a) * w * from, h / 2 + Math.sin(a) * h * from, w / 2 + Math.cos(a) * w * to, h / 2 + Math.sin(a) * h * to] as const;
      g.lineStyle(ink * 4, INK).lineBetween(...ray(0.3, 0.47));
      g.lineStyle(ink * 2.2, 0xfff3b0).lineBetween(...ray(0.31, 0.46));
    }
    g.fillStyle(0xffffff).fillCircle(w / 2, h / 2, w * 0.22);
    g.lineStyle(ink * 1.4, INK).strokeCircle(w / 2, h / 2, w * 0.22);
  },
  'icon-move-bonk': (g, w, h, ink) => {
    poly(g, w, h, [[0.5, 0.1], [0.66, 0.42], [0.84, 0.6], [0.78, 0.9], [0.22, 0.9], [0.16, 0.6], [0.34, 0.42]], 0xffffff, ink);
    for (const [x, y] of [[0.16, 0.22], [0.84, 0.22], [0.28, 0.06], [0.72, 0.06]]) g.fillStyle(INK).fillCircle(w * x, h * y, w * 0.07).fillStyle(0xff7a5a).fillCircle(w * x, h * y, w * 0.045);
  },
  'icon-move-tiptoe': (g, w, h, ink) => {
    poly(g, w, h, [[0.4, 0.1], [0.66, 0.16], [0.6, 0.52], [0.78, 0.8], [0.7, 0.92], [0.54, 0.88], [0.32, 0.56]], 0xffffff, ink);
    g.lineStyle(ink * 1.6, INK).lineBetween(w * 0.38, h * 0.24, w * 0.62, h * 0.3);
    for (const r of [0.16, 0.28]) {
      g.lineStyle(ink * 3.4, INK).beginPath().arc(w * 0.36, h * 0.88, w * r, Math.PI * 0.95, Math.PI * 1.4).strokePath();
      g.lineStyle(ink * 1.8, 0xb9a8ff).beginPath().arc(w * 0.36, h * 0.88, w * r, Math.PI * 0.95, Math.PI * 1.4).strokePath();
    }
  },
  'icon-move-sunup': (g, w, h, ink) => {
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + ((i + 0.5) / 5) * Math.PI;
      const ray = (from: number, to: number) => [w / 2 + Math.cos(a) * w * from, h * 0.7 + Math.sin(a) * h * from, w / 2 + Math.cos(a) * w * to, h * 0.7 + Math.sin(a) * h * to] as const;
      g.lineStyle(ink * 4.4, INK).lineBetween(...ray(0.36, 0.58));
      g.lineStyle(ink * 2.4, 0xffc46b).lineBetween(...ray(0.37, 0.57));
    }
    g.fillStyle(0xffffff).slice(w / 2, h * 0.7, w * 0.28, Math.PI, 0, false).fillPath();
    g.lineStyle(ink * 1.4, INK).beginPath().arc(w / 2, h * 0.7, w * 0.28, Math.PI, 0).strokePath();
    g.lineStyle(ink * 4, INK).lineBetween(w * 0.1, h * 0.72, w * 0.9, h * 0.72);
    g.lineStyle(ink * 2, 0xffffff).lineBetween(w * 0.1, h * 0.72, w * 0.9, h * 0.72);
  },
  // --- Emote stickers (co-op) ---
  'icon-emote-nice': (g, w, h, ink) => {
    poly(g, w, h, [[0.34, 0.46], [0.5, 0.12], [0.62, 0.2], [0.56, 0.42], [0.86, 0.42], [0.84, 0.82], [0.34, 0.84]], 0xffffff, ink);
    poly(g, w, h, [[0.12, 0.46], [0.28, 0.46], [0.28, 0.86], [0.12, 0.86]], 0xffffff, ink);
    for (const y of [0.55, 0.68]) g.lineStyle(ink, INK).lineBetween(w * 0.6, h * y, w * 0.84, h * y);
  },
  'icon-emote-help': (g, w, h, ink) => {
    g.lineStyle(w * 0.24 + ink * 2, INK).strokeCircle(w / 2, h / 2, w * 0.3);
    g.lineStyle(w * 0.24, 0xffffff).strokeCircle(w / 2, h / 2, w * 0.3);
    for (let i = 0; i < 4; i++) g.lineStyle(w * 0.24, 0x8a8fa8).beginPath().arc(w / 2, h / 2, w * 0.3, (i * Math.PI) / 2 + 0.5, (i * Math.PI) / 2 + 1.07).strokePath();
  },
  'icon-emote-ha': (g, w, h, ink) => {
    g.fillStyle(INK).fillCircle(w / 2, h / 2, w * 0.42 + ink);
    g.fillStyle(0xffffff).fillCircle(w / 2, h / 2, w * 0.42);
    for (const s of [-1, 1]) g.lineStyle(ink * 1.6, INK).beginPath().arc(w * (0.5 + s * 0.17), h * 0.42, w * 0.09, Math.PI, 0).strokePath();
    g.fillStyle(INK).slice(w / 2, h * 0.54, w * 0.25, 0, Math.PI, false).fillPath();
  },
  'icon-emote-thanks': (g, w, h, ink) => {
    const heart = (r: number, color: number) => {
      g.fillStyle(color);
      for (const s of [-1, 1]) g.fillCircle(w * (0.5 + s * 0.18), h * 0.38, w * 0.2 + r);
      g.fillTriangle(w * 0.14 - r, h * 0.46 + r * 0.4, w * 0.86 + r, h * 0.46 + r * 0.4, w / 2, h * 0.88 + r * 1.4);
    };
    heart(ink, INK);
    heart(0, 0xffffff);
  },
  'icon-emote-follow': (g, w, h, ink) => {
    poly(g, w, h, [[0.2, 0.08], [0.3, 0.08], [0.3, 0.94], [0.2, 0.94]], 0xffffff, ink);
    poly(g, w, h, [[0.3, 0.12], [0.9, 0.34], [0.3, 0.58]], 0xffffff, ink);
  },
  'icon-emote-honk': (g, w, h, ink) => {
    poly(g, w, h, [[0.42, 0.42], [0.82, 0.16], [0.82, 0.8], [0.42, 0.58]], 0xffffff, ink);
    g.fillStyle(INK).fillCircle(w * 0.26, h * 0.5, w * 0.2 + ink);
    g.fillStyle(0xffffff).fillCircle(w * 0.26, h * 0.5, w * 0.2);
    for (const y of [0.3, 0.48, 0.66]) g.lineStyle(ink * 1.4, INK).lineBetween(w * 0.88, h * y, w * 0.99, h * (y + (y - 0.48) * 0.3));
  },
  'fx-mini-bee': (g, w, h, ink) => bee(g, w / 2, h / 2, w * 0.42, ink),

  // --- The Streak meter: a shooting star ---
  'hud-streak': (g, w, h, ink) => {
    for (const [x, y, size] of [[0.04, 0.9, 5], [0.06, 0.66, 3], [0.32, 0.94, 3]]) {
      g.lineStyle(ink * size, darken(PALETTE.supernovaGold, 14), 0.9).lineBetween(w * x, h * y, w * 0.52, h * 0.48);
    }
    const star = Array.from({ length: 10 }, (_, i): [number, number] => {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 0.16 : 0.36;
      return [0.62 + Math.cos(a) * r, 0.38 + Math.sin(a) * r];
    });
    poly(g, w, h, star, PALETTE.supernovaGold, ink);
  },
};
