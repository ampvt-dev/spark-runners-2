/**
 * ASSETS: the Geode Mines' pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const GM = WORLD_ACCENT.geode;

export const GEODE_ASSETS = [
  ...section(3, 'Geode Mines: the places', [
    farLayer('bg-geode-shaft-far',
      'The floor of a crystal mine seen from straight above: dusty violet-brown rock with soft cracks, a few small clusters of violet and teal crystal and some wooden planks, all kept near the left and right edges. The middle is plain and calm.', 0x4a3f63),
    farLayer('bg-geode-rails-far',
      'Seven or eight straight mine railway tracks side by side, running top to bottom, seen from straight above: worn wooden sleepers and dull steel rails on dark violet gravel. Very even, so it can rush past fast without flickering.', 0x453a58),
    farLayer('bg-geode-cavern-far',
      'The floor of a huge dark cave seen from straight above: smooth, deep indigo rock and a still black-blue underground lake, tiny glints of crystal along the left and right edges. Very calm and dark in the middle.', 0x2f2a52),
    farLayer('bg-geode-deep-far',
      'The very bottom of the mine seen from straight above: big flat facets of dark violet crystal like the inside of a geode, with long drill grooves down both outer edges. The middle plain.', 0x463872),
    farLayer('bg-geode-seam-far',
      'A wall of warm brown-violet rock seen from straight above, with odd socks packed into it in long wavy stripes like seams of gold: stripy, spotty, woolly, all different. Socks mostly near the edges, the middle 60% quiet.', 0x5c4a66),
    edgeLayer('bg-geode-mid',
      'Rough rock walls leaning in from the left and right, dark violet with flat comic shading, wooden props here and there and small crystals growing on them. The middle 60% completely empty.', 0x3c3358),
    prop('geode', 'crystals', 'A small cluster of pointy violet and teal crystals, seen from above and a bit in front.', GM),
    prop('geode', 'giant-crystal', 'One enormous leaning violet crystal with a chipped tip, seen from above and a bit in front.', GM),
    prop('geode', 'beam', 'Two wooden mine props holding up a beam, an unlit lamp hanging from it, seen from above and a bit in front.', GM),
    prop('geode', 'barrow', 'A wheelbarrow full of ordinary rocks and one cheese sandwich, seen from above.', GM),
    prop('geode', 'bucket', 'A dented tin bucket on a rope, seen from above.', GM),
    prop('geode', 'toadstool', 'Three pale cave toadstools in a row, seen from above.', GM),
    prop('geode', 'signal', 'An old railway signal with two round lamps (both off), seen from above and a bit in front.', GM),
    prop('geode', 'lost-toys', 'A little heap of lost things: a one-eared bear, a spinning top, a small wooden shelf. Cosy, a bit sad, seen from above.', GM),
    prop('geode', 'sock-pile', 'A great big heap of odd socks, seen from above.', GM),
    prop('geode', 'washing-basket', 'A wicker washing basket overflowing with odd socks, seen from above.', GM),
    prop('geode', 'giant-peg', 'A giant wooden clothes peg holding one stripy sock, seen from above and a bit in front.', GM),
  ]),
  ...section(3, 'Geode Mines: crystals, the cart and the robots', [
    img('ground-geode-pillar', 'ground', 512, [112, 128], 'top-down',
      'CRYSTAL PILLAR: a tall, chunky violet crystal standing up out of the rock, seen from above and a bit in front, flat bright facets and a thick ink outline. Round-ish and solid: it blocks every shot, so it must look like a thing you can hide behind. The middle of the crystal sits at the middle of the canvas.',
      { shape: 'circle', color: GM }),
    img('ground-geode-cart', 'ground', 512, [128, 144], 'top-down',
      'MINE CART for the player\'s ship to sit in: an open wooden and steel mine cart seen from straight above, rolling UP, four little wheels poking out at the sides, empty and dark inside. The ship is drawn on top of it.',
      { shape: 'robot', color: 0x8a6a4a }),
    img('ground-geode-lantern', 'ground', 512, [96, 96], 'top-down',
      'Miner\'s Lamp, UNLIT: a fat brass miner\'s lamp with a wire cage and a round glass, standing on a rock, seen from above and a bit in front, dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-geode-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Miner\'s Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-geode-bat', 'small', 'Hard-Hat Bat: a tiny round robot bat wearing a yellow hard hat, flying upside down, seen from the front, stubby patched wings, one purple ring eye, two silly rounded teeth. Cute, not spooky.'),
    robot('enemy-geode-canary', 'small', 'Canary Unit: a small round yellow robot canary diving straight DOWN, seen from above, wings tucked in, orange beak wide open mid-shout, one purple ring eye.'),
    robot('enemy-geode-pete', 'medium', 'Pickaxe Pete: a stocky gunmetal miner robot with a neat moustache made of bristles, holding a pickaxe over one shoulder, seen from the front and a bit above, one purple ring eye.'),
    robot('enemy-geode-lampy', 'medium', 'Headlamp Harry: a huge round mining helmet with a lamp on the front (off) and two tiny boots sticking out underneath, one purple ring eye peeking out from under the brim.'),
    robot('enemy-geode-beetle', 'medium', 'Bling Beetle: a robot beetle seen from above, facing DOWN, its back covered in big cut gems in teal, coral and gold, six stubby legs, one purple ring eye. Very pleased with itself.'),
    robot('enemy-geode-pogo', 'medium', 'Pogo Mole: a small round robot mole with big round goggles pushed up, standing on a big coiled-spring pogo stick, seen from the front and a bit above, one purple ring eye.'),
    robot('enemy-geode-boulder', 'medium', 'Roly Rocky: a round rolling rock robot with a few bolts and patches and one purple ring eye in the middle. The code spins it, so light it evenly.'),
    robot('enemy-geode-hauler', 'large', 'Dumpy Dave: a chunky flying dump truck robot seen from above, nose DOWN, orange-brown with hazard stripes, its back loaded with three round rocks, one big purple ring eye on the front.'),
    robot('enemy-geode-cart', 'medium', 'Tea Trolley body: a loose mine cart seen from above, facing DOWN, with a checked tablecloth, cups and a plate of biscuits round the edge, one purple ring eye on the front edge. The middle is flat and plain: the teapot gun is a separate picture on top.'),
    img('enemy-geode-cart-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Tea Trolley gun: a round teapot seen from straight above with its short spout pointing DOWN. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x8a5a9a }),
    robot('enemy-geode-sock', 'medium', 'Odd Sock: a floating robot sock puppet, seen from the front, coral and cream stripes, a darned patch, a brass zip for a mouth, one purple ring eye on the toe. Friendly and a bit floppy.'),
    robot('miniboss-geode-train', 'mini', 'The 3:15: a fat old steam train robot coming straight toward you, seen from the front and a bit above, facing DOWN. Dark plum boiler with brass bands, a tall funnel, a cow-catcher grin, a stationmaster\'s cap, one big cross purple ring eye, an empty round bracket on each side (the lamps are separate pictures). No clock, no numbers.'),
    robot('boss-geode-big-digger', 'boss',
      'The Big Digger: a giant round robot mole seen from the front and a bit above, plum-gray plates with dusty brown paws tucked in, a pink-free tan snout ending in a stubby drill, one big squinting purple ring eye, a hard hat, and a big pair of round glasses pushed up on top of it. Leave empty brackets on both sides at chest height: the drill paws are separate pictures.'),
    robot('boss-geode-big-digger-attack', 'boss', 'The Big Digger, digging: the same picture edited on the same canvas. Mouth open in a huge happy grin, snout drill spinning, dust and crystals flying, eye wide open but looking the wrong way.'),
    robot('boss-geode-big-digger-damaged', 'boss', 'The Big Digger, dizzy: the digging picture edited on the same canvas. Hard hat on sideways, glasses dangling off one ear, plates cracked, eye a dizzy swirl. Funny, not sad.'),
    bossPart('bosspart-geode-train-lamp', 92, 'The 3:15\'s headlamp: a big round brass train lamp with a red light in the middle, seen from the front. Weak point, so it must look shootable.', 0xc9913f),
    bossPart('bosspart-geode-train-hook', 100, 'The 3:15\'s coupling hook: a chunky steel hook pointing DOWN, a ring on top where the chain hooks on.', 0x9aa4b4),
    bossPart('bosspart-geode-coal', 64, 'Hot coal: a round lump of black coal with glowing orange cracks and a blinking red light. Evenly lit (the code spins it).', 0x5a4a4a),
    bossPart('bosspart-geode-digger-paw', 116, 'The Digger\'s drill paw: a big round robot paw with three stubby drill claws pointing DOWN and a red light on the back of it, seen from the front. Weak point, so it must look shootable.', 0x9a7a5a),
    bossPart('bosspart-geode-digger-nose', 104, 'The Digger\'s nose drill: a fat steel drill bit pointing DOWN, a ring on top where the spring hooks on.', 0xb8c0cc),
    bossPart('bosspart-geode-rock', 64, 'A falling rock: a round gray-violet rock with a blinking red light in it. Evenly lit (the code spins it).', 0x8a7a9a),
  ]),
  ...section(3, 'Geode Mines ground targets (things on the ground to blow up)', groundArt('geode', GM, {
    heap: ['ore-heap', 'Ore Heap: a spilled pile of rocks and gems with a spade stuck in it. No eye: it is just a pile.'],
    turret: [
      'rock-popper',
      'Rock Popper body: a round riveted steel plate bolted to the rock with four fat bolts, one ring eye on its front edge (the bottom).',
      'Rock Popper gun: a small round steel dome with one short wide pipe for a barrel and a pebble peeking out of it.',
    ],
    base: ['site-office', 'Site Office: a square little wooden hut with a tin roof, a chimney, shutters that open at the front (the bottom), a muddy pair of boots on the step, and one big ring eye on the roof. No words on the sign.'],
  })),
  ...section(3, 'Geode Mines: songs', [
    music('geode', 'The Geode Mines\' main song: tiptoeing down a ladder toward something sparkly.'),
    music('mine-cart', 'The Mine Cart: a clackety-clack gallop with no brakes.'),
    music('echo-cavern', 'Echo Cavern: slow and spacious. Every phrase is answered by a quieter copy.'),
    music('big-digger', 'The Big Digger\'s boss song: heavy feet, a drill, and no idea where he is going.'),
    music('sock-seam', 'The Sock Seam: soft, stripy and a bit fluffy.'),
  ]),
];
