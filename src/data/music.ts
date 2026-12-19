/**
 * MUSIC: every song in the game, written as notes. Edit away!
 *
 * The band in src/game/band.ts plays these live. Their instruments are made
 * from math in src/systems/instruments.ts: banjo, marimba, brass, kazoo...
 *
 * How a song is written:
 *   - `band` says who plays. Every player has an instrument (`play`), and the
 *     ones who follow the chords also have a pattern (`does`) they repeat in
 *     every bar. Give two bars, split by |, and they take turns.
 *   - A song is made of PARTS, usually 8 bars long. Bars are split by |.
 *   - `chords`: one chord for each bar, or two: 'Am | F G'. 'Am' = A minor,
 *     'F' = F major, and 'G7', 'Dm7', 'Fmaj7', 'C6', 'Esus4', 'Bdim' work too.
 *   - `tune`: the notes. Each bar is shared out evenly between its notes, so
 *     most bars have 8 (and a waltz has 6).
 *       'C5' plays C in octave 5     '-' holds the note before it longer
 *       '.' is a rest (silence)      'F#4' and 'Bb4' are sharps and flats
 *   - In a pattern (`does`), numbers count up from the chord's own note: 1 is
 *     the note itself, 3 and 5 are the rest of the chord, 8 is an octave up.
 *     'x' plays the whole chord. '>' slides into the next chord.
 *   - `order`: which parts to play. 'A+2' plays part A two half steps higher,
 *     which is the oldest trick there is for a big finish.
 *
 * How to write a CATCHY one: make up a tiny rhythm, play it twice, change it
 * the third time, and finish somewhere that feels like home. Leave gaps!
 *
 * A secret: the Night-Light song (src/data/worlds/ark/music.ts) is hidden in
 * the title tune, the galaxy map, the Night Run, the Countess's waltz, the
 * Snooze and Lord Snooze's fight. Can you hear it?
 */
import { BEATS, FILLS, type Song } from './musicKit';
import { WORLD_SONGS } from './worlds';

export type { Song, SongPart } from './musicKit';

/**
 * The shared songs (title, menus, bosses, races, level clear) and Rustfall's songs.
 * The other worlds keep their songs in their own folder: src/data/worlds/<world>/music.ts.
 */
