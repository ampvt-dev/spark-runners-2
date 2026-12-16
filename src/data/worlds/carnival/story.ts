/**
 * THE STORY, CHAPTER 4: Carnival Comet.
 *
 * The fair's ten thousand bulbs are being unscrewed, one by one. This is where
 * we find out that Countess Candela once KNEW somebody small. (A night-light
 * can't go to a fair. But somebody came home and told her all about it.)
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After Step
 * Right Up the trail splits, so the Star Parade and the Bumper Derby must make
 * sense in either order, or if you skip one.
 */
import type { StoryScene } from '../../types';

const CH4 = 'Chapter 4: Carnival Comet';

export const CARNIVAL_STORY: StoryScene[] = [
  // --- Carnival 1: Step Right Up ----------------------------------------------------------
  {
    id: 'carnival-1-before',
    chapter: CH4,
    title: 'Step Right Up',
    place: 'carnival',
    lines: [
      { who: 'droid', mood: 'happy', text: 'A FAIR! On a COMET! I want to go on everything!' },
      { who: 'mentor', text: 'Ten thousand bulbs. Or it was. Robots are unscrewing them.' },
      { who: 'pilot', text: 'Who unscrews a fair?' },
      { who: 'mentor', text: 'Watch the bumper cars. They bounce. Bounce them at the others!' },
      { who: 'droid', mood: 'happy', text: 'I have trained for this my whole life.' },
    ],
  },
  {
    id: 'carnival-1-after',
    chapter: CH4,
    title: 'Two Tickets',
    place: 'carnival',
    lines: [
      { who: 'vega', mood: 'happy', text: 'Beep beep! I won a coconut! I do not know how!' },
      { who: 'pilot', text: 'Hi, Vega. Which way are the stars?' },
      { who: 'vega', text: 'Parade on the left! Bumper Derby on the right! Pick one!' },
      { who: 'mentor', text: 'The littlest star is in that parade. She could use a friend.' },
      { who: 'vega', mood: 'happy', text: 'And the Derby has a REALLY big wheel! Beep beep!' },
      { who: 'droid', mood: 'worried', text: 'She left her coconut in charge of her ship.' },
    ],
  },

  // --- Carnival 2: the Star Parade --------------------------------------------------------
  {
    id: 'carnival-2-before',
    chapter: CH4,
    title: 'The Star Parade',
    place: 'carnival',
    lines: [
      { who: 'mentor', text: 'That little star is Twinkle. She leads the parade.' },
      { who: 'droid', mood: 'worried', text: 'She is the size of a biscuit!' },
      { who: 'mentor', text: 'The robots want her light. Keep their shots off her.' },
      { who: 'pilot', text: 'What if she gets tired?' },
      { who: 'mentor', mood: 'happy', text: "Then she'll have a nap. Stars are very good at naps." },
    ],
  },
  {
    id: 'carnival-2-after',
    chapter: CH4,
    title: 'Best Parade Ever',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Twinkle waved at me! I waved back! We are best friends!' },
      { who: 'pilot', text: 'The whole street was dark, and everybody came anyway.' },
      { who: 'mentor', text: "You don't need ten thousand bulbs. One good one will do." },
      { who: 'droid', text: 'I have written that down. On my arm.' },
    ],
  },

  // --- Carnival 3: the Bumper Derby -------------------------------------------------------
  {
    id: 'carnival-3-before',
    chapter: CH4,
    title: 'The Bumper Derby',
    place: 'carnival',
    lines: [
      { who: 'droid', mood: 'happy', text: 'BUMPER CARS! Everything here goes boing!' },
      { who: 'mentor', text: 'Line them up, then bump. Think of it as bowling.' },
      { who: 'pilot', text: "What's that big round thing at the end?" },
      { who: 'mentor', mood: 'worried', text: "That's Big Wheely. He hates it when people push in." },
    ],
  },
  {
    id: 'carnival-3-after',
    chapter: CH4,
    title: 'Please Exit to Your Left',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'worried', text: 'The room is still going round.' },
      { who: 'pilot', text: "We landed ten minutes ago." },
      { who: 'mentor', text: 'Big Wheely says he only wanted somebody to ride him.' },
      { who: 'droid', mood: 'happy', text: 'I rode him! Four times! That is why the room is round!' },
    ],
  },

  // --- Carnival 4: the Big Top ------------------------------------------------------------
  {
    id: 'carnival-4-before',
    chapter: CH4,
    title: 'The Big Top',
    place: 'carnival',
    music: 'den',
    lines: [
      { who: 'mentor', text: 'Last tent. Every bulb they took is in there.' },
      { who: 'droid', mood: 'happy', text: 'And a present! A giant one! With a handle on it!' },
      { who: 'pilot', text: "Don't turn the handle." },
      { who: 'droid', mood: 'worried', text: 'I have turned the handle.' },
      { who: 'mentor', mood: 'worried', text: "That's Razzle Dazzle. He does NOT do quiet." },
    ],
  },
  {
    id: 'carnival-4-after',
    chapter: CH4,
    title: 'A Coconut',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Ten thousand bulbs, all back! I can see my own feet!' },
      { who: 'candela', text: 'YOU LIT THE FAIR. ALL OF IT. I... SAW IT FROM HERE.' },
      { who: 'candela', mood: 'happy', text: 'SOMEBODY ONCE WON ME A COCONUT AT A FAIR.' },
      { who: 'pilot', text: 'Who did?' },
      { who: 'candela', mood: 'worried', text: 'SOMEBODY SMALL. IT WAS A LONG TIME AGO. NEVER MIND.' },
      { who: 'candela', mood: 'happy', text: 'TO THE CLOUDTOPS! THOSE LIGHTHOUSES ARE FAR TOO BRIGHT! HA HA!' },
      { who: 'droid', text: 'She sounded like she had oil in her lenses.' },
      { who: 'mentor', text: 'Hmm. Hang on to that coconut, {pilot}.' },
    ],
    ending: 'End of Chapter 4\nNext stop: Cloudtop Isles!',
  },

  // --- Secret: the Hall of Mirrors --------------------------------------------------------
  {
    id: 'carnival-mirrors-before',
    chapter: CH4,
    title: 'Secret: The Hall of Mirrors',
    place: 'carnival',
    lines: [
      { who: 'droid', mood: 'panic', text: '{pilot}! There is ANOTHER me! And he is UPSIDE DOWN!' },
      { who: 'pilot', text: "It's a mirror." },
      { who: 'droid', mood: 'worried', text: 'Then why is everything going backwards?' },
      { who: 'mentor', mood: 'happy', text: '?ti t\'nsi, yllis tib a s\'tI' },
      { who: 'droid', mood: 'panic', text: 'THE MIRROR GOT THE MECHANIC!' },
    ],
  },
  {
    id: 'carnival-mirrors-after',
    chapter: CH4,
    title: 'Very Good Looking',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'One mirror made me tall. I would like to keep that one.' },
      { who: 'pilot', text: 'One mirror made me look like a potato.' },
      { who: 'droid', text: 'That one was a window. That was a potato.' },
    ],
  },
];
