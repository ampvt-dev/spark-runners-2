/** Every code in design/progress-codes.md still works, and lands where the page says. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { WORLDS } from '../src/data/worlds';
import type { Profile } from '../src/systems/save';
import { readSaveCode } from '../src/systems/saveCode';
import { bookPages, bookTotal } from '../src/systems/stickerBook';
import { endlessOpen } from '../src/systems/endless';
import { energyOf } from '../src/systems/power';
import { openLevels } from '../src/systems/unlocks';

const page = readFileSync(new URL('../design/progress-codes.md', import.meta.url), 'utf8');
/** Each pilot's name and code, from the table's rows. */
const codes: Record<string, string> = {};
for (const row of page.split('\n').filter((line) => line.startsWith('| **'))) {
  const name = row.match(/\*\*(\w+)\*\*/)![1];
  codes[name] = [...row.matchAll(/`([^`]+)`/g)].map((m) => m[1]).join('-');
}

function pilot(name: string): Profile {
  const result = readSaveCode(codes[name], 1);
  if (!result.ok) throw new Error(`${name}: ${result.reason}`);
  return result.profile;
}
/** The levels that are open but not cleared yet. */
const toDo = (progress: Profile['campaign']) => openLevels(progress, WORLDS).filter((id) => !progress.levelsDone.includes(id));

describe('the progress codes page', () => {
  it('has twelve pilots, and every code is theirs', () => {
    expect(Object.keys(codes)).toHaveLength(12);
    for (const name of Object.keys(codes)) expect(pilot(name).name).toBe(name);
  });

  it('gives nobody a ship that runs out of energy', () => {
    for (const name of Object.keys(codes)) expect(energyOf(pilot(name).loadout).color, name).not.toBe('red');
  });

  it.each([
    ['Bog', 'glowshroom-1'],
    ['Ember', 'emberforge-1'],
    ['Comet', 'carnival-1'],
    ['Cloud', 'cloudtop-1'],
    ['Geode', 'geode-1'],
    ['Lantern', 'ark-1'],
    ['Finale', 'ark-4'],
  ])('%s has exactly one level to play next: %s', (name, level) => {
    expect(toDo(pilot(name).campaign)).toEqual([level]);
  });

  it('opens the Dark Drawer, Midnight, the Snooze and Endless', () => {
    expect(toDo(pilot('Drawer').campaign)).toContain('darkdrawer-1');
    expect(toDo(pilot('Midnight').supernova)).toEqual(['rustfall-1']);
    expect(toDo(pilot('Snooze').supernova)).toEqual(['dawn-1']);
    expect(endlessOpen(pilot('Snooze'))).toBe(false);
    expect(endlessOpen(pilot('Sunrise'))).toBe(true);
  });

  it('Everything has a full Sticker Book', () => {
    const { got, of } = bookTotal(bookPages(pilot('Everything')));
    expect(got).toBe(of);
  });
});
