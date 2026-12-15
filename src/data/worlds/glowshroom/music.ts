/**
 * GLOWSHROOM BOG'S SONGS. (How to write a song: src/data/music.ts.)
 */
import { bars, type Song } from '../../musicKit';

export const GLOWSHROOM_SONGS: Song[] = [
  {
    // Bouncy and squelchy: a tune for hopping from mushroom to mushroom
    id: 'bog',
    name: 'Mushroom Lane',
    bpm: 126,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Em', 'C', 'G', 'D'],
        melody: bars('E5 . G5 . B5 - A5 G5', 'E5 . G5 . C6 - B5 -', 'D5 . G5 . B5 - A5 G5', 'F#5 - E5 - D5 - . .'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'D'],
        melody: bars('C5 - E5 - A5 - G5 E5', 'G5 - - F#5 E5 - - -', 'E5 - G5 - C6 - B5 G5', 'A5 - - - F#5 - D5 -'),
      },
      C: {
        chords: ['C', 'D', 'Em', 'Em'],
        melody: bars('G5 . . G5 . . E5 -', 'A5 . . A5 . . F#5 -', 'B5 - A5 - G5 - F#5 -', 'E5 - - - - - . .'),
      },
    },
  },
  {
    // Rainy and a bit spooky, in a friendly way
    id: 'soggy',
    name: 'Wet Socks',
    bpm: 108,
    bass: 'pulse',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['Dm', 'Bb', 'Gm', 'A'],
        melody: bars('D5 - F5 - A5 - - .', 'Bb4 - D5 - F5 - E5 D5', 'G4 - Bb4 - D5 - G5 -', 'E5 - C#5 - A4 - . .'),
      },
      B: {
        chords: ['F', 'C', 'Gm', 'A'],
        melody: bars('A5 - - G5 F5 - - -', 'G5 - - E5 C5 - - -', 'Bb4 - D5 - G5 - F5 D5', 'E5 - - - A4 - - .'),
      },
    },
  },
  {
    // King Croak's own song: ribbit, ribbit, STOMP
    id: 'croak',
    name: 'Long Live the Frog',
    bpm: 132,
    bass: 'octave',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Gm', 'Gm', 'Eb', 'D'],
        melody: bars('G4 . G4 . Bb4 - A4 G4', 'G4 . G4 . D5 - C5 Bb4', 'Eb5 . Eb5 . G5 - F5 Eb5', 'D5 - - - F#4 - A4 -'),
      },
      B: {
        chords: ['Cm', 'Gm', 'Cm', 'D'],
        melody: bars('C5 - Eb5 - G5 - - -', 'D5 - Bb4 - G4 - - -', 'C5 - Eb5 - G5 - Ab5 G5', 'F#5 - - - D5 - . .'),
      },
      C: {
        chords: ['Eb', 'F', 'Gm', 'D'],
        melody: bars('G5 - F5 - Eb5 - D5 -', 'A5 - G5 - F5 - C5 -', 'Bb5 - A5 - G5 - D5 -', 'D5 . D5 . D5 - - .'),
      },
    },
  },
  {
    // The Glow-Bug Disco. It only knows one dance, but it's a good one
    id: 'disco',
    name: 'Glow-Bug Boogie',
    bpm: 124,
    bass: 'octave',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Am', 'F', 'C', 'G'],
        melody: bars('A5 . A5 G5 . E5 . G5', 'A5 . A5 C6 . A5 . G5', 'G5 . G5 E5 . C5 . E5', 'D5 - - . B4 - D5 -'),
      },
      B: {
        chords: ['F', 'G', 'Am', 'Am'],
        melody: bars('C6 - - A5 F5 - A5 -', 'B5 - - G5 D5 - G5 -', 'A5 . C6 . B5 . A5 .', 'E5 . G5 . A5 - - .'),
      },
    },
  },
];
