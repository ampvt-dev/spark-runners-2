/**
 * EMBER FORGE'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The forge's band play whatever's lying about: anvils, pipes and empty bottles.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const EMBERFORGE_SONGS: Song[] = [
  {
    // The floor is lava, so dance! The anvil keeps time
    id: 'forge',
    name: 'Hot Feet',
    bpm: 150,
    echo: 0.15,
    room: 0.3,
    loop: true,
    band: {
      lead: { play: 'twang' },
      chords: { play: 'guitar', does: 'x . x x . x x .' },
      bass: { play: 'buzzBass', does: '1 . 1 . 1 1 . 1|1 . 1 . 1 1 . >' },
      drums: { kick: 'x... x... x... x...', clank: 'x..x ..x. ..x. x...', clap: '.... x... .... x..o', shaker: 'o.oo o.oo o.oo o.oo' },
      fill: FILLS.claps,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B+2'],
    parts: {
      A: {
        chords: 'Em | F | Em | F | Em | F | G F | E',
        tune: `E5 . E5 F5 E5 . D5 . | C5 - A4 - . . C5 . | E5 . E5 F5 E5 . D5 . | F5 - A5 - . . . . |
               E5 . E5 F5 E5 . D5 . | C5 . A4 . C5 . F5 . | G5 F5 E5 D5 F5 E5 D5 C5 | E5 . . E5 . . . .`,
      },
      A2: {
        chords: 'Em | F | Em | F | Em | F | G F | E',
        tune: `E5 . E5 F5 E5 . D5 . | C5 - A4 - . . C5 . | E5 . E5 F5 E5 . D5 . | F5 - A5 - . . . . |
               E5 . E5 F5 E5 . D5 . | C5 . A4 . C5 . F5 . | G5 F5 E5 D5 F5 E5 D5 C5 | E5 . . E5 . . . .`,
        answer: '. . . . . . . . | . . . . A5 . . . | . . . . . . . . | . . . . C6 A5 F5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . G#5 B5 E6',
        band: { under: { play: 'brass' }, answer: { play: 'brass' } },
      },
      B: {
        chords: 'Am | G | F | E | Am | G | F | E',
        tune: `A5 - - E5 A5 - C6 - | B5 - - G5 D5 - G5 - | A5 - - F5 C5 - F5 - | G#5 - B5 - E5 - . . |
               A5 - - E5 A5 - C6 - | D6 - - B5 G5 - B5 - | C6 - A5 - F5 - A5 - | G#5 - - - . . . .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, twinkle: { play: 'guitar', does: '1 5 8 10 8 5 8 5', loud: 1.2 } },
      },
    },
  },
  {
    // The Bottle Works: round and round goes the conveyor belt
    id: 'bottles',
    name: 'Nine Hundred Bottles',
    bpm: 132,
    echo: 0.1,
    room: 0.25,
    loop: true,
    band: {
      lead: { play: 'xylophone' },
      chords: { play: 'accordion', does: '. x . x . x . x' },
      bass: { play: 'tuba', does: '1 . . . 5 . . .' },
      drums: { kick: 'x... .... x... ....', rattle: '.... x... .... x.oo', clink: '.... ..x. .... ..x.|.... ..x. .... x.x.' },
      fill: { kick: 'x... x... x... ....', clink: 'x.x. x.x. xxxx x...' },
    },
    order: ['A', 'B', 'A2', 'B2'],
    parts: {
      A: {
        chords: 'G | G | D7 | G | G | C | D7 | G',
        tune: `D5 G5 G5 . B5 A5 G5 . | D5 G5 G5 . B5 - . . | C5 F#5 F#5 . A5 G5 F#5 . | D5 G5 G5 . B5 - . . |
               D5 G5 G5 . B5 A5 G5 . | E5 G5 C6 . E6 - C6 . | D6 C6 B5 A5 B5 A5 G5 F#5 | G5 . D5 . G5 . . .`,
      },
      A2: {
        chords: 'G | G | D7 | G | G | C | D7 | G',
        tune: `D5 G5 G5 . B5 A5 G5 . | D5 G5 G5 . B5 - . . | C5 F#5 F#5 . A5 G5 F#5 . | D5 G5 G5 . B5 - . . |
               D5 G5 G5 . B5 A5 G5 . | E5 G5 C6 . E6 - C6 . | D6 C6 B5 A5 B5 A5 G5 F#5 | G5 . D5 . G5 . . .`,
        answer: '. . . . . . . . | . . . . . . D6 G6 | . . . . . . . . | . . . . . . D6 G6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . G6 .',
        band: { lead: { play: 'clarinet' }, under: { play: 'xylophone' }, answer: { play: 'glock' } },
      },
      B: {
        chords: 'C | G | D7 | G | C | G | A7 | D7',
        tune: `E5 - G5 - C6 - - . | B5 - G5 - D5 - - . | F#5 - A5 - C6 - - . | B5 - - - G5 - . . |
               E5 - G5 - C6 - E6 . | D6 - B5 - G5 - - . | A5 . A5 . C#6 . E6 . | D6 . C6 . A5 . F#5 .`,
        band: { lead: { play: 'bottles' }, twinkle: { play: 'xylophone', does: '8 . 5 . 8 . 10 .' } },
      },
      B2: {
        chords: 'C | G | D7 | G | C | G | A7 | D7',
        tune: `E5 - G5 - C6 - - . | B5 - G5 - D5 - - . | F#5 - A5 - C6 - - . | B5 - - - G5 - . . |
               E5 - G5 - C6 - E6 . | D6 - B5 - G5 - - . | A5 . A5 . C#6 . E6 . | D6 . C6 . A5 . F#5 .`,
        band: { lead: { play: 'accordion' }, under: { play: 'bottles', loud: 1.4 }, chords: { play: 'banjo', does: '. x . x . x . x' } },
      },
    },
  },
  {
    // Old Smelty's song: big, slow, heavy feet
    id: 'smelty',
    name: 'Mind the Oven',
    bpm: 102,
    swing: 0.5,
    echo: 0.12,
    room: 0.35,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'brass', loud: 1.1 },
      under: { play: 'tuba', loud: 1.4 },
      answer: { play: 'clarinet' },
      chords: { play: 'zoom', does: 'x - - . x - . x', loud: 0.8 },
      bass: { play: 'buzzBass', does: '1 - . 1 1 - . 3|1 - . 1 5 - 3 >' },
      drums: { ...BEATS.stomp, pipe: '.... ..o. .... ..x.', clank: '.... .... .... ....|.... .... ..x. ....' },
      fill: FILLS.toms,
      crash: true,
    },
    order: ['A', 'A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: 'Dm | Dm | Bb | A7 | Dm | Dm | Gm A7 | Dm',
        tune: `D4 - . D4 F4 - D4 . | G4 - F4 - D4 - . . | D4 - . D4 F4 - Bb4 . | A4 - - - . . . . |
               D4 - . D4 F4 - D4 . | G4 - A4 - D5 - . . | Bb4 - G4 - C#5 - A4 - | D4 . D4 . D4 - . .`,
        answer: '. . . . . . . . | . . . . . . A5 D6 | . . . . . . . . | . . . . A5 G5 E5 C#5 | . . . . . . . . | . . . . . . F5 A5 | . . . . . . . . | . . . . . . . .',
      },
      B: {
        chords: 'F | C | Gm | Dm | Bb | F | Gm | A7',
        tune: `A4 - C5 - F5 - - E5 | E5 - - D5 C5 - - - | Bb4 - D5 - G5 - - F5 | F5 - - E5 D5 - - - |
               D5 - F5 - Bb5 - - A5 | A5 - - G5 F5 - - - | G5 - F5 - E5 - D5 - | E5 - C#5 - A4 - . .`,
        band: { lead: { play: 'zoom', loud: 1.15 }, under: { play: 'brass' }, chords: { play: 'organ', does: 'x - - - x - - -' } },
      },
    },
  },
  {
    // The Marshmallow Mine: a campfire song
    id: 'mallow',
    name: 'Toasty',
    bpm: 112,
    swing: 1,
    echo: 0.1,
    room: 0.2,
    loud: 1.05,
    loop: true,
    band: {
      lead: { play: 'whistle' },
      chords: { play: 'ukulele', does: 'x . x x . x x x' },
      bass: { play: 'upright', does: '1 - . . 5 - . .|1 - . . 5 - 3 >' },
      drums: { kick: 'x... .... x... ....', snap: '.... x... .... x...', shaker: 'o... o... o... o.o.' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2'],
    parts: {
      A: {
        chords: 'C | F | C | G7 | C | F | C G7 | C',
        tune: `G4 C5 E5 - G5 - E5 - | F5 - A5 - - . . . | G5 - E5 - C5 - E5 - | D5 - - - . . . . |
               G4 C5 E5 - G5 - E5 - | A5 - C6 - A5 - F5 - | G5 - E5 - D5 - B4 - | C5 - - - . . . .`,
      },
      A2: {
        chords: 'C | F | C | G7 | C | F | C G7 | C',
        tune: `G4 C5 E5 - G5 - E5 - | F5 - A5 - - . . . | G5 - E5 - C5 - E5 - | D5 - - - . . . . |
               G4 C5 E5 - G5 - E5 - | A5 - C6 - A5 - F5 - | G5 - E5 - D5 - B4 - | C5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . C6 A5 F5 | . . . . . . . . | . . . . G5 F5 D5 B4 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . G4 . C5 .',
        band: { lead: { play: 'accordion', loud: 0.85 }, under: { play: 'whistle' }, answer: { play: 'banjo' } },
      },
      B: {
        chords: 'F | C | D7 | G7 | F | C | D7 G7 | C',
        tune: `A5 - - - F5 - A5 - | G5 - - - E5 - . . | F#5 - - - D5 - F#5 - | G5 - - - - - . . |
               A5 - - - C6 - A5 - | G5 - E5 - C5 - E5 - | F#5 - A5 - G5 - B4 - | C5 - - - - - . .`,
        band: { under: { play: 'choir', loud: 1.3 }, twinkle: { play: 'guitar', does: '1 5 8 5 10 5 8 5' } },
      },
    },
  },
];
