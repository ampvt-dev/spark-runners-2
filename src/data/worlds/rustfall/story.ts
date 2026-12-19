/**
 * THE STORY, CHAPTER 1: Rustfall by Night.
 *
 * It's Freedom Day, five years after Spark Runners 1, and the stars start
 * switching off. Then robots crash the party and switch that off too! You
 * find out who's collecting shiny things, and where they went next.
 *
 * Each scene plays once, at the right moment:
 *   prologue            → after you make a new pilot
 *   <level>-before      → the first time you launch that level
 *   <level>-after       → the first time you clear it
 *
 * After Party Crashers the trail splits (Lantern Canyon or Scrap Storm), so
 * those two stories must make sense in either order, or if you skip one.
 *
 * Rules for writing lines (the tests check the first one):
 *   - 12 words or fewer per line.
 *   - Every scene has at least one joke.
 *   - Robots talk in CAPITALS. (Except {droid}, and Dot, who is very small.)
 *   - Countess Candela is grand and dramatic, but never mean. She thinks she's helping!
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 */
import type { StoryScene } from '../../types';

const CH1 = 'Chapter 1: Rustfall by Night';

export const RUSTFALL_STORY: StoryScene[] = [
  {
    id: 'prologue',
    chapter: 'Spark Runners 2: Lights Out',
    title: 'Freedom Day',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Happy Freedom Day! I brought snacks. Mostly bolts.' },
      { who: 'mentor', mood: 'happy', text: 'Five whole years without Emperor Null. Party time!' },
      { who: 'droid', mood: 'worried', text: 'Um. Did that star just... switch off?' },
      { who: 'mentor', mood: 'worried', text: "Stars don't switch off. Somebody switched it off." },
      { who: 'pilot', text: "Then we'll switch it back on. Suit up, {droid}!" },
      { who: 'droid', mood: 'panic', text: "I'm not scared of the dark. My lights are just wobbly." },
      { who: 'mentor', mood: 'worried', text: 'Hey! Who switched off my party lanterns?' },
      { who: 'droid', mood: 'worried', text: 'Robots! And they did not even bring a present!' },
    ],
  },

  // --- Rustfall 1: Party Crashers ---------------------------------------------------------
  {
    id: 'rustfall-1-before',
    chapter: CH1,
    title: 'Party Crashers',
    place: 'rustfall',
    lines: [
      { who: 'droid', mood: 'worried', text: "Pre-flight check: wings, guns, courage... where's my courage?" },
      { who: 'mentor', text: 'Drag to fly. Your guns fire by themselves.' },
      { who: 'mentor', text: 'Dodge the pink stuff. Shoot the lanterns to light them.' },
      { who: 'pilot', text: 'Pink stuff bad. Lanterns good. Got it.' },
    ],
  },
  {
    id: 'rustfall-1-after',
    chapter: CH1,
    title: 'Two Trails',
    place: 'hangar',
    lines: [
      { who: 'mentor', mood: 'happy', text: 'Nice flying, {pilot}. The party is back on!' },
      { who: 'droid', mood: 'worried', text: 'Those Magpie Bots stole my favorite bolt. It was shiny.' },
      { who: 'mentor', text: "Magpies never steal for themselves. Somebody's collecting shiny things." },
      { who: 'pilot', text: 'Shiny things... like stars?' },
      { who: 'mentor', text: 'Their tracks split in two: the canyon, or the storm.' },
      { who: 'droid', mood: 'panic', text: 'Dark hole or thunder. Can I pick the sofa?' },
    ],
  },

  // --- Rustfall 2: Lantern Canyon ---------------------------------------------------------
  {
    id: 'rustfall-2-before',
    chapter: CH1,
    title: 'Lantern Canyon',
    place: 'rustfall',
    lines: [
      { who: 'mentor', text: 'Robots with nets are down there. Catching glow-bugs.' },
      { who: 'droid', mood: 'worried', text: 'In JARS? Glow-bugs hate jars. They told me. In blinks.' },
      { who: 'mentor', text: 'Scrap a Catcher and its bugs will light your way.' },
      { who: 'pilot', text: 'Free the bugs. Bonk the robots. My favorite list.' },
    ],
  },
  {
    id: 'rustfall-2-after',
    chapter: CH1,
    title: 'A Fancy Label',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Every bug is free! One is asleep on my head.' },
      { who: 'pilot', text: 'This jar has a label. "Property of the Countess."' },
      { who: 'mentor', mood: 'worried', text: 'A Countess? Nobody on Rustfall is that fancy.' },
      { who: 'droid', text: 'I own a bow tie. I am a little bit fancy.' },
    ],
  },

  // --- Rustfall 3: Scrap Storm ------------------------------------------------------------
  {
    id: 'rustfall-3-before',
    chapter: CH1,
    title: 'Scrap Storm',
    place: 'rustfall',
    lines: [
      { who: 'mentor', mood: 'worried', text: 'Somebody switched the old Magnet Crane back on.' },
      { who: 'mentor', text: "If it pulls you in, fly away hard. Don't argue." },
      { who: 'droid', text: 'I never argue with magnets. They always stick to their point.' },
    ],
  },
  {
    id: 'rustfall-3-after',
    chapter: CH1,
    title: 'Guard Duty',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The crane is down! I take back every scream.' },
      { who: 'mentor', text: 'It was guarding one tiny lamp. With a bow on it.' },
      { who: 'pilot', text: 'Who puts a bow on a lamp?' },
      { who: 'droid', mood: 'happy', text: 'Somebody who really, REALLY likes lamps.' },
    ],
  },

  // --- Rustfall 4: The Prize Machine ------------------------------------------------------
  {
    id: 'rustfall-4-before',
    chapter: CH1,
    title: 'The Prize Machine',
    place: 'rustfall',
    music: 'den',
    lines: [
      { who: 'mentor', text: 'The old fairground. That claw machine never gave me a thing.' },
      { who: 'droid', mood: 'worried', text: 'It is walking, {mentor}. Claw machines should not walk.' },
      { who: 'mentor', text: "It's got the star in its prize box. Padlocked." },
      { who: 'pilot', text: "Then let's win it back. Got any coins?" },
      { who: 'droid', mood: 'happy', text: 'I have one button and half a biscuit!' },
    ],
  },
  {
    id: 'rustfall-4-after',
    chapter: CH1,
    title: 'The Countess',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'We beat the claw machine! Nobody EVER beats those!' },
      { who: 'candela', text: 'WHO IS MAKING ALL THAT NOISE NEAR MY LOVELY LIGHTS?' },
      { who: 'pilot', text: 'Who are YOU?' },
      { who: 'candela', mood: 'happy', text: 'COUNTESS CANDELA! RESCUER OF LIGHTS! I BROUGHT MY OWN CURTAIN.' },
      { who: 'candela', mood: 'worried', text: 'YOU LET THAT STAR GO? IN THE DARK? ALL BY ITSELF?' },
      { who: 'candela', text: 'THE GLOW-BUGS AT THE BOG SHALL BE SAFE WITH ME!' },
      { who: 'droid', mood: 'worried', text: 'She was polite. And sparkly. I am very confused.' },
      { who: 'mentor', text: 'Glowshroom Bog, then. Bring boots, {pilot}.' },
    ],
    ending: 'End of Chapter 1\nNext stop: Glowshroom Bog!',
  },

  // --- Secret: Scrapjaw's Snack Bar -------------------------------------------------------
  {
    id: 'rustfall-vault-before',
    chapter: CH1,
    title: "Secret: Scrapjaw's Snack Bar",
    place: 'rustfall',
    lines: [
      { who: 'droid', mood: 'panic', text: 'That is SCRAPJAW! He ate half our ship once!' },
      { who: 'scrapjaw', text: 'I AM GOOD NOW. I RUN A SNACK BAR. LOOK. NAPKINS.' },
      { who: 'scrapjaw', text: 'I ONLY EAT SNACKS. AND ONE SPOON. IT WAS AN ACCIDENT.' },
      { who: 'mentor', mood: 'worried', text: 'Robots are after his buns. Help him out, {pilot}.' },
      { who: 'scrapjaw', text: 'IF I GET HUNGRY... JUST BONK ME. I WILL UNDERSTAND.' },
    ],
  },
  {
    id: 'rustfall-vault-after',
    chapter: CH1,
    title: 'Sorry About That',
    place: 'hangar',
    lines: [
      { who: 'scrapjaw', text: 'SORRY. YOUR SHIP LOOKED LIKE A VERY BIG SANDWICH.' },
      { who: 'droid', mood: 'happy', text: 'I get that a lot! Friends?' },
      { who: 'scrapjaw', text: 'FRIENDS. SNACKS ARE FREE. PLEASE BRING BACK THE SPOON.' },
      { who: 'mentor', mood: 'happy', text: 'Best soup on Rustfall. Only a bit crunchy.' },
    ],
  },
];
