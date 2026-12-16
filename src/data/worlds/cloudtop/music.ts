/**
 * CLOUDTOP ISLES' SONGS. (How to write a song: src/data/music.ts.)
 */
import { bars, type Song } from '../../musicKit';

export const CLOUDTOP_SONGS: Song[] = [
  {
    // Big, breezy and a bit wobbly, like standing on a rope bridge
    id: 'cloudtop',
    name: 'Mind the Gap',
    bpm: 126,
    bass: 'walk',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['D', 'A', 'G', 'A'],
        melody: bars('F#5 - A5 - D6 - A5 -', 'E5 - A5 - C#6 - A5 -', 'B5 - G5 - D5 - G5 B5', 'A5 - - E5 C#5 - E5 .'),
      },
      B: {
        chords: ['Bm', 'G', 'D', 'A'],
        melody: bars('D6 - B5 - F#5 - B5 -', 'B5 - G5 - D5 - G5 -', 'A5 F#5 D5 F#5 A5 - D6 -', 'C#6 - A5 - E5 - . .'),
      },
      C: {
        chords: ['G', 'A', 'D', 'D'],
        melody: bars('G5 - B5 - D6 - B5 G5', 'A5 - C#6 - E6 - C#6 A5', 'D6 - A5 - F#5 - A5 -', 'D5 - - - . . A4 .'),
      },
    },
  },
  {
    // The chase: a postman's knock that never stops running
    id: 'special-delivery',
    name: 'Return to Sender',
    bpm: 158,
    bass: 'gallop',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Em', 'Em', 'C', 'D'],
        melody: bars('E5 . E5 E5 G5 . E5 .', 'B5 . B5 B5 A5 . G5 .', 'C6 . G5 . E5 . G5 C6', 'D6 . A5 . F#5 . A5 .'),
      },
      B: {
        chords: ['G', 'D', 'Em', 'C'],
        melody: bars('B5 - D6 - B5 G5 D5 G5', 'A5 - D6 - A5 F#5 D5 F#5', 'G5 - B5 - E5 G5 B5 E6', 'E6 - C6 - G5 - E5 .'),
      },
      C: {
        chords: ['Am', 'B', 'Em', 'Em'],
        melody: bars('A5 C6 E6 C6 A5 - E5 -', 'B5 - D#5 - F#5 - B5 -', 'E6 - B5 - G5 - E5 -', 'E5 . E5 . E5 - . .'),
      },
    },
  },
  {
    // Lighthouse Row: slow, round and round, like the light itself
    id: 'lighthouse',
    name: 'One Long, Two Short',
    bpm: 100,
    bass: 'pulse',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Am', 'F', 'C', 'G'],
        melody: bars('A5 - - - E5 - C5 -', 'A5 - - - F5 - C5 -', 'G5 - - - E5 - C5 -', 'B4 - - - D5 - G5 -'),
      },
      B: {
        chords: ['F', 'G', 'Am', 'E'],
        melody: bars('C6 - - A5 F5 - A5 -', 'B5 - - G5 D5 - G5 -', 'A5 - - E5 C5 - E5 -', 'G#5 - - - E5 - . .'),
      },
    },
  },
  {
    // The Baron's song: very grand, very golden, definitely not a chicken
    id: 'baron',
    name: 'Not a Chicken',
    bpm: 144,
    bass: 'octave',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Dm', 'A', 'Dm', 'C'],
        melody: bars('D5 . D5 F5 A5 - F5 D5', 'C#5 . C#5 E5 A5 - E5 C#5', 'D5 F5 A5 D6 A5 - F5 -', 'E5 - G5 - C6 - G5 .'),
      },
      B: {
        chords: ['Bb', 'F', 'G', 'A'],
        melody: bars('D6 - Bb5 - F5 - Bb5 -', 'C6 - A5 - F5 - A5 -', 'B5 - G5 - D5 - G5 -', 'C#6 - - A5 E5 - A5 .'),
      },
      C: {
        chords: ['Dm', 'Bb', 'A', 'Dm'],
        melody: bars('F5 A5 D6 A5 F5 A5 D6 A5', 'F5 Bb5 D6 Bb5 F5 Bb5 D6 Bb5', 'E5 A5 C#6 A5 E5 - C#5 -', 'D5 - - - D5 - . .'),
      },
    },
  },
  {
    // Cloud Nine: a lullaby for sheep
    id: 'lullaby',
    name: 'Baa Baa Byes',
    bpm: 84,
    bass: 'pulse',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'B'],
    parts: {
      A: {
        chords: ['C', 'F', 'C', 'G'],
        melody: bars('E5 - - G5 E5 - C5 -', 'A5 - - C6 A5 - F5 -', 'G5 - - E5 C5 - E5 -', 'D5 - - - . . G4 .'),
      },
      B: {
        chords: ['Am', 'F', 'G', 'C'],
        melody: bars('C6 - - A5 E5 - A5 -', 'A5 - - F5 C5 - F5 -', 'G5 - - D5 B4 - D5 -', 'C5 - - - - - . .'),
      },
    },
  },
];
