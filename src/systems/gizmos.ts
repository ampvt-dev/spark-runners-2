/**
 * GIZMO RULES: what each gizmo (src/data/gizmos.ts) does to a gun, and
 * plugging them in.
 *
 *  - Each gun has 2 sockets. A gizmo can't go in the same gun twice.
 *  - Gizmos stay on the ship when you swap guns. One that can't do anything
 *    for the gun you have now just rests: it changes nothing and eats no energy.
 *  - withGizmos() makes a gizmo'd copy of a gun's numbers. Everything else (the
 *    level, the energy meter, Ship Power) uses that copy, so they always agree.
 *
 * No Phaser here, so tests/gizmos.test.ts can check every rule.
 */
import { GIZMOS, SOCKETS, findGizmo, type Gizmo, type GizmoId } from '../data/gizmos';
import type { NoseCannon, TailGun, WeaponStats } from '../data/types';
import { shopPrice } from './economy';
import type { Loadout, Profile } from './save';

/** Shots bounce this many times. */
export const BOUNCES = 2;
/** A Wishbone Chip's two halves each do this share of the shot's damage. */
export const SPLIT_SHARE = 0.35;
/** Nosy shots turn this fast (radians a second): a curve, not a chase. */
export const SEEK_TURN = 1.6;
/** Big shots: this much bigger, harder and slower. */
export const BIG = { size: 1.6, damage: 1.35, speed: 0.8 };
/** Robots stay chilly this long after a hit, and fly and shoot at this share of their speed. */
export const CHILL_SECS = 1.3;
export const CHILL_SPEED = 0.55;
/** A Static Sock's hop: one more robot, this far away, for this share of the damage. */
export const SOCK = { reach: 170, share: 0.4 };

/** Does this gizmo do anything for this gun? */
export function gizmoFits(w: WeaponStats, id: GizmoId): boolean {
  if (w.saw) return id === 'big' || id === 'freeze'; // a saw has no shots
  if (w.boomerang) return id === 'big' || id === 'freeze' || id === 'zap'; // it already goes through robots, and comes home by itself
  if (w.missile) return id !== 'pierce' && id !== 'split' && id !== 'zap'; // it goes boom instead
  return true;
}

/** A gun's numbers with these gizmos plugged in. The ones that don't fit change nothing. */
export function withGizmos(stats: WeaponStats, ids: readonly string[]): WeaponStats {
  const fitting = [...new Set(ids)].map(findGizmo).filter((g): g is Gizmo => !!g && gizmoFits(stats, g.id));
  if (fitting.length === 0) return stats;
  const w: WeaponStats = { ...stats };
  let energy = 1;
  for (const gizmo of fitting) {
    energy += gizmo.energy;
    switch (gizmo.id) {
      case 'bounce':
        w.bounce = (w.bounce ?? 0) + BOUNCES; // (a Pinball Launcher already bounces)
        break;
      case 'pierce':
        w.pierce = (w.pierce ?? 1) + 1;
        break;
      case 'split':
        w.splits = Math.max(w.splits ?? 0, SPLIT_SHARE);
        break;
      case 'seek':
        w.seek = SEEK_TURN;
        break;
      case 'big':
        w.big = BIG.size;
        w.damage *= BIG.damage;
        if (w.saw) w.saw = { ...w.saw, radius: w.saw.radius * 1.25 };
        else w.shots = w.shots.map((shot) => ({ ...shot, speed: shot.speed * BIG.speed }));
        if (w.boomerang) w.boomerang = { ...w.boomerang, size: w.boomerang.size * 1.3 };
        if (w.missile) w.missile = { ...w.missile, blastRadius: w.missile.blastRadius * 1.25, blastDamage: w.missile.blastDamage * BIG.damage };
        if (w.popcorn) w.popcorn = { ...w.popcorn, damage: w.popcorn.damage * BIG.damage };
        break;
      case 'freeze':
        w.freeze = CHILL_SECS;
        break;
      case 'zap':
        // Lightning gets one more hop. Anything else gets its first one.
        w.zap = w.zap ? { ...w.zap, robots: w.zap.robots + 1 } : { robots: 2, reach: SOCK.reach, share: SOCK.share };
        break;
    }
  }
  w.energyPerShot = stats.energyPerShot * energy;
  return w;
}

