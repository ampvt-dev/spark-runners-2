/**
 * ASSETS: Cloudtop Isles' pictures and songs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md. Until the real art arrives, the
 * game draws placeholders by code, so nothing is blocked.
 */
import { bossPart, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { WORLD_ACCENT } from '../../palette';
import { groundArt } from '../groundArt';

const CT = WORLD_ACCENT.cloudtop;

export const CLOUDTOP_ASSETS = [
  ...section(3, 'Cloudtop Isles: the places', [
    farLayer('bg-cloudtop-isles-far',
      'A moonlit sea of soft blue-gray clouds seen from straight above, with a few small round grassy islands floating on it, kept near the left and right edges. A rope bridge or two. The middle is plain, calm cloud.', 0x4a628c),
    farLayer('bg-cloudtop-post-far',
      'The roof of a huge sorting office in the clouds, seen from straight above: long slate-blue tiles in neat rows, mail chutes and pigeonholes along the left and right edges, a few loose envelopes. The middle 60% plain and even.', 0x47557a),
    farLayer('bg-cloudtop-row-far',
      'Dark, deep-blue sky with heavy rain clouds seen from straight above, and the black water of a sky-lake between them. Small wooden jetties poke in from the edges. Very calm and dark in the middle.', 0x2b3a5e),
    farLayer('bg-cloudtop-tower-far',
      'Looking straight down past a very tall stone tower: pale stone blocks with moss running down both outer edges, and between them, far below, tiny clouds and tiny stars in deep blue. The middle plain.', 0x3a4872),
    farLayer('bg-cloudtop-nine-far',
      'The softest cloud in the world seen from straight above: big puffy quilt squares of pale lavender-blue cloud, stitched together like a duvet, with faint little moons printed on it. Cosy, pale but not white (white shots must show).', 0x7a86b4),
    edgeLayer('bg-cloudtop-mid',
      'Puffy cloud banks with flat comic shading leaning in from the left and right, a few with a tuft of grass or a bit of rope fence on top. Dusky blue and lavender. The middle 60% completely empty.', 0x5c6f9c),
    prop('cloudtop', 'island', 'A tiny round floating island with one tree and a deck chair, seen from above.', CT),
    prop('cloudtop', 'windmill', 'A little wooden windmill with cloth sails, seen from above and a bit in front.', CT),
    prop('cloudtop', 'mailbox', 'A round-topped red mailbox on a post, stuffed with letters, seen from above and a bit in front. No writing.', CT),
    prop('cloudtop', 'washing-line', 'A washing line between two poles with a very long stripy sock, a shirt and robot underpants on it, seen from above.', CT),
    prop('cloudtop', 'cloud-bank', 'A small puffy cloud with flat comic shading, seen from above.', CT),
    prop('cloudtop', 'parcels', 'A wobbly pile of brown paper parcels tied with string, seen from above. No writing.', CT),
    prop('cloudtop', 'rowboat', 'A small wooden rowboat floating on a cloud, two oars and a lunch box in it, seen from above.', CT),
    prop('cloudtop', 'bell', 'A big brass harbor bell on a wooden frame, seen from above and a bit in front.', CT),
    prop('cloudtop', 'flag', 'A tall flagpole with a long ragged pennant blowing sideways, seen from above.', CT),
    prop('cloudtop', 'pillow', 'A giant plump pillow with a tassel on each corner, seen from above.', CT),
    prop('cloudtop', 'fence', 'A short white wooden fence for sheep to jump over, seen from above.', CT),
    prop('cloudtop', 'alarm-clock', 'A fat round alarm clock with two bells on top, fast asleep (closed eyes drawn on its face, no numbers), seen from above.', CT),
  ]),
  ...section(3, 'Cloudtop Isles: the robots', [
    img('ground-cloudtop-lantern', 'ground', 512, [96, 96], 'top-down',
      'Little Lighthouse, UNLIT: a small red-and-white striped lighthouse on a round rock, seen from above and a bit in front, its round glass lamp room dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye.',
      { shape: 'circle', color: 0x4a4a5a }),
    img('ground-cloudtop-lantern-lit', 'ground', 512, [96, 96], 'top-down',
      'Little Lighthouse, LIT: the same lighthouse edited on the same canvas, so the two line up exactly. The lamp room now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it.',
      { shape: 'circle', color: 0xffd27a }),
    robot('enemy-cloudtop-kite', 'small', 'Stunt Kite: a diamond-shaped kite robot seen from above, pointed end DOWN, teal and cream cloth over a gunmetal frame, one purple ring eye in the middle, a short bow-tied tail trailing UP behind it.'),
    robot('enemy-cloudtop-gull', 'small', 'Chip Gull: a robot seagull diving straight DOWN, seen from above, wings swept back, gray and white metal feathers, a big yellow beak, one purple ring eye, very greedy look.'),
    robot('enemy-cloudtop-brolly', 'medium', 'Brolly Bot: a small polite gunmetal robot in a bowler hat hanging under a big open plum umbrella, seen from the front and a bit above, one purple ring eye.'),
    robot('enemy-cloudtop-grump', 'medium', 'Grump Cloud: a round, puffy dark-gray cloud with a brass rim and rivets, frowning eyebrows, one purple ring eye and a few metal raindrops hanging under it. Grumpy, not angry.'),
    robot('enemy-cloudtop-whirligig', 'medium', 'Whirligig: a round robot with six paddle blades like a toy windmill seen from straight above, coral and cream blades, one purple ring eye in the hub. The code spins it, so light it evenly.'),
    robot('enemy-cloudtop-blimp', 'large', 'Captain Puff: a fat, proud airship robot seen from above, nose DOWN, patched lavender balloon, brass nose cap, four little fins, a tiny captain\'s hat, one big purple ring eye. A patch on the side is about to come off.'),
    robot('enemy-cloudtop-cart', 'medium', 'Mail Cart body: a wheeled mail cart seen from above, facing DOWN, red with brass corners, letters poking out of the sides, one purple ring eye on the front edge. The middle is flat and plain: the gun is a separate picture on top.'),
    img('enemy-cloudtop-cart-turret', 'enemies', 256, [48, 48], 'top-down-round',
      'Mail Cart gun: a round rubber-stamp machine seen from above with one short barrel pointing DOWN. The code spins it to aim, so make it round and evenly lit.',
      { shape: 'robot', color: 0x8a5a9a }),
    robot('enemy-cloudtop-sheep', 'medium', 'Counting Sheep: a round, fluffy robot sheep seen from the front and a bit above, cream wool made of cotton-wool puffs, gunmetal face and four stubby legs, one sleepy half-closed purple ring eye, a little nightcap.'),
    robot('miniboss-cloudtop-pelican', 'mini', 'Postmaster Pelican: a big fat robot pelican flying toward you, seen from above and a bit in front, facing DOWN. Cream and gray metal, a postman\'s cap, a huge orange beak pouch bulging with letters, stubby wings with an empty round socket on each (the propellers are separate pictures), one big purple ring eye, very busy and important.'),
    robot('boss-cloudtop-baron-weathervane', 'boss',
      'Baron Weathervane: a giant golden rooster weathervane robot seen from the front and a bit above, chest puffed out, polished gold plates with a plum waistcoat, a tall red comb like a crown, a curled tail of metal feathers, one big haughty purple ring eye, standing on a round brass swivel. Leave empty brackets on both sides at chest height: the fans are separate pictures. No letters anywhere.'),
    robot('boss-cloudtop-baron-weathervane-attack', 'boss', 'Baron Weathervane, crowing: the same picture edited on the same canvas. Beak wide open, wings spread, tail feathers fanned out, eye blazing. Grand and silly.'),
    robot('boss-cloudtop-baron-weathervane-damaged', 'boss', 'Baron Weathervane, dizzy: the crowing picture edited on the same canvas. Comb bent, waistcoat popped open, feathers sticking out all over, eye a dizzy swirl. Funny, not sad.'),
    img('boss-cloudtop-baron-weathervane-vane', 'bosses', 1024, [580, 580], 'top-down-round',
      'The Baron\'s WEATHERVANE: four long golden arrow arms in a cross seen straight on, each tip a different simple shape (a moon, a star, a sun, a cloud: NO letters), see-through everywhere else. The middle 420 units are covered by the Baron, so keep the shapes right out at the ends. The code turns it, so make it perfectly round and evenly lit.',
      { shape: 'ring', color: 0xd9a63a }, { big: true }),
    bossPart('bosspart-cloudtop-pelican-propeller', 92, 'The Pelican\'s propeller: a round brass engine with three gray blades and a red light in the hub, seen from the front. Weak point, so it must look shootable.', 0x9aa4b4),
    bossPart('bosspart-cloudtop-pelican-beak', 112, 'The Pelican\'s beak, snapping: a big orange pelican beak seen from above, pointing DOWN, slightly open, one letter stuck in it. The spring that shoots it out hooks onto the top.', 0xe89a3c),
    bossPart('bosspart-cloudtop-parcel', 64, 'A parcel: a square-ish brown paper parcel with string and a blinking red light, corners rounded. Evenly lit (the code spins it). No writing.', 0xb98a5a),
    bossPart('bosspart-cloudtop-baron-fan', 108, 'The Baron\'s fan: a big round brass fan in a wire cage with a red light in the middle, seen from the front. Weak point, so it must look shootable.', 0xc9913f),
    bossPart('bosspart-cloudtop-baron-arrow', 104, 'The Baron\'s arrow: a fat golden weathervane arrowhead pointing DOWN, a ring on top where the chain hooks on.', 0xe0b040),
    bossPart('bosspart-cloudtop-golden-egg', 64, 'A golden egg: a fat shiny golden egg with a little fuse and a blinking light. Evenly lit (the code spins it).', 0xe8bb34),
  ]),
  ...section(3, 'Cloudtop Isles ground targets (things on the ground to blow up)', groundArt('cloudtop', CT, {
    heap: ['lost-mail', 'Lost Mail: a burst mail sack with letters, parcels and a tuba spilling out of it. No eye: it is just lost. No writing.'],
    turret: [
      'foghorn',
      'Foghorn body: a round stone platform with four fat bolts and a bit of moss, one ring eye on its front edge (the bottom).',
      'Foghorn gun: a small round brass dome with one short fat horn for a barrel.',
    ],
    base: ['bell-tower', 'Bell Tower: a square little stone fort with a brass bell on its roof, shutters that open at the front (the bottom), a tiny tattered blue flag, and one big ring eye on the bell.'],
  })),
  ...section(3, 'Cloudtop Isles: songs', [
    music('cloudtop', 'Cloudtop Isles\' main song: a fiddle and a flute, big and breezy, for dancing on a rope bridge.'),
    music('special-delivery', 'The pelican chase: a tinkly old piano running for its life, with a knock-knock-knock.'),
    music('lighthouse', 'Lighthouse Row: a slow sea waltz that goes one long, two short, like the light.'),
    music('baron', 'Baron Weathervane\'s boss song: a posh harpsichord and a brass cock-a-doodle-DOO.'),
    music('lullaby', 'Cloud Nine: a lullaby for sheep.'),
  ]),
];
