/**
 * THE GEODE MINES' SONGS. (How to write a song: src/data/music.ts.)
 *
 * The miners' band: anything that goes plink, a banjo, and a lost bassoon.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const GEODE_SONGS: Song[] = [
  {
    // Tiptoeing down a ladder, with something sparkly at the bottom
    id: 'geode',
    name: 'Mind Your Head',
    bpm: 114,
    echo: 0.45,
    room: 0.5,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'kalimba' },
      chords: { play: 'glowPad', does: 'x - - - - - - -' },
      bass: { play: 'roundBass', does: '1 - . 1 . . 5 -|1 - . 1 . . 5 >' },
      drums: { kick: 'x... .... ..x. ....', rim: '.... x... .... x...', shaker: 'o.oo o.oo o.oo o.oo', ting: '.... .... .... ..o.|.... .... .... ....' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Em | Em | C | C | Am | Am | B7 | B7',
        tune: `E5 . B5 . G5 . B5 . | E5 . B5 . A5 . G5 . | E5 . C6 . G5 . C6 . | E5 . C6 . B5 . G5 . |
               E5 . A5 . C6 . A5 . | E5 . A5 . G5 . E5 . | F#5 . B5 . A5 . F#5 . | D#5 . F#5 . B4 . . .`,
      },
      A2: {
        chords: 'Em | Em | C | C | Am | Am | B7 | B7',
        tune: `E5 . B5 . G5 . B5 . | E5 . B5 . A5 . G5 . | E5 . C6 . G5 . C6 . | E5 . C6 . B5 . G5 . |
               E5 . A5 . C6 . A5 . | E5 . A5 . G5 . E5 . | F#5 . B5 . A5 . F#5 . | D#5 . F#5 . B4 . . .`,
        answer: 'G4 - - - - - B4 - | E4 - - - - - - - | G4 - - - - - C5 - | E5 - - - - - - - | A4 - - - - - C5 - | E5 - - - - - - - | D#5 - - - B4 - - - | F#4 - - - A4 - - -',
        band: { under: { play: 'glock' }, answer: { play: 'clarinet', loud: 0.75 } },
      },
      B: {
        chords: 'G | D | Em | C | G | D | C | B7',
        tune: `D5 - - G5 - - B5 - | A5 - - F#5 - - D5 - | G5 - - B5 - - E6 - | C6 - B5 - G5 - . . |
               D5 - - G5 - - B5 - | A5 - - D6 - - A5 - | G5 - E5 - C5 - E5 - | D#5 - - - F#5 - B5 -`,
        band: { lead: { play: 'flute' }, under: { play: 'strings', loud: 1.2 }, twinkle: { play: 'musicBox', does: '1 5 8 10 12 10 8 5' } },
      },
    },
  },
  {
    // The Mine Cart: clackety-clack, clackety-clack, and no brakes
    id: 'mine-cart',
    name: 'No Brakes',
    bpm: 186,
    echo: 0.08,
    room: 0.3,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'banjo', loud: 1.3 },
      chords: { play: 'guitar', does: '. . x . . . x .' },
      bass: { play: 'upright', does: '1 . . . 5 . . .|1 . . . 5 . > .' },
      drums: { ...BEATS.train, clank: '.... .... .... ....|.... .... .... ....|.... .... .... ....|x.x. .... .... ....' },
      fill: FILLS.roll,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B+2'],
    parts: {
      A: {
        chords: 'G | G | C | G | G | Em | D | G',
        tune: `G5 B5 D6 G5 B5 D6 G5 B5 | D6 - B5 - G5 - . . | E5 G5 C6 E5 G5 C6 E5 G5 | B5 - G5 - D5 - . . |
               G5 B5 D6 G5 B5 D6 G5 B5 | E6 - D6 - B5 - G5 - | A5 . F#5 . D5 . F#5 . | G5 . G5 . G5 - . .`,
      },
      A2: {
        chords: 'G | G | C | G | G | Em | D | G',
        tune: `G5 B5 D6 G5 B5 D6 G5 B5 | D6 - B5 - G5 - . . | E5 G5 C6 E5 G5 C6 E5 G5 | B5 - G5 - D5 - . . |
               G5 B5 D6 G5 B5 D6 G5 B5 | E6 - D6 - B5 - G5 - | A5 . F#5 . D5 . F#5 . | G5 . G5 . G5 - . .`,
        answer: '. . . . . . . . | . . . . . D5 G5 B5 | . . . . . . . . | . . . . . G4 B4 D5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . D5 .',
        band: { under: { play: 'fiddle', loud: 0.8 }, answer: { play: 'fiddle', loud: 0.7 } },
      },
      B: {
        chords: 'C | G | C | D | C | G | D | G',
        tune: `E6 - - - - - C6 - | D6 - - - - - B5 - | C6 - B5 - A5 - G5 - | A5 - - - - - . . |
               E6 - - - - - C6 - | D6 - - - - - G5 - | A5 - C6 - B5 - A5 - | G5 - - - . . . .`,
        band: { lead: { play: 'fiddle' }, under: { play: 'accordion' }, twinkle: { play: 'banjo', does: '1 5 8 10 5 8 10 5', loud: 1.2 } },
      },
    },
  },
  {
    // Echo Cavern: somebody says hello. Somebody says hello back. (It's you.)
    id: 'echo-cavern',
    name: 'Hello Hello',
    bpm: 100,
    echo: 0.4,
    room: 0.7,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'flute' },
      answer: { play: 'choir', loud: 1.1 },
      chords: { play: 'glowPad', does: 'x - - - - - - -' },
      twinkle: { play: 'harp', does: '1 5 8 5 10 5 8 5' },
      bass: { play: 'roundBass', does: '1 - - - - - 5 -' },
      drums: { kick: 'x... .... o... ....', snap: '.... .... x... ....', shaker: 'o... o... o... o...', ting: '.... .... .... ....|.... .... .... o...' },
      fill: FILLS.soft,
    },
    order: ['A', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'F | Dm | Bb | C | F | Dm | Bb | C',
        tune: `C6 - A5 - . . . . | D6 - A5 - . . . . | D6 - Bb5 - . . . . | C6 - - - . . . . |
               C6 - A5 - . . . . | F5 A5 D6 - . . . . | D6 C6 Bb5 - . . . . | G5 - - - . . . .`,
        answer: `. . . . C6 - A5 - | . . . . D6 - A5 - | . . . . D6 - Bb5 - | . . . . C6 - - - |
                 . . . . C6 - A5 - | . . . . F5 A5 D6 - | . . . . D6 C6 Bb5 - | . . . . G5 - - -`,
      },
      A2: {
        chords: 'F | Dm | Bb | C | F | Dm | Bb | C',
        tune: `C6 - A5 - . . . . | D6 - A5 - . . . . | D6 - Bb5 - . . . . | C6 - - - . . . . |
               C6 - A5 - . . . . | F5 A5 D6 - . . . . | D6 C6 Bb5 - . . . . | G5 - - - . . . .`,
        answer: `. . . . C5 - A4 - | . . . . D5 - A4 - | . . . . D5 - Bb4 - | . . . . C5 - - - |
                 . . . . C5 - A4 - | . . . . F4 A4 D5 - | . . . . D5 C5 Bb4 - | . . . . G4 - - -`,
        band: { lead: { play: 'vibes' }, under: { play: 'vibes' }, answer: { play: 'bottles', loud: 1.3 } },
      },
      B: {
        chords: 'Bb | C | Am | Dm | Gm | C7 | F | F',
        tune: `D5 - - - F5 - Bb5 - | G5 - - - - - . . | C5 - - - E5 - A5 - | F5 - - - - - . . |
               Bb4 - - - D5 - G5 - | E5 - G5 - Bb5 - - - | A5 - - - . . . . | . . . . . . . .`,
        answer: '. . . . . . . . | . . . . . . G5 C6 | . . . . . . . . | . . . . . . F5 A5 | . . . . . . . . | . . . . . . . . | . . . . A5 - - - | . . A5 - . . . .',
        band: { under: { play: 'strings', loud: 1.2 } },
      },
    },
  },
  {
    // The Big Digger: heavy feet, a drill, and no idea where he's going
    id: 'big-digger',
    name: 'Has Anybody Seen My Glasses',
    bpm: 132,
    echo: 0.1,
    room: 0.35,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'bassoon', loud: 1.2 },
      answer: { play: 'xylophone' },
      chords: { play: 'pizzicato', does: '. . x . . . x .' },
      bass: { play: 'tuba', does: '1 - . . 5 - . .|1 - . . 5 - 3 >' },
      drums: { boom: 'X... .... x... ....', rattle: '.... x... .... x...|.... x... .... oooo', pipe: '.... ..o. .... ..o.' },
      fill: { boom: 'x... .... x... ....', rattle: 'oooo xxxx oooo XXXX' },
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Am | Am | E7 | Am | Dm | Am | E7 | Am',
        tune: `A3 - C4 - E4 . E4 . | D4 C4 B3 - A3 . . . | B3 - D4 - G#4 . G#4 . | A4 . E4 . C4 . . . |
               D4 - F4 - A4 . A4 . | G4 F4 E4 - C4 . . . | B3 . C4 . D4 . G#3 . | A3 . . A3 . . . .`,
        answer: '. . . . . . . . | . . . . . E5 A5 . | . . . . . . . . | . . . . . E5 A5 . | . . . . . . . . | . . . . . G5 C6 . | . . . . . . . . | . . . . . E5 A5 .',
      },
      A2: {
        chords: 'Am | Am | E7 | Am | Dm | Am | E7 | Am',
        tune: `A4 - C5 - E5 . E5 . | D5 C5 B4 - A4 . . . | B4 - D5 - G#5 . G#5 . | A5 . E5 . C5 . . . |
               D5 - F5 - A5 . A5 . | G5 F5 E5 - C5 . . . | B4 . C5 . D5 . G#4 . | A4 . . A4 . . . .`,
        answer: '. . . . . . . . | . . . . . E5 A5 . | . . . . . . . . | . . . . . E5 A5 . | . . . . . . . . | . . . . . G5 C6 . | . . . . . . . . | . . . . . E5 A5 .',
        band: { lead: { play: 'clarinet' }, under: { play: 'bassoon', loud: 1.5 } },
      },
      B: {
        chords: 'F | G | C | Am | F | G | E7 | E7',
        tune: `A4 - C5 - F5 - - - | B4 - D5 - G5 - - - | G5 - E5 - C5 - E5 - | A5 - - - E5 - . . |
               A4 - C5 - F5 - A5 - | G5 - D5 - B5 - G5 - | G#5 - - - E5 - - - | B4 . B4 . B4 . . .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, chords: { play: 'strings', does: 'x - - - x - - -' }, drums: BEATS.stomp, fill: FILLS.toms },
      },
    },
  },
  {
    // The Sock Seam: two players with the same tune, one a bit behind. A pair!
    id: 'sock-seam',
    name: 'One of a Pair',
    bpm: 116,
    swing: 0.9,
    echo: 0.12,
    room: 0.25,
    loud: 0.75,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      answer: { play: 'flute', loud: 1.4 },
      chords: { play: 'ukulele', does: '. x . x . x . x' },
      bass: { play: 'pizzicato', does: '1 . 5 . 1 . 5 .', loud: 1.1 },
      drums: { brush: 'o.x. o.x. o.x. o.xo', kick: 'x... .... x... ....', snap: '.... x... .... x...' },
      fill: FILLS.soft,
    },
    order: ['A', 'B', 'A'],
    parts: {
      A: {
        chords: 'G Em | C D7 | G Em | C D7 | G Em | C D7 | G Em | C D7',
        tune: `G5 . B5 . E5 - G5 - | C5 E5 G5 - F#5 - D5 - | D5 - - - B4 - - - | E5 - - - A4 - - - |
               B5 . D6 . B5 . G5 . | G5 E5 C5 - D5 - F#5 - | D5 - G5 - G5 - E5 - | E5 - G5 - A5 - - -`,
        answer: `. . . . . . . . | . . . . . . . . | G5 . B5 . E5 - G5 - | C5 E5 G5 - F#5 - D5 - |
                 D5 - - - B4 - - - | E5 - - - A4 - - - | B5 . D6 . B5 . G5 . | G5 E5 C5 - D5 - F#5 -`,
      },
      B: {
        chords: 'Em | Bm | C | G | Am | D7 | G | D7',
        tune: `G5 - E5 - B5 - - - | F#5 - D5 - B5 - - - | G5 - E5 - C6 - B5 - | B5 - - - . . . . |
               C6 - A5 - E5 - A5 - | F#5 - A5 - C6 - - - | B5 - G5 - D5 - G5 - | A5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . G5 B5 D6 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . A5 C6 F#5 .',
        band: { under: { play: 'flute', loud: 1.6 }, twinkle: { play: 'glowKeys', does: '8 . 10 . 12 . 10 .' }, answer: { play: 'glock' } },
      },
    },
  },
];
