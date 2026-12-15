/**
 * THE STORY, CHAPTER 3: Ember Forge.
 *
 * Countess Candela wants lava glow in bottles. But a forge with no glow is a
 * cold forge, and the robots there are too polite to say so. This is the first
 * time she starts to wonder... just a bit.
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After Hot
 * Feet the trail splits, so Lava Lane and the Bottle Works must make sense in
 * either order, or if you skip one.
 */
import type { StoryScene } from '../../types';

const CH3 = 'Chapter 3: Ember Forge';

export const EMBERFORGE_STORY: StoryScene[] = [
  // --- Emberforge 1: Hot Feet -------------------------------------------------------------
  {
    id: 'emberforge-1-before',
    chapter: CH3,
    title: 'Hot Feet',
    place: 'emberforge',
    lines: [
      { who: 'mentor', text: 'Ember Forge. They make the best spoons in the galaxy.' },
      { who: 'droid', mood: 'worried', text: 'The floor is glowing. Floors should not glow.' },
      { who: 'mentor', text: 'Lava vents. They glow, then they spurt. Get off them!' },
      { who: 'pilot', text: 'And if a robot is on one?' },
      { who: 'mentor', mood: 'happy', text: "Then it's that robot's problem." },
      { who: 'droid', mood: 'happy', text: 'I have never liked a floor so much.' },
    ],
  },
  {
    id: 'emberforge-1-after',
    chapter: CH3,
    title: 'Two Trails Again',
    place: 'emberforge',
    lines: [
      { who: 'vega', mood: 'happy', text: 'Beep beep! I got here first! I also melted a wheel!' },
      { who: 'pilot', text: "You've got four wheels on a SPACESHIP?" },
      { who: 'vega', text: 'Three now! So! Lava river, or bottle factory?' },
      { who: 'mentor', text: 'Trucks of glowing bottles come out of both.' },
      { who: 'vega', mood: 'happy', text: 'Then you pick one, and I will pick the other! GO!' },
      { who: 'droid', mood: 'worried', text: 'That was the left wheel. It is still rolling.' },
    ],
  },

  // --- Emberforge 2: Lava Lane ------------------------------------------------------------
  {
    id: 'emberforge-2-before',
    chapter: CH3,
    title: 'Lava Lane',
    place: 'emberforge',
    lines: [
      { who: 'mentor', text: 'Vents all the way down. Let the lava do the work.' },
      { who: 'droid', mood: 'worried', text: 'I put on sun cream. Is sun cream enough?' },
      { who: 'mentor', text: 'For lava? No.' },
      { who: 'droid', mood: 'panic', text: 'I will put on TWO sun creams.' },
    ],
  },
  {
    id: 'emberforge-2-after',
    chapter: CH3,
    title: 'Brrr',
    place: 'hangar',
    lines: [
      { who: 'pilot', text: 'Odd. That lava river is getting colder.' },
      { who: 'mentor', text: "They're scooping the glow off the top. No glow, no heat." },
      { who: 'droid', text: 'I saw a lava fish wearing a scarf.' },
      { who: 'pilot', text: "There's no such thing as a lava fish." },
      { who: 'droid', mood: 'happy', text: 'Tell that to Gary.' },
    ],
  },

  // --- Emberforge 3: the Bottle Works -----------------------------------------------------
  {
    id: 'emberforge-3-before',
    chapter: CH3,
    title: 'The Bottle Works',
    place: 'emberforge',
    lines: [
      { who: 'mentor', text: 'This used to be the spoon factory.' },
      { who: 'pilot', text: 'Now it makes... bottles of glow. With ribbons on.' },
      { who: 'droid', text: 'The sign says: "900 bottles since our last accident".' },
      { who: 'mentor', mood: 'happy', text: "Let's go and spoil that number." },
    ],
  },
  {
    id: 'emberforge-3-after',
    chapter: CH3,
    title: 'Employee of the Month',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Huff and Puff said sorry. Huff blew it. Puff took it back.' },
      { who: 'pilot', text: 'The workers were shivering. In a VOLCANO.' },
      { who: 'mentor', mood: 'worried', text: 'All the warm is in those bottles. Nobody dared tell her.' },
      { who: 'droid', mood: 'worried', text: 'I told a manager once. It was a photocopier.' },
    ],
  },

  // --- Emberforge 4: Old Smelty -----------------------------------------------------------
  {
    id: 'emberforge-4-before',
    chapter: CH3,
    title: 'Old Smelty',
    place: 'emberforge',
    music: 'den',
    lines: [
      { who: 'mentor', text: "Old Smelty made my first spoon. Lovely old oven." },
      { who: 'pilot', text: 'He has a star in there. And nine hundred bottles.' },
      { who: 'mentor', mood: 'worried', text: "And he's cold. Cold ovens get grumpy." },
      { who: 'droid', mood: 'worried', text: 'So we warm him up by shooting him?' },
      { who: 'mentor', mood: 'happy', text: "It's that or knitting." },
    ],
  },
  {
    id: 'emberforge-4-after',
    chapter: CH3,
    title: 'A Very Small Light',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The forge is warm again! Spoons for everybody!' },
      { who: 'candela', mood: 'worried', text: 'THE LAVA MELTED MY BEST BOTTLE. AND MY SECOND BEST GLOVE.' },
      { who: 'pilot', text: 'Lava wants to be lava. And stars want to be stars.' },
      { who: 'candela', text: 'YOU DO NOT KNOW WHAT THE DARK IS LIKE, SMALL PILOT.' },
      { who: 'candela', mood: 'worried', text: 'IT IS VERY BIG. AND A LIGHT CAN BE VERY SMALL.' },
      { who: 'droid', mood: 'worried', text: 'Are... are you okay?' },
      { who: 'candela', mood: 'happy', text: 'I AM MAGNIFICENT! NOW, THE CARNIVAL! TEN THOUSAND BULBS! HA HA!' },
      { who: 'mentor', text: "Somebody should give that lady a hug. Carefully. She's hot." },
    ],
    ending: 'End of Chapter 3\nNext stop: Carnival Comet!',
  },

  // --- Secret: the Marshmallow Mine -------------------------------------------------------
  {
    id: 'emberforge-mine-before',
    chapter: CH3,
    title: 'Secret: The Marshmallow Mine',
    place: 'emberforge',
    lines: [
      { who: 'droid', mood: 'panic', text: '{pilot}. {pilot}! There is a MINE. Of MARSHMALLOW.' },
      { who: 'pilot', text: 'The Mallows are waving at us. With forks.' },
      { who: 'mentor', mood: 'happy', text: 'They want to be toasted. Biggest honor a Mallow can get.' },
      { who: 'droid', mood: 'happy', text: 'I will do my duty.' },
    ],
  },
  {
    id: 'emberforge-mine-after',
    chapter: CH3,
    title: 'Golden Brown',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Every one of them: golden brown. They gave me a medal!' },
      { who: 'pilot', text: "It's a biscuit." },
      { who: 'droid', mood: 'happy', text: 'It WAS a biscuit.' },
    ],
  },
];
