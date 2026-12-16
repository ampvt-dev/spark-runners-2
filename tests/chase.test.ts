/** Special Delivery: chase the pelican, and the last fight starts easier. */
import { describe, expect, it } from 'vitest';
import { getBoss, getEnemy } from '../src/data/registry';
import { LEVELS } from '../src/data/worlds';
import { Chase, HEAD_START_MOST, runawayId, visitsFrom } from '../src/systems/chase';
import { STAR_CATCHER_STAYS } from '../src/systems/lostStars';

describe('the chase', () => {
  it('gives no head start if you never touch him', () => {
    expect(new Chase(3).headStart).toBe(0);
  });

  it('gives the biggest head start for wearing him out every time', () => {
    const chase = new Chase(2);
    chase.note(runawayId(1), 1);
    expect(chase.headStart).toBeCloseTo(HEAD_START_MOST / 2);
    chase.note(runawayId(2), 1);
    expect(chase.headStart).toBeCloseTo(HEAD_START_MOST);
  });

  it('only ever goes up, and never over the top', () => {
    const chase = new Chase(1);
    chase.note('a', 0.6);
    chase.note('a', 0.2);
    expect(chase.headStart).toBeCloseTo(HEAD_START_MOST * 0.6);
    chase.note('a', 7);
    expect(chase.headStart).toBe(HEAD_START_MOST);
  });

  it('is remembered by a checkpoint', () => {
    const chase = new Chase(3);
    chase.note('a', 0.9);
    expect(new Chase(3, chase.carry).headStart).toBe(chase.headStart);
  });

  it('only sends the visits that are still to come', () => {
    expect(visitsFrom({ chase: { robot: 'x', visits: [10, 50, 90] } }, 50)).toEqual([50, 90]);
    expect(visitsFrom({}, 0)).toEqual([]);
  });
});

describe('the chases in the game', () => {
  const chases = LEVELS.filter((l) => l.chase);
  it('are there', () => expect(chases.length).toBeGreaterThan(0));
  it('have a boss at the end, a robot who runs away, and room for every visit', () => {
    for (const level of chases) {
      expect(getBoss(level.boss!).phases.length).toBeGreaterThan(1);
      expect(getEnemy(level.chase!.robot).runaway).toBe(true);
      expect(getEnemy(level.chase!.robot).sprite).toBe(getBoss(level.boss!).phases[0].sprite);
      const { visits } = level.chase!;
      visits.forEach((at, i) => {
        expect(at + STAR_CATCHER_STAYS, level.id).toBeLessThan(visits[i + 1] ?? level.lengthSecs);
        for (const cp of level.checkpoints) expect(cp > at + STAR_CATCHER_STAYS || cp <= at, `${level.id}: a checkpoint in the middle of visit ${i + 1}`).toBe(true);
      });
    }
  });
});
