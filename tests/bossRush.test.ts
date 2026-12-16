/** The Old Gang: lots of bosses in one fight. And the gentle phase at the very end of the story. */
import { describe, expect, it } from 'vitest';
import { getBoss } from '../src/data/registry';
import { BOSSES, LEVELS } from '../src/data/worlds';
import { rematch } from '../src/systems/bossRush';
import { bossFor } from '../src/systems/elites';
import { splitArmor } from '../src/systems/bossParts';

describe('a boss rush', () => {
  const gang = getBoss('ark-old-gang');

  it('is made of old bosses: their pictures, their moves, and how big they are', () => {
    const clawdius = getBoss('rustfall-clawdius');
    const [phase] = rematch([{ boss: clawdius, phase: 1, line: 'Hello again!' }], [99]);
    expect(phase.arrives).toBe('Clawdius');
    expect(phase.sprite).toBe(clawdius.phases[1].sprite);
    expect(phase.attacks).toBe(clawdius.phases[1].attacks);
    expect(phase.hitRadius).toBe(clawdius.hitRadius);
    expect([phase.armor, phase.line]).toEqual([99, 'Hello again!']);
  });

  it('has the boss of every world before it, in order, each a bit tougher', () => {
    const before = LEVELS.filter((l) => l.boss && !l.miniBoss && l.world !== 'ark' && l.id.endsWith('-4')).map((l) => getBoss(l.boss!).name);
    expect(gang.phases.map((p) => p.arrives)).toEqual(before);
    expect(gang.name).toBe(before[0]);
    for (let i = 1; i < gang.phases.length; i++) expect(gang.phases[i].armor).toBeGreaterThan(gang.phases[i - 1].armor);
  });

  it('does not get an extra phase at Midnight: six is plenty', () => {
    expect(bossFor(gang, true)).toBe(gang);
  });
});

describe('a gentle phase', () => {
  const gentle = BOSSES.flatMap((b) => b.phases.map((p, i) => ({ b, p, i }))).filter(({ p }) => p.gentle);
  it('is only ever the last one, and it is just lamps to light', () => {
    expect(gentle.length).toBeGreaterThan(0);
    for (const { b, p, i } of gentle) {
      expect(i, b.id).toBe(b.phases.length - 1);
      expect(p.parts!.every((part) => part.stub && !part.weakPoint && !part.attack), b.id).toBe(true);
      expect(p.parts!.reduce((sum, part) => sum + part.share, 0)).toBeCloseTo(1);
      expect(splitArmor(p.armor, p.parts!).parts.every((armor) => armor > 0)).toBe(true);
      for (const a of p.attacks) if ('bulletSpeed' in a) expect(a.bulletSpeed).toBeLessThanOrEqual(140); // only shivering
    }
  });

  it('still comes last at Midnight, after the extra phase', () => {
    for (const { b } of gentle) {
      const fight = bossFor(b, true);
      expect(fight.phases).toHaveLength(b.phases.length + 1);
      expect(fight.phases.at(-1)!.gentle).toBe(true);
      expect(fight.phases.at(-2)!.gentle).toBeUndefined();
      expect(fight.phases.at(-2)!.glow).toBeDefined();
    }
  });

  it('keeps every line short', () => {
    for (const { p } of gentle) expect(p.line.split(' ').length).toBeLessThanOrEqual(12);
  });
});
