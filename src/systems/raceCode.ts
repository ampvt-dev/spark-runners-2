/**
 * GHOST CODES: your best race on one course, squeezed into about 20 letters.
 * Read it out to your brother, your cousin or your grandma. They type it in
 * on their iPad, and race your ghost!
 *
 * What's in one: the course, a made-up callsign like "Turbo Otter" (never a real
 * name), the ship and its paint, and a yes or no for every gate and Conebot.
 * There's no time in it: the game flies the ghost through the course to find
 * out (src/systems/race.ts), so nobody can fib.
 *
 * No Phaser here, so tests/race.test.ts can check it.
 */
import { PAINTS } from '../data/cosmetics';
import { HULLS } from '../data/hulls';
import { RACE_COURSES, type RaceCourse } from '../data/races';
import { isCallsign, type Callsign } from './callsigns';
import { BitReader, BitWriter, bitsOf, checksum, fromLetters, groups, toLetters } from './codeBits';
import { trackOf } from './race';
import { cleanCode } from './saveCode';

/** Changed a course? Then old ghosts don't fit it: make this one bigger. (It goes up to 7.) */
export const COURSE_VERSION = 1;
/** Ghost codes start their checksum here, so a save code is never mistaken for a ghost. */
const GHOST_SEED = 0x1ac;

export interface FriendGhost {
  course: RaceCourse;
  callsign: Callsign;
  hull: string;
  paint: string;
  touched: boolean[];
}

export type GhostCodeResult = { ok: true; ghost: FriendGhost } | { ok: false; reason: 'empty' | 'typo' | 'version' };

export function makeGhostCode(ghost: FriendGhost): string {
  const body = new BitWriter();
  body.write(RACE_COURSES.findIndex((c) => c.id === ghost.course.id), 4);
  body.write(ghost.callsign.adj, 6);
  body.write(ghost.callsign.noun, 6);
  body.write(Math.max(0, HULLS.findIndex((h) => h.id === ghost.hull)), 5);
  body.write(Math.max(0, PAINTS.findIndex((p) => p.id === ghost.paint)), 5);
  trackOf(ghost.course).items.forEach((_, i) => body.write(ghost.touched[i] ? 1 : 0, 1));
  while ((3 + 10 + body.bits.length) % 5 !== 0) body.bits.push(0);
  const all = new BitWriter();
  all.write(COURSE_VERSION, 3);
  all.write(checksum([...bitsOf(COURSE_VERSION, 3), ...body.bits], GHOST_SEED), 10);
  all.bits.push(...body.bits);
  return groups(toLetters(all.bits));
}

export function readGhostCode(code: string): GhostCodeResult {
  const clean = cleanCode(code);
  if (!clean) return { ok: false, reason: 'empty' };
  const bits = fromLetters(clean);
  if (!bits || bits.length < 15) return { ok: false, reason: 'typo' };
  const version = new BitReader(bits).read(3);
  const sum = new BitReader(bits.slice(3)).read(10);
  const body = bits.slice(13);
  if (checksum([...bitsOf(version, 3), ...body], GHOST_SEED) !== sum) return { ok: false, reason: 'typo' };
  const r = new BitReader(body);
  const course = RACE_COURSES[r.read(4)];
  if (version !== COURSE_VERSION || !course) return { ok: false, reason: 'version' }; // from a newer (or much older) game
  const callsign = { adj: r.read(6), noun: r.read(6) };
  const hull = HULLS[r.read(5)]?.id ?? HULLS[0].id;
  const paint = PAINTS[r.read(5)]?.id ?? PAINTS[0].id;
  if (!isCallsign(callsign)) return { ok: false, reason: 'version' };
  return { ok: true, ghost: { course, callsign, hull, paint, touched: trackOf(course).items.map(() => r.read(1) === 1) } };
}

/** How many letters a course's codes have (without the dashes). */
export const ghostCodeLength = (course: RaceCourse) => Math.ceil((3 + 10 + 4 + 6 + 6 + 5 + 5 + trackOf(course).items.length) / 5);
/** The most letters any ghost code has. */
export const GHOST_CODE_MAX = Math.max(...RACE_COURSES.map(ghostCodeLength));
