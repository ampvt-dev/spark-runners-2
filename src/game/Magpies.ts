/**
 * MAGPIE BOTS in the level: flies each one around, lets it snatch scrap, and
 * shows its loot. How they think is in src/systems/magpie.ts.
 *
 * In co-op every iPad has its own loose scrap, so a Magpie Bot may fly a
 * little differently on each one. It still has the same name and armor on
 * all of them, so everyone can blast it together.
 */
import Phaser from 'phaser';
import type { ThiefStats } from '../data/types';
import { MagpieBrain } from '../systems/magpie';
import { addArt } from './art';
import { playSound } from './audio';
import type { PickupPool } from './objects/Pickup';
import type { Robot } from './objects/Robot';

interface Thief {
  brain: MagpieBrain;
  bag: Phaser.GameObjects.Image; // the scrap in its claws
}

export class Magpies {
  private thieves = new Map<Robot, Thief>();

  constructor(
    private scene: Phaser.Scene,
    private pickups: PickupPool,
    /** Called when one snatches some scrap. */
    private onSnatch: (robot: Robot) => void,
  ) {}

  /** A thief just flew in. */
  add(robot: Robot, stats: ThiefStats): void {
    const bag = addArt(this.scene, robot.x, robot.y, 'pickup-scrap').setDepth(robot.depth + 0.5).setVisible(false);
    this.thieves.set(robot, { brain: new MagpieBrain(stats, robot.x), bag });
  }

  /** Every frame, before the robots move. `speed` is how much faster robots fly in this world. */
  update(dt: number, speed: number): void {
    if (this.thieves.size === 0) return;
    // Loose scrap: not already on its way to a ship
    const loose = this.pickups.live().filter((p) => (p.kind === 'scrap' || p.kind === 'scrap-big') && !p.isPulled);
    for (const [robot, thief] of this.thieves) {
      const { brain, bag } = thief;
      const before = { x: robot.x, y: robot.y };
      const next = brain.step(dt, before, robot.kind.speed * speed, loose);
      robot.setPosition(next.x, next.y);
      robot.setRotation(Phaser.Math.Clamp((before.x - next.x) / Math.max(dt, 0.001) / 900, -0.5, 0.5)); // it leans into its turns
      if (next.snatched !== null) {
        loose[next.snatched].setActive(false).setVisible(false);
        loose.splice(next.snatched, 1);
        playSound(this.scene, 'sfx-magpie-snatch');
        this.onSnatch(robot);
      }
      const size = 0.7 + Math.min(6, brain.loot.length) * 0.12; // the more it's got, the bigger the bundle
      bag.setVisible(brain.loot.length > 0).setPosition(next.x, next.y + robot.displayHeight * 0.34).setDisplaySize(36 * size, 36 * size);
    }
  }

  /** It's gone (scrapped, or flown away). Returns the scrap it drops if you scrapped it. */
  remove(robot: Robot): number {
    const thief = this.thieves.get(robot);
    if (!thief) return 0;
    thief.bag.destroy();
    this.thieves.delete(robot);
    return thief.brain.dropValue;
  }
}
