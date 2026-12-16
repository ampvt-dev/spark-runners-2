/**
 * EVOLUTIONS: what every Nose Cannon turns into.
 *
 * Get a cannon to power 11 AND scrap 300 robots with it, and an EVOLVE! button
 * shows in the Hangar. It gets a new name, a new look and one more trick.
 *
 *   cannon  which Nose Cannon (src/data/noseCannons.ts)
 *   name    its new name
 *   trick   what's new, in the droid's words (12 words or fewer)
 *   look    what the designer should draw (it starts from the old picture)
 *   plain   true = its shots don't turn gold
 *   change  the trick itself: changes the gun's numbers at one power level
 *
 * An evolved cannon always does 25% more damage altogether (evolvedCannon in
 * src/systems/evolution.ts works that out), so `change` only adds the fun part.
 * Use { ...w } to copy a gun's numbers. Never change `w` itself!
 */
import type { PopStats, WeaponStats } from './types';

export interface Evolution {
  cannon: string;
  name: string;
  trick: string;
  look: string;
  plain?: boolean;
  change: (w: WeaponStats) => WeaponStats;
}

/** More shots, fanned out at these angles. */
const alsoAt = (w: WeaponStats, ...angles: number[]): WeaponStats => ({
  ...w,
  shots: [...w.shots, ...angles.map((angle) => ({ angle, offsetX: angle / 2, speed: w.shots[0].speed }))],
});
/** Shots this many times bigger. */
const bigger = (w: WeaponStats, times: number): WeaponStats => ({ ...w, big: (w.big ?? 1) * times });
/** Lightning that hops to `more` robots. */
const hopsMore = (w: WeaponStats, more: number, reach = 1): WeaponStats => ({ ...w, zap: w.zap && { ...w.zap, robots: w.zap.robots + more, reach: w.zap.reach * reach } });
/** Changes what a kernel (or a crystal) pops into. */
const popsInto = (w: WeaponStats, change: (pop: PopStats) => Partial<PopStats>): WeaponStats => ({ ...w, popcorn: w.popcorn && { ...w.popcorn, ...change(w.popcorn) } });

