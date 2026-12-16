/**
 * THE STORY, CHAPTER 6: the Geode Mines.
 *
 * The darkest world. The droid is scared, and says so, and that helps. The pilot
 * remembers having a night-light once. And it turns out Countess Candela wasn't
 * born grand: the bottom of this mine is where she started, all on her own in the
 * dark, with one sock. (We don't quite say who she is. The player might know.)
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After Going
 * Down the trail splits, so the Mine Cart and Echo Cavern must make sense in either
 * order, or if you skip one.
 */
import type { StoryScene } from '../../types';

const CH6 = 'Chapter 6: Geode Mines';

export const GEODE_STORY: StoryScene[] = [
  // --- Geode 1: Going Down ----------------------------------------------------------------
  {
    id: 'geode-1-before',
    chapter: CH6,
    title: 'Going Down',
    place: 'geode',
    lines: [
      { who: 'droid', mood: 'worried', text: 'It is very dark. I am scared. I said it out loud.' },
      { who: 'mentor', mood: 'happy', text: 'Good. Scary things get smaller when you say them.' },
      { who: 'droid', text: 'I am SCARED of the DARK. Oh! It did get smaller.' },
      { who: 'pilot', text: 'I had a night-light once. When I was little.' },
      { who: 'droid', text: 'What was its name?' },
      { who: 'pilot', text: "I can't remember. It was round. It was very kind." },
      { who: 'mentor', text: 'Hide behind the crystals. Nothing can shoot through them.' },
    ],
  },
  {
    id: 'geode-1-after',
    chapter: CH6,
    title: 'Upside Down',
    place: 'geode',
    lines: [
      { who: 'vega', mood: 'worried', text: 'Beep. My map is upside down. Or I am.' },
      { who: 'pilot', text: "It's you. You're upside down." },
      { who: 'vega', mood: 'happy', text: 'That explains my hair! Beep beep!' },
      { who: 'mentor', text: 'Left: the old mine railway. Right: a cave that talks back.' },
      { who: 'droid', text: 'I would like the middle, please. With a blanket.' },
      { who: 'mentor', text: 'There is no middle.' },
    ],
  },

  // --- Geode 2: the Mine Cart -------------------------------------------------------------
  {
    id: 'geode-2-before',
    chapter: CH6,
    title: 'The Mine Cart',
    place: 'geode',
    lines: [
      { who: 'mentor', text: 'These rails go all the way to the bottom. Fast.' },
      { who: 'droid', text: 'Where are the brakes?' },
      { who: 'mentor', text: 'Good question.' },
      { who: 'droid', mood: 'panic', text: 'That is not an ANSWER!' },
      { who: 'mentor', text: 'Steer for the gaps. And watch out for the 3:15.' },
      { who: 'droid', text: 'But it is ten to seven.' },
      { who: 'mentor', text: "Exactly. He's very late." },
    ],
  },
  {
    id: 'geode-2-after',
    chapter: CH6,
    title: 'On Time',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'We beat a TRAIN! In a CART! Again! AGAIN!' },
      { who: 'pilot', text: 'You screamed the whole way down.' },
      { who: 'droid', text: 'That was singing.' },
      { who: 'mentor', text: "He's always late because nobody ever waits for him." },
      { who: 'pilot', text: "Then we'll wait for him. What time is it?" },
      { who: 'droid', mood: 'happy', text: 'He is ON TIME! He is so happy that he is leaking!' },
    ],
  },

  // --- Geode 3: Echo Cavern ---------------------------------------------------------------
  {
    id: 'geode-3-before',
    chapter: CH6,
    title: 'Echo Cavern',
    place: 'geode',
    lines: [
      { who: 'droid', text: 'HELLO!' },
      { who: 'droid', mood: 'panic', text: 'Somebody said hello back! WHO IS THAT?' },
      { who: 'pilot', text: "It's an echo. It's you." },
      { who: 'droid', mood: 'happy', text: 'I sound WONDERFUL.' },
      { who: 'mentor', text: "It's the darkest cave there is. So light every lamp you see." },
    ],
  },
  {
    id: 'geode-3-after',
    chapter: CH6,
    title: 'An Old Echo',
    place: 'hangar',
    lines: [
      { who: 'droid', text: 'At the end, the echo said something I did not say.' },
      { who: 'pilot', text: 'What did it say?' },
      { who: 'droid', mood: 'worried', text: 'It said: night night, small person. Sleep tight.' },
      { who: 'mentor', mood: 'worried', text: 'Echoes last a long time down here. Years and years.' },
      { who: 'pilot', text: 'I know that voice. I just know I do.' },
      { who: 'droid', text: 'I said HELLO four hundred times. You will hear that forever.' },
    ],
  },

  // --- Geode 4: the Big Digger ------------------------------------------------------------
  {
    id: 'geode-4-before',
    chapter: CH6,
    title: 'The Big Digger',
    place: 'geode',
    music: 'den',
    lines: [
      { who: 'candela', mood: 'worried', text: 'GO BACK UP, LITTLE PILOT. IT IS DARK DOWN THERE.' },
      { who: 'pilot', text: 'Then what are you doing here?' },
      { who: 'candela', text: 'THIS IS WHERE I STARTED. I CAME BACK FOR MY THINGS.' },
      { who: 'droid', mood: 'worried', text: 'She lived HERE? In the DARK? All by herself?' },
      { who: 'mentor', text: "Mind the Digger. He can't see a thing without his glasses." },
      { who: 'droid', text: 'Where are his glasses?' },
      { who: 'mentor', text: 'On his head.' },
    ],
  },
  {
    id: 'geode-4-after',
    chapter: CH6,
    title: 'The Bottom of the Dark',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Digger found his glasses! He says sorry to EVERYBODY!' },
      { who: 'candela', mood: 'worried', text: 'YOU LIT UP MY DARK CORNER. IT LOOKS SO SMALL.' },
      { who: 'pilot', text: 'Were you down here all alone?' },
      { who: 'candela', text: 'I HAD A SOCK.' },
      { who: 'candela', mood: 'worried', text: 'I MUST GO. ONE MORE BIG LIGHT, THEN NO MORE DARK. EVER.' },
      { who: 'droid', mood: 'worried', text: 'I was scared OF her. Now I am scared FOR her.' },
      { who: 'mentor', text: "Then we'd better go and get her, {pilot}." },
    ],
    ending: 'End of Chapter 6\nNext stop: the Lantern Ark!',
  },

  // --- Secret: the Sock Seam --------------------------------------------------------------
  {
    id: 'geode-socks-before',
    chapter: CH6,
    title: 'Secret: The Sock Seam',
    place: 'geode',
    lines: [
      { who: 'mentor', mood: 'happy', text: 'So THIS is where all the odd socks go.' },
      { who: 'droid', text: 'They are in the ROCK. It is a sock MINE.' },
      { who: 'sock', mood: 'happy', text: "Evening! I'm Lefty. Mind the toes." },
      { who: 'pilot', text: "You're a talking sock!" },
      { who: 'sock', text: "You're a talking person!" },
      { who: 'droid', text: 'He has got you there.' },
    ],
  },
  {
    id: 'geode-socks-after',
    chapter: CH6,
    title: 'Lefty',
    place: 'geode',
    music: 'title',
    lines: [
      { who: 'sock', mood: 'happy', text: "You lit the lamps! My old friend Dot would've loved that." },
      { who: 'pilot', text: 'You know Dot? From the night logs?' },
      { who: 'sock', mood: 'worried', text: 'She glowed for me every night. Then she got very busy.' },
      { who: 'sock', text: 'If you see her, tell her I saved her spot.' },
      { who: 'droid', mood: 'worried', text: 'Where is her spot, Mister Lefty?' },
      { who: 'sock', mood: 'happy', text: 'Right here, next to me. Same as on the shelf.' },
      { who: 'pilot', text: "We'll tell her. I promise." },
    ],
  },
];
