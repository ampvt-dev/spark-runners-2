/**
 * SPARK BURST RULES: how the five Bursts work (the list is in src/data/bursts.ts).
 *
 *  - NOVA: every robot on the screen takes a big hit, and every bullet pops.
 *  - TIME FREEZE: the whole world stops, and you don't. Frozen bullets can't
 *    hurt you: fly into one and it crumbles.
 *  - MEGA BEAM: a giant laser from your nose to the top of the screen. It hits
 *    everything in it many times a second, and melts bullets.
 *  - MAGNET STORM: every pickup flies to you, and bullets that come near get
 *    sucked in and eaten.
 *  - LANTERN DOME: a bubble of light round your ship. Nothing inside it can be
 *    hurt, friends too. Robots that bump it get bonked.
 *
 * The damage grows with your Nose Cannon, so a Burst is as exciting in the
 * last world as it is in the first. All of them break a boss's Spark shield.
 *
 * No Phaser here, so tests/bursts.test.ts can check every rule.
 */
import { getBurst, type BurstId, type SparkBurst } from '../data/bursts';
import { SPARK_BURST_BOSS_DAMAGE, SPARK_BURST_DAMAGE } from '../config/tuning';
import type { Point } from './motion';

/** A Nova hits robots like this many seconds of your Nose Cannon, and a boss like this many. */
export const NOVA_SECS = 1.5;
export const NOVA_BOSS_SECS = 3;

/** What a Nova does to each robot. `noseDamage` is the Nose Cannon's damage a second. */
export const novaDamage = (noseDamage: number) => Math.max(SPARK_BURST_DAMAGE, noseDamage * NOVA_SECS);
/** What a Nova does to the boss, and to each of its parts. */
export const novaBossDamage = (noseDamage: number) => Math.max(SPARK_BURST_BOSS_DAMAGE, noseDamage * NOVA_BOSS_SECS);

/** The Mega Beam reaches this far to each side of the ship's middle. */
export const BEAM_HALF_WIDTH = 58;
/** It hits this many times a second, for this many times your Nose Cannon's damage in all. */
export const BEAM_HITS = 10;
export const BEAM_STRENGTH = 2.5;
/** A beginner's beam still does this much damage a second. */
export const BEAM_LEAST = 34;

/** One hit of the beam (there are BEAM_HITS of them a second). */
export const beamDamage = (noseDamage: number) => Math.max(BEAM_LEAST, noseDamage * BEAM_STRENGTH) / BEAM_HITS;

/** Is this in the beam? (A circle at `at`, `radius` big; the beam starts at the ship and goes straight up.) */
export function inBeam(ship: Point, at: Point, radius: number): boolean {
  return at.y < ship.y && Math.abs(at.x - ship.x) < BEAM_HALF_WIDTH + radius;
}

/** The Magnet Storm pulls bullets from this far, and eats them this close. */
export const STORM_REACH = 340;
export const STORM_EATS = 62;
/** How fast it pulls them in, units per second. */
export const STORM_PULL = 620;

/** Which way a bullet flies in a Magnet Storm: its new velocity, or null if it's too far away to notice. */
export function stormPull(ship: Point, bullet: Point): Point | null {
  const dx = ship.x - bullet.x;
  const dy = ship.y - bullet.y;
  const away = Math.hypot(dx, dy);
  if (away > STORM_REACH || away < 1) return null;
  return { x: (dx / away) * STORM_PULL, y: (dy / away) * STORM_PULL };
}

/** How big the Lantern Dome is. */
export const DOME_RADIUS = 104;
/** A robot that bumps the dome gets bonked this often, for this many seconds' worth of Nose Cannon. */
export const DOME_HITS = 4;
export const DOME_SECS = 0.5;
export const domeDamage = (noseDamage: number) => Math.max(3, noseDamage * DOME_SECS);

/** Is this (a circle) touching the dome? */
export function touchesDome(middle: Point, at: Point, radius: number): boolean {
  return Math.hypot(at.x - middle.x, at.y - middle.y) < DOME_RADIUS + radius;
}

/**
 * One ship's Burst while it's going: how long is left, and a little clock
 * for the Bursts that hit again and again.
 */
export class LiveBurst {
  burst: SparkBurst | null = null;
  left = 0;
  private nextHit = 0;

  /** Off it goes. A Nova is over as soon as it starts. */
  start(id: string): SparkBurst {
    const burst = getBurst(id);
    this.burst = burst.secs > 0 ? burst : null;
    this.left = burst.secs;
    this.nextHit = 0;
    return burst;
  }

  /** Is this Burst going right now? */
  is(id: BurstId): boolean {
    return this.burst?.id === id;
  }

  /** 0 = just started, 1 = over. */
  get progress(): number {
    return this.burst ? 1 - this.left / this.burst.secs : 1;
  }

  /**
   * Counts down. Returns how many hits are due (the beam's and the dome's),
   * so a slow iPad deals the same damage as a fast one.
   */
  tick(dt: number): number {
    if (!this.burst) return 0;
    const perSec = this.is('mega-beam') ? BEAM_HITS : this.is('lantern-dome') ? DOME_HITS : 0;
    let hits = 0;
    if (perSec > 0) {
      this.nextHit -= Math.min(dt, this.left);
      while (this.nextHit <= 0) {
        hits++;
        this.nextHit += 1 / perSec;
      }
    }
    this.left -= dt;
    if (this.left <= 0) this.stop();
    return hits;
  }

  stop(): void {
    this.burst = null;
    this.left = 0;
  }
}
