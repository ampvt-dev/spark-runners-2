/**
 * THE NIGHT RUN: a level where the only light is yours, and it slowly fades.
 *
 *  - You start with a full lamp, and it runs down a little every second.
 *  - Light a lantern: lots more light. Grab a Spark shard: a bit more.
 *  - Your headlight gets shorter as the lamp runs down, but it never goes out.
 *    Nothing bad happens at zero. It's just very cosy.
 *  - At the end your lamp pays scrap: the more light you brought, the more.
 *
 * No Phaser here, so tests/nightRun.test.ts can check every rule.
 */
export const NIGHT_RUN = {
  full: 100, // a full lamp
  drainPerSec: 2.4, // how fast it runs down
  lantern: 24, // a lantern fills it this much
  shard: 5, // and a Spark shard this much
  dimmest: 0.45, // an empty lamp still shines this far (a share of the usual headlight)
  lowAt: 0.3, // below this the droid has something to say
  bonus: 320, // scrap for a full lamp at the end (before difficulty)
  smallestBonus: 60, // it always pays at least this much
};

export class NightLamp {
  light = NIGHT_RUN.full;

  /** From 0 (empty) to 1 (full). */
  get share(): number {
    return this.light / NIGHT_RUN.full;
  }

  /** How far the headlight shines now, next to the usual (1). */
  get reach(): number {
    return NIGHT_RUN.dimmest + (1 - NIGHT_RUN.dimmest) * this.share;
  }

  /** Time passes. Returns true at the moment the lamp gets low. */
  tick(dt: number): boolean {
    const before = this.share;
    this.light = Math.max(0, this.light - NIGHT_RUN.drainPerSec * dt);
    return before >= NIGHT_RUN.lowAt && this.share < NIGHT_RUN.lowAt;
  }

  /** You lit a lantern, or grabbed a Spark shard. */
  topUp(from: 'lantern' | 'shard'): void {
    this.light = Math.min(NIGHT_RUN.full, this.light + NIGHT_RUN[from]);
  }

  /** The scrap at the end, before difficulty. */
  get bonus(): number {
    return Math.round(Math.max(NIGHT_RUN.smallestBonus, NIGHT_RUN.bonus * this.share));
  }
}