export const EVOLUTIONS: Evolution[] = [
  {
    cannon: 'nose.rivet-blaster',
    name: 'Rivet Royale',
    trick: 'The rivets bounce off the edges. Very fancy!',
    look: 'the same trusty gun, now with a tiny gold crown on the barrel and gold rivets all round',
    change: (w) => ({ ...w, bounce: 2 }),
  },
  {
    cannon: 'nose.scatter-pipe',
    name: 'Scatter Organ',
    trick: 'Two more pipes! It plays a very loud song.',
    look: 'a row of gold organ pipes, tall in the middle and short at the ends',
    change: (w) => alsoAt(w, -40, 40),
  },
  {
    cannon: 'nose.bolt-driver',
    name: 'Bolt Racing Driver',
    trick: 'Goes through two more robots. It has no brakes!',
    look: 'a sleek gold barrel with a racing stripe and two little exhaust pipes',
    change: (w) => ({ ...w, pierce: (w.pierce ?? 1) + 2 }),
  },
  {
    cannon: 'nose.wrench-saw',
    name: 'Wrench Tornado',
    trick: 'A much bigger blade. Hold on to your hat!',
    look: 'a big gold saw blade made of five wrenches, with a twisty wind shape round it',
    change: (w) => ({ ...w, saw: w.saw && { ...w.saw, radius: w.saw.radius * 1.35 } }),
  },
  {
    cannon: 'nose.wishbone',
    name: 'The Whole Turkey',
    trick: 'Its shots chase the robots. Gobble gobble!',
    look: 'a shiny gold roast turkey with two wishbone barrels sticking out of it',
    change: (w) => ({ ...w, seek: Math.max(w.seek ?? 0, 2) }),
  },
  {
    cannon: 'nose.lightning-fork',
    name: 'Lightning Cutlery',
    trick: 'Zaps two more robots. There is a spoon now!',
    look: 'a gold knife, fork and spoon side by side with a spark jumping between them',
    change: (w) => hopsMore(w, 2),
  },
  {
    cannon: 'nose.boomerang-blades',
    name: 'Boomerang Bonanza',
    trick: 'Giant blades. They always come home for tea.',
    look: 'a launcher holding two very big gold boomerangs',
    change: (w) => ({ ...bigger(w, 1.35), boomerang: w.boomerang && { ...w.boomerang, size: w.boomerang.size * 1.35 } }),
  },
  {
    cannon: 'nose.popcorn-popper',
    name: 'Kettle Corn Cannon',
    trick: 'Every pop pops AGAIN. Pop pop pop!',
    look: 'a big round copper and gold kettle bursting with popcorn, with a fat funnel barrel',
    change: (w) => popsInto(w, () => ({ twice: true })),
  },
  {
    cannon: 'nose.yoyo-cannon',
    name: 'Yo-Yo Champion',
    trick: 'The string is electric! It zaps two more robots.',
    look: 'a gold trophy-shaped launcher with a shiny yo-yo hanging from it',
    change: (w) => ({ ...w, zap: { robots: 3, reach: 200, share: 0.4 } }),
  },
  {
    cannon: 'nose.paper-plane-pod',
    name: 'Paper Airline',
    trick: 'Two more planes. Please fasten your seat belt.',
    look: 'a small gold airport tower with a neat row of paper planes ready to go',
    change: (w) => alsoAt(w, -42, 42),
  },
  {
    cannon: 'nose.snowball-cannon',
    name: 'Snowman Cannon',
    trick: 'Huge snowballs that break into little ones. Brrr!',
    look: 'a cheerful snowman with a top hat, a gold scarf and a cannon for a nose',
    plain: true, // (nobody wants yellow snow)
    change: (w) => ({ ...bigger(w, 1.3), splits: 0.4 }),
  },
  {
    cannon: 'nose.ember-spitter',
    name: 'Dragon Sneeze',
    trick: 'Robots stay toasty twice as long. Bless you!',
    look: 'a small friendly gold dragon head with puffed-out cheeks, about to sneeze',
    change: (w) => ({ ...w, burn: w.burn && { ...w.burn, secs: w.burn.secs * 2 } }),
  },
  {
    cannon: 'nose.pinball-launcher',
    name: 'Pinball Jackpot',
    trick: 'Three more bounces. Ding ding DING!',
    look: 'a gold pinball machine corner with three bumpers and lit bulbs',
    change: (w) => ({ ...w, bounce: (w.bounce ?? 0) + 3 }),
  },
  {
    cannon: 'nose.disco-blaster',
    name: 'Disco Fever',
    trick: 'The lights dance right up to the robots.',
    look: 'a bigger gold mirror ball on a little checked dance floor',
    change: (w) => ({ ...w, seek: 1.8 }),
  },
  {
    cannon: 'nose.lighthouse-beam',
    name: 'The Whole Lighthouse',
    trick: 'One more beam on each side. Ahoy!',
    look: 'a whole little gold and white lighthouse standing on the gun, three lamps on top',
    change: (w) => alsoAt(w, -32, 32),
  },
  {
    cannon: 'nose.thunder-whistle',
    name: 'Thunder Trumpet',
    trick: 'Zaps two more robots, much further away. TOOT!',
    look: 'a big curly gold trumpet with lightning on the bell',
    change: (w) => hopsMore(w, 2, 1.3),
  },
  {
    cannon: 'nose.vortex-vac',
    name: 'Black Hole Vac',
    trick: 'Sucks robots in from ever so far away.',
    look: 'a gold vacuum cleaner with a deep dark swirl full of tiny stars in its mouth',
    change: (w) => ({ ...bigger(w, 1.2), vortex: w.vortex && { reach: w.vortex.reach * 1.45, pull: w.vortex.pull * 1.4 } }),
  },
  {
    cannon: 'nose.crystal-chucker',
    name: 'Chandelier Chucker',
    trick: 'Four more shards. Please mind the carpet.',
    look: 'a gold chandelier hung with cyan crystals, turned into a launcher',
    change: (w) => popsInto(w, (pop) => ({ count: pop.count + 4 })),
  },
  {
    cannon: 'nose.sunbeam',
    name: 'Sunrise',
    trick: 'Starts big. Gets bigger. Ends up ENORMOUS.',
    look: 'a smiling gold half-sun coming up over the end of the cannon, with chunky rays',
    change: (w) => ({ ...bigger(w, 1.35), sunny: (w.sunny ?? 1) + 0.5 }),
  },
  {
    cannon: 'nose.alarm-clock',
    name: 'Grandfather Clock',
    trick: 'Great big clocks. Every ring rings AGAIN. BONG!',
    look: 'a tall gold and white grandfather clock laid along the gun, its round face at the front and a swinging pendulum behind a little glass door',
    change: (w) => popsInto(bigger(w, 1.3), () => ({ twice: true })),
  },
];
