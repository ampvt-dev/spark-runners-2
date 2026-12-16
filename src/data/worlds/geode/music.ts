/**
 * THE GEODE MINES' SONGS. (How to write a song: src/data/music.ts.)
 */
import { bars, type Song } from '../../musicKit';

export const GEODE_SONGS: Song[] = [
  {
    // Tiptoeing down a ladder, with something sparkly at the bottom
    id: 'geode',
    name: 'Mind Your Head',
    bpm: 112,
    bass: 'pulse',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Em', 'C', 'Am', 'B'],
        melody: bars('E5 - . G5 - . B5 -', 'C6 - . G5 - . E5 -', 'A5 - . C6 - . E6 -', 'D#6 - B5 - F#5 - B5 .'),
      },
      B: {
        chords: ['G', 'D', 'Em', 'C'],
        melody: bars('D6 - B5 - G5 - B5 -', 'A5 - F#5 - D5 - F#5 -', 'G5 B5 E6 B5 G5 - E5 -', 'E5 - G5 - C6 - . .'),
      },
      C: {
        chords: ['Am', 'B', 'Em', 'Em'],
        melody: bars('C6 - A5 - E5 - A5 C6', 'B5 - F#5 - D#5 - F#5 B5', 'E6 - - B5 G5 - B5 -', 'E5 - - - . . B4 .'),
      },
    },
  },
  {
    // The Mine Cart: clackety-clack, clackety-clack, and no brakes
    id: 'mine-cart',
    name: 'No Brakes',
    bpm: 172,
    bass: 'gallop',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Am', 'Am', 'F', 'G'],
        melody: bars('A5 . A5 C6 E6 . C6 A5', 'A5 . A5 C6 E6 . G6 E6', 'F6 . C6 A5 F5 . A5 C6', 'G5 . B5 D6 G6 . D6 B5'),
      },
      B: {
        chords: ['C', 'G', 'Am', 'E'],
        melody: bars('E6 - C6 - G5 C6 E6 C6', 'D6 - B5 - G5 B5 D6 B5', 'C6 - A5 - E5 A5 C6 A5', 'B5 - G#5 - E5 - G#5 B5'),
      },
      C: {
        chords: ['F', 'G', 'Am', 'Am'],
        melody: bars('A5 C6 F6 C6 A5 - F5 -', 'B5 D6 G6 D6 B5 - G5 -', 'E6 - C6 - A5 - E5 -', 'A5 . A5 . A5 - . .'),
      },
    },
  },
  {
    // Echo Cavern: every bit comes twice. Comes twice.
    id: 'echo-cavern',
    name: 'Hello Hello',
    bpm: 92,
    bass: 'pulse',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Dm', 'Dm', 'Bb', 'C'],
        melody: bars('D6 - A5 - . . . .', 'D5 - A4 - . . . .', 'F5 - Bb5 - . . D5 -', 'E5 - G5 - . . C5 -'),
      },
      B: {
        chords: ['F', 'C', 'Dm', 'A'],
        melody: bars('A5 - - C6 . . C5 -', 'G5 - - E5 . . E5 -', 'F5 - - D5 . . A4 -', 'C#5 - - - E5 - . .'),
      },
    },
  },
  {
    // The Big Digger: heavy feet, a drill, and no idea where he's going
    id: 'big-digger',
    name: 'Has Anybody Seen My Glasses',
    bpm: 138,
    bass: 'octave',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Em', 'Em', 'D', 'B'],
        melody: bars('E5 . E5 . G5 E5 B4 .', 'E5 . E5 . B5 G5 E5 .', 'D5 . D5 . F#5 D5 A4 .', 'B4 . D#5 . F#5 . B5 .'),
      },
      B: {
        chords: ['C', 'G', 'Am', 'B'],
        melody: bars('C6 - G5 - E5 - G5 -', 'B5 - G5 - D5 - G5 -', 'A5 - E5 - C5 - E5 -', 'B5 - - F#5 D#5 - F#5 .'),
      },
      C: {
        chords: ['Em', 'C', 'B', 'Em'],
        melody: bars('G5 B5 E6 B5 G5 B5 E6 B5', 'G5 C6 E6 C6 G5 C6 E6 C6', 'F#5 B5 D#6 B5 F#5 - D#5 -', 'E5 - - - E5 - . .'),
      },
    },
  },
  {
    // The Sock Seam: soft, stripy and a bit fluffy
    id: 'sock-seam',
    name: 'One of a Pair',
    bpm: 108,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B'],
    parts: {
      A: {
        chords: ['G', 'Em', 'C', 'D'],
        melody: bars('G5 - B5 - D6 - B5 -', 'G5 - B5 - E6 - B5 -', 'C6 - G5 - E5 - G5 -', 'A5 - F#5 - D5 - . .'),
      },
      B: {
        chords: ['C', 'D', 'G', 'G'],
        melody: bars('E6 - C6 - G5 - C6 -', 'D6 - A5 - F#5 - A5 -', 'B5 - G5 - D5 - G5 -', 'G5 - - - . . D5 .'),
      },
    },
  },
];
