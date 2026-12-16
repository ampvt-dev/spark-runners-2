/**
 * KEEPSAKES: thank-you presents for Spark Runners 1 pilots (src/systems/keepsakes.ts),
 * from game 1's save on the same iPad or from a game 1 save code.
 */
import { describe, expect, it } from 'vitest';
import { PAINTS } from '../src/data/cosmetics';
import { HULLS } from '../src/data/hulls';
import {
  CLASSIC_HULL,
  NULL_BUSTER_PAINT,
  VETERAN_PAINT,
  giveKeepsakes,
  keepsakeLine,
  keepsakesFor,
  pilotFromGame1,
  readGame1Save,
} from '../src/systems/keepsakes';
import { newProfile } from '../src/systems/save';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import { shownInShop } from '../src/systems/supernova';
import { makeSaveCode, readGame1Code, readSaveCode } from '../src/systems/saveCode';

/** Real codes made by Spark Runners 1.1.0 (Dec 13, 2026). If these break, game 1 pilots can't come over! */
const ROOKIE = 'HF0J-0Q5S-G000-0000-0010-0000-0000-00'; // Bolt, Cadet, nothing cleared yet
const FLYER = 'JSY9-WM7G-0000-0000-0000-1P40-0000-00'; // Zip, Ace, 3 levels cleared
const HERO = 'KF92-6QAG-0TGR-G000-0010-08FZ-ZZZZ-Z000-0004-0'; // Nova, Cadet, beat Emperor Null (33 levels)

/** A Spark Runners 1 save, as game 1 stores it (only the parts keepsakes read). */
const game1Save = (...pilots: ({ levelsDone: string[]; campaignBeaten?: boolean } | null)[]) =>
  JSON.stringify({
    profiles: pilots.map((p) => (p ? { name: 'Old', campaign: { levelsDone: p.levelsDone }, campaignBeaten: p.campaignBeaten ?? false } : null)),
  });

describe('reading Spark Runners 1 on the same iPad', () => {
  it('finds nothing when there is no game 1 save, or it is broken', () => {
    for (const text of [null, '', 'not json', '{"profiles": 5}', '[]']) {
      expect(readGame1Save(text), String(text)).toEqual({ levelsDone: 0, beatNull: false });
    }
  });

  it('counts the most levels any game 1 pilot cleared', () => {
    const text = game1Save({ levelsDone: ['rustfall-1'] }, { levelsDone: ['rustfall-1', 'rustfall-2', 'frostline-1'] });
    expect(readGame1Save(text)).toEqual({ levelsDone: 3, beatNull: false });
  });

  it('knows when any pilot beat Emperor Null', () => {
    expect(readGame1Save(game1Save(null, { levelsDone: ['rustfall-1'], campaignBeaten: true })).beatNull).toBe(true);
    expect(readGame1Save(game1Save({ levelsDone: ['null-citadel-4'] }, null)).beatNull).toBe(true);
  });
});

