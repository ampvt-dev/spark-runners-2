/**
 * THE STORY, MIDNIGHT: The Snooze, and the true ending.
 *
 * The stars are home, but the sun never got up. The galaxy's alarm clock has had
 * enough: he put the sun to bed, and got in. All anybody ever did was thump him.
 *
 * And there's Dot. She's a night-light, so she gets switched off before morning.
 * She has never, ever seen one.
 *
 *   dawn-opens        plays when you beat the Lantern Ark at Midnight (NEWS_SCENES in
 *                     src/systems/supernova.ts)
 *   dawn-true-ending  plays after Lord Snooze, the first time
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts.
 */
import type { StoryScene } from '../../types';

const LAST = 'The Very Last Chapter: The Snooze';

export const DAWN_STORY: StoryScene[] = [
  {
    id: 'dawn-opens',
    chapter: LAST,
    title: 'Still Midnight',
    place: 'ark',
    lines: [
      { who: 'droid', mood: 'worried', text: 'I have checked nine clocks. It is STILL midnight.' },
      { who: 'mentor', mood: 'worried', text: "The stars are home. So where's the sun got to?" },
      { who: 'nul1', text: 'I LOOKED. THERE IS NO SUN. THERE IS ONLY A LUMP.' },
      { who: 'pilot', text: 'A lump?' },
      { who: 'nul1', text: 'A LARGE LUMP. UNDER A DUVET. IT IS SNORING.' },
      { who: 'droid', mood: 'panic', text: 'Somebody put the SUN to bed! And then got IN!' },
      { who: 'dot', text: 'shh. do not shout. they sound ever so tired.' },
    ],
  },
  {
    id: 'dawn-1-before',
    chapter: LAST,
    title: 'The Bedside Rug',
    place: 'dawn',
    lines: [
      { who: 'mentor', text: "Now that's what I call a king-size bed." },
      { who: 'droid', mood: 'happy', text: 'The robots are all in their PAJAMAS! Look! LOOK!' },
      { who: 'pilot', text: 'They look really, really grumpy.' },
      { who: 'mentor', text: "They've been up all night. For about a month. They're overtired." },
      { who: 'droid', text: 'I am not overtired. YOU are overtired. Where is my blanket?' },
    ],
  },
  {
    id: 'dawn-1-after',
    chapter: LAST,
    title: 'He Had One Job',
    place: 'dawn',
    lines: [
      { who: 'droid', text: 'I counted the sheep. I got to nine. Then I woke up.' },
      { who: 'pilot', text: 'Who would put the sun to bed?' },
      { who: 'mentor', text: "Lord Snooze. The galaxy's alarm clock. Mornings are his job." },
      { who: 'droid', mood: 'worried', text: 'He had ONE JOB? And he has gone to BED?' },
      { who: 'mentor', text: 'Every day, he rings. Every day, somebody thumps him.' },
      { who: 'pilot', mood: 'worried', text: "Oh. The snooze button. That's his HEAD." },
    ],
  },
  {
    id: 'dawn-2-before',
    chapter: LAST,
    title: 'The Secret Password',
    place: 'dawn',
    lines: [
      { who: 'droid', mood: 'happy', text: 'A PILLOW FORT! A REAL one! With a SECRET PASSWORD!' },
      { who: 'pilot', text: "What's the password?" },
      { who: 'droid', text: 'I do not know. It is secret. That is the POINT.' },
      { who: 'mentor', mood: 'happy', text: 'Right then, {pilot}. Pillow fight it is.' },
      { who: 'nul1', mood: 'worried', text: 'THE FEATHERS. WHO WILL PICK UP ALL THE FEATHERS?' },
    ],
  },
  {
    id: 'dawn-2-after',
    chapter: LAST,
    title: 'Before It',
    place: 'dawn',
    music: 'night-light',
    lines: [
      { who: 'pilot', text: "Look up. The dark's gone a bit purple." },
      { who: 'mentor', mood: 'happy', text: "That's the sun, turning over. I think it can hear us." },
      { who: 'dot', text: 'is that good? what does it do next?' },
      { who: 'pilot', text: "Pink, then gold. Haven't you ever seen a morning?" },
      { who: 'dot', mood: 'worried', text: 'no. i am a night-light. they switch me off before it.' },
      { who: 'droid', mood: 'worried', text: 'Nobody told ME there was going to be a sad bit.' },
      { who: 'pilot', text: "Right. That's it. We're getting that sun UP." },
    ],
  },
  {
    id: 'dawn-3-before',
    chapter: LAST,
    title: 'Lord Snooze',
    place: 'dawn',
    music: 'den',
    lines: [
      { who: 'snooze', text: 'ZZZ. ZZZ. WHAT? NO. GO AWAY. IT IS NIGHT.' },
      { who: 'pilot', text: "It's been night for AGES. We need the sun back." },
      { who: 'snooze', text: 'FIVE MORE MINUTES. I SAID SO LAST MONTH. I MEANT IT.' },
      { who: 'droid', text: 'You are an ALARM CLOCK! You cannot SNOOZE yourself!' },
      { who: 'snooze', mood: 'worried', text: 'WHY NOT? EVERYBODY ELSE DOES. RIGHT ON MY HEAD.' },
      { who: 'mentor', mood: 'worried', text: "Careful. Nobody's as cross as somebody who needs a nap." },
    ],
  },
  {
    id: 'dawn-3-after',
    chapter: LAST,
    title: 'Two Small Words',
    place: 'dawn',
    lines: [
      { who: 'snooze', mood: 'worried', text: 'ALL RIGHT. ALL RIGHT. I AM UP. ARE YOU HAPPY?' },
      { who: 'pilot', text: 'Did anybody ever say thank you?' },
      { who: 'snooze', mood: 'worried', text: 'NINE THOUSAND MORNINGS. NOT ONE THANK YOU. ONLY THUMPS.' },
      { who: 'pilot', text: 'Thank you. For all nine thousand.' },
      { who: 'droid', mood: 'happy', text: 'And thank you for BREAKFAST! Breakfast needs a morning to be in!' },
      { who: 'snooze', mood: 'happy', text: 'OH. WELL. I MIGHT HAVE ONE GOOD RING LEFT.' },
      { who: 'snooze', mood: 'happy', text: 'STAND BACK, SMALL PILOT. COVER YOUR EARS.' },
    ],
  },
  {
    id: 'dawn-true-ending',
    chapter: LAST,
    title: 'Dawn',
    place: 'dawn',
    music: 'night-light',
    lines: [
      { who: 'dot', mood: 'worried', text: 'it is nearly morning. is it time to switch me off?' },
      { who: 'pilot', text: 'Not today. Come and sit on the windowsill.' },
      { who: 'dot', text: 'oh.', picture: 'story-sunrise' },
      { who: 'dot', mood: 'happy', text: 'oh. it is all the light there is. all at once.' },
      { who: 'dot', mood: 'happy', text: 'and nobody had to put it in a jar.' },
      { who: 'sock', mood: 'happy', text: 'Morning, Dot.' },
      { who: 'nul1', text: 'I HAVE TIDIED NOTHING. IT IS PERFECT AS IT IS.' },
      { who: 'mentor', mood: 'happy', text: 'Worth staying up for, that.' },
      { who: 'droid', mood: 'happy', text: 'I am not crying. I am leaking. It is completely different.' },
      { who: 'dot', mood: 'happy', text: 'good morning, everybody. i am a bit sleepy now.' },
      { who: 'pilot', text: "Night night, Dot. We'll keep the light on." },
    ],
    ending: 'Good Morning!\nThe REAL end',
  },
];
