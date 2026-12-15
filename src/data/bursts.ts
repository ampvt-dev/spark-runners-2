/**
 * SPARK BURSTS: what happens when the Spark meter is full and you tap SPARK.
 *
 * Every pilot starts with Nova. The others are presents from the story: clear
 * the level in `unlock` and the new Burst is yours for good. Pick which one
 * your ship uses in the Workshop (src/scenes/Workshop.ts).
 *
 * How they work is in src/systems/bursts.ts, and how they look is in
 * src/game/SparkBursts.ts.
 *
 * New Bursts go at the END of the list (save codes number them by their place).
 */
import type { UnlockRule } from './types';

export type BurstId = 'nova' | 'time-freeze' | 'mega-beam' | 'magnet-storm' | 'lantern-dome';

export interface SparkBurst {
  id: BurstId;
  name: string; // "Time Freeze"
  blurb: string; // what it does, 12 words or fewer
  icon: string;
  secs: number; // how long it lasts (0 = all at once)
  color: number;
  sound: string;
  unlock: UnlockRule;
}

export const BURSTS: SparkBurst[] = [
  {
    id: 'nova',
    name: 'Nova',
    blurb: 'KABOOM! Clears every bullet and blasts every robot.',
    icon: 'icon-btn-spark',
    secs: 0,
    color: 0xffd277,
    sound: 'sfx-spark-burst',
    unlock: { kind: 'start' },
  },
  {
    id: 'time-freeze',
    name: 'Time Freeze',
    blurb: 'Everything stops for 3 seconds. Except you!',
    icon: 'icon-burst-time-freeze',
    secs: 3,
    color: 0x9fe8ff,
    sound: 'sfx-burst-freeze',
    unlock: { kind: 'level', level: 'rustfall-1' },
  },
  {
    id: 'mega-beam',
    name: 'Mega Beam',
    blurb: 'A giant laser straight up. Point it at something grumpy.',
    icon: 'icon-burst-mega-beam',
    secs: 2.5,
    color: 0x43edff,
    sound: 'sfx-burst-beam',
    unlock: { kind: 'level', level: 'emberforge-4' },
  },
  {
    id: 'magnet-storm',
    name: 'Magnet Storm',
    blurb: 'Pulls in all the scrap and eats every bullet nearby.',
    icon: 'icon-burst-magnet-storm',
    secs: 4,
    color: 0xff9f5a,
    sound: 'sfx-burst-storm',
    unlock: { kind: 'level', level: 'rustfall-3' },
  },
  {
    id: 'lantern-dome',
    name: 'Lantern Dome',
    blurb: 'A cozy bubble of light. Nothing gets in, not even moths.',
    icon: 'icon-burst-lantern-dome',
    secs: 5,
    color: 0xffe9a8,
    sound: 'sfx-burst-dome',
    unlock: { kind: 'level', level: 'glowshroom-1' },
  },
];

export const STARTER_BURST: BurstId = 'nova';

/** The Burst with this id (Nova, if a save from another version names one we don't know). */
export function getBurst(id: string): SparkBurst {
  return BURSTS.find((b) => b.id === id) ?? BURSTS[0];
}
