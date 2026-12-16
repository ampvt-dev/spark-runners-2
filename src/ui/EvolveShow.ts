/**
 * THE EVOLVE SHOW: a Nose Cannon wobbles, glows, flashes... and it's a new one!
 *
 * It covers the whole screen for a few seconds, then waits for a tap on "Wow!".
 * The rules are in src/systems/evolution.ts. This is only the show.
 */
import Phaser from 'phaser';
import { GAME_H, GAME_W } from '../config/display';
import type { Evolution } from '../data/evolutions';
import type { NoseCannon } from '../data/types';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { evolvedArt } from '../systems/evolution';
import { addText, Button, coverScreen, fitImage } from './widgets';

const DEPTH = 500;
const WOBBLE_MS = 1500;
const GOLD = 0xffd277;

export function showEvolution(scene: Phaser.Scene, cannon: NoseCannon, evolution: Evolution, onDone: () => void): void {
  const cx = GAME_W / 2;
  const cy = GAME_H * 0.42;
  const all: Phaser.GameObjects.GameObject[] = [];
  const keep = <T extends Phaser.GameObjects.GameObject & Phaser.GameObjects.Components.Depth>(obj: T, depth = 2): T => {
    obj.setDepth(DEPTH + depth);
    all.push(obj);
    return obj;
  };
  keep(coverScreen(scene, 0x141a33, 0.97).setInteractive(), 0);
  const title = keep(addText(scene, cx, cy - 260, `Your ${cannon.name} is EVOLVING!`, 36, '#8FF3FF').setWordWrapWidth(640));

  // The old one shakes, faster and faster
  const old = keep(fitImage(addArt(scene, cx, cy, cannon.icon), 220));
  scene.tweens.add({ targets: old, angle: { from: -7, to: 7 }, duration: 80, yoyo: true, repeat: Math.floor(WOBBLE_MS / 160) });
  scene.tweens.add({ targets: old, scale: old.scale * 1.25, duration: WOBBLE_MS, ease: 'Quad.easeIn' });
  playSound(scene, 'sfx-boss-warning');

  scene.time.delayedCall(WOBBLE_MS, () => {
    old.destroy();
    playSound(scene, 'sfx-level-clear');
    const flash = keep(coverScreen(scene, 0xffffff, 0.9), 9);
    scene.tweens.add({ targets: flash, alpha: 0, duration: 450 });

    // The new one, in front of slowly turning gold rays
    const rays = keep(scene.add.graphics({ x: cx, y: cy }), 1);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      rays.fillStyle(GOLD, i % 2 ? 0.16 : 0.28).fillTriangle(0, 0, Math.cos(a - 0.11) * 330, Math.sin(a - 0.11) * 330, Math.cos(a + 0.11) * 330, Math.sin(a + 0.11) * 330);
    }
    scene.tweens.add({ targets: rays, angle: 360, duration: 24000, repeat: -1 });
    const now = keep(fitImage(addArt(scene, cx, cy, evolvedArt(cannon.icon)), 250), 3);
    const size = now.scale;
    now.setScale(size * 0.4);
    scene.tweens.add({ targets: now, scale: size, duration: 500, ease: 'Back.easeOut' });
    scene.tweens.add({ targets: now, y: cy - 12, duration: 1100, delay: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    title.setText('It evolved into...');
    const name = keep(addText(scene, cx, cy + 210, `${evolution.name.toUpperCase()}!`, 48, '#FFD277'), 4);
    if (name.width > 700) name.setScale(700 / name.width);
    keep(addText(scene, cx, cy + 276, evolution.trick, 26).setWordWrapWidth(600), 4);
    const button = new Button(scene, cx, cy + 390, 'Wow!', () => {
      for (const obj of all) obj.destroy();
      onDone();
    }, { width: 300, height: 90, size: 36, style: 'gold', depth: DEPTH + 5 });
    all.push(button.container);
  });
}