const MAIN_SONGS: Song[] = [
  {
    // A music box in the dark... then somebody finds the switch!
    id: 'title',
    name: 'Lights Out!',
    bpm: 138,
    echo: 0.2,
    room: 0.25,
    loop: true,
    band: {
      lead: { play: 'brass' },
      under: { play: 'brass' },
      answer: { play: 'strings' },
      chords: { play: 'guitar', does: 'x . x x . x x .' },
      twinkle: { play: 'glock', does: '8 5 10 5 8 5 10 5', loud: 0.7 },
      bass: { play: 'buzzBass', does: '1 1 1 1 1 1 1 1|1 1 1 1 1 1 1 >' },
      drums: BEATS.rock,
      fill: FILLS.toms,
      crash: true,
    },
    order: ['Dark', 'Verse', 'Chorus', 'Verse', 'Bridge', 'Chorus', 'Chorus+2'],
    parts: {
      Dark: {
        chords: 'C | G | F | C',
        tune: 'E5 - G5 - E5 - C5 - | D5 - - - B4 - G4 - | C5 - A4 - F4 - A4 - | G4 - - - . . . .',
        band: { lead: { play: 'musicBox' }, under: null, chords: { play: 'glowPad', does: 'x - - - - - - -', loud: 0.7 }, twinkle: null, bass: null, drums: { tick: 'x... x... x... x...' }, fill: FILLS.roll, crash: false },
      },
      Verse: {
        chords: 'Am | Am | F | G | Am | Am | F | G',
        tune: `A4 . C5 A4 . E5 - . | . D5 - C5 . A4 . . | A4 . C5 A4 . F5 - . | . E5 - D5 . B4 . . |
               A4 . C5 A4 . E5 - . | . D5 - E5 . G5 - . | A5 - G5 - F5 - C5 - | D5 - E5 - F5 - G5 -`,
        band: { lead: { play: 'twang' }, under: null, chords: { play: 'organ', does: '. . x . . . x .', loud: 0.7 }, drums: BEATS.drive, fill: FILLS.roll },
      },
      Chorus: {
        chords: 'C | G | Am | F | C | G | F | G C',
        tune: `E5 - - G5 - - E5 C5 | D5 - - B4 - - G4 . | C5 - - E5 - - C5 A4 | A4 - C5 - D5 - E5 F5 |
               E5 - - G5 - - E5 C5 | D5 - - G5 - - B5 - | A5 - G5 F5 - E5 D5 - | D5 - E5 D5 C5 - . G4`,
        answer: 'G4 - - - - - - - | G4 - - - - - - - | E4 - - - - - - - | F4 - - - - - - - | G4 - - - - - - - | B4 - - - - - - - | C5 - - - - - - - | B4 - - - G4 - - -',
      },
      Bridge: {
        chords: 'F | G | Em | Am | F | G | C | G',
        tune: `A5 - . A5 - . G5 F5 | G5 - - D5 - - . . | G5 - . G5 - . F5 E5 | E5 - - C5 - - . . |
               A5 - . A5 - . G5 F5 | G5 - - B5 - - D6 - | C6 - - - - - - - | B5 - - - . . . G4`,
        answer: '. . . . . . . . | . . . . . B5 A5 G5 | . . . . . . . . | . . . . . A5 G5 E5 | . . . . . . . . | . . . . . . . . | . . . . G5 E5 G5 C6 | . . . . . . . .',
        band: { lead: { play: 'zoom', loud: 1.1 }, answer: { play: 'glock', loud: 0.9 } },
      },
    },
  },
  {
    // December only (src/systems/holiday.ts): a wobbly brass band in woolly hats
    id: 'holiday',
    name: 'Mittens for Robots',
    bpm: 126,
    swing: 0.7,
    echo: 0.14,
    room: 0.3,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      under: null,
      answer: { play: 'glock' },
      chords: { play: 'pizzicato', does: '. . x . . . x .' },
      twinkle: null,
      bass: { play: 'tuba', does: '1 . . . 5 . . .' },
      drums: { sleigh: 'x.x. x.x. x.x. x.xo', kick: 'x... .... x... ....', brush: '.... x... .... x...' },
      fill: { sleigh: 'x.x. x.x. xxxx X...', kick: 'x... .... x... ....', rattle: '.... x... x.xo xxx.' },
    },
    order: ['Bells', 'A', 'A2', 'Big', 'Ding', 'Hush', 'A2', 'Big', 'Big+2'],
    parts: {
      // Here they come, down the road
      Bells: {
        chords: 'G | D7',
        tune: 'D6 . B5 . G5 . B5 . | A5 . F#5 . D5 . . .',
        band: { lead: { play: 'glock' }, chords: null, bass: null, drums: { sleigh: 'x.x. x.x. x.x. x.xo' } },
      },
      A: {
        chords: 'G | G | Am | D7 | G | G7 | C Cm6 | G D7',
        tune: `B4 . D5 . G5 - F#5 E5 | D5 - B4 - . . . . | C5 . E5 . A5 - G5 E5 | F#5 - D5 - . . . . |
               B4 . D5 . G5 - F#5 G5 | B5 - G5 - F5 - . . | E5 . G5 C6 A5 . G5 Eb5 | D5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . G5 . B5 . | . . . . . . . . | . . . . A5 . C6 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . F#5 . A5 .',
      },
      A2: {
        chords: 'G | G | Am | D7 | G | G7 | C Cm6 | G',
        tune: `B4 . D5 . G5 - F#5 E5 | D5 - B4 - . . . . | C5 . E5 . A5 - G5 E5 | F#5 - D5 - . . . . |
               B4 . D5 . G5 - F#5 G5 | B5 - G5 - F5 - . . | E5 . G5 C6 A5 . G5 Eb5 | G5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . G5 . B5 . | . . . . . . . . | . . . . A5 . C6 . | . . . . . . . . | . . . . . . D6 B5 | . . . . . . . . | . . . . D6 . G6 .',
        band: { lead: { play: 'fiddle' }, under: { play: 'clarinet' }, twinkle: { play: 'banjo', does: '1 5 8 5 10 5 8 5', loud: 0.6 } },
      },
      // The bit to sing along to
      Big: {
        chords: 'G | B7 | C | Cm6 | G | E7 | Am7 D7 | G',
        tune: `D5 - - B4 D5 - G5 - | F#5 - - D#5 B4 - . . | E5 - - C5 E5 - G5 - | A5 - - G5 Eb5 - . . |
               D5 - - G5 B5 - D6 - | B5 - - G#5 E5 - . . | C6 . B5 A5 F#5 - A5 - | G5 - - - - - . .`,
        answer: '. . . . . . . . | . . . . . . B5 D#6 | . . . . . . . . | . . . . . . G5 C6 | . . . . . . . . | . . . . . . B5 E6 | . . . . . . . . | . . . . . . D6 G6',
        band: {
          lead: { play: 'brass' },
          under: { play: 'brass' },
          answer: { play: 'bell', loud: 0.8 },
          chords: { play: 'accordion', does: '. . x . . . x .', loud: 0.9 },
          twinkle: { play: 'glock', does: '8 . 10 . 12 . 10 .', loud: 0.5 },
          bass: { play: 'tuba', does: '1 . 3 . 5 . 3 .' },
          drums: { sleigh: 'x.x. x.x. x.x. x.xo', boom: 'x... .... x... ....', snare: '.... x... .... x..o' },
          fill: { sleigh: 'x.x. x.x. xxxx X...', boom: 'x... .... x... ....', snare: '.... x... x.xo xxxX' },
          crash: true,
        },
      },
      // Ding! (Somebody at the door.) Ding!
      Ding: {
        chords: 'C | G | D7 | G | C | G | A7 | D7',
        tune: `E5 - G5 - C6 - - . | B5 . G5 . D5 - . . | F#5 - A5 - C6 - - . | B5 . G5 . . . . . |
               E5 - G5 - C6 - B5 C6 | D6 - B5 - G5 - . . | E5 . G5 . C#6 - B5 A5 | F#5 - A5 - D6 - . .`,
        answer: '. . . . . . . . | . . . . . . D6 D6 | . . . . . . . . | . . . . G6 . G6 . | . . . . . . . . | . . . . . . D6 D6 | . . . . . . . . | . . . . . . A5 A5',
        band: { lead: { play: 'whistle' }, answer: { play: 'bell' }, chords: { play: 'ukulele', does: '. x . x . x . x' } },
      },
      // Shh. Snow
      Hush: {
        chords: 'Em | Bm | C | G | Em | Bm | Am7 | D7',
        tune: `G5 - - - B5 - A5 G5 | F#5 - - - D5 - - - | E5 - - - G5 - F#5 E5 | D5 - - - - - . . |
               G5 - - - B5 - A5 G5 | F#5 - - - B5 - - - | C6 - B5 - A5 - G5 - | F#5 - - - A5 - - -`,
        band: {
          lead: { play: 'musicBox', loud: 1.3 },
          under: { play: 'choir', loud: 1.1 },
          chords: { play: 'glowPad', does: 'x - - - - - - -', loud: 0.7 },
          twinkle: { play: 'harp', does: '1 5 8 10 12 10 8 5', loud: 0.7 },
          bass: { play: 'roundBass', does: '1 - - - - - - -' },
          drums: { sleigh: 'o... o... o... o...' },
        },
      },
    },
  },
  {
    // Pottering about with a spanner. It's on a lot, so it's easy company
    id: 'hangar',
    name: 'Tighten the Wobbly Bit',
    bpm: 104,
    swing: 0.8,
    echo: 0.12,
    room: 0.2,
    loop: true,
    band: {
      lead: { play: 'vibes' },
      chords: { play: 'ukulele', does: '. x . x . x . x' },
      bass: { play: 'upright', does: '1 - . 1 3 - 5 6|1 - . 1 5 - 3 >' },
      drums: { ...BEATS.lazy, clank: '.... .... .... ....|.... .... .... ..o.' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2', 'C', 'B', 'A'],
    parts: {
      A: {
        chords: 'F | F | Bb | C7 | F | Dm | Gm C7 | F',
        tune: `F5 . A5 . C6 - A5 . | F5 . A5 . C6 - . . | D6 - C6 . Bb5 . A5 . | G5 - - - . . . C5 |
               F5 . A5 . C6 - A5 . | D6 . C6 A5 - F5 - . | G5 . A5 Bb5 - A5 G5 E5 | F5 - - . . . . .`,
      },
      A2: {
        chords: 'F | F | Bb | C7 | F | Dm | Gm C7 | F',
        tune: `F5 . A5 . C6 - A5 . | F5 . A5 . C6 - . . | D6 - C6 . Bb5 . A5 . | G5 - - - . . . C5 |
               F5 . A5 . C6 - A5 . | D6 . C6 A5 - F5 - . | G5 . A5 Bb5 - A5 G5 E5 | F5 - - . . . . .`,
        answer: '. . . . . . . . | . . . . . . A4 C5 | . . . . . . . . | . . E5 F5 G5 - . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . C5 C5 A4 . F4 .',
        band: { lead: { play: 'clarinet' }, under: { play: 'vibes' }, answer: { play: 'kazoo', loud: 0.7 } },
      },
      B: {
        chords: 'Bb | F | Bb | F | Gm | Am | Bb | C7',
        tune: `D6 - . Bb5 . . D6 - | C6 - . A5 . . F5 - | D6 - . Bb5 . . D6 F6 | C6 - - - - . . . |
               Bb5 A5 G5 - . D5 - . | C6 Bb5 A5 - . E5 - . | D6 C6 Bb5 - D6 C6 Bb5 - | C6 - G5 - E5 - C5 -`,
        band: { under: { play: 'vibes' }, chords: { play: 'glowKeys', does: 'x - . x . . x .' } },
      },
      C: {
        chords: 'Dm | Bb | F | C | Dm | Bb | Gm | C7',
        tune: `A5 - - - D5 - F5 - | D6 - - - - - C6 Bb5 | A5 - - - F5 - A5 - | G5 - - - - - - - |
               A5 - - - D5 - F5 - | D6 - - - F6 - D6 - | Bb5 - A5 - G5 - A5 - | G5 - - - . . . .`,
        band: { lead: { play: 'whistle' }, twinkle: { play: 'guitar', does: '1 5 8 5 10 5 8 5' }, chords: null },
      },
    },
  },
  {
    // The galaxy map: all those little lights, and you could go to any of them
    id: 'map',
    name: 'So Many Stars',
    bpm: 112,
    echo: 0.3,
    room: 0.45,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'flute' },
      answer: { play: 'glock', loud: 0.9 },
      chords: { play: 'strings', does: 'x - - - - - - -' },
      twinkle: { play: 'harp', does: '1 5 8 10 12 10 8 5' },
      bass: { play: 'roundBass', does: '1 - - 1 5 - - -|1 - - 1 5 - 8 -' },
      drums: { shaker: 'o.x. o.x. o.x. o.x.', kick: 'x... .... x... ....', rim: '.... x... .... x...' },
      fill: FILLS.soft,
    },
    order: ['A', 'B', 'A', 'Dot', 'B'],
    parts: {
      A: {
        chords: 'D | A | Bm | G | D | A | G | A',
        tune: `A4 - D5 - F#5 - - E5 | E5 - - - - - C#5 D5 | D5 - F#5 - B5 - - A5 | G5 - - - - - . . |
               A4 - D5 - F#5 - - E5 | E5 - - - A5 - - - | B5 - A5 - G5 - F#5 - | E5 - - - - - . .`,
        answer: '. . . . . . . . | . . A5 C#6 E6 - . . | . . . . . . . . | . . B5 D6 G6 - . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . A5 C#6 E6 - . .',
      },
      B: {
        chords: 'G | A | F#m | Bm | G | A | D | D',
        tune: `B5 - - A5 G5 - F#5 G5 | A5 - - E5 - - . . | A5 - - G5 F#5 - E5 F#5 | D5 - - - - - . . |
               B5 - - A5 G5 - B5 - | C#6 - - - A5 - C#6 - | D6 - - - - - - - | - - . . . . . .`,
        answer: '. . . . . . . . | . . . . . E6 C#6 A5 | . . . . . . . . | . . . . . D6 B5 F#5 | . . . . . . . . | . . . . . . . . | . . F#5 A5 D6 - . . | . . F#6 - D6 - A5 -',
        band: { under: { play: 'choir', loud: 1.3 } },
      },
      Dot: {
        chords: 'D | A | G | D | G | D | A | D',
        tune: `F#5 - A5 - F#5 - D5 - | E5 - - - C#5 - A4 - | D5 - B4 - G4 - B4 - | A4 - - - . . . . |
               B4 - D5 - G5 - D5 - | F#5 - - - D5 - A4 - | C#5 - E5 - A5 - E5 - | D5 - - - . . . .`,
        band: { lead: { play: 'musicBox' }, drums: null, chords: { play: 'choir', does: 'x - - - - - - -' }, bass: { play: 'roundBass', does: '1 - - - - - - -' } },
      },
    },
  },
  {
    // Lantern Station: slippers, biscuits, and a kettle that's nearly boiled
    id: 'station',
    name: "Kettle's On",
    bpm: 126,
    swing: 1,
    echo: 0.08,
    room: 0.25,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      chords: { play: 'glowKeys', does: 'x - . x . . . .|. . x - . . x .' },
      bass: { play: 'upright', does: '1 - 3 - 5 - 6 -|8 - 5 - 3 - > -' },
      drums: BEATS.swing,
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A'],
    parts: {
      A: {
        chords: 'Fmaj7 | Dm7 | Gm7 | C7 | Fmaj7 | Dm7 | Gm7 C7 | F6',
        tune: `C5 D5 F5 - A5 - - G5 | F5 - D5 - . . . . | D5 F5 G5 - Bb5 - - A5 | G5 - E5 - . . . . |
               C5 D5 F5 - A5 - - C6 | A5 - F5 - . . D5 F5 | G5 - Bb5 A5 G5 - E5 - | F5 - - . . . . .`,
      },
      A2: {
        chords: 'Fmaj7 | Dm7 | Gm7 | C7 | Fmaj7 | Dm7 | Gm7 C7 | F6',
        tune: `C5 D5 F5 - A5 - - G5 | F5 - D5 - . . . . | D5 F5 G5 - Bb5 - - A5 | G5 - E5 - . . . . |
               C5 D5 F5 - A5 - - C6 | A5 - F5 - . . D5 F5 | G5 - Bb5 A5 G5 - E5 - | F5 - - . . . . .`,
        answer: '. . . . . . . . | . . . . A5 F5 A5 . | . . . . . . . . | . . . . Bb5 G5 Bb5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . C6 A5 . F5 .',
        band: { lead: { play: 'whistle' }, answer: { play: 'glowKeys' } },
      },
      B: {
        chords: 'Bbmaj7 | Bbm6 | Am7 | D7 | Gm7 | C7 | F6 | C7',
        tune: `D6 - - - C6 Bb5 - A5 | G5 - - - . . . . | C6 - - - Bb5 A5 - G5 | F#5 - - - . . . . |
               Bb5 - A5 G5 - D5 - . | E5 - G5 Bb5 - A5 - G5 | F5 - - - . . C5 D5 | E5 - G5 - Bb5 - . .`,
        band: { lead: { play: 'vibes' } },
      },
    },
  },
  {
    // Rustfall: a surf guitar, a banjo, and a lot of sand
    id: 'rustfall',
    name: 'Party Crashers',
    bpm: 146,
    echo: 0.25,
    room: 0.25,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'twang' },
      chords: { play: 'banjo', does: '. x . x . x . x' },
      bass: { play: 'upright', does: '1 . 5 . 1 . 5 .|1 . 5 . 1 . 3 >' },
      drums: BEATS.train,
      fill: FILLS.roll,
      crash: true,
    },
    order: ['A', 'A', 'B', 'A', 'C', 'B'],
    parts: {
      A: {
        chords: 'Em | Em | C | D | Em | Em | C D | Em',
        tune: `E5 . E5 G5 . E5 D5 . | B4 . D5 E5 - . . . | E5 . E5 G5 . E5 C5 . | D5 . E5 D5 - . B4 D5 |
               E5 . E5 G5 . E5 D5 . | B4 . D5 E5 - . G5 - | A5 - G5 E5 F#5 - E5 D5 | E5 - - . . . . .`,
      },
      B: {
        chords: 'G | D | Em | C | G | D | C D | G',
        tune: `B5 - - A5 G5 - D5 - | A5 - - G5 F#5 - D5 - | G5 - - F#5 E5 - B4 - | E5 - G5 - E5 - C5 - |
               B5 - - A5 G5 - D5 - | A5 - - B5 A5 - F#5 - | G5 E5 C5 E5 F#5 D5 F#5 A5 | G5 - - - . . . .`,
        band: { lead: { play: 'fiddle' }, under: { play: 'accordion' }, chords: { play: 'guitar', does: 'x . x x . x x .' }, drums: BEATS.rock },
      },
      C: {
        chords: 'Am | Em | Am | Em | C | G | Am | B7',
        tune: `A4 C5 E5 C5 A5 - E5 . | B4 E5 G5 E5 B5 - G5 . | A4 C5 E5 C5 A5 - C6 . | B5 - G5 - E5 - . . |
               C5 E5 G5 E5 C6 - G5 . | B4 D5 G5 D5 B5 - G5 . | C6 - A5 - E5 - A5 - | B5 - F#5 - D#5 - B4 -`,
        band: { lead: { play: 'banjo', loud: 1.3 }, chords: { play: 'pizzicato', does: 'x . . . x . . .' } },
      },
    },
  },
  {
    // Lantern Canyon: somebody whistling, and the rocks whistling back
    id: 'canyon',
    name: 'Follow the Lanterns',
    bpm: 98,
    swing: 0.35,
    echo: 0.5,
    room: 0.5,
    loop: true,
    band: {
      lead: { play: 'whistle' },
      twinkle: { play: 'guitar', does: '1 5 8 5 10 5 8 5' },
      bass: { play: 'upright', does: '1 - . 1 5 - . .' },
      drums: { block: 'x... ..x. x... ..x.', lowBlock: '..x. x... ..x. x...', shaker: 'o.o. o.o. o.o. o.o.', kick: 'x... .... .... ....' },
      fill: FILLS.soft,
    },
    order: ['A', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Dm | Dm | Bb | F | Gm | Dm | A | A7',
        tune: `D5 - A5 - - - G5 F5 | E5 - F5 - D5 - - - | D5 - Bb5 - - - A5 G5 | A5 - - - F5 - C5 - |
               Bb4 - D5 - G5 - - F5 | F5 - E5 - D5 - - - | E5 - - - C#5 - E5 - | A4 - - - - - . .`,
      },
      A2: {
        chords: 'Dm | Dm | Bb | F | Gm | Dm | A | A7',
        tune: `D5 - A5 - - - G5 F5 | E5 - F5 - D5 - - - | D5 - Bb5 - - - A5 G5 | A5 - - - F5 - C5 - |
               Bb4 - D5 - G5 - - F5 | F5 - E5 - D5 - - - | E5 - - - C#5 - E5 - | A4 - - - - - . .`,
        band: { lead: { play: 'twang' }, under: { play: 'whistle', octave: 1, loud: 0.8 }, chords: { play: 'strings', does: 'x - - - - - - -' } },
      },
      B: {
        chords: 'F | C | Bb | F | Gm | Dm | Bb C | Dm',
        tune: `C6 - A5 - F5 - A5 - | G5 - - - E5 - C5 - | D5 - F5 - Bb5 - A5 G5 | A5 - - - - - . . |
               Bb5 - G5 - D5 - G5 - | A5 - F5 - D5 - . . | F5 - D5 - G5 - E5 - | D5 - - - - - . .`,
        band: { under: { play: 'choir', loud: 1.4 }, chords: { play: 'strings', does: 'x - - - - - - -' }, drums: { ...BEATS.lazy, block: 'x... ..x. x... ..x.', lowBlock: '..x. x... ..x. x...' } },
      },
    },
  },
  {
    // Scrap Storm: a barn dance in a hurricane
    id: 'storm',
    name: 'Hold Onto Your Bolts',
    bpm: 168,
    echo: 0.1,
    room: 0.25,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'fiddle' },
      chords: { play: 'guitar', does: '. . x . . . x .' },
      bass: { play: 'upright', does: '1 . . . 5 . . .|1 . . . 5 . > .' },
      drums: { ...BEATS.train, tambourine: '..o. ..x. ..o. ..x.' },
      fill: FILLS.roll,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B+2'],
    parts: {
      A: {
        chords: 'Am | G | Am | Em | Am | G | F G | Am',
        tune: `A5 E5 C5 E5 A5 - B5 C6 | B5 G5 D5 G5 B5 - . . | A5 E5 C5 E5 A5 - C6 E6 | D6 C6 B5 A5 G5 - E5 . |
               A5 E5 C5 E5 A5 - B5 C6 | B5 G5 D5 G5 B5 - D6 - | C6 A5 F5 A5 B5 G5 D5 B5 | A5 - A5 - A5 - . .`,
      },
      A2: {
        chords: 'Am | G | Am | Em | Am | G | F G | Am',
        tune: `A5 E5 C5 E5 A5 - B5 C6 | B5 G5 D5 G5 B5 - . . | A5 E5 C5 E5 A5 - C6 E6 | D6 C6 B5 A5 G5 - E5 . |
               A5 E5 C5 E5 A5 - B5 C6 | B5 G5 D5 G5 B5 - D6 - | C6 A5 F5 A5 B5 G5 D5 B5 | A5 - A5 - A5 - . .`,
        band: { under: { play: 'accordion' }, twinkle: { play: 'banjo', does: '1 5 8 10 5 8 10 5' } },
      },
      B: {
        chords: 'C | G | Am | F | C | G | F E | Am',
        tune: `E5 - - - D5 - C5 - | D5 - - - B4 - G4 - | C5 - - - B4 - A4 - | A4 - C5 - F5 - - - |
               E5 - - - D5 - C5 - | D5 - - - G5 - D5 - | C5 - A4 - B4 - G#4 - | A4 - - - - - . .`,
        answer: 'C6 G5 E5 G5 C6 G5 E5 G5 | B5 G5 D5 G5 B5 G5 D5 G5 | C6 A5 E5 A5 C6 A5 E5 A5 | C6 A5 F5 A5 C6 A5 F5 A5 | C6 G5 E5 G5 C6 G5 E5 G5 | B5 G5 D5 G5 B5 G5 D5 G5 | C6 A5 F5 A5 B5 G#5 E5 G#5 | A5 - - . . . . .',
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, answer: { play: 'fiddle', loud: 0.7 }, drums: BEATS.rock },
      },
    },
  },
  {
    // Sneaking up on somebody who can definitely hear you
    id: 'den',
    name: 'Tiptoe, Clank, Tiptoe',
    bpm: 122,
    echo: 0.15,
    room: 0.35,
    loud: 1.1,
    loop: true,
    band: {
      lead: { play: 'bassoon', loud: 1.1 },
      answer: { play: 'xylophone', loud: 1.1 },
      chords: { play: 'pizzicato', does: '. . x . . . x .' },
      bass: { play: 'upright', does: '1 - - 1 5 - 3 -' },
      drums: { ...BEATS.tiptoe, clank: '.... .... .... ....|x... .... .... ....' },
      fill: FILLS.soft,
    },
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: 'Cm | Cm | Fm | G7 | Cm | Cm | Fm G7 | Cm',
        tune: `C4 . Eb4 . G4 . Ab4 G4 | Eb4 . . . . . . . | F4 . Ab4 . C5 . B4 C5 | G4 . . . . . . . |
               C4 . Eb4 . G4 . Ab4 G4 | C5 . . . . . G4 . | Ab4 . F4 . B4 . G4 . | C4 . C4 . C4 . . .`,
        answer: '. . . . . . . . | . . C6 B5 C6 . G5 . | . . . . . . . . | . . F6 . D6 . B5 . | . . . . . . . . | . . Eb6 D6 Eb6 . C6 . | . . . . . . . . | . . . . . . G5 C6',
      },
      B: {
        chords: 'Ab | Eb | Fm | Cm | Ab | Eb | D7 | G7',
        tune: `C5 - - Eb5 Ab5 - G5 - | G5 - Eb5 - Bb4 - . . | Ab4 - C5 - F5 - Eb5 C5 | Eb5 - - - C5 - . . |
               C5 - - Eb5 Ab5 - Bb5 - | G5 - - - Bb5 - . . | A5 - F#5 - D5 - F#5 - | G5 - . G5 . G5 . .`,
        band: { lead: { play: 'clarinet' }, under: { play: 'bassoon' }, chords: { play: 'accordion', does: 'x . . x . . x .' } },
      },
    },
  },
  {
    // Every big boss without a song of its own
    id: 'boss',
    name: 'Here Comes a Big One',
    bpm: 158,
    echo: 0.12,
    room: 0.25,
    loud: 1.1,
    loop: true,
    band: {
      lead: { play: 'brass' },
      under: { play: 'brass' },
      chords: { play: 'zoom', does: 'x . . x . . x .' },
      bass: { play: 'buzzBass', does: '1 1 8 1 1 8 1 7|1 1 8 1 1 8 5 >' },
      drums: BEATS.stomp,
      fill: FILLS.toms,
      crash: true,
    },
    order: ['A', 'A', 'B', 'A', 'C', 'B'],
    parts: {
      A: {
        chords: 'Em | Em | G | A | Em | Em | C | B7',
        tune: `E5 . E5 . G5 . A5 Bb5 | B5 - - . . . . . | B5 . B5 . A5 . G5 A5 | E5 - - . . . . . |
               E5 . E5 . G5 . A5 Bb5 | B5 - - . . E6 - . | C6 - G5 - E5 - G5 - | F#5 - D#5 - B4 - . .`,
        answer: '. . . . . . . . | . . . . E6 . D6 B5 | . . . . . . . . | . . . . C#6 . A5 E5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . B5 .',
        band: { answer: { play: 'zoom' } },
      },
      B: {
        chords: 'C | D | Em | Em | C | D | G | B7',
        tune: `E5 - - G5 - - C6 - | D6 - - A5 - - F#5 - | G5 - - B5 - - E6 - | E6 - D6 - B5 - . . |
               E5 - - G5 - - C6 - | D6 - - A5 - - D6 - | B5 - - - D6 - - - | D#6 - - - B5 - . .`,
        band: { lead: { play: 'zoom' }, chords: { play: 'strings', does: 'x - - - x - - -' }, drums: BEATS.rock },
      },
      C: {
        chords: 'Em | F | Em | F | Em | F | G | B7',
        tune: `E4 . . E4 . . E4 . | F4 . . F4 . . A4 . | E4 . . E4 . . G4 . | F4 . . F4 . . C5 . |
               E4 . . G4 . . B4 . | F4 . . A4 . . C5 . | G4 . B4 . D5 . G5 . | F#5 . F#5 . F#5 - . .`,
        band: { lead: { play: 'tuba', loud: 1.1 }, under: null, chords: null, drums: { tom: 'x..x ..x. x..x ..x.', lowTom: '..x. x..x ..x. x..x', boom: 'x... .... x... ....' } },
      },
    },
  },
  {
    // The middle-sized bosses. Cheeky, not mighty
    id: 'mini',
    name: 'Uh Oh, Medium Robot',
    bpm: 166,
    echo: 0.08,
    room: 0.2,
    loop: true,
    band: {
      lead: { play: 'brass' },
      chords: { play: 'organ', does: '. x . x . x . x' },
      bass: { play: 'slap', does: '1 - 3 - 5 - 6 -|8 - 5 - 3 - > -' },
      drums: { kick: 'x... .... x... ....', snare: '.... x... .... x...', hat: '..x. ..x. ..x. ..x.', cowbell: '.... .... .... ....|.... .... .... x.x.' },
      fill: FILLS.stop,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2'],
    parts: {
      A: {
        chords: 'Am | Am | Dm | E7 | Am | Am | Dm E7 | Am',
        tune: `A4 C5 E5 . E5 . D5 E5 | C5 - A4 - . . . . | D5 F5 A5 . A5 . G5 A5 | E5 - - - . . . . |
               A4 C5 E5 . E5 . D5 E5 | A5 - E5 - . . C5 - | D5 . F5 . E5 . G#5 . | A5 . . A5 . . . .`,
      },
      A2: {
        chords: 'Am | Am | Dm | E7 | Am | Am | Dm E7 | Am',
        tune: `A4 C5 E5 . E5 . D5 E5 | C5 - A4 - . . . . | D5 F5 A5 . A5 . G5 A5 | E5 - - - . . . . |
               A4 C5 E5 . E5 . D5 E5 | A5 - E5 - . . C5 - | D5 . F5 . E5 . G#5 . | A5 . . A5 . . . .`,
        answer: '. . . . . . . . | . . . . A5 . A5 . | . . . . . . . . | . . . . B5 G#5 E5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . E5 A5 .',
        band: { under: { play: 'brass' }, answer: { play: 'kazoo' } },
      },
      B: {
        chords: 'F | C | F | C | Dm | Am | E | E7',
        tune: `A5 - - C6 . A5 . F5 | G5 - - E5 . . . . | A5 - - C6 . A5 . F5 | E5 - G5 - C6 - . . |
               D6 . C6 . A5 . F5 . | E5 . A5 . C6 . A5 . | B5 - G#5 - E5 - G#5 - | B5 - - - . . . .`,
        band: { lead: { play: 'organ' }, chords: { play: 'guitar', does: '. x . x . x . x' } },
      },
    },
  },
  {
    // Spark Runs: go go go go go
    id: 'race',
    name: "Last One There's a Rusty Bolt",
    bpm: 174,
    echo: 0.15,
    room: 0.12,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'chip' },
      chords: { play: 'zoom', does: '. . x . . . x .' },
      twinkle: { play: 'chip', does: '1 5 8 5 10 5 8 5', loud: 0.6 },
      bass: { play: 'buzzBass', does: '1 . 1 1 8 . 1 1|1 . 1 1 8 . 5 >' },
      drums: BEATS.disco,
      fill: FILLS.claps,
      crash: true,
    },
    order: ['A', 'A', 'B', 'A', 'B+2'],
    parts: {
      A: {
        chords: 'D | D | G | A | D | Bm | G | A',
        tune: `D5 F#5 A5 . A5 - F#5 . | D5 F#5 A5 . B5 - A5 . | G5 B5 D6 . D6 - B5 . | A5 . A5 . C#6 - - . |
               D5 F#5 A5 . A5 - F#5 . | B5 . A5 . F#5 . D5 . | G5 - A5 B5 - D6 - . | C#6 . A5 . E5 . A5 .`,
      },
      B: {
        chords: 'G | A | F#m | Bm | G | A | D | D',
        tune: `D6 - - B5 - - G5 - | C#6 - - A5 - - E5 - | C#6 - - A5 - - F#5 - | D6 - B5 - F#5 - - - |
               D6 - - B5 - - G5 - | E6 - - C#6 - - A5 - | D6 - . D6 . D6 . F#6 | D6 - - - . . . .`,
        band: { lead: { play: 'zoom', loud: 1.15 }, under: { play: 'chip' }, chords: { play: 'strings', does: 'x - - - - - - -' } },
      },
    },
  },
  {
    // Level clear! (About 7 seconds, and it doesn't loop)
    id: 'victory',
    name: 'Bolt-iful!',
    bpm: 150,
    echo: 0.15,
    room: 0.35,
    loud: 0.95,
    loop: false,
    band: {
      lead: { play: 'brass' },
      under: { play: 'brass' },
      answer: { play: 'glock', loud: 1.1 },
      chords: { play: 'strings', does: 'x - - - x - - -' },
      bass: { play: 'tuba', does: '1 . 1 1 5 . 5 .' },
      drums: BEATS.march,
      fill: { kick: 'x... .... x... ....', crash: '.... .... x... ....', snare: 'xxxx xxxx X... ....' },
      crash: true,
    },
    order: ['A'],
    parts: {
      A: {
        chords: 'C | F | G7 | C',
        tune: 'G4 . G4 G4 C5 - E5 - | F5 - A5 - C6 - A5 - | B5 - G5 B5 D6 - B5 - | C6 - - . C6 - - -',
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . G5 C6 E6 G6 - - -',
      },
    },
  },
];

/** Every song in the game: the shared ones, then each world's own. */
export const SONGS: Song[] = [...MAIN_SONGS, ...WORLD_SONGS];
