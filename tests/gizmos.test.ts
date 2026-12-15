/** GIZMOS (src/systems/gizmos.ts): gadgets that plug into guns. */
import { describe, expect, it } from 'vitest';
import { GIZMOS, SOCKETS, findGizmo } from '../src/data/gizmos';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { getLevel, getNoseCannon, getTailGun } from '../src/data/registry';
import type { WeaponStats } from '../src/data/types';
import { BIG, buyGizmo, gizmoFits, gizmoPart, noseWithGizmos, ownsGizmo, pluggedIn, plugIn, repairGizmos, SOCK, tailWithGizmos, unplug, withGizmos } from '../src/systems/gizmos';
import { energyOf, gunDamage, shipPowerOf } from '../src/systems/power';
import { newProfile } from '../src/systems/save';

const pilot = (scrap = 9999) => Object.assign(newProfile(1, 'Bolt', 'hero-3', 'ace'), { scrap });
/** The energy a gun uses in a second. */
const drain = (w: WeaponStats) => w.fireRate * w.energyPerShot;
const bolt = getNoseCannon('nose.bolt-driver').levels[4];

describe('the list of gizmos', () => {
  it('has real levels, short words and different ids', () => {
    for (const g of GIZMOS) {
      if (g.unlock.kind === 'level') getLevel(g.unlock.level);
      expect(g.blurb.split(' ').length, g.name).toBeLessThanOrEqual(12);
      expect(g.energy, g.name).toBeGreaterThan(0);
    }
    expect(new Set(GIZMOS.map((g) => g.id)).size).toBe(GIZMOS.length);
  });
});

describe('a gun with gizmos', () => {
  it('gets its own copy: the gun on the shelf never changes', () => {
    const before = JSON.stringify(bolt);
    const all = withGizmos(bolt, GIZMOS.map((g) => g.id));
    expect(all).not.toBe(bolt);
    expect(JSON.stringify(bolt)).toBe(before);
    expect(withGizmos(bolt, [])).toBe(bolt);
  });

  it('is hungrier for each gizmo', () => {
    const one = withGizmos(bolt, ['bounce']);
    const two = withGizmos(bolt, ['bounce', 'split']);
    expect(drain(one)).toBeCloseTo(drain(bolt) * 1.1);
    expect(drain(two)).toBeCloseTo(drain(bolt) * 1.3);
  });

  it('counts a gizmo once, even if a save says it twice', () => {
    expect(withGizmos(bolt, ['pierce', 'pierce']).pierce).toBe(withGizmos(bolt, ['pierce']).pierce);
  });

  it('pokes through one more robot with a Pokey Tip', () => {
    expect(withGizmos(bolt, ['pierce']).pierce).toBe((bolt.pierce ?? 1) + 1);
  });

  it('shoots bigger, harder and slower with the Big Button', () => {
    const big = withGizmos(bolt, ['big']);
    expect(big.damage).toBeCloseTo(bolt.damage * BIG.damage);
    expect(big.shots[0].speed).toBeLessThan(bolt.shots[0].speed);
    expect(big.big).toBeGreaterThan(1);
  });

  it('zaps one more robot with a Static Sock, and lightning hops once more', () => {
    expect(withGizmos(bolt, ['zap']).zap).toEqual({ robots: 2, reach: SOCK.reach, share: SOCK.share });
    const fork = getNoseCannon('nose.lightning-fork').levels[0];
    const more = withGizmos(fork, ['zap']).zap!;
    expect(more.robots).toBe(fork.zap!.robots + 1);
    expect(more.share).toBeUndefined(); // its own hops still hit full strength
  });

  it('changes nothing, and eats nothing, when a gizmo does not fit', () => {
    const saw = getNoseCannon('nose.wrench-saw').levels[0];
    const blades = getNoseCannon('nose.boomerang-blades').levels[0];
    expect(gizmoFits(saw, 'bounce')).toBe(false);
    expect(withGizmos(saw, ['bounce', 'seek'])).toBe(saw);
    expect(withGizmos(blades, ['split'])).toBe(blades);
    expect(withGizmos(saw, ['big']).saw!.radius).toBeGreaterThan(saw.saw!.radius);
  });

  it('works on every cannon at every power level, in any pair', () => {
    for (const nose of NOSE_CANNONS) {
      for (const a of GIZMOS) {
        for (const b of GIZMOS) {
          for (const level of noseWithGizmos(nose, [a.id, b.id]).levels) {
            expect(Number.isFinite(gunDamage(level)) && gunDamage(level) > 0, `${nose.name} + ${a.name} + ${b.name}`).toBe(true);
          }
        }
      }
    }
  });

  it('never makes a gun weaker, and no pair more than doubles it', () => {
    for (const nose of NOSE_CANNONS) {
      const plain = gunDamage(nose.levels[5]);
      for (const a of GIZMOS) {
        for (const b of GIZMOS) {
          const now = gunDamage(withGizmos(nose.levels[5], [a.id, b.id]));
          expect(now, `${nose.name} + ${a.name} + ${b.name}`).toBeGreaterThanOrEqual(plain - 0.001);
          expect(now, `${nose.name} + ${a.name} + ${b.name}`).toBeLessThanOrEqual(plain * 2);
        }
      }
    }
  });

  it('changes both modes of a Tail Gun', () => {
    const tail = tailWithGizmos(getTailGun('tail.back-blaster'), ['bounce']);
    for (const mode of tail.modes) for (const level of mode.levels) expect(level.bounce).toBeGreaterThan(0);
  });
});

