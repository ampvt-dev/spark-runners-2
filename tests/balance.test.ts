/**
 * BALANCE RULES from the Dec 4 playtest notes. These keep the numbers honest:
 * buying a power level should never make a gun worse, side bots should do
 * real damage, and the starter cannon should keep up as it powers up.
 */
import { describe, expect, it } from 'vitest';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { POWER_CORES } from '../src/data/cores';
import { DIFFICULTY } from '../src/data/difficulty';
import { WINGBOTS } from '../src/data/wingbots';
import { gunDrain } from '../src/systems/energy';
import { tierOf } from '../src/systems/power';
import { difficultyFor } from '../src/systems/supernova';
import { BOSSES, LEVELS } from '../src/data/worlds';

const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));

describe('balance', () => {
  it('the best Power Core can run every Nose Cannon at every power level (no stalls)', () => {
    // If a level needed more than the best core makes, buying it would make the gun WORSE
    for (const n of NOSE_CANNONS) {
      n.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `${n.id} power ${i + 1}`).toBeLessThanOrEqual(best));
    }
  });

  it('the old Wingbots hit hard enough to notice (about half a free Rivet Blaster each)', () => {
    const drone = WINGBOTS.find((w) => w.id === 'wing.buzz-drone')!.behavior;
    const pod = WINGBOTS.find((w) => w.id === 'wing.rocket-pod')!.behavior;
    if (drone.kind !== 'drone' || pod.kind !== 'launcher') throw new Error('wrong kinds');
    expect(drone.fireRate * drone.damage).toBeGreaterThanOrEqual(7);
    // The Rocket Pod builds new rockets, so it never stays empty for the rest of a level
    expect(pod.reload).toBeGreaterThan(0);
    expect(pod.ammo).toBeGreaterThanOrEqual(12);
  });

  it('the Rivet Blaster hits for 2 from power 6, so the free cannon keeps up', () => {
    const rivet = NOSE_CANNONS.find((n) => n.id === 'nose.rivet-blaster')!;
    expect(rivet.levels[4].damage).toBe(1);
    expect(rivet.levels[5].damage).toBe(2);
  });

  // --- Supernova (M7a) ---------------------------------------------------------------

  it("Supernova: a Cadet's robots end up about as tough as a campaign Ace's, but their shots stay slower", () => {
    const cadet = difficultyFor('cadet', true);
    expect(cadet.enemyArmor / DIFFICULTY.ace.enemyArmor).toBeGreaterThan(0.9);
    expect(cadet.enemyArmor / DIFFICULTY.ace.enemyArmor).toBeLessThan(1.1);
    expect(cadet.bulletSpeed).toBeLessThan(DIFFICULTY.ace.bulletSpeed);
  });
  // --- The 2.0 balance pass: a pretend pilot flew the whole story, buying as it went ----

  it('each world boss is a longer fight than the last, and tougher than its own mini-boss', () => {
    const armor = (bossId: string) => BOSSES.find((b) => b.id === bossId)!.phases.reduce((sum, ph) => sum + ph.armor, 0);
    const story = ['rustfall', 'glowshroom', 'emberforge', 'carnival', 'cloudtop', 'geode', 'ark'];
    let last = 0;
    for (const id of story) {
      const fights = LEVELS.filter((l) => l.world === id && /-\d$/.test(l.id)).flatMap((l) => (l.boss ? [armor(l.boss)] : []));
      const finale = fights[fights.length - 1];
      for (const mini of fights.slice(0, -1)) expect(mini, id).toBeLessThan(finale);
      expect(finale, id).toBeGreaterThan(last);
      last = finale;
    }
  });

  it("no jump in price is bigger than the new gear is worth (a world's cannon stays in reach)", () => {
    // The first cannon on sale in each tier costs at most 1.7 times the tier before
    const cheapest = (tier: number) => Math.min(...NOSE_CANNONS.filter((n) => n.price > 0 && tierOf(n) === tier).map((n) => n.price));
    for (let tier = 3; tier <= 8; tier++) expect(cheapest(tier) / cheapest(tier - 1), `tier ${tier}`).toBeLessThanOrEqual(1.7);
  });

});
