/**
 * THE STORY, CHAPTER 7: the Lantern Ark. THE FINALE.
 *
 * Nothing on the Countess's ship matches, and everything on it is loved. NUL-1
 * comes along to say sorry, because he's the one who threw Dot away. The pilot
 * finally remembers the name. And Dot finds out that letting the stars go isn't
 * the same as being left in the dark.
 *
 * The rules for writing lines are at the top of ../rustfall/story.ts. After Mind
 * the Step the trail splits, so the Night Run and the Old Gang must make sense in
 * either order, or if you skip one. Dot talks in small letters, always.
 */
import type { StoryScene } from '../../types';

const CH7 = 'Chapter 7: The Lantern Ark';

export const ARK_STORY: StoryScene[] = [
  // --- Ark 1: Mind the Step ---------------------------------------------------------------
  {
    id: 'ark-1-before',
    chapter: CH7,
    title: 'Mind the Step',
    place: 'ark',
    lines: [
      { who: 'mentor', text: 'There she is. The Lantern Ark.' },
      { who: 'droid', mood: 'happy', text: 'It has CHIMNEYS! And a doormat! In SPACE!' },
      { who: 'nul1', mood: 'worried', text: 'I AM COMING TOO. I HAVE SOMETHING TO SAY TO HER.' },
      { who: 'pilot', text: 'What do you want to say?' },
      { who: 'nul1', mood: 'worried', text: 'SORRY. I HAVE PRACTICED IT NINETY TIMES.' },
      { who: 'mentor', text: 'If she claps and the lights go out, light a lamp.' },
      { who: 'droid', text: 'If she claps, I am going to clap back. Politely.' },
    ],
  },
  {
    id: 'ark-1-after',
    chapter: CH7,
    title: 'Nothing Matches',
    place: 'ark',
    lines: [
      { who: 'nul1', text: 'NOT ONE THING IN HERE MATCHES. EIGHT KINDS OF CHAIR.' },
      { who: 'nul1', mood: 'happy', text: 'IT IS... VERY COZY. WHY IS IT VERY COZY?' },
      { who: 'pilot', text: 'Because she kept everything that nobody wanted.' },
      { who: 'nul1', mood: 'worried', text: 'EVERYTHING I THREW AWAY. I KNOW THAT TEAPOT.' },
      { who: 'mentor', text: 'Left: the long corridor, with no lights. Right: the ballroom.' },
      { who: 'droid', text: 'Is there a THIRD way? With a slide?' },
    ],
  },

  // --- Ark 2: the Night Run ---------------------------------------------------------------
  {
    id: 'ark-2-before',
    chapter: CH7,
    title: 'The Night Run',
    place: 'ark',
    lines: [
      { who: 'mentor', text: "Every light in there is off. You'll only have your own." },
      { who: 'droid', mood: 'worried', text: 'And what if OURS runs out?' },
      { who: 'mentor', text: "It won't. It just gets small. Light a lamp, fill it up." },
      { who: 'pilot', text: 'Dot did this every night. On her own.' },
      { who: 'droid', mood: 'happy', text: 'Then I can do it for five minutes. With snacks.' },
    ],
  },
  {
    id: 'ark-2-after',
    chapter: CH7,
    title: 'The Other End',
    place: 'ark',
    lines: [
      { who: 'droid', mood: 'happy', text: 'I was brave the WHOLE way! I only screamed at a coat!' },
      { who: 'pilot', text: 'It was quite a big coat.' },
      { who: 'nul1', text: 'THERE ARE PAINTINGS HERE. THEY ARE ALL OF ONE BEDROOM.' },
      { who: 'pilot', mood: 'worried', text: "That's a shelf. And a bear. And a sock. I know that..." },
      { who: 'droid', mood: 'worried', text: '{pilot}? You have gone all quiet.' },
      { who: 'pilot', text: "That's MY bedroom." },
    ],
  },

  // --- Ark 3: the Old Gang ----------------------------------------------------------------
  {
    id: 'ark-3-before',
    chapter: CH7,
    title: 'The Old Gang',
    place: 'ark',
    lines: [
      { who: 'candela', text: 'STOP THERE! I HAVE CALLED EVERY BIG ROBOT I KNOW!' },
      { who: 'droid', mood: 'panic', text: 'That is ALL of them! All SIX! At ONCE!' },
      { who: 'mentor', text: 'One at a time. I told them there was a queue.' },
      { who: 'pilot', text: 'But we rebuilt them all. Are they still cross?' },
      { who: 'mentor', mood: 'happy', text: 'Not a bit. They just want a rematch. And biscuits.' },
      { who: 'droid', text: 'Everybody wants biscuits. I have FOUR biscuits. This is a problem.' },
    ],
  },
  {
    id: 'ark-3-after',
    chapter: CH7,
    title: 'Good Game',
    place: 'ark',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Good game, Clawdius! Good game, King Croak! Good GAME, Baron!' },
      { who: 'candela', mood: 'worried', text: 'THEY WERE MEANT TO STOP YOU. WHY ARE YOU ALL DANCING?' },
      { who: 'pilot', text: "Because they're our friends now. You could be too." },
      { who: 'candela', mood: 'worried', text: 'I... HAVE NOT BEEN ASKED THAT BEFORE. I MUST GO UPSTAIRS.' },
      { who: 'droid', text: 'She took a biscuit. I SAW her. She took a BISCUIT.' },
    ],
  },

  // --- Ark 4: Countess Candela ------------------------------------------------------------
  {
    id: 'ark-4-before',
    chapter: CH7,
    title: 'Nine Hundred Jars',
    place: 'ark',
    music: 'den',
    lines: [
      { who: 'candela', text: 'THAT IS FAR ENOUGH, SMALL PILOT. THEY ARE ALL SAFE HERE.' },
      { who: 'pilot', text: "They're stars. They belong in the sky." },
      { who: 'candela', mood: 'worried', text: 'THE SKY IS DARK! I HAVE SEEN IT! IT GOES ON FOREVER!' },
      { who: 'nul1', mood: 'worried', text: 'COUNTESS. I AM THE TIDY-UP ROBOT. I AM SORRY.' },
      { who: 'candela', mood: 'worried', text: 'YOU. YOU PUT ME IN THE BOX.' },
      { who: 'nul1', mood: 'worried', text: 'YES. IT WAS THE WORST TIDYING I EVER DID.' },
      { who: 'candela', text: 'NO MORE BOXES! NO MORE DARK! I AM KEEPING THEM ALL!' },
      { who: 'droid', text: 'She needs a hug. A very careful hug. She is mostly glass.' },
    ],
  },
  {
    id: 'ark-4-after',
    chapter: CH7,
    title: 'Dot',
    place: 'ark',
    music: 'night-light',
    lines: [
      { who: 'dot', mood: 'worried', text: 'please do not look. i am not grand. i am only small.', picture: 'story-dot-jars' },
      { who: 'pilot', text: "Dot? It's me. You were MY night-light." },
      { who: 'dot', mood: 'worried', text: 'small person? you got very big.' },
      { who: 'pilot', text: "I looked for you for ages. I never wanted a new lamp." },
      { who: 'dot', mood: 'worried', text: 'if i let the stars go, it will be dark again.' },
      { who: 'nul1', text: 'IT WILL. BUT YOU WILL NOT BE ALONE IN IT.' },
      { who: 'sock', mood: 'happy', text: 'Evening, Dot. Saved your spot.' },
      { who: 'dot', mood: 'happy', text: 'SOCK! oh. sorry. that was loud. it is bedtime.' },
      { who: 'mentor', mood: 'happy', text: 'Nine hundred jars. Shall we all take a lid each?', picture: 'story-stars-home' },
      { who: 'dot', mood: 'happy', text: 'one. two. three. oh. look. they know the way home.' },
      { who: 'droid', mood: 'happy', text: 'The sky is FULL! I can see EVERYTHING! Even my foot!' },
      { who: 'static', mood: 'happy', text: 'This one is for Dot. It goes: you are not alone. Crackle.' },
      { who: 'dot', text: 'is there a shelf where you live? i only need a small one.', picture: 'story-dot-shelf' },
      { who: 'pilot', text: "There's been an empty one all along. Right by the window." },
      { who: 'dot', mood: 'happy', text: 'night night, everybody. i will keep the light on.' },
    ],
    ending: 'The End\nNight night!',
  },

  // --- Secret: the Magpies' Tea Party -----------------------------------------------------
  {
    id: 'ark-tea-before',
    chapter: CH7,
    title: "Secret: The Magpies' Tea Party",
    place: 'ark',
    lines: [
      { who: 'droid', text: 'Shh. I can hear slurping.' },
      { who: 'mentor', text: "It's the Magpie Bots. They're having their tea." },
      { who: 'droid', mood: 'happy', text: 'They have NINE HUNDRED BISCUITS! One for every jar!' },
      { who: 'pilot', text: 'We could just ask nicely for one.' },
      { who: 'droid', text: 'I did ask. They threw a scone. It was delicious.' },
    ],
  },
  {
    id: 'ark-tea-after',
    chapter: CH7,
    title: 'One Lump or Two',
    place: 'ark',
    music: 'title',
    lines: [
      { who: 'mentor', mood: 'happy', text: 'They want to say sorry. For all the scrap they nicked.' },
      { who: 'droid', text: 'They gave us back our scrap. And somebody else\'s scrap.' },
      { who: 'pilot', text: 'Why do you help the Countess?' },
      { who: 'mentor', text: 'They say: she gave us a lamp and a biscuit.' },
      { who: 'pilot', text: "That's all?" },
      { who: 'droid', mood: 'happy', text: 'That is a LOT, {pilot}. When you are cold and lost.' },
    ],
  },
];
