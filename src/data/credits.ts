/**
 * THE CREDITS: what rolls up the screen after the campaign's last scene.
 * (The screen itself is src/scenes/CreditsScene.ts.)
 *
 * The list is built from the game's own data, so it stays right when worlds
 * and bosses change: every world on the trail up to the final level, and every
 * boss you beat on the way, "rebuilt as good as new".
 *
 * {pilot}, {droid} and {mentor} are swapped for their names by the screen.
 * No Phaser here, so the tests can check it.
 */
import type { Boss, Level, World } from './types';

/** How a credits line looks: a big title, a heading, a name, a small note, or the sparkly hint. */
export type CreditStyle = 'title' | 'head' | 'name' | 'note' | 'sparkle';

export interface CreditLine {
  text: string;
  style: CreditStyle;
}

const head = (text: string): CreditLine => ({ text, style: 'head' });
const name = (text: string): CreditLine => ({ text, style: 'name' });
const note = (text: string): CreditLine => ({ text, style: 'note' });

/** The hint at the very end: Midnight is waiting. */
export const SPARKLY_HINT = 'Psst! Did anybody remember to wake up the SUN?';

/**
 * The whole credits roll, top to bottom.
 *   worlds:     the worlds in trail order (WORLDS)
 *   levels:     every level (LEVELS), to find the bosses
 *   bosses:     every boss (BOSSES), for their names
 *   finalLevel: the last level of the campaign (FINAL_LEVEL)
 */
export function creditsRoll(worlds: World[], levels: Level[], bosses: Boss[], finalLevel: string): CreditLine[] {
  // The trail up to (and including) the final level
  const trail = worlds.flatMap((w) => w.levels);
  const end = trail.indexOf(finalLevel);
  const played = end >= 0 ? trail.slice(0, end + 1) : trail;

  // The worlds you flew through, in order
  const worldNames = worlds.filter((w) => w.levels.some((id) => played.includes(id))).map((w) => w.name);

  // Every boss on the way, in the order you met them (the last one is thanked by name above)
  const finalBoss = levels.find((l) => l.id === finalLevel)?.boss;
  const bossNames: string[] = [];
  for (const id of played) {
    const level = levels.find((l) => l.id === id);
    const boss = bosses.find((b) => b.id === level?.boss);
    if (!boss || boss.id === finalBoss) continue;
    if (boss.phases[0].arrives) continue; // a boss rush: we know them all already
    if (!bossNames.includes(boss.name)) bossNames.push(boss.name);
  }

  return [
    { text: 'The End', style: 'title' },
    note('Night night, {pilot}. Thanks for playing!'),
    head('Starring'),
    name('{pilot}, who never stopped looking'),
    name('{droid}, only a BIT scared of the dark'),
    name('{mentor}, who had something in his eye'),
    name('NUL-1, who said sorry (91 times)'),
    name('Vega Vroom, who was probably first'),
    head('Introducing'),
    name('Dot, as Countess Candela'),
    name('Lefty, as the sock'),
    head('Lights switched back on'),
    ...worldNames.map(name),
    head('Robots rebuilt as good as new'),
    ...bossNames.map(name),
    note('No robots were harmed. Just rearranged.'),
    head('Music'),
    name('Static, on the crackly radio'),
    name('Dot, humming'),
    head('Special thanks'),
    name('Nine hundred jars, now holding jam'),
    name('The Magpie Bots, for the biscuits'),
    name('Everybody who ever left a light on'),
    head('And starring YOU'),
    note('You lit up the whole sky. Sleep tight!'),
    { text: SPARKLY_HINT, style: 'sparkle' },
  ];
}
