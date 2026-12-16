/**
 * THE LANTERN ARK'S SONGS. (How to write a song: src/data/music.ts.)
 *
 * The Night-Light song is the tune they all come from. Listen: it's hiding inside
 * the Countess's big boss song too, played very loud.
 */
import { bars, type Song } from '../../musicKit';

export const ARK_SONGS: Song[] = [
  {
    // Creeping through somebody's very nice house
    id: 'ark',
    name: 'Wipe Your Feet',
    bpm: 118,
    bass: 'walk',
    arp: 'up',
    drums: 'chill',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Am', 'F', 'C', 'E'],
        melody: bars('A5 - . C6 - . E6 -', 'C6 - . A5 - . F5 -', 'G5 - . C6 - . E6 -', 'B5 - G#5 - E5 - B5 .'),
      },
      B: {
        chords: ['Dm', 'Am', 'Bb', 'E'],
        melody: bars('D6 - A5 - F5 - A5 -', 'C6 - A5 - E5 - A5 -', 'D6 - Bb5 - F5 - Bb5 -', 'E5 G#5 B5 G#5 E6 - . .'),
      },
      C: {
        chords: ['F', 'G', 'Am', 'Am'],
        melody: bars('A5 - C6 - F6 - C6 -', 'B5 - D6 - G6 - D6 -', 'E6 - - C6 A5 - C6 -', 'A5 - - - . . E5 .'),
      },
    },
  },
  {
    // The Night Run: quick, quiet steps, and one little lamp
    id: 'night-run',
    name: 'One Little Lamp',
    bpm: 132,
    bass: 'pulse',
    arp: 'updown',
    drums: 'chill',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Em', 'Em', 'C', 'D'],
        melody: bars('E5 . . G5 . . B5 .', 'E5 . . G5 . . D6 .', 'C6 . . G5 . . E5 .', 'D5 . . F#5 . . A5 .'),
      },
      B: {
        chords: ['Am', 'Em', 'C', 'B'],
        melody: bars('C6 - B5 A5 - . E5 .', 'B5 - A5 G5 - . E5 .', 'G5 - E5 C5 - . G5 .', 'F#5 - - D#5 . . B4 .'),
      },
      C: {
        chords: ['G', 'D', 'Em', 'Em'],
        melody: bars('B5 - - D6 - . B5 .', 'A5 - - D6 - . A5 .', 'G5 - - B5 - . E6 .', 'E6 - - - . . . .'),
      },
    },
  },
  {
    // The Old Gang: everybody's here, and everybody wants a dance
    id: 'old-gang',
    name: 'Rematch!',
    bpm: 158,
    bass: 'octave',
    arp: 'chord',
    drums: 'rock',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['Dm', 'Dm', 'Bb', 'C'],
        melody: bars('D5 . D5 F5 . A5 D6 .', 'D6 . C6 A5 . F5 D5 .', 'Bb5 . Bb5 D6 . F6 D6 .', 'C6 . G5 E5 . G5 C6 .'),
      },
      B: {
        chords: ['F', 'C', 'Gm', 'A'],
        melody: bars('A5 - C6 - F6 - C6 A5', 'G5 - C6 - E6 - C6 G5', 'Bb5 - D6 - G6 - D6 Bb5', 'A5 - C#6 - E6 - C#6 .'),
      },
      C: {
        chords: ['Bb', 'C', 'Dm', 'Dm'],
        melody: bars('F6 D6 Bb5 D6 F6 - D6 -', 'G6 E6 C6 E6 G6 - E6 -', 'F6 - D6 - A5 - D6 -', 'D6 . D6 . D6 - . .'),
      },
    },
  },
  {
    // Countess Candela: the Night-Light song in its very grandest dress
    id: 'candela',
    name: 'The Countess',
    bpm: 144,
    bass: 'gallop',
    arp: 'chord',
    drums: 'march',
    loop: true,
    order: ['A', 'A', 'B', 'C'],
    parts: {
      A: {
        chords: ['Am', 'F', 'G', 'E'],
        melody: bars('A5 - - E5 A5 - C6 -', 'C6 - - A5 F5 - A5 -', 'B5 - - G5 D5 - G5 -', 'G#5 - B5 - E6 - B5 -'),
      },
      B: {
        chords: ['C', 'G', 'F', 'C'], // (this bit is the lullaby)
        melody: bars('E6 - G6 - E6 - C6 -', 'D6 - - - B5 - G5 -', 'C6 - A5 - F5 - A5 -', 'G5 - - - E5 - G5 .'),
      },
      C: {
        chords: ['Dm', 'Am', 'E', 'Am'],
        melody: bars('F6 - D6 A5 D6 - F6 -', 'E6 - C6 A5 C6 - E6 -', 'D6 B5 G#5 B5 D6 B5 G#5 E5', 'A5 - - - A5 - . .'),
      },
    },
  },
  {
    // The Night-Light song: what Dot hummed, every night, until somebody small fell asleep
    id: 'night-light',
    name: 'Night Night, Small Person',
    bpm: 84,
    bass: 'pulse',
    arp: 'up',
    drums: 'none',
    loop: true,
    order: ['A', 'B'],
    parts: {
      A: {
        chords: ['C', 'G', 'F', 'C'],
        melody: bars('E5 - G5 - E5 - C5 -', 'D5 - - - B4 - G4 -', 'C5 - A4 - F4 - A4 -', 'G4 - - - . . . .'),
      },
      B: {
        chords: ['F', 'C', 'G', 'C'],
        melody: bars('A4 - C5 - F5 - C5 -', 'E5 - - - C5 - G4 -', 'B4 - D5 - G5 - D5 -', 'C5 - - - . . . .'),
      },
    },
  },
  {
    // The Magpies' Tea Party: clinking cups, and somebody slurping
    id: 'tea-party',
    name: 'One Lump or Two',
    bpm: 126,
    bass: 'walk',
    arp: 'updown',
    drums: 'march',
    loop: true,
    order: ['A', 'B', 'A', 'C'],
    parts: {
      A: {
        chords: ['G', 'C', 'D', 'G'],
        melody: bars('B5 . D6 . B5 . G5 .', 'C6 . E6 . C6 . G5 .', 'A5 . D6 . F#6 . D6 .', 'G6 . . D6 B5 . G5 .'),
      },
      B: {
        chords: ['Em', 'Am', 'D', 'G'],
        melody: bars('G5 - B5 - E6 - B5 -', 'A5 - C6 - E6 - C6 -', 'F#5 - A5 - D6 - A5 -', 'B5 - G5 - D5 - . .'),
      },
      C: {
        chords: ['C', 'G', 'Am', 'D'],
        melody: bars('E6 E6 . C6 . G5 C6 .', 'D6 D6 . B5 . G5 B5 .', 'C6 C6 . A5 . E5 A5 .', 'D6 - A5 - F#5 - A5 .'),
      },
    },
  },
];
