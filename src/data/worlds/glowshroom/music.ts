/**
 * GLOWSHROOM BOG'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The bog's band: marimbas, steel pans, a tuba, and a frog who won't stop joining in.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const GLOWSHROOM_SONGS: Song[] = [
  {
    // Bouncy and squelchy: a tune for hopping from mushroom to mushroom
    id: 'bog',
    name: 'Mushroom Lane',
    bpm: 116,
    echo: 0.15,
    room: 0.25,
    loud: 1.05,
    loop: true,
    band: {
      lead: { play: 'marimba' },
      chords: { play: 'ukulele', does: '. . x . . x . x' },
      bass: { play: 'roundBass', does: '1 - . 1 . 5 8 .|1 - . 1 . 5 3 >' },
      drums: { ...BEATS.soca, ribbit: '.... .... .... ....|.... .... .... x...' },
      fill: FILLS.claps,
    },
    order: ['A', 'B', 'A2', 'C', 'B'],
    parts: {
      A: {
        chords: 'G | C | G | D | G | C | G D | G',
        tune: `G5 - . G5 . . E5 D5 | E5 - . E5 . . C5 . | D5 - . G5 . . B5 A5 | A5 - - . . . . . |
               G5 - . G5 . . E5 D5 | E5 - . G5 . . C6 . | B5 . G5 . A5 . F#5 . | G5 - . G5 - . . .`,
      },
      A2: {
        chords: 'G | C | G | D | G | C | G D | G',
        tune: `G5 - . G5 . . E5 D5 | E5 - . E5 . . C5 . | D5 - . G5 . . B5 A5 | A5 - - . . . . . |
               G5 - . G5 . . E5 D5 | E5 - . G5 . . C6 . | B5 . G5 . A5 . F#5 . | G5 - . G5 - . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . D6 . A5 F#5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . D6 G6 .',
        band: { under: { play: 'marimba', loud: 1.3 }, answer: { play: 'steelPan' } },
      },
      B: {
        chords: 'Em | C | G | D | Em | C | D | D7',
        tune: `B5 - G5 - E5 - G5 B5 | C6 - - - . G5 . . | B5 - G5 - D5 - G5 B5 | A5 - - - . F#5 . . |
               B5 - G5 - E5 - G5 B5 | C6 - E6 - D6 - C6 - | A5 . A5 . B5 . C6 . | D6 - . D6 . . . .`,
        band: { lead: { play: 'steelPan' }, under: { play: 'marimba', loud: 1.4 } },
      },
      C: {
        chords: 'C | D | Em | G | C | D | G | G',
        tune: `E5 - - G5 - - E5 - | F#5 - - A5 - - F#5 - | G5 - - B5 - - E6 - | D6 - - - B5 - . . |
               E5 - - G5 - - E5 - | D5 - F#5 - A5 - C6 - | B5 - - - - - - - | . . . . . . . .`,
        band: { lead: { play: 'bottles' }, twinkle: { play: 'marimba', does: '1 5 8 5 1 5 8 10', loud: 1.2 }, chords: null },
      },
    },
  },
  {
    // Rainy, slow and squelchy. Your socks will never be the same
    id: 'soggy',
    name: 'Wet Socks',
    bpm: 148,
    echo: 0.4,
    room: 0.35,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      chords: { play: 'organ', does: '. . x . . . x .', loud: 0.9 },
      bass: { play: 'roundBass', does: '1 - . 1 . 5 8 -|. . 8 5 . 3 1 -', loud: 1.1 },
      drums: { kick: '.... .... x... ....', rim: '.... .... x... ....|.... .... x... ..o.', hat: 'x.o. x.o. x.o. x.oo', ting: 'o... .... .... ....|.... ..o. .... ....' },
      fill: { kick: '.... .... x... ....', rim: '..x. ..x. x... x.x.', tom: '.... .... .... ..xx' },
    },
    order: ['A', 'A2', 'B', 'A2'],
    parts: {
      A: {
        chords: 'Dm | Dm | Gm | Gm | Bb | C | Dm | A7',
        tune: `A4 - D5 - F5 - - - | E5 - D5 - . . . . | Bb4 - D5 - G5 - - - | F5 - D5 - . . . . |
               D5 - F5 - Bb5 - A5 - | G5 - E5 - C5 - . . | D5 - F5 - A5 - - - | G5 - - - E5 - C#5 -`,
      },
      A2: {
        chords: 'Dm | Dm | Gm | Gm | Bb | C | Dm | A7',
        tune: `A4 - D5 - F5 - - - | E5 - D5 - . . . . | Bb4 - D5 - G5 - - - | F5 - D5 - . . . . |
               D5 - F5 - Bb5 - A5 - | G5 - E5 - C5 - . . | D5 - F5 - A5 - - - | G5 - - - E5 - C#5 -`,
        answer: '. . . . . . . . | . . . . A5 . D6 . | . . . . . . . . | . . . . Bb5 . D6 . | . . . . . . . . | . . . . . . G5 C6 | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'bottles' }, answer: { play: 'kalimba', loud: 1.1 } },
      },
      B: {
        chords: 'F | C | Dm | Bb | F | C7 | Bb | A7',
        tune: `C6 - - - A5 - F5 - | G5 - - - E5 - C5 - | A5 - - - F5 - D5 - | F5 - - - D5 - . . |
               C6 - - - A5 - C6 - | Bb5 - G5 - E5 - G5 - | D5 - F5 - Bb5 - D6 - | C#6 - - - A5 - . .`,
        band: { under: { play: 'bottles', loud: 1.3 }, twinkle: { play: 'kalimba', does: '8 . 10 . 12 . 10 .' } },
      },
    },
  },
  {
    // King Croak's own song: a very grand march, with burps in it
    id: 'croak',
    name: 'Long Live the Frog',
    bpm: 120,
    echo: 0.08,
    room: 0.3,
    loud: 1.05,
    loop: true,
    band: {
      lead: { play: 'tuba', octave: 0, loud: 1.2 },
      chords: { play: 'brass', does: '. . x . . . x .' },
      bass: { play: 'tuba', does: '1 - . . 5 - . .' },
      drums: { ...BEATS.stomp, rattle: '..oo x.o. ..oo x.xx', clap: '.... .... .... ....', ribbit: '.... .... .... ....|.... .... .... x...' },
      fill: { boom: 'X... X... X... ....', snare: 'x... x... x... ....', ribbit: '.... .... .... X...' },
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Gm | Gm | D7 | Gm | Gm | Cm | Gm D7 | Gm',
        tune: `G4 - Bb4 - D5 - . . | D5 . Eb5 D5 C5 . Bb4 . | A4 - C5 - F#5 - . . | G5 . D5 . Bb4 . . . |
               G4 - Bb4 - D5 - . . | Eb5 . F5 Eb5 D5 . C5 . | Bb4 . D5 . A4 . F#4 . | G4 . G4 . G4 . . .`,
      },
      A2: {
        chords: 'Gm | Gm | D7 | Gm | Gm | Cm | Gm D7 | Gm',
        tune: `G4 - Bb4 - D5 - . . | D5 . Eb5 D5 C5 . Bb4 . | A4 - C5 - F#5 - . . | G5 . D5 . Bb4 . . . |
               G4 - Bb4 - D5 - . . | Eb5 . F5 Eb5 D5 . C5 . | Bb4 . D5 . A4 . F#4 . | G4 . G4 . G4 . . .`,
        answer: '. . . . . . G5 Bb5 | . . . . . . . . | . . . . . . A5 C6 | . . . . . . . . | . . . . . . G5 Bb5 | . . . . . . . . | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, answer: { play: 'xylophone' }, chords: { play: 'accordion', does: '. . x . . . x .' } },
      },
      B: {
        chords: 'Bb | F | Gm | Eb | Bb | F | Eb D7 | Gm',
        tune: `D5 - - F5 Bb5 - - - | A5 - - F5 C5 - - - | Bb5 - - G5 D5 - - - | G5 - F5 - Eb5 - . . |
               D5 - - F5 Bb5 - D6 - | C6 - A5 - F5 - A5 - | G5 - Bb5 - F#5 - A5 - | G5 . . G5 . . . .`,
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, chords: { play: 'strings', does: 'x - - - x - - -' }, drums: BEATS.march },
      },
    },
  },
  {
    // The Glow-Bug Disco. It only knows one dance, but it's a good one
    id: 'disco',
    name: 'Glow-Bug Boogie',
    bpm: 122,
    echo: 0.15,
    room: 0.2,
    loop: true,
    band: {
      lead: { play: 'vibes' },
      chords: { play: 'guitar', does: '. . x x . x . x' },
      bass: { play: 'slap', does: '1 . 8 . 1 . 8 8|1 . 8 . 5 . 7 8' },
      drums: BEATS.disco,
      fill: FILLS.claps,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Am7 | D7 | Am7 | D7 | Fmaj7 | G | Am7 | E7',
        tune: `A5 . A5 . G5 A5 . C6 | . A5 . F#5 - . . . | A5 . A5 . G5 A5 . E5 | . D5 . F#5 - . . . |
               A5 . A5 . G5 A5 . C6 | . B5 . G5 - . D5 . | E5 . G5 . A5 - - - | G#5 . . E5 . . . .`,
      },
      A2: {
        chords: 'Am7 | D7 | Am7 | D7 | Fmaj7 | G | Am7 | E7',
        tune: `A5 . A5 . G5 A5 . C6 | . A5 . F#5 - . . . | A5 . A5 . G5 A5 . E5 | . D5 . F#5 - . . . |
               A5 . A5 . G5 A5 . C6 | . B5 . G5 - . D5 . | E5 . G5 . A5 - - - | G#5 . . E5 . . . .`,
        answer: '. . . . . . . . | . . . . . A5 C6 D6 | . . . . . . . . | . . . . . F#5 A5 D6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . B5 . E6 .',
        band: { under: { play: 'vibes' }, answer: { play: 'strings' } },
      },
      B: {
        chords: 'F | G | Em | Am | F | G | Am | Am',
        tune: `C6 - - - A5 - C6 - | D6 - - - B5 - G5 - | B5 - - - G5 - B5 - | C6 - - - A5 - E5 - |
               C6 - - - A5 - C6 - | D6 - - - B5 - D6 - | E6 - - - - - - - | . . A5 . A5 . A5 .`,
        band: { lead: { play: 'strings' }, under: { play: 'strings' }, twinkle: { play: 'glowKeys', does: '8 . 10 12 . 10 8 .' } },
      },
    },
  },
];
