/** The Lantern Ark: the Countess claps the lights off, and lanterns get them back on. */
import { describe, expect, it } from 'vitest';
import { LEVELS } from '../src/data/worlds';
import { Blackouts, CLAP_BONUS, FADE_SECS, LONGEST_BLACKOUT, gloomy } from '../src/systems/blackout';
import { DARKEST } from '../src/systems/light';

/** Plays time forward in little steps, and lists the news. */
function play(b: Blackouts, from: number, to: number): string[] {
  const news: string[] = [];
  for (let t = from; t < to; t += 0.05) {
    const n = b.update(0.05, t);
    if (n) news.push(`${n} ${t.toFixed(0)}`);
  }
  return news;
}

describe('CLAP CLAP', () => {
  it('switches the lights off, and then back on when the time is up', () => {
    const b = new Blackouts([{ at: 10, secs: 6 }]);
    expect(play(b, 0, 30)).toEqual(['off 10', 'on 16']);
    expect(b.off).toBe(false);
    expect(b.gloom).toBe(0);
  });

  it('fades, so it is never a sudden shock', () => {
    const b = new Blackouts([{ at: 0, secs: 6 }]);
    b.update(FADE_SECS / 2, 0);
    expect(b.gloom).toBeCloseTo(0.5);
    b.update(FADE_SECS, 1);
    expect(b.gloom).toBe(1);
  });

  it('ends straight away when you light a lantern', () => {
    const b = new Blackouts([{ at: 5, secs: 8 }]);
    expect(b.lanternLit()).toBe(false); // the lights are on: nothing to beat
    play(b, 0, 7);
    expect(b.lanternLit()).toBe(true);
    expect(b.lanternLit()).toBe(false); // (it only pays once)
    expect(play(b, 7, 20)).toEqual([]);
    expect(CLAP_BONUS).toBeGreaterThan(0);
  });

  it('skips the ones before a checkpoint', () => {
    expect(play(new Blackouts([{ at: 5, secs: 3 }, { at: 40, secs: 3 }], 30), 30, 60)).toEqual(['off 40', 'on 43']);
  });

  it('never gets darker than the darkest night there is', () => {
    expect(gloomy(0.4, 1)).toBe(DARKEST);
    expect(gloomy(0.4, 0)).toBe(0.4);
    expect(gloomy(0.4, 0.5)).toBeLessThan(DARKEST);
    expect(new Blackouts([{ at: 0, secs: 99 }]).update(0.1, 0)).toBe('off');
    expect(LONGEST_BLACKOUT).toBeLessThanOrEqual(10);
  });
});

describe('the claps in the game', () => {
  for (const level of LEVELS.filter((l) => l.blackouts)) {
    it(`${level.id}: there is a lantern to light every time, and a rest in between`, () => {
      const lanterns = (level.ground ?? []).filter((s) => s.target.endsWith('-lantern')).map((s) => s.at);
      level.blackouts!.forEach(({ at, secs }, i) => {
        // One that's on the screen when the lights go, or comes along soon after
        expect(lanterns.some((l) => l >= at - 6 && l <= at + secs / 2), `clap at ${at}`).toBe(true);
        expect(secs).toBeLessThanOrEqual(LONGEST_BLACKOUT);
        if (i > 0) expect(at - level.blackouts![i - 1].at, `clap at ${at}`).toBeGreaterThanOrEqual(15);
        if (level.boss) expect(at + secs).toBeLessThan(level.lengthSecs);
      });
    });
  }
});
