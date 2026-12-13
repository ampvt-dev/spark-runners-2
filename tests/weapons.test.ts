/**
 * The new weapons (design/notes/new-weapons.md): their data, and the plain
 * rules behind them: saw bites, missile speed and blasts, V and column shots.
 */
import { describe, expect, it } from 'vitest';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import type { MissileStats, NoseCannon, WeaponStats } from '../src/data/types';
import { BiteTimer, bladeCenter, bladeTouches, underBlade } from '../src/systems/saw';
import { KICK_RAMP, blastHits, missileDistance, missileSpeed, robotAhead } from '../src/systems/missiles';
import { columns, vShots } from '../src/systems/shotPatterns';

const nose = (id: string): NoseCannon => NOSE_CANNONS.find((n) => n.id === id)!;

describe('new weapon data', () => {
  it('the Wrench Saw has no bullets, grows a little, and eats shots from power 5', () => {
    const levels = nose('nose.wrench-saw').levels;
    levels.forEach((level, i) => {
      expect(level.shots).toHaveLength(0);
      expect(level.saw).toBeDefined();
      expect(level.saw!.eatsShots ?? false, `power ${i + 1}`).toBe(i + 1 >= 5);
      if (i > 0) {
        expect(level.saw!.radius).toBeGreaterThanOrEqual(levels[i - 1].saw!.radius);
        expect(level.saw!.reach).toBeGreaterThanOrEqual(levels[i - 1].saw!.reach);
        expect(level.fireRate * level.damage).toBeGreaterThan(levels[i - 1].fireRate * levels[i - 1].damage);
      }
    });
    // "A little": the blade is never more than a third bigger at full power
    expect(levels[10].saw!.radius / levels[0].saw!.radius).toBeLessThanOrEqual(4 / 3 + 0.01);
  });

  it('the Wishbone fires a V: two-sided, nothing up the middle, arms get wider', () => {
    const levels = nose('nose.wishbone').levels;
    const widest = (w: WeaponStats) => Math.max(...w.shots.map((s) => Math.abs(s.angle)));
    levels.forEach((level, i) => {
      for (const shot of level.shots) {
        expect(Math.abs(shot.angle)).toBeGreaterThanOrEqual(8); // the middle stays empty
        expect(level.shots.some((o) => o.angle === -shot.angle && o.offsetX === -shot.offsetX)).toBe(true);
      }
      if (i > 0) expect(widest(level)).toBeGreaterThanOrEqual(widest(levels[i - 1]));
    });
    expect(widest(levels[10])).toBeGreaterThan(widest(levels[0]));
    // Different from the Scatter Pipe, which always has a shot (or two) near the middle
    const scatter = nose('nose.scatter-pipe').levels;
    for (const level of scatter) expect(Math.min(...level.shots.map((s) => Math.abs(s.angle)))).toBeLessThan(8);
  });

});

