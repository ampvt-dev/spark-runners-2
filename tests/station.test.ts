/** The Spark Station: rooms light up as Lost Stars come home. */
import { describe, expect, it } from 'vitest';
import { SNACK_JOKES, STATION_ROOMS } from '../src/data/station';
import { BOSSES, LEVELS, STORY, WORLDS } from '../src/data/worlds';
import { newProfile } from '../src/systems/save';
import { doorLine, helloId, isLit, litRooms, moviesFor, newRooms, nextRoom, nextStarLevel, radioSongs, roomJustLit, starCount, trophies } from '../src/systems/station';

const pilot = () => newProfile(1, 'Test', 'a', 'cadet');
const words = (text: string) => text.split(/\s+/).length;

describe('the rooms', () => {
  it('are ten, each lit by its own number of stars, and the front door is always lit', () => {
    expect(STATION_ROOMS).toHaveLength(10);
    expect(new Set(STATION_ROOMS.map((r) => r.id)).size).toBe(10);
    expect(new Set(STATION_ROOMS.map((r) => r.stars)).size).toBe(10);
    expect(litRooms(0).map((r) => r.id)).toEqual(['door']);
  });

  it('all do something different', () => {
    expect(new Set(STATION_ROOMS.map((r) => r.does)).size).toBe(10);
  });

  it('keep their words short enough for a kid', () => {
    for (const room of STATION_ROOMS) {
      expect(words(room.hello), room.id).toBeLessThanOrEqual(12);
      expect(room.button.length, room.id).toBeLessThanOrEqual(10);
    }
    for (const joke of SNACK_JOKES) {
      expect(words(joke), joke).toBeLessThanOrEqual(12);
      expect(joke, 'robots talk in CAPITALS').toBe(joke.toUpperCase());
    }
  });
});

describe('lighting up', () => {
  it('goes room by room, and says which is next', () => {
    expect(nextRoom(0)?.id).toBe('workshop');
    expect(roomJustLit(0, 1)?.id).toBe('workshop');
    expect(roomJustLit(2, 3)).toBeNull();
    expect(nextRoom(99)).toBeNull();
    for (const room of STATION_ROOMS) expect(isLit(room, 99)).toBe(true);
  });

  it('counts a star once, even if you freed it in both modes', () => {
    const p = pilot();
    p.campaign.lostStars = ['rustfall-1', 'rustfall-2'];
    p.supernova.lostStars = ['rustfall-1'];
    expect(starCount(p)).toBe(2);
  });

  it('shows each new room once', () => {
    const p = pilot();
    p.campaign.lostStars = ['rustfall-1'];
    expect(newRooms(p).map((r) => r.id)).toEqual(['door', 'workshop']);
    p.tutorialsSeen.push(helloId(newRooms(p)[0]));
    expect(newRooms(p).map((r) => r.id)).toEqual(['workshop']);
  });
});

describe('the front door', () => {
  it('points at a star you can reach', () => {
    const p = pilot();
    expect(nextStarLevel(p, WORLDS, LEVELS)?.id).toBe('rustfall-1');
    p.campaign.lostStars = ['rustfall-1'];
    expect(nextStarLevel(p, WORLDS, LEVELS)).toBeNull(); // the next level isn't open yet
    expect(doorLine(p, WORLDS, LEVELS)).toContain('GLOW');
    p.campaign.levelsDone = ['rustfall-1'];
    expect(nextStarLevel(p, WORLDS, LEVELS)?.id).toBe('rustfall-2');
    expect(doorLine(p, WORLDS, LEVELS)).toContain(LEVELS.find((l) => l.id === 'rustfall-2')!.name);
  });

  it('keeps every possible line short', () => {
    for (const level of LEVELS) expect(words(`There's a star in a jar in ${level.name}!`)).toBeLessThanOrEqual(12);
  });
});

describe('what the rooms do', () => {
  it('the Movie Room only shows what you have seen, a chapter at a time', () => {
    const p = pilot();
    expect(moviesFor(p, STORY)).toEqual([]);
    const [first, second] = STORY.filter((scene) => scene.chapter.startsWith('Chapter 2'));
    p.storySeen = [second.id, first.id]; // whichever order you saw them in, they play in story order
    expect(moviesFor(p, STORY)).toEqual([{ chapter: first.chapter, scenes: [first.id, second.id] }]);
  });

  it('the radio learns the songs of the places you have flown', () => {
    const p = pilot();
    const june = new Date(2026, 5, 1); // (December has a song of its own: see holiday.test.ts)
    expect(radioSongs(p, LEVELS, BOSSES, june)).toEqual(['title', 'hangar', 'map', 'station']);
    p.campaign.levelsDone = ['rustfall-1', 'rustfall-2'];
    const songs = radioSongs(p, LEVELS, BOSSES);
    expect(songs).toContain(LEVELS[0].music);
    expect(songs).not.toContain('mini');
    expect(new Set(songs).size).toBe(songs.length);
    p.campaign.levelsDone.push('rustfall-3'); // the Magnet Crane's level
    expect(radioSongs(p, LEVELS, BOSSES)).toContain('mini');
  });

  it('the Trophy Room counts each thing once, and never more than there are', () => {
    const p = pilot();
    p.campaign.levelsDone = ['rustfall-4', 'not-a-level'];
    p.supernova.levelsDone = ['rustfall-4'];
    const shelf = trophies(p, WORLDS, LEVELS, ['log-1'], ['a-secret']);
    expect(shelf.find((t) => t.name === 'Levels')?.got).toBe(1);
    expect(shelf.find((t) => t.name === 'Bosses')?.got).toBe(1);
    for (const t of shelf) expect(t.of, t.name).toBeGreaterThan(0);
  });
});
