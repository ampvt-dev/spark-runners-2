import { describe, expect, it } from 'vitest';
import { BUMP, bumpApart, rollSpeed } from '../src/systems/bumpers';
import { CRASH_DAMAGE } from '../src/config/tuning';

describe('bumper cars', () => {
  it('push you one way and the car the other way', () => {
    const { ship, car } = bumpApart({ x: 300, y: 800 }, { x: 340, y: 800 });
    expect(ship.x).toBeLessThan(0);
    expect(car.x).toBeGreaterThan(0);
    expect(ship.x).toBeCloseTo(-BUMP.shove);
    expect(car.x).toBeCloseTo(BUMP.speed);
  });

  it('work when they land right on top of you: the car goes up the screen', () => {
    const { car } = bumpApart({ x: 300, y: 800 }, { x: 300, y: 800 });
    expect(car.y).toBeCloseTo(-BUMP.speed);
    expect(car.x).toBeCloseTo(0);
  });

  it('always shove by the same amount, whichever way they hit', () => {
    for (const [x, y] of [[10, 3], [-40, 12], [0, 9], [5, -70]]) {
      const { ship } = bumpApart({ x: 0, y: 0 }, { x, y });
      expect(Math.hypot(ship.x, ship.y)).toBeCloseTo(BUMP.shove);
    }
  });

  it('hurt less than a real crash', () => {
    expect(BUMP.hurtsShip).toBeLessThan(CRASH_DAMAGE);
  });

  it('make the car roll fast, then slow down and stop', () => {
    expect(rollSpeed(BUMP.secs)).toBe(1);
    expect(rollSpeed(BUMP.secs / 2)).toBeLessThan(1);
    expect(rollSpeed(BUMP.secs / 2)).toBeGreaterThan(rollSpeed(BUMP.secs / 4));
    expect(rollSpeed(0)).toBe(0);
    expect(rollSpeed(-1)).toBe(0);
  });

  it('roll far enough to bowl somebody over', () => {
    let rolled = 0;
    for (let left = BUMP.secs; left > 0; left -= 0.01) rolled += BUMP.speed * rollSpeed(left) * 0.01;
    expect(rolled).toBeGreaterThan(250);
    expect(rolled).toBeLessThan(500);
  });
});
