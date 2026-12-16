/**
 * THE CHASE (Special Delivery): a boss who won't stand still.
 *
 * Postmaster Pelican flies past a few times on his way through the level. You
 * can't scrap him yet, but every hit counts: the more you tire him out, the more
 * armor is already gone when he turns round to fight at the end.
 *
 *  - Wear him right out on a visit and he drops a PARCEL and flees.
 *  - If you never touch him, the fight is just a normal fight. Nothing to lose!
 *
 * No Phaser here, so tests/chase.test.ts can check every rule.
 */
import type { Level } from '../data/types';

/** Chasing perfectly takes this much off the boss's first phase. */
export const HEAD_START_MOST = 0.5;

/** Each visit's robot id, so every iPad means the same one. */
export const runawayId = (visit: number) => `chase${visit}`;

/** The visits still to come, if you start (or start again) at `startAt`. */
export function visitsFrom(level: Pick<Level, 'chase'>, startAt: number): number[] {
  return (level.chase?.visits ?? []).filter((at) => at >= startAt);
}

export class Chase {
  /** How worn out he got on each visit, 0 to 1. */
  readonly tired = new Map<string, number>();

  constructor(
    private visits: number,
    carried: Record<string, number> = {},
  ) {
    for (const [id, share] of Object.entries(carried)) this.tired.set(id, share);
  }

  /** Writes down how tired he is on this visit. He never gets his puff back. */
  note(id: string, share: number): void {
    const now = Math.min(1, Math.max(0, share));
    this.tired.set(id, Math.max(now, this.tired.get(id) ?? 0));
  }

  /** The share of the boss's first phase that's gone before the fight even starts. */
  get headStart(): number {
    if (this.visits <= 0) return 0;
    const total = [...this.tired.values()].reduce((sum, share) => sum + share, 0);
    return HEAD_START_MOST * Math.min(1, total / this.visits);
  }

  /** For a checkpoint: what to remember. */
  get carry(): Record<string, number> {
    return Object.fromEntries(this.tired);
  }
}