describe('buying gizmos and plugging them in', () => {
  it('buys one once, for scrap', () => {
    const p = pilot(400);
    expect(buyGizmo(p, GIZMOS[0], 1)).toEqual({ ok: true, spent: GIZMOS[0].price });
    expect(p.scrap).toBe(400 - GIZMOS[0].price);
    expect(ownsGizmo(p, 'bounce')).toBe(true);
    expect(buyGizmo(p, GIZMOS[0], 1)).toEqual({ ok: false, reason: 'owned' });
    expect(buyGizmo(p, GIZMOS[1], 1)).toEqual({ ok: false, reason: 'scrap' });
  });

  it('plugs two into a gun, and the third has to wait', () => {
    const p = pilot();
    for (const id of ['bounce', 'pierce', 'split'] as const) buyGizmo(p, findGizmo(id)!, 1);
    expect(plugIn(p, 'nose', 'zap')).toEqual({ ok: false, reason: 'not-owned' });
    expect(plugIn(p, 'nose', 'bounce').ok).toBe(true);
    expect(plugIn(p, 'nose', 'bounce')).toEqual({ ok: false, reason: 'plugged' });
    expect(plugIn(p, 'nose', 'pierce').ok).toBe(true);
    expect(plugIn(p, 'nose', 'split')).toEqual({ ok: false, reason: 'full' });
    expect(plugIn(p, 'tail', 'bounce').ok).toBe(true); // one gizmo works in both guns
    expect(unplug(p, 'nose', 'bounce').ok).toBe(true);
    expect(pluggedIn(p, 'nose')).toEqual(['pierce']);
    expect(ownsGizmo(p, 'bounce')).toBe(true);
  });

  it('shows up in Ship Power and the energy meter', () => {
    const p = pilot();
    const [power, energy] = [shipPowerOf(p.loadout).total, energyOf(p.loadout).total];
    buyGizmo(p, findGizmo('big')!, 1);
    plugIn(p, 'nose', 'big');
    expect(shipPowerOf(p.loadout).total).toBeGreaterThan(power);
    expect(energyOf(p.loadout).total).toBeGreaterThan(energy);
  });

  it('tidies a muddled save', () => {
    const p = pilot();
    p.partsOwned.push(gizmoPart('bounce'), gizmoPart('pierce'), gizmoPart('seek'));
    p.loadout.noseGizmos = ['bounce', 'bounce', 'toaster', 'zap', 'pierce', 'seek'];
    repairGizmos(p);
    expect(p.loadout.noseGizmos).toEqual(['bounce', 'pierce']);
    expect(p.loadout.noseGizmos.length).toBeLessThanOrEqual(SOCKETS);
  });
});
