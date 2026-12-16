/** The Night Run: our own lamp runs down, and lanterns and Spark shards fill it up. */
import { describe, expect, it } from 'vitest';
import { LEVELS, SCENERY } from '../src/data/worlds';
import { NIGHT_RUN, NightLamp } from '../src/systems/nightRun';

describe('the lamp', () => {
  it('starts full, and slowly runs down', () => {
    const lamp = new NightLamp();
    expect(lamp.share).toBe(1);
    expect(lamp.reach).toBe(1);
    lamp.tick(10);
    expect(lamp.light).toBeCloseTo(NIGHT_RUN.full - 10 * NIGHT_RUN.drainPerSec);
  });

  it('never goes right out, however long you wait', () => {
    const lamp = new NightLamp();
    lamp.tick(9999);
    expect(lamp.light).toBe(0);
    expect(lamp.reach).toBe(NIGHT_RUN.dimmest);
    expect(NIGHT_RUN.dimmest).toBeGreaterThan(0.35); // you can always see what's just ahead
  });

  it('is filled up by lanterns, and a bit by Spark shards', () => {
    const lamp = new NightLamp();
    lamp.tick(30);
    const low = lamp.light;
    lamp.topUp('shard');
    expect(lamp.light).toBe(low + NIGHT_RUN.shard);
    lamp.topUp('lantern');
    expect(lamp.light).toBe(low + NIGHT_RUN.shard + NIGHT_RUN.lantern);
    for (let i = 0; i < 9; i++) lamp.topUp('lantern');
    expect(lamp.light).toBe(NIGHT_RUN.full); // never more than full
  });

  it('warns you once as it gets low', () => {
    const lamp = new NightLamp();
    const warnings = Array.from({ length: 600 }, () => lamp.tick(0.1)).filter(Boolean);
    expect(warnings).toHaveLength(1);
  });

  it('pays more scrap the more light you bring home, and always something', () => {
    const [bright, empty] = [new NightLamp(), new NightLamp()];
    empty.tick(9999);
    expect(bright.bonus).toBe(NIGHT_RUN.bonus);
    expect(empty.bonus).toBe(NIGHT_RUN.smallestBonus);
  });
});

describe('the Night Run in the game', () => {
  const runs = LEVELS.filter((l) => l.nightRun);
  it('is somewhere in the story', () => expect(runs.length).toBeGreaterThan(0));
  for (const level of runs) {
    it(`${level.id}: is dark, and has enough lanterns to keep the lamp bright`, () => {
      expect(SCENERY[level.scenery].night!.dark).toBeGreaterThan(0.55);
      const lanterns = level.ground!.filter((s) => s.target.endsWith('-lantern')).map((s) => s.at);
      const lamp = new NightLamp();
      let dimmest = 1;
      for (let t = 0; t < level.lengthSecs; t += 0.5) {
        lamp.tick(0.5);
        if (lanterns.some((at) => at + 2 >= t && at + 2 < t + 0.5)) lamp.topUp('lantern'); // light each one 2 seconds after it shows up
        dimmest = Math.min(dimmest, lamp.share);
      }
      expect(dimmest).toBeGreaterThan(0.5); // light them all and you never get near the dark
      expect(lamp.share).toBeLessThan(1);
    });
  }
});
