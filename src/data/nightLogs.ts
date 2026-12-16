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
  log(3, 'glowshroom-3', 64, 90, 'The New Lamp', [
    { who: 'dot', text: 'night log three. there is a new lamp on the shelf.' },
    { who: 'dot', text: 'it has nine colors and plays a song. i have one color.' },
    { who: 'dot', mood: 'happy', text: 'it is very bright. i said hello. it said beep.' },
    { who: 'droid', text: 'I have one color too. It is called "mostly rust".' },
    { who: 'pilot', text: 'One good color is plenty, Dot.' },
  ]),
  log(4, 'glowshroom-4', 60, 690, 'The Tidy-Up Robot', [
    { who: 'dot', text: 'night log four. the tidy-up robot came today.' },
    { who: 'dot', mood: 'worried', text: 'it said OLD THINGS GO IN THE BOX. but i am six.' },
    { who: 'dot', text: 'the sock is in the box too. he calls it an adventure.' },
    { who: 'droid', mood: 'worried', text: 'Where does the box go? {pilot}? WHERE DOES THE BOX GO?' },
    { who: 'mentor', mood: 'worried', text: 'Let me find my hanky. For the dust. In my eye.' },
  ]),
  log(5, 'emberforge-2', 72, 690, 'Away', [
    { who: 'dot', text: 'night log five. the box went on a truck. then a rocket.' },
    { who: 'dot', mood: 'worried', text: 'then they opened the door. i think this is AWAY.' },
    { who: 'dot', text: 'it is very dark here. i can only see the sock.' },
    { who: 'dot', mood: 'happy', text: 'so i glowed. the sock says thank you.' },
    { who: 'droid', mood: 'worried', text: 'I am not crying. I have oil in my lenses.' },
  ]),
  log(6, 'emberforge-4', 64, 90, 'The First Light', [
    { who: 'dot', text: 'night log six. a glow-bug came by. it was lost too.' },
    { who: 'dot', text: 'it got sleepy. i said stay. it is warmer with two.' },
    { who: 'dot', mood: 'happy', text: 'i put it in a jar so it could not blow away.' },
    { who: 'dot', text: 'now there are two lights. two is better than one.' },
    { who: 'dot', mood: 'happy', text: 'i wonder how good THREE would be.' },
    { who: 'droid', text: 'Three is very good. Four is a party.' },
  ]),
  log(7, 'carnival-2', 74, 90, 'Forty-One Lights', [
    { who: 'dot', text: 'night log seven. i have forty-one lights now.' },
    { who: 'dot', mood: 'happy', text: 'a torch, some fairy lights, a very old bicycle lamp.' },
    { who: 'dot', text: 'everybody who gets thrown away comes to my corner.' },
    { who: 'dot', mood: 'worried', text: 'it is still dark at the edges. i think i need more.' },
    { who: 'droid', text: 'Forty-one! That is more friends than I have teeth.' },
    { who: 'pilot', text: 'You have no teeth.' },
  ]),
  log(8, 'carnival-4', 44, 690, 'The Magpies', [
    { who: 'dot', text: 'night log eight. some bird robots crashed in my corner.' },
    { who: 'dot', mood: 'happy', text: 'i gave them a lamp and a biscuit. now they follow me.' },
    { who: 'dot', text: 'they say: SHINY THING, YOU ARE THE BOSS. am i?' },
    { who: 'dot', mood: 'happy', text: 'i asked for one more light. they brought me SIX.' },
    { who: 'mentor', mood: 'worried', text: 'Uh oh. I think I can see where this is going.' },
    { who: 'droid', text: 'I would also do anything for a biscuit.' },
  ]),
  log(9, 'cloudtop-1', 81, 700, 'The Ship', [
    { who: 'dot', text: 'night log nine. the magpies built me a ship!' },
    { who: 'dot', mood: 'happy', text: 'it is made of lanterns and prams and one piano.' },
    { who: 'dot', text: 'now i can go and find more lights. the big ones.' },
    { who: 'dot', mood: 'worried', text: 'it is ever so big for just me.' },
    { who: 'pilot', text: 'A ship made of lanterns... I think I have seen that ship.' },
    { who: 'droid', mood: 'worried', text: 'I was hoping you would not say that.' },
  ]),
  log(10, 'cloudtop-4', 46, 80, 'The Grand Dress', [
    { who: 'dot', text: 'night log ten. i had a very good idea.' },
    { who: 'dot', mood: 'happy', text: 'i made a dress out of chandeliers. i am SO TALL.' },
    { who: 'dot', text: 'now the dark will be scared of ME.' },
    { who: 'dot', mood: 'worried', text: 'i practiced a big voice too. ha ha. HA HA. like that.' },
    { who: 'mentor', mood: 'worried', text: 'Oh, {pilot}. Oh dear.' },
    { who: 'droid', text: 'I know somebody who laughs like that.' },
  ]),
  log(11, 'geode-1', 81, 700, 'The New Name', [
    { who: 'dot', text: 'night log eleven. dot is a very small name.' },
    { who: 'dot', text: 'so i found a big one on a posh chocolate box.' },
    { who: 'dot', mood: 'happy', text: 'it is COUNTESS CANDELA. i say it in the big voice.' },
    { who: 'dot', mood: 'worried', text: 'nobody calls me dot any more. that is good. i think.' },
    { who: 'droid', mood: 'panic', text: 'DOT IS... SHE IS... {pilot}! IT IS HER!' },
    { who: 'mentor', mood: 'worried', text: 'I know. I worked it out at the dress.' },
  ]),
  log(12, 'geode-4', 72, 80, 'The Thing I Forgot', [
    { who: 'dot', text: 'night log twelve. i have more lights than i can count.' },
    { who: 'dot', mood: 'worried', text: 'but i woke up and i forgot something. something important.' },
    { who: 'dot', text: 'i used to glow FOR somebody. who was it for?' },
    { who: 'dot', mood: 'worried', text: 'if i get every light there is, maybe i will remember.' },
    { who: 'pilot', text: "I know her. I don't know how. But I know her." },
    { who: 'droid', text: 'Then let us go and remind her. I will bring biscuits.' },
  ]),
  log(13, 'ark-1', 84, 80, 'The Small Person', [
    { who: 'dot', text: 'night log thirteen. the magpies found a picture.' },
    { who: 'dot', text: 'it is a shelf. there is a bear. there is a sock.' },
    { who: 'dot', mood: 'happy', text: 'there is a small person, fast asleep. their mouth is open.' },
    { who: 'dot', mood: 'worried', text: 'i was glowing for THEM. i remember now. i miss them.' },
    { who: 'droid', text: 'A small person with a wide open mouth. Like YOU, {pilot}.' },
    { who: 'pilot', text: "I don't sleep with my mouth open." },
    { who: 'droid', text: 'You do. I have recordings.' },
  ]),
  log(14, 'ark-4', 72, 690, 'Nine Hundred and One', [
    { who: 'dot', text: 'night log fourteen. i have nine hundred jars.' },
    { who: 'dot', mood: 'worried', text: 'it is very bright here. so why do i feel dark?' },
    { who: 'dot', text: 'the stars keep looking out of the window.' },
    { who: 'dot', mood: 'worried', text: 'i think they might have small persons too.' },
    { who: 'dot', text: 'somebody is at the door. i will do the big voice.' },
    { who: 'droid', mood: 'worried', text: 'That somebody is US. It is us at the door!' },
  ]),
  log(15, 'darkdrawer-2', 80, 80, 'Somebody Else Is in Here', [
    { who: 'dot', text: 'night log fifteen. i found this page behind the buttons.' },
    { who: 'dot', mood: 'happy', text: 'today i met a big soft person with enormous feet.' },
    { who: 'dot', text: 'he does not talk. he only sneezes.' },
    { who: 'dot', text: 'i told him about bear. he said he would look for him.' },
    { who: 'dot', mood: 'happy', text: 'well. he sneezed. i think it meant yes.' },
    { who: 'droid', text: 'It DID mean yes! I speak a little Sneeze.' },
  ]),
  log(16, 'dawn-2', 80, 690, 'Night Night', [
    { who: 'dot', text: 'night log sixteen. this is the last page.' },
    { who: 'dot', text: 'i always get switched off before the morning.' },
    { who: 'dot', mood: 'worried', text: 'so i do not know how a night ends. not really.' },
    { who: 'dot', mood: 'happy', text: 'i think somebody opens a door. and it is lighter.' },
    { who: 'dot', mood: 'happy', text: 'and they say: there you are. night night.' },
    { who: 'droid', mood: 'worried', text: 'I need a minute. My eye has got a drip in it.' },
  ]),
];

/** The pages hidden in one level. */
export function logsInLevel(levelId: string): NightLog[] {
  return NIGHT_LOGS.filter((l) => l.levelId === levelId);
}
