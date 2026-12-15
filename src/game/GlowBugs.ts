/**
 * FREED GLOW-BUGS: scrap a Catcher and the glow-bugs in its jar fly out.
 * They light up the night around them, then drift up into the sky.
 * (They're free, so they're in no hurry.)
 */
import Phaser from 'phaser';
import { makeGlowTexture } from './fxTextures';

const BUG = 0xc8ff7a;
/** How long freed bugs stay, and how far the swarm's light reaches. */
const STAY_SECS = 7;
const SWARM_LIGHT = 190;

interface Bug {
  dot: Phaser.GameObjects.Image;
  x: number; // how it flutters: its own size and speed of wobble
  speed: number;
  turn: number;
}

interface Swarm {
  x: number;
  y: number;
  age: number;
  bugs: Bug[];
}

export class GlowBugs {
  private swarms: Swarm[] = [];

  constructor(private scene: Phaser.Scene) {
    makeGlowTexture(scene);
  }

  /** The jar's open! */
  release(x: number, y: number, count = 7): void {
    const bugs = Array.from({ length: count }, (): Bug => ({
      dot: this.scene.add.image(x, y, 'px-glow').setTint(BUG).setBlendMode(Phaser.BlendModes.ADD).setDepth(14.5).setDisplaySize(26, 26),
      x: 24 + Math.random() * 60,
      speed: 1.4 + Math.random() * 2,
      turn: Math.random() * Math.PI * 2,
    }));
    this.swarms.push({ x, y, age: 0, bugs });
  }

  update(dt: number): void {
    for (const swarm of this.swarms) {
      swarm.age += dt;
      swarm.y -= 22 * dt;
      const spread = Math.min(1, swarm.age * 2);
      const fade = Math.min(1, (STAY_SECS - swarm.age) * 1.2);
      for (const bug of swarm.bugs) {
        const a = bug.turn + swarm.age * bug.speed;
        bug.dot.setPosition(swarm.x + Math.cos(a) * bug.x * spread, swarm.y + Math.sin(a * 1.3) * bug.x * 0.8 * spread);
        bug.dot.setAlpha(Math.max(0, fade) * (0.75 + Math.sin(swarm.age * 9 + bug.turn) * 0.25));
      }
    }
    for (const done of this.swarms.filter((s) => s.age >= STAY_SECS)) for (const bug of done.bugs) bug.dot.destroy();
    this.swarms = this.swarms.filter((s) => s.age < STAY_SECS);
  }

  /** The swarms' light, for the night. */
  lamps(): { x: number; y: number; radius: number }[] {
    return this.swarms.map((s) => ({ x: s.x, y: s.y, radius: SWARM_LIGHT * Math.min(1, s.age * 4, (STAY_SECS - s.age) * 1.2) }));
  }
}
