/**
 * THE SNOOZE'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * Both songs have the Night-Light song inside them. Everybody here is nearly asleep.
 */
import { BEATS, FILLS, type Song } from '../../musicKit';

export const DAWN_SONGS: Song[] = [
  {
    // A lullaby that keeps forgetting to be sleepy
    id: 'dawn',
    name: 'Five More Minutes',
    bpm: 108,
    swing: 0.7,
    echo: 0.2,
    room: 0.3,
    loop: true,
    band: {
      lead: { play: 'whistle' },
      chords: { play: 'glowKeys', does: 'x - . x . . x .' },
      bass: { play: 'slap', does: '1 - . 1 . 5 8 .|1 - . 1 . 5 3 >' },
      drums: { ...BEATS.lazy, tick: '..o. ..o. ..o. ..o.' },
      fill: FILLS.claps,
    },
    order: ['A', 'A2', 'Dot', 'A2', 'Dot2'],
    parts: {
      A: {
        chords: 'F | Dm | Bb | C7 | F | Dm | Bb C7 | F',
        tune: `C5 - F5 G5 A5 - - - | A5 - G5 F5 D5 - - - | D5 - F5 G5 Bb5 - A5 - | G5 - - - . . . . |
               C5 - F5 G5 A5 - C6 - | D6 - C6 A5 F5 - . . | Bb5 - A5 F5 G5 - E5 - | F5 - - - . . . .`,
      },
      A2: {
        chords: 'F | Dm | Bb | C7 | F | Dm | Bb C7 | F',
        tune: `C5 - F5 G5 A5 - - - | A5 - G5 F5 D5 - - - | D5 - F5 G5 Bb5 - A5 - | G5 - - - . . . . |
               C5 - F5 G5 A5 - C6 - | D6 - C6 A5 F5 - . . | Bb5 - A5 F5 G5 - E5 - | F5 - - - . . . .`,
        answer: '. . . . . . C6 A5 | . . . . . . D6 A5 | . . . . . . . . | . . . . E5 G5 Bb5 C6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . C6 A5 F5 .',
        band: { lead: { play: 'clarinet' }, under: { play: 'vibes' }, answer: { play: 'steelPan', loud: 0.9 } },
      },
      Dot: {
        chords: 'F | C | Bb | F | Bb | F | C | F',
        tune: `A5 - C6 - A5 - F5 - | G5 - - - E5 - C5 - | F5 - D5 - Bb4 - D5 - | C5 - - - . . . . |
               D5 - F5 - Bb5 - F5 - | A5 - - - F5 - C5 - | E5 - G5 - C6 - G5 - | F5 - - - . . . .`,
        band: { lead: { play: 'musicBox' }, chords: { play: 'glowPad', does: 'x - - - - - - -' }, twinkle: { play: 'harp', does: '1 5 8 5 10 5 8 5' }, bass: { play: 'roundBass', does: '1 - - - 5 - - -' }, drums: { tick: 'x... .... x... ....', tock: '.... x... .... x...' } },
      },
      Dot2: {
        chords: 'F | C | Bb | F | Bb | F | C | F',
        tune: `A5 - C6 - A5 - F5 - | G5 - - - E5 - C5 - | F5 - D5 - Bb4 - D5 - | C5 - - - . . . . |
               D5 - F5 - Bb5 - F5 - | A5 - - - F5 - C5 - | E5 - G5 - C6 - G5 - | F5 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . F5 A5 C6 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . A5 C6 F6 .',
        band: { lead: { play: 'brass', loud: 0.85 }, under: { play: 'strings', loud: 1.3 }, answer: { play: 'steelPan' } },
      },
    },
  },
  {
    // Lord Snooze: tick tock tick tock BRRRRRRING! (And in the middle, he nods off)
    id: 'lord-snooze',
    name: 'Tick Tock BRRRING',
    bpm: 152,
    echo: 0.1,
    room: 0.35,
    loud: 1.1,
    loop: true,
    band: {
      lead: { play: 'brass' },
      chords: { play: 'zoom', does: 'x . . x . . x .' },
      bass: { play: 'buzzBass', does: '1 . 1 . 5 . 5 .|1 . 1 . 5 . 3 >' },
      drums: { tick: 'x... .... x... ....', tock: '.... x... .... x...', kick: 'x... x... x... x...', snare: '.... x... .... x...', hat: '..x. ..x. ..x. ..x.' },
      fill: { kick: 'x... x... x... ....', snare: 'x.x. x.x. xxxx xxxx' },
      crash: true,
    },
    order: ['A', 'A2', 'B', 'Dot', 'A2', 'B'],
    parts: {
      A: {
        chords: 'Gm | Gm | Eb | D7 | Gm | Gm | Eb | D7',
        tune: `G4 . D5 . G4 . D5 . | Bb5 . A5 . G5 . D5 . | Eb5 . Bb4 . Eb5 . G5 . | F#5 - - - . . . . |
               G4 . D5 . G4 . D5 . | Bb5 . C6 . D6 . Bb5 . | Bb5 . G5 . Eb5 . G5 . | D6 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . D6 C6 D6 C6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | D6 C6 D6 C6 D6 C6 D6 C6',
        band: { lead: { play: 'bell', loud: 0.9 }, answer: { play: 'bell' } },
      },
      A2: {
        chords: 'Gm | Gm | Eb | D7 | Gm | Gm | Eb | D7',
        tune: `G4 . D5 . G4 . D5 . | Bb5 . A5 . G5 . D5 . | Eb5 . Bb4 . Eb5 . G5 . | F#5 - - - . . . . |
               G4 . D5 . G4 . D5 . | Bb5 . C6 . D6 . Bb5 . | Bb5 . G5 . Eb5 . G5 . | D6 - - - . . . .`,
        answer: '. . . . . . . . | . . . . . . . . | . . . . . . . . | . . D6 C6 D6 C6 D6 C6 | . . . . . . . . | . . . . . . . . | . . . . . . . . | D6 C6 D6 C6 D6 C6 D6 C6',
        band: { under: { play: 'brass' }, answer: { play: 'bell' } },
      },
      B: {
        chords: 'Bb | F | Gm | Dm | Eb | Bb | Cm | D7',
        tune: `F5 - - D5 Bb4 - D5 - | C5 - - - F5 - - - | D5 - - Bb4 G4 - Bb4 - | A4 - - - D5 - - - |
               G5 - - Eb5 Bb4 - Eb5 - | D5 - - - F5 - Bb5 - | C6 - G5 - Eb5 - G5 - | F#5 - - - A5 - D6 -`,
        band: { lead: { play: 'zoom' }, under: { play: 'brass' }, chords: { play: 'strings', does: 'x - - - x - - -' }, drums: BEATS.stomp, fill: FILLS.toms },
      },
      Dot: {
        chords: 'Bb | F | Eb | Bb | Eb | Bb | F | D7',
        tune: `D5 - F5 - D5 - Bb4 - | C5 - - - A4 - F4 - | Bb4 - G4 - Eb4 - G4 - | F4 - - - . . . . |
               G4 - Bb4 - Eb5 - Bb4 - | D5 - - - Bb4 - F4 - | A4 - C5 - F5 - C5 - | D5 - - - . . . .`,
        band: { lead: { play: 'musicBox' }, chords: { play: 'choir', does: 'x - - - - - - -' }, twinkle: { play: 'harp', does: '1 5 8 5 10 5 8 5' }, bass: { play: 'roundBass', does: '1 - - - - - - -' }, drums: { tick: 'x... .... x... ....', tock: '.... x... .... x...' }, fill: { tick: 'x... .... x... ....', snare: '.... .... oooo xxxX' }, crash: false },
      },
    },
  },
];
