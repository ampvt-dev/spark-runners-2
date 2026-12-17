/**
 * MUSIC KIT: what a song is made of, and some drum beats to share.
 *
 * Used by src/data/music.ts and by each world's own songs
 * (like src/data/worlds/<world>/music.ts). How to write a song is
 * explained at the top of src/data/music.ts.
 */
import type { DrumId, InstrumentId } from '../systems/instruments';

/** One player in the band. */
export interface Player {
  play: InstrumentId; // which instrument (see src/systems/instruments.ts)
  loud?: number; // 1 = normal, 0.5 = quieter, 1.5 = louder
  octave?: number; // 1 = an octave higher than written, -1 = lower
}

/** A player who does the same thing in every bar, following the chords. */
export interface Pattern extends Player {
  does: string; // like '1 . 5 .' (see src/data/music.ts)
}

/** Drum beats: one line for each drum. x = hit, X = hit hard, o = hit softly, . = nothing. */
export type Beat = Partial<Record<DrumId, string>>;

export interface Band {
  lead: Player; // plays the tune
  under?: Player | null; // sings along, just under the tune
  answer?: Player | null; // plays the `answer` line
  chords?: Pattern | null; // x = the whole chord
  twinkle?: Pattern | null; // the chord one note at a time: 1 3 5 8
  bass?: Pattern | null;
  drums?: Beat | null;
  fill?: Beat | null; // what the drums do in the last bar of a part
  crash?: boolean; // a big cymbal at the start of a part
}

export interface SongPart {
  chords: string; // 'Am | F G | C' is three bars
  tune: string; // 'C5 - E5 . | G5 - - .' is two bars
  answer?: string; // a second tune, for the gaps
  band?: Partial<Band>; // who plays differently in this part (null = has a rest)
}

export interface Song {
  id: string;
  name: string;
  bpm: number; // beats per minute: how fast
  beats?: 3 | 4; // beats in a bar (4 if not set; 3 is a waltz)
  swing?: number; // 0 = straight like a robot, 1 = bouncy like a horse
  echo?: number; // 0 to 1: how much the tune echoes
  room?: number; // 0 to 1: 0.1 = a cupboard, 0.6 = a cave
  loud?: number; // 1 = normal. Evens the songs out
  band: Band;
  parts: Record<string, SongPart>;
  order: string[]; // 'A' plays part A, 'A+2' plays it two half steps higher
  loop: boolean;
}

/** Beats to share. A song can write its own, or add to one: { ...BEATS.rock, cowbell: 'x...' } */
export const BEATS = {
  rock: { kick: 'x... ..x. x.x. ....', snare: '.... x... .... x..o', hat: 'x.o. x.o. x.o. x.o.' },
  drive: { kick: 'x... x... x... x...', snare: '.... x... .... x...', hat: '..x. ..x. ..x. ..x.', shaker: 'o.oo o.oo o.oo o.oo' },
  gallop: { kick: 'x..x x... x..x x...', rattle: '..o. x.oo ..o. x.oo', hat: 'x.x. x.x. x.x. x.x.' },
  march: { kick: 'x... .... x... ....', rattle: '..oo x.o. ..oo x.xx', crash: 'o... .... .... ....' },
  oompah: { boom: 'x... .... x... ....', rattle: '.... x... .... x.oo', tambourine: '..o. ..o. ..o. ..o.' },
  swing: { kick: 'o... .... o... ....', brush: 'o... x... o... x...', hat: 'x... x.o. x... x.o.', rim: '.... .... .... ..o.' },
  train: { kick: 'x... x... x... x...', brush: 'oooX oooX oooX ooXX' },
  disco: { kick: 'x... x... x... x...', clap: '.... x... .... x...', openHat: '..x. ..x. ..x. ..x.', hat: 'x..o x..o x..o x..o' },
  soca: { kick: 'x... x... x... x...', rim: 'x..x ..x. x..x ..x.', shaker: 'oxoo oxoo oxoo oxoo', clap: '.... .... ...x ..x.' },
  lazy: { kick: 'x... ...o ..x. ....', snap: '.... x... .... x...', shaker: 'o.o. o.o. o.o. o.oo' },
  tiptoe: { rim: 'x... ..o. x... ..o.', shaker: '..o. o... ..o. o...', kick: 'o... .... o... ....' },
  stomp: { boom: 'X... .... X.x. ....', clap: '.... X... .... X...', hat: 'x.x. x.x. x.x. x.x.' },
  waltz: { kick: 'x... .... ....', brush: '.... x... x...', tambourine: '.... o... o.o.' },
} satisfies Record<string, Beat>;

/** What the drums do in the last bar of a part, to say "here comes the next bit!" */
export const FILLS = {
  roll: { kick: 'x... ..x. x... x...', snare: '.... x... x.xo xxxX' },
  toms: { kick: 'x... ..x. .... ....', snare: '.... x... xx.. ....', tom: '.... .... ..xx ....', lowTom: '.... .... .... xxxX' },
  stop: { kick: 'x... ..x. x... ....', snare: '.... x... x... ....' },
  claps: { kick: 'x... x... x... ....', clap: '.... x... x.x. x.X.' },
  soft: { rim: 'x... ..o. x.o. oox.', kick: 'o... .... o... ....' },
  waltz: { kick: 'x... .... ....', snare: '.... x.x. xxxx' },
} satisfies Record<string, Beat>;
