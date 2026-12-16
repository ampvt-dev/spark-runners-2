/**
 * ASSETS: the Snooze's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const DW = WORLD_ACCENT.dawn;

export const DAWN_ASSETS = [
  ...section(3, 'The Snooze (the Midnight world): the places', [
    farLayer('bg-dawn-rug-far',
      'A huge soft bedside rug seen from straight above by somebody very tiny: wide calm stripes running top to bottom in midnight blue and dusty teal, a fine woven texture, a few biscuit crumbs near the edges. The middle plain and calm.', 0x3a4a72),
    farLayer('bg-dawn-quilt-far',
      'An enormous patchwork quilt seen from straight above: big soft square patches in plum, dusk blue, faded coral and mustard, all kept close in brightness so it stays calm, with little running stitches along the seams. Some patches have tiny moons or stars on.', 0x5c4a74),
    farLayer('bg-dawn-sky-far',
      'The sky just before sunrise, seen looking up from the top of a bed: soft bands of lilac and dusty rose running top to bottom, warm gold creeping in along the left and right edges, the last few faint stars. Very soft edges. The middle plain.', 0x8a6a94),
    edgeLayer('bg-dawn-mid',
      'The long hanging edge of a striped blanket down the left and right sides, seen from above, with a soft tasselled fringe and a carved wooden bed leg here and there. The middle 60% must be fully transparent.', 0x4a5a8a),
    edgeLayer('bg-dawn-pillow-mid',
      'Big plump cream pillows packed down the left and right edges like a fort wall, seen from above, piped edges, one or two with a button, a few loose feathers. The middle 60% must be fully transparent.', 0xd8ccc0),
    edgeLayer('bg-dawn-sky-mid',
      'The turned-back edge of a soft white duvet down the left and right sides, seen from above, its folds lit warm gold from underneath as if the sun is hiding there. The middle 60% must be fully transparent.', 0xf0d8b8),
    prop('dawn', 'mug', 'An enormous teal mug of cocoa, with one marshmallow floating in it, seen from above. No words.', DW),
    prop('dawn', 'book', 'A thick bedtime storybook lying face down and open, plum cover with a gold moon on it, seen from above. No words.', DW),
    prop('dawn', 'slipper-pair', 'One odd pair of tartan slippers side by side, seen from above.', DW),
    prop('dawn', 'moon-cushion', 'A plump mustard cushion in the shape of a crescent moon, with a sleepy stitched face, seen from above.', DW),
    prop('dawn', 'star-cushion', 'A plump cream cushion in the shape of a star, with one patch, seen from above.', DW),
    prop('dawn', 'teapot', 'A fat coral teapot in a knitted tea cozy, seen from above and a bit in front.', DW),
    prop('dawn', 'pink-cloud', 'One small soft pink morning cloud with a gold underside, seen from above.', DW),
    prop('dawn', 'sunbeam', 'A soft patch of warm gold morning light with a few specks of dust dancing in it. Very soft edges.', DW),
  ]),
  ...section(3, 'The Snooze: the robots', [
    img('ground-dawn-lantern', 'ground', 512, [96, 96], 'top-down',
      'Little Moon Lamp, UNLIT: a small round moon-shaped bedside lamp on a wooden foot, seen from above and a bit in front, its glass dark blue-grey with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-dawn-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Little Moon Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The moon now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-dawn-sheep', 'small', 'Counting Sheep: a round cream woolly sheep robot jumping, seen from the front, dark tin face with one purple ring eye, four stubby tin legs tucked up, a little tag on one ear (no numbers). Bossy and sleepy.'),
    robot('enemy-dawn-slipper', 'small', 'Cross Slipper: one tartan slipper robot diving straight DOWN, seen from above, its toe at the bottom, one cross purple ring eye on the toe, a fluffy cream cuff at the top.'),
    robot('enemy-dawn-nightcap', 'small', 'Nightcap: an empty striped blue and cream nightcap robot flying by itself, seen from the front, the long point flopping to one side with a pom-pom on the end, one purple ring eye peeping out from under the cuff.'),
    robot('enemy-dawn-clock', 'medium', 'Little Alarm: a small round brass alarm clock robot with two little bells on top and two stubby legs, seen from the front, its face is one big purple ring eye with two clock hands round it. No numbers. Very awake.'),
    robot('enemy-dawn-bottle', 'medium', 'Hot-Water Bottle: a wobbly coral rubber hot-water bottle robot standing upright, seen from the front, ribbed tummy, a screw stopper on top puffing a little steam, one purple ring eye, about to burp.'),
    robot('enemy-dawn-pillow', 'medium', 'Pillow: a plump square cream pillow robot with blue ticking stripes, seen from the front, one purple ring eye, two little tin fists up ready for a pillow fight, one feather poking out of a corner.'),
    robot('enemy-dawn-feather', 'small', 'Feather: one big curly white feather robot with a tiny purple ring eye on its stalk. The code spins it slowly, so light it evenly.'),
    robot('enemy-dawn-duvet', 'large', 'The Big Duvet: a huge puffy folded duvet robot in quilted plum and dusk blue squares, seen from the front, floating like a lumpy cloud, one big drowsy purple ring eye peeping out of a fold, two tin feet sticking out at the bottom.'),
    robot('enemy-dawn-trolley', 'medium', 'Cocoa Trolley body: a little wooden tea trolley seen from straight above, facing DOWN, four brass wheels, a lace cloth, two mugs of cocoa at the back, one purple ring eye on the front edge. The middle is flat and plain: the cannon is a separate picture on top.'),
    img('enemy-dawn-trolley-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Cocoa Trolley gun: a round teal teapot lid seen from straight above with one short spout pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x4a9a98 }),
    robot('boss-dawn-lord-snooze', 'boss',
      'Lord Snooze: an ENORMOUS round old-fashioned brass alarm clock robot seen from the front, filling most of the picture, a cream clock face with one big sleepy purple ring eye in the middle and two long black clock hands round it like a moustache, a striped nightcap on top, a plum dressing gown collar round the bottom, two stubby legs in slippers. Grand, grumpy, very tired, never scary. No numbers on the face, only little dots. Leave both sides plain, level with the top of his face: his two bells are separate pictures, like big brass ears.'),
    robot('boss-dawn-lord-snooze-attack', 'boss', 'Lord Snooze in the middle of a GIANT yawn: the same picture edited on the same canvas. The ring eye squeezed half shut, a huge round yawning mouth low on the clock face, the nightcap blown back, the clock hands flung wide.'),
    robot('boss-dawn-lord-snooze-damaged', 'boss', 'Lord Snooze hiding: the same robot edited on the same canvas. A big plum and blue quilted duvet pulled up over him like a hood, only the ring eye and two fingers peeping out, the nightcap squashed flat, one spring popped out of the side. Funny and sulky, never hurt.'),
    bossPart('bosspart-dawn-bell', 116, 'One big round brass alarm bell on a short post, seen from the front, a little coral hammer beside it. Weak point, so it must look shootable (and very loud).', 0xe0b04a),
    bossPart('bosspart-dawn-hand', 110, 'One long black clock hand with a fancy spade-shaped tip, pointing straight DOWN from a round brass hub at the top.', 0x2a2438),
    bossPart('bosspart-dawn-pillow', 64, 'A falling pillow bomb: a small square cream pillow with a blinking red button in the middle. Evenly lit (the code spins it).', 0xf0e6d6),
  ]),
  ...section(3, 'Snooze ground targets (things on the ground to blow up)', groundArt('dawn', DW, {
    heap: ['pillow-heap', 'Pillow Heap: a tumbled pile of three or four soft pillows and one sock. No eye: it is just a pile.'],
    turret: [
      'cocoa-cannon',
      'Cocoa Cannon body: a round mug of cocoa seen from above on a saucer, one ring eye on its front edge (the bottom).',
      'Cocoa Cannon gun: a small round marshmallow dome with one short fat straw for a barrel.',
    ],
    base: ['blanket-fort', 'Blanket Fort: a square tent made from a checked blanket over four chair legs, warm light coming through it, a paper flag, and one big ring eye on the front. No words.'],
  })),
  ...section(3, 'The Snooze: songs', [
    music('dawn', "The Snooze's main song: a lullaby that keeps forgetting to be sleepy."),
    music('lord-snooze', "Lord Snooze's boss song: tick tock tick tock BRRRRRRING."),
  ]),
];
