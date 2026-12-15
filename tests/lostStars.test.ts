/** LOST STARS (src/systems/lostStars.ts): who has each one, and bringing them home. */
import { describe, expect, it } from 'vitest';
import { getEnemy } from '../src/data/registry';
import { LEVELS, WORLDS } from '../src/data/worlds';
import type { Level } from '../src/data/types';
import { STAR_CATCHER, STAR_CATCHER_BACK, STAR_CATCHER_STAYS, bringStarHome, repairLostStars, starCatcherVisits, starHolder, starLevels, starsHome } from '../src/systems/lostStars';
import { newProfile } from '../src/systems/save';
import { makeSaveCode, readSaveCode } from '../src/systems/saveCode';

const level = (extra: Partial<Level>) => ({ id: 'x', lengthSecs: 180, ...extra }) as Level;

describe('who has the star', () => {
  it('is the Star Catcher, or a big boss, or nobody', () => {
    expect(starHolder(level({ starCatcher: { at: 60, x: 384 } }))).toBe('catcher');
    expect(starHolder(level({ boss: 'b' }))).toBe('boss');
    expect(starHolder(level({ boss: 'b', miniBoss: true }))).toBe('nobody');
    expect(starHolder(level({ boss: 'b', miniBoss: true, starCatcher: { at: 60, x: 384 } }))).toBe('catcher');
    expect(starHolder(level({}))).toBe('nobody');
  });

  it('gives every level on the trail one, and no secret level', () => {
    for (const world of WORLDS) {
      for (const id of world.levels) expect(starHolder(LEVELS.find((l) => l.id === id)!), id).not.toBe('nobody');
      for (const id of world.secretLevels ?? []) expect(starHolder(LEVELS.find((l) => l.id === id)!), id).toBe('nobody');
    }
    expect(starLevels(WORLDS, LEVELS)).toHaveLength(WORLDS.reduce((sum, w) => sum + w.levels.length, 0));
  });

  it('uses a Star Catcher robot that carries a star', () => {
    expect(getEnemy(STAR_CATCHER).jar).toBe('star');
  });
});

describe('the Star Catcher', () => {
  it('comes past a second time if there is room before the end', () => {
    expect(starCatcherVisits(level({ starCatcher: { at: 60, x: 384 } }))).toEqual([60, 60 + STAR_CATCHER_BACK]);
    expect(starCatcherVisits(level({ starCatcher: { at: 150, x: 384 } }))).toEqual([150]);
    expect(starCatcherVisits(level({}))).toEqual([]);
  });

  it('has left before it comes back, and always has time to be caught', () => {
    expect(STAR_CATCHER_STAYS).toBeLessThan(STAR_CATCHER_BACK);
    for (const l of LEVELS) if (l.starCatcher) expect(l.starCatcher.at + STAR_CATCHER_STAYS, l.id).toBeLessThan(l.lengthSecs);
  });

  it('never flies in right on top of a checkpoint (it would come twice)', () => {
    for (const l of LEVELS) for (const at of starCatcherVisits(l)) for (const cp of l.checkpoints) expect(Math.abs(cp - at), `${l.id} ${at}`).toBeGreaterThan(1);
  });
});

describe('bringing stars home', () => {
  it('counts each one once', () => {
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    expect(bringStarHome(p.campaign, 'rustfall-1')).toBe(true);
    expect(bringStarHome(p.campaign, 'rustfall-1')).toBe(false);
    expect(starsHome(p.campaign)).toEqual(['rustfall-1']);
  });

  it('tidies a strange save', () => {
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    p.campaign.lostStars = ['rustfall-2', 'nope', 'rustfall-2', 'rustfall-1'];
    repairLostStars(p.campaign, starLevels(WORLDS, LEVELS));
    expect(p.campaign.lostStars).toEqual(['rustfall-1', 'rustfall-2']);
    (p.campaign as unknown as Record<string, unknown>).lostStars = 'lots';
    repairLostStars(p.campaign, starLevels(WORLDS, LEVELS));
    expect(p.campaign.lostStars).toEqual([]);
  });

  it('remembers stars and plating in a save code', () => {
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-3', 'rustfall-4'];
    p.campaign.lostStars = ['rustfall-1', 'rustfall-4'];
    p.loadout.plating = 1;
    const back = readSaveCode(makeSaveCode(p), 1);
    if (!back.ok) throw new Error('the code should work');
    expect(back.profile.campaign.lostStars).toEqual(['rustfall-1', 'rustfall-4']);
    expect(back.profile.loadout.plating).toBe(1);
  });
});
