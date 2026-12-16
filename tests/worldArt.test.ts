/** World pictures: every level loads all the robots, bosses and scenery it shows, and not much more. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSETS, type ImageAsset } from '../src/data/assets';
import { RACE_COURSES } from '../src/data/races';
import { getBoss, getEnemy, getScenery } from '../src/data/registry';
import { BOSSES, ENEMIES, GROUND_TARGETS, LEVELS } from '../src/data/worlds';
import { stretchAt } from '../src/systems/endlessPlan';
import { WORLD_ART, isWorldArt, worldArtFor } from '../src/systems/worldArt';

const images = new Map(ASSETS.flatMap((a) => (a.kind === 'image' ? [[a.key, a] as [string, ImageAsset]] : [])));

/** How much memory pictures take on an iPad, in MB: the build shrinks them to 2 dots per game unit, 4 bytes a dot. */
function megabytes(keys: string[]): number {
  return keys.reduce((sum, key) => {
    const { display, size } = images.get(key)!;
    const [w, h] = Array.isArray(display) ? display : size;
    return sum + (Math.min(size[0], w * 2) * Math.min(size[1], h * 2) * 4) / 1e6;
  }, 0);
}

/** Every source file of the game, to find picture names written right in the code. */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? sourceFiles(join(dir, f.name)) : f.name.endsWith('.ts') ? [join(dir, f.name)] : []));
}

describe('world pictures', () => {
  it('are the robots, bosses, ground things and scenery, and nothing else', () => {
    expect(isWorldArt('enemy-geode-beetle')).toBe(true);
    expect(isWorldArt('prop-rustfall-cracked-wall')).toBe(true);
    for (const key of ['hull-zipwing-1', 'portrait-dot-happy', 'icon-nose-rivet-blaster', 'bg-title', 'ui-button', 'star-lost']) expect(isWorldArt(key), key).toBe(false);
  });

  it('each level has every picture its robots, ground targets, boss and scenery show', () => {
    for (const level of LEVELS) {
      const art = new Set(worldArtFor(level.world, level));
      const needs = (key: string | undefined, why: string) => {
        if (key && isWorldArt(key)) expect(art.has(key), `${level.id}: ${why} needs ${key}`).toBe(true);
      };
      const robot = (id: string) => {
        const kind = getEnemy(id);
        needs(kind.sprite, id);
        needs(kind.turret, id);
        if (kind.split) needs(getEnemy(kind.split.enemy).sprite, id);
      };
      level.waves.forEach((w) => robot(w.enemy));
      level.flyers?.enemies.forEach(robot);
      if (level.boss) for (const phase of getBoss(level.boss).phases) needs(phase.sprite, level.boss);
      if (level.pillars || (level.boss && getBoss(level.boss).phases.some((p) => p.digs))) needs('ground-geode-pillar', 'its crystal pillars');
      if (level.cart) needs('ground-geode-cart', 'the mine cart');
      if (level.vents) needs('ground-emberforge-vent', 'its lava vents');
      getScenery(level.scenery).props.forEach((key) => needs(key, 'scenery'));
      for (const s of level.secrets ?? []) for (const spot of [s].flatMap((x) => JSON.stringify(x).match(/"prop-[a-z0-9-]+"/g) ?? [])) needs(spot.slice(1, -1), 'secret');
    }
  });

  it('a level keeps the iPad’s memory small: its own world, not all nine', () => {
    const all = megabytes(WORLD_ART);
    for (const level of LEVELS) {
      const mine = megabytes(worldArtFor(level.world, level));
      expect(mine, level.id).toBeLessThan(70); // (the most is the Old Gang's level, where six bosses come back)
      expect(mine, level.id).toBeLessThan(all / 3);
    }
  });

  it('every world picture belongs to some level (so none is forgotten)', () => {
    const used = new Set(LEVELS.flatMap((level) => worldArtFor(level.world, level)));
    for (const thing of [...ENEMIES, ...GROUND_TARGETS.map((t) => getEnemy(t.id))]) if (isWorldArt(thing.sprite)) expect(used.has(thing.sprite), thing.id).toBe(true);
    for (const boss of BOSSES.filter((b) => LEVELS.some((l) => l.boss === b.id))) for (const phase of boss.phases) if (phase.sprite) expect(used.has(phase.sprite), boss.id).toBe(true);
  });

  it('pictures named right in the code are the Star Catcher’s, a secret wall, or only show in their own world', () => {
    const named = sourceFiles('src/game').flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/(?:addArt|tex)\([^)]*?'((?:enemy|boss|bosspart|miniboss|prop|ground)-[a-z0-9-]+)'/g)].map((m) => m[1]));
    const everywhere = worldArtFor(null);
    // (The pillars, cart and vents come with the set piece: SET_PIECES in worldArt.ts. The drone is only in a comment.)
    const ownWorldOnly = ['ground-geode-pillar', 'ground-geode-cart', 'ground-emberforge-vent', 'enemy-rustfall-drone'];
    for (const key of named) expect(everywhere.includes(key) || ownWorldOnly.includes(key), key).toBe(true);
  });

  it('Endless and the races have their pictures too', () => {
    for (let n = 0; n < 24; n++) {
      const s = stretchAt(n, 1234);
      const art = new Set(worldArtFor(s.world.id, s));
      for (const id of s.world.flyers) if (isWorldArt(getEnemy(id).sprite)) expect(art.has(getEnemy(id).sprite), `${s.world.id} ${id}`).toBe(true);
      for (const phase of getBoss(s.boss).phases) if (phase.sprite) expect(art.has(phase.sprite), s.boss).toBe(true);
      for (const key of getScenery(s.scenery).props) if (isWorldArt(key)) expect(art.has(key), key).toBe(true);
    }
    for (const course of RACE_COURSES) {
      const art = new Set(worldArtFor(null, getScenery(course.scenery)));
      for (const key of getScenery(course.scenery).props) if (isWorldArt(key)) expect(art.has(key), course.id).toBe(true);
    }
  });
});
