/**
 * ENGINE TRAILS: the little shapes that stream out behind a ship. Every ship's
 * engine has its own, and a swapped engine brings its trail along
 * (src/systems/workshop.ts). Ships that aren't here leave plain sparkles.
 *
 * The shapes are drawn by code, once each, the first time they're needed.
 * Skipped in Fast graphics, like all trails.
 */
import Phaser from 'phaser';
import { makeGlowTexture } from './fxTextures';

type Shape = 'star' | 'bubble' | 'bolt' | 'puff' | 'drop' | 'ring' | 'paw' | 'leaf';

const TRAILS: Record<string, { shape: Shape; colors: number[] }> = {
  'hull.dune-hopper': { shape: 'puff', colors: [0xf2d3a0, 0xe0b070] },
  'hull.tin-turtle': { shape: 'leaf', colors: [0x8fd88a, 0x5fb08a] },
  'hull.zipwing': { shape: 'bolt', colors: [0x43edff, 0xffffff] },
  'hull.shellback': { shape: 'bubble', colors: [0x9fe8ff, 0xffffff] },
  'hull.magnetail': { shape: 'ring', colors: [0xff9f5a, 0xffd277] },
  'hull.twin-comet': { shape: 'star', colors: [0xc79bff, 0xffffff] },
  'hull.blinkfox': { shape: 'paw', colors: [0xffb347, 0xfff0d0] },
  'hull.hive-hauler': { shape: 'drop', colors: [0xffd24a, 0xffb020] },
  'hull.rumble-rhino': { shape: 'puff', colors: [0xd8dce6, 0xa8b0c0] },
  'hull.midnight-raven': { shape: 'puff', colors: [0x8a94e0, 0xb9a8ff] },
  'hull.dawnbreaker': { shape: 'star', colors: [0xffc46b, 0xff9f6a] },
  'hull.rift-runner': { shape: 'bolt', colors: [0x8897ff, 0xffffff] },
  'hull.lantern-moth': { shape: 'star', colors: [0xfff3b0, 0xffd98a] },
};

/** The colors of this ship's trail, or null for plain sparkles in the engine flame's color. */
export function trailTint(hullId: string): number[] | null {
  return TRAILS[hullId]?.colors ?? null;
}

/** The picture this ship's trail is made of (it's drawn white, and tinted). */
export function trailTexture(scene: Phaser.Scene, hullId: string): string {
  const trail = TRAILS[hullId];
  if (!trail) {
    makeGlowTexture(scene);
    return 'px-glow';
  }
  const key = `px-trail-${trail.shape}`;
  if (!scene.textures.exists(key)) {
    const g = scene.make.graphics({}, false);
    draw(g, trail.shape);
    g.generateTexture(key, SIZE, SIZE);
    g.destroy();
  }
  return key;
}

const SIZE = 32;

function draw(g: Phaser.GameObjects.Graphics, shape: Shape): void {
  const c = SIZE / 2;
  const points = (list: [number, number][]) => g.fillStyle(0xffffff, 1).fillPoints(list.map(([x, y]) => new Phaser.Math.Vector2(x * SIZE, y * SIZE)), true);
  switch (shape) {
    case 'star':
      points(
        Array.from({ length: 10 }, (_, i): [number, number] => {
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
          const r = i % 2 ? 0.2 : 0.46;
          return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r];
        }),
      );
      break;
    case 'bubble':
      g.fillStyle(0xffffff, 0.25).fillCircle(c, c, 13);
      g.lineStyle(3, 0xffffff, 1).strokeCircle(c, c, 13);
      g.fillStyle(0xffffff, 1).fillCircle(c - 5, c - 5, 3);
      break;
    case 'bolt':
      points([[0.6, 0], [0.2, 0.55], [0.46, 0.55], [0.36, 1], [0.8, 0.4], [0.54, 0.4]]);
      break;
    case 'puff':
      g.fillStyle(0xffffff, 0.9).fillCircle(c, c, 9).fillCircle(c - 7, c + 3, 7).fillCircle(c + 7, c + 3, 7);
      break;
    case 'drop':
      points([[0.5, 0.02], [0.74, 0.5], [0.26, 0.5]]);
      g.fillCircle(c, c + 4, 9);
      break;
    case 'ring':
      g.lineStyle(6, 0xffffff, 1).strokeCircle(c, c, 11);
      break;
    case 'paw':
      g.fillStyle(0xffffff, 1).fillEllipse(c, c + 6, 16, 13);
      for (const [x, y] of [[-9, -3], [-3, -9], [4, -9], [10, -3]]) g.fillCircle(c + x, c + y, 3.6);
      break;
    case 'leaf':
      g.fillStyle(0xffffff, 1).fillEllipse(c, c, 14, 28);
      break;
  }
}
