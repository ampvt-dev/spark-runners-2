/**
 * BUMPER CARS in the level: BOING! Keeps track of every car that's rolling, and
 * what it bowls over. The rules and numbers are in src/systems/bumpers.ts.
 *
 * In co-op each iPad works out its own ship's bumps (like crashes), so a
 * bumped car may roll on one screen and not the other. The hits it makes are
 * shared, so both iPads agree on who got scrapped.
 */
import { BUMP, bumpApart, type Bump } from '../systems/bumpers';
import { circlesOverlap, type Point } from '../systems/motion';
import type { Robot } from './objects/Robot';

export class Bumpers {
  private rolling = new Map<Robot, Set<Robot>>(); // each rolling car, and who it has already bowled over
  private rest = 0; // seconds before our ship can be bumped again

  /** `bowl` is called once for each robot a rolling car runs into. */
  constructor(private bowl: (car: Robot, other: Robot) => void) {}

  /** A car touched our ship. Returns how the ship is shoved, or null if we were only just bumped. */
  bump(car: Robot, ship: Point): Bump | null {
    if (this.rest > 0) return null;
    this.rest = BUMP.restSecs;
    const bump = bumpApart(ship, car);
    car.roll(bump.car.x, bump.car.y);
    this.rolling.set(car, new Set());
    return bump;
  }

  remove(robot: Robot): void {
    this.rolling.delete(robot);
  }

  /** Every frame, after the robots have moved. */
  update(dt: number, robots: Robot[]): void {
    this.rest = Math.max(0, this.rest - dt);
    for (const [car, bowled] of [...this.rolling]) {
      if (!car.active || !car.isRolling) {
        this.rolling.delete(car);
        continue;
      }
      for (const other of robots) {
        if (other === car || !other.active || other.kind.ground || bowled.has(other)) continue;
        if (!circlesOverlap(car.x, car.y, car.kind.hitRadius, other.x, other.y, other.kind.hitRadius)) continue;
        bowled.add(other);
        this.bowl(car, other);
      }
    }
  }
}
