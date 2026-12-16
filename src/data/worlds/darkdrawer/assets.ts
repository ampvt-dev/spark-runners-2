/**
 * ASSETS: the Dark Drawer's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const DD = WORLD_ACCENT.darkdrawer;

export const DARKDRAWER_ASSETS = [
  ...section(3, 'The Dark Drawer (the hidden world): the places', [
    farLayer('bg-darkdrawer-back-far',
      'The bottom of an old wooden drawer seen from straight above by somebody very tiny: warm brown boards running top to bottom with soft wood grain, a few faint pencil doodles (a star, a cat) near the edges, one pale ring where something sticky once stood. The middle plain and calm.', 0x5a4238),
    farLayer('bg-darkdrawer-buttons-far',
      'A floor made entirely of big flat coat buttons seen from straight above, packed edge to edge like paving stones, in dusty plum, teal and mustard, all kept close in brightness so it stays calm. Two or four holes in each.', 0x544a62),
    farLayer('bg-darkdrawer-fluff-far',
      'Soft rolling hills of pale grey-violet dust fluff seen from straight above, like a sea of wool, very soft edges, a lost sequin or two near the edges. The middle plain.', 0x5c5868),
    edgeLayer('bg-darkdrawer-mid',
      'The two wooden sides of a drawer running down the left and right edges, seen from above, worn and scratched, with a tangle of string, an elastic band and a paper clip caught along them. The middle 60% must be fully transparent.', 0x6a4c3a),
    edgeLayer('bg-darkdrawer-fluff-mid',
      'Big soft banks of grey-violet fluff down the left and right edges, seen from above, with a few lost things half buried (a button, a coin with no writing, a hair clip). The middle 60% must be fully transparent.', 0x7a7488),
    prop('darkdrawer', 'pencil', 'A short chewed pencil, huge next to the ship, lying at a slant, seen from above.', DD),
    prop('darkdrawer', 'marble', 'One big glass marble with a teal swirl inside, seen from above.', DD),
    prop('darkdrawer', 'thimble', 'A silver thimble, dented, seen from above and a bit in front.', DD),
    prop('darkdrawer', 'stamp', 'An old postage stamp with wavy edges and a little picture of a moon on it, seen from above. No words or numbers.', DD),
    prop('darkdrawer', 'sweet', 'A very old boiled sweet in a striped twist wrapper, a bit fluffy, seen from above.', DD),
    prop('darkdrawer', 'big-button', 'One enormous round coat button with four holes and a rim, coral, seen from above.', DD),
    prop('darkdrawer', 'cotton-reel', 'A wooden reel of mustard yellow thread, one end trailing off, seen from above and a bit in front.', DD),
    prop('darkdrawer', 'zip', 'A broken brass zip lying in a curl, seen from above.', DD),
    prop('darkdrawer', 'fluff-hill', 'A round soft hill of grey-violet dust fluff with one tiny shut-tight sleepy-looking crease, seen from above.', DD),
    prop('darkdrawer', 'old-photo', 'A small faded photo with a white border, a bit curled: a cozy shelf with a sock, a little lamp and a bear on it. Seen from above. No words.', DD),
  ]),
  ...section(3, 'The Dark Drawer: the robots', [
    img('ground-darkdrawer-lantern', 'ground', 512, [96, 96], 'top-down',
      'Little Torch, UNLIT: a short fat red pocket torch standing on its end, seen from above and a bit in front, its round glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-darkdrawer-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Little Torch, LIT: the same torch edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-darkdrawer-button', 'small', 'Button Bot: a round flying coat button robot seen from the front, teal with a raised rim, four holes: three dark, and one that is a purple ring eye. Cheeky.'),
    robot('enemy-darkdrawer-paperclip', 'small', 'Paperclip: a bent steel paper clip robot diving straight DOWN, seen from above, pointed end at the bottom, one small purple ring eye held in the top loop.'),
    robot('enemy-darkdrawer-key', 'medium', 'Lost Key: an old brass door key robot standing upright, seen from the front, its round handle at the top with one purple ring eye in it, the teeth at the bottom, a little paper tag on a string (no words).'),
    robot('enemy-darkdrawer-battery', 'medium', 'Flat Battery: a fat cylinder battery robot with stubby legs, seen from the front and a bit above, one mustard band, a drowsy purple ring eye, a tiny lightning bolt sign on its tummy. No words.'),
    robot('enemy-darkdrawer-yoyo', 'medium', 'Yo-Yo: a round coral wooden yo-yo robot, seen from the side it spins on, a cream star round one purple ring eye in the middle, a loose curl of string. The code spins it, so light it evenly.'),
    robot('enemy-darkdrawer-band-ball', 'large', 'Rubber Band Ball: a great big ball wound from dozens of rubber bands in coral, teal, mustard and plum, seen from the front, two bands pinging loose, one big purple ring eye peeping out.'),
    robot('enemy-darkdrawer-band', 'small', 'Rubber Band: one twisted mustard rubber band robot bent into a wobbly loop, seen from the front, one purple ring eye on it. The code spins it.'),
    robot('enemy-darkdrawer-car', 'medium', 'Toy Car body: a chunky die-cast toy car seen from straight above, facing DOWN, chipped teal paint, four fat wheels, one purple ring eye on the bonnet. The middle of the roof is flat and plain: the cannon is a separate picture on top.'),
    img('enemy-darkdrawer-car-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Toy Car gun: a round bottle top seen from straight above with one short drinking-straw cannon pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0xc9913f }),
    robot('enemy-darkdrawer-fluff', 'small', 'Fluff: a small round ball of grey-violet dust fluff robot with one purple ring eye and two tiny tin feet, seen from the front. Very soft, a bit lost, sweet.'),
    robot('boss-darkdrawer-dust-bunny', 'boss',
      'The Dust Bunny: an ENORMOUS round rabbit of soft grey-violet dust fluff seen from the front and a bit above, filling most of the picture, two long floppy ears, one big purple ring eye, a little tin nose, buttons and a sweet wrapper stuck in the fluff, a brass wind-up key on one side. Sleepy and protective, never scary. Leave the bottom of the body plain: his two big feet are separate pictures.'),
    robot('boss-darkdrawer-dust-bunny-attack', 'boss', 'The Dust Bunny, mid-hop: the same picture edited on the same canvas. Ears flying up, cheeks puffed, the key whirling, bits of fluff coming off.'),
    robot('boss-darkdrawer-dust-bunny-damaged', 'boss', 'The Dust Bunny with no fluff on: the same robot edited on the same canvas. A slim old tin wind-up toy rabbit, pale blue enamel, scratched, long tin ears, the same ring eye gone wide, hugging himself because it is chilly, a few last tufts of fluff. Funny, never hurt.'),
    bossPart('bosspart-darkdrawer-foot', 124, 'One enormous rabbit foot of grey-violet fluff with three round coral tin toe pads, seen from the front, toes pointing DOWN. Weak point, so it must look shootable (and ticklish).', 0xa8a0b8),
    bossPart('bosspart-darkdrawer-ear', 108, 'One long floppy rabbit ear of grey-violet fluff with a coral inside, hanging straight DOWN from its root at the top, seen from the front.', 0xa8a0b8),
    bossPart('bosspart-darkdrawer-button', 64, 'A falling button bomb: a round mustard coat button with a blinking red light in the middle. Evenly lit (the code spins it).', 0xd8a83c),
  ]),
  ...section(3, 'Dark Drawer ground targets (things on the ground to blow up)', groundArt('darkdrawer', DD, {
    heap: ['odds-heap', 'Odds and Ends: a little heap of string, corks, pen lids and one hair clip. No eye: it is just a pile.'],
    turret: [
      'pencil-cannon',
      'Pencil Cannon body: a round brass pencil sharpener, one ring eye on its front edge (the bottom).',
      'Pencil Cannon gun: a small round rubber dome with one short fat pencil for a barrel.',
    ],
    base: ['shoebox-fort', 'Shoebox Fort: a square cardboard shoebox with the lid on, little windows cut in it, a flag made from a cocktail stick, and one big ring eye on the lid. No words.'],
  })),
  ...section(3, 'The Dark Drawer: songs', [
    music('darkdrawer', "The Dark Drawer's main song: rummaging. Something rolls, something else goes ting."),
    music('dust-bunny', "The Dust Bunny's boss song: hop, hop, hop, hop, SNEEZE."),
  ]),
];
