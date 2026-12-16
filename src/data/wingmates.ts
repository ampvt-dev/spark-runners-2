/**
 * WINGMATES: little buddies who fly with you and GROW.
 *
 * One buddy comes along at a time. Every level you clear together makes them
 * more experienced, and at 2, 5, 9 and 14 levels they grow: level 5 is the top.
 * A buddy never uses your Power Core, and nothing can hurt them. (They're
 * small, quick and very good at hiding behind you.)
 *
 * The numbers (how much better each level is) are in src/systems/wingmates.ts,
 * and how they fly is in src/game/WingmateBuddy.ts. You pick your buddy in the
 * Workshop (src/scenes/Workshop.ts).
 *
 * New buddies go at the END of the list (save codes number them by their place).
 */
import type { UnlockRule } from './types';

export type WingmateId = 'mate.glow-bug' | 'mate.mini-magpie' | 'mate.cloud-puff' | 'mate.owlet' | 'mate.static-jr' | 'mate.bear';

export interface Wingmate {
  id: WingmateId;
  name: string; // "Glow-Bug"
  blurb: string; // what they do, 12 words or fewer
  icon: string; // their picture, in the Workshop and in a level
  hello: string; // what the droid says the first time they come along, 12 words or fewer
  grew: string; // the results screen says this when they grow, 12 words or fewer
  price: number; // scrap, before the difficulty discount
  unlock: UnlockRule;
  color: number;
}

export const WINGMATES: Wingmate[] = [
  {
    id: 'mate.glow-bug',
    name: 'Glow-Bug',
    blurb: 'Lights up the dark and throws glowy sparks.',
    icon: 'mate-glow-bug',
    hello: 'Glow-Bug is scared of the dark. So it brought a lamp.',
    grew: 'Glow-Bug got brighter! Sunglasses, anyone?',
    price: 0,
    unlock: { kind: 'start' },
    color: 0xd8ff7a,
  },
  {
    id: 'mate.mini-magpie',
    name: 'Mini Magpie',
    blurb: 'Fetches scrap for you, and pecks thieves. It went straight!',
    icon: 'mate-mini-magpie',
    hello: 'Mini Magpie gave up stealing. Now it only fetches. Mostly.',
    grew: 'Mini Magpie got faster! Hide your shiny buttons.',
    price: 500,
    unlock: { kind: 'level', level: 'rustfall-1' },
    color: 0x9fb8ff,
  },
  {
    id: 'mate.cloud-puff',
    name: 'Cloud Puff',
    blurb: 'A brave little cloud that soaks up bullets. Squish!',
    icon: 'mate-cloud-puff',
    hello: 'Cloud Puff soaks up bullets. It says they taste like rain.',
    grew: 'Cloud Puff got fluffier! More fluff, more squish.',
    price: 700,
    unlock: { kind: 'level', level: 'rustfall-3' },
    color: 0xe8f4ff,
  },
  {
    id: 'mate.owlet',
    name: 'Owlet',
    blurb: 'Feathers that find robots, and eyes that find secrets.',
    icon: 'mate-owlet',
    hello: 'Owlet sees every secret. Even the snack I hid.',
    grew: 'Owlet got wiser! It knows whooo did it.',
    price: 1100,
    unlock: { kind: 'level', level: 'glowshroom-4' },
    color: 0xffc98a,
  },
  {
    id: 'mate.static-jr',
    name: 'Static Jr',
    blurb: 'Plays a song that powers up your Nose Cannon!',
    icon: 'mate-static-jr',
    hello: 'Static Jr knows one song. It is a really good one.',
    grew: 'Static Jr learned a new bit of the song!',
    price: 1500,
    unlock: { kind: 'level', level: 'emberforge-2' },
    color: 0xff9fd8,
  },
  {
    // He was in the Dark Drawer for nine years. The Dust Bunny kept him warm.
    id: 'mate.bear',
    name: 'Bear',
    blurb: 'One eye, one patch, big hugs. A hug fixes your shield.',
    icon: 'mate-bear',
    hello: 'Bear is here for hugs. He does not do anything else. Good.',
    grew: 'Bear got huggier! I did not know that was possible.',
    price: 300, // (for a new button)
    unlock: { kind: 'level', level: 'darkdrawer-3' },
    color: 0xc98a5a,
  },
];

/** The buddy with this id (undefined for nobody, or for one this version doesn't know). */
export function findWingmate(id: string | null): Wingmate | undefined {
  return WINGMATES.find((m) => m.id === id);
}
