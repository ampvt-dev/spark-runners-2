/**
 * RULES: what the leaderboard accepts, checked very strictly.
 *
 * A score message must be exactly this, and nothing else:
 *
 *   { "board": 0, "adj": 3, "noun": 17, "score": 12345 }
 *
 *  - board: 0 is Endless, 1 to 7 are the Spark Runs courses (races)
 *  - adj and noun: whole numbers that point at a word in each list (words.ts)
 *  - score: a whole number from 1 up to MAX_SCORE. (Boards are always "most
 *    points first", so a race sends 1,000,000 take away its time in
 *    hundredths of a second: the quicker the race, the higher the score.)
 *  - no other fields at all (no names, no notes, nothing)
 *  - small (a real one is about 50 letters long)
 *
 * Anything else is turned away. No Cloudflare code here, so the tests can
 * check every rule.
 */
import { isWordPair } from './words';

/** The highest score the game can make (the same as MAX_SCORE in the game's src/systems/endless.ts). */
export const MAX_SCORE = 999_999;

/** Endless, and the seven race courses. (A new course goes at the END of the game's list: add one here.) */
export const BOARDS = 8;

/** The most rows anyone can ask for at once (the game asks for 20). */
export const MAX_TOP = 20;

/** The biggest score message we read, in bytes. A real one is about 50. */
export const MAX_BODY_BYTES = 200;

/** A checked score: four whole numbers. */
export interface Submission {
  board: number;
  adj: number;
  noun: number;
  score: number;
}

/** What went wrong with a message, for the reply. (The words are for grown-ups testing; the game just sees "not ok".) */
export type Problem = 'too-big' | 'not-json' | 'wrong-fields' | 'bad-board' | 'bad-words' | 'bad-score';

const FIELDS = ['board', 'adj', 'noun', 'score'];

/** Reads a score message. Answers the checked score, or what was wrong with it. */
export function readSubmission(text: string): Submission | Problem {
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return 'too-big';
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return 'not-json';
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return 'wrong-fields';
  const keys = Object.keys(raw).sort();
  if (keys.length !== FIELDS.length || !FIELDS.every((f) => keys.includes(f))) return 'wrong-fields';
  const { board, adj, noun, score } = raw as Record<string, unknown>;
  if (!isBoard(board)) return 'bad-board';
  if (!isWordPair(adj, noun)) return 'bad-words';
  if (!isScore(score)) return 'bad-score';
  return { board, adj: adj as number, noun: noun as number, score };
}

/** True for a board we have: 0 (Endless) to 7 (the last race). */
export function isBoard(board: unknown): board is number {
  return typeof board === 'number' && Number.isInteger(board) && board >= 0 && board < BOARDS;
}

/** Which board ?board=N means: 0 (Endless) if it's missing, or null if there's no such board. */
export function boardOf(param: string | null): number | null {
  if (param === null) return 0;
  return /^\d$/.test(param) && isBoard(Number(param)) ? Number(param) : null;
}

/** True for a score we keep: a whole number from 1 up to MAX_SCORE. */
export function isScore(score: unknown): score is number {
  return typeof score === 'number' && Number.isInteger(score) && score >= 1 && score <= MAX_SCORE;
}

/** How many rows to send back for ?top=N: 1 to MAX_TOP, and MAX_TOP if it's missing or odd. */
export function topCount(param: string | null): number {
  if (param === null || !/^\d{1,3}$/.test(param)) return MAX_TOP;
  const n = Number(param);
  return Math.min(MAX_TOP, Math.max(1, n));
}

/** Today's date in UTC, like "2026-12-06" (the only date we keep). */
export function dayOf(now: Date): string {
  return now.toISOString().slice(0, 10);
}
