/**
 * THE STORY, CHAPTER 5: Cloudtop Isles.
 *
 * The lighthouses are dark, so nobody can find the way home. When Countess
 * Candela hears that, she's upset. She never thought about who the lights were
 * FOR. (Somebody small once couldn't find the way home to HER. But we don't
 * know that yet.)
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After Windy
 * Welcome the trail splits, so Special Delivery and Lighthouse Row must make sense
 * in either order, or if you skip one.
 */
import type { StoryScene } from '../../types';

const CH5 = 'Chapter 5: Cloudtop Isles';

export const CLOUDTOP_STORY: StoryScene[] = [
  // --- Cloudtop 1: Windy Welcome ----------------------------------------------------------
  {
    id: 'cloudtop-1-before',
    chapter: CH5,
    title: 'Windy Welcome',
    place: 'cloudtop',
    lines: [
      { who: 'droid', mood: 'panic', text: 'Why is the ground so FAR AWAY?' },
      { who: 'mentor', text: "Because these islands float. Don't look down." },
      { who: 'droid', mood: 'worried', text: 'I looked down. I would like a hug.' },
      { who: 'mentor', text: 'Watch for streaks in the air. That means a gust is coming.' },
      { who: 'pilot', text: 'And the lighthouses?' },
      { who: 'mentor', mood: 'worried', text: 'All dark. Nobody up here can find the way home.' },
    ],
  },
  {
    id: 'cloudtop-1-after',
    chapter: CH5,
    title: 'Lost Post',
    place: 'cloudtop',
    lines: [
      { who: 'vega', mood: 'worried', text: 'Beep. Um. {pilot}? Which way is home?' },
      { who: 'pilot', text: "You're lost too?" },
      { who: 'vega', text: "I'm not LOST. I just don't know where I am." },
      { who: 'mentor', text: 'Left: a pelican stole the mail. Right: the dark lighthouses.' },
      { who: 'vega', mood: 'happy', text: 'I will sit on this cloud and guard it! Beep beep!' },
      { who: 'droid', mood: 'worried', text: 'The cloud is moving. She has not noticed.' },
    ],
  },

  // --- Cloudtop 2: Special Delivery -------------------------------------------------------
  {
    id: 'cloudtop-2-before',
    chapter: CH5,
    title: 'Special Delivery',
    place: 'cloudtop',
    lines: [
      { who: 'mentor', text: 'Postmaster Pelican has every letter on the Isles. And a star.' },
      { who: 'pilot', text: "Let's catch him, then." },
      { who: 'mentor', text: "He won't stop and fight. So chase him, and tire him out." },
      { who: 'droid', text: 'I once chased a bus. It did not go well.' },
      { who: 'pilot', text: 'What happened?' },
      { who: 'droid', mood: 'worried', text: 'I caught it.' },
    ],
  },
  {
    id: 'cloudtop-2-after',
    chapter: CH5,
    title: 'You Have Mail',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Four thousand letters, all delivered! My feet hurt!' },
      { who: 'pilot', text: 'Was there one for you?' },
      { who: 'droid', mood: 'happy', text: 'Yes! It says: YOUR LIBRARY BOOK IS LATE.' },
      { who: 'mentor', text: 'This one has no stamp. "To my night-light. I miss you."' },
      { who: 'pilot', text: 'Who is it from?' },
      { who: 'mentor', mood: 'worried', text: "It's very old. Somebody small wrote it. I'll keep it safe." },
    ],
  },

  // --- Cloudtop 3: Lighthouse Row ---------------------------------------------------------
  {
    id: 'cloudtop-3-before',
    chapter: CH5,
    title: 'Lighthouse Row',
    place: 'cloudtop',
    lines: [
      { who: 'mentor', text: 'Twelve little lighthouses. Light as many as you can.' },
      { who: 'pilot', text: 'How do ships get home without them?' },
      { who: 'mentor', mood: 'worried', text: "They don't. They go round and round, and wait." },
      { who: 'droid', text: 'Then we had better hurry up. Somebody is missing dinner.' },
    ],
  },
  {
    id: 'cloudtop-3-after',
    chapter: CH5,
    title: 'This Way Home',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Look! Little boats! They are all coming in!' },
      { who: 'pilot', text: 'One of them is a bathtub.' },
      { who: 'mentor', mood: 'happy', text: "That's Mrs. Higgins. She's been out since Tuesday." },
      { who: 'candela', mood: 'worried', text: 'WAIT. THOSE LIGHTS WERE FOR... GETTING HOME?' },
      { who: 'candela', mood: 'worried', text: 'NOBODY TOLD ME THAT. I HAVE TO GO.' },
      { who: 'droid', text: 'She forgot to do the laugh.' },
    ],
  },

  // --- Cloudtop 4: the Tallest Tower ------------------------------------------------------
  {
    id: 'cloudtop-4-before',
    chapter: CH5,
    title: 'The Tallest Tower',
    place: 'cloudtop',
    music: 'den',
    lines: [
      { who: 'mentor', text: 'The biggest lighthouse of all is up there. So is the Baron.' },
      { who: 'droid', text: 'Is he a chicken?' },
      { who: 'mentor', text: "He's a weathervane. He tells the wind where to go." },
      { who: 'droid', mood: 'worried', text: 'He is LOOKING at me. He is a very big chicken.' },
      { who: 'pilot', text: 'He can hear you.' },
    ],
  },
  {
    id: 'cloudtop-4-after',
    chapter: CH5,
    title: 'Who Are They For?',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The big light is on! You can see it from EVERYWHERE!' },
      { who: 'candela', text: 'SO THAT IS WHAT THEY DO. THEY SHOW SOMEBODY THE WAY.' },
      { who: 'pilot', text: 'You could give the rest back.' },
      { who: 'candela', mood: 'worried', text: 'AND IF IT GETS DARK AGAIN? WHO SHOWS ME THE WAY?' },
      { who: 'candela', text: 'NO. I NEED MORE. I AM GOING TO THE MINES.' },
      { who: 'droid', mood: 'worried', text: 'The mines? The mines are the darkest place there IS.' },
      { who: 'mentor', text: 'Yes. So why would she go there, if she hates the dark?' },
    ],
    ending: 'End of Chapter 5\nNext stop: the Geode Mines!',
  },

  // --- Secret: Cloud Nine -----------------------------------------------------------------
  {
    id: 'cloudtop-nap-before',
    chapter: CH5,
    title: 'Secret: Cloud Nine',
    place: 'cloudtop',
    lines: [
      { who: 'mentor', text: 'Shhh. This is where sleepy people send their sheep.' },
      { who: 'droid', text: 'Why is everyone whispering?' },
      { who: 'mentor', text: 'Count them as they go past. But stay awake!' },
      { who: 'droid', mood: 'happy', text: 'Easy. One sheep. Two sheep. Three... zzzzz.' },
      { who: 'pilot', text: 'That was quick.' },
    ],
  },
  {
    id: 'cloudtop-nap-after',
    chapter: CH5,
    title: 'Good Morning',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'I feel AMAZING. How many sheep were there?' },
      { who: 'pilot', text: "I don't know. I fell asleep at eleven." },
      { who: 'mentor', mood: 'worried', text: 'Then who was flying the ship?' },
      { who: 'droid', text: 'There was a very clever sheep.' },
    ],
  },
];
