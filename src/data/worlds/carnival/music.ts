/**
 * CARNIVAL COMET'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The carnival's band: a fairground organ, a marching band, and a wind-up toy.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const CARNIVAL_SONGS: Song[] = [
  {
    // "Step right up! Step right up!" says the organ, and up you step
    id: 'carnival',
    name: 'Step Right Up',
    bpm: 156,
    echo: 0.08,
    room: 0.25,
    loud: 0.9,
    loop: true,
    band: {
      lead: { play: 'organ' },
      chords: { play: 'accordion', does: '. . x . . . x .' },
      bass: { play: 'tuba', does: '1 - . . 5 - . .' },
      drums: BEATS.oompah,
      fill: FILLS.roll,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'C', 'A2+2'],
    parts: {
      A: {
        chords: 'C | C | G7 | G7 | G7 | G7 | C | C',
        tune: `E5 . F5 . G5 - - . | E5 . F5 . G5 - - . | D5 . E5 . F5 - - . | D5 . E5 . F5 - - . |
               B5 . A5 . G5 . F5 . | D5 F5 B5 F5 D5 . B4 . | C5 E5 G5 C6 E6 . C6 . | C6 . . . . . . .`,
      },
      A2: {
        chords: 'C | C | G7 | G7 | G7 | G7 | C | C',
        tune: `E5 . F5 . G5 - - . | E5 . F5 . G5 - - . | D5 . E5 . F5 - - . | D5 . E5 . F5 - - . |
               B5 . A5 . G5 . F5 . | D5 F5 B5 F5 D5 . B4 . | C5 E5 G5 C6 E6 . C6 . | C6 . . . . . . .`,
        answer: '. . . . . G5 C6 E6 | . . . . . G5 C6 E6 | . . . . . G5 B5 D6 | . . . . . G5 B5 D6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . G5 . C6 . . .',
        band: { under: { play: 'organ' }, answer: { play: 'glock', loud: 1.1 } },
      },
      B: {
        chords: 'F | C | G7 | C | F | C | D7 | G7',
        tune: `A5 - F5 - C5 - F5 - | G5 - E5 - C5 - E5 - | F5 D5 B4 D5 G5 . F5 . | E5 - - - C5 - . . |
               A5 - F5 - A5 - C6 - | G5 - E5 - G5 - C6 - | F#5 . A5 . D6 . C6 . | B5 . G5 . A5 . B5 .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' } },
      },
      C: {
        chords: 'Am | E7 | Am | E7 | F | C | D7 | G7',
        tune: `A4 B4 C5 - E5 - C5 - | B4 C5 D5 - E5 - . . | A4 B4 C5 - E5 - A5 - | G#5 - E5 - . . . . |
               A5 G5 F5 - C5 - F5 - | G5 F5 E5 - C5 - E5 - | F#5 - A5 - D5 - F#5 - | G5 - - - G5 A5 B5 .`,
        band: { lead: { play: 'clarinet' }, chords: { play: 'pizzicato', does: '. . x . . . x .' } },
      },
    },
  },
  {
    // The Star Parade: a marching band that believes in you
    id: 'parade',
    name: 'Here Comes Twinkle',
    bpm: 122,
    echo: 0.08,
    room: 0.35,
    loud: 0.9,
    loop: true,
    band: {
      lead: { play: 'brass' },
      under: { play: 'brass' },
      answer: { play: 'glock', loud: 1.1 },
      chords: { play: 'clarinet', does: '. x . x . x . x', loud: 0.8 },
      bass: { play: 'tuba', does: '1 - . . 5 - . .|1 - . . 5 - 3 >' },
      drums: BEATS.march,
      fill: { kick: 'x... .... x... ....', snare: 'x.xx x.xx xxxx X...' },
      crash: true,
    },
    order: ['A', 'A', 'B', 'A', 'B', 'A+2'],
    parts: {
      A: {
        chords: 'F | F | Bb | F | Gm | C7 | F C7 | F',
        tune: `C5 - F5 F5 F5 - A5 - | C6 - A5 - F5 - . . | D6 - Bb5 Bb5 Bb5 - D6 - | C6 - - - A5 - . . |
               Bb5 - G5 G5 G5 - Bb5 - | A5 - G5 - E5 - C5 - | F5 - A5 - G5 - E5 - | F5 - - . F5 . . .`,
        answer: '. . . . . . . . | . . . . . . C6 F6 | . . . . . . . . | . . . . . C6 F6 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . F6 .',
      },
      B: {
        chords: 'Bb | F | C7 | F | Bb | F | G7 | C7',
        tune: `D5 - - - F5 - Bb5 - | A5 - - - F5 - C5 - | E5 - - - G5 - Bb5 - | A5 - - - - - . . |
               D5 - - - F5 - Bb5 - | C6 - - - A5 - F5 - | G5 - B5 - D6 - B5 - | C6 - Bb5 - G5 - E5 -`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . C6 A5 C6 F6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'clarinet' }, under: { play: 'brass', loud: 0.9 }, twinkle: { play: 'glock', does: '8 . 10 . 12 . 10 .' }, chords: null, crash: false },
      },
    },
  },
  {
    // Razzle Dazzle's song: wind the handle, up a bit, up a bit more... POP!
    id: 'razzle',
    name: 'Wait For It',
    bpm: 160,
    echo: 0.08,
    room: 0.25,
    loud: 0.95,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      chords: { play: 'accordion', does: '. x . x . x . x' },
      bass: { play: 'upright', does: '1 . . . 5 . . .' },
      drums: { kick: 'x... .... x... ....', snare: '.... x... .... x...', tick: 'x.x. x.x. x.x. x.x.', tambourine: '..o. ..o. ..o. ..o.' },
      fill: { kick: 'x... .... .... ....', pop: '.... .... X... ....', crash: '.... .... o... ....' },
    },
    order: ['A', 'A+1', 'A+2', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: 'Am | Am | E7 | E7 | Dm | Am | E7 | Am',
        tune: `A4 B4 C5 . E5 . C5 . | A4 B4 C5 . E5 - . . | B4 C5 D5 . E5 . D5 . | B4 C5 D5 . G#5 - . . |
               F5 E5 D5 . A5 . F5 . | E5 D5 C5 . A5 . E5 . | B4 . D5 . E5 . G#5 . | A5 . . . . . . .`,
      },
      B: {
        chords: 'Dm | Am | E7 | Am | Dm | Am | B7 | E7',
        tune: `D5 - F5 - A5 - - F5 | E5 - A5 - C6 - - . | B5 - G#5 - E5 - G#5 - | A5 - - - E5 - . . |
               D5 - F5 - A5 - D6 - | C6 - A5 - E5 - . . | F#5 - A5 - B5 - D#5 - | E5 . E5 . E5 - . .`,
        band: { lead: { play: 'fiddle' }, under: { play: 'clarinet' }, twinkle: { play: 'musicBox', does: '8 10 12 10 8 10 12 10' }, drums: BEATS.gallop, fill: FILLS.roll, crash: true },
      },
    },
  },
  {
    // The Hall of Mirrors: a waltz that's the same played backwards (try it!)
    id: 'mirrors',
    name: 'Sdrawkcab',
    bpm: 138,
    beats: 3,
    echo: 0.35,
    room: 0.45,
    loud: 0.9,
    loop: true,
    band: {
      lead: { play: 'musicBox' },
      chords: { play: 'organ', does: '. x x', loud: 0.7 },
      bass: { play: 'roundBass', does: '1 - -' },
      drums: BEATS.waltz,
    },
    order: ['A', 'B', 'A2', 'B', 'A'],
    parts: {
      A: {
        chords: 'Em | C | G | D | D | G | C | Em',
        tune: 'E5 G5 B5 | C6 B5 G5 | B5 D5 G5 | A5 F#5 D5 | D5 F#5 A5 | G5 D5 B5 | G5 B5 C6 | B5 G5 E5',
      },
      A2: {
        chords: 'Em | C | G | D | D | G | C | Em',
        tune: 'E5 G5 B5 | C6 B5 G5 | B5 D5 G5 | A5 F#5 D5 | D5 F#5 A5 | G5 D5 B5 | G5 B5 C6 | B5 G5 E5',
        answer: 'B5 . . | E5 . . | D6 . . | F#5 . . | . . F#5 | . . D6 | . . E5 | . . B5',
        band: { lead: { play: 'flute' }, under: { play: 'musicBox', loud: 1.3 }, answer: { play: 'glock' } },
      },
      B: {
        chords: 'Am | Em | C | G | G | C | Em | Am',
        tune: 'A4 C5 E5 | G5 E5 B4 | C5 E5 G5 | D5 . B5 | B5 . D5 | G5 E5 C5 | B4 E5 G5 | E5 C5 A4',
        band: { under: { play: 'choir', loud: 1.3 }, twinkle: { play: 'harp', does: '1 5 8 10 8 5' } },
      },
    },
  },
];
