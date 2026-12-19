/**
 * SPARK STATION RULES: which rooms are lit, which one is next, and what the
 * Front Door tells you. (The rooms are in src/data/station.ts.)
 *
 * No Phaser here, so tests/station.test.ts can check every rule.
 */
import { STATION_ROOMS, type StationRoom } from '../data/station';
import type { Boss, Level, StoryScene, World } from '../data/types';
import { isHolidayTime } from './holiday';
import { starLevels, starsHome } from './lostStars';
import type { Profile } from './save';
import { isLevelOpen } from './unlocks';

/** Stars this pilot has brought home. A star you freed in both modes counts once. */
export function starCount(p: Pick<Profile, 'campaign' | 'supernova'>): number {
  return new Set([...starsHome(p.campaign), ...starsHome(p.supernova)]).size;
}

/** Is this room lit, with this many stars home? */
export const isLit = (room: StationRoom, stars: number) => stars >= room.stars;

/** The rooms that are lit, the first to light up first. */
export function litRooms(stars: number): StationRoom[] {
  return byStars().filter((room) => isLit(room, stars));
}

/** The room that lights up next, or null when the whole house is glowing. */
export function nextRoom(stars: number): StationRoom | null {
  return byStars().find((room) => !isLit(room, stars)) ?? null;
}

/** The room that going from `before` to `after` stars just lit up, if any. */
export function roomJustLit(before: number, after: number): StationRoom | null {
  return byStars().filter((room) => !isLit(room, before) && isLit(room, after)).pop() ?? null;
}

/** What `tutorialsSeen` remembers once the droid has said a room's hello. */
export const helloId = (room: StationRoom) => `room-${room.id}`;

/** Lit rooms this pilot hasn't been shown yet (they get a twinkle and a hello). */
export function newRooms(p: Pick<Profile, 'campaign' | 'supernova' | 'tutorialsSeen'>): StationRoom[] {
  return litRooms(starCount(p)).filter((room) => !p.tutorialsSeen.includes(helloId(room)));
}

/** The first level you can play that still has its star in a jar, or null if there isn't one. */
export function nextStarLevel(p: Pick<Profile, 'campaign'>, worlds: World[], levels: Level[]): Level | null {
  const home = starsHome(p.campaign);
  const id = starLevels(worlds, levels).find((level) => !home.includes(level) && isLevelOpen(p.campaign, worlds, level));
  return levels.find((level) => level.id === id) ?? null;
}

/** What the droid says at the Front Door. */
export function doorLine(p: Pick<Profile, 'campaign'>, worlds: World[], levels: Level[]): string {
  const level = nextStarLevel(p, worlds, levels);
  return level ? `There's a star in a jar in ${level.name}!` : 'Every star we can reach is home. Look at it GLOW!';
}

function byStars(): StationRoom[] {
  return [...STATION_ROOMS].sort((a, b) => a.stars - b.stars);
}

// --- The Movie Room, the Radio Booth and the Trophy Room -------------------------------------

/** The story so far, a chapter at a time: only scenes this pilot has seen. */
export function moviesFor(p: Pick<Profile, 'storySeen'>, story: StoryScene[]): { chapter: string; scenes: string[] }[] {
  const reels: { chapter: string; scenes: string[] }[] = [];
  for (const scene of story) {
    if (!p.storySeen.includes(scene.id)) continue;
    const reel = reels.find((r) => r.chapter === scene.chapter);
    if (reel) reel.scenes.push(scene.id);
    else reels.push({ chapter: scene.chapter, scenes: [scene.id] });
  }
  return reels;
}

/** The songs the radio knows: the holiday one in December, the ones you always hear, then each place you've flown and each boss you've beaten. */
export function radioSongs(p: Pick<Profile, 'campaign' | 'supernova'>, levels: Level[], bosses: Pick<Boss, 'id' | 'music'>[], today = new Date()): string[] {
  const done = [...p.campaign.levelsDone, ...p.supernova.levelsDone];
  const flown = levels.filter((l) => done.includes(l.id));
  const fights = flown.filter((l) => l.boss).map((l) => bosses.find((b) => b.id === l.boss)?.music ?? 'boss');
  return [...new Set([...(isHolidayTime(today) ? ['holiday'] : []), 'title', 'hangar', 'map', 'station', ...flown.map((l) => l.music), ...fights])];
}

export interface Trophy {
  name: string;
  got: number;
  of: number;
}

/** What's on the Trophy Room's shelves. */
export function trophies(p: Pick<Profile, 'campaign' | 'supernova'>, worlds: World[], levels: Level[], logs: string[], secrets: string[]): Trophy[] {
  const both = (pick: (mode: Profile['campaign']) => string[] | undefined, real: string[]): number =>
    real.filter((id) => pick(p.campaign)?.includes(id) || pick(p.supernova)?.includes(id)).length;
  const stars = starLevels(worlds, levels);
  const bosses = levels.filter((l) => l.boss).map((l) => l.id);
  const all = levels.map((l) => l.id);
  return [
    { name: 'Lost Stars', got: both((m) => m.lostStars, stars), of: stars.length },
    { name: 'Levels', got: both((m) => m.levelsDone, all), of: all.length },
    { name: 'Bosses', got: both((m) => m.levelsDone, bosses), of: bosses.length },
    { name: 'Secrets', got: both((m) => m.secretsFound, secrets), of: secrets.length },
    { name: "Dot's logs", got: both((m) => m.memoryChips, logs), of: logs.length },
  ];
}
