/**
 * HOLIDAY SPARKLE: draws the snow, the colored lights and the fireworks.
 *
 * WHEN they show is decided in src/systems/holiday.ts. Everything here is drawn
 * by code, so there are no extra pictures to load.
 *
 *   snowfall(scene, top, bottom)   → snow behind the buttons of a menu
 *   levelSnow(scene)               → snow in a level, under the robots and shots
 *   stringLights(scene, hooks)     → a string of colored bulbs, hung from hook to hook
 *   fireworks(scene, top, bottom)  → rockets going up and popping, over and over
 */
import Phaser from 'phaser';
import { FANCY_FX, GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import { makeGlowTexture, makeSpeckTextures } from './fxTextures';

/** Red, gold, green, blue and orange. No pink: pink means a robot's shot. */
const BULBS = [0xff4426, 0xffd277, 0x7fe36b, 0x5fb8ff, 0xffa03c];
const BURSTS = [0xffd277, 0x7fe36b, 0x5fb8ff, 0xffa03c, 0x43edff, 0xfff0c2];

/** Soft flakes drifting down behind a menu. It starts in full flow, not with an empty sky. */
export function snowfall(scene: Phaser.Scene, top: number, bottom: number): Phaser.GameObjects.Particles.ParticleEmitter {
  makeSpeckTextures(scene);
  const fallSecs = (bottom - top + 40) / 45; // long enough for the slowest flake to reach the bottom
  return scene.add.particles(0, 0, 'px-dust', {
    x: { min: -20, max: GAME_W + 20 },
    y: top - 12,
    speedY: { min: 45, max: 95 },
    speedX: { min: -16, max: 16 },
    scale: { min: 0.3, max: 1 },
    alpha: { min: 0.3, max: 0.8 },
    lifespan: fallSecs * 1000,
    frequency: FANCY_FX ? 170 : 400, // fewer flakes in Fast graphics, for older iPads
    tint: 0xf4f8ff,
    advance: fallSecs * 1000,
  });
}

/** Snow in a level. It's under the robots and the dark, so it can never hide a shot, or look like one. */
export function levelSnow(scene: Phaser.Scene, depth: number, bottom: number): void {
  makeSpeckTextures(scene);
  scene.add
    .particles(0, 0, 'px-dust', {
      x: { min: -40, max: GAME_W + 40 },
      y: -20,
      speedY: { min: 130, max: 230 },
      speedX: { min: -35, max: 35 },
      scale: { min: 0.4, max: 1.25 },
      alpha: { min: 0.5, max: 1 },
      lifespan: ((bottom + 40) / 130) * 1000,
      frequency: 65,
      tint: 0xf4f8ff,
      advance: 8000,
    })
    .setDepth(depth);
}

/** A little glass bulb in a dark holder. The glass is white, so it can be tinted any color. */
function makeBulbTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-bulb')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(PALETTE.outline, 1).fillRoundedRect(9, 0, 14, 12, 3).fillEllipse(16, 24, 24, 30);
  g.fillStyle(0xffffff, 1).fillEllipse(16, 24, 18, 24);
  g.generateTexture('px-bulb', 32, 40);
  g.destroy();
}

/** Where a hanging string is, part of the way (0 to 1) from one hook to the next. It droops `sag` in the middle. */
function droop(a: Phaser.Types.Math.Vector2Like, b: Phaser.Types.Math.Vector2Like, sag: number, part: number): Phaser.Math.Vector2 {
  return new Phaser.Math.Vector2(a.x! + (b.x! - a.x!) * part, a.y! + (b.y! - a.y!) * part + sag * 4 * part * (1 - part));
}

