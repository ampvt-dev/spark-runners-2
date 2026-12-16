/** THE SNOOZE'S SONGS. (How to write a song: src/data/music.ts.) */
import { bars, type Song } from '../../musicKit';

export const DAWN_SONGS: Song[] = [
  {
    // A lullaby that keeps forgetting to be sleepy
    id: 'dawn',
    name: 'Five More Minutes',
    bpm: 118,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['C', 'Am', 'F', 'G'],
        melody: bars('G5 - E5 - C5 . E5 .', 'A5 - E5 - C5 . E5 .', 'A5 - F5 - C5 . F5 .', 'B5 - G5 - D5 . . .'),
      },
      B: {
        chords: ['F', 'G', 'Em', 'Am'],
        melody: bars('C6 . A5 . F5 . A5 .', 'D6 . B5 . G5 . B5 .', 'B5 . G5 . E5 . G5 .', 'A5 - - - E5 - . .'),
      },
      C: {
        chords: ['Dm', 'G', 'C', 'G'],
        melody: bars('F5 A5 D6 A5 F5 . A5 .', 'G5 B5 D6 B5 G5 . B5 .', 'E6 - D6 - C6 - G5 -', 'B5 - - - . . G5 .'),
      },
    },
  },
  {
    // Lord Snooze: tick tock tick tock BRRRRRRING
    id: 'lord-snooze',
    name: 'Tick Tock BRRRING',
    bpm: 150,
    bass: 'gallop',
    arp: 'chord',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Em', 'C', 'D', 'B'],
        melody: bars('E5 . B4 . E5 . B4 .', 'E5 . C5 . G5 . C5 .', 'D5 . A4 . F#5 . D5 .', 'B5 F#5 B5 F#5 B5 F#5 B5 .'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'D'],
        melody: bars('C6 - A5 - E5 - A5 -', 'B5 - G5 - E5 - G5 -', 'G5 E5 C5 E5 G5 - E5 -', 'A5 F#5 D5 F#5 A5 - . .'),
      },
      C: {
        chords: ['C', 'D', 'G', 'B'],
        melody: bars('E5 - G5 - C6 - G5 -', 'F#5 - A5 - D6 - A5 -', 'G5 - B5 - D6 - B5 -', 'D#6 - B5 - F#5 - . .'),
      },
    },
  },
];
