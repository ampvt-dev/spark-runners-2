/** The Sticker Book: every page is real, and it fills up as you play. */
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { LEVELS } from '../src/data/worlds';
import { EVOLVE_ROBOTS, countRobots, evolve } from '../src/systems/evolution';
import { newProfile } from '../src/systems/save';
import { bookPages, bookTotal, isStuck, splitPages } from '../src/systems/stickerBook';

const pilot = () => newProfile(1, 'Bolt', 'hero-1', 'cadet');

describe('the Sticker Book', () => {
  it('has a real picture, a short name and a short "how" for every sticker', () => {
    const keys = new Set(ASSETS.map((a) => a.key));
    for (const page of bookPages(pilot())) {
      expect(page.stickers.length, page.title).toBeGreaterThan(0);
      for (const s of page.stickers) {
        if (s.paint === undefined) expect(keys.has(s.art!), `${page.title}: ${s.name} ${s.art}`).toBe(true);
        expect(s.how.split(' ').length, s.how).toBeLessThanOrEqual(12);
        expect(s.need, s.name).toBeGreaterThan(0);
      }
    }
  });

  it('is empty for a new pilot, and hides who the bosses are', () => {
    const pages = bookPages(pilot());
    expect(bookTotal(pages).got).toBe(0);
    for (const boss of pages.find((p) => p.title === 'Bosses')!.stickers) expect(boss.name).toBe('???');
  });

  it('fills up as you play', () => {
    const p = pilot();
    const bossLevel = LEVELS.find((l) => l.boss)!;
    p.campaign.levelsDone.push(bossLevel.id);
    p.loadout.noseLevel = 11;
    countRobots(p, EVOLVE_ROBOTS + 20);
    const cannons = () => bookPages(p).find((page) => page.title === 'Evolved Nose Cannons')!.stickers[0];
    expect(isStuck(cannons())).toBe(false); // ready, but you have to press the button
    evolve(p);
    expect(isStuck(cannons())).toBe(true);
    expect(cannons().name).toBe('Rivet Royale');
    expect(bookPages(p).find((page) => page.title === 'Bosses')!.stickers[0].name).not.toBe('???');
    expect(bookTotal(bookPages(p)).got).toBe(2);
  });

  it('splits a long page without losing a sticker', () => {
    const pages = bookPages(pilot());
    const split = splitPages(pages, 12);
    for (const page of split) expect(page.stickers.length).toBeLessThanOrEqual(12);
    expect(bookTotal(split)).toEqual(bookTotal(pages));
  });
});
