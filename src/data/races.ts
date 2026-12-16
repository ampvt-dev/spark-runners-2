/**
 * SPARK RUNS: the race courses. One for each world on the path.
 *
 * COURSES ARE DRAWN WITH LETTERS! Every line is a strip of track, 11 spots
 * wide, and the top line comes first:
 *
 *     G   a lantern gate. Fly through it!
 *     S   a gate that swings from side to side
 *     *   a GOLD gate: smaller, but it lights two lamps
 *     c   a Conebot (a grumpy little traffic cone). Don't bump it!
 *     m   a Conebot who walks up and down
 *     .   nothing
 *     < > at the end of a line: the wind blows that way here
 *
 * To save typing, the track comes in PIECES. A course is a list of pieces,
 * one after another, and '!' in front of a name flips the piece left to right.
 * Want to make your own course? Draw a piece, then add its name to a course.
 * (tests/race.test.ts checks that every gate can be reached.)
 *
 * Changed a course? Then old ghost codes don't fit it any more: make
 * COURSE_VERSION one bigger (src/systems/raceCode.ts).
 */

export const PIECES = {
  /** Three gates straight ahead. Off we go! */
  start: [
    '...........',
    '.....G.....',
    '...........',
    '...........',
    '.....G.....',
    '...........',
  ],
  straight: [
    '.....G.....',
    '...........',
    '.....*.....',
    '...........',
    '.....G.....',
    '...........',
  ],
  /** Left, right, left... */
  slalom: [
    '...G.......',
    '...........',
    '.......G...',
    '...........',
    '...........',
    '...G.......',
    '...........',
    '.......G...',
    '...........',
  ],
  /** All the way over, with a Conebot in the middle. */
  swoop: [
    '.G.........',
    '...........',
    '.....c.....',
    '...........',
    '.........G.',
    '...........',
    '...........',
  ],
  /** Conebots on both sides of every gate. Squeeze! */
  squeeze: [
    '..c..G..c..',
    '...........',
    '...........',
    '.c..G..c...',
    '...........',
    '...........',
    '...c..G..c.',
    '...........',
  ],
  /** The gold gate is the hard way. The other gate is the easy way. (You can only catch one.) */
  choose: [
    '.....G.....',
    '...........',
    '...........',
    '.*.....G...',
    '...........',
    '...........',
  ],
  stairs: [
    '..G........',
    '...........',
    '....G......',
    '...........',
    '......G....',
    '...........',
    '........G..',
    '...........',
    '...........',
  ],
  swing: [
    '.....S.....',
    '...........',
    '...........',
    '...S.......',
    '...........',
    '...........',
    '.......S...',
    '...........',
    '...........',
  ],
  /** A walking Conebot in front of a gate. Wait for it... */
  patrol: [
    '.....m.....',
    '...........',
    '....G......',
    '...........',
    '...m.......',
    '...........',
    '......G....',
    '...........',
  ],
  /** The wind blows you off your line. */
  gust: [
    '....G......>',
    '...........>',
    '...........>',
    '...G.......>',
    '...........>',
    '...........>',
    '.....G.....',
    '...........',
  ],
  /** Wind AND Conebots. Who thought of this? (Vega did.) */
  stormy: [
    '......G....<',
    '...........<',
    '..c.....c..<',
    '.....G.....<',
    '...........<',
    '...........<',
    '.......G...<',
    '...........',
  ],
  wall: [
    '...........',
    '.cc.....cc.',
    '.....G.....',
    'cc.....cc..',
    '...........',
    '....G......',
    '...........',
  ],
  golden: [
    '...*.......',
    '...........',
    '...........',
    '.......*...',
    '...........',
    '...........',
    '.....*.....',
    '...........',
  ],
} as const satisfies Record<string, readonly string[]>;

type Piece = keyof typeof PIECES;

export interface RaceCourse {
  id: string;
  worldId: string; // unlocked by clearing this world's first level
  name: string;
  blurb: string;
  scenery: string; // which level's background we fly over (src/data/worlds/<world>/scenery.ts)
  pieces: (Piece | `!${Piece}`)[];
  /** The gates Vega misses, counting from 1. (She waves at the crowd too much.) Fewer = a harder race. */
  vegaMisses: number[];
}

