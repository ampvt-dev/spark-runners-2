/**
 * ARRANGER: turns a written song into a long list of "play this, now!"
 *
 * A song in src/data only says the tune, the chords and who's in the band.
 * The arranger works out everything else: which note the bass plays in each
 * bar, when the drums hit, where the second singer goes. The result is a
 * SCORE: every sound in the song, in order, with the second it happens.
 *
 * No Phaser and no speakers in here: src/game/band.ts plays the score.
 */
import type { Band, Beat, Pattern, Player, Song, SongPart } from '../data/musicKit';
import { isHeld, type DrumId, type InstrumentId } from './instruments';
import { chordRoot, closeChord, countUp, noteNumber, readBars, readTune, singUnder } from './notes';

export type Who = 'lead' | 'under' | 'answer' | 'chords' | 'twinkle' | 'bass' | 'drums';

export interface Cue {
  at: number; // seconds from the start of the song
  secs: number; // how long it's held
  loud: number;
  who: Who;
  play?: InstrumentId; // a note...
  midi?: number;
  drum?: DrumId; // ...or a drum
}

export interface Score {
  secs: number; // how long one time through the song is
  cues: Cue[]; // in order
}

/** How loud each player is, before the song's own `loud` numbers. The tune always wins! */
const LOUD: Record<Who, number> = { lead: 1, under: 0.4, answer: 0.55, chords: 0.3, twinkle: 0.3, bass: 0.6, drums: 0.48 };

/** Where the bass and the others sit. (33 is a low A, 60 is middle C.) */
const BASS_FLOOR = 33;
const CHORD_MIDDLE = 62;
const TWINKLE_FLOOR = 60;

/** 'A+2' → part A, two half steps up. */
export function readOrder(entry: string): { part: string; up: number } {
  const m = /^(.*?)([+-]\d+)?$/.exec(entry)!;
  return { part: m[1], up: Number(m[2] ?? 0) };
}

/** Swing: the notes between the beats come a bit late, like a horse trotting. */
export function swung(beat: number, swing: number): number {
  const whole = Math.floor(beat + 1e-9);
  const p = beat - whole;
  const middle = 0.5 + swing / 6;
  return whole + (p < 0.5 ? (p / 0.5) * middle : middle + ((p - 0.5) / 0.5) * (1 - middle));
}

/** The lowest note above `floor` that has this name. */
const above = (root: number, floor: number) => floor + ((((root - floor) % 12) + 12) % 12);

