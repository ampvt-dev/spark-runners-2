/**
 * THE DARK DRAWER'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The band is whatever was in the drawer: a toy piano, a cork, a wobbly saw and half a clock.
 */
import { FILLS, type Song } from '../../musicKit';

export const DARKDRAWER_SONGS: Song[] = [
  {
    // Rummaging. Something rolls. Something else goes ting
    id: 'darkdrawer',
    name: 'It Was in Here Somewhere',
    bpm: 124,
    swing: 0.4,
    echo: 0.15,
    room: 0.3,
    loop: true,
    band: {
      lead: { play: 'toyPiano', loud: 1.3 },
      answer: { play: 'bassoon', loud: 0.9 },
      chords: { play: 'pizzicato', does: '. . x . . x . .' },
      bass: { play: 'upright', does: '1 - . 5 . - 1 .|1 - . 5 . - > .' },
      drums: { lowBlock: 'x... .... x... ....', tock: '.... x... .... x...', pop: '.... .... .... ....|.... .... ..x. ....', clink: '.... .... .... ..o.|.... .... .... ....', shaker: 'o.o. o.o. o.o. o.o.', pipe: '.... .... .... ....|.... .... .... ....|.... .... .... x...|.... .... .... ....' },
      fill: { lowBlock: 'x.x. x.x. .... ....', pop: '.... .... x.x. x...' },
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Em | Em | Am | Am | Em | Em | B7 | B7',
        tune: `E5 . . G5 . . B5 . | A#5 B5 . G5 . . E5 . | C5 . . E5 . . A5 . | G#5 A5 . E5 . . C5 . |
               E5 . . G5 . . B5 . | A#5 B5 . E6 . . B5 . | A5 . F#5 . D#5 . B4 . | B4 . C5 . C#5 . D#5 .`,
      },
      A2: {
        chords: 'Em | Em | Am | Am | Em | Em | B7 | B7',
        tune: `E5 . . G5 . . B5 . | A#5 B5 . G5 . . E5 . | C5 . . E5 . . A5 . | G#5 A5 . E5 . . C5 . |
               E5 . . G5 . . B5 . | A#5 B5 . E6 . . B5 . | A5 . F#5 . D#5 . B4 . | B4 . C5 . C#5 . D#5 .`,
        answer: 'E3 - - - B3 - - - | E4 - . . B3 - . . | A3 - - - E4 - - - | A3 - . . E3 - . . | E3 - - - B3 - - - | E4 - . . G4 - . . | F#4 - - - D#4 - - - | B3 - - - . . . .',
        band: { under: { play: 'xylophone' } },
      },
      B: {
        chords: 'C | G | C | G | Am | Em | B7 | B7',
        tune: `E5 - G5 - C6 - G5 - | D5 - G5 - B5 - - - | E5 - G5 - C6 - E6 - | D6 - - - B5 - . . |
               C6 - A5 - E5 - A5 - | B5 - G5 - E5 - G5 - | F#5 - - A5 - - B5 - | D#5 - - - . . . .`,
        band: { lead: { play: 'saw', loud: 0.85 }, under: { play: 'clarinet' }, twinkle: { play: 'toyPiano', does: '8 5 10 5 8 5 10 5' } },
      },
    },
  },
  {
    // The Dust Bunny: hop, hop, hop, hop, AAAAH-CHOO!
    id: 'dust-bunny',
    name: 'No Hoovering',
    bpm: 156,
    echo: 0.08,
    room: 0.3,
    loop: true,
    band: {
      lead: { play: 'xylophone' },
      chords: { play: 'pizzicato', does: '. x . x . x . x' },
      bass: { play: 'slap', does: '1 . 8 . 1 . 8 .|1 . 8 . 5 . > .' },
      drums: { kick: 'x... x... x... x...', snare: '.... x... .... x...', tambourine: '..o. ..o. ..o. ..o.' },
      fill: { kick: 'x... .... .... ....', shaker: '.... oooo xxxx ....', crash: '.... .... .... X...', snare: '.... .... .... X...' }, // Aaah... aaaah... CHOO!
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Am | Am | F | E7 | Am | Am | F E7 | Am',
        tune: `A4 . A5 . A4 . A5 . | G5 E5 C5 E5 A4 . . . | F4 . F5 . F4 . F5 . | E5 G#5 B5 . . . . . |
               A4 . A5 . A4 . A5 . | C6 A5 E5 A5 C6 . . . | A5 . F5 . G#5 . B5 . | A5 . . . . . . .`,
      },
      A2: {
        chords: 'Am | Am | F | E7 | Am | Am | F E7 | Am',
        tune: `A4 . A5 . A4 . A5 . | G5 E5 C5 E5 A4 . . . | F4 . F5 . F4 . F5 . | E5 G#5 B5 . . . . . |
               A4 . A5 . A4 . A5 . | C6 A5 E5 A5 C6 . . . | A5 . F5 . G#5 . B5 . | A5 . . . . . . .`,
        answer: '. . . . . . . . | . . . . . C5 E5 A5 | . . . . . . . . | . . . . B5 G#5 E5 . | . . . . . . . . | . . . . . . E5 A5 | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'brass', loud: 0.9 }, under: { play: 'xylophone', loud: 1.3 }, answer: { play: 'clarinet' } },
      },
      B: {
        chords: 'Dm | G | C | F | Dm | E7 | Am | E7',
        tune: `F5 - A5 - D6 - A5 - | D6 - B5 - G5 - B5 - | E5 - G5 - C6 - G5 - | C6 - A5 - F5 - A5 - |
               F5 - A5 - D6 - F5 - | E5 - G#5 - B5 - D6 - | C6 - - - A5 - - - | B5 - G#5 - E5 - . .`,
        band: { lead: { play: 'fiddle' }, under: { play: 'brass' }, chords: { play: 'accordion', does: '. x . x . x . x' }, fill: FILLS.roll, crash: true },
      },
    },
  },
];