/** Save files and ghost codes number the courses by their place here: only ever add to the END. */
export const RACE_COURSES: RaceCourse[] = [
  {
    id: 'race-rustfall',
    worldId: 'rustfall',
    name: 'Junkyard Dash',
    blurb: 'Old tires. New records!',
    scenery: 'rustfall-canyon',
    pieces: ['start', 'slalom', 'straight', 'stairs', '!swoop', 'straight', '!slalom', 'choose', '!stairs', 'straight', 'swoop', 'squeeze', 'start'],
    vegaMisses: [4, 8, 12, 16, 20, 24, 28, 33],
  },
  {
    id: 'race-glowshroom',
    worldId: 'glowshroom',
    name: 'Bouncy Bog',
    blurb: 'The gates are dancing. Dance back!',
    scenery: 'glowshroom-soggy',
    pieces: ['start', 'swing', '!slalom', 'swing', 'straight', '!swing', 'patrol', 'choose', 'swing', '!stairs', 'straight', '!swing', 'start'],
    vegaMisses: [4, 8, 12, 17, 21, 26, 31],
  },
  {
    id: 'race-emberforge',
    worldId: 'emberforge',
    name: 'Furnace Run',
    blurb: 'Squeeze past the cones. They bite. Not really.',
    scenery: 'emberforge-lane',
    pieces: ['start', 'squeeze', '!swoop', 'wall', 'straight', '!squeeze', 'patrol', '!choose', '!wall', 'slalom', 'squeeze', 'golden', 'start'],
    vegaMisses: [5, 10, 14, 19, 24, 29],
  },
  {
    id: 'race-carnival',
    worldId: 'carnival',
    name: 'Big Top Blitz',
    blurb: 'Cones on parade! Mind the marching band.',
    scenery: 'carnival-midway',
    pieces: ['start', 'patrol', 'swing', '!patrol', 'choose', 'straight', '!swing', 'wall', '!patrol', 'golden', 'swoop', '!choose', 'patrol', 'start'],
    vegaMisses: [5, 10, 15, 20, 25, 30],
  },
  {
    id: 'race-cloudtop',
    worldId: 'cloudtop',
    name: 'Windy Way',
    blurb: 'Hold on to your hat. And your ship.',
    scenery: 'cloudtop-isles',
    pieces: ['start', 'gust', '!gust', 'straight', '!stormy', 'slalom', 'stormy', 'choose', 'gust', 'golden', '!stormy', '!gust', 'stairs', 'start'],
    vegaMisses: [6, 12, 17, 23, 29, 35],
  },
  {
    id: 'race-geode',
    worldId: 'geode',
    name: 'Crystal Slalom',
    blurb: 'Left! Right! Left! Other left!',
    scenery: 'geode-cavern',
    pieces: ['start', '!slalom', 'wall', 'slalom', 'squeeze', '!golden', '!wall', '!slalom', 'swing', '!squeeze', 'golden', 'wall', 'slalom', 'start'],
    vegaMisses: [7, 13, 20, 27, 34],
  },
  {
    id: 'race-ark',
    worldId: 'ark',
    name: 'The Lantern Lap',
    blurb: 'Everything at once. Vega says "easy". It is not.',
    scenery: 'ark-corridor',
    pieces: ['start', 'stormy', 'swing', '!wall', 'golden', '!patrol', 'gust', '!choose', 'squeeze', '!swing', 'wall', '!stormy', '!golden', 'straight', 'start'],
    vegaMisses: [8, 15, 22, 28, 34],
  },
];

export function getCourse(id: string): RaceCourse {
  const course = RACE_COURSES.find((c) => c.id === id);
  if (!course) throw new Error(`No race course called ${id}`);
  return course;
}

/** Vega Vroom's ship: you race her ghost on every course. */
export const VEGA = { name: 'Vega', hull: 'hull.blinkfox', paint: 'paint.memory-mint' };
