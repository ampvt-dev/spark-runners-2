/**
 * NIGHT-LIGHT LOGS: Dot's bedtime diary, hidden in levels, one page at a time.
 *
 * Dot is a very small night-light robot. Her pages tell how a kind little
 * lamp got left behind in the dark... and who Countess Candela really is.
 *
 * A page floats down at a set time in its level (`at` seconds in, `x` across
 * the screen, usually somewhere you have to go out of your way for). Grab it
 * and it's yours for good. Read the ones you've found from the galaxy map (Logs).
 *
 * Same rules as the story (src/data/story.ts): 12 words or fewer a line, a
 * joke on every page. Dot is so little that she's the one robot who doesn't
 * shout: she talks in small letters, because it's bedtime.
 *
 * Save codes remember pages by their place in this list, so new ones only
 * ever go at the END. (The save calls the list `memoryChips`, from game 1.)
 */
import type { StoryScene } from './types';

export interface NightLog {
  id: string; // also the id of its story scene, e.g. 'log-1'
  levelId: string; // the level it's hidden in
  at: number; // seconds into the level when it floats in
  x: number; // where across the screen (0 = left edge, 768 = right edge)
  scene: StoryScene; // what plays when you read it
}

const CHAPTER = 'Night-Light Log';

/** Builds a page. Its scene is played over the hangar picture. */
function log(n: number, levelId: string, at: number, x: number, title: string, lines: StoryScene['lines']): NightLog {
  const id = `log-${n}`;
  return { id, levelId, at, x, scene: { id, chapter: `${CHAPTER} ${n}`, title, place: 'hangar', lines } };
}

export const NIGHT_LOGS: NightLog[] = [
  log(1, 'rustfall-2', 104, 90, 'The Bedroom Shelf', [
    { who: 'dot', text: 'night log one. my name is dot. i am a night-light.' },
    { who: 'dot', mood: 'happy', text: 'i live on a shelf, next to a bear and a sock.' },
    { who: 'dot', mood: 'happy', text: 'my job is glowing until somebody small falls asleep.' },
    { who: 'droid', mood: 'happy', text: 'Aww. She is a very tiny lamp with a very big job.' },
    { who: 'pilot', text: "Why is a night-light's diary out here in space?" },
  ]),
  log(2, 'rustfall-4', 40, 690, 'The Thing Under the Bed', [
    { who: 'dot', mood: 'worried', text: 'night log two. there is a THING under the bed.' },
    { who: 'dot', text: 'the small person was scared. so i glowed extra hard.' },
    { who: 'dot', mood: 'happy', text: 'it was a sock. we laughed until we got hiccups.' },
    { who: 'droid', mood: 'worried', text: 'What if the sock is ALSO scared of things under beds?' },
    { who: 'mentor', mood: 'happy', text: 'Good lamp, that one. Scary things are mostly socks.' },
  ]),
];

/** The pages hidden in one level. */
export function logsInLevel(levelId: string): NightLog[] {
  return NIGHT_LOGS.filter((l) => l.levelId === levelId);
}
