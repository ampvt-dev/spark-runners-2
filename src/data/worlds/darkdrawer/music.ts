/** THE DARK DRAWER'S SONGS. (How to write a song: src/data/music.ts.) */
import { bars, type Song } from '../../musicKit';

export const DARKDRAWER_SONGS: Song[] = [
  {
    // Rummaging. Something rolls. Something else goes ting
    id: 'darkdrawer',
    name: 'It Was in Here Somewhere',
    bpm: 124,
    bass: 'walk',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Em', 'G', 'Am', 'B'],
        melody: bars('E5 . G5 . B5 . G5 .', 'D5 . G5 . B5 - . .', 'C5 . E5 . A5 . E5 .', 'D#5 . F#5 . B5 - . .'),
      },
      B: {
        chords: ['C', 'G', 'Am', 'B'],
        melody: bars('G5 - E5 - C5 . E5 .', 'D5 - B4 - G4 . B4 .', 'A5 - E5 - C5 . E5 .', 'F#5 - D#5 - B4 . . .'),
      },
      C: {
        chords: ['Em', 'D', 'C', 'B'],
        melody: bars('B5 B5 . G5 . E5 G5 .', 'A5 A5 . F#5 . D5 F#5 .', 'G5 G5 . E5 . C5 E5 .', 'F#5 - - D#5 - - B4 .'),
      },
    },
  },
  {
    // The Dust Bunny: hop, hop, hop, hop, SNEEZE
    id: 'dust-bunny',
    name: 'No Hoovering',
    bpm: 148,
    bass: 'gallop',
    arp: 'chord',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Am', 'G', 'F', 'E'],
        melody: bars('A4 . A5 . E5 . A5 .', 'G4 . G5 . D5 . G5 .', 'F4 . F5 . C5 . F5 .', 'E5 G#5 B5 G#5 E5 - . .'),
      },
      B: {
        chords: ['Dm', 'Am', 'E', 'Am'],
        melody: bars('D5 F5 A5 F5 D6 - A5 -', 'C6 A5 E5 A5 C6 - . .', 'B5 G#5 E5 G#5 B5 - E5 -', 'A5 - - - . . E5 .'),
      },
      C: {
        chords: ['F', 'G', 'Am', 'E'],
        melody: bars('F5 - A5 - C6 - A5 -', 'G5 - B5 - D6 - B5 -', 'A5 - C6 - E6 - C6 -', 'B5 - - - . . . .'),
      },
    },
  },
];