describe('keepsakes', () => {
  it('Veteran Teal for flying in game 1, and Null Buster too for beating Null', () => {
    expect(keepsakesFor({ levelsDone: 0, beatNull: false })).toEqual([]);
    expect(keepsakesFor({ levelsDone: 1, beatNull: false })).toEqual([VETERAN_PAINT]);
    expect(keepsakesFor({ levelsDone: 33, beatNull: true })).toEqual([VETERAN_PAINT, NULL_BUSTER_PAINT, CLASSIC_HULL]);
  });

  it('are given once: a second time brings nothing new', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    const ids = [VETERAN_PAINT, NULL_BUSTER_PAINT];
    expect(giveKeepsakes(p, ids).map((paint) => paint.id)).toEqual(ids);
    expect(giveKeepsakes(p, ids)).toEqual([]);
    expect(p.cosmeticsOwned.filter((id) => ids.includes(id))).toEqual(ids);
  });

  it('are looks only: never sold, and at the END of the paint list (save codes number paints by place)', () => {
    const keepsakes = PAINTS.filter((paint) => paint.reward === 'keepsake');
    expect(keepsakes.map((paint) => paint.id)).toEqual([VETERAN_PAINT, NULL_BUSTER_PAINT]);
    expect(PAINTS.slice(-2)).toEqual(keepsakes);
    for (const paint of keepsakes) expect(paint.earn).toBeUndefined();
  });

  it('come back from a game 2 save code', () => {
    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    giveKeepsakes(p, [VETERAN_PAINT, NULL_BUSTER_PAINT]);
    const back = readSaveCode(makeSaveCode(p), 1);
    if (!back.ok) throw new Error(back.reason);
    expect(back.profile.cosmeticsOwned).toEqual(expect.arrayContaining([VETERAN_PAINT, NULL_BUSTER_PAINT]));
  });

  it('have a short happy line for the droid', () => {
    const [veteran, buster] = PAINTS.slice(-2);
    expect(keepsakeLine([veteran])).toBe('A gift from game 1: Veteran Teal paint!');
    expect(keepsakeLine([veteran, buster])).toBe('Gifts from game 1: Veteran Teal and Null Buster paints!');
    const classic = HULLS.find((h) => h.id === CLASSIC_HULL)!;
    expect(keepsakeLine([classic])).toBe('A gift from game 1: your old Rift Runner Classic!');
    expect(wordCount(keepsakeLine([veteran, buster, classic]))).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('bring the old Rift Runner too, which flies exactly like the free Zipwing (looks only!)', () => {
    const classic = HULLS.find((h) => h.id === CLASSIC_HULL)!;
    const zipwing = HULLS.find((h) => h.id === 'hull.zipwing')!;
    for (const stat of ['armor', 'speed', 'hitRadius', 'move'] as const) expect(classic[stat], stat).toBe(zipwing[stat]);

    const p = newProfile(1, 'Bolt', 'hero-1', 'cadet');
    expect(shownInShop(classic, p)).toBe(false); // nobody else even sees it
    giveKeepsakes(p, [CLASSIC_HULL]);
    expect(giveKeepsakes(p, [CLASSIC_HULL])).toEqual([]);
    expect(shownInShop(classic, p)).toBe(true);
    const back = readSaveCode(makeSaveCode(p), 1);
    if (!back.ok) throw new Error(back.reason);
    expect(back.profile.partsOwned).toContain(CLASSIC_HULL);
  });
});

describe('Spark Runners 1 save codes', () => {
  it('are told apart from game 2 codes', () => {
    for (const code of [ROOKIE, FLYER, HERO]) {
      expect(readSaveCode(code, 1)).toEqual({ ok: false, reason: 'game1' });
    }
    const game2 = makeSaveCode(newProfile(1, 'Bolt', 'hero-1', 'cadet'));
    expect(readGame1Code(game2)).toBeNull();
    expect(readGame1Code('ABCD-EFGH')).toBeNull();
  });

  it('bring the pilot, their levels, and whether they beat Null', () => {
    expect(readGame1Code(ROOKIE)).toEqual({ name: 'Bolt', avatar: 'hero-3', difficulty: 'cadet', levelsDone: 0, beatNull: false });
    expect(readGame1Code(FLYER)).toEqual({ name: 'Zip', avatar: 'hero-2', difficulty: 'ace', levelsDone: 3, beatNull: false });
    expect(readGame1Code(HERO)).toEqual({ name: 'Nova', avatar: 'hero-5', difficulty: 'cadet', levelsDone: 33, beatNull: true });
  });

  it('a typo in a game 1 code is still a typo', () => {
    const typo = 'X' + HERO.slice(1);
    expect(readGame1Code(typo)).toBeNull();
    expect(readSaveCode(typo, 1)).toEqual({ ok: false, reason: 'typo' });
  });

  it('make a fresh game 2 pilot with the same name, picture and Cadet/Ace, plus keepsakes', () => {
    const p = pilotFromGame1(readGame1Code(HERO)!, 2);
    expect([p.name, p.avatar, p.difficulty]).toEqual(['Nova', 'hero-5', 'cadet']);
    expect(p.cosmeticsOwned).toEqual(expect.arrayContaining([VETERAN_PAINT, NULL_BUSTER_PAINT]));
    expect(p.campaign.levelsDone).toEqual([]);
    expect(p.scrap).toBe(newProfile(2, 'Nova', 'hero-5', 'cadet').scrap);

    const rookie = pilotFromGame1(readGame1Code(ROOKIE)!, 1);
    expect(rookie.cosmeticsOwned).not.toContain(VETERAN_PAINT);
  });
});
