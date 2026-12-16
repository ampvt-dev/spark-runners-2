/**
 * THE STORY, THE HIDDEN CHAPTER: the Dark Drawer, where Dot landed.
 *
 * Three friends used to sit on one shelf: a sock, a night-light and a bear. We
 * met Lefty the sock in the Geode Mines. The bear is in here. He got lost
 * looking for the other two, and the Dust Bunny has been keeping him warm.
 *
 * You can fly here long before the finale (it only takes five secrets), or long
 * after it. So nobody in this chapter says who the Countess is, or that she's
 * home: the scenes must make sense either way.
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts.
 */
import type { StoryScene } from '../../types';

const HIDDEN = 'Hidden Chapter: The Dark Drawer';

export const DARKDRAWER_STORY: StoryScene[] = [
  {
    id: 'darkdrawer-1-before',
    chapter: HIDDEN,
    title: 'Where Lost Things Go',
    place: 'darkdrawer',
    lines: [
      { who: 'mentor', text: "Five secrets! That's how you find the place nobody looks." },
      { who: 'pilot', text: "It's... a drawer." },
      { who: 'mentor', text: "It's THE drawer. Every house has one." },
      { who: 'droid', mood: 'happy', text: 'String! Stamps! A sweet from 1987! I LIVE here now!' },
      { who: 'mentor', mood: 'worried', text: 'The little light in those diaries. She landed in here.' },
      { who: 'droid', mood: 'worried', text: 'All by herself? In the dark? With the OLD SWEETS?' },
    ],
  },
  {
    id: 'darkdrawer-1-after',
    chapter: HIDDEN,
    title: 'Small Footprints',
    place: 'darkdrawer',
    lines: [
      { who: 'pilot', text: 'Look. Marks in the dust. Round ones, very small.' },
      { who: 'mentor', text: "That's a plug. Somebody hopped along here on a plug." },
      { who: 'droid', text: 'And next to them, BIG footprints. Very big. Very fluffy.' },
      { who: 'mentor', mood: 'happy', text: "So she wasn't all alone, then." },
      { who: 'droid', mood: 'worried', text: 'Unless the big one was CHASING her. Sorry. Sorry.' },
    ],
  },
  {
    id: 'darkdrawer-2-before',
    chapter: HIDDEN,
    title: 'Ten Thousand Buttons',
    place: 'darkdrawer',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Buttons! Buttons! Press that one! Press THAT one!' },
      { who: 'pilot', text: "They're coat buttons. They don't do anything." },
      { who: 'droid', text: 'You do not KNOW that. There are ten thousand of them.' },
      { who: 'mentor', text: "Every one fell off something. They're still waiting to go back." },
      { who: 'droid', mood: 'worried', text: 'That is the saddest button fact I have ever heard.' },
    ],
  },
  {
    id: 'darkdrawer-2-after',
    chapter: HIDDEN,
    title: 'One Brown Button',
    place: 'darkdrawer',
    lines: [
      { who: 'pilot', text: 'This one is warm. It has a bit of fur on it.' },
      { who: 'mentor', text: "That's not off a coat. That's an EYE." },
      { who: 'droid', mood: 'panic', text: 'PUT IT DOWN! PUT IT DOWN! IT CAN SEE US!' },
      { who: 'mentor', mood: 'happy', text: "A teddy bear's eye, you daft toaster." },
      { who: 'pilot', text: "I had a bear. He had one eye. He got lost, too." },
      { who: 'droid', text: 'One eye, you say. Hm. HM. Keep the button.' },
    ],
  },
  {
    id: 'darkdrawer-3-before',
    chapter: HIDDEN,
    title: 'Somebody Is Asleep',
    place: 'darkdrawer',
    music: 'den',
    lines: [
      { who: 'droid', text: 'It is so soft here. And so grey. And so... sneezy.' },
      { who: 'mentor', text: "Nine years of fluff. There's something under it. Breathing." },
      { who: 'pilot', text: 'Two somethings. A big one, and a small one.' },
      { who: 'droid', mood: 'worried', text: 'Can we tiptoe? We are a spaceship. Can a spaceship tiptoe?' },
      { who: 'mentor', mood: 'worried', text: "No. And I think you're about to sneeze." },
      { who: 'droid', mood: 'panic', text: 'I am NOT. I am ab... ab... abso... ACHOOO!' },
    ],
  },
  {
    id: 'darkdrawer-3-after',
    chapter: HIDDEN,
    title: 'The Bear',
    place: 'darkdrawer',
    music: 'night-light',
    lines: [
      { who: 'mentor', mood: 'happy', text: "He says sorry. He thought we'd come to hoover." },
      { who: 'droid', text: 'He says he found a bear. The bear was cold.' },
      { who: 'droid', text: 'So he kept him warm. For NINE YEARS. With his own fluff.' },
      { who: 'pilot', text: "One eye. A patch on his tummy. It's... it's YOU." },
      { who: 'mentor', mood: 'happy', text: "A sock, a light and a bear. All off one shelf." },
      { who: 'pilot', text: "Come on, Bear. I've got your button." },
      { who: 'droid', mood: 'happy', text: 'The Dust Bunny gets a blanket. And a job. Dusting!' },
    ],
  },
];
