/**
 * NOTES: music math for the band.
 *
 *  - noteFrequency('A4') → 440 (how fast the speaker wiggles, in Hz)
 *  - chordNotes('Am', 3) → the notes of A minor, starting in octave 3
 *  - countUp('Am', 5) → how far the 5th note of an A minor tune is above A
 *  - closeChord('F', 60) → the notes of F that are nearest to middle C
 *  - readTune('C5 - . | E5') → a written tune as notes with lengths
 *
 * No Phaser and no sound in here, so it's easy to test.
 */

const LETTERS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** Turns 'C#5' or 'Bb4' into a MIDI note number (A4 = 69). Returns null if it isn't a note. */
export function noteNumber(name: string): number | null {
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(name);
  if (!m) return null;
  const shift = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  return (Number(m[3]) + 1) * 12 + LETTERS[m[1]] + shift;
}

/** How fast a MIDI note vibrates, in Hz. */
export const midiFrequency = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export function noteFrequency(name: string): number | null {
  const n = noteNumber(name);
  return n === null ? null : midiFrequency(n);
}

/** The steps (in semitones above the root) of each kind of chord. */
const CHORD_SHAPES: Record<string, number[]> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  maj7: [0, 4, 7, 11],
  '6': [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
  sus4: [0, 5, 7],
  dim: [0, 3, 6],
};

/** The MIDI notes of a chord like 'F#m7', with its root in `octave`. Throws on a typo. */
export function chordNotes(chord: string, octave: number): number[] {
  const m = /^([A-G])(#|b)?(.*)$/.exec(chord);
  const shape = m ? CHORD_SHAPES[m[3]] : undefined;
  if (!m || !shape) throw new Error(`Unknown chord "${chord}"`);
  const root = noteNumber(`${m[1]}${m[2] ?? ''}${octave}`)!;
  return shape.map((step) => root + step);
}

/** The chord's own note, 0 to 11 (C = 0). */
export const chordRoot = (chord: string): number => chordNotes(chord, 0)[0] % 12;

/**
 * Counts up from the chord's own note, the way musicians do: 1 is the note
 * itself, 3 and 5 are the rest of the chord, 8 is the same note an octave up,
 * 10 and 12 are the 3 and 5 above that. Gives the distance in half steps.
 */
export function countUp(chord: string, n: number): number {
  const shape = chordNotes(chord, 4).map((m, _i, all) => m - all[0]);
  const steps = [0, 2, shape[1], 5, shape[2], 9, shape[3] === 11 ? 11 : 10];
  return steps[(n - 1) % 7] + Math.floor((n - 1) / 7) * 12;
}

/**
 * A chord with its notes shuffled so they all sit close to `middle`. Piano
 * players do this so their hands hardly have to move between chords.
 */
export function closeChord(chord: string, middle: number): number[] {
  return chordNotes(chord, 4)
    .map((m) => middle - 6 + ((((m - middle + 6) % 12) + 12) % 12))
    .sort((a, b) => a - b);
}

/** A second singer: the nearest note of the chord that's at least 3 half steps under the tune. */
export function singUnder(midi: number, chord: string): number {
  const notes = chordNotes(chord, 4).map((m) => m % 12);
  for (let down = 3; down <= 12; down++) if (notes.includes((((midi - down) % 12) + 12) % 12)) return midi - down;
  return midi - 12;
}

export interface TuneNote {
  bar: number;
  at: number; // how far into the bar, 0 to 1
  length: number; // in bars
  word: string; // what was written: 'C#5', 'x', '1'...
}

/**
 * Reads a written line. Bars are split by |, and each bar is shared out
 * evenly between its words, so 'C5 E5 | G5' is two half bars and a whole one.
 * '.' is a rest. '-' holds the note before it, even over a bar line.
 */
export function readTune(text: string): TuneNote[] {
  const out: TuneNote[] = [];
  let held: TuneNote | null = null;
  text.split('|').forEach((written, bar) => {
    const words = written.trim().split(/\s+/).filter(Boolean);
    words.forEach((word, i) => {
      if (word === '-') {
        if (held) held.length += 1 / words.length;
        return;
      }
      held = word === '.' ? null : { bar, at: i / words.length, length: 1 / words.length, word };
      if (held) out.push(held);
    });
  });
  return out;
}

/** Cuts a written line into its bars, each a list of words. */
export const readBars = (text: string): string[][] => text.split('|').map((b) => b.trim().split(/\s+/).filter(Boolean));
