/**
 * A BOSS RUSH: lots of bosses in one fight, one after another (the Old Gang).
 *
 * rematch() makes ONE boss out of several. Each of its phases is a whole old
 * boss: his picture, his parts and his moves, from one of his own phases. When
 * one is beaten the next flies in from the top (BossPhase.arrives). Doing it as
 * one boss means the health bar and co-op just work.
 *
 * No Phaser here, so tests/bossRush.test.ts can check it.
 */
import type { Boss, BossPhase } from '../data/types';

/** One old friend, back for a rematch. */
export interface Rematch {
  boss: Boss;
  phase: number; // which of his phases he does (0 = his first)
  line: string; // what the droid says when he flies in (12 words or fewer)
}

/** The phases of a boss rush. `armor` is how tough each one is. */
export function rematch(gang: Rematch[], armor: number[]): BossPhase[] {
  return gang.map(({ boss, phase, line }, i) => ({
    ...boss.phases[phase],
    armor: armor[i],
    line,
    shout: undefined,
    hitRadius: boss.hitRadius,
    arrives: boss.name,
  }));
}
