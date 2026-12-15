/**
 * EMBER FORGE'S SONGS. (How to write a song: src/data/music.ts.)
 */
import { bars, type Song } from '../../musicKit';

export const EMBERFORGE_SONGS: Song[] = [
  {
    // Clank, clank, clank: hammers keeping time
    id: 'forge',
    name: 'Hot Feet',
    bpm: 138,
    bass: 'gallop',
    arp: 'up',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Dm', 'Dm', 'Bb', 'C'],
        melody: bars('D5 . D5 F5 - E5 D5 .', 'A4 . D5 F5 - G5 A5 -', 'Bb5 - A5 G5 - F5 D5 -', 'E5 . E5 G5 - F5 E5 -'),
      },
      B: {
        chords: ['Gm', 'Dm', 'Bb', 'A'],
        melody: bars('G5 - - Bb5 A5 - G5 -', 'F5 - - A5 G5 - F5 -', 'D5 - F5 - Bb5 - A5 G5', 'A5 - - - C#5 - E5 -'),
      },
      C: {
        chords: ['Bb', 'C', 'Dm', 'Dm'],
        melody: bars('F5 - D5 - Bb4 - D5 -', 'G5 - E5 - C5 - E5 -', 'A5 - - F5 D5 - F5 -', 'D5 - - - . . . .'),
      },
    },
  },
  {
    // The Bottle Works: conveyor belts going round and round
    id: 'bottles',
    name: 'Nine Hundred Bottles',
    bpm: 122,
    bass: 'pulse',
    arp: 'updown',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Am', 'E', 'Am', 'G'],
        melody: bars('A4 C5 E5 C5 A4 C5 E5 .', 'G#4 B4 E5 B4 G#4 B4 E5 .', 'A4 C5 E5 A5 G5 E5 C5 .', 'B4 D5 G5 D5 B4 - . .'),
      },
      B: {
        chords: ['F', 'C', 'Dm', 'E'],
        melody: bars('A5 - F5 - C5 - F5 -', 'G5 - E5 - C5 - E5 -', 'F5 - A5 - D5 - F5 -', 'E5 - - G#5 B5 - - .'),
      },
    },
  },
  {
    // Old Smelty's song: big, slow, heavy feet
    id: 'smelty',
    name: 'Mind the Oven',
    bpm: 128,
    bass: 'octave',
    arp: 'chord',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'C', 'A'],
    parts: {
      A: {
        chords: ['Em', 'Em', 'C', 'B'],
        melody: bars('E4 . E4 . G4 - F#4 E4', 'B4 . B4 . D5 - C5 B4', 'C5 . E5 . G5 - F#5 E5', 'D#5 - - - F#4 - B4 -'),
      },
      B: {
        chords: ['Am', 'Em', 'F', 'B'],
        melody: bars('A5 - G5 - E5 - C5 -', 'G5 - F#5 - E5 - B4 -', 'A5 - G5 - F5 - C5 -', 'F#5 - D#5 - B4 - - .'),
      },
      C: {
        chords: ['C', 'D', 'Em', 'Em'],
        melody: bars('G5 - - E5 C5 - E5 -', 'A5 - - F#5 D5 - F#5 -', 'B5 - A5 - G5 - F#5 -', 'E5 - . . E5 - . .'),
      },
    },
  },
  {
    // The Marshmallow Mine: a campfire song
    id: 'mallow',
    name: 'Toasty',
    bpm: 104,
    bass: 'walk',
    arp: 'chord',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'A'],
    parts: {
      A: {
        chords: ['G', 'C', 'G', 'D'],
        melody: bars('B4 - D5 - G5 - - D5', 'E5 - G5 - E5 - C5 -', 'D5 - B4 - G4 - B4 -', 'A4 - - - D5 - . .'),
      },
      B: {
        chords: ['C', 'G', 'Am7', 'D7'],
        melody: bars('E5 - - F#5 G5 - E5 -', 'D5 - - E5 D5 - B4 -', 'C5 - E5 - G5 - E5 -', 'F#5 - - - A5 - . .'),
      },
    },
  },
];
