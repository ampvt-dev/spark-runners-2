/**
 * ASSETS: Ember Forge's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const EF = WORLD_ACCENT.emberforge;

export const EMBERFORGE_ASSETS = [
  ...section(3, 'Ember Forge: the places', [
    farLayer('bg-emberforge-rock-far',
      'Ember Forge at night, seen from straight above: dark purple-black volcanic rock in big plates, thin dull-orange cracks between them (mostly toward the edges), the middle plain. Warm and calm, not scary. No bright glows: the game adds the light.', 0x3a2c3c),
    farLayer('bg-emberforge-lava-far',
      'A slow river of lava seen from straight above, flowing down the middle between dark rock banks: deep orange-red with soft cooled skin plates floating on it, even enough to see robots and pink bullets over. The banks take up the outer quarter on each side.', 0x7a3020),
    farLayer('bg-emberforge-works-far',
      'The floor of a bottle factory at night, seen from straight above: dark riveted iron plates, two long conveyor belts running top to bottom near the edges, grates with a faint warm glow under them. The middle plain. No writing.', 0x3c3440),
    farLayer('bg-emberforge-mallow-far',
      'The floor of a marshmallow mine, seen from straight above: soft cream-and-vanilla puffy ground with toasted brown patches, little mine-cart tracks near the edges, a dusting of sugar. The middle plain and not too bright, so white shots still show.', 0xb99a82),
    edgeLayer('bg-emberforge-mid',
      'Jagged dark volcanic rocks leaning in from the left and right edges, a thin warm orange rim on the side toward the middle. The middle 60% completely empty.', 0x4a3038),
    prop('emberforge', 'spire', 'A twisty spire of black volcanic rock seen from above, one glowing crack.', EF),
    prop('emberforge', 'cooled-lava', 'A puddle of cooled lava like a burnt pancake, seen from above, with a warm edge.', EF),
    prop('emberforge', 'bucket', 'A huge iron bucket on a chain, half full of cooling metal, seen from above.', EF),
    prop('emberforge', 'warning-sign', 'A bent yellow-and-black warning sign with a picture of a hot foot on it, seen from above and a bit in front. No writing.', EF),
    prop('emberforge', 'spoon', 'One enormous half-finished spoon lying on the rock, seen from above.', EF),
    prop('emberforge', 'bridge', 'A short broken plank bridge with rope sides, seen from above.', EF),
    prop('emberforge', 'bottles', 'A wooden crate of round glass bottles with ribbons on their necks, each with a faint warm glow inside, seen from above.', EF),
    prop('emberforge', 'pipes', 'A knot of fat copper pipes with a pressure dial and a puff of steam, seen from above.', EF),
    prop('emberforge', 'press', 'A giant stamping press, seen from above: a square iron head on four posts, with a spoon shape cut into it.', EF),
    prop('emberforge', 'mallow-pile', 'A wobbly heap of big marshmallows, some toasted, seen from above.', EF),
    prop('emberforge', 'biscuits', 'Two giant square biscuits leaning on each other, seen from above.', EF),
    prop('emberforge', 'campfire', 'A little ring of stones with a campfire and three long forks stuck round it, seen from above.', EF),
  ]),
  ...section(3, 'Ember Forge: the robots', [
    img('ground-emberforge-vent', 'ground', 512, [120, 120], 'top-down',
      'Lava vent: a round cracked hole in dark rock seen from above, the crack rim crusted and a dull dark-red inside. Quiet: the game draws the glow and the spurt. No ring eye.',
      { shape: 'circle', color: 0x8a3a20 }),
    img('ground-emberforge-lantern', 'ground', 512, [96, 96], 'top-down',
      "Miner's Lamp, UNLIT: a stout iron miner's lamp with thick glass on a stone block, seen from above, its glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.",
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-emberforge-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      "Miner's Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it.",
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-emberforge-cinder', 'small', 'Cinder: a round lump of coal with little iron wings and a warm orange crack across it, seen from above, facing DOWN. One purple ring eye. Grumpy and small.'),
    robot('enemy-emberforge-tongs', 'small', "Tongs: a flying pair of blacksmith's tongs seen from above, jaws pointing DOWN and open, two little rotors on the handles, one purple ring eye at the hinge."),
    robot('enemy-emberforge-anvil', 'medium', 'Anvil: a solid iron anvil hanging under one small, struggling propeller, seen from above. One sleepy purple ring eye on its front (the bottom). It must look very heavy.'),
    robot('enemy-emberforge-bottler', 'medium', 'Bottler: a round gunmetal worker robot in a little apron, seen from above, facing DOWN, hugging a big round corked bottle with warm orange glow inside and a ribbon on its neck. The bottle must read at 96 px. One purple ring eye.'),
    robot('enemy-emberforge-sparkler', 'medium', 'Sparkler: a round hub with six short sparking rods sticking out like a wheel, seen from above, one purple ring eye in the middle. The code spins it, so light it evenly.'),
    robot('enemy-emberforge-kiln', 'large', 'Kiln: a flying brick-and-iron oven seen from above, facing DOWN, an arched door with a little window at the front (the bottom) and a warm glow behind it, two stubby chimneys, one big purple ring eye above the door.'),
    robot('enemy-emberforge-cart', 'medium', 'Coal Cart body: a chunky iron mine cart full of coal on four wheels, seen from above, facing DOWN, one purple ring eye on the front edge. The coal is flat and plain in the middle: the gun is a separate picture on top.'),
    img('enemy-emberforge-cart-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Coal Cart gun: a small round iron dome with one short fat barrel pointing DOWN. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x6a5a5a }),
    robot('enemy-emberforge-mallow', 'medium', 'Mallow: a happy, squishy marshmallow robot with tiny stick arms, holding a long fork, seen from the front and a bit above. Cream white with a golden toasted top that glints, one big friendly purple ring eye and a smile.'),
    robot('miniboss-emberforge-huff-and-puff', 'mini', 'Huff and Puff: two giant leather-and-brass fireplace bellows bolted together side by side, seen from above, nozzles pointing DOWN. Each has its own purple ring eye and eyebrow rivets: the left one is puffed up fat and cross, the right one is squeezed flat and cross. Funny.'),
    robot('boss-emberforge-old-smelty', 'boss',
      'Old Smelty: a giant old blast furnace that got up and walked, seen from above and a bit in front, facing DOWN the screen. A round riveted iron belly with an arched oven door (shut, warm light round its edges), two bent chimneys like ears, a moustache made of brushes, four stubby iron legs, one big purple ring eye above the door. A knitted scarf round his middle. Leave two plain pipe ends low on either side of the door: the taps are separate pictures.'),
    robot('boss-emberforge-old-smelty-attack', 'boss', 'Old Smelty, oven door OPEN: the same picture edited on the same canvas. The door hangs open with bright orange fire and a row of glowing bottles inside, steam from the chimneys.'),
    robot('boss-emberforge-old-smelty-damaged', 'boss', 'Old Smelty, worn out: the same picture edited on the same canvas. One chimney bent right over, rivets popped, the door hanging by one hinge, bottles rolling out, scarf undone. Funny, not sad.'),
    bossPart('bosspart-emberforge-smelty-tap', 88, 'Old Smelty\'s tap: a big brass tap with a red wheel handle and a drip of orange. Weak point, so it must look shootable: bright rim, a little red light.', 0xe0a63a),
    bossPart('bosspart-emberforge-smelty-ladle', 104, 'Old Smelty\'s ladle: the round iron bowl of a giant soup ladle seen from above, a splash of orange soup in it, a ring on top for the chain.', 0x8a7a7a),
    bossPart('bosspart-emberforge-smelty-bottle', 64, 'A bottle of lava glow: a small round corked glass bottle full of bright orange with a ribbon on its neck and a blinking light on the cork. Round and evenly lit (the code spins it). Not pink.', 0xff8a3c),
    bossPart('bosspart-emberforge-coal', 64, 'A hot coal: a round lump of black coal with orange cracks and one blinking light. Round and evenly lit (the code spins it). Not pink.', 0x4a3a3a),
  ]),
  ...section(3, 'Ember Forge ground targets (things on the ground to blow up)', groundArt('emberforge', EF, {
    heap: ['spoon-heap', 'Spoon Heap: a shiny heap of reject spoons (bent ones, ones with holes), with bright glints so it looks worth blasting. No eye: it is just junk.'],
    turret: [
      'spit-pipe',
      'Spit Pipe body: a round iron collar bolted onto hot rock with four fat rivets and a pressure dial, one ring eye on its front edge (the bottom).',
      'Spit Pipe gun: a small round copper dome with one short, sooty barrel.',
    ],
    base: ['oven-fort', 'Oven Fort: a square brick oven turned into a little fort, a gun slit at the front (the bottom), a chimney with a tiny tattered orange flag, and one big ring eye on the roof.'],
  })),
  ...section(3, 'Ember Forge: songs', [
    music('forge', 'Ember Forge\'s main song: a fast, stampy guitar dance with an anvil keeping time.'),
    music('bottles', 'The Bottle Works: a busy factory tune going round and round like a conveyor belt.'),
    music('smelty', 'Old Smelty\'s boss song: big, slow, heavy feet, with a deep brass tune.'),
    music('mallow', 'The Marshmallow Mine: a cosy campfire song.'),
  ]),
];
