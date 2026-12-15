/** THE STREAK METER (src/systems/streak.ts): fills while nothing hits you. */
import { describe, expect, it } from 'vitest';
import { FILL_SECS, STREAK_EXTRA, STREAK_PER_CLOSE_CALL, StreakMeter, streakScrap } from '../src/systems/streak';

describe('the Streak meter', () => {
  it('fills in FILL_SECS seconds, and says so just once', () => {
    const m = new StreakMeter();
    let filled = 0;
    for (let i = 0; i < FILL_SECS * 60 + 60; i++) if (m.tick(1 / 60)) filled++;
    expect(m.full).toBe(true);
    expect(filled).toBe(1);
  });

  it('close calls fill it faster', () => {
    const m = new StreakMeter();
    m.closeCall();
    expect(m.fill).toBeCloseTo(STREAK_PER_CLOSE_CALL);
    m.fill = 1 - STREAK_PER_CLOSE_CALL / 2;
    expect(m.closeCall()).toBe(true);
    expect(m.fill).toBe(1);
  });

  it('any hit empties it, and it tells you if a full one was lost', () => {
    const m = new StreakMeter();
    m.tick(5);
    expect(m.hit()).toBe(false);
    expect(m.fill).toBe(0);
    m.tick(FILL_SECS);
    expect(m.hit()).toBe(true);
    expect(m.full).toBe(false);
  });

  it('pays extra scrap only while it’s full', () => {
    const m = new StreakMeter();
    expect(m.extra(20)).toBe(0);
    m.tick(FILL_SECS);
    expect(m.extra(20)).toBe(20 * STREAK_EXTRA);
  });

  it('pays in whole scrap', () => {
    expect(streakScrap(7.9)).toBe(7);
    expect(streakScrap(0)).toBe(0);
  });
});
