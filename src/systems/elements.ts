/**
 * FIRE, FROST AND ZAP: three kinds of special damage, kept simple.
 *
 *  - FIRE shots set robots burning: a bit more damage every second for a while.
 *  - FROST shots make robots chilly: slow to fly and slow to shoot.
 *  - ZAP shots hop on to more robots.
 *  - Some robots are WEAK to one of them, and take half again the damage from
 *    it. NUL-1 scans them, so a little icon shows over each one.
 *  - Plain shots are never worse off: nothing is ever strong against anything.
 *
 * No Phaser here, so tests/elements.test.ts can check every rule.
 */
import type { Element, WeaponStats } from '../data/types';

/** A robot weak to this shot takes this many times the damage. */
export const WEAK_DAMAGE = 1.5;

/** What each element looks like: its color, and the icon over a robot that's weak to it. */
export const ELEMENTS: Record<Element, { name: string; color: number; icon: string }> = {
  fire: { name: 'Fire', color: 0xff8a3c, icon: 'hud-weak-fire' },
  frost: { name: 'Frost', color: 0x8fd8ff, icon: 'hud-weak-frost' },
  zap: { name: 'Zap', color: 0xffe14d, icon: 'hud-weak-zap' },
};

/** What a shot (or a saw's bite) is carrying. */
export interface Charged {
  burn?: WeaponStats['burn'] | null;
  freeze?: number;
  zap?: WeaponStats['zap'] | null;
}

/** Does this shot carry the element a robot is weak to? */
export function carries(shot: Charged, element: Element): boolean {
  if (element === 'fire') return !!shot.burn;
  if (element === 'frost') return (shot.freeze ?? 0) > 0;
  return !!shot.zap;
}

/** How many times its usual damage a shot does to this robot: 1, or WEAK_DAMAGE. */
export function elementMult(shot: Charged, weakTo: Element | undefined): number {
  return weakTo && carries(shot, weakTo) ? WEAK_DAMAGE : 1;
}

/** A robot on fire. */
export interface Burning {
  left: number; // seconds of burning left
  perSec: number; // damage a second
}

/** A new fire shot hit: the fire starts again, and the hotter one wins. */
export function ignite(now: Burning | null, burn: NonNullable<WeaponStats['burn']>): Burning {
  return { left: Math.max(now?.left ?? 0, burn.secs), perSec: Math.max(now?.perSec ?? 0, burn.perSec) };
}

/** The fire burns for `dt` seconds: how much it hurts, and what's left of it (null = it went out). */
export function burnStep(fire: Burning, dt: number): { damage: number; fire: Burning | null } {
  const secs = Math.min(dt, fire.left);
  const left = fire.left - dt;
  return { damage: fire.perSec * secs, fire: left > 0 ? { ...fire, left } : null };
}
