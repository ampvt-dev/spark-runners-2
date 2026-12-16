/** Evolving cannons, mastering ships, and the gold-plating that stands in for their pictures. */
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { EVOLUTIONS } from '../src/data/evolutions';
import { HULLS } from '../src/data/hulls';
import { ITEMS } from '../src/data/items';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { EVOLVED_DAMAGE, EVOLVE_ROBOTS, MASTER_ROBOTS, asFlown, countRobots, evolve, evolvedCannon, isMastered, noseOf, readyToEvolve, repairEvolution, robotsWith } from '../src/systems/evolution';
import { goldFor, goldPlate } from '../src/systems/goldPlate';
import { gunDamage } from '../src/systems/gunDamage';
import { countRun } from '../src/systems/milestones';
import { popShots, secondPop } from '../src/systems/popcorn';
import { newProfile } from '../src/systems/save';
import { makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { lookSprite } from '../src/systems/shipLook';

const pilot = () => newProfile(1, 'Bolt', 'hero-1', 'cadet');
const words = (text: string) => text.split(/\s+/).length;

describe('the evolutions', () => {
  it('every Nose Cannon has one, with a name of its own', () => {
    expect(EVOLUTIONS.map((e) => e.cannon)).toEqual(NOSE_CANNONS.map((n) => n.id));
    const names = [...EVOLUTIONS.map((e) => e.name), ...ITEMS.map((i) => i.name)];
    expect(new Set(names).size).toBe(names.length);
    for (const e of EVOLUTIONS) {
      expect(words(e.trick), e.trick).toBeLessThanOrEqual(12);
      expect(e.name.length, e.name).toBeLessThanOrEqual(22);
    }
  });

  it('does 25% more damage at every power level, for the same energy, and really has a new trick', () => {
    for (const nose of NOSE_CANNONS) {
      const evolved = evolvedCannon(nose);
      const { change } = EVOLUTIONS.find((e) => e.cannon === nose.id)!;
      nose.levels.forEach((level, i) => {
        expect(gunDamage(evolved.levels[i]) / gunDamage(level), `${nose.id} ${i + 1}`).toBeCloseTo(EVOLVED_DAMAGE);
        expect(evolved.levels[i].energyPerShot).toBe(level.energyPerShot);
        expect(evolved.levels[i].fireRate).toBe(level.fireRate);
        expect(change(level), nose.id).not.toEqual(level);
      });
      expect(evolved.id).toBe(nose.id);
    }
  });

  it('every evolved cannon and mastered ship has pictures', () => {
    const keys = new Set(ASSETS.map((a) => a.key));
    for (const nose of NOSE_CANNONS.map(evolvedCannon)) for (const key of [nose.icon, nose.shotSprite, nose.mount]) if (key) expect(keys.has(key), key).toBe(true);
    for (const hull of HULLS) expect(keys.has(lookSprite(hull.sprites, 5)), hull.id).toBe(true);
    expect(lookSprite(HULLS[0].sprites, 4)).toBe(HULLS[0].sprites[3]);
  });
});

describe('evolving a cannon', () => {
  it('needs power 11 AND 300 robots, and happens once', () => {
    const p = pilot();
    expect(evolve(p)).toBe(false);
    countRobots(p, EVOLVE_ROBOTS);
    expect(readyToEvolve(p)).toBeNull(); // still power 1
    p.loadout.noseLevel = 11;
    expect(readyToEvolve(p)?.name).toBe('Rivet Royale');
    expect(noseOf(p.loadout).name).toBe('Rivet Blaster');
    expect(evolve(p)).toBe(true);
    expect(noseOf(p.loadout).name).toBe('Rivet Royale');
    expect(asFlown(p.loadout, NOSE_CANNONS[0]).name).toBe('Rivet Royale');
    expect(asFlown(p.loadout, NOSE_CANNONS[1]).name).toBe(NOSE_CANNONS[1].name);
    expect(readyToEvolve(p)).toBeNull();
    expect(evolve(p)).toBe(false);
  });

  it('counts robots for the cannon and the ship you flew with', () => {
    const p = pilot();
    countRun(p, { robots: 40, scrap: 0, closeCalls: 0 });
    p.loadout.nose = 'nose.scatter-pipe';
    countRun(p, { robots: 10, scrap: 0, closeCalls: 0 });
    expect(robotsWith(p, 'nose.rivet-blaster')).toBe(40);
    expect(robotsWith(p, 'nose.scatter-pipe')).toBe(10);
    expect(robotsWith(p, p.loadout.hull)).toBe(50);
  });

  it('copes with a co-pilot whose game is too old to say', () => {
    expect(noseOf({ nose: 'nose.rivet-blaster' }).name).toBe('Rivet Blaster');
  });
});

describe('mastering a ship', () => {
  it('takes 500 robots', () => {
    const p = pilot();
    countRobots(p, MASTER_ROBOTS - 1);
    expect(isMastered(p, p.loadout.hull)).toBe(false);
    countRobots(p, 1);
    expect(isMastered(p, p.loadout.hull)).toBe(true);
  });
});

describe('keeping it', () => {
  it('a save code remembers evolved cannons and mastered ships', () => {
    const p = pilot();
    p.loadout.noseLevel = 11;
    countRobots(p, MASTER_ROBOTS);
    evolve(p);
    const back = readSaveCode(makeSaveCode(p), 2);
    if (!back.ok) throw new Error(back.reason);
    expect(back.profile.loadout.evolved).toEqual(['nose.rivet-blaster']);
    expect(robotsWith(back.profile, 'nose.rivet-blaster')).toBe(EVOLVE_ROBOTS);
    expect(isMastered(back.profile, p.loadout.hull)).toBe(true);
  });

  it('a broken save is tidied up', () => {
    const p = pilot();
    p.loadout.evolved = ['nose.rivet-blaster', 'nose.rivet-blaster', 'nose.scatter-pipe', 'nose.made-up'];
    p.robotsBy = { 'nose.scatter-pipe': 2.7, 'hull.zipwing': -4, 'hull.scrapper': 'lots' as unknown as number };
    repairEvolution(p);
    expect(p.loadout.evolved).toEqual(['nose.rivet-blaster']); // (the Scatter Pipe isn't theirs)
    expect(p.robotsBy).toEqual({ 'nose.scatter-pipe': 2, 'nose.rivet-blaster': EVOLVE_ROBOTS });
  });
});

describe('popping twice', () => {
  it('gives two littler pops, and then stops', () => {
    const pop = { after: 0.4, count: 4, spread: 30, speed: 900, damage: 2 };
    expect(secondPop(pop)).toBeUndefined();
    const again = secondPop({ ...pop, twice: true })!;
    expect(popShots(again)).toHaveLength(2);
    expect(again.damage).toBe(1);
    expect(secondPop(again)).toBeUndefined();
  });
});

describe('gold plate', () => {
  const plate = (r: number, g: number, b: number, a = 255) => {
    const dot = new Uint8ClampedArray([r, g, b, a]);
    goldPlate(dot);
    return [...dot];
  };
  it('turns grey and white metal to gold, as light or dark as it was', () => {
    expect(plate(128, 128, 128).slice(0, 3)).toEqual(goldFor(128 / 255));
    const [r, , b] = plate(250, 250, 250);
    expect(r).toBeGreaterThan(b + 60);
    expect(goldFor(0.9)[1]).toBeGreaterThan(goldFor(0.4)[1]);
  });
  it('leaves ink, enamel, cyan and see-through dots alone', () => {
    for (const dot of [[33, 26, 43, 255], [246, 164, 54, 255], [67, 237, 255, 255], [128, 128, 128, 0]]) expect(plate(dot[0], dot[1], dot[2], dot[3])).toEqual(dot);
  });
});