export function arrange(song: Song): Score {
  const cues: Cue[] = [];
  const beats = song.beats ?? 4;
  const beatSecs = 60 / song.bpm;
  const swing = song.swing ?? 0;
  const entries = song.order.map(readOrder).map((e) => ({ ...e, part: song.parts[e.part] }));
  let bar0 = 0; // bars played so far

  /** Writes one sound into the score. Places and lengths are in bars. */
  const cue = (at: number, length: number, c: Omit<Cue, 'at' | 'secs'>) => {
    const from = swung(at * beats, swing) * beatSecs;
    const to = swung((at + length) * beats, swing) * beatSecs;
    // Nobody in a real band hits every note exactly as hard as the last one
    const human = 1 + 0.07 * Math.sin(cues.length * 12.9898 + at * 78.233);
    cues.push({ ...c, at: from, secs: to - from, loud: c.loud * human });
  };

  entries.forEach(({ part, up }, n) => {
    const band: Band = { ...song.band, ...part.band };
    const next = entries[(n + 1) % entries.length];
    const chordBars = readBars(part.chords);
    const chordAt = (bar: number, at: number) => {
      const here = chordBars[bar];
      return here[Math.min(here.length - 1, Math.floor(at * here.length + 1e-6))];
    };
    /** The chord that comes after this one, for the bass to walk to. */
    const chordAfter = (bar: number, at: number): number => {
      const here = chordBars[bar];
      const i = Math.floor(at * here.length + 1e-6);
      if (i + 1 < here.length) return chordRoot(here[i + 1]) + up;
      if (bar + 1 < chordBars.length) return chordRoot(chordBars[bar + 1][0]) + up;
      return chordRoot(readBars(next.part.chords)[0][0]) + next.up;
    };
    /** A plucked note dies away at once, so it has to start louder to be heard over a held one. */
    const loud = (who: Who, p: Player) => LOUD[who] * (p.loud ?? 1) * (isHeld(p.play) || who === 'bass' ? 1 : 1.35);

    // The tune, and the singer underneath it
    const tune = (who: 'lead' | 'answer', text: string, p: Player, under?: Player | null) => {
      for (const note of readTune(text)) {
        const midi = noteNumber(note.word)! + up;
        const at = bar0 + note.bar + note.at;
        cue(at, note.length, { who, play: p.play, midi: midi + 12 * (p.octave ?? 0), loud: loud(who, p) });
        if (!under) continue;
        const low = singUnder(midi - up, chordAt(note.bar, note.at)) + up;
        cue(at, note.length, { who: 'under', play: under.play, midi: low + 12 * (under.octave ?? 0), loud: loud('under', under) });
      }
    };
    tune('lead', part.tune, band.lead, band.under);
    if (part.answer && band.answer) tune('answer', part.answer, band.answer);

    // Everybody who follows the chords
    const follow = (who: 'chords' | 'twinkle' | 'bass', p: Pattern) => {
      const pattern = readBars(p.does);
      chordBars.forEach((_, bar) => {
        for (const note of readTune(pattern[bar % pattern.length].join(' '))) {
          const chord = chordAt(bar, note.at);
          const high = 12 * (p.octave ?? 0) + up;
          const notes: number[] = [];
          if (note.word === 'x') notes.push(...closeChord(chord, CHORD_MIDDLE).map((m) => m + high));
          else if (note.word === '>') notes.push(above(chordAfter(bar, note.at), BASS_FLOOR) - 1 + 12 * (p.octave ?? 0)); // a half step below the next chord
          else notes.push(above(chordRoot(chord), who === 'bass' ? BASS_FLOOR : TWINKLE_FLOOR) + countUp(chord, Number(note.word)) + high);
          notes.forEach((midi, i) => {
            // A strum: the strings aren't all hit at exactly the same moment
            const late = note.word === 'x' ? i * 0.0025 : 0;
            cue(bar0 + bar + note.at + late, Math.max(0.01, note.length - late), { who, play: p.play, midi, loud: loud(who, p) });
          });
        }
      });
    };
    if (band.chords) follow('chords', band.chords);
    if (band.twinkle) follow('twinkle', band.twinkle);
    if (band.bass) follow('bass', band.bass);

    // Drums
    const drum = (beat: Beat, bar: number) => {
      for (const [id, line] of Object.entries(beat) as [DrumId, string][]) {
        const lines = line.split('|');
        const hits = lines[bar % lines.length].replace(/\s+/g, '');
        for (let i = 0; i < hits.length; i++) {
          const hard = { x: 1, X: 1.35, o: 0.45 }[hits[i]];
          if (hard) cue(bar0 + bar + i / hits.length, 0.1, { who: 'drums', drum: id, loud: LOUD.drums * hard });
        }
      }
    };
    if (band.drums) {
      chordBars.forEach((_, bar) => drum(band.fill && bar === chordBars.length - 1 ? band.fill : band.drums!, bar));
      if (band.crash) cue(bar0, 0.1, { who: 'drums', drum: 'crash', loud: LOUD.drums * 0.6 });
    }
    bar0 += chordBars.length;
  });

  cues.sort((a, b) => a.at - b.at);
  return { secs: bar0 * beats * beatSecs, cues };
}

/** How many bars a part is. */
export const barsIn = (part: SongPart): number => readBars(part.chords).length;