/** A Nose Cannon with gizmos in it, at every power level. */
export function noseWithGizmos(nose: NoseCannon, ids: readonly string[]): NoseCannon {
  return ids.length === 0 ? nose : { ...nose, levels: nose.levels.map((level) => withGizmos(level, ids)) };
}

/** A Tail Gun with gizmos in it, in both its modes. */
export function tailWithGizmos(tail: TailGun, ids: readonly string[]): TailGun {
  if (ids.length === 0) return tail;
  const [a, b] = tail.modes;
  const fix = (mode: typeof a) => ({ ...mode, levels: mode.levels.map((level) => withGizmos(level, ids)) });
  return { ...tail, modes: [fix(a), fix(b)] };
}

// --- Owning them and plugging them in -----------------------------------------------------

export type GunSlot = 'nose' | 'tail';
const socketsOf = (l: Loadout, gun: GunSlot) => (gun === 'nose' ? l.noseGizmos : l.tailGizmos);

/** Gizmos live in the garage with the other parts, under this name. */
export const gizmoPart = (id: string) => `gizmo.${id}`;

export function ownsGizmo(p: Profile, id: string): boolean {
  return p.partsOwned.includes(gizmoPart(id));
}

/** Which gizmos are plugged into a gun. */
export function pluggedIn(p: Profile, gun: GunSlot): readonly string[] {
  return socketsOf(p.loadout, gun);
}

export type GizmoResult = { ok: true; spent: number } | { ok: false; reason: 'scrap' | 'owned' | 'not-owned' | 'plugged' | 'full' | 'empty' };

/** Buys a gizmo with scrap. It's yours for good. */
export function buyGizmo(p: Profile, gizmo: Gizmo, priceMult: number): GizmoResult {
  if (ownsGizmo(p, gizmo.id)) return { ok: false, reason: 'owned' };
  const cost = shopPrice(gizmo.price, priceMult);
  if (p.scrap < cost) return { ok: false, reason: 'scrap' };
  p.scrap -= cost;
  p.partsOwned.push(gizmoPart(gizmo.id));
  return { ok: true, spent: cost };
}

/** Plugs a gizmo you own into a gun, if there's a free socket. Free! */
export function plugIn(p: Profile, gun: GunSlot, id: string): GizmoResult {
  const sockets = socketsOf(p.loadout, gun);
  if (!ownsGizmo(p, id)) return { ok: false, reason: 'not-owned' };
  if (sockets.includes(id)) return { ok: false, reason: 'plugged' };
  if (sockets.length >= SOCKETS) return { ok: false, reason: 'full' };
  sockets.push(id);
  return { ok: true, spent: 0 };
}

/** Pulls a gizmo out of a gun. You keep it. */
export function unplug(p: Profile, gun: GunSlot, id: string): GizmoResult {
  const sockets = socketsOf(p.loadout, gun);
  const at = sockets.indexOf(id);
  if (at < 0) return { ok: false, reason: 'empty' };
  sockets.splice(at, 1);
  return { ok: true, spent: 0 };
}

/** Tidies a loaded save: only gizmos that exist and are owned, each once, two to a gun. */
export function repairGizmos(p: Profile): void {
  const known = (id: unknown): id is string => typeof id === 'string' && GIZMOS.some((g) => g.id === id) && ownsGizmo(p, id);
  const tidy = (ids: unknown[]) => [...new Set(ids.filter(known))].slice(0, SOCKETS);
  p.loadout.noseGizmos = tidy(p.loadout.noseGizmos);
  p.loadout.tailGizmos = tidy(p.loadout.tailGizmos);
}
