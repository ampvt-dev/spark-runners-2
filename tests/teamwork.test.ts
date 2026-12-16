// Co-op tricks: Mega Bursts, waking up a friend, and emote stickers.
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { EMOTES } from '../src/data/emotes';
import { novaDamage } from '../src/systems/bursts';
import { REBOOT_SECS, trusted } from '../src/systems/coop';
import { BUBBLE_SECS, EMOTE_REST, EmoteRest, MEGA_WINDOW, TeamBurst, WAKE_REACH, bubbleSpot, canWake, emoteFrom, megaDamage } from '../src/systems/teamwork';

describe('a Mega Burst', () => {
  it('happens when two pilots burst close together', () => {
    const team = new TeamBurst();
    expect(team.burst(0, 10)).toBeNull();
    expect(team.burst(2, 10 + MEGA_WINDOW - 0.1)).toEqual([0, 2]);
  });

  it("doesn't happen if the friend is too slow", () => {
    const team = new TeamBurst();
    team.burst(0, 10);
    expect(team.waiting(11)).toBe(0);
    expect(team.burst(1, 10 + MEGA_WINDOW + 0.1)).toBeNull();
    expect(team.burst(0, 13)).toEqual([1, 0]); // but now the slow one is waiting
  });

  it('needs two different pilots, and each Burst only counts once', () => {
    const team = new TeamBurst();
    team.burst(1, 5);
    expect(team.burst(1, 6)).toBeNull();
    expect(team.burst(3, 6.5)).toEqual([1, 3]);
    expect(team.burst(0, 6.6)).toBeNull(); // a third pilot starts a new pair
    expect(team.burst(2, 6.7)).toEqual([0, 2]);
  });

  it('hits harder than a Nova, once both halves are in', () => {
    expect(megaDamage(40) * 2).toBeGreaterThan(novaDamage(40));
  });
});

describe('waking up a friend', () => {
  it('works when you fly over their bubble, once it has blown up', () => {
    const bubble = { x: 300, y: 500 };
    expect(canWake({ x: 300 + WAKE_REACH - 1, y: 500 }, bubble, 2)).toBe(true);
    expect(canWake({ x: 300 + WAKE_REACH + 1, y: 500 }, bubble, 2)).toBe(false);
    expect(canWake(bubble, bubble, BUBBLE_SECS / 2)).toBe(false);
  });

  it('is worth it: the bubble is ready long before the ship wakes up by itself', () => {
    expect(BUBBLE_SECS).toBeLessThan(REBOOT_SECS / 4);
  });

  it('keeps the bubble where a friend can reach it', () => {
    const box = { minX: 40, maxX: 728, minY: 60, maxY: 800 };
    expect(bubbleSpot({ x: 400, y: 600 }, box)).toEqual({ x: 400, y: 600 });
    const high = bubbleSpot({ x: -20, y: 0 }, box);
    expect(high.x).toBe(40);
    expect(high.y).toBeGreaterThan(200); // not right up where the robots come in
    expect(bubbleSpot({ x: 400, y: 999 }, box).y).toBe(800);
  });

  it('is something any pilot may do', () => {
    expect(trusted('wake', 2)).toBe(true);
    expect(trusted('emote', 3)).toBe(true);
  });
});

describe('emote stickers', () => {
  it('are a short fixed list, so nobody can say anything unkind', () => {
    expect(EMOTES.map((e) => e.words)).toEqual(['Nice!', 'Help!', 'Ha ha!', 'Thank you!', 'Follow me!', 'HONK!']);
  });

  it('ignore a number that is not on the list', () => {
    expect(emoteFrom(0)).toBe(EMOTES[0]);
    for (const odd of [-1, EMOTES.length, 1.5, NaN, '0', null, undefined, {}]) expect(emoteFrom(odd)).toBeNull();
  });

  it('have a picture and a sound each', () => {
    const keys = new Set(ASSETS.map((a) => a.key));
    for (const e of EMOTES) {
      expect(keys.has(e.icon), e.icon).toBe(true);
      expect(keys.has(e.sound), e.sound).toBe(true);
    }
  });

  it("can't be sent too fast", () => {
    const rest = new EmoteRest();
    expect(rest.ready(0)).toBe(true);
    expect(rest.ready(EMOTE_REST - 0.1)).toBe(false);
    expect(rest.ready(EMOTE_REST + 0.1)).toBe(true);
  });
});
