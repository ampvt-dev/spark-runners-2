/**
 * THE STORY: Spark Runners 2's opening, then a flashback to Rustfall.
 *
 * It's Freedom Day, a year after Spark Runners 1, and the stars start
 * switching off. Then robots crash the party and switch that off too! The
 * first level, Party Crashers, is Rustfall by Night (Chapter 1).
 *
 * The trail leads to the old canyon, so {mentor} tells you how it all began:
 * Spark Runners 1's other Rustfall levels, kept as a flashback until the
 * rest of Chapter 1 replaces them (milestone S4, design/sequel/spark-runners-2.md).
 *
 * Each scene plays once, at the right moment:
 *   prologue            → after you make a new pilot
 *   <level>-before      → the first time you launch that level
 *   <level>-after       → the first time you clear it
 *
 * Rules for writing lines (the tests check the first one):
 *   - 12 words or fewer per line.
 *   - Every scene has at least one joke.
 *   - Emperor Null and Scrapjaw talk in CAPITALS. They're robots. Loud ones.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 */
import type { StoryScene } from '../../types';

const NIGHT = 'Chapter 1: Rustfall by Night';
const CH1 = 'Flashback: Rustfall';

export const RUSTFALL_STORY: StoryScene[] = [
  {
    id: 'prologue',
    chapter: 'Spark Runners 2: Lights Out',
    title: 'Freedom Day',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Happy Freedom Day! I brought snacks. Mostly bolts.' },
      { who: 'mentor', mood: 'happy', text: 'One whole year without Emperor Null. Party time!' },
      { who: 'droid', mood: 'worried', text: 'Um. Did that star just... switch off?' },
      { who: 'mentor', mood: 'worried', text: "Stars don't switch off. Somebody switched it off." },
      { who: 'pilot', text: "Then we'll switch it back on. Suit up, {droid}!" },
      { who: 'droid', mood: 'panic', text: "I'm not scared of the dark. My lights are just wobbly." },
      { who: 'mentor', mood: 'worried', text: 'Hey! Who switched off my party lanterns?' },
      { who: 'droid', mood: 'worried', text: 'Robots! And they did not even bring a present!' },
    ],
  },

  // --- Rustfall 1: Party Crashers (Rustfall by Night) -------------------------------------
  {
    id: 'rustfall-1-before',
    chapter: NIGHT,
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
    chapter: NIGHT,
    title: 'Shiny Thieves',
    place: 'hangar',
    lines: [
      { who: 'mentor', mood: 'happy', text: 'Nice flying, {pilot}. The party is back on!' },
      { who: 'droid', mood: 'worried', text: 'Those Magpie Bots stole my favorite bolt. It was shiny.' },
      { who: 'mentor', text: "Magpies never steal for themselves. Somebody's collecting shiny things." },
      { who: 'pilot', text: 'Shiny things... like stars?' },
      { who: 'mentor', text: 'Spend that scrap in the Hangar. Bigger guns, kid.' },
    ],
  },

  // --- Rustfall 2: Crawler Canyon ---------------------------------------------------------
  {
    id: 'rustfall-2-before',
    chapter: CH1,
    title: 'Into the Canyon',
    place: 'rustfall',
    lines: [
      { who: 'mentor', text: 'They flew to the old canyon. Remember our first trip?' },
      { who: 'droid', mood: 'worried', text: 'Flashback time! Everybody look at the ceiling and go wobbly.' },
      { who: 'mentor', text: "Null's crawlers are digging in the canyon. Ground robots." },
      { who: 'droid', mood: 'worried', text: 'Robots on the ground AND in the sky? Rude.' },
      { who: 'pilot', text: 'Then we scrap both. Twice.' },
    ],
  },
  {
    id: 'rustfall-2-after',
    chapter: CH1,
    title: 'The Magnet Crane',
    place: 'rustfall',
    lines: [
      { who: 'null', mood: 'worried', text: 'A JUNKYARD KID IS BEATING MY ARMY? UNACCEPTABLE.' },
      { who: 'null', mood: 'happy', text: 'SEND THE MAGNET CRANE. IT LOVES SHINY SHIPS.' },
      { who: 'droid', mood: 'panic', text: 'We ARE a shiny ship! Why did we polish it?!' },
    ],
  },

  // --- Rustfall 3: Scrap Storm ------------------------------------------------------------
  {
    id: 'rustfall-3-before',
    chapter: CH1,
    title: 'Scrap Storm',
    place: 'rustfall',
    lines: [
      { who: 'mentor', mood: 'worried', text: "A scrap storm's coming. That crane is hiding inside it." },
      { who: 'mentor', text: "If it pulls you in, fly away hard. Don't argue." },
      { who: 'droid', text: 'I never argue with magnets. They always stick to their point.' },
    ],
  },
  {
    id: 'rustfall-3-after',
    chapter: CH1,
    title: 'A Clue',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The crane is down! I take back every scream.' },
      { who: 'mentor', text: "Its chip says it takes orders from Scrapjaw's Den." },
      { who: 'mentor', mood: 'worried', text: "Scrapjaw is Null's boss on Rustfall. Big jaw. Bad manners." },
      { who: 'pilot', text: "Then that's where we're going." },
    ],
  },

  // --- Rustfall 4: Scrapjaw's Den ---------------------------------------------------------
  {
    id: 'rustfall-4-before',
    chapter: CH1,
    title: "Scrapjaw's Den",
    place: 'rustfall',
    music: 'den',
    lines: [
      { who: 'scrapjaw', text: 'CHOMP. I EAT SHIPS FOR BREAKFAST. AND LUNCH. AND SNACKS.' },
      { who: 'droid', mood: 'worried', text: 'Does he ever eat vegetables? That could be his weakness.' },
      { who: 'mentor', text: 'Fill your Spark meter, then tap Spark Burst. Kaboom.' },
      { who: 'pilot', text: "Rustfall is our home. Let's take it back." },
    ],
  },
  {
    id: 'rustfall-4-after',
    chapter: CH1,
    title: 'Rustfall Is Free',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Scrapjaw is scrap! Rustfall is free!' },
      { who: 'mentor', mood: 'happy', text: "Proud of you, {pilot}. Don't tell anyone I said that." },
      { who: 'null', mood: 'worried', text: 'MY BEST JUNKYARD ROBOT... BEATEN BY A TAPE SHIP?' },
      { who: 'null', text: 'ENJOY YOUR LITTLE PLANET. THE REST OF THE GALAXY IS MINE.' },
      { who: 'droid', mood: 'worried', text: 'The REST of the galaxy? That sounds like a lot.' },
      { who: 'mentor', text: "Then we chase him. First stop: the ice moon, Frostline." },
      { who: 'droid', mood: 'worried', text: 'Ice moon? Nobody told me to pack a scarf!' },
    ],
    ending: 'End of Chapter 1\nNext stop: Frostline!',
  },
  {
    id: 'rustfall-vault-before',
    chapter: CH1,
    title: 'Secret: The Junk Vault',
    place: 'rustfall',
    lines: [
      { who: 'droid', mood: 'happy', text: 'All three gold drones! A secret door just opened!' },
      { who: 'mentor', text: 'The Junk Vault. I hid my best scrap in there.' },
      { who: 'mentor', mood: 'happy', text: 'Grab all you can carry. Then grab some more.' },
      { who: 'droid', text: "I'll keep it secret. My lips are sealed. I don't have lips." },
    ],
  },
  {
    id: 'rustfall-vault-after',
    chapter: CH1,
    title: 'Treasure!',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'So much scrap! Can I roll around in it?' },
      { who: 'mentor', text: "Spend it well, {pilot}. Null won't wait forever." },
      { who: 'pilot', text: 'First stop: the Hangar!' },
    ],
  },
];
