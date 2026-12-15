/**
 * SHIP MOVES: the special trick each ship can do. The round button next to
 * Spark does it (or the V key on a computer), then it needs a short rest.
 *
 * Which ship has which move is in src/data/hulls.ts. How the moves work is in
 * src/systems/shipMoves.ts. More ships and moves arrive with the Workshop
 * (milestone S3, design/sequel/spark-runners-2.md section 4).
 */
export type MoveId = 'zip-dash' | 'bubble-guard';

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
};
