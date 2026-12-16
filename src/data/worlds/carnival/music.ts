/**
 * CARNIVAL COMET'S SONGS. (How to write a song: src/data/music.ts.)
 */
import { bars, type Song } from '../../musicKit';

export const CARNIVAL_SONGS: Song[] = [
  {
    // Oom-pah, oom-pah: a fairground organ that's had too much candy floss
    id: 'carnival',
    name: 'Step Right Up',
    bpm: 144,
    bass: 'octave',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['C', 'G', 'G', 'C'],
        melody: bars('G5 E5 C5 E5 G5 - E5 .', 'F5 D5 B4 D5 F5 - D5 .', 'G5 F5 D5 F5 B5 - G5 .', 'E5 G5 E5 C5 C5 - . .'),
      },
      B: {
        chords: ['F', 'C', 'D', 'G'],
        melody: bars('A5 - C5 - F5 - A5 -', 'G5 - C5 - E5 - G5 -', 'F#5 - A5 - D5 - F#5 -', 'G5 A5 B5 A5 G5 - D5 .'),
      },
      C: {
        chords: ['Am', 'E', 'F', 'G'],
        melody: bars('C5 . E5 . A5 - G5 E5', 'B4 . E5 . G#5 - E5 .', 'A5 G5 F5 E5 F5 - C5 .', 'D5 E5 F5 G5 B5 - G5 .'),
      },
    },
  },
  {
    // The Star Parade: a marching band that believes in you
    id: 'parade',
    name: 'Here Comes Twinkle',
    bpm: 120,
    bass: 'walk',
    arp: 'up',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['F', 'Bb', 'C', 'F'],
        melody: bars('C5 - F5 - A5 - F5 A5', 'D5 - F5 - Bb5 - A5 G5', 'G5 - E5 - C5 - E5 G5', 'A5 - - G5 F5 - . .'),
      },
      B: {
        chords: ['Dm', 'Am', 'Bb', 'C'],
        melody: bars('F5 - A5 - D5 - F5 -', 'E5 - A5 - C5 - E5 -', 'D5 E5 F5 G5 Bb5 - F5 -', 'G5 - - E5 C5 - . .'),
      },
      C: {
        chords: ['Bb', 'F', 'C', 'F'],
        melody: bars('Bb5 - A5 - G5 - F5 -', 'A5 - G5 - F5 - C5 -', 'G5 - F5 - E5 - D5 -', 'F5 - - - F5 - . .'),
      },
    },
  },
  {
    // Razzle Dazzle's song: wind the handle... wait for it... POP!
    id: 'razzle',
    name: 'Wait For It',
    bpm: 150,
    bass: 'gallop',
    arp: 'updown',
    drums: 'rock',
    loop: true,
    order: ['A', 'A', 'B', 'C', 'A'],
    parts: {
      A: {
        chords: ['Am', 'E', 'Am', 'E'],
        melody: bars('A4 . C5 . E5 - C5 A4', 'B4 . D5 . E5 - D5 B4', 'C5 . E5 . A5 - G5 E5', 'G#5 - E5 - B4 - E5 .'),
      },
      B: {
        chords: ['F', 'G', 'Am', 'Am'],
        melody: bars('A5 - F5 - C5 - F5 A5', 'B5 - G5 - D5 - G5 B5', 'C5 E5 A5 E5 C5 E5 A5 E5', 'A5 . A5 . A5 - - .'),
      },
      C: {
        chords: ['Dm', 'Am', 'E', 'Am'],
        melody: bars('F5 - - A5 F5 - D5 -', 'E5 - - A5 E5 - C5 -', 'D5 - B4 - G#4 - B4 -', 'A4 - C5 - A4 - . .'),
      },
    },
  },
  {
    // The Hall of Mirrors: the tune goes up, then comes back down exactly the same way
    id: 'mirrors',
    name: 'Sdrawkcab',
    bpm: 112,
    bass: 'pulse',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'B'],
    parts: {
      A: {
        chords: ['Em', 'C', 'C', 'Em'],
        melody: bars('E5 G5 B5 G5 G5 B5 G5 E5', 'C5 E5 G5 E5 E5 G5 E5 C5', 'C5 - G5 - - G5 - C5', 'E5 - B4 - - B4 - E5'),
      },
      B: {
        chords: ['Am', 'D', 'D', 'Am'],
        melody: bars('A5 - E5 - C5 - E5 -', 'F#5 - D5 - A4 - D5 -', 'D5 - A4 - D5 - F#5 -', 'E5 - C5 - E5 - A5 -'),
      },
    },
  },
];
