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
import { bossPart, img, prop, robot, section } from '../../assetKit';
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

  // Chapter 1's other levels: Catchers, Clawdius and the old fairground (milestone S4)
  ...section(1, 'Rustfall by Night, the rest of Chapter 1', [
    robot('enemy-rustfall-catcher', 'medium',
      'Catcher, a worker of Countess Candela\'s: a round-bodied gunmetal robot seen from above, flying DOWN the screen. A big butterfly net in one claw, and in the other a glass jar full of glowing green-gold glow-bugs (the jar must read at 96 px). One purple ring eye. A tiny lamp-shaped badge on its chest. Busy and a bit silly, never scary.'),
    robot('enemy-rustfall-star-catcher', 'large',
      'Star Catcher: a fancier, bigger Catcher seen from above, facing DOWN the screen, with a little coral cape and brass trim. It hugs a BIG corked glass jar in front of it (at the bottom of the picture) with a glowing five-point star inside, cream and gold with a sleepy face. The jar is the first thing you see. One purple ring eye.'),
    robot('boss-rustfall-clawdius', 'boss',
      'Clawdius: a giant old fairground CLAW MACHINE that got up and walked, seen from above and a bit in front, facing DOWN the screen. A glass cabinet full of teddies and capsules (and one glowing star jar), a striped coral-and-cream canopy with switched-off bulbs, two stubby gunmetal legs each side, one big purple ring eye where the sign would be. A brass prize door at the bottom middle, shut. Leave two plain brass hasps either side of the door: the padlocks are separate pictures.'),
    robot('boss-rustfall-clawdius-attack', 'boss',
      'Clawdius, prize door OPEN: the same picture edited on the same canvas. The brass door hangs open with warm gold light pouring out, the canopy bulbs are lit, the eye is wide.'),
    robot('boss-rustfall-clawdius-damaged', 'boss',
      'Clawdius on FREE PLAY: the same picture edited on the same canvas. Cracked glass, the canopy hanging off on one side, a spring sticking out, teddies escaping over the top, bulbs half on. Funny, not sad.'),
    bossPart('bosspart-rustfall-clawdius-lock', 88,
      'Clawdius\'s padlock: a chunky brass padlock with a steel loop and a keyhole, hung on the side of his prize door. Weak point, so it must look shootable: bright rim, a little red light.', 0xe0a63a),
    bossPart('bosspart-rustfall-clawdius-claw', 104,
      'Clawdius\'s claw: the three-fingered steel grabber from a claw machine, seen from above with its fingers spread, a ring on top for the chain. Scuffed chrome with coral tips.', 0xb8c0cc),
    bossPart('bosspart-rustfall-clawdius-capsule', 64,
      'A prize capsule: a round plastic ball, half coral and half clear, with a tiny cross-looking wind-up toy inside and a blinking light on the seam. Round and evenly lit (the code spins it). Not pink.', 0xe46a53),
    prop('rustfall', 'teacup', 'A fairground teacup ride seen from above: three big cups on a round turntable, sand blown over one side, bulbs round the edge all switched off. Night time.', RF),
    prop('rustfall', 'prize-stand', 'A little prize stall seen from above: a counter with rows of dusty teddies and rubber ducks, a coral-and-cream roof, one duck on the sand. Night time: no lights on.', RF),
  ]),
];
