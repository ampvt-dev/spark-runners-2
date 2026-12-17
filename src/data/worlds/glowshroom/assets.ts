/**
 * ASSETS: Glowshroom Bog's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const GS = WORLD_ACCENT.glowshroom;

export const GLOWSHROOM_ASSETS = [
  ...section(2, 'Glowshroom Bog: the places', [
    farLayer('bg-glowshroom-lane-far',
      'Glowshroom Bog at night, seen from straight above: dark teal-brown mud and moss, a winding plank path down the middle kept plain and dark, little puddles with a moon glint, clusters of tiny unlit mushrooms toward the edges. Calm and cosy, never creepy. No glows: the game adds the light.', 0x2f4a44),
    farLayer('bg-glowshroom-water-far',
      'The Bog\'s deep water at night, seen from straight above: still dark green-blue water with slow ripples, a few drowned leaves and duckweed patches near the edges, the middle plain. No glows.', 0x1f4a50),
    farLayer('bg-glowshroom-disco-far',
      'A secret dance floor seen from straight above: a checkerboard of flat mushroom-cap tiles in deep plum, teal and moss, worn smooth by dancing, plain enough to see robots over. No glows, no writing.', 0x3a3056),
    edgeLayer('bg-glowshroom-mid',
      'Twisty swamp roots, reeds and big leaves leaning in from the left and right edges, dark blue-green with a thin moonlit rim. The middle 60% completely empty.', 0x2a5a48),
    prop('glowshroom', 'toadstools', 'A clump of three giant toadstools seen from above: spotted caps in coral, plum and cream, unlit.', GS),
    prop('glowshroom', 'fern', 'A big curly fern seen from above, deep green with one snail on a leaf.', GS),
    prop('glowshroom', 'log', 'A mossy fallen log with a row of tiny mushrooms on it, seen from above.', GS),
    prop('glowshroom', 'snail', 'A very large sleepy snail with a little lamp on its shell (switched off), seen from above.', GS),
    prop('glowshroom', 'signpost', 'A crooked wooden signpost with three blank arrows pointing different ways, seen from above and a bit in front. No writing.', GS),
    prop('glowshroom', 'paper-lamp', 'Two round paper lamps on a bent pole, switched off, with little moth shapes cut out of the paper. Seen from above.', GS),
    prop('glowshroom', 'banner', 'A parade banner strung between two sticks, with a simple moth picture on it, a bit tangled. Seen from above. No writing.', GS),
    prop('glowshroom', 'reeds', 'A clump of tall reeds and bulrushes growing out of dark water, seen from above.', GS),
    prop('glowshroom', 'lily', 'Four lily pads of different sizes on dark water, one with a closed flower, seen from above.', GS),
    prop('glowshroom', 'boot', 'One lost rubber boot floating in the bog, with a tiny frog looking out of it. Seen from above.', GS),
    prop('glowshroom', 'throne', 'A silly home-made throne on a lily pad: a kitchen chair with a gold paper crown and a cushion, seen from above.', GS),
    prop('glowshroom', 'disco-ball', 'A home-made disco ball: a round stone covered in bits of broken mirror, on a string, seen from above. No glow.', GS),
    prop('glowshroom', 'speaker-shroom', 'Two fat mushrooms with speaker cones in their caps, seen from above.', GS),
  ]),
  ...section(2, 'Glowshroom Bog: the robots', [
    img('ground-glowshroom-lantern', 'ground', 512, [96, 96], 'top-down',
      'Glowshroom, SWITCHED OFF: one big round mushroom seen from above, growing out of the mud, its cap dark slate blue with paler spots and one tiny moonlit glint. A friendly thing to light up, not a robot: no ring eye. No pink.',
      { shape: 'circle', color: 0x3a5a6a }),
    img('ground-glowshroom-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Glowshroom, GLOWING: the same mushroom edited on the same canvas, so the two line up exactly. The cap is now bright glow-bug green #8FE36B with warm yellow spots. Keep the glow INSIDE the cap: the game adds the light around it.',
      { shape: 'circle', color: 0x8fe36b }),
    robot('enemy-glowshroom-midge', 'small', 'Midge: a tiny round gunmetal flying robot with four whirring see-through wings, seen from above, facing DOWN. A little needle nose, one purple ring eye. Cute and annoying.'),
    robot('enemy-glowshroom-moth', 'small', 'Moth Drone: a fuzzy robot moth seen from above, flying DOWN. Big soft patterned wings in dusty lilac and cream with eye spots, feathery antennae, a small gunmetal body, one big purple ring eye gazing lovingly. Sweet, not scary.'),
    robot('enemy-glowshroom-dragonfly', 'small', 'Dragonfly: a long thin gunmetal robot dragonfly seen from above, flying DOWN. Four narrow teal glass wings, a jointed tail, twin barrels under its chin, one purple ring eye.'),
    robot('enemy-glowshroom-puffcap', 'medium', 'Puffcap: a round robot mushroom puffed up with air like a balloon, seen from above, facing DOWN. Cream and plum cap with bolted seams and little valves round the rim, cheeks full, one purple ring eye. It looks ready to pop.'),
    robot('enemy-glowshroom-bigcap', 'large', 'Big Cap: a huge heavy toadstool robot seen from above, facing DOWN. A wide spotted gunmetal-and-coral cap like an umbrella, three small round hatches round the rim, one big purple ring eye under the front edge.'),
    robot('enemy-glowshroom-skimmer', 'medium', 'Skimmer: a pond-skater robot seen from above, facing DOWN. A slim gunmetal body, six long thin bent legs with little floats on the ends, one purple ring eye.'),
    robot('enemy-glowshroom-croaker', 'medium', 'Croaker body: a squat robot frog sitting on a lily pad, seen from above, facing DOWN. Gunmetal-green plates, two round eye bumps and one purple ring eye. Its back is flat and plain in the middle: the gun is a separate picture on top.'),
    img('enemy-glowshroom-croaker-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Croaker\'s gun: a small round gunmetal dome with one fat stubby barrel pointing DOWN, like a tongue poking out. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x7a9a6a }),
    robot('miniboss-glowshroom-mothilda', 'mini', 'Mothilda: a gigantic, gentle robot moth seen from above, facing DOWN. Enormous velvety wings in plum, gold and cream with two big sleepy eye patterns, a fluffy collar, curled antennae with little brass bells, one large purple ring eye. Grand and a bit shy.'),
    robot('boss-glowshroom-king-croak', 'boss',
      'King Croak: a giant robot frog seen from above and a bit in front, facing DOWN the screen. Big gunmetal-green plates, webbed feet spread wide, a wonky gold paper crown, two round eye bumps and one big purple ring eye between them, a wide shut mouth. His belly is a huge round GLASS JAR full of glowing green glow-bugs (and one sleepy star), with a brass lid rim. Leave two plain brass loops low on either side of the jar: the buckles are separate pictures.'),
    robot('boss-glowshroom-king-croak-attack', 'boss', 'King Croak, mouth OPEN: the same picture edited on the same canvas. Mouth wide open, the jar\'s lid loose and tipping, glow-bugs crowding to the top, crown slipping.'),
    robot('boss-glowshroom-king-croak-damaged', 'boss', 'King Croak, fed up: the same picture edited on the same canvas. The jar cracked with glow-bugs escaping, dents and a loose spring, the crown over one eye, dizzy. Funny, not sad.'),
    bossPart('bosspart-glowshroom-croak-buckle', 88, 'King Croak\'s buckle: a chunky brass belt buckle on a short leather strap, holding his jar shut. Weak point, so it must look shootable: bright rim, a little red light.', 0xe0a63a),
    bossPart('bosspart-glowshroom-croak-tongue', 104, 'The end of King Croak\'s tongue: a round, sticky coral-red rubber pad with a metal rim and a ring on top for the chain. Silly. Not pink.', 0xd8553f),
    bossPart('bosspart-glowshroom-croak-tadpole', 64, 'A tadpole pod: a round dark-green metal ball with a tiny wiggly tail, one cross little eye and a blinking light. Round and evenly lit (the code spins it). Not pink.', 0x4f7a3a),
  ]),
  ...section(2, 'Glowshroom Bog ground targets (things on the ground to blow up)', groundArt('glowshroom', GS, {
    heap: ['soggy-crate', 'Soggy Crate: a half-sunk wooden crate of scrap with weeds on it, bright bits poking out that glint so it looks worth blasting. No eye: it is just junk.'],
    turret: [
      'snapper',
      'Snapper Pod body: a round robot pitcher plant bolted to a mossy stone, metal leaves spread flat round it, one ring eye on its front edge (the bottom).',
      'Snapper Pod gun: a small round green dome with one stubby barrel like a puckered mouth.',
    ],
    base: ['stump-fort', 'Stump Fort: a huge hollow tree stump turned into a robot fort, metal bands round it, a gun slit at the front (the bottom), a tiny tattered green flag and one big ring eye on top.'],
  })),
  ...section(3, 'Glowshroom Bog: songs', [
    music('bog', 'Glowshroom Bog\'s main song: marimbas and steel pans, like hopping from mushroom to mushroom.'),
    music('soggy', 'Soggy Bottom and the Croak Pond: slow, rainy and splashy, with lots of echo.'),
    music('croak', 'King Croak\'s boss song: a very grand tuba march with ribbits in it.'),
    music('disco', 'The Glow-Bug Disco: cheerful disco with a bouncing bass line.'),
  ]),
];
