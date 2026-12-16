/**
 * MIDNIGHT'S REWARDS: the Snooze (its world), its gear, and its ships: who gets
 * what, when, and that nobody sees a surprise too early.
 * (The Midnight rules themselves are in tests/supernova.test.ts.)
 */
import { describe, expect, it } from 'vitest';
import { HULLS } from '../src/data/hulls';
import { NIGHT_LOGS } from '../src/data/nightLogs';
import { getBoss, getItem, getLevel, getScenery } from '../src/data/registry';
import { LEVELS, STORY, WORLDS } from '../src/data/worlds';
import { tierOf } from '../src/systems/power';
import { newProfile } from '../src/systems/save';
import { bookPages } from '../src/systems/stickerBook';
import { FINAL_LEVEL, GOLD_PAINT, LEGEND_HULL, NEWS_SCENES, SNOOZE_FINALE, SNOOZE_FIRST, isSupernovaPart, shownInShop, supernovaClear, unlockSupernova, worldsFor } from '../src/systems/supernova';
import { isLevelOpen, isUnlocked } from '../src/systems/unlocks';

const GEAR = ['nose.alarm-clock', 'shield.big-duvet', 'power.midnight-oil'];
const RAVEN = 'hull.midnight-raven';

const pilot = () => newProfile(1, 'Nova', 'hero-2', 'cadet');
/** A pilot who has just opened Midnight mode. */
function nightOwl() {
  const p = pilot();
  unlockSupernova(p);
  return p;
}

describe('the Snooze', () => {
  const snooze = WORLDS.find((w) => w.id === 'dawn')!;

  it('only shows at Midnight, and opens when the Lantern Ark is beaten there', () => {
    expect(snooze.supernovaOnly).toBe(true);
    const p = nightOwl();
    p.supernova.playing = false;
    expect(worldsFor(p, WORLDS)).not.toContain(snooze);
    p.supernova.playing = true;
    expect(worldsFor(p, WORLDS)).toContain(snooze);
    expect(isLevelOpen(p.supernova, WORLDS, SNOOZE_FIRST)).toBe(false);
    expect(supernovaClear(p, FINAL_LEVEL)).toBe('snooze');
    expect(isLevelOpen(p.supernova, WORLDS, SNOOZE_FIRST)).toBe(true);
  });

  it('starts and ends where the rules say', () => {
    expect(snooze.levels[0]).toBe(SNOOZE_FIRST);
    expect(snooze.levels.at(-1)).toBe(SNOOZE_FINALE);
  });

  it('gets lighter, level by level: morning is coming', () => {
    const dark = snooze.levels.map((id) => getScenery(getLevel(id).scenery!).night!.dark);
    expect(dark[1]).toBeLessThan(dark[0]);
    expect(dark[2]).toBeLessThan(dark[1]);
  });

  it('blows everybody about with yawns, in every level', () => {
    for (const id of snooze.levels) {
      expect(getLevel(id).windIs, id).toBe('yawn');
      expect(getLevel(id).gusts!.length, id).toBeGreaterThan(3);
    }
  });

  it('ends with a boss who hides under a Spark shield, and then the sun comes up', () => {
    const boss = getBoss(getLevel(SNOOZE_FINALE).boss!);
    expect(boss.needsSparkBurst).toBe(true);
    expect(boss.sunrise).toBe(true);
    expect(boss.supernovaPhase).toBe('none'); // he only lives at Midnight: no extra phase on top
  });

  it('has a scene for each piece of big news, and the true ending has an ending card', () => {
    for (const ids of Object.values(NEWS_SCENES)) for (const id of ids) expect(STORY.some((s) => s.id === id), id).toBe(true);
    expect(STORY.find((s) => s.id === 'dawn-true-ending')!.ending).toBeTruthy();
  });

  it("holds the very last page of Dot's diary", () => {
    expect(NIGHT_LOGS.at(-1)!.levelId).toBe('dawn-2');
    expect(LEVELS.some((l) => l.id === NIGHT_LOGS.at(-1)!.levelId)).toBe(true);
  });
});

describe("Midnight's gear and ships", () => {
  it('is all tier 8, and a surprise until Midnight opens', () => {
    for (const id of [...GEAR, RAVEN, LEGEND_HULL]) {
      const item = getItem(id);
      expect(tierOf(item), id).toBe(8);
      expect(isSupernovaPart(item), id).toBe(true);
      expect(shownInShop(item, pilot()), id).toBe(false);
      expect(shownInShop(item, nightOwl()), id).toBe(true);
    }
  });

  it('opens in three steps: the gear, then the Raven, then the Dawnbreaker', () => {
    const p = nightOwl();
    const open = (id: string) => isUnlocked(getItem(id).unlock, p.campaign, p.supernova);
    for (const id of GEAR) expect(open(id), id).toBe(true);
    expect(open(RAVEN)).toBe(false);
    supernovaClear(p, FINAL_LEVEL);
    expect(open(RAVEN)).toBe(true);
    expect(open(LEGEND_HULL)).toBe(false);
    supernovaClear(p, SNOOZE_FINALE);
    expect(open(LEGEND_HULL)).toBe(true);
  });

  it('gives you the Dawnbreaker and the gold paint for free, once', () => {
    const p = nightOwl();
    const scrap = p.scrap;
    expect(supernovaClear(p, SNOOZE_FINALE)).toBe('trueEnding');
    expect(supernovaClear(p, SNOOZE_FINALE)).toBe(null);
    expect(p.partsOwned.filter((id) => id === LEGEND_HULL)).toHaveLength(1);
    expect(p.loadout.paint).toBe(GOLD_PAINT);
    expect(p.scrap).toBe(scrap);
  });

  it('never spoils a surprise in the Sticker Book', () => {
    const names = (p: ReturnType<typeof pilot>) => bookPages(p).flatMap((page) => page.stickers.map((s) => s.name));
    const before = names(pilot());
    for (const secret of ['The Snooze', 'The Dark Drawer', 'Midnight Raven', 'Dawnbreaker', 'Rift Runner Classic', 'Alarm Clock']) expect(before, secret).not.toContain(secret);
    const after = names(nightOwl());
    for (const ship of HULLS.filter((h) => h.unlock.kind !== 'gift')) expect(after).toContain(ship.name);
  });
});
