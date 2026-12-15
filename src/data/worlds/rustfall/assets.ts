/**
 * ASSETS: Rustfall's own pictures, for the designer's list.
 * `npm run assets` turns this into ASSETS.md.
 *
 * Most of Rustfall's art was listed before worlds had their own folders, so
 * it lives in src/data/assets.ts. New Rustfall art goes here.
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/rustfall/looks.ts), so nothing is blocked.
 */
import { img, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const RF = WORLD_ACCENT.rustfall;

export const RUSTFALL_ASSETS = [
  ...section(2, 'Rustfall ground targets (things on the ground to blow up)', groundArt('rustfall', RF, {
    heap: ['junk-heap', 'Junk Heap: a low heap of rusty scrap on the sand (bent panels, a wheel, bolts, a spring), with bright bits that glint so it looks worth blasting. No eye: it is just junk.'],
    turret: [
      'gun-post',
      'Gun Post body: a squat round metal post bolted onto a sandy slab, rust streaks and rivets, one ring eye on its front edge (the bottom).',
      'Gun Post gun: a small round dome with one short, stubby barrel.',
    ],
    base: ['scrap-fort', 'Scrap Fort: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a gun slit at the front (the bottom) and one big ring eye on the roof.'],
  })),

  // Rustfall by Night (Spark Runners 2's first level)
  ...section(1, 'Rustfall by Night: lanterns, the Magpie Bot and party props', [
    img('ground-rustfall-lantern', 'ground', 512, [96, 96], 'top-down',
      'Party Lantern, UNLIT: a big brass-framed glass lantern on a round wooden base, seen from above, its glass dark night blue with one tiny moonlit glint. Sits flat on the sand and scrolls past with it. No ring eye: it is a friendly thing to light up, not a robot. No pink.',
      { shape: 'circle', color: 0x4a5a8a }),
    img('ground-rustfall-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Party Lantern, LIT: the same lantern edited on the same canvas, so the two line up exactly. The glass now glows gold #FFD27A with an amber #F2A33A shadow side and a warm white middle. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-rustfall-magpie', 'medium',
      'Magpie Bot, one of Countess Candela\'s thieves: a cheeky robot bird seen from above, flying DOWN the screen. Wings spread wide, gunmetal and white like a magpie, a big brass beak at the bottom, one purple ring eye on its head. A BIG, very shiny silver stolen bolt on its back: it must read at 96 px. Leave its claws empty (the game draws the scrap it steals).'),
    prop('rustfall', 'stall', 'Party snack stall seen from above: a striped cloth roof (cream and coral), one corner flapping, a tray of bolts and buns sticking out. Night time: no lights on.', RF),
    prop('rustfall', 'bunting', 'Two short poles with a string of little triangle flags and dark, switched-off bulbs sagging between them. Seen from above, a bit tangled.', RF),
    prop('rustfall', 'speaker', 'A leaning stack of home-made party speakers: big round cones in scrap boxes, a tangle of cable. Seen from above.', RF),
  ]),
];
