/**
 * ASSETS: the Lantern Ark's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const LA = WORLD_ACCENT.ark;

export const ARK_ASSETS = [
  ...section(3, 'The Lantern Ark: the places', [
    farLayer('bg-ark-garden-far',
      'The front garden of a huge flying house seen from straight above at night: deep blue-green mown lawn in soft stripes, a winding path of round stepping stones, flower beds and little picket fences kept near the left and right edges. The middle is plain and calm.', 0x2f4a4a),
    farLayer('bg-ark-corridor-far',
      'A very long corridor seen from straight above: a wide plum-red carpet with a thin gold border running top to bottom, dark polished floorboards either side. Very plain and even in the middle.', 0x4a2c44),
    farLayer('bg-ark-ballroom-far',
      'A ballroom floor seen from straight above: big softly shining diamond tiles in two close shades of dark violet, a thin gold star inlaid here and there near the edges. Low contrast, the middle calm.', 0x3c3560),
    farLayer('bg-ark-lamproom-far',
      'The floor of the lamp room at the very top of the ship seen from straight above: deep midnight-blue boards painted with tiny faded gold stars and one big faded moon off to a side, rows of small glass jars along the left and right edges, each with a soft gold glint inside. The middle plain.', 0x27305c),
    farLayer('bg-ark-tearoom-far',
      'One enormous tablecloth seen from straight above: soft cream and dusty teal check, a few crumbs, one round tea stain near an edge. Low contrast, the middle calm.', 0x5a7a7c),
    edgeLayer('bg-ark-mid',
      'Heavy patchwork curtains hanging down both sides of the screen, seen from above, in plum, teal and mustard squares, gold tassels, one tiny unlit bulb here and there. The middle 60% must be fully transparent.', 0x6a4468),
    prop('ark', 'pram', 'A big old-fashioned pram with its hood up, seen from above, one wheel different from the others.', LA),
    prop('ark', 'hedge', 'A round garden hedge clipped into the shape of a teapot, seen from above.', LA),
    prop('ark', 'teapot', 'A big round teapot with a patched spout, seen from above.', LA),
    prop('ark', 'doormat', 'A bristly brown doormat with a heart on it, seen from above. No words.', LA),
    prop('ark', 'chimney', 'Three crooked brick chimneys side by side, seen from above, one wearing a lampshade.', LA),
    prop('ark', 'painting', 'A painting in a fat gold frame lying tilted: a small cozy bedroom with a shelf, seen from above. No words.', LA),
    prop('ark', 'armchair', 'A squashy armchair with odd cushions, seen from above.', LA),
    prop('ark', 'coat-stand', 'A coat stand with one enormous coat and one tiny hat, seen from above.', LA),
    prop('ark', 'lamp-off', 'A tall standing lamp with a fringed shade, switched OFF, seen from above and a bit in front.', LA),
    prop('ark', 'piano-stool', 'A round red velvet piano stool, seen from above.', LA),
    prop('ark', 'cake-stand', 'A three-story cake stand with one cake missing, seen from above and a bit in front.', LA),
    prop('ark', 'jar-shelf', 'A wooden shelf with a row of six round glass jars, each with a tiny soft gold light inside, seen from above and a bit in front.', LA),
    prop('ark', 'star-jar', 'One big round glass jar with a small sleepy five-pointed star inside, glowing softly gold, a gingham lid, seen from above and a bit in front.', LA),
    prop('ark', 'biscuit-tin', 'An open round biscuit tin full of biscuits, seen from above.', LA),
  ]),
  ...section(3, 'The Lantern Ark: the robots', [
    img('ground-ark-lantern', 'ground', 512, [96, 96], 'top-down',
      'Table Lamp, UNLIT: a friendly round bedside table lamp with a fringed shade, seen from above and a bit in front, dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-ark-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Table Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The shade now glows warm gold #FFD27A. Keep the glow INSIDE the shade: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-ark-teacup', 'small', 'Teacup Bot: a small round flying china teacup robot seen from the front, cream with a teal stripe, a chipped rim, its saucer as a skirt, one purple ring eye. Very polite.'),
    robot('enemy-ark-duster', 'small', 'Feather Duster: a feather duster robot diving straight DOWN, seen from above, fluffy teal and plum feathers at the bottom, a short wooden handle behind, one purple ring eye in the fluff.'),
    robot('enemy-ark-butler', 'medium', 'Candle Butler: a tall fat candle robot in a little bow tie and tails, seen from the front and a bit above, wax dripping down its sides, its wick NOT lit, one purple ring eye. Very dignified.'),
    robot('enemy-ark-lamppost', 'medium', 'Lamp Post Guard: a short stout old street-lamp robot with a glass lantern head (dark) and two thin arms held like a soldier, seen from the front and a bit above, one purple ring eye inside the lantern.'),
    robot('enemy-ark-music-box', 'medium', 'Music Box: a square wooden music box robot with its lid open and a tiny dancer on a spring, a big brass key on the side, seen from the front and a bit above, one purple ring eye on the front.'),
    robot('enemy-ark-jar', 'medium', 'Jar Guard: a round glass jar robot with stubby legs and a gingham lid for a hat, a little soft gold light inside, seen from the front, one purple ring eye on the glass. It hugs itself.'),
    robot('enemy-ark-croquet', 'medium', 'Croquet Ball: a round wooden ball robot with one wide mustard stripe, a few dents and one purple ring eye in the middle. The code spins it, so light it evenly.'),
    robot('enemy-ark-piano', 'large', 'Grand Piano: a flying grand piano robot seen from above, keys along the front edge at the BOTTOM like a wide grin, dark plum wood, gold trim, three stubby legs tucked in, one big purple ring eye on the lid.'),
    robot('enemy-ark-note', 'small', 'Flat Note: a small round music-note robot, squashed a bit flat, dark plum with a gold tail, seen from the front, one purple ring eye.'),
    robot('enemy-ark-pram', 'medium', 'Pram Tank body: a big old pram seen from above, facing DOWN, four odd wheels, a frilly teal edge, one purple ring eye on the front. The middle is flat and plain: the cannon is a separate picture on top.'),
    img('enemy-ark-pram-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Pram Tank gun: a round frilly bonnet seen from straight above with one short fat cannon pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x8a5a9a }),
    robot('enemy-ark-biscuit', 'medium', 'Flying Biscuit: a round golden biscuit robot with a bite taken out of it, chocolate chips, two tiny wings, seen from the front, one purple ring eye. Cheerful.'),
    robot('boss-ark-candela', 'boss',
      'Countess Candela in her Grand Dress: the same robot as her portrait, seen from the front and a bit above, floating. A pleated lampshade hat, cream porcelain face-plate, one warm gold ring eye and a brass monocle, a high coral collar, and an ENORMOUS round ball gown made of chandeliers, curtains and unlit lanterns that fills most of the picture. Grand and theatrical, never scary. Leave an empty round bracket on each side of the dress at hip height: the two light jars are separate pictures.'),
    robot('boss-ark-candela-attack', 'boss', 'Countess Candela, showing off: the same picture edited on the same canvas. Arms thrown wide, every lantern on the dress blazing warm gold, curtains billowing.'),
    robot('boss-ark-candela-damaged', 'boss', 'Countess Candela, coming undone: the same picture edited on the same canvas. Lampshade tipped back, half the lanterns out, seams popping, and through a gap in the middle of the dress a tiny warm round glow. Surprised and a bit embarrassed, never hurt.'),
    robot('boss-ark-dot', 'boss', 'Dot on her own, very small in the middle of the canvas (she takes up about a third of it): the same little night-light as her portrait, a round cream glass dome on a wooden plug base, seen from the front, floating, dim, eyes wide, holding the edge of a much too big coral collar round her like a blanket. Small and brave, never sad enough to upset a young child.'),
    bossPart('bosspart-ark-dress-jar', 116, 'A great big round light jar from the Countess\'s dress: thick glass, a brass lid with a hook on top, a bright gold light inside, seen from the front. Weak point, so it must look shootable.', 0xffc46b),
    bossPart('bosspart-ark-fan', 108, 'The Countess\'s folding fan, opened wide, coral and gold, its brass handle at the top, the fan spreading DOWN, seen from the front.', 0xe46a53),
    bossPart('bosspart-ark-jar', 64, 'A falling jar: a small round glass jar with a blinking red light inside. Evenly lit (the code spins it).', 0x9ab8c8),
    bossPart('bosspart-ark-lamp', 104, 'A little old bedside lamp, UNLIT, hanging in the air on a thin wire, seen from the front: a round shade with a moon cut out of it. Dark, with one tiny glint.', 0x5a5a72),
    img('bosspart-ark-lamp-stub', 'bosses', 512, [104, 104], 'top-down-down',
      'The same little bedside lamp, LIT: edited on the same canvas, so the two line up exactly. The shade glows warm gold and the moon shines. Keep the glow INSIDE the lamp.',
      { shape: 'circle', color: 0xffd27a }, { big: true }),
  ]),
  ...section(3, 'Lantern Ark ground targets (things on the ground to blow up)', groundArt('ark', LA, {
    heap: ['lamp-heap', 'Lamp Heap: a wobbly pile of old lamps, shades and bulbs. No eye: it is just a pile.'],
    turret: [
      'candle-cannon',
      'Candle Cannon body: a round brass candle dish with a curly handle, one ring eye on its front edge (the bottom).',
      'Candle Cannon gun: a small round wax dome with one short fat candle for a barrel.',
    ],
    base: ['dolls-house', "Doll's House: a big square doll's house with the roof on, shutters that open at the front (the bottom), four tiny dark windows, and one big ring eye on the roof. No words."],
  })),
  ...section(3, 'The Lantern Ark: songs', [
    music('ark', 'The Lantern Ark\'s main song: creeping through somebody\'s very nice house.'),
    music('night-run', 'The Night Run: quick, quiet steps and one little lamp.'),
    music('old-gang', 'The Old Gang: a big band in a ballroom. Six old friends who want a rematch.'),
    music('candela', 'Countess Candela\'s boss song: the grandest waltz in the galaxy, with the Night-Light song hidden in the middle.'),
    music('night-light', 'The Night-Light song: a slow, simple lullaby. The gentlest tune in the game.'),
    music('tea-party', 'The Magpies\' Tea Party: clinking cups and somebody slurping.'),
  ]),
];
