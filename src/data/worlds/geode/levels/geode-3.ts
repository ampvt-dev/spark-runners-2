/**
 * GEODE 3: Echo Cavern. One of the two paths after Going Down.
 *
 * The darkest cave in the galaxy, and the biggest crystals. The droid keeps
 * shouting, and the cave keeps shouting back. Fourteen lamps to light.
 *
 * SECRET: three gold keys, hanging on a washing line nobody can see. Grab all
 * three in one go and the Sock Seam opens on the map.
 */
import type { Level } from '../../../types';
import { MID, c, g, sp, w } from './helpers';

export const GEODE_3: Level = {
  id: 'geode-3',
  name: 'Echo Cavern',
  world: 'geode',
  lengthSecs: 176,
  checkpoints: [58, 117],
  scenery: 'geode-cavern',
  music: 'echo-cavern',
  intro: 'Hello? Hello? Who said hello? Oh. It was me.',
  clearLine: 'The echo said GOOD JOB. I said it first, but still.',
  story: { before: 'geode-3-before', after: 'geode-3-after' },
  announcements: [
    { at: 16, text: 'HELLO! ...Hello... llo... lo...' },
    { at: 47, text: 'MY NAME IS SPROCKET! ...Sprocket... rocket... socket...' },
    { at: 71, text: 'SAUSAGES! ...sausages... ausages... ages...' },
    { at: 112, text: 'ARE YOU COPYING ME? ...copying me... me... yes...' },
    { at: 149, text: 'GOODBYE! ...night night, small person... night night...' },
  ],
  secrets: [
    {
      id: 'geode-3-socks',
      kind: 'sparkKeys',
      tags: ['sock-1', 'sock-2', 'sock-3'],
      spots: [
        { tag: 'sock-1', at: 33, x: 80 },
        { tag: 'sock-2', at: 82, x: 690 },
        { tag: 'sock-3', at: 141, x: 80 },
      ],
      destination: 'geode-socks',
      hint: {
        cadet: 'Grab all 3 gold keys near the edges of Echo Cavern.',
        ace: 'Three keys, pegged out to dry. Mind your toes.',
      },
    },
  ],
  tagHints: {
    'sock-1': 'A gold key! It was on a clothes peg. Odd.',
    'sock-2': 'Another key! This one smells of feet. Very odd.',
    'sock-3': 'The last key! Something stripy just waved at me!',
  },
  starCatcher: { at: 93, x: MID },
  flyers: { enemies: ['geode-bat', 'geode-canary'], every: [4, 6], quietNear: 2 },
  pillars: [
    c(7, 300, 60),
    c(14, 500),
    c(20, 260),
    c(25, 440, 66),
    c(36, 230),
    c(36, 540),
    c(43, MID, 60),
    c(52, 220),
    c(52, 540),
    // after checkpoint 1
    c(63, MID, 70),
    c(70, 240),
    c(74, 540),
    c(80, 360),
    c(87, 200),
    c(87, 570),
    c(99, 230),
    c(99, 540),
    c(106, 560, 60),
    c(111, 220, 60),
    // after checkpoint 2
    c(123, MID, 70),
    c(130, 220),
    c(130, 550),
    c(137, 360, 60),
    c(145, 250),
    c(149, 520),
    c(155, MID, 66),
  ],
  ground: [
    g(3, 'lantern', 590),
    g(10, 'lantern', 180),
    g(17, 'lantern', 620),
    g(23, 'ore-heap', 150),
    g(29, 'lantern', 590),
    g(40, 'lantern', 150),
    g(47, 'rock-popper', 590),
    g(55.5, 'lantern', 150),
    g(60, 'lantern', 590),
    g(67, 'lantern', 150),
    g(77, 'ore-heap', 150),
    g(84, 'lantern', 590),
    g(91, 'site-office', 590),
    g(96, 'lantern', 160),
    g(103, 'lantern', 170),
    g(109, 'lantern', 620),
    g(114.5, 'ore-heap', 150),
    g(120, 'lantern', 590),
    g(127, 'lantern', 620),
    g(134, 'rock-popper', 600),
    g(142, 'lantern', 600),
    g(152.5, 'lantern', 160),
  ],
  carriers: [{ at: 27, enemy: 'pete', boost: 'shimmer-shell' }, { at: 135, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    // --- Hello? ---
    w(4, 'bat', 5, 'arc', 'sway', MID, { spacing: 100 }),
    w(11, 'lampy', 1, 'single', 'hover', MID),
    w(17, 'bat', 3, 'line', 'sway', MID, { spacing: 190 }),
    w(19.5, 'bat', 3, 'line', 'sway', MID, { spacing: 190 }), // ...and the echo
    w(27, 'pete', 3, 'v', 'sway', MID, { spacing: 160 }),
    w(34, 'beetle', 3, 'line', 'zigzag', MID, { spacing: 180 }),
    w(36.5, 'beetle', 3, 'line', 'zigzag', MID, { spacing: 180 }), // ...and the echo
    w(44, 'canary', 4, 'line', 'dive', MID, { spacing: 150 }),
    w(51, 'bat', 8, 'box', 'sway', MID, { spacing: 95 }),

    // --- Checkpoint 1 (58 s): the long dark bit ---
    w(61, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 280 }), // (their glow-bugs help!)
    ...sp.crossfire(67, 'canary', 3), // SET PIECE: canaries, both ways
    w(74, 'pogo', 4, 'line', 'tick', MID, { spacing: 160 }),
    w(80, 'lampy', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(86, 'boulder', 3, 'v', 'straight', MID, { spacing: 190 }),
    // 93: the STAR CATCHER
    w(98, 'beetle', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(105, 'bat', 7, 'arc', 'sway', MID, { spacing: 90 }),
    w(111, 'pete', 3, 'line', 'pulse', MID, { spacing: 200 }),

    // --- Checkpoint 2 (117 s): the lake ---
    ...sp.wall(120, 'bat', 500), // SET PIECE: a wall of bats, one gap
    w(128, 'canary', 6, 'pincer', 'dive', MID, { spacing: 90 }),
    w(135, 'hauler', 1, 'single', 'hover', MID),
    w(143, 'rustfall-catcher', 2, 'line', 'sway', MID, { spacing: 300 }),
    w(149, 'lampy', 2, 'line', 'sway', MID, { spacing: 320 }),
    w(156, 'beetle', 6, 'arc', 'zigzag', MID, { spacing: 100 }),
    w(163, 'bat', 6, 'v', 'sway', MID, { spacing: 85 }),
    w(165.5, 'bat', 6, 'v', 'sway', MID, { spacing: 85 }), // ...and the echo
  ],
};
