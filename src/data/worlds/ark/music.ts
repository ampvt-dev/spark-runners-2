/**
 * THE LANTERN ARK'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The Night-Light song is the tune they all come from. Listen: it's hiding inside
 * the Night Run, and in the middle of the Countess's waltz.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const ARK_SONGS: Song[] = [
  {
    // Creeping through somebody's very nice house. Don't touch the vases
    id: 'ark',
    name: 'Wipe Your Feet',
    bpm: 118,
    echo: 0.12,
    room: 0.45,
    loop: true,
    band: {
      lead: { play: 'harpsichord', loud: 1.6 },
      under: { play: 'pizzicato', loud: 1.6 },
      chords: { play: 'pizzicato', does: '. . x . . . x .', loud: 1.4 },
      bass: { play: 'pizzicato', does: '1 . . . 5 . . .|1 . . . 5 . > .', loud: 1.1 },
      drums: { tick: 'x... .... x... ....', tock: '.... x... .... x...', kick: 'o... .... o... ....', shaker: '..o. ..o. ..o. ..o.' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Am | E7 | Am | E7 | F | C | Dm | E7',
        tune: `E5 . A5 . C6 . A5 . | G#5 . B5 . E5 . . . | E5 . A5 . C6 . E6 . | D6 C6 B5 A5 B5 . . . |
               A5 . C6 . F5 . A5 . | G5 . C6 . E5 . G5 . | F5 . A5 . D5 . F5 . | E5 . G#5 . B5 . . .`,
      },
      A2: {
        chords: 'Am | E7 | Am | E7 | F | C | Dm | E7',
        tune: `E5 . A5 . C6 . A5 . | G#5 . B5 . E5 . . . | E5 . A5 . C6 . E6 . | D6 C6 B5 A5 B5 . . . |
               A5 . C6 . F5 . A5 . | G5 . C6 . E5 . G5 . | F5 . A5 . D5 . F5 . | E5 . G#5 . B5 . . .`,
        answer: '. . . . . . . . | . . . . . G#4 B4 E5 | . . . . . . . . | . . . . . E5 G#5 B5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . E5 G#5 B5',
        band: { lead: { play: 'clarinet' }, under: { play: 'harpsichord', loud: 1.2 }, answer: { play: 'glock' }, twinkle: { play: 'harpsichord', does: '1 5 8 5 10 5 8 5' } },
      },
      B: {
        chords: 'C | G | Am | Em | F | C | Dm | E7',
        tune: `E5 - - G5 C6 - - B5 | B5 - - G5 D5 - - - | C5 - - E5 A5 - - G5 | G5 - - E5 B4 - - - |
               A4 - - C5 F5 - - E5 | E5 - - C5 G5 - - - | F5 - A5 - D6 - C6 - | B5 - G#5 - E5 - . .`,
        band: { lead: { play: 'fiddle', loud: 0.85 }, under: { play: 'strings' }, chords: { play: 'strings', does: 'x - - - - - - -' }, twinkle: { play: 'harpsichord', does: '1 5 8 10 12 10 8 5' } },
      },
    },
  },
  {
    // The Night Run: quick, quiet steps, and one little lamp. Dot's song keeps you company
    id: 'night-run',
    name: 'One Little Lamp',
    bpm: 132,
    echo: 0.4,
    room: 0.4,
    loud: 1.2,
    loop: true,
    band: {
      lead: { play: 'musicBox' },
      chords: { play: 'glowPad', does: 'x - - - - - - -' },
      bass: { play: 'buzzBass', does: '1 . 1 . 1 . 1 .|1 . 1 . 1 . 5 >', loud: 0.8 },
      drums: { kick: 'x... x... x... x...', rim: '.... x... .... x..o', hat: '..o. ..o. ..o. ..o.' },
      fill: FILLS.soft,
    },
    order: ['A', 'A2', 'B', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Em | Em | C | D | Em | Em | C | D',
        tune: `B4 . E5 . G5 - . . | F#5 . E5 . B4 - . . | C5 . E5 . G5 - . . | A5 . G5 . F#5 - . . |
               B4 . E5 . G5 - . . | F#5 . E5 . B5 - . . | A5 . G5 . E5 . C5 . | D5 - - - F#5 - - -`,
      },
      A2: {
        chords: 'Em | Em | C | D | Em | Em | C | D',
        tune: `B4 . E5 . G5 - . . | F#5 . E5 . B4 - . . | C5 . E5 . G5 - . . | A5 . G5 . F#5 - . . |
               B4 . E5 . G5 - . . | F#5 . E5 . B5 - . . | A5 . G5 . E5 . C5 . | D5 - - - F#5 - - -`,
        answer: '. . . . . . B4 E5 | . . . . . . E5 G5 | . . . . . . G4 C5 | . . . . . . A4 D5 | . . . . . . B4 E5 | . . . . . . G5 B5 | . . . . . . . . | . . . . . . . .',
        band: { answer: { play: 'glowKeys', loud: 1.2 }, twinkle: { play: 'zoom', does: '1 1 5 1 8 1 5 1 1 1 5 1 8 1 5 1', loud: 0.45 } },
      },
      B: {
        chords: 'G | D | C | G | Em | D | C | B7',
        tune: `B5 - D6 - B5 - G5 - | A5 - - - F#5 - D5 - | G5 - E5 - C5 - E5 - | D5 - - - . . . . |
               B5 - D6 - B5 - G5 - | A5 - - - F#5 - D5 - | G5 - E5 - C5 - E5 - | F#5 - - - D#5 - B4 -`,
        band: { under: { play: 'glowKeys', loud: 1.2 }, chords: { play: 'strings', does: 'x - - - - - - -' }, twinkle: { play: 'zoom', does: '1 1 5 1 8 1 5 1 1 1 5 1 8 1 5 1', loud: 0.45 } },
      },
    },
  },
  {
    // The Old Gang: a big band in a ballroom, and everybody wants a dance
    id: 'old-gang',
    name: 'Rematch!',
    bpm: 178,
    swing: 1,
    echo: 0.05,
    room: 0.35,
    loop: true,
    band: {
      lead: { play: 'brass' },
      answer: { play: 'clarinet', loud: 1.2 },
      chords: { play: 'piano', does: '. . x . . x . .|. x . . x . . .' },
      bass: { play: 'upright', does: '1 - 3 - 5 - 6 -|8 - 6 - 5 - > -' },
      drums: { ...BEATS.swing, kick: 'x... x... x... x...', snare: '.... x... .... x..o' },
      fill: FILLS.toms,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'C', 'A2'],
    parts: {
      A: {
        chords: 'Dm | Dm | Dm | Dm | Gm | Dm | A7 | Dm',
        tune: `D5 . F5 . G5 G#5 A5 . | . A5 . G5 F5 . D5 . | D5 . F5 . G5 G#5 A5 . | . C6 . A5 - . . . |
               G5 . Bb5 . D6 . Bb5 . | A5 . F5 . D5 . F5 . | E5 . G5 . C#6 - A5 . | D6 . . D5 . . . .`,
      },
      A2: {
        chords: 'Dm | Dm | Dm | Dm | Gm | Dm | A7 | Dm',
        tune: `D5 . F5 . G5 G#5 A5 . | . A5 . G5 F5 . D5 . | D5 . F5 . G5 G#5 A5 . | . C6 . A5 - . . . |
               G5 . Bb5 . D6 . Bb5 . | A5 . F5 . D5 . F5 . | E5 . G5 . C#6 - A5 . | D6 . . D5 . . . .`,
        answer: '. . . . . . . . | . . . . . . A5 D6 | . . . . . . . . | . . . . . F6 D6 A5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . D6 . .',
        band: { under: { play: 'brass' } },
      },
      B: {
        chords: 'Bb | F | C7 | F | Bb | F | E7 | A7',
        tune: `D6 - - Bb5 - - F5 - | C6 - - A5 - - F5 - | E5 - G5 - Bb5 - A5 G5 | A5 - - - F5 - . . |
               D6 - - Bb5 - - D6 - | C6 - - A5 - - C6 - | B5 - G#5 - E5 - D5 - | C#5 . E5 . A5 . . .`,
        band: { lead: { play: 'clarinet' }, under: { play: 'strings', loud: 1.3 } },
      },
      C: {
        chords: 'Dm | Dm | Dm | Dm | Gm | Dm | A7 | Dm',
        tune: `A5 D6 A5 F5 D5 . . . | F5 A5 F5 D5 A4 . . . | D5 E5 F5 A5 - . F5 . | A5 . . D6 - . . . |
               Bb5 D6 Bb5 G5 D5 . . . | A5 D6 A5 F5 D5 . . . | E5 G5 A5 C#6 E6 - C#6 . | D6 . . D6 . . . .`,
        answer: '. . . . . D5 F5 A5 | . . . . . D5 F5 A5 | . . . . . . . . | . . . . . . D5 F5 | . . . . . G5 Bb5 D6 | . . . . . F5 A5 D6 | . . . . . . . . | . . . . . . . .',
        band: { lead: { play: 'piano', loud: 1.1 }, answer: { play: 'brass' }, chords: null },
      },
    },
  },
  {
    // Countess Candela: the grandest waltz in the galaxy, with a lullaby locked up in the middle
    id: 'candela',
    name: 'The Countess',
    bpm: 186,
    beats: 3,
    echo: 0.12,
    room: 0.5,
    loud: 0.85,
    loop: true,
    band: {
      lead: { play: 'fiddle' },
      under: { play: 'strings', loud: 1.3 },
      chords: { play: 'harpsichord', does: '. . x . x .' },
      bass: { play: 'buzzBass', does: '1 - - - - -|5 - - - - -' },
      drums: { boom: 'x... .... ....', snare: '.... o... o...|.... o... o.oo', tambourine: '.... x... x...' },
      fill: FILLS.waltz,
      crash: true,
    },
    order: ['A', 'A2', 'B', 'A2', 'Dot', 'B', 'A2'],
    parts: {
      A: {
        chords: 'Am | Am | E7 | E7 | E7 | E7 | Am | Am',
        tune: 'A5 - - - E5 - | C6 - B5 - A5 - | G#5 - - - E5 - | B5 - A5 - G#5 - | D6 - - - B5 - | G#5 - B5 - D6 - | C6 - - - B5 - | A5 - - - . .',
      },
      A2: {
        chords: 'Am | Am | E7 | E7 | E7 | E7 | Am | Am',
        tune: 'A5 - - - E5 - | C6 - B5 - A5 - | G#5 - - - E5 - | B5 - A5 - G#5 - | D6 - - - B5 - | G#5 - B5 - D6 - | C6 - - - B5 - | A5 - - - . .',
        band: { lead: { play: 'brass' }, under: { play: 'brass' }, twinkle: { play: 'harpsichord', does: '1 5 8 10 8 5' } },
      },
      B: {
        chords: 'Dm | Dm | Am | Am | B7 | B7 | E7 | E7',
        tune: 'F5 - A5 - D6 - | D6 - C6 - A5 - | E5 - A5 - C6 - | C6 - B5 - A5 - | D#5 - F#5 - A5 - | B5 - A5 - F#5 - | G#5 - B5 - E6 - | E6 - - - . .',
        band: { lead: { play: 'organ' }, under: { play: 'organ' }, chords: { play: 'strings', does: 'x - - - - -' } },
      },
      Dot: {
        chords: 'C | C | G | G | F | F | C | C | F | F | C | C | G | G | C | E7',
        tune: `E5 - - - G5 - | E5 - - - C5 - | D5 - - - - - | B4 - - - G4 - | C5 - - - A4 - | F4 - - - A4 - | G4 - - - - - | - - - - . . |
               A4 - - - C5 - | F5 - - - C5 - | E5 - - - - - | C5 - - - G4 - | B4 - - - D5 - | G5 - - - D5 - | C5 - - - - - | B4 - - - . .`,
        band: { lead: { play: 'musicBox' }, under: null, chords: { play: 'choir', does: 'x - - - - -' }, twinkle: { play: 'harp', does: '1 5 8 10 8 5' }, bass: { play: 'roundBass', does: '1 - - - - -' }, drums: { ting: 'o... .... ....|.... .... ....' }, fill: null, crash: false },
      },
    },
  },
  {
    // The Night-Light song: what Dot hummed, every night, until somebody small fell asleep
    id: 'night-light',
    name: 'Night Night, Small Person',
    bpm: 84,
    echo: 0.3,
    room: 0.55,
    loud: 1.1,
    loop: true,
    band: {
      lead: { play: 'musicBox' },
      chords: { play: 'glowPad', does: 'x - - - - - - -' },
      twinkle: { play: 'harp', does: '1 . 5 . 8 . 5 .', loud: 0.8 },
      bass: { play: 'roundBass', does: '1 - - - - - - -', loud: 0.7 },
    },
    order: ['A', 'A2'],
    parts: {
      A: {
        chords: 'C | G | F | C | F | C | G | C',
        tune: `E5 - G5 - E5 - C5 - | D5 - - - B4 - G4 - | C5 - A4 - F4 - A4 - | G4 - - - . . . . |
               A4 - C5 - F5 - C5 - | E5 - - - C5 - G4 - | B4 - D5 - G5 - D5 - | C5 - - - . . . .`,
      },
      A2: {
        chords: 'C | G | F | C | F | C | G | C',
        tune: `E5 - G5 - E5 - C5 - | D5 - - - B4 - G4 - | C5 - A4 - F4 - A4 - | G4 - - - . . . . |
               A4 - C5 - F5 - C5 - | E5 - - - C5 - G4 - | B4 - D5 - G5 - D5 - | C5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . G5 - C6 - | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . E5 - G5 -',
        band: { lead: { play: 'choir', loud: 0.95 }, under: { play: 'choir' }, answer: { play: 'musicBox' }, twinkle: { play: 'musicBox', does: '8 . 10 . 12 . 10 .', loud: 0.8 } },
      },
    },
  },
  {
    // The Magpies' Tea Party: clinking cups, pinkies out, and somebody slurping
    id: 'tea-party',
    name: 'One Lump or Two',
    bpm: 126,
    echo: 0.08,
    room: 0.3,
    loud: 1.15,
    loop: true,
    band: {
      lead: { play: 'clarinet' },
      answer: { play: 'glock' },
      chords: { play: 'harpsichord', does: '. . x . . . x .' },
      bass: { play: 'pizzicato', does: '1 . . . 5 . . .', loud: 1.15 },
      drums: { brush: '.... x... .... x...', kick: 'o... .... o... ....', clink: '.... .... .... ....|.... .... .... x.x.' },
      fill: { rim: 'x... x... x.x. x...', clink: '.... .... .... ..x.' },
    },
    order: ['A', 'B', 'A2', 'B2'],
    parts: {
      A: {
        chords: 'G | D7 | G | D7 | C | G | A7 | D7',
        tune: `B4 . D5 . G5 . . . | A5 . F#5 . D5 . . . | B4 . D5 . G5 . B5 . | A5 - - . . . . . |
               E5 . G5 . C6 . . . | B5 . G5 . D5 . . . | C#5 . E5 . A5 . G5 . | F#5 - - . . . . .`,
        answer: '. . . . . . B5 D6 | . . . . . . A5 C6 | . . . . . . . . | . . . . D6 C6 A5 . | . . . . . . E6 G6 | . . . . . . D6 G6 | . . . . . . . . | . . . . A5 C6 D6 .',
      },
      A2: {
        chords: 'G | D7 | G | D7 | C | G | A7 | D7',
        tune: `B4 . D5 . G5 . . . | A5 . F#5 . D5 . . . | B4 . D5 . G5 . B5 . | A5 - - . . . . . |
               E5 . G5 . C6 . . . | B5 . G5 . D5 . . . | C#5 . E5 . A5 . G5 . | F#5 - - . . . . .`,
        answer: '. . . . . . B5 D6 | . . . . . . A5 C6 | . . . . . . . . | . . . . D6 C6 A5 . | . . . . . . E6 G6 | . . . . . . D6 G6 | . . . . . . . . | . . . . A5 C6 D6 .',
        band: { lead: { play: 'harpsichord' }, under: { play: 'pizzicato', loud: 1.6 }, answer: { play: 'kazoo', octave: -1, loud: 0.8 } },
      },
      B: {
        chords: 'Em | B7 | Em | B7 | C | G | D7 | G',
        tune: `E5 F#5 G5 - E5 - . . | D#5 E5 F#5 - B4 - . . | E5 F#5 G5 - B5 - . . | A5 G5 F#5 - . . . . |
               E5 . C5 . E5 . G5 . | D5 . B4 . D5 . G5 . | F#5 . A5 . C6 . A5 . | G5 . . G5 . . . .`,
      },
      B2: {
        chords: 'Em | B7 | Em | B7 | C | G | D7 | G',
        tune: `E5 F#5 G5 - E5 - . . | D#5 E5 F#5 - B4 - . . | E5 F#5 G5 - B5 - . . | A5 G5 F#5 - . . . . |
               E5 . C5 . E5 . G5 . | D5 . B4 . D5 . G5 . | F#5 . A5 . C6 . A5 . | G5 . . G5 . . . .`,
        band: { under: { play: 'flute', loud: 1.2 }, twinkle: { play: 'harpsichord', does: '1 5 8 5 10 5 8 5' } },
      },
    },
  },
];
