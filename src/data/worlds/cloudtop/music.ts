/**
 * CLOUDTOP ISLES' SONGS. (How to write a song: src/data/music.ts.)
 *
 * The islands' band: a fiddle, a flute, a harp, and a very posh harpsichord.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const CLOUDTOP_SONGS: Song[] = [
  {
    // Big, breezy and a bit wobbly, like dancing on a rope bridge
    id: 'cloudtop',
    name: 'Mind the Gap',
    bpm: 124,
    swing: 1,
    echo: 0.2,
    room: 0.35,
    loud: 0.8,
    loop: true,
    band: {
      lead: { play: 'fiddle' },
      chords: { play: 'guitar', does: 'x . x x . x x .' },
      bass: { play: 'upright', does: '1 - . 1 5 - . 5|1 - . 1 5 - 3 >' },
      drums: { kick: 'x... ..o. x... ..o.', tambourine: 'o.x. o.x. o.x. o.x.', brush: '.... x... .... x...' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'D | D | G | A | D | D | G A | D',
        tune: `A5 - F#5 A5 D6 - A5 - | F#5 - D5 F#5 A5 - . . | G5 - B5 D6 - B5 G5 - | A5 - - E5 - - . . |
               A5 - F#5 A5 D6 - A5 - | B5 - D6 A5 F#5 - . . | G5 - B5 - A5 - C#5 - | D5 - - - . . . .`,
      },
      A2: {
        chords: 'D | D | G | A | D | D | G A | D',
        tune: `A5 - F#5 A5 D6 - A5 - | F#5 - D5 F#5 A5 - . . | G5 - B5 D6 - B5 G5 - | A5 - - E5 - - . . |
               A5 - F#5 A5 D6 - A5 - | B5 - D6 A5 F#5 - . . | G5 - B5 - A5 - C#5 - | D5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . D6 C#6 A5 | . . . . . . . . | . . . . . C#6 B5 A5 | . . . . . . . . | . . . . . D6 E6 F#6 | . . . . . . . . | . . . F#5 A5 - D6 -',
        band: { lead: { play: 'flute' }, under: { play: 'fiddle' }, answer: { play: 'fiddle' }, twinkle: { play: 'harp', does: '1 5 8 10 12 10 8 5' } },
      },
      B: {
        chords: 'Bm | G | D | A | Bm | G | A | A7',
        tune: `D6 - - C#6 B5 - F#5 - | G5 - - A5 B5 - - - | A5 - - B5 A5 - F#5 - | E5 - - - - - . . |
               D6 - - C#6 B5 - F#5 - | G5 - B5 - D6 - - - | E6 - - D6 C#6 - B5 - | A5 - - - . . . .`,
        band: { under: { play: 'strings', loud: 1.2 }, chords: { play: 'strings', does: 'x - - - - - - -' }, twinkle: { play: 'harp', does: '1 5 8 10 12 10 8 5' } },
      },
    },
  },
  {
    // The chase: a tinkly old piano, a runaway pelican, and knock knock knock on every door
    id: 'special-delivery',
    name: 'Return to Sender',
    bpm: 180,
    echo: 0.05,
    room: 0.2,
    loud: 0.9,
    loop: true,
    band: {
      lead: { play: 'piano' },
      chords: { play: 'piano', does: '. x . x . x . x' },
      bass: { play: 'tuba', does: '1 . 5 . 1 . 5 .|1 . 5 . 1 . 3 >' },
      drums: { kick: 'x... x... x... x...', brush: '..x. ..x. ..x. ..x.', block: '.... .... .... ....|.... .... x.x. x...' },
      fill: { snare: 'x... x... xx.x x...', kick: 'x... x... x... ....' },
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B2'],
    parts: {
      A: {
        chords: 'G | G | C | G | A7 | A7 | D7 | D7 G',
        tune: `D5 D#5 E5 G5 . E5 G5 . | D5 D#5 E5 B5 . G5 . . | E5 G5 C6 . G5 . E5 . | D5 . G5 . B5 . . . |
               C#5 D5 E5 A5 . G5 E5 . | C#5 D5 E5 C#6 . A5 . . | D6 . C6 . A5 . F#5 . | A5 . F#5 . G5 . . .`,
      },
      A2: {
        chords: 'G | G | C | G | A7 | A7 | D7 | D7 G',
        tune: `D5 D#5 E5 G5 . E5 G5 . | D5 D#5 E5 B5 . G5 . . | E5 G5 C6 . G5 . E5 . | D5 . G5 . B5 . . . |
               C#5 D5 E5 A5 . G5 E5 . | C#5 D5 E5 C#6 . A5 . . | D6 . C6 . A5 . F#5 . | A5 . F#5 . G5 . . .`,
        answer: '. . . . . . . . | . . . . . . G5 B5 | . . . . . . . . | . . . . . D6 G6 . | . . . . . . . . | . . . . . . A5 C#6 | . . . . . . . . | . . . . . . G5 .',
        band: { under: { play: 'clarinet' }, answer: { play: 'xylophone' } },
      },
      B: {
        chords: 'Em | B7 | Em | B7 | C | G | A7 | D7',
        tune: `E5 . E5 E5 G5 . B5 . | B5 . A5 A5 F#5 . D#5 . | E5 . E5 E5 G5 . E6 . | D#6 - B5 - . . . . |
               E6 . C6 . G5 . C6 . | D6 . B5 . G5 . B5 . | C#6 - A5 - E5 - G5 - | F#5 . A5 . D6 . . .`,
        band: { lead: { play: 'brass', loud: 1.1 }, under: { play: 'brass' } },
      },
      B2: {
        chords: 'Em | B7 | Em | B7 | C | G | A7 | D7',
        tune: `E5 . E5 E5 G5 . B5 . | B5 . A5 A5 F#5 . D#5 . | E5 . E5 E5 G5 . E6 . | D#6 - B5 - . . . . |
               E6 . C6 . G5 . C6 . | D6 . B5 . G5 . B5 . | C#6 - A5 - E5 - G5 - | F#5 . A5 . D6 . . .`,
        band: { lead: { play: 'fiddle' }, under: { play: 'piano', loud: 1.2 }, twinkle: { play: 'pizzicato', does: '8 5 8 5 8 5 8 5' } },
      },
    },
  },
  {
    // Lighthouse Row: a slow sea song. Every bar goes one long, two short, like the light
    id: 'lighthouse',
    name: 'One Long, Two Short',
    bpm: 112,
    beats: 3,
    echo: 0.3,
    room: 0.5,
    loud: 1.05,
    loop: true,
    band: {
      lead: { play: 'accordion', loud: 0.9 },
      chords: { play: 'guitar', does: '. . x . x .' },
      bass: { play: 'upright', does: '1 - - - 5 -' },
      drums: { ting: 'o... .... ....|.... .... ....', brush: '.... o... o...', kick: 'o... .... ....' },
    },
    order: ['A', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Em | G | D | Em | C | G | B7 | Em',
        tune: `B4 - - - E5 F#5 | G5 - - - F#5 G5 | A5 - - - F#5 D5 | E5 - - - . . |
               E5 - - - G5 A5 | B5 - - - A5 G5 | F#5 - - - D#5 B4 | E5 - - - . .`,
      },
      A2: {
        chords: 'Em | G | D | Em | C | G | B7 | Em',
        tune: `B4 - - - E5 F#5 | G5 - - - F#5 G5 | A5 - - - F#5 D5 | E5 - - - . . |
               E5 - - - G5 A5 | B5 - - - A5 G5 | F#5 - - - D#5 B4 | E5 - - - . .`,
        answer: '. . . . . . | . . . . . . | . . . . . . | . . G5 - B5 - | . . . . . . | . . . . . . | . . . . . . | . . G5 - E6 -',
        band: { lead: { play: 'flute' }, under: { play: 'accordion' }, answer: { play: 'bell', loud: 0.8 }, chords: { play: 'strings', does: 'x - - - - -' } },
      },
      B: {
        chords: 'C | D | G | Em | C | D | Em | Em',
        tune: `C6 - - - B5 A5 | A5 - - - G5 F#5 | B5 - - - A5 G5 | G5 - - - F#5 E5 |
               C6 - - - B5 C6 | D6 - - - A5 D6 | E6 - - - - - | B5 - - - . .`,
        band: { under: { play: 'choir', loud: 1.4 }, twinkle: { play: 'harp', does: '1 5 8 10 8 5' } },
      },
    },
  },
  {
    // The Baron's song: very grand, very golden. "Cock-a-doodle-DOOO!" "I'm NOT a chicken!"
    id: 'baron',
    name: 'Not a Chicken',
    bpm: 142,
    echo: 0.08,
    room: 0.4,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'harpsichord' },
      chords: { play: 'strings', does: 'x - - - x - - -' },
      bass: { play: 'bassoon', does: '1 - 5 - 1 - 3 -|1 - 5 - 3 - > -', loud: 0.9 },
      drums: { ...BEATS.march, crash: '.... .... .... ....' },
      fill: FILLS.roll,
      crash: true,
    },
    order: ['A', 'B', 'A2', 'B2'],
    parts: {
      A: {
        chords: 'Dm | Gm | C | F | Bb | Edim | A7 | Dm',
        tune: `D5 . F5 . A5 - - F5 | G5 - - F5 D5 - Bb4 - | C5 . E5 . G5 - - E5 | F5 - - E5 C5 - A4 - |
               Bb4 . D5 . F5 - - D5 | E5 - - D5 Bb4 - G4 - | A4 . C#5 . E5 . G5 . | F5 - E5 - D5 - . .`,
        band: { under: { play: 'harpsichord' } },
      },
      A2: {
        chords: 'Dm | Gm | C | F | Bb | Edim | A7 | Dm',
        tune: `D5 . F5 . A5 - - F5 | G5 - - F5 D5 - Bb4 - | C5 . E5 . G5 - - E5 | F5 - - E5 C5 - A4 - |
               Bb4 . D5 . F5 - - D5 | E5 - - D5 Bb4 - G4 - | A4 . C#5 . E5 . G5 . | F5 - E5 - D5 - . .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, twinkle: { play: 'harpsichord', does: '1 5 8 10 12 10 8 5 1 5 8 10 12 10 8 5' } },
      },
      B: {
        chords: 'F | C | Dm | A7 | Bb | F | Gm | A7',
        tune: `A5 A5 A5 C6 - - - A5 | G5 G5 G5 C6 - - - . | A5 A5 A5 D6 - - - A5 | G5 - E5 - C#5 - . . |
               Bb5 Bb5 Bb5 D6 - - - Bb5 | A5 A5 A5 C6 - - - . | Bb5 - A5 - G5 - D5 - | E5 - C#5 - A4 - . .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, twinkle: { play: 'harpsichord', does: '1 5 8 5 10 5 8 5' } },
      },
      B2: {
        chords: 'F | C | Dm | A7 | Bb | F | Gm | A7',
        tune: `A5 A5 A5 C6 - - - A5 | G5 G5 G5 C6 - - - . | A5 A5 A5 D6 - - - A5 | G5 - E5 - C#5 - . . |
               Bb5 Bb5 Bb5 D6 - - - Bb5 | A5 A5 A5 C6 - - - . | Bb5 - A5 - G5 - D5 - | E5 - C#5 - A4 - . .`,
        answer: '. . . . C5 C5 C5 F5 | . . . . E5 E5 E5 G5 | . . . . D5 D5 D5 F5 | . . . . . . . . | . . . . D5 D5 D5 F5 | . . . . C5 C5 C5 F5 | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'kazoo', loud: 0.9 }, under: { play: 'brass' }, answer: { play: 'brass' }, twinkle: { play: 'harpsichord', does: '1 5 8 5 10 5 8 5' } },
      },
    },
  },
  {
    // Cloud Nine: a lullaby for sheep
    id: 'lullaby',
    name: 'Baa Baa Byes',
    bpm: 92,
    beats: 3,
    echo: 0.3,
    room: 0.5,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'kalimba', loud: 1.4 },
      chords: { play: 'glowPad', does: 'x - - - - -' },
      twinkle: { play: 'harp', does: '1 5 8 10 8 5' },
      bass: { play: 'roundBass', does: '1 - - - - -', loud: 0.8 },
      drums: { cowbell: 'o... .... ....|.... .... ....|.... o... ....|.... .... ....', shaker: 'o... o... o...' },
    },
    order: ['A', 'B', 'A2'],
    parts: {
      A: {
        chords: 'F | Bb | F | C7 | F | Bb | C7 | F',
        tune: 'A5 - C6 - A5 - | Bb5 - D6 - Bb5 - | A5 - F5 - C5 - | G5 - - - - - | A5 - C6 - A5 - | Bb5 - G5 - D5 - | E5 - G5 - E5 - | F5 - - - - -',
      },
      A2: {
        chords: 'F | Bb | F | C7 | F | Bb | C7 | F',
        tune: 'A5 - C6 - A5 - | Bb5 - D6 - Bb5 - | A5 - F5 - C5 - | G5 - - - - - | A5 - C6 - A5 - | Bb5 - G5 - D5 - | E5 - G5 - E5 - | F5 - - - - -',
        band: { lead: { play: 'flute' }, under: { play: 'kalimba', loud: 1.5 } },
      },
      B: {
        chords: 'Dm | Am | Bb | F | Gm | F | C7 | C7',
        tune: 'D5 - - - F5 - | E5 - - - C5 - | D5 - F5 - Bb5 - | A5 - - - - - | Bb5 - - - G5 - | A5 - - - F5 - | G5 - Bb5 - G5 - | E5 - - - - -',
        band: { lead: { play: 'musicBox', loud: 1.3 }, under: { play: 'choir', loud: 1.3 } },
      },
    },
  },
];