/** A string of colored bulbs from hook to hook. They take turns to shine. */
export function stringLights(scene: Phaser.Scene, hooks: { x: number; y: number }[], sag = 26, gap = 52): void {
  makeBulbTexture(scene);
  makeGlowTexture(scene);
  const wire = scene.add.graphics().lineStyle(4, PALETTE.outline, 1);
  let n = 0;
  for (let h = 0; h + 1 < hooks.length; h++) {
    const [a, b] = [hooks[h], hooks[h + 1]];
    wire.beginPath().moveTo(a.x, a.y);
    for (let i = 1; i <= 20; i++) {
      const p = droop(a, b, sag, i / 20);
      wire.lineTo(p.x, p.y);
    }
    wire.strokePath();
    const bulbs = Math.max(1, Math.round(Math.abs(b.x - a.x) / gap));
    for (let i = 0; i < bulbs; i++, n++) {
      const p = droop(a, b, sag, (i + 0.5) / bulbs);
      const color = BULBS[n % BULBS.length];
      const glow = scene.add.image(p.x, p.y + 11, 'px-glow').setTint(color).setBlendMode(Phaser.BlendModes.ADD).setScale(0.62);
      const bulb = scene.add.image(p.x, p.y - 3, 'px-bulb').setOrigin(0.5, 0).setTint(color).setScale(0.62).setAngle(((n * 37) % 22) - 11);
      // Every other bulb dims while its neighbors shine. Slow and gentle, never a flash.
      scene.tweens.add({ targets: glow, alpha: { from: 1, to: 0.25 }, duration: 1100, delay: (n % 2) * 1100, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      scene.tweens.add({ targets: bulb, alpha: { from: 1, to: 0.78 }, duration: 1100, delay: (n % 2) * 1100, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
  }
}

/** Rockets that whizz up and burst into sparks, one after another. Happy New Year! */
export function fireworks(scene: Phaser.Scene, top: number, bottom: number): void {
  makeSpeckTextures(scene);
  makeGlowTexture(scene);
  const tall = bottom - top;
  const trail = scene.add.particles(0, 0, 'px-dust', {
    speedY: { min: 10, max: 60 }, scale: { start: 0.7, end: 0 }, alpha: { start: 0.8, end: 0 }, lifespan: 450, tint: 0xffd277, emitting: false,
  });
  // One bunch of sparks for each color. They stay big for most of their life, then shrink away
  const sparks = BURSTS.map((tint) =>
    scene.add.particles(0, 0, 'px-ember', {
      speed: { onEmit: () => (Math.random() < 0.6 ? Phaser.Math.Between(165, 190) : Phaser.Math.Between(40, 120)) }, // a ring, with some in the middle
      angle: { min: 0, max: 360 },
      gravityY: 55,
      scale: { start: 1.5, end: 0.2, ease: 'Quad.easeIn' },
      alpha: { start: 1, end: 0, ease: 'Cubic.easeIn' },
      lifespan: { min: 1200, max: 1800 },
      tint,
      blendMode: Phaser.BlendModes.ADD,
      emitting: false,
    }),
  );
  const rockets = scene.add.container(0, 0); // they fly in here, so they stay behind the buttons

  const burst = (x: number, y: number) => {
    const n = Phaser.Math.Between(0, sparks.length - 1);
    sparks[n].explode(FANCY_FX ? 70 : 30, x, y);
    sparks[(n + 1) % sparks.length].explode(FANCY_FX ? 24 : 10, x, y); // a few in a second color
    const glow = scene.add.image(x, y, 'px-glow').setTint(BURSTS[n]).setBlendMode(Phaser.BlendModes.ADD).setScale(1.2).setAlpha(0.7);
    rockets.add(glow);
    scene.tweens.add({ targets: glow, scale: 3, alpha: 0, duration: 900, ease: 'Quad.easeOut', onComplete: () => glow.destroy() });
  };

  const launch = (left: boolean) => {
    // Near the sides, where there's open sky: logos and buttons sit in the middle
    const x = left ? Phaser.Math.Between(60, 210) : Phaser.Math.Between(GAME_W - 210, GAME_W - 60);
    const y = top + tall * Phaser.Math.FloatBetween(0.17, 0.44);
    const rocket = scene.add.image(x + Phaser.Math.Between(-50, 50), top + tall * 0.95, 'px-ember').setTint(0xfff0c2);
    rockets.add(rocket);
    scene.tweens.add({
      targets: rocket,
      x,
      y,
      duration: 1000,
      ease: 'Quad.easeOut',
      onUpdate: () => trail.emitParticleAt(rocket.x, rocket.y + 8, 1),
      onComplete: () => {
        rocket.destroy();
        burst(x, y);
      },
    });
  };
  let left = Math.random() < 0.5;
  launch(left);
  scene.time.addEvent({ delay: 1000, loop: true, callback: () => launch((left = !left)) });
}
