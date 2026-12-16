/**
 * GALAXY MAP RULES: which worlds you can visit, how far you've got in each,
 * and where things sit on the maps.
 *
 *  - A world is open once its first level is open (clear the last level of
 *    one world and the next world opens; see src/systems/unlocks.ts).
 *  - Worlds you can't reach yet show as "???". A hidden world (the Junk
 *    Dimension) stays "???" until you've found enough secrets.
 *  - Each world shows its levels cleared, secrets left and Night-Light Logs found.
 */
import type { Level, World } from '../data/types';
import type { Progress } from './save';
import { isLevelOpen } from './unlocks';

export interface Spot {
  x: number;
  y: number;
}

export interface WorldStats {
  done: number; // trail levels cleared
  total: number; // trail levels
  secretsLeft: number; // secrets in this world not found yet
  logsFound: number;
  logsTotal: number;
}

/** Things with an id that live in a level (like Night-Light Logs). */
interface InLevel {
  id: string;
  levelId: string;
}

export function isWorldOpen(progress: Progress, worlds: World[], world: World): boolean {
  return world.levels.length > 0 && isLevelOpen(progress, worlds, world.levels[0]);
}

/** Every level in a world: the trail first, then the secret ones. */
export function worldLevelIds(world: World): string[] {
  return [...world.levels, ...(world.secretLevels ?? [])];
}

export function worldStats(progress: Progress, world: World, levels: Level[], chips: InLevel[]): WorldStats {
  const ids = worldLevelIds(world);
  const secrets = levels.filter((l) => ids.includes(l.id)).flatMap((l) => l.secrets ?? []);
  const logsHere = chips.filter((c) => ids.includes(c.levelId));
  return {
    done: world.levels.filter((id) => progress.levelsDone.includes(id)).length,
    total: world.levels.length,
    secretsLeft: secrets.filter((s) => !progress.secretsFound.includes(s.id)).length,
    logsFound: logsHere.filter((c) => progress.memoryChips.includes(c.id)).length,
    logsTotal: logsHere.length,
  };
}

/**
 * The world to show first: the one with your checkpoint, or else the newest
 * open world that still has a level to clear, or else the last open one.
 * (A hidden world like the Dark Drawer is a side trip: it's only shown
 * first if your checkpoint is there.)
 */
export function currentWorld(progress: Progress, worlds: World[]): World {
  const checkpoint = progress.checkpoint?.level;
  const withCheckpoint = checkpoint ? worlds.find((w) => worldLevelIds(w).includes(checkpoint)) : undefined;
  if (withCheckpoint) return withCheckpoint;
  const open = worlds.filter((w) => !w.hidden && isWorldOpen(progress, worlds, w));
  const unfinished = open.filter((w) => w.levels.some((id) => !progress.levelsDone.includes(id)));
  return unfinished[unfinished.length - 1] ?? open[open.length - 1] ?? worlds[0];
}

/**
 * Where `count` level nodes sit on a world's map: a trail zig-zagging up the
 * screen from the bottom left. Fits up to about 7 nodes.
 */
export function trailSpots(count: number, top = 230, bottom = 680, left = 210, right = 540): Spot[] {
  if (count <= 0) return [];
  if (count === 1) return [{ x: (left + right) / 2, y: (top + bottom) / 2 }];
  const step = (bottom - top) / (count - 1);
  return Array.from({ length: count }, (_, i) => ({
    x: i % 2 === 0 ? left : right,
    y: Math.round(bottom - i * step),
  }));
}

/**
 * Where a world's levels sit on its map. Most worlds have a FORK (pick a
 * path!), so the map is a diamond: the first level at the bottom, the two
 * paths side by side, and the boss at the top. No fork? A plain zig-zag.
 */
export function mapSpots(world: World, top = 230, bottom = 650): Spot[] {
  const fork = world.fork;
  if (!fork || world.levels.length !== 4) return trailSpots(world.levels.length, top, bottom);
  const middle = Math.round((top + bottom) / 2);
  return world.levels.map((id) => {
    if (id === fork.paths[0]) return { x: 196, y: middle };
    if (id === fork.paths[1]) return { x: 572, y: middle };
    return { x: 384, y: id === fork.then ? top : bottom };
  });
}

/** The dotted lines between a world's levels: which place in the list joins to which. */
export function mapLinks(world: World): [number, number][] {
  const at = (id: string) => world.levels.indexOf(id);
  const links: [number, number][] = [];
  for (let i = 1; i < world.levels.length; i++) {
    const fork = world.fork;
    const id = world.levels[i];
    if (fork?.paths.includes(id)) links.push([at(fork.after), i]);
    else if (fork?.then === id) links.push([at(fork.paths[0]), i], [at(fork.paths[1]), i]);
    else links.push([i - 1, i]);
  }
  return links;
}

/** Where a secret level sits on a map with a fork: out at the same side, a bit lower down. */
export function forkSecretSpot(source: Spot, screenW: number): Spot {
  return { x: source.x < screenW / 2 ? 100 : screenW - 100, y: source.y + 165 };
}

/**
 * Where a secret level sits: beside the level whose secret opens it, out
 * toward the side of the screen with more room.
 */
export function secretSpot(source: Spot, screenW: number): Spot {
  const goRight = source.x < screenW / 2;
  return { x: goRight ? screenW - 110 : 110, y: source.y + 70 };
}

/** How big a planet is on the galaxy map (from its middle to its edge). */
export const PLANET_R = 58;

/**
 * Where each world sits on the galaxy map: rows of three, from the bottom up.
 * The path goes along the rows like a snake: left to right, then right to
 * left, then left to right again. Each planet has room for its name and stats
 * below it.
 */
export function galaxySpots(count: number, screenW: number, top = 320, bottom = 790): Spot[] {
  const lanes = [0.17, 0.5, 0.83];
  const rows = Math.ceil(count / lanes.length);
  const step = rows > 1 ? (bottom - top) / (rows - 1) : 0;
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const row = Math.floor(i / lanes.length);
    const along = i % lanes.length;
    const lane = row % 2 === 0 ? along : lanes.length - 1 - along; // every other row goes back the other way
    return { x: Math.round(screenW * lanes[lane]), y: Math.round(rows > 1 ? bottom - row * step : (top + bottom) / 2) };
  });
}

/**
 * A point on the flight path between two planets (t = 0 at the first, 1 at the
 * second). Along a row it's a straight line. Up to the next row it swings out
 * to the edge of the screen, round the writing under the planet.
 */
export function pathPoint(a: Spot, b: Spot, t: number, screenW: number): Spot {
  const y = a.y + (b.y - a.y) * t;
  if (a.x !== b.x) return { x: a.x + (b.x - a.x) * t, y };
  const edge = a.x < screenW / 2 ? 16 : screenW - 16;
  return { x: a.x + (edge - a.x) * 4 * t * (1 - t), y }; // furthest out in the middle
}

/** The worlds in the order the map draws them: the flight path first, then the hidden worlds (which aren't on it). */
export function mapOrder(worlds: World[]): World[] {
  return [...worlds.filter((w) => !w.hidden), ...worlds.filter((w) => w.hidden)];
}
