/**
 * SHIP MOVES: the special trick each ship can do. The round button next to
 * Spark does it (or the V key on a computer), then it needs a short rest.
 *
 * Which ship has which move is in src/data/hulls.ts. How the moves work is in
 * src/systems/shipMoves.ts.
 */
export type MoveId =
  | 'zip-dash' // Zipwing
  | 'bubble-guard' // Shellback
  | 'scrap-magnet' // Magnetail
  | 'split' // Twin Comet
  | 'blink' // Blinkfox
  | 'launch-bay' // Hive Hauler
  | 'flare' // Lantern Moth
  | 'bonk' // Rumble Rhino
  | 'tiptoe' // Midnight Raven
  | 'sunup'; // Dawnbreaker

export interface ShipMove {
  id: MoveId;
  name: string; // "Zip Dash"
  label: string; // the word under the button: short, in CAPITALS
  blurb: string; // what it does, 12 words or fewer
  icon: string; // the symbol on the button
  secs: number; // how long it lasts
  rest: number; // seconds of rest after it ends
  color: number; // its glow
  sound: string;
}

export const SHIP_MOVES: Record<MoveId, ShipMove> = {
  'zip-dash': {
    id: 'zip-dash',
    name: 'Zip Dash',
    label: 'ZIP',
    blurb: 'Zip sideways! Nothing can touch you while you zip.',
    icon: 'icon-move-zip-dash',
    secs: 0.22,
    rest: 3,
    color: 0x43edff,
    sound: 'sfx-move-zip',
  },
  'bubble-guard': {
    id: 'bubble-guard',
    name: 'Bubble Guard',
    label: 'BUBBLE',
    blurb: 'A bubble in front that eats bullets. Yum!',
    icon: 'icon-move-bubble-guard',
    secs: 2,
    rest: 6,
    color: 0x9fe8ff,
    sound: 'sfx-move-bubble',
  },
  'scrap-magnet': {
    id: 'scrap-magnet',
    name: 'Scrap Magnet',
    label: 'MAGNET',
    blurb: 'Everything shiny on the screen flies to you!',
    icon: 'icon-move-scrap-magnet',
    secs: 2.5,
    rest: 8,
    color: 0xff9f5a,
    sound: 'sfx-move-magnet',
  },
  split: {
    id: 'split',
    name: 'Split',
    label: 'SPLIT',
    blurb: 'Pop! Now there are two of you, both shooting.',
    icon: 'icon-move-split',
    secs: 6,
    rest: 10,
    color: 0xc79bff,
    sound: 'sfx-move-split',
  },
  blink: {
    id: 'blink',
    name: 'Blink',
    label: 'BLINK',
    blurb: 'Hop! You were there. Now you are here.',
    icon: 'icon-move-blink',
    secs: 0.14,
    rest: 3.5,
    color: 0xffb347,
    sound: 'sfx-move-blink',
  },
  'launch-bay': {
    id: 'launch-bay',
    name: 'Launch Bay',
    label: 'BEES',
    blurb: 'Four Mini-Bees zip out and help. Buzz buzz!',
    icon: 'icon-move-launch-bay',
    secs: 8,
    rest: 12,
    color: 0xffd24a,
    sound: 'sfx-move-bees',
  },
  flare: {
    id: 'flare',
    name: 'Flare',
    label: 'FLARE',
    blurb: 'A giant flash! Small robots get dizzy and stop shooting.',
    icon: 'icon-move-flare',
    secs: 2.5,
    rest: 9,
    color: 0xfff3b0,
    sound: 'sfx-move-flare',
  },
  bonk: {
    id: 'bonk',
    name: 'Bonk',
    label: 'BONK',
    blurb: 'Charge! Knock robots over like bowling pins.',
    icon: 'icon-move-bonk',
    secs: 0.75,
    rest: 5,
    color: 0xff7a5a,
    sound: 'sfx-move-bonk',
  },
  tiptoe: {
    id: 'tiptoe',
    name: 'Tiptoe',
    label: 'SHHH',
    blurb: 'Shhh! Nobody can see you. Everything goes right through.',
    icon: 'icon-move-tiptoe',
    secs: 2.2,
    rest: 8,
    color: 0xb9a8ff,
    sound: 'sfx-move-tiptoe',
  },
  sunup: {
    id: 'sunup',
    name: 'Sunup',
    label: 'SUNUP',
    blurb: 'Good MORNING! Every robot bullet turns into scrap.',
    icon: 'icon-move-sunup',
    secs: 1.2,
    rest: 13,
    color: 0xffc46b,
    sound: 'sfx-move-sunup',
  },
};
