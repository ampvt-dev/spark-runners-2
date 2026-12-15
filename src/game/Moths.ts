/**
 * MOTH DRONES in the level: flies each one toward the nearest light.
 * How they think is in src/systems/moths.ts.
 *
 * In co-op every iPad flies its own moths, so one may flutter a little
 * differently on each. It has the same name and armor on all of them.
 */
import type { MothStats } from '../data/types';
import { DRIFT_ANGLE, mothStep, type MothLight } from '../systems/moths';
import type { Robot } from './objects/Robot';

export class Moths {
  private flying = new Map<Robot, { stats: MothStats; heading: number }>();

  add(robot: Robot, stats: MothStats): void {
    this.flying.set(robot, { stats, heading: DRIFT_ANGLE });
  }

  remove(robot: Robot): void {
    this.flying.delete(robot);
  }

  /** Every frame, before the robots move. `lights` is every ship's headlight and every lit lantern. */
  update(dt: number, speed: number, lights: MothLight[]): void {
    for (const [robot, moth] of this.flying) {
      const next = mothStep({ x: robot.x, y: robot.y, heading: moth.heading }, lights, moth.stats, robot.kind.speed * speed * robot.pace, dt);
      moth.heading = next.heading;
      robot.setPosition(next.x, next.y).setRotation(next.heading - Math.PI / 2); // (robots face down in their pictures)
    }
  }
}
