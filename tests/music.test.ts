import { describe, expect, it } from 'vitest';
import { chordNotes, closeChord, countUp, noteFrequency, noteNumber, readBars, readTune, singUnder } from '../src/systems/notes';
import { arrange, barsIn, readOrder, swung } from '../src/systems/arranger';
import { DRUMS, INSTRUMENTS, RATE, isHeld, makeDrum, makeNote, type DrumId, type InstrumentId } from '../src/systems/instruments';
import { SONGS } from '../src/data/music';
import type { Beat, Player, Song } from '../src/data/musicKit';

describe('notes', () => {
  it('knows how fast notes vibrate', () => {
    expect(noteFrequency('A4')).toBeCloseTo(440);
    expect(noteFrequency('A5')).toBeCloseTo(880);
    expect(noteFrequency('C4')).toBeCloseTo(261.63, 1);
  });

  it('reads sharps and flats', () => {
    expect(noteNumber('C#4')).toBe(noteNumber('Db4'));
    expect(noteNumber('Bb3')).toBe(noteNumber('A#3'));
    expect(noteNumber('-')).toBeNull();
    expect(noteNumber('H4')).toBeNull();
  });

  it('builds chords', () => {
    expect(chordNotes('C', 4)).toEqual([60, 64, 67]);
    expect(chordNotes('Am', 4)).toEqual([69, 72, 76]);
    expect(chordNotes('G7', 3)).toEqual([55, 59, 62, 65]);
    expect(() => chordNotes('Q', 4)).toThrow();
  });

  it('counts up from the chord note', () => {
    expect([1, 3, 5, 8, 10, 12].map((n) => countUp('C', n))).toEqual([0, 4, 7, 12, 16, 19]);
    expect([1, 3, 5, 8, 10].map((n) => countUp('Am', n))).toEqual([0, 3, 7, 12, 15]);
  });

  it('keeps chords close together, so hands hardly move', () => {
    for (const chord of ['C', 'F', 'G7', 'Am', 'Ebmaj7']) {
      const notes = closeChord(chord, 62);
      expect(Math.min(...notes)).toBeGreaterThanOrEqual(56);
      expect(Math.max(...notes)).toBeLessThan(68);
    }
  });

  it('sings underneath the tune, on a note from the chord', () => {
    expect(singUnder(noteNumber('G5')!, 'C')).toBe(noteNumber('E5'));
    expect(singUnder(noteNumber('C5')!, 'C')).toBe(noteNumber('G4'));
  });

  it('reads a tune, with held notes, rests and bar lines', () => {
    expect(readTune('C5 - . E5 | - G5')).toEqual([
      { bar: 0, at: 0, length: 0.5, word: 'C5' },
      { bar: 0, at: 0.75, length: 0.75, word: 'E5' }, // held over the bar line
      { bar: 1, at: 0.5, length: 0.5, word: 'G5' },
    ]);
  });
});

