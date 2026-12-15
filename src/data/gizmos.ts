/**
 * GIZMOS: little gadgets that plug into a gun and change its shots.
 *
 * The Nose Cannon has 2 sockets and so does the Tail Gun. Once you own a
 * gizmo you can plug it into either one (or both), and swap for free. They
 * stay plugged in when you change guns. Each one makes the gun a bit hungrier,
 * so a bigger Power Core still matters.
 *
 * What each gizmo does to a gun is in src/systems/gizmos.ts. You buy and plug
 * them in at the Workshop (src/scenes/Workshop.ts).
 *
 * New gizmos go at the END of the list (save codes number them by their place).
 */
import type { UnlockRule } from './types';

export type GizmoId = 'bounce' | 'pierce' | 'split' | 'seek' | 'big' | 'freeze' | 'zap';

export interface Gizmo {
  id: GizmoId;
  name: string; // "Bouncer"
  blurb: string; // what it does, 12 words or fewer
  icon: string;
  price: number; // scrap, before the difficulty discount
  energy: number; // the gun uses this much more energy (0.15 = 15% more)
  unlock: UnlockRule;
}

export const GIZMOS: Gizmo[] = [
  {
    id: 'bounce',
    name: 'Bouncer',
    blurb: 'Shots bounce off the edges of the sky. Boing!',
    icon: 'gizmo-bounce',
    price: 350,
    energy: 0.1,
    unlock: { kind: 'start' },
  },
  {
    id: 'pierce',
    name: 'Pokey Tip',
    blurb: 'Shots poke through one more robot. Excuse me, coming through!',
    icon: 'gizmo-pierce',
    price: 450,
    energy: 0.15,
    unlock: { kind: 'level', level: 'rustfall-1' },
  },
  {
    id: 'split',
    name: 'Wishbone Chip',
    blurb: 'Shots snap into two when they hit. Make a wish!',
    icon: 'gizmo-split',
    price: 600,
    energy: 0.2,
    unlock: { kind: 'level', level: 'rustfall-2' },
  },
  {
    id: 'seek',
    name: 'Nosy Chip',
    blurb: 'Shots curve toward robots. They are just curious.',
    icon: 'gizmo-seek',
    price: 900,
    energy: 0.2,
    unlock: { kind: 'level', level: 'glowshroom-1' },
  },
  {
    id: 'big',
    name: 'Big Button',
    blurb: 'Bigger, slower, harder shots. Do not press. Okay, press.',
    icon: 'gizmo-big',
    price: 500,
    energy: 0.2,
    unlock: { kind: 'level', level: 'rustfall-1' },
  },
  {
    id: 'freeze',
    name: 'Brr Box',
    blurb: 'Robots you hit get chilly and slow. Bring mittens.',
    icon: 'gizmo-freeze',
    price: 1400,
    energy: 0.2,
    unlock: { kind: 'level', level: 'emberforge-1' },
  },
  {
    id: 'zap',
    name: 'Static Sock',
    blurb: 'A little zap hops to one more robot. Fresh from the dryer!',
    icon: 'gizmo-zap',
    price: 1000,
    energy: 0.2,
    unlock: { kind: 'level', level: 'glowshroom-3' },
  },
];

/** How many gizmos plug into each gun. */
export const SOCKETS = 2;

/** The gizmo with this id (undefined for one this version doesn't know). */
export function findGizmo(id: string): Gizmo | undefined {
  return GIZMOS.find((g) => g.id === id);
}
