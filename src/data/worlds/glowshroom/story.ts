/**
 * THE STORY, CHAPTER 2: Glowshroom Bog.
 *
 * The Bog is the glowiest place in the galaxy, so of course Countess Candela's
 * Catchers are here. You also meet VEGA VROOM, a racing pilot who wants to
 * free more stars than you. (Vega talks very fast and loses politely. Mostly.)
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After
 * Mushroom Lane the trail splits, so the Moth Parade and Soggy Bottom must
 * make sense in either order, or if you skip one.
 */
import type { StoryScene } from '../../types';

const CH2 = 'Chapter 2: Glowshroom Bog';

export const GLOWSHROOM_STORY: StoryScene[] = [
  // --- Glowshroom 1: Mushroom Lane --------------------------------------------------------
  {
    id: 'glowshroom-1-before',
    chapter: CH2,
    title: 'Mushroom Lane',
    place: 'glowshroom',
    lines: [
      { who: 'droid', mood: 'worried', text: 'My feet are wet. I do not even HAVE feet.' },
      { who: 'mentor', text: 'Mushrooms here glow all night. Somebody has switched them off.' },
      { who: 'mentor', text: 'Watch for Moth Drones. They love lights. Like your headlight.' },
      { who: 'pilot', text: 'So they fly at me?' },
      { who: 'mentor', text: 'Unless you light a mushroom. Moths like mushrooms best.' },
      { who: 'droid', mood: 'happy', text: 'Same. On toast.' },
    ],
  },
  {
    id: 'glowshroom-1-after',
    chapter: CH2,
    title: 'Vroom',
    place: 'glowshroom',
    lines: [
      { who: 'vega', mood: 'happy', text: 'Beep beep! Vega Vroom! Fastest pilot alive! Who are you?' },
      { who: 'pilot', text: "I'm {pilot}. We're saving the stars." },
      { who: 'vega', mood: 'happy', text: "Me too! Race you! Most stars wins! Loser buys noodles!" },
      { who: 'droid', mood: 'worried', text: 'It is not a race. It is a rescue.' },
      { who: 'vega', text: "It's a RACE-cue! Two paths! I'll take... the fast one!" },
      { who: 'mentor', text: "Let that one zoom. Pick your own path, {pilot}." },
    ],
  },

  // --- Glowshroom 2: the Moth Parade ------------------------------------------------------
  {
    id: 'glowshroom-2-before',
    chapter: CH2,
    title: 'The Moth Parade',
    place: 'glowshroom',
    lines: [
      { who: 'mentor', text: 'Moth Parade tonight. They come from miles around for the lamps.' },
      { who: 'droid', mood: 'worried', text: 'But all the lamps are off.' },
      { who: 'pilot', text: 'So the only lamp in the parade is...' },
      { who: 'droid', mood: 'panic', text: 'US. WE are the parade.' },
    ],
  },
  {
    id: 'glowshroom-2-after',
    chapter: CH2,
    title: 'One Lamp for Mothilda',
    place: 'hangar',
    lines: [
      { who: 'mentor', mood: 'happy', text: "Poor Mothilda. She wasn't angry. She just missed the lamps." },
      { who: 'pilot', text: 'So we left her one. A really big one.' },
      { who: 'droid', mood: 'happy', text: 'She hugged me. I am mostly dust now. Pretty dust.' },
      { who: 'mentor', text: 'Every lamp had a tag. "Rescued by the Countess."' },
      { who: 'pilot', mood: 'neutral', text: "Rescued? From what? They're lamps." },
    ],
  },

  // --- Glowshroom 3: Soggy Bottom ---------------------------------------------------------
  {
    id: 'glowshroom-3-before',
    chapter: CH2,
    title: 'Soggy Bottom',
    place: 'glowshroom',
    lines: [
      { who: 'mentor', text: 'Next up, Soggy Bottom.' },
      { who: 'droid', mood: 'happy', text: 'Hee hee.' },
      { who: 'mentor', mood: 'worried', text: "It's an old and respected name." },
      { who: 'droid', mood: 'happy', text: 'Hee hee hee.' },
      { who: 'pilot', text: "Let's go before {droid} pops a rivet." },
    ],
  },
  {
    id: 'glowshroom-3-after',
    chapter: CH2,
    title: 'Stuck in the Mud',
    place: 'glowshroom',
    lines: [
      { who: 'vega', mood: 'worried', text: "I'm not stuck. I'm parked. In mud. Upside down." },
      { who: 'pilot', text: 'Want a tow?' },
      { who: 'vega', mood: 'happy', text: 'Only a small one! Did you get the star? Of course!' },
      { who: 'vega', text: 'Fine. Noodles on me. But I get the next one!' },
      { who: 'droid', mood: 'happy', text: 'I would like mine with extra bolts, please.' },
    ],
  },

  // --- Glowshroom 4: the Croak Pond -------------------------------------------------------
  {
    id: 'glowshroom-4-before',
    chapter: CH2,
    title: 'The Croak Pond',
    place: 'glowshroom',
    music: 'den',
    lines: [
      { who: 'mentor', text: 'That frog was the pond alarm clock. One croak at six.' },
      { who: 'pilot', text: 'Now he has a crown?' },
      { who: 'mentor', mood: 'worried', text: 'And a jar full of glow-bugs. And one star.' },
      { who: 'droid', mood: 'panic', text: 'His tummy is looking at me.' },
    ],
  },
  {
    id: 'glowshroom-4-after',
    chapter: CH2,
    title: 'Nine Hundred Jars',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The whole Bog is glowing! The frog is an alarm clock again!' },
      { who: 'candela', mood: 'worried', text: 'YOU OPENED THE JAR? THEY WERE SAFE IN THERE!' },
      { who: 'pilot', text: 'They were SAD in there.' },
      { who: 'candela', text: 'NONSENSE. I HAVE NINE HUNDRED JARS. NOBODY HAS COMPLAINED.' },
      { who: 'droid', mood: 'worried', text: 'Can you hear them? Through the lids?' },
      { who: 'candela', mood: 'worried', text: '...' },
      { who: 'candela', mood: 'happy', text: 'ANYWAY! TO EMBER FORGE! LAVA GLOWS BEAUTIFULLY IN A BOTTLE!' },
      { who: 'mentor', mood: 'worried', text: 'Bottled lava? Somebody should tell her about lava.' },
    ],
    ending: 'End of Chapter 2\nNext stop: Ember Forge!',
  },

  // --- Secret: the Glow-Bug Disco ---------------------------------------------------------
  {
    id: 'glowshroom-disco-before',
    chapter: CH2,
    title: 'Secret: Glow-Bug Disco',
    place: 'glowshroom',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Music! Under a mushroom! It says "NO JARS ALLOWED".' },
      { who: 'mentor', text: 'The glow-bugs that got away. They hid down here.' },
      { who: 'pilot', text: 'And they threw a party about it.' },
      { who: 'droid', mood: 'happy', text: 'I have been practicing one dance. It is called The Wobble.' },
    ],
  },
  {
    id: 'glowshroom-disco-after',
    chapter: CH2,
    title: 'The Wobble',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'They ALL did The Wobble. I am a trend.' },
      { who: 'mentor', mood: 'happy', text: 'I wobbled a bit. Nobody saw. Good.' },
      { who: 'pilot', text: 'We all saw.' },
    ],
  },
];