describe('the arranger', () => {
  const song: Song = {
    id: 'test', name: 'Test', bpm: 120, loop: true, order: ['A', 'A+2'],
    band: {
      lead: { play: 'whistle' },
      bass: { play: 'upright', does: '1 5' },
      chords: { play: 'ukulele', does: '. x' },
      drums: { kick: 'x... x...' },
    },
    parts: { A: { chords: 'C | G', tune: 'C5 . | D5 -' } },
  };

  it('works out when everything happens', () => {
    const score = arrange(song);
    expect(score.secs).toBeCloseTo(8); // 4 bars of 4 beats, 2 beats a second
    const lead = score.cues.filter((c) => c.who === 'lead');
    expect(lead.map((c) => [c.at, c.secs, c.midi])).toEqual([[0, 1, 72], [2, 2, 74], [4, 1, 74], [6, 2, 76]]); // the second time is 2 higher
    expect(score.cues.filter((c) => c.who === 'bass').map((c) => c.midi! % 12)).toEqual([0, 7, 7, 2, 2, 9, 9, 4]);
    expect(score.cues.filter((c) => c.who === 'chords')).toHaveLength(12);
    expect(score.cues.filter((c) => c.drum)).toHaveLength(8);
  });

  it('puts every sound in order', () => {
    const at = arrange(SONGS[0]).cues.map((c) => c.at);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it('swings: beats stay put and the notes between come late', () => {
    expect(swung(3, 1)).toBe(3);
    expect(swung(0.5, 0)).toBe(0.5);
    expect(swung(0.5, 1)).toBeCloseTo(2 / 3);
  });

  it('reads the order', () => {
    expect(readOrder('A')).toEqual({ part: 'A', up: 0 });
    expect(readOrder('Chorus+2')).toEqual({ part: 'Chorus', up: 2 });
  });
});

describe('the instruments', () => {
  /** How far out of tune a sound is, in hundredths of a note: which pitch near the right one is loudest? */
  function outOfTune(sound: Float32Array, hz: number): number {
    const n = Math.min(sound.length, Math.round(RATE * 1.2));
    let best = 0;
    let found = 0;
    for (let cents = -80; cents <= 80; cents += 4) {
      const step = (Math.PI * 2 * hz * Math.pow(2, cents / 1200)) / RATE;
      let [a, b] = [0, 0];
      for (let i = 0; i < n; i++) {
        const soft = 0.5 - 0.5 * Math.cos((Math.PI * 2 * i) / n);
        a += sound[i] * soft * Math.cos(step * i);
        b += sound[i] * soft * Math.sin(step * i);
      }
      if (a * a + b * b > best) [best, found] = [a * a + b * b, cents];
    }
    return found;
  }

  it.each(Object.keys(INSTRUMENTS) as InstrumentId[])('%s is in tune and not too loud', (id) => {
    for (const hz of [130.8, 440, 880]) {
      const sound = makeNote(id, hz);
      expect(sound.every((v) => Number.isFinite(v) && Math.abs(v) <= 1)).toBe(true);
      expect(sound.some((v) => Math.abs(v) > 0.1)).toBe(true);
      expect(Math.abs(outOfTune(sound, hz)), `${hz} Hz`).toBeLessThan(id === 'saw' ? 40 : 20); // (a musical saw is meant to be wobbly)
    }
  });

  it.each(Object.keys(DRUMS) as DrumId[])('%s makes a noise', (id) => {
    const sound = makeDrum(id);
    expect(sound.every((v) => Number.isFinite(v) && Math.abs(v) <= 1)).toBe(true);
    expect(sound.some((v) => Math.abs(v) > 0.1)).toBe(true);
    expect(sound.length / RATE).toBeLessThan(1.5);
  });
});

describe('songs', () => {
  const players = (song: Song) => [song.band, ...Object.values(song.parts).map((p) => p.band ?? {})];

  it.each(SONGS.map((s) => [s.id, s] as const))('%s is written correctly', (_id, song) => {
    const beats = song.beats ?? 4;
    for (const entry of song.order) expect(song.parts[readOrder(entry).part], `part ${entry}`).toBeDefined();
    for (const name of Object.keys(song.parts)) expect(song.order.some((e) => readOrder(e).part === name), `part ${name} is never played`).toBe(true);

    for (const [name, part] of Object.entries(song.parts)) {
      for (const chord of readBars(part.chords).flat()) expect(() => chordNotes(chord, 3)).not.toThrow();
      for (const line of [part.tune, part.answer]) {
        if (!line) continue;
        const bars = readBars(line);
        expect(bars, `part ${name}`).toHaveLength(barsIn(part));
        for (const bar of bars) {
          expect(beats === 3 ? [3, 6, 12] : [4, 8, 16], `part ${name}: ${bar.join(' ')}`).toContain(bar.length);
          for (const word of bar) expect(word === '-' || word === '.' || noteNumber(word) !== null, word).toBe(true);
        }
      }
      if (part.answer) expect(part.band?.answer ?? song.band.answer, `nobody plays the answer in part ${name}`).toBeTruthy();
    }

    for (const band of players(song)) {
      for (const who of ['chords', 'twinkle', 'bass'] as const) {
        for (const bar of readBars(band[who]?.does ?? '')) {
          if (bar.length) expect(beats === 3 ? [3, 6, 12] : [4, 8, 16], bar.join(' ')).toContain(bar.length);
          for (const word of bar) expect(word, word).toMatch(/^(\d+|[.x>-])$/);
        }
      }
      for (const beat of [band.drums, band.fill]) {
        for (const line of Object.values((beat ?? {}) as Beat)) {
          for (const bar of line!.split('|')) {
            expect(bar.replace(/\s/g, ''), bar).toMatch(/^[xXo.]+$/);
            expect(bar.replace(/\s/g, ''), bar).toHaveLength(beats * 4);
          }
        }
      }
    }
  });

  it('every song has its own tune and its own band', () => {
    const tunes = SONGS.map((s) => Object.values(s.parts)[0].tune.replace(/\s+/g, ' '));
    expect(new Set(tunes).size).toBe(SONGS.length);
    const bands = SONGS.map((s) => {
      const b = s.band as unknown as Record<string, Player | null>;
      return [s.bpm, ...['lead', 'chords', 'twinkle', 'bass'].map((w) => b[w]?.play ?? '-')].join(' ');
    });
    expect(new Set(bands).size).toBe(SONGS.length);
  });

  it('nobody has to hold a note longer than the instrument can', () => {
    for (const song of SONGS) for (const c of arrange(song).cues) if (c.play && isHeld(c.play) && c.who !== 'chords') expect(c.secs, `${song.id} ${c.who}`).toBeLessThan(3.2);
  });

  it('the Hall of Mirrors is the same backwards', () => {
    const song = SONGS.find((s) => s.id === 'mirrors')!;
    for (const name of ['A', 'B']) {
      const notes = readBars(song.parts[name].tune).flat();
      expect([...notes].reverse()).toEqual(notes);
    }
  });

  it("Dot's lullaby is hidden all over the game", () => {
    // Just the shape of the tune's start: up 3, down 3, down 4, up 2, down 3, down 4
    const shape = (tune: string) => readTune(tune).map((n) => noteNumber(n.word)!).map((m, i, all) => m - (all[i - 1] ?? m)).slice(1, 7).join();
    const dots = shape(SONGS.find((s) => s.id === 'night-light')!.parts.A.tune);
    const hiding = SONGS.filter((s) => Object.values(s.parts).some((p) => shape(p.tune) === dots)).map((s) => s.id);
    expect(hiding.sort()).toEqual(['candela', 'dawn', 'lord-snooze', 'map', 'night-light', 'night-run', 'title']);
  });
});