describe('saw rules', () => {
  it('the blade spins straight ahead of the nose, `reach` units up the screen', () => {
    expect(bladeCenter({ x: 300, y: 600 }, 40)).toEqual({ x: 300, y: 560 });
  });

  it('bites a robot only when the circles touch', () => {
    const blade = { x: 0, y: 0, radius: 30 };
    expect(bladeTouches(blade, { x: 0, y: -55.5, radius: 26 })).toBe(true); // 30 + 26 = 56 apart: touching
    expect(bladeTouches(blade, { x: 0, y: -56.5, radius: 26 })).toBe(false);
    expect(bladeTouches(blade, { x: 40, y: 30, radius: 1 })).toBe(false); // 50 away, out of reach
    const robots = [
      { x: 0, y: -40, radius: 20 },
      { x: 200, y: 0, radius: 20 },
    ];
    expect(underBlade(blade, robots)).toEqual([robots[0]]);
  });

  it('bites `perSec` times a second while something is touching', () => {
    const timer = new BiteTimer(6);
    const dt = 1 / 60;
    let bites = 0;
    for (let f = 0; f < 600; f++) {
      timer.tick(dt);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(Math.abs(bites - 60)).toBeLessThanOrEqual(1); // 10 seconds × 6
  });

  it('bites straight away when a robot arrives, and cannot save up bites while idle', () => {
    const timer = new BiteTimer(8);
    const dt = 1 / 60;
    for (let f = 0; f < 300; f++) timer.tick(dt); // 5 seconds with nothing to chew
    expect(timer.ready).toBe(true);
    let bites = 0;
    for (let f = 0; f < 30; f++) {
      timer.tick(dt);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(bites).toBeGreaterThanOrEqual(4); // half a second at 8 a second
    expect(bites).toBeLessThanOrEqual(5); // not a burst of saved-up bites
  });

  it('works at 30 frames a second too (Steady mode)', () => {
    const timer = new BiteTimer(12);
    let bites = 0;
    for (let f = 0; f < 300; f++) {
      timer.tick(1 / 30);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(Math.abs(bites - 120)).toBeLessThanOrEqual(1);
  });
});

describe('missile rules', () => {
  const m: MissileStats = { launchSpeed: 140, kickAfter: 0.25, blastRadius: 60, blastDamage: 5 };

  it('creeps out of the tube, then speeds up to full speed', () => {
    expect(missileSpeed(0, 1000, m)).toBe(140);
    expect(missileSpeed(0.249, 1000, m)).toBe(140);
    expect(missileSpeed(0.25 + KICK_RAMP / 2, 1000, m)).toBeCloseTo(570);
    expect(missileSpeed(0.25 + KICK_RAMP, 1000, m)).toBe(1000);
    expect(missileSpeed(3, 1000, m)).toBe(1000);
  });

  it('never slows down', () => {
    let last = 0;
    for (let t = 0; t < 1; t += 0.01) {
      const speed = missileSpeed(t, 1000, m);
      expect(speed).toBeGreaterThanOrEqual(last);
      last = speed;
    }
  });

  it('lags behind a normal shot, so you have to aim ahead', () => {
    expect(missileDistance(0.25, 1000, m)).toBeCloseTo(35, 0); // 140 × 0.25
    const missile = missileDistance(0.5, 1000, m);
    const bullet = 1000 * 0.5;
    expect(missile).toBeLessThan(bullet * 0.5);
    expect(missile).toBeGreaterThan(150); // but it does get going
  });

  it('the blast hits robots whose circles touch it, and nothing further away', () => {
    const near = { x: 50, y: 0, radius: 20 }; // 50 away: inside 60
    const edge = { x: 79, y: 0, radius: 20 }; // 79 away: 60 + 20 = 80, just touching
    const far = { x: 81, y: 0, radius: 20 }; // just out of reach
    const diagonal = { x: 60, y: 60, radius: 24 }; // about 85 away: out of reach
    expect(blastHits({ x: 0, y: 0 }, 60, [near, edge, far, diagonal])).toEqual([near, edge]);
    expect(blastHits({ x: 0, y: 0 }, 60, [])).toEqual([]);
  });

  it('a Mini Boom only fires when a robot is up ahead, roughly in line', () => {
    const bot = { x: 300, y: 800 };
    expect(robotAhead(bot, [{ x: 350, y: 200 }], 110)).toBe(true); // ahead, a little to the side
    expect(robotAhead(bot, [{ x: 450, y: 200 }], 110)).toBe(false); // too far to the side
    expect(robotAhead(bot, [{ x: 300, y: 900 }], 110)).toBe(false); // behind
    expect(robotAhead(bot, [{ x: 300, y: -40 }], 110)).toBe(false); // not on screen yet
    expect(robotAhead(bot, [], 110)).toBe(false);
  });
});

describe('shot patterns', () => {
  it('vShots fires each arm out to both sides, with nothing up the middle', () => {
    const shots = vShots(1150, [10, 1]);
    expect(shots.map((s) => s.angle)).toEqual([-10, 10]);
    expect(shots.map((s) => s.offsetX)).toEqual([-6, 6]);
    for (const s of shots) expect(s.speed).toBe(1150);
  });

  it('a thick arm is side-by-side shots at the same angle, further out', () => {
    const shots = vShots(1000, [12, 2], [24, 1]);
    expect(shots).toHaveLength(6);
    const right = shots.filter((s) => s.angle === 12);
    expect(right.map((s) => s.offsetX)).toEqual([6, 15]);
    expect(shots.filter((s) => s.angle === -24)).toHaveLength(1);
    expect(shots.some((s) => s.angle === 0)).toBe(false);
  });

  it('columns are always straight, evenly spaced and centered', () => {
    expect(columns(1500, 1, 10)).toEqual([{ angle: 0, speed: 1500, offsetX: 0 }]);
    expect(columns(1500, 3, 10).map((s) => s.offsetX)).toEqual([-10, 0, 10]);
    expect(columns(1500, 4, 10).map((s) => s.offsetX)).toEqual([-15, -5, 5, 15]);
    for (const s of columns(1500, 4, 10)) expect(s.angle).toBe(0);
  });
});
