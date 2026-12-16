/**
 * ASSETS: Carnival Comet's pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const CC = WORLD_ACCENT.carnival;

export const CARNIVAL_ASSETS = [
  ...section(3, 'Carnival Comet: the places', [
    farLayer('bg-carnival-midway-far',
      'The midway of a funfair at night, seen from straight above: wide planks painted in faded plum and teal diamonds, a worn path down the middle, a few trodden streamers toward the edges, patches of pale comet ice showing through. The middle plain and calm. No bright lights: the game adds them.', 0x3a2f4c),
    farLayer('bg-carnival-parade-far',
      'A parade street at night, seen from straight above: smooth dark blue paving with big faded painted stars in a row down both sides, confetti swept into the gutters. The middle 60% plain, even and dark enough for pink bullets to show.', 0x2c3050),
    farLayer('bg-carnival-derby-far',
      'A bumper-car floor seen from straight above: shiny dark teal metal sheets with a soft checker pattern, long curvy black tyre marks, a yellow-and-black painted rail along each edge. Calm middle.', 0x24444a),
    farLayer('bg-carnival-bigtop-far',
      'The inside floor of a circus tent seen from straight above: soft dark-amber sawdust with raked lines, a faint painted ring running off both edges, red-and-cream tent cloth folded along the outer edges. The middle plain.', 0x5a4030),
    farLayer('bg-carnival-mirrors-far',
      'The floor of a hall of mirrors seen from straight above: big diamond tiles of pale silver-blue glass, each a slightly different shade, thin brass lines between them, soft smeary reflections. Cool, dreamy and not too bright, so white shots still show.', 0x6a7a9c),
    edgeLayer('bg-carnival-mid',
      'Striped tent edges and strings of triangle bunting leaning in from the left and right, a few dark (unlit) light bulbs on wires. Dusky plum, teal and cream. The middle 60% completely empty.', 0x5a3a5c),
    prop('carnival', 'tent', 'A little round striped tent, plum and cream, with a flag on top, seen from above.', CC),
    prop('carnival', 'bulb-sign', 'A big arrow-shaped fairground sign edged with round bulbs, half of them missing, seen from above and a bit in front. No writing. (The game makes it glow.)', CC),
    prop('carnival', 'candy-floss', 'A candy-floss cart with a giant swirl of pale blue floss on a stick, seen from above. Blue, not pink.', CC),
    prop('carnival', 'teacups', 'Three empty teacup-ride cups on a round saucer platform, seen from above.', CC),
    prop('carnival', 'ticket-roll', 'A giant roll of paper tickets that has come undone, seen from above. No writing.', CC),
    prop('carnival', 'float', 'A parade float shaped like a sleepy crescent moon on wheels, seen from above.', CC),
    prop('carnival', 'drum', 'A huge marching drum with gold zigzags and two sticks lying on it, seen from above.', CC),
    prop('carnival', 'bumper-wall', 'A stack of striped yellow-and-black rubber bumpers, seen from above.', CC),
    prop('carnival', 'tyres', 'A wobbly pile of old tyres painted in bright colors, seen from above.', CC),
    prop('carnival', 'cannon', 'A circus cannon painted with stars, a cushion in front of it, seen from above.', CC),
    prop('carnival', 'ball', 'A giant circus ball, half teal and half cream with a gold star, seen from above.', CC),
    prop('carnival', 'mirror', 'A tall wonky funhouse mirror in a curly brass frame, seen from above and a bit in front, its silver glass bent into waves with a soft shine. It must look like you could fly right in.', CC),
  ]),
  ...section(3, 'Carnival Comet: Twinkle', [
    img('star-twinkle', 'pickups', 512, [84, 84], 'front',
      'Twinkle, the littlest star: a small, round-pointed, chubby five-point star with a soft gold glow INSIDE her edges, two big happy eyes, rosy orange cheeks and a tiny paper party hat. She leads the parade, so she looks proud. Not a robot: no ring eye.',
      { shape: 'diamond', color: 0xffe38a }),
    img('star-twinkle-asleep', 'pickups', 512, [84, 84], 'front',
      'Twinkle, asleep: the same picture edited on the same canvas, so the two line up exactly. Eyes closed, little smile, hat slipped over one eye, her glow turned down to a dusky blue-gold.',
      { shape: 'diamond', color: 0x8a93c0 }),
  ]),
  ...section(3, 'Carnival Comet: the robots', [
    img('ground-carnival-lantern', 'ground', 512, [96, 96], 'top-down',
      'Big Bulb, UNLIT: one giant fairground light bulb lying in a brass socket on a round wooden base, seen from above, its glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-carnival-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Big Bulb, LIT: the same bulb edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A with a bright squiggle of wire inside. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-carnival-balloon', 'small', 'Balloon Bot: a round, shiny teal balloon seen from the front and a bit above, with one purple ring eye and a tiny gunmetal box of a body dangling on a short string. Cheeky.'),
    robot('enemy-carnival-dart', 'small', 'Dart Bot: a fat fairground dart seen from above, steel point facing DOWN, three stubby striped feather-fins at the top, one purple ring eye on its middle.'),
    robot('enemy-carnival-bumper', 'medium', 'Bumper Car: a round little fairground bumper car seen from above, facing DOWN, a thick black rubber ring all the way round it (this must read clearly: it bounces), yellow body with a star on the hood, a pole with a spark on top at the back, one purple ring eye as its headlight.'),
    robot('enemy-carnival-pony', 'medium', 'Merry Pony: a merry-go-round horse robot seen from the front and a bit above, on a short twisty brass pole, cream with a plum saddle and a gold mane, one purple ring eye, very pleased with itself.'),
    robot('enemy-carnival-juggler', 'medium', 'Juggler: a round gunmetal robot on one wheel with four thin arms, seen from above and a bit in front, five small colored balls (teal, gold, cream: NOT pink) in an arc over its head, one purple ring eye.'),
    robot('enemy-carnival-teacup', 'medium', 'Teacup: a giant teacup from a teacup ride seen from straight above, teal with a gold rim and a handle, a dizzy purple ring eye where the tea should be. The code spins it, so light it evenly.'),
    robot('enemy-carnival-strongbot', 'large', 'Mighty Boris: a big barrel-chested circus strongman robot seen from above and a bit in front, a curly moustache made of springs, a leopard-spot belt, holding up a bar with two big round "weights" that are secretly balloons (a tiny knot on each). One big purple ring eye.'),
    robot('enemy-carnival-hotdog', 'medium', 'Hot Dog Cart body: a wheeled hot dog cart seen from above, facing DOWN, a striped awning folded back, one purple ring eye on the front edge. The middle is flat and plain: the gun is a separate picture on top.'),
    img('enemy-carnival-hotdog-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Hot Dog Cart gun: a round yellow mustard bottle seen from above, its nozzle pointing DOWN. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0xe0b030 }),
    robot('enemy-carnival-wobbly', 'medium', 'Wobbly: a robot that has gone wavy from looking in funhouse mirrors: tall, thin in the middle and wide at both ends like a squeezed tube, silvery-blue, one stretched purple ring eye and a wobbly smile. Seen from the front.'),
    robot('miniboss-carnival-big-wheely', 'mini', 'Big Wheely\'s face: the round hub of a Ferris wheel seen straight on, only the hub (about 160 units across in the middle of the canvas), brass rim with dark empty bulb sockets, one large cross purple ring eye with heavy eyebrow plates and a gritted grille mouth. The wheel behind it and the cabins are separate pictures.', 'front'),
    img('miniboss-carnival-big-wheely-wheel', 'bosses', 1024, [400, 400], 'top-down-round',
      'Big Wheely\'s WHEEL: the rim and eight spokes of a Ferris wheel seen straight on, plum-and-gold painted steel with round bulbs (half of them missing) along the rim. Empty and see-through between the spokes. The middle 150 units are covered by his face. The code turns it slowly, so make it perfectly round and evenly lit.',
      { shape: 'ring', color: 0x8a5a9a }, { big: true }),
    robot('boss-carnival-razzle-dazzle', 'boss',
      'Razzle Dazzle, SHUT: a giant jack-in-the-box seen from above and a bit in front, facing DOWN the screen. A square wooden box painted plum and gold with big stars, a crank handle on the right side, the lid shut tight, and one big purple ring eye peeking out through a star-shaped hole in the front. Leave two plain brass hinges low on either side of the front: the latches are separate pictures. A fun present, never creepy. He is NOT a clown: no clown face, no clown paint.'),
    robot('boss-carnival-razzle-dazzle-attack', 'boss', 'Razzle Dazzle, OUT: the same box edited on the same canvas, the lid thrown open and a happy showman robot on a fat coil spring popping out of it: gunmetal head with one big purple ring eye, a tall gold top hat with a bulb on it, a huge bow tie, white-gloved hands spread wide. Still inside the same outline as far as possible. Not a clown.'),
    robot('boss-carnival-razzle-dazzle-damaged', 'boss', 'Razzle Dazzle, worn out: the open picture edited on the same canvas. The spring is stretched and floppy, the top hat squashed like an accordion, the bow tie undone, stars peeling off the box, the crank bent. Funny, not sad.'),
    bossPart('bosspart-carnival-cabin', 80, 'Big Wheely\'s cabin: one round Ferris wheel cabin seen straight on, teal with a gold roof and a little window with a red light in it. It is a weak point, so it must look shootable. It hangs upright and does not turn.', 0x3a8a8a),
    bossPart('bosspart-carnival-balloon-bomb', 64, 'A party balloon bomb: a round dark-blue balloon with gold stripes, a knot on top and a blinking light at the bottom. Round and evenly lit (the code spins it). Not pink.', 0x3c4f9a),
    bossPart('bosspart-carnival-razzle-latch', 88, 'Razzle Dazzle\'s latch: a chunky brass toggle latch with a red jewel in the middle, seen from the front. Weak point, so it must look shootable: bright rim, a little red light.', 0xe0a63a),
    bossPart('bosspart-carnival-razzle-glove', 104, 'Razzle Dazzle\'s boxing glove: a big round red leather boxing glove punching DOWN, a ring on top where the spring hooks on, a gold star on the back.', 0xc8504a),
    bossPart('bosspart-carnival-razzle-ball', 68, 'A juggling ball: a fat round ball, half teal and half cream with a gold band, a few scuffs. Round and evenly lit. Not pink.', 0x3aa0a0),
  ]),
  ...section(3, 'Carnival Comet ground targets (things on the ground to blow up)', groundArt('carnival', CC, {
    heap: ['prize-heap', 'Prize Heap: a shiny heap of unwon prizes (tin robots, a rubber duck, a coconut, a goldfish bowl with a toy fish), with bright glints so it looks worth blasting. No eye: it is just junk.'],
    turret: [
      'popgun',
      'Popgun Stall body: a round striped stall counter with four fat bolts, one ring eye on its front edge (the bottom).',
      'Popgun Stall gun: a small round wooden dome with one short fat barrel and a cork in the end of it.',
    ],
    base: ['ticket-fort', 'Ticket Fort: a ticket booth turned into a little fort, striped roof, a ticket slot at the front (the bottom) that spits shots, a tiny tattered gold flag, and one big ring eye on the roof.'],
  })),
  ...section(3, 'Carnival Comet: songs', [
    music('carnival', 'Carnival Comet\'s main song: a fairground organ, oom-pah, bouncy and a bit too fast.'),
    music('parade', 'The Star Parade: a proud, happy marching band.'),
    music('razzle', 'Razzle Dazzle\'s boss song: a wind-up toy tune that keeps going faster, with a big POP in it.'),
    music('mirrors', 'The Hall of Mirrors: a dreamy tune that sounds the same forwards and backwards.'),
  ]),
];
