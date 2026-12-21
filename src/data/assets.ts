/**
 * ASSET MANIFEST: the one list of every picture and sound in the game.
 *
 * How it works:
 *  - Every asset has a `key`. Game code asks for art by key, like 'enemy-rustfall-drone'.
 *  - The designer delivers a file at `file` (inside the /public folder).
 *    Drop it in, reload the game, and the new art shows up.
 *  - If the file isn't there yet, the game draws the `placeholder` shape instead,
 *    so the game is always playable, even with no art at all.
 *  - `npm run assets` turns this list into ASSETS.md, the file we hand to the designer.
 *
 * Sizes:
 *  - `size` is the picture size the designer delivers, in pixels.
 *  - `display` is how big it looks in the game, in game units.
 *    The game screen is 768 units wide and 1024 units tall.
 *
 * Priority says WHEN we need it:
 *   1 = M1–M2 (first playable)       2 = M3–M4 (Hangar + Rustfall complete)
 *   3 = M5 (story + galaxy map)      4 = M6 (worlds 2–6)       5 = M7 (Supernova)
 */
import { evolvedArt } from '../systems/evolution';
import { masteredSprite } from '../systems/shipLook';
import { EVOLUTIONS } from './evolutions';
import { HULLS } from './hulls';
import { NOSE_CANNONS } from './noseCannons';
import { PALETTE, WORLD_ACCENT } from './palette';
import {
  type Asset,
  type ImageAsset,
  type Maker,
  type View,
  bossPart,
  farLayer,
  img,
  music,
  prop,
  robot,
  section,
  sfx,
  STORY_FRAME,
} from './assetKit';
import { WORLD_ASSETS } from './worlds';

export type { Asset, ImageAsset, Maker, PlaceholderShape, Priority, SoundAsset, View } from './assetKit';

// ---------------------------------------------------------------------------
// Helpers: small functions so each asset fits on one or two lines.
// The ones every world uses (robot, prop, farLayer, music...) are in src/data/assetKit.ts.
// ---------------------------------------------------------------------------

const hull = (id: string, look: 1 | 2 | 3 | 4, desc: string, color: number = PALETTE.heroEnamel) =>
  img(`hull-${id}-${look}`, 'ships', 512, [96, 96], 'top-down-up', desc, { shape: 'ship', color });

/** What each of the 4 ship looks means. The ship gets a cooler look as better parts go on it. */
const LOOKS = {
  2: 'LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider.',
  3: 'LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper.',
  4: 'LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet.',
} as const;

/** All 4 looks of one hull. Every look is an edit on the same canvas and center as look 1. */
const hullLooks = (id: string, name: string, look1: string, color: number = PALETTE.heroEnamel) => [
  hull(id, 1, `${name}, LOOK 1 "Junk": ${look1}`, color),
  hull(id, 2, `${name}, ${LOOKS[2]}`, color),
  hull(id, 3, `${name}, ${LOOKS[3]}`, color),
  hull(id, 4, `${name}, ${LOOKS[4]}`, color),
];

/** Where shop icons show up, so the designer knows the sizes that matter. */
const ICON_USE = 'Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey.';

const wingbot = (id: string, desc: string) =>
  img(`wing-${id}`, 'ships', 256, [48, 48], 'top-down-up', `${desc} Also its own shop icon (about 104 units).`, {
    shape: 'ship',
    color: PALETTE.heroPatch,
  });

/**
 * A Paint Shop sticker. With the usual 10% padding, the sticker itself shows
 * 16 units wide on each wing (32 in the Hangar, and bigger on the Paint Shop's
 * buttons, so it's drawn at 128).
 */
const decal = (id: string, desc: string) =>
  img(`decal-${id}`, 'decals', 128, [20, 20], 'top-down', `${desc} Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship.`, {
    shape: 'circle',
    color: 0xffffff,
  });

/**
 * The paint guide for one hull picture (see src/game/paintLayer.ts). Optional:
 * until one arrives, the game finds the hull's amber enamel by itself.
 */
const paintGuide = (id: string, look: 1 | 2 | 3 | 4) =>
  img(`hull-${id}-${look}-paint`, 'ships', 512, [96, 96], 'top-down-up',
    `Only if hull-${id}-${look} paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed.`,
    { shape: 'ship', color: 0xff00ff }, { maker: 'code' });

/** A gun bolted onto the ship, so every weapon you buy shows. */
const mount = (id: string, display: number, desc: string) =>
  img(`mount-${id}`, 'ships', 256, [display, display], 'top-down-up', desc, { shape: 'dash', color: PALETTE.nullGunmetalLight });

const icon = (key: string, desc: string, maker: Maker = 'designer') =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', `${desc} ${ICON_USE}`, { shape: 'diamond', color: PALETTE.heroEnamel }, {
    maker,
  });

/** The Spark Station's rooms (src/data/station.ts), for the designer. */
const STATION_PICTURES: [string, string][] = [
  ['bedroom', 'A small, quiet bedroom: a little bed with a patchwork blanket, a window with the moon in it, and one EMPTY wooden shelf in the middle of the wall. The shelf matters most.'],
  ['radio', 'A radio booth: a big old teal radio with two round speakers, a microphone on a bendy arm, records on the wall.'],
  ['movies', 'A tiny movie room: a small screen with red curtains, a projector, a bowl of popcorn.'],
  ['nest', 'A nest for small flying robot buddies: a wooden perch and a big round nest of blankets and socks.'],
  ['trophies', 'A trophy room: two long shelves of mismatched cups, one made from a kettle, one from a boot.'],
  ['nook', 'A reading nook: a squashy red armchair, a lamp and wonky bookshelves.'],
  ['paint', 'A paint shop: pots of paint on a bench, splats of color on the wall, a ladder.'],
  ['snacks', 'A snack bar run by a robot: a wooden counter, three stools, a big soup pot, exactly one spoon hanging on a hook.'],
  ['workshop', 'A workshop: a workbench with a pair of amber ship wings on it, tools hanging on the wall.'],
  ['door', 'The front door of a space station: a round airlock door with a porthole showing stars, a doormat, a coat hook with a tiny raincoat.'],
];

const illustration = (key: string, desc: string, color: number) =>
  img(key, 'backgrounds', [1024, 1536], 'full-screen', 'illustration', desc, { shape: 'rect', color }, {
    transparent: false,
  });

/** The story scene really shows portraits at 300, in a round frame (see STORY_FRAME). */
const portrait = (who: string, mood: string, desc: string) =>
  img(`portrait-${who}-${mood}`, 'portraits', 1024, [320, 320], 'three-quarter', `${desc} ${STORY_FRAME}`, {
    shape: 'circle',
    color: PALETTE.canopy,
  });

/** What makes each of the six pilots easy to tell apart (their hair, and a keepsake from Spark Runners 1). */
const PILOT_LOOKS = [
  'deep brown skin, full dark curls, an orange hair clip mended with wire.',
  'fair freckled skin, wild ginger hair with singed tips, a woolly collar and cracked goggles round the neck.',
  'warm tan skin, long brown bob with one bold pale streak, a torn collar.',
  'dark brown skin, long braids tied back with steel nuts in them, a leaf-green scarf.',
  'olive skin, black curls, strong eyebrows with a gap in one, a battered radio headset.',
  'light tan skin, long blue-black ponytail, a frayed coral headband and goggles pushed up.',
];

const pickup = (id: string, display: number, desc: string, color: number) =>
  img(`pickup-${id}`, 'pickups', 128, [display, display], 'top-down', desc, { shape: 'diamond', color });

const fx = (id: string, size: number, display: number, desc: string, view: View = 'top-down') =>
  img(`fx-${id}`, 'fx', size, [display, display], view, desc, { shape: 'circle', color: 0xffffff });

const debris = (id: string, desc: string) =>
  fx(`debris-${id}`, 128, 24, `Debris: ${desc}. Robots burst into these.`, 'top-down-round');

const hudIcon = (id: string, desc: string) =>
  img(`hud-${id}`, 'ui', 128, [36, 36], 'flat', desc, { shape: 'circle', color: 0xffffff });

const glyph = (key: string, desc: string) =>
  img(key, 'ui', 128, [48, 48], 'flat', `${desc} White symbol with a dark outline; sits on a round button.`, {
    shape: 'circle',
    color: 0xffffff,
  });

/** A Wingmate. It flies at about 44 units, and shows at 70 in the Workshop. */
const mate = (id: string, desc: string) =>
  img(`mate-${id}`, 'ships', 256, [44, 44], 'top-down-up', `${desc} Small on screen, so keep it simple, round and friendly.`, { shape: 'circle', color: PALETTE.canopy });

const slotIcon = (slot: string, desc: string) =>
  img(`slot-${slot}`, 'ui', 256, [72, 72], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroPatch });

const ui = (key: string, size: [number, number], display: ImageAsset['display'], desc: string, nineSlice?: number) =>
  img(key, 'ui', size, display, 'flat', desc, { shape: 'rect', color: PALETTE.outline }, { nineSlice });

const shot = (id: string, display: [number, number], desc: string, color: number, maker: Maker = 'code') =>
  img(`shot-${id}`, 'bullets', 128, display, id === 'rocket' ? 'top-down-up' : 'top-down-round', desc, {
    shape: id.includes('disc') ? 'circle' : 'dash',
    color,
  }, { maker });

/** A shot with a front and a back, drawn nose UP: the game turns it to face the way it flies. */
const pointedShot = (id: string, display: [number, number], desc: string, maker: Maker = 'code') =>
  img(`shot-${id}`, 'bullets', 128, display, 'top-down-up', desc, { shape: 'dash', color: PALETTE.playerShot }, { maker });

const RF = WORLD_ACCENT.rustfall;
const LANE = PALETTE.rustfallLane;

// ---------------------------------------------------------------------------
// PRIORITY 1: first playable (M1–M2). Generate these first, top to bottom.
// ---------------------------------------------------------------------------

const priority1 = [
  ...section(1, 'Player ship', [
    hull('scrapper', 1,
      'Starter hull, LOOK 1 "Junk": a clear little starfighter (tapered nose, teal canopy, two wings, engine at the bottom center) told in scrap: patches, tape, one odd-colored wing panel. No flame.'),
    fx('thruster', 256, 40,
      'Thruster flame pointing DOWN: white-cyan core, amber edge. The game flickers and stretches it behind every ship.',
      'top-down-up'),
  ]),
  ...section(1, 'Rustfall robots', [
    robot('enemy-rustfall-drone', 'small',
      'Null Drone (from your concept). The basic robot: flies down, fires single pink discs. Symmetric, angular, one ring eye.'),
    robot('enemy-rustfall-swooper', 'small',
      'Swooper. Flies in V formations and swoops in curves. Arrowhead body, point facing down.'),
    robot('enemy-rustfall-crawler', 'medium',
      'Crawler. Tank-tread ground robot riding the dunes. Body only: its gun is the separate turret below.'),
    robot('enemy-rustfall-crawler-turret', 'small',
      'Crawler turret: round dome with one short barrel pointing DOWN. The game rotates it to aim at the player.',
      'top-down-round'),
    robot('enemy-rustfall-sawbot', 'medium',
      'Sawbot. Spinning buzz-saw robot that zig-zags and fires rings of discs. Must look right at any angle.',
      'top-down-round'),
    robot('enemy-rustfall-hauler', 'large',
      'Hauler. Big, slow, armored cargo robot. Fires 3-shot spreads and drops lots of scrap.'),
  ]),
  ...section(1, 'Rustfall background', [
    farLayer('bg-rustfall-far',
      'Rustfall ground (far layer). Dark clay #794638 center lane with low detail; lighter dunes #C78458 toward the edges. Must tile top-to-bottom.',
      LANE),
    prop('rustfall', 'tires', 'Stack of 3–4 old tires.', RF),
    prop('rustfall', 'gear', 'Giant gear half-buried in sand.', RF),
    prop('rustfall', 'wreck', 'Wrecked hover-truck seen from above.', RF),
    prop('rustfall', 'tower', 'Scrap tower: piled panels and pipes.', RF),
    prop('rustfall', 'pipes', 'Tangle of rusty pipes.', RF),
    prop('rustfall', 'rock', 'Sandstone rock with rust streaks.', RF),
  ]),
  ...section(1, 'Pickups', [
    pickup('scrap', 36, 'Scrap: a bolt and a nut. The most common drop.', PALETTE.heroEnamel),
    pickup('scrap-big', 52, 'Big scrap cache: a little crate bursting with parts.', PALETTE.heroEnamel),
    pickup('power', 44, 'Weapon power-up: a glowing cyan chip with an up arrow.', PALETTE.playerShot),
    pickup('shield', 44, 'Shield refill: a small blue dome.', 0x8fd8ff),
    pickup('repair', 44, 'Armor repair: a wrench crossed over a patch plate.', PALETTE.heroPatch),
    pickup('spark-shard', 44, 'Spark shard: warm gold-white crystal with a soft glow. Fills the Spark meter.', PALETTE.supernovaGold),
  ]),
  ...section(1, 'Effects', [
    debris('bolt', 'a bolt'),
    debris('nut', 'a hex nut'),
    debris('gear', 'a small gear'),
    debris('plate', 'a bent gunmetal plate'),
    debris('spring', 'a coiled spring'),
    fx('pop', 256, 96, 'Explosion pop: chunky comic star-burst flash with a white-yellow center. No fire or smoke.'),
    fx('spark', 128, 16, 'Tiny bright spark glint, used for hits and sparks.'),
  ]),
  ...section(1, 'HUD icons', [
    hudIcon('armor', 'Armor: a riveted hull plate.'),
    hudIcon('shield', 'Shield: a blue dome.'),
    hudIcon('energy', 'Energy: a lightning bolt.'),
    hudIcon('scrap', 'Scrap: a bolt and a nut.'),
    hudIcon('spark', 'Spark meter: a gold spark.'),
    hudIcon('streak', 'Streak meter: a gold shooting star with a short tail. It fills while nothing hits you.'),
  ]),
  ...section(1, 'Touch buttons', [
    ui('ui-round-button', [256, 256], [96, 96], 'Round touch button base with a chunky rim. Symbols sit on top.'),
    ui('ui-round-button-pressed', [256, 256], [96, 96], 'The same button, pressed in (darker, rim lower).'),
    glyph('icon-btn-pause', 'Pause symbol.'),
    glyph('icon-btn-spark', 'Spark Burst symbol: a big spark.'),
    glyph('icon-move-zip-dash', 'Zip Dash (the Zipwing\'s move): a little ship, or an arrowhead, zooming sideways with two speed lines.'),
    glyph('icon-move-bubble-guard', 'Bubble Guard (the Shellback\'s move): a round soap bubble with a shiny streak and a tiny ship inside.'),
    glyph('icon-move-scrap-magnet', 'Scrap Magnet (the Magnetail\'s move): a fat horseshoe magnet, open end UP, pulling in two little bolts.'),
    glyph('icon-move-split', 'Split (the Twin Comet\'s move): two small ships side by side, flying apart, with a little pop between them.'),
    glyph('icon-move-blink', 'Blink (the Blinkfox\'s move): a dotted outline of a ship at the bottom, and the solid ship at the top, with an arrow between.'),
    glyph('icon-move-launch-bay', 'Launch Bay (the Hive Hauler\'s move): a round little bee with stubby wings and a big smile.'),
    glyph('icon-move-flare', 'Flare (the Lantern Moth\'s move): a light bulb, or a lantern, with bold rays all round it.'),
    glyph('icon-move-bonk', 'Bonk (the Rumble Rhino\'s move): a round rhino-horn bumper pointing UP, with impact stars.'),
    glyph('icon-burst-time-freeze', 'Time Freeze (a Spark Burst): an alarm clock with two bells, covered in frost, with a snowflake on its face.'),
    glyph('icon-burst-mega-beam', 'Mega Beam (a Spark Burst): one fat beam of light shooting straight UP out of a small round muzzle.'),
    glyph('icon-burst-magnet-storm', 'Magnet Storm (a Spark Burst): a three-armed whirlpool with a tiny horseshoe magnet in the middle.'),
    glyph('icon-burst-lantern-dome', 'Lantern Dome (a Spark Burst): a round paper lantern with ribs, glowing, with a tiny ship inside.'),
    glyph('icon-tailmode-back', 'Tail Gun "shoot back" mode: an arrow pointing down.'),
    glyph('icon-tailmode-sides', 'Tail Gun "shoot sides" mode: arrows pointing left and right.'),
  ]),
  ...section(1, 'Shots (code draws these; art optional)', [
    shot('player-dash', [8, 28], 'Player shot: white core, cyan #43EDFF dash, thin dark edge.', PALETTE.playerShot),
    shot('enemy-disc', [18, 18], 'Enemy shot: white-hot center, pink #FF9FBD disc, hot-pink #FF428D rim, thin dark outer ring.', PALETTE.enemyShotRim),
  ]),
  ...section(1, 'App icon', [
    img('pwa-icon', 'pwa', 1024, 'full-screen', 'flat',
      'Home-screen app icon: the hero ship and a lit lantern with a 2 on it, on night blue. NOT transparent: iOS needs a solid square. Keep it simple and bold.',
      { shape: 'ship', color: LANE }, { transparent: false, file: 'pwa/pwa-icon.png' }),
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 2: Hangar + Rustfall complete (M3–M4)
// ---------------------------------------------------------------------------

const priority2 = [
  ...section(2, 'Player hulls', [
    hull('scrapper', 2, `Starter hull. ${LOOKS[2]}`),
    hull('scrapper', 3, `Starter hull. ${LOOKS[3]}`),
    hull('scrapper', 4, `Starter hull. ${LOOKS[4]}`),
    ...hullLooks('dune-hopper', 'Dune Hopper (Rustfall shop, light and fast)', 'a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed.', 0xf2d36b),
    ...hullLooks('tin-turtle', 'Tin Turtle (Rustfall shop, slow and very tough)', 'a wide, armored shell-shaped fighter with a stubby nose and two engines, dented.', 0x5fb08a),
  ]),
  ...section(2, 'Wingbots', [
    wingbot('buzz-drone', 'Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side.'),
    wingbot('rocket-pod', 'Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side.'),
    mount('nose-scatter-pipe', 40, 'Scatter Pipe, bolted onto the ship\'s nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-bolt-driver', 40, 'Bolt Driver, bolted onto the nose: one fat barrel on a coral block (like its shop icon), a glowing cyan ring at the muzzle. Sits over the nose tip.'),
    mount('tail-back-blaster', 36, 'Back Blaster, bolted onto the back of the ship: a small round turret with a barrel pointing DOWN (backwards).'),
    shot('rocket', [14, 32], 'Rocket from the Rocket Pod, nose up (the game rotates it as it homes).', PALETTE.playerShot, 'designer'),
  ]),
  ...section(2, 'Shop icons: Rustfall items', [
    icon('icon-nose-rivet-blaster', 'Nose Cannon "Rivet Blaster": starter cannon that fires straight rivets.'),
    icon('icon-nose-scatter-pipe', 'Nose Cannon "Scatter Pipe": fans shots out in a spread.'),
    icon('icon-tail-back-blaster', 'Tail Gun "Back Blaster": shoots behind you, or out to the sides.'),
    icon('icon-shield-tin-dome', 'Shield Core "Tin Dome": starter shield, small and slow to recharge.'),
    icon('icon-shield-hubcap', 'Shield Core "Hubcap": holds more and recharges faster.'),
    icon('icon-power-battery-can', 'Power Core "Battery Can": starter core, barely enough energy.'),
    icon('icon-power-dynamo', 'Power Core "Dynamo": more energy for bigger guns. Cadet pilots start with it.'),
    icon('icon-nose-bolt-driver', 'Nose Cannon "Bolt Driver": a chunky rivet gun that fires big bolts that punch through robots.'),
    icon('icon-power-turbo-kettle', 'Power Core "Turbo Kettle": a souped-up kettle-shaped reactor with a whistle. Lots of energy.'),
  ]),
  ...section(2, 'Rustfall robots: new for M3', [
    robot('enemy-rustfall-zapper', 'small',
      'Zapper. Fast, narrow dive robot: rushes down, stops, fires a quick double zap, rushes off. Twin prongs at the front.'),
    robot('enemy-rustfall-bunker', 'medium',
      'Bunker. A squat armored pillbox dug into the sand (ground robot). Body only: it uses the Crawler turret as its gun.'),
    robot('enemy-rustfall-glint', 'small',
      'Glint Drone (SECRET). A small, shiny GOLD drone with sparkles and little fins. It never shoots, just zig-zags away. Kids must spot it instantly: the shiniest thing on screen.',
      'top-down-down', 0xffd24a),
    shot('player-pellet', [14, 14], 'Scatter Pipe pellet: small round cyan pellet with a white center.', PALETTE.playerShot),
    shot('player-bolt', [12, 40], 'Bolt Driver bolt: long, thick cyan bolt with a white core.', PALETTE.playerShot),
  ]),
  ...section(2, 'Background layers (parallax: far layers scroll slowly, near ones fast)', [
    img('bg-rustfall-mid', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      'Rustfall MIDDLE layer, transparent: dune ridges and half-buried scrap hugging both edges (outer 20% each side), the middle fully see-through. Must tile top-to-bottom. Scrolls faster than the ground.',
      { shape: 'rect', color: RF }),
    img('bg-rustfall-canyon', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      'Rustfall CANYON layer, transparent: tall layered rock walls seen from above along both edges (outer 22% each side), with scrap stuck in them. Middle fully see-through. Tiles top-to-bottom.',
      { shape: 'rect', color: 0x8a4a3a }),
    fx('cloud', 512, 420, 'Soft cloud SHADOW seen from above: a fuzzy dark blob. The game makes it see-through and drifts it over the level.'),
  ]),
  ...section(2, 'Level looks: every Rustfall level is its own place', [
    farLayer('bg-canyon-far',
      'CRAWLER CANYON ground (level 2). Deep red-brown rock floor seen from above: cracked slabs, a dry riverbed of pebbles down the middle lane, mining-cart tracks. Cooler and darker than the dunes, with purple shadows. Must tile top-to-bottom; keep the middle lane low-detail.',
      0x6e3330),
    farLayer('bg-storm-far',
      'SCRAP STORM ground (level 3). Grey-olive storm flats seen from above: wet cracked mud, dark rain puddles with light rims, scattered metal shards, tire tracks. Gloomy and cold, NOT orange. Tiles top-to-bottom; calm middle lane.',
      0x55574c),
    farLayer('bg-foundry-far',
      "SCRAPJAW'S DEN ground (level 4). The floor of a huge junk foundry: dark riveted steel plates, floor grates, yellow-black hazard stripes near the edges, and glowing orange molten-metal channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom.",
      0x2e2a33),
    img('bg-foundry-mid', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      "SCRAPJAW'S DEN middle layer, transparent: steel girders, catwalks and pipes along both edges (outer 20% each side) seen from above, middle fully see-through. Tiles top-to-bottom.",
      { shape: 'rect', color: 0x3a3440 }),
    prop('canyon', 'boulder', 'Canyon: a big red boulder with darker strata lines.', 0x8a4a3a),
    prop('canyon', 'drill', "Canyon: one of Null's mining drills, a robot rig with a big drill bit pointing down into the rock.", 0x8a4a3a),
    prop('canyon', 'minecart', 'Canyon: an old mine cart full of glowing ore, on a short piece of track.', 0x8a4a3a),
    prop('canyon', 'crystals', 'Canyon: a cluster of pale cyan crystals growing out of the rock.', 0x8a4a3a),
    prop('canyon', 'scaffold', 'Canyon: wooden-and-metal mining scaffold with a little ladder.', 0x8a4a3a),
    prop('storm', 'rod', 'Storm: a tall lightning-rod tower, with a little spark at the top.', 0x6a6e70),
    prop('storm', 'dish', 'Storm: a broken satellite dish tilted on its side.', 0x6a6e70),
    prop('storm', 'fence', 'Storm: a bent, broken chain-link fence section.', 0x6a6e70),
    prop('storm', 'heap', 'Storm: a soggy scrap heap with a puddle around it.', 0x6a6e70),
    prop('storm', 'tower', 'Storm: a wrecked radio tower lying on its side.', 0x6a6e70),
    prop('foundry', 'stack', 'Foundry: a smokestack seen from above (round opening, soot ring, a puff of grey smoke).', 0x4a4250),
    prop('foundry', 'crusher', 'Foundry: a car-crusher press with heavy jaws.', 0x4a4250),
    prop('foundry', 'conveyor', 'Foundry: a short conveyor belt carrying scrap.', 0x4a4250),
    prop('foundry', 'barrels', 'Foundry: a group of oil barrels, one glowing orange.', 0x4a4250),
    prop('foundry', 'warning', 'Foundry: a red warning beacon on a post (the game makes it blink).', 0x4a4250),
    prop('foundry', 'crane', 'Foundry: an overhead crane arm with a hook and a hanging crate.', 0x4a4250),
  ]),
  ...section(2, 'Cockpit dashboard', [
    ui('ui-cockpit', [1536, 320], [768, 160],
      'The cockpit dashboard along the bottom of the screen (see design/hud-cockpit.svg). Riveted dark console, amber trim, a raised screen housing in the middle. Leave the recessed panels plain: the game draws the bars, buttons and text on top.'),
  ]),
  ...section(2, 'Story characters (the story scenes start in M3)', [
    portrait('kestrel', 'neutral', 'Old Kestrel, five years after Spark Runners 1: gruff old junkyard owner and retired ace pilot. All-white hair and beard, a faded scar, goggles with one cracked lens, a sheepskin flight jacket covered in patches, big oily gloves.'),
    portrait('kestrel', 'happy', 'Kestrel, the same man, secretly proud (trying not to smile).'),
    portrait('kestrel', 'worried', 'Kestrel, the same man, worried.'),
    portrait('null', 'neutral', 'Emperor Null, neutral: cold, sleek robot brain with a huge ring eye. Dramatic, not scary.'),
    portrait('null', 'happy', 'Emperor Null, smug.'),
    portrait('null', 'worried', 'Emperor Null, glitching and annoyed.'),
    portrait('scrapjaw', 'neutral', "Scrapjaw, Null's boss on Rustfall: a huge junk robot that is mostly jaw. Silly-menacing, matches the boss sprite."),
  ]),
  ...section(1, 'Story characters: Spark Runners 2', [
    portrait('candela', 'neutral', 'Countess Candela: a tall, grand, theatrical robot lady like a fancy standing lamp. A pleated lampshade for a hat, cream porcelain face-plate with one warm gold ring eye and one brass monocle, a high coral collar like a stage curtain. Grand and dramatic, never scary or mean: she truly thinks she is helping.'),
    portrait('candela', 'happy', 'Countess Candela taking a bow: the same robot, lampshade tilted, one arm thrown wide, her light glowing bright.'),
    portrait('candela', 'worried', 'Countess Candela, shocked: the same robot clutching a little glass jar of light to her chest, her own light flickering.'),
    portrait('vega', 'happy', 'Vega Vroom, a racing pilot about 17: auburn hair in a ponytail, teal racing goggles pushed up, a tiny healed scratch, a scorched purple racing suit with gold stripes and one dented gunmetal shoulder guard, a huge cheeky grin. Fast, friendly, a bit of a show-off.'),
    portrait('vega', 'worried', 'Vega Vroom, the same racer: eyebrows up, eyes wide, biting her lip.'),
    portrait('dot', 'happy', 'Dot, a tiny old night-light robot: a round cream glass dome on a little wooden plug base, two small soft eyes and a tiny smile inside the glow, stubby feet. The coziest character in the game. Dark blue night behind her.'),
    portrait('dot', 'worried', 'Dot, the same night-light, dimmer, eyes wide and looking up into the dark. Small and brave, never sad enough to upset a young child.'),
  ]),
  ...section(1, 'Weak spots: the little scan icon over a robot', [
    hudIcon('weak-fire', 'Weak to fire: a small plump flame, orange with a yellow middle.'),
    hudIcon('weak-frost', 'Weak to frost: a chunky six-point snowflake, ice blue and white.'),
    hudIcon('weak-zap', 'Weak to zap: a fat lightning bolt, bright yellow.'),
  ]),
  ...section(2, 'Hangar slot icons (each sets the shape family for its category)', [
    slotIcon('hull', 'Hull slot: a simple ship silhouette.'),
    slotIcon('nose', 'Nose Cannon slot: a stubby cannon barrel pointing up.'),
    slotIcon('tail', 'Tail Gun slot: a small turret with a backward arrow.'),
    slotIcon('shield', 'Shield Core slot: a domed emitter.'),
    slotIcon('power', 'Power Core slot: a glowing reactor cylinder.'),
    slotIcon('wing-left', 'Left Wingbot slot: a little drone with a left arrow.'),
    slotIcon('wing-right', 'Right Wingbot slot: a little drone with a right arrow.'),
  ]),
  ...section(2, 'Screens and UI', [
    illustration('bg-hangar', 'The Hangar at night: a cozy junkyard workbench full of parts under one warm lamp, night sky in the windows. Keep the middle calm; UI sits on top.', LANE),
    illustration('bg-title', 'Title screen: the Rustfall junkyard on a moonlit night, strung with lanterns and bunting, an empty launch pad at the bottom. Leave the top half clear for the logo and the ship.', LANE),
    ui('ui-logo', [1024, 512], [840, 420], 'SPARK RUNNERS: LIGHTS OUT title logo. Game 1\'s lettering with a spark, a hanging lantern with a 2 in its glass, and LIGHTS OUT on a riveted sign under it.'),
    ui('ui-panel', [256, 256], 'stretch', 'Stretchable panel (9-slice) for windows and the results screen. Plain middle.', 48),
    ui('ui-card', [256, 256], 'stretch', 'Stretchable shop item card (9-slice). Plain middle.', 40),
    ui('ui-button', [256, 128], 'stretch', 'Stretchable text button (9-slice).', 40),
    ui('ui-button-pressed', [256, 128], 'stretch', 'The same text button, pressed in.', 40),
    ui('ui-button-lit', [256, 128], 'stretch', 'The LIT button, lantern gold: the main thing to tap on a screen. Same shape and rivets as ui-button.', 40),
    ui('ui-button-go', [256, 128], 'stretch', 'The GO button, glow-bug green: Fly, Launch, Ready. An edit of ui-button-lit, so the two line up exactly.', 40),
    ui('ui-button-unlit', [256, 128], 'stretch', 'A quiet button with its light off: Back, Settings, Done. Same shape as ui-button.', 40),
    ui('ui-button-danger', [256, 128], 'stretch', 'A careful button, ember red: Delete, Sell. Same shape as ui-button.', 40),
    illustration('bg-menu-night', 'The background behind every plain menu: moonlit Rustfall from straight above, party bits and lantern strings down both sides, a calm middle. It scrolls, so the top edge must join the bottom edge.', LANE),
  ]),
  ...section(2, 'Rustfall bosses', [
    robot('miniboss-rustfall-magnet-crane', 'mini', 'Magnet Crane mini-boss: robot crane with a big electromagnet that pulls scrap (and you) toward it.'),
    robot('boss-rustfall-scrapjaw', 'boss', 'Scrapjaw: giant salvage crawler with huge scoop jaws. Base pose, jaws closed.'),
    robot('boss-rustfall-scrapjaw-attack', 'boss', 'Scrapjaw, jaws wide open. Make it as an edit of the base pose so it lines up exactly.'),
    robot('boss-rustfall-scrapjaw-damaged', 'boss', 'Scrapjaw, battered: dents, loose panels, sparks. Same pose and canvas as the base.'),
  ]),
  // Boss parts (D8, G2): separate pictures the game bolts onto a boss, or that a boss throws
  ...section(2, 'Rustfall boss parts', [
    bossPart('bosspart-rustfall-scrapjaw-plate', 88,
      "Scrapjaw's jaw armor plate (a WEAK POINT): a chunky steel plate shaped like a shield, bolted over his LEFT orange jaw, with caution stripes and rust. The game mirrors it for the right jaw. Shoot both off before his middle can be hurt."),
    bossPart('bosspart-rustfall-scrapjaw-chomper', 104,
      "Scrapjaw's chomper: a small pair of orange scoop jaws snapped shut (like his big ones), teeth in the middle, a steel ring at the TOP where the chain hooks on. He fires it at you on a chain and reels it back. Faces down."),
    bossPart('bosspart-rustfall-junk', 64,
      'A lump of junk Scrapjaw drops: a round ball of scrap and gears with a bent pipe, and a caution-yellow light on top (the game blinks it before it pops into shots). Round and evenly lit; NOT pink.'),
  ]),
  ...section(2, 'Rustfall secrets (clues should be noticeable, not obvious)', [
    robot('enemy-rustfall-drone-odd', 'small', 'Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp.', 'top-down-down', PALETTE.canopy),
    prop('rustfall', 'cracked-wall', 'Cracked scrap wall with a dark gap you could just fly through.', RF),
    fx('spark-glow', 256, 96, 'Faint Spark glow hinting at a secret: a very soft gold shimmer.'),
    pickup('spark-key', 44, 'Spark Key: one of 3 hidden keys. A gold key with a spark in its handle.', PALETTE.supernovaGold),
    { ...robot('enemy-secret-vacuum', 'mini', 'Sir Lintsalot: a GIANT round robot vacuum, the boss of the Junk Dimension. Dial on top, a dust hole at the front (bottom) and spinning side brushes at the lower left and right (his guns, and weak points the game bolts on: see the Junk Dimension boss parts). Redrawn at 512 in brief 11.', 'top-down-round'), file: 'assets/enemies/enemy-secret-vacuum.png' },
    farLayer('bg-rustfall-night-far', 'Rustfall by Night ground (level 1 of Spark Runners 2; your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules.', 0x221d33),
  ]),
  ...section(2, 'Droid sidekick (name to be decided)', [
    portrait('droid', 'neutral', 'Droid sidekick, neutral, five years after Spark Runners 1. Nervous-but-brave co-pilot: chipped orange paint, dents, a riveted brass patch, one gunmetal shoulder, a stitched-up chest and a brass bolt medal on a teal ribbon. Must not look like any famous movie droid.'),
    portrait('droid', 'happy', 'The same droid, happy.'),
    portrait('droid', 'worried', 'The same droid, worried.'),
    portrait('droid', 'panic', 'The same droid, full panic (for "WARP DETECTED!").'),
  ]),
  // The same six pilots as Spark Runners 1, five years later: older, calmer and a bit battered.
  ...section(2, 'Hero avatars (the six pilots of Spark Runners 1, about 17 now; range of skin tones, hair, gender-neutral flight suits)', [
    ...PILOT_LOOKS.map((look, i) =>
      portrait(`hero-${i + 1}`, 'neutral', `Hero avatar ${i + 1} of 6, five years after Spark Runners 1: ${look} Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon.`),
    ),
  ]),
];

// ---------------------------------------------------------------------------
// NEW WEAPONS: the kids asked for "weird on-theme weapons" (design/notes/new-weapons.md).
// Spark Runners 2 keeps the Rustfall ones; the rest left with Spark Runners 1's worlds.
// ---------------------------------------------------------------------------

const newWeapons = [
  ...section(2, 'New weapons: Rustfall shop (Wishbone, Wrench Saw)', [
    icon('icon-nose-wishbone', 'Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle.'),
    icon('icon-nose-wrench-saw', 'Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots.'),
    mount('nose-wishbone', 40, 'Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-wrench-saw', 40, 'Wrench Saw arm, bolted onto the nose: a stubby steel-grey boom pointing UP with a round axle hub at its top end (in the Hangar the blade sits on the hub; in levels it spins a short way ahead of the nose). Sits over the nose tip.'),
    img('blade-wrench-saw', 'bullets', 256, [72, 72], 'top-down-round',
      'Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with pale gold #FFD277 trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit.',
      { shape: 'circle', color: PALETTE.nullGunmetalLight }),
    pointedShot('player-chevron', [16, 20], 'Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP.'),
    sfx('saw-bite', '0.1', 'Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft.'),
  ]),
  // Spark Runners 2's own ships and cannons (milestone S2)
  ...section(1, 'Spark Runners 2 ships: Zipwing and Shellback', [
    ...hullLooks('zipwing', 'Zipwing (free ship, light and quick; its move is the Zip Dash)', 'a slim dart with long swept-back wings, like a paper plane made of scrap. Home-made and a bit wonky, with one red patch #E46A53.', 0x6fd3e8),
    ...hullLooks('shellback', 'Shellback (free ship, slow and tough; its move is the Bubble Guard)', 'a nearly ROUND dome like a turtle shell made of pot lids, with a small nose poking out in front and two stubby engines behind. One red patch #E46A53.', 0x8fc46a),
  ]),
  // The rest of the fleet (milestone S3)
  ...section(2, 'Spark Runners 2 ships: the rest of the fleet', [
    ...hullLooks('magnetail', 'Magnetail (its move is the Scrap Magnet)', 'a stubby round body with two fat horseshoe-magnet arms reaching FORWARD past the nose, like a crab, and bits of scrap stuck to them.', 0xe0895a),
    ...hullLooks('twin-comet', 'Twin Comet (its move is the Split)', 'two slim hulls side by side, joined by one short bridge with the cockpit in it, so it looks like it could snap in half. It can!', 0xa58be0),
    ...hullLooks('blinkfox', 'Blinkfox (its move is the Blink)', 'a small, pointy fox: two ear-shaped fins at the front, a slim body, and a big bushy tail fin at the back.', 0xe8a14a),
    ...hullLooks('hive-hauler', 'Hive Hauler (its move is the Launch Bay)', 'a chunky beehive with stubby wings: three stacked rings, honeycomb hatches on both sides, and one Mini-Bee peeking out.', 0xe6c14a),
    ...hullLooks('lantern-moth', 'Lantern Moth (its move is the Flare)', 'a soft, round moth: big rounded wings, two feathery antennae at the front, and a glowing lantern for a body.', 0xd8d0a8),
    ...hullLooks('rumble-rhino', 'Rumble Rhino (its move is the Bonk)', 'a wide, heavy bruiser: a big blunt horn-shaped bumper at the front, thick shoulders, and short, strong wings.', 0x9aa3b5),
    fx('mini-bee', 128, 34, 'Mini-Bee: a tiny round bee robot, yellow and dark stripes, two stubby clear wings, one big friendly cyan eye. Seen from above, facing UP.', 'top-down-up'),
    sfx('move-magnet', '0.5', 'Scrap Magnet: a rising "wommmm".'),
    sfx('move-split', '0.2', 'Split: a bouncy "pop-pop!".'),
    sfx('move-blink', '0.2', 'Blink: a quick "bwip!".'),
    sfx('move-bees', '0.5', 'Launch Bay: a tiny, cheerful "bzzzz".'),
    sfx('move-flare', '0.5', 'Flare: a bright, sparkling "shiiing".'),
    sfx('move-bonk', '0.3', 'Bonk: an engine revving up, "vrrRRM".'),
    sfx('bonk', '0.1', 'A robot gets bonked: a cartoon "bonk!", like a saucepan.'),
  ]),
  ...section(3, 'The Spark Station: ten rooms of a dollhouse in space', STATION_PICTURES.map(([id, desc]) =>
    img(`station-${id}`, 'backgrounds', [1024, 364], [344, 122], 'front',
      `${desc} A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet".`,
      { shape: 'rect', color: 0x7a4e3a }),
  )),
  // The Workshop (milestone S3): wings and engines from other ships are cut out of the hull pictures by the code
  ...section(2, 'Spark Runners 2 Workshop: gizmos', [
    icon('icon-plating', 'Ship plating: three shiny curved metal plates bolted on top of each other like fish scales, one of them the lid of a biscuit tin.'),
    icon('icon-workshop', 'The Workshop: a red wrench crossed over a little pair of amber wings.'),
    icon('gizmo-bounce', 'Gizmo "Bouncer": a fat metal spring with a rubber ball on top, on a small plug with two prongs.'),
    icon('gizmo-pierce', 'Gizmo "Pokey Tip": a shiny giant sewing needle poking through a button, on a small plug with two prongs.'),
    icon('gizmo-split', 'Gizmo "Wishbone Chip": a golden wishbone stuck into a green computer chip, on a small plug with two prongs.'),
    icon('gizmo-seek', 'Gizmo "Nosy Chip": a computer chip with one big curious cyan eye and a tiny radar dish, on a small plug with two prongs.'),
    icon('gizmo-big', 'Gizmo "Big Button": a huge red push button on a yellow and black striped box, on a small plug with two prongs. No letters.'),
    icon('gizmo-freeze', 'Gizmo "Brr Box": a tiny open fridge with frost and icicles round the door, on a small plug with two prongs.'),
    icon('gizmo-zap', 'Gizmo "Static Sock": one stripy wool sock standing up with little lightning zaps around it, on a small plug with two prongs.'),
    sfx('burst-freeze', '0.6', 'Time Freeze: everything winds down, "vwooommp", with an icy tinkle.'),
    sfx('burst-beam', '0.8', 'Mega Beam: a big warm hum that swells, "vwaaaam".'),
    sfx('burst-storm', '0.8', 'Magnet Storm: a swirling whoosh, like a giant vacuum cleaner.'),
    sfx('burst-dome', '0.6', 'Lantern Dome: a soft chime and a "fwoomp", like a cozy lamp switching on.'),
  ]),
  ...section(2, 'Spark Runners 2 Wingmates: the buddies who fly with you', [
    mate('glow-bug', 'Glow-Bug: a round firefly robot. Dark little head with two big happy cyan eyes, two small clear wings, and a huge glowing lime-yellow bulb for a bottom.'),
    mate('mini-magpie', 'Mini Magpie: a tiny, round, friendly version of the Magpie Bot: black and white wings, a blue shine, one big cyan eye, a small beak, and a tiny red courier bag.'),
    mate('cloud-puff', 'Cloud Puff: a small fluffy white cloud with a brave little face (two dark dot eyes, a smile) and two tiny brass propellers under it.'),
    mate('owlet', 'Owlet: a round baby owl robot: big round amber goggle eyes, tiny warm brown metal wings, and two little ear tufts.'),
    mate('bear', 'Bear: a small old brown teddy bear, one shiny black button eye and one brand-new brown coat button for the other, a teal patch on his tummy, arms open wide for a hug. He has been very well loved.'),
    mate('static-jr', 'Static Jr: a small round radio robot: a pink speaker for a tummy, one bendy antenna, two tiny wings, and big headphones.'),
    fx('music-note', 64, 22, 'A single chunky music note, white with a dark outline (the game tints it).', 'flat'),
    sfx('mate-squish', '0.2', 'Cloud Puff soaks up a bullet: a soft, wet "squish!".'),
    sfx('mate-song', '1.0', 'Static Jr starts a song: four quick, happy, chiptune notes going up.'),
  ]),
  ...section(1, 'Spark Runners 2 weapons: Lightning Fork, Boomerang Blades, Popcorn Popper', [
    icon('icon-nose-lightning-fork', 'Nose Cannon "Lightning Fork": a giant dinner fork wired up with coils, a little zap jumping between its prongs.'),
    icon('icon-nose-boomerang-blades', 'Nose Cannon "Boomerang Blades": a shiny bent boomerang blade sitting in a sling-arm launcher.'),
    icon('icon-nose-popcorn-popper', 'Nose Cannon "Popcorn Popper": a popcorn machine squashed into a cannon: glass tank full of popcorn, stripy cream and coral sides, a fat funnel barrel.'),
    mount('nose-lightning-fork', 40, 'Lightning Fork, bolted onto the nose: three fork prongs pointing UP with cyan tips, on a small coil block. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-boomerang-blades', 40, 'Boomerang Blades launcher, bolted onto the nose: a short steel sling arm with an open cradle at the top (the game draws the blades flying). Sits over the nose tip.'),
    mount('nose-popcorn-popper', 40, 'Popcorn Popper, bolted onto the nose: a small round glass tank of popcorn with a wide, short funnel barrel pointing UP. Sits over the nose tip.'),
    pointedShot('player-zap', [16, 34], 'Lightning Fork shot, pointing UP: a short, chunky cyan #43EDFF lightning bolt with a white core and a thin dark edge.'),
    img('shot-player-boomerang', 'bullets', 128, [40, 40], 'top-down-round', 'Boomerang blade: a chunky two-armed boomerang of shiny steel with cyan #43EDFF cutting edges and a thin dark outline. The code spins it fast, so center it on its own middle.', { shape: 'circle', color: PALETTE.playerShot }),
    shot('player-kernel', [18, 18], 'Popcorn Popper kernel: a round golden corn kernel with a cyan rim, so it reads as YOUR shot.', PALETTE.supernovaGold, 'designer'),
    shot('player-popcorn', [16, 16], 'A popped bit of popcorn: a puffy cream-white blob with a cyan rim and a tiny butter-yellow dot.', 0xfff6d8, 'designer'),
    sfx('zap', '0.1', 'Lightning Fork fires: a tiny electric "bzt". Plays many times a second, so keep it soft.'),
    sfx('boomerang', '0.2', 'Boomerang Blades throw: a soft "whoop-whoop".'),
    sfx('kernel', '0.1', 'Popcorn Popper fires a kernel: a small "tup".'),
    sfx('popcorn', '0.1', 'A kernel pops: a light, dry "pop!".'),
  ]),
  ...section(2, 'Gear sold in Glowshroom Bog', [
    icon('icon-nose-yoyo-cannon', 'Nose Cannon "Yo-Yo Cannon": a chunky coral yo-yo on a string, sitting in a short brass barrel.'),
    icon('icon-nose-paper-plane-pod', 'Nose Cannon "Paper Plane Pod": a brass rack of folded paper planes, one about to launch. The paper is old homework (just lines, no writing).'),
    icon('icon-tail-rear-lantern', 'Tail Gun "Rear Lantern": a big brass ship\'s lantern with a glow-bug green light, hooked to point backwards.'),
    icon('icon-shield-toadstool', 'Shield Core "Toadstool": a fat spotted coral toadstool with a shiny see-through bubble round it.'),
    icon('icon-power-bog-burner', 'Power Core "Bog Burner": a squat brass stove with a round glass top full of bubbling green swamp gas.'),
    glyph('icon-tailmode-wide', 'Tail Gun "wide glow" mode: three lines fanning out DOWN from one point, each ending in a dot.'),
    mount('nose-yoyo-cannon', 40, 'Yo-Yo Cannon, bolted onto the nose: a short coral barrel with a string reel on its side, pointing UP (the game draws the yo-yo). Sits over the nose tip.'),
    mount('nose-paper-plane-pod', 40, 'Paper Plane Pod, bolted onto the nose: three thin steel launch rails side by side, pointing UP. Sits over the nose tip.'),
    mount('tail-rear-lantern', 40, 'Rear Lantern, hung on the tail: a small brass lantern with a green light, pointing DOWN.'),
    wingbot('ribbit-bot', 'Wingbot "Ribbit Bot": a tiny round friendly robot frog seen from above, facing UP, two big cyan eyes on top, two little barrels poking out to the sides like a V.'),
    img('shot-player-yoyo', 'bullets', 128, [42, 42], 'top-down-round', 'Yo-yo: a round coral yo-yo seen from the side-on face, a cyan #43EDFF ring and a steel hub, thin dark outline. The code spins it, so center it.', { shape: 'circle', color: PALETTE.playerShot }),
    pointedShot('player-plane', [26, 30], 'Paper plane, pointing UP: a crisp white folded paper dart with a cyan #43EDFF fold line and a thin dark outline.'),
    pointedShot('player-beam', [12, 44], 'Rear Lantern shot, pointing UP: a long soft-ended bar of light, white-green in the middle with a cyan #43EDFF edge.'),
  ]),
  ...section(3, 'Gear sold in Ember Forge', [
    icon('icon-nose-snowball-cannon', 'Nose Cannon "Snowball Cannon": a fat pale-blue mortar with frost on the rim and one big snowball in its mouth.'),
    icon('icon-nose-ember-spitter', 'Nose Cannon "Ember Spitter": a little black iron stove with a brass spout, warm embers flying out.'),
    icon('icon-tail-spark-sprinkler', 'Tail Gun "Spark Sprinkler": a brass garden sprinkler with three spinning arms, throwing cyan sparks.'),
    icon('icon-shield-oven-glove', 'Shield Core "Oven Glove": a puffy quilted red oven glove with a little yellow duck on it, inside a shiny see-through bubble.'),
    icon('icon-power-lava-lamp', 'Power Core "Lava Lamp": a glass lava lamp with fat orange blobs in it, on a brass base with a plug.'),
    glyph('icon-tailmode-ring', 'Tail Gun "all round" mode: six short lines pointing out from the middle, like a sun with no face.'),
    mount('nose-snowball-cannon', 40, 'Snowball Cannon, bolted onto the nose: a short fat pale-blue barrel with a frosty rim, pointing UP. Sits over the nose tip.'),
    mount('nose-ember-spitter', 40, 'Ember Spitter, bolted onto the nose: a small black iron pot with a brass spout, pointing UP. Sits over the nose tip.'),
    mount('tail-spark-sprinkler', 40, 'Spark Sprinkler, on the tail: a small brass three-armed garden sprinkler seen from above.'),
    wingbot('toaster-bot', 'Wingbot "Toaster Bot": a tiny friendly chrome toaster robot seen from above, facing UP, two slots with toast poking out, two cyan eyes on the front, little stub wings.'),
    img('shot-player-snowball', 'bullets', 128, [30, 30], 'top-down-round', 'Snowball: a round packed white snowball with pale-blue shading and a cyan #43EDFF rim, thin dark outline. Evenly lit.', { shape: 'circle', color: PALETTE.playerShot }),
    pointedShot('player-ember', [14, 26], 'Ember, pointing UP: a small warm-gold teardrop of fire with a white middle and a cyan #43EDFF edge, so it reads as YOURS. Not pink.'),
    pointedShot('player-spark', [12, 24], 'Spark Sprinkler shot, pointing UP: a small bright four-pointed cyan spark, stretched a bit.'),
    img('shot-player-toast', 'bullets', 128, [26, 30], 'top-down', 'A slice of toast, the rounded top pointing UP: golden brown with a darker crust, a pat of butter in the middle, a thin cyan #43EDFF outline.', { shape: 'circle', color: PALETTE.playerShot }),
  ]),
  ...section(3, 'Gear sold on Carnival Comet', [
    icon('icon-nose-pinball-launcher', 'Nose Cannon "Pinball Launcher": a spring plunger and a little chute full of shiny steel balls, two red flippers on top.'),
    icon('icon-nose-disco-blaster', 'Nose Cannon "Disco Blaster": a mirror ball sitting in a short fat purple barrel, little squares of light around it.'),
    icon('icon-tail-mine-layer', 'Tail Gun "Mine Layer": a round metal chicken with a hatch underneath and a spiky little mine peeking out like an egg.'),
    icon('icon-shield-big-top', 'Shield Core "Big Top": a tiny red-and-cream striped circus tent inside a shiny see-through bubble.'),
    icon('icon-power-carousel', 'Power Core "Carousel": a tiny gold merry-go-round with three little horses and sparks coming off the top.'),
    mount('nose-pinball-launcher', 40, 'Pinball Launcher, bolted onto the nose: a short steel chute with a red spring behind it and a ball at the top, pointing UP. Sits over the nose tip.'),
    mount('nose-disco-blaster', 40, 'Disco Blaster, bolted onto the nose: a short fat purple barrel with a small mirror ball in its mouth, pointing UP. Sits over the nose tip.'),
    mount('tail-mine-layer', 40, 'Mine Layer, on the tail: a small round steel hatch with two hinges, seen from above.'),
    img('shot-player-pinball', 'bullets', 128, [20, 20], 'top-down-round', 'Pinball: a shiny round steel ball with a white glint and a cyan #43EDFF rim, thin dark outline. Evenly lit.', { shape: 'circle', color: PALETTE.playerShot }),
    img('shot-player-disco', 'bullets', 128, [22, 22], 'top-down-round', 'Disco ball: a round mirror ball of small white and cyan #43EDFF squares with a thin dark outline. The code makes it bigger. Not pink.', { shape: 'circle', color: PALETTE.playerShot }),
    img('shot-player-mine', 'bullets', 128, [17, 17], 'top-down-round', 'Mine: a small round steel ball with eight stubby cyan #43EDFF bumps round the edge and a white light in the middle, thin dark outline. The code makes it bigger and turns it slowly.', { shape: 'circle', color: PALETTE.playerShot }),
  ]),
  ...section(3, 'Gear sold in the Geode Mines', [
    icon('icon-nose-vortex-vac', 'Nose Cannon "Vortex Vac": a round old vacuum cleaner squashed into a cannon, a cyan swirl spinning in its wide mouth.'),
    icon('icon-nose-crystal-chucker', 'Nose Cannon "Crystal Chucker": a wooden catapult-cannon loaded with one big cyan crystal.'),
    icon('icon-tail-mole-drill', 'Tail Gun "Mole Drill": a stubby steel drill with a tiny mole nose and whiskers on the end.'),
    icon('icon-shield-geode-shell', 'Shield Core "Geode Shell": a round gray rock cracked open, sparkling violet crystal inside, under a shiny see-through bubble.'),
    icon('icon-power-crystal-heart', 'Power Core "Crystal Heart": a chunky heart-shaped violet crystal held in a brass ring with two wires.'),
    mount('nose-vortex-vac', 40, 'Vortex Vac, bolted onto the nose: a short fat vacuum nozzle pointing UP with a cyan swirl inside. Sits over the nose tip.'),
    mount('nose-crystal-chucker', 40, 'Crystal Chucker, bolted onto the nose: a little wooden cradle with a cyan crystal in it, pointing UP. Sits over the nose tip.'),
    mount('tail-mole-drill', 32, 'Mole Drill, bolted onto the tail: a small steel drill pointing DOWN.'),
    shot('player-vortex', [52, 52], 'Vortex Vac shot: a round swirl of cyan #43EDFF and white, like water going down a plughole. The code spins it, so light it evenly.', 0x43edff, 'designer'),
    pointedShot('player-crystal', [26, 42], 'Crystal Chucker shot, pointing UP: one chunky pale cyan crystal with bright facets.'),
    pointedShot('player-shard', [10, 20], 'A shard of the broken crystal, pointing UP: a thin pale cyan sliver.'),
    pointedShot('player-drill', [26, 36], 'Mole Drill shot, pointing UP: a short steel drill bit with a cyan #43EDFF spiral.'),
  ]),
  ...section(3, 'Co-op 2.0: emote stickers', [
    glyph('icon-emote-nice', 'Emote "Nice!": a thumbs up in a chunky glove.'),
    glyph('icon-emote-help', 'Emote "Help!": a round lifebelt, stripes in two greys.'),
    glyph('icon-emote-ha', 'Emote "Ha ha!" (and the button that opens the stickers): a round face laughing with its eyes shut.'),
    glyph('icon-emote-thanks', 'Emote "Thank you!": a chunky heart.'),
    glyph('icon-emote-follow', 'Emote "Follow me!": a little triangle flag on a pole, waving.'),
    glyph('icon-emote-honk', 'Emote "HONK!": an old bicycle horn with a round rubber bulb, three small lines coming out.'),
    sfx('emote', '0.12', 'An emote sticker: a tiny friendly "bip".'),
    sfx('honk', '0.3', 'HONK! An old bicycle horn. Silly, not too loud.'),
    sfx('wake-up', '0.4', 'Waking up a friend: a quick happy climb of three notes.'),
    sfx('mega-burst', '0.8', 'MEGA BURST: two Spark Bursts at once. A huge rising whoosh and a soft boom.'),
  ]),
  ...section(3, 'Spark Runs: the races', [
    img('race-post', 'fx', 256, [56, 56], 'three-quarter', 'Race gate post, not lit yet: a round lantern with dark blue glass on a stubby brass post. Two of them make a gate, and the ship flies between.', { shape: 'circle', color: 0x8a7a5a }),
    img('race-post-lit', 'fx', 256, [56, 56], 'three-quarter', 'EDIT of race-post: the same post, the same size and place, with warm cream light on (#FFE9A8).', { shape: 'circle', color: PALETTE.heroEnamel }),
    img('race-post-gold', 'fx', 256, [56, 56], 'three-quarter', 'EDIT of race-post: the same post in shiny gold with a gold light. Gold gates count double.', { shape: 'circle', color: PALETTE.supernovaGold }),
    img('race-conebot', 'fx', 256, [72, 72], 'three-quarter', 'A Conebot: an orange traffic cone robot with a white stripe, one purple ring eye under a grumpy eyebrow, folded arms and tiny boots. It does NOT want to be bumped.', { shape: 'circle', color: 0xff7a1f }),
    img('race-conebot-dizzy', 'fx', 256, [72, 72], 'three-quarter', 'EDIT of race-conebot: the same Conebot just after a bump: its eye is a dizzy swirl and the tip of the cone is bent. Silly, not hurt.', { shape: 'circle', color: 0xff7a1f }),
    img('race-cup-bronze', 'ui', 256, [120, 120], 'flat', 'A race cup with two handles and a little lantern on the front, in bronze.', { shape: 'circle', color: 0xc87a45 }),
    img('race-cup-silver', 'ui', 256, [120, 120], 'flat', 'EDIT of race-cup-bronze: the same cup in silver.', { shape: 'circle', color: 0xc4ccd8 }),
    img('race-cup-gold', 'ui', 256, [120, 120], 'flat', 'EDIT of race-cup-bronze: the same cup in shiny gold, the lantern lit.', { shape: 'circle', color: PALETTE.supernovaGold }),
    sfx('race-beep', '0.2', 'Race countdown: 3, 2, 1. One clear, friendly beep.'),
    sfx('race-go', '0.5', 'GO! The same beep, longer and an octave higher.'),
    sfx('race-gate', '0.15', 'Flying through a gate: a quick, bright "ting". Plays about once a second.'),
    sfx('race-gold', '0.3', 'A gold gate: two quick tings, the second one higher.'),
    sfx('race-miss', '0.2', 'Missing a gate: a soft, low "bwop".'),
    sfx('race-bump', '0.3', 'Bumping a Conebot: a rubbery "boing-honk".'),
    sfx('race-finish', '0.8', 'Crossing the finish line: a happy little fanfare.'),
    music('race', 'Spark Runs: very fast, bright and bleepy, with disco drums.'),
  ]),
  ...section(3, 'Midnight mode: three ships', [
    ...hullLooks('midnight-raven', 'Midnight Raven (its move is Tiptoe: it goes see-through)', 'a sleek, quiet raven: long swept wings with feather-shaped edges, a short pointed beak for a nose, amber enamel panels (so paint jobs work) with deep midnight blue feather tips and trim, two sleepy cyan cockpit windows like half-shut eyes. Elegant and a bit cheeky, never scary.', 0x4a5690),
    ...hullLooks('dawnbreaker', 'Dawnbreaker, THE LEGENDARY SHIP (its move is Sunup: robot bullets turn into scrap)', 'the grandest ship of all, like a rooster made of sunrise: proud wings that sweep FORWARD like opening arms, a rounded red comb-shaped fin on top, a tail of five fanned-out feathers, a round warm glowing window in the middle like a little sun.', 0xf0a050),
    ...hullLooks('rift-runner', 'Rift Runner Classic, a keepsake from Spark Runners 1. Same pictures as that game', 'the sleek star fighter from Spark Runners 1.', 0x8a90d8),
    glyph('icon-move-tiptoe', 'Tiptoe (the Midnight Raven\'s move): one little boot standing on its toes, with two small quiet curved lines by it.'),
    glyph('icon-move-sunup', 'Sunup (the Dawnbreaker\'s move): half a round sun coming up over a line, with five bold rays.'),
    sfx('move-tiptoe', '0.35', 'Tiptoe: a soft, sneaky "shhhp" going down.'),
    sfx('move-sunup', '0.7', 'Sunup: a short, proud, silly rooster crow on a toy trumpet.'),
  ]),
  ...section(3, 'Midnight mode: gear', [
    icon('icon-nose-alarm-clock', 'Nose Cannon "Alarm Clock": a short fat teal cannon with a round brass alarm clock for a mouth, two little bells on top, ringing. No numbers on the clock.'),
    icon('icon-shield-big-duvet', 'Shield Core "Big Duvet": a puffy folded quilt in midnight blue and cream squares, wrapped snugly round a small shiny bubble.'),
    icon('icon-power-midnight-oil', 'Power Core "Midnight Oil": an old brass oil lamp with a tall glass chimney, a soft blue flame with a star in it.'),
    mount('nose-alarm-clock', 40, 'Alarm Clock, bolted onto the nose: a short teal barrel pointing UP with a round brass clock rim at its mouth and two tiny bells. Sits over the nose tip.'),
    shot('player-clock', [30, 32], 'Alarm Clock shot: a tiny round clock with two bells, white face, thick cyan #43EDFF rim, two hands, thin dark outline. Evenly lit (the code turns it). No numbers.', PALETTE.playerShot, 'designer'),
    pointedShot('player-brrring', [24, 16], 'A ring of sound from the Alarm Clock, flying UP: one thick curved cyan #43EDFF arc like a "(" lying on its side, with a smaller white arc inside it.'),
  ]),
  ...section(3, 'Gear sold on the Lantern Ark', [
    icon('icon-nose-sunbeam', 'Nose Cannon "Sunbeam" (LEGENDARY): a fat brass cannon with a small smiling sun sitting in its mouth, chunky rays, warm and friendly.'),
    icon('icon-tail-comet-tail', 'Tail Gun "Comet Tail": a small round icy comet with a swishy three-part sparkly tail.'),
    icon('icon-shield-chandelier-dome', 'Shield Core "Chandelier Dome": a little gold chandelier hung with crystals inside a shiny see-through bubble.'),
    icon('icon-power-fairy-lights', 'Power Core "Fairy Lights": a tangled ball of fairy lights in mustard, teal and coral, one bulb off, a plug dangling out.'),
    mount('nose-sunbeam', 40, 'Sunbeam, bolted onto the nose: a short fat brass barrel pointing UP with a little glowing half-sun in its mouth. Sits over the nose tip.'),
    mount('tail-comet-tail', 32, 'Comet Tail, bolted onto the tail: a small pale blue icy ball with three sparkly fins pointing DOWN.'),
    wingbot('jar-bot', 'Wingbot "Jar Bot": a tiny friendly glass jar robot seen from above, facing UP, a gingham lid, two cyan eyes, little stub wings, one green-gold glow-bug inside.'),
    pointedShot('player-sunbeam', [24, 64], 'Sunbeam shot, pointing UP: a long soft-ended bar of warm white light with a thick cyan #43EDFF edge and a thin dark outline. The code makes it wider.'),
    pointedShot('player-comet', [20, 40], 'Comet Tail shot, pointing UP: a small white ball with a short cyan #43EDFF tail below it and one sparkle.'),
    pointedShot('player-glowbug', [26, 30], 'Glow-bug shot, flying UP: a tiny round cyan-green glow-bug with two blurry wings, smiling. Thin dark outline.'),
  ]),
  ...section(3, 'Friends from game 1', [
    portrait('nul1', 'happy', 'NUL-1 (Emperor Null after his reboot): the small, round, friendly tidy-up robot. Same picture as Spark Runners 1.'),
    portrait('nul1', 'worried', 'NUL-1, feeling bad about something. Same picture as Spark Runners 1.'),
    portrait('static-prime', 'neutral', 'Static, the crackly radio robot. Same picture as Spark Runners 1.'),
    portrait('static-prime', 'happy', 'Static, happy. Same picture as Spark Runners 1.'),
    portrait('static-prime', 'worried', 'Static, worried. Same picture as Spark Runners 1.'),
  ]),
  ...section(3, 'Story pictures: the ending', [
    illustration('story-dot-jars', 'THE ENDING, 1: tiny Dot the night-light, seen from behind, standing all alone in front of a giant wall of shelves with hundreds of glowing jars, a sleepy star in each. The huge empty ball gown lies in a heap beside her. She looks very small. Cozy and a bit sad, never scary. Keep the bottom third calm and dark: the talking goes there.', 0x27305c),
    illustration('story-stars-home', 'THE ENDING, 2: hundreds of little gold stars streaming UP out of open jars, out through a big round window and into a deep blue night sky that is filling up with light. Small happy robots (magpies, a teacup, a lamp post) hold jar lids and look up. Joyful. Keep the bottom third calm and dark: the talking goes there.', 0x27305c),
    illustration('story-dot-shelf', 'THE ENDING, 3: a small wooden shelf by a round window full of stars, in a cozy bedroom. On it, side by side: Dot the night-light, glowing warm gold and smiling with her eyes closed, and Lefty the stripy odd sock leaning on her. There is an empty space next to them, just the size of a bear. Keep the bottom third calm and dark: the talking goes there.', 0x3a2f55),
  ]),
  ...section(3, 'The true ending', [
    illustration('story-sunrise', 'THE TRUE ENDING: the very first sunrise. Seen from behind, on a wide wooden windowsill: tiny Dot the night-light in the middle, Lefty the stripy odd sock leaning on her, and a brass alarm clock in a nightcap beside them, all small and dark against an ENORMOUS warm sun coming up over soft pink clouds. Gold light pours into a cozy bedroom. Quiet, huge and happy. Keep the bottom third calm and dark: the words go there.', 0xf0a860),
    portrait('snooze', 'happy', 'Lord Snooze, a round old brass alarm clock in a striped nightcap: cream clock face with no numbers, one purple ring eye wide open and pleased, two black clock hands turned up like a happy moustache. Deep blue night behind him.'),
    portrait('snooze', 'worried', 'Lord Snooze, the same clock, very tired and grumpy: the ring eye half shut, the clock hands drooping like a sad moustache, the nightcap slipping. Funny, never mean.'),
  ]),
  ...section(3, 'Lefty', [
    portrait('sock', 'happy', 'Lefty, a friendly old odd sock standing up on his own: coral wool with cream stripes, one darned teal patch, two mismatched button eyes, a stitched smile. Warm brown mine behind him, one lit lamp. He has been waiting a long time, and he is cheerful about it.'),
    portrait('sock', 'worried', 'Lefty, the same sock, drooping a little at the top, button eyes looking down. Gentle and brave, never sad enough to upset a young child.'),
  ]),
  ...section(3, 'Gear sold on Cloudtop Isles', [
    icon('icon-nose-lighthouse-beam', 'Nose Cannon "Lighthouse Beam": a tiny red-and-white lighthouse lying on its side like a cannon, a bright round lamp at the front.'),
    icon('icon-nose-thunder-whistle', 'Nose Cannon "Thunder Whistle": a fat brass referee whistle with a small storm cloud and one lightning bolt coming out.'),
    icon('icon-shield-thundercloud', 'Shield Core "Thundercloud": a round, pleased little storm cloud inside a shiny see-through bubble.'),
    icon('icon-power-windmill', 'Power Core "Windmill": a small wooden windmill with four cloth sails, a plug dangling from it.'),
    mount('nose-lighthouse-beam', 40, 'Lighthouse Beam, bolted onto the nose: a short striped red-and-white barrel with a round glass lamp at the top, pointing UP. Sits over the nose tip.'),
    mount('nose-thunder-whistle', 40, 'Thunder Whistle, bolted onto the nose: a small brass whistle pointing UP. Sits over the nose tip.'),
    wingbot('kite-bot', 'Wingbot "Kite Bot": a tiny friendly orange diamond-shaped kite robot seen from above, point UP, two cyan eyes, a short tail with two bows.'),
    pointedShot('player-lamplight', [14, 46], 'Lighthouse Beam shot, pointing UP: a long soft-ended bar of warm white light with a cyan #43EDFF edge.'),
    pointedShot('player-toot', [24, 34], 'Thunder Whistle shot, pointing UP: a chunky cyan #43EDFF lightning bolt coming out of a small white puff of cloud.'),
  ]),
  ...section(2, 'Spark Runners 2 sounds: ship moves, lanterns, streak, Magpie Bots', [
    sfx('move-zip', '0.2', 'Zip Dash: a quick "zzzip!" whoosh.'),
    sfx('move-bubble', '0.3', 'Bubble Guard opens: a rubbery "bloop".'),
    sfx('bubble-eat', '0.1', 'The bubble eats a bullet: a tiny "glup".'),
    sfx('lantern', '0.4', 'A lantern lights up: a warm chime with a soft "fwoomp".'),
    sfx('streak-full', '0.5', 'The Streak meter is full: a happy rising sparkle.'),
    sfx('streak-lost', '0.3', 'A full Streak is lost: a small falling "aww".'),
    sfx('magpie-snatch', '0.1', 'A Magpie Bot snatches scrap: a cheeky metal "clink-caw".'),
  ]),
  // Missiles: no part fires them yet in Spark Runners 2, but the engine still knows how (src/systems/missiles.ts)
  ...section(4, 'Missiles (for later weapons)', [
    pointedShot('player-missile', [16, 40], 'Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. The Mini Boom Wingbot fires it too, shown at 70% (11 × 28 units).', 'designer'),
    sfx('missile-launch', '0.3', 'Boom Tube fires: a soft "thunk" then a rising whoosh.'),
    sfx('boom', '0.3', 'A missile goes boom: a punchy pop, smaller than a robot bursting.'),
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 3: story + galaxy map (M5)
// ---------------------------------------------------------------------------

const PLANETS: [string, string][] = [
  ['rustfall', 'Rustfall: orange desert planet with scrap-heap rings.'],
  ['glowshroom', 'Glowshroom Bog: a round, dark-teal swamp planet with fat glowing mushrooms growing out of its edge and lily-pad continents. Same size and drawing style as planet-rustfall.'],
  ['emberforge', 'Ember Forge: a dark volcanic planet with warm orange lava cracks and one chimney puffing a smoke ring. Same size and drawing style as planet-rustfall.'],
  ['carnival', 'Carnival Comet: a small icy comet with a striped big-top tent and a Ferris wheel on it, strings of light bulbs all round (half of them missing), and a long soft tail of confetti. Same size and drawing style as planet-rustfall.'],
  ['cloudtop', 'Cloudtop Isles: a round blue planet that is nearly all cloud, with little green islands floating above it and one tall red-and-white lighthouse (dark) on the biggest. Same size and drawing style as planet-rustfall.'],
  ['ark', 'The Lantern Ark: not a planet but a great big round flying house-ship, patched together out of lanterns, prams, chimneys and one piano, with warm light in its little windows and a striped flag. Same size and drawing style as planet-rustfall.'],
  ['darkdrawer', 'The Dark Drawer: an old wooden chest of drawers floating in space, one drawer pulled open a little way with warm light, buttons, string and a tuft of fluff spilling out. Same size and drawing style as planet-rustfall.'],
  ['dawn', 'The Snooze: an enormous four-poster bed floating in space with a patchwork quilt, a big round glowing lump under it (the sun, asleep), gold light leaking out round the edges. Same size and drawing style as planet-rustfall.'],
  ['geode', 'Geode Mines: a dark, lumpy rock planet cracked open on one side like a geode, violet and teal crystals sparkling inside, a tiny wooden mine lift on the edge. Same size and drawing style as planet-rustfall.'],
];

const priority3 = [
  ...section(3, 'Galaxy map', [
    illustration('bg-galaxy-map', 'Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top.', 0x1a1530),
    ...PLANETS.map(([id, desc]) =>
      img(`planet-${id}`, 'map', 512, [140, 140], 'three-quarter', desc, { shape: 'circle', color: WORLD_ACCENT[id as keyof typeof WORLD_ACCENT] }),
    ),
    img('map-node-level', 'map', 256, [112, 112], 'flat', 'Level stop on a world map. The game writes the number or LOCK on it.', { shape: 'circle', color: 0xffffff }),
    img('map-node-level-lit', 'map', 256, [112, 112], 'flat', 'The same level stop, LIT: a level you have cleared. Edited on the same canvas, so it swaps in place.', { shape: 'circle', color: 0xffd27a }),
    img('map-node-secret', 'map', 256, [96, 96], 'flat', 'Secret level stop: the game writes "???" on it until found.', { shape: 'circle', color: PALETTE.supernovaGold }),
    img('map-node-boss', 'map', 256, [148, 148], 'flat', 'Boss stop: a ring-eye badge. The game may write "!" on it.', { shape: 'circle', color: PALETTE.nullRingEye }),
  ]),
  ...section(3, 'Story pictures', [
    illustration('scene-intro-1', 'Intro 1: Null\'s drones swoop over the Rustfall junkyard at sunset.', LANE),
    illustration('scene-intro-2', 'Intro 2: the hero and the droid bolt the last panel onto the scrap ship.', LANE),
    illustration('scene-intro-3', 'Intro 3: the scrap ship blasts off through falling junk.', LANE),
  ]),
  ...section(3, 'Paint Shop stickers (decals): the same sticker goes on both wings', [
    decal('star', 'Lucky Star: a bold gold star.'),
    decal('zap', 'Zap Bolt: a yellow lightning bolt.'),
    decal('gear', 'Gear Head: a silver gear.'),
    decal('stripes', 'Speed Stripes: two slanted racing stripes.'),
    decal('checker', 'Finish Flag: a little black-and-white checkered flag.'),
    decal('happy-bolt', 'Happy Bolt: the hex head of a bolt, with a big smile and two dot eyes.'),
    decal('robo-pal', 'Robo Pal: a friendly robot face with round eyes, a smile and an antenna.'),
    decal('spark', 'Super Spark: the Spark Runners badge, a four-pointed gold spark with a white-hot middle.'),
  ]),
  ...section(4, 'Earned stickers (never sold: won by playing, see src/systems/milestones.ts)', [
    decal('bolt-jar', 'Bolt Jar: a glass jar with a red lid, stuffed with silver bolts.'),
    decal('wrench', 'Wrench Master: one big chunky silver wrench, slanted.'),
    decal('treasure-map', 'Treasure Map: a little paper map, a dotted path to a red X.'),
    decal('chip-reader', "Bedtime Reader: a tiny midnight-blue diary with a glowing cream star on the cover (Dot's Night-Light Log)."),
    decal('close-call', 'Close Call: a pink robot bullet zooming past, three white whoosh lines behind it.'),
    decal('not-a-scratch', 'Not a Scratch: a shiny blue shield with a big green check mark.'),
    decal('boss-buster', "Boss Buster: a boss's gold crown, knocked crooked, with a crack."),
    decal('star-collector', 'Star Collector: three gold stars in a row, the middle one bigger.'),
    decal('vroom', 'Vroom!: a mint-green racing helmet with a white stripe and two speed lines behind it.'),
    decal('gold-cup', 'Champion: a big shiny gold cup with two handles and a star on it.'),
  ]),
  ...section(3, 'Paint guides (optional: paint colors are made by code, which finds the amber enamel by itself)', [
    ...['scrapper', 'dune-hopper', 'tin-turtle'].flatMap((id) => ([1, 2, 3, 4] as const).map((look) => paintGuide(id, look))),
  ]),
  ...section(1, 'Lost Stars and Night-Light Logs', [
    pickup('lost-star', 56, 'A Lost Star, free at last: a plump five-point star, cream and gold with a warm glow inside, a sleepy happy face. Round corners. It floats up off the screen, home to the Spark Station.', 0xffe9a8),
    icon('icon-night-log', "Night-Light Log: one page of Dot's bedtime diary: a small, round-cornered midnight-blue book with a glowing cream star on the cover and a ribbon bookmark. Shown on the Logs screen (56 units), faded until found."),
    pickup('night-log', 44, 'Night-Light Log pickup, as it floats in a level: the same little diary, glowing softly cream.', PALETTE.nullRingEye),
  ]),
  ...section(4, 'Rare power-ups (code draws these; art optional)', [
    img('pickup-full-blast', 'pickups', 128, [52, 52], 'top-down',
      'Full Blast pickup (every gun at full power for 10 seconds): a round orange #FF9A3C badge with three white up-arrows stacked inside, on a soft orange glow. Also shown smaller as the badge on a robot that carries it.',
      { shape: 'circle', color: 0xff9a3c }, { maker: 'code' }),
    img('pickup-shimmer-shell', 'pickups', 128, [52, 52], 'top-down',
      'Shimmer Shell pickup (nothing can hurt you for 5 seconds): a see-through pink #FF8FD8 bubble with pink, cyan and gold stripes and a white star inside, on a soft pink glow.',
      { shape: 'circle', color: 0xff8fd8 }, { maker: 'code' }),
    img('pickup-zoom-juice', 'pickups', 128, [52, 52], 'top-down',
      'Zoom Juice pickup (your ship zips twice as fast for 20 seconds): a lime-green #9FE04A juice bottle with a red cap and a white up-arrow, with white speed lines behind it, on a soft green glow.',
      { shape: 'circle', color: 0x9fe04a }, { maker: 'code' }),
  ]),
];

// ---------------------------------------------------------------------------
// Sounds (not for the ChatGPT designer; code makes beep placeholders first)
// ---------------------------------------------------------------------------

const sounds = [
  ...section(1, 'Sounds: first playable', [
    sfx('shot', '0.1', 'Player cannon shot (soft, plays very often).'),
    sfx('hit', '0.1', 'Bullet hits a robot.'),
    sfx('explode', '0.4', 'Robot bursts into scrap: clanky pop, not scary.'),
    sfx('pickup-scrap', '0.2', 'Scrap collected: a bright clink.'),
    sfx('pickup-power', '0.4', 'Power-up collected.'),
    sfx('shield-hit', '0.2', 'Shield takes a hit.'),
    sfx('armor-hit', '0.3', 'Armor takes a hit (clunk).'),
    sfx('ui-tap', '0.1', 'Button tap.'),
  ]),
  ...section(2, 'Sounds: Hangar + Rustfall', [
    sfx('ui-buy', '0.4', 'Bought an item: ka-ching with clanks.'),
    sfx('ui-sell', '0.3', 'Sold an item.'),
    sfx('ui-error', '0.3', 'Not enough scrap / can\'t do that.'),
    sfx('droid-blip-1', '0.3', 'Droid "voice" blip, used on every dialogue line (variation 1).'),
    sfx('droid-blip-2', '0.3', 'Droid voice blip (variation 2).'),
    sfx('droid-blip-3', '0.3', 'Droid voice blip, panicky (variation 3).'),
    sfx('warp-detected', '1.0', 'WARP DETECTED! alarm, exciting not scary.'),
    sfx('spark-burst', '1.0', 'Spark Burst whoosh that clears the screen.'),
    sfx('boss-warning', '2.0', 'Boss incoming siren.'),
    sfx('level-clear', '2.0', 'Level complete fanfare.'),
    music('hangar', 'The Hangar and most menus: a bouncy workshop groove with a ukulele and a plucked bass. On a lot, so it must be easy company.'),
    music('rustfall', 'Rustfall: a surf guitar and a banjo racing across the desert.'),
    music('boss', 'The big bosses without a song of their own: heavy brass, stomping drums, heroic chorus.'),
    music('mini', 'The middle-sized bosses: cheeky ska brass. Mighty silly, not mighty.'),
    music('canyon', 'Lantern Canyon: somebody whistling, clip-clop drums, and lots of echo.'),
    music('storm', 'Scrap Storm: a very fast barn dance with a fiddle.'),
    music('den', 'Sneaking up on a boss: a tiptoeing bassoon and a nosy xylophone.'),
    { ...music('victory', 'Level clear: a brass fanfare (about 6 seconds, does not loop).'), seconds: '6', loop: false },
  ]),
  ...section(3, 'Sounds: story + map', [
    music('title', 'Title theme: a music box in the dark, then BOOM, the whole band. Its chorus is the Night-Light song played fast.'),
    music('holiday', 'Title screen in December: a wobbly brass band with sleigh bells. A brand new tune, not a carol.'),
    music('map', 'Galaxy map: a flute and a harp, full of wonder. The Night-Light song is hidden in the middle.'),
    music('station', 'Lantern Station: cosy, swinging slippers-and-cocoa jazz.'),
    sfx('power-stall', '0.5', 'Power Core runs dry: a sad engine sputter going down (plays rarely).'),
  ]),
  ...section(3, 'Sounds: boss parts and signature moves', [
    sfx('boss-clink', '0.1', 'A shot bounces off a boss whose weak points are still on: a tiny bright metal "clink!" (plays a lot, so keep it quiet).'),
    sfx('boss-move', '0.4', 'A boss winds up its signature move: a rising "here it comes!" whoop. Exciting, not scary.'),
  ]),
  ...section(1, 'Sounds: Lost Stars, lava and weak spots', [
    sfx('star-free', '1.2', 'A Lost Star gets out of its jar: a cork pop, then a happy twinkle that climbs up and away.'),
    sfx('boing', '0.4', 'A bumper car bounces off you: a big, rubbery cartoon "BOING!".'),
    sfx('gust', '1.2', 'A gust of wind: a big soft whoosh that swells and dies away.'),
    sfx('clap', '0.4', 'CLAP CLAP: two quick, grand hand claps from somebody wearing big gloves.'),
    sfx('crystal', '0.6', 'A crystal pillar shatters: a bright, glassy crash that ends in tinkles. Pretty, not scary.'),
    sfx('twinkle-hit', '0.2', 'A shot dims Twinkle the star: a small, glassy "tink" going down. Sad for half a second, not scary.'),
    sfx('lava-spurt', '0.7', 'A lava vent spurts: a low bubbling "bloop" that turns into a whoosh. Fun, not scary.'),
  ]),
  ...section(4, 'Sounds: rare power-ups', [
    sfx('boost-full-blast', '0.5', 'Grabbed Full Blast: a bright power-up chord that climbs fast, "vwee-OW!"'),
    sfx('boost-shimmer-shell', '0.5', 'Grabbed Shimmer Shell: a sparkly, twinkling chime, like a magic bubble.'),
    sfx('boost-zoom-juice', '0.5', 'Grabbed Zoom Juice: a quick rising "zwoop!" with a little slurp at the start.'),
    sfx('boost-end', '0.3', 'A rare power-up ran out: a short, soft falling "bwoop".'),
  ]),
  ...section(4, 'Sounds: close calls and rewards', [
    sfx('close-call', '0.1', 'A robot bullet just missed: a tiny, bright "tink" whoosh. Plays a lot when weaving, so keep it very soft.'),
    sfx('unlock', '0.8', 'A new paint or sticker is earned: a happy little fanfare, three rising notes and a sparkle.'),
  ]),
];

// ---------------------------------------------------------------------------
// The full list
// ---------------------------------------------------------------------------

// Rustfall's art came first, so it lives above with the shared art. Newer worlds
// keep their own list in their folder (e.g. src/data/worlds/rustfall/assets.ts).
/**
 * CHRISTMAS (version 2.6, ORDER19): shown only in December. Each "-holiday"
 * picture is an edit of the usual one, and is shown in its place
 * (src/systems/holiday.ts, src/game/art.ts).
 */
const XMAS = 'Christmas version, shown only in December: an edit of the usual picture, same canvas and place.';
const holidayPortrait = (who: string, mood: string, extra: string) => portrait(who, `${mood}-holiday`, `${XMAS} ${extra}`);
const christmas = [
  ...section(4, 'Christmas: the pilots and Sprocket', [
    holidayPortrait('hero-1', 'neutral', 'An orange-and-cream knitted bobble hat pushed back, a chunky cream scarf.'),
    holidayPortrait('hero-2', 'neutral', 'A green knitted hat with ear flaps; goggles and woolly collar kept.'),
    holidayPortrait('hero-3', 'neutral', 'A red beanie worn far back so the pale streak shows, a striped scarf.'),
    holidayPortrait('hero-4', 'neutral', 'A knitted ear warmer, the green scarf with red stripes and holly.'),
    holidayPortrait('hero-5', 'neutral', 'A blue knitted hat under the radio headset, a jingle bell on the aerial.'),
    holidayPortrait('hero-6', 'neutral', 'Fluffy cream earmuffs, snowflakes in the ponytail.'),
    ...['neutral', 'happy', 'worried', 'panic'].map((mood) =>
      holidayPortrait('droid', mood, 'Sprocket in a striped knitted hat with the aerial poking through, and a long scarf.')),
  ]),
  ...section(4, 'Christmas: old friends', [
    ...['neutral', 'happy', 'worried'].map((mood) => holidayPortrait('kestrel', mood, 'Old Kestrel in a fleece-lined pilot cap and a thick knitted scarf.')),
    ...['happy', 'worried'].map((mood) => holidayPortrait('vega', mood, 'Vega in a purple bobble hat with her goggles over it, a scarf flying out behind.')),
    ...['happy', 'worried'].map((mood) => holidayPortrait('dot', mood, 'Dot with a teeny knitted hat on the glass dome.')),
    ...['neutral', 'happy', 'worried'].map((mood) => holidayPortrait('candela', mood, 'Countess Candela with tiny colored bulbs round her lampshade and a sprig of holly.')),
  ]),
  ...section(4, 'Christmas: ships, robots, presents and stickers', [
    img('holiday-ship-hat', 'fx', 256, [32, 32], 'top-down', 'A red knitted bobble hat seen from straight above. Every ship wears it on its cockpit in December (src/game/ShipModel.ts).', { shape: 'circle', color: 0xff4426 }),
    img('holiday-ship-scarf', 'fx', [256, 512], [32, 64], 'top-down', 'A red-and-white striped scarf seen from above, trailing down behind the ship from the top middle of the canvas.', { shape: 'rect', color: 0xff4426 }),
    img('holiday-bow-red', 'fx', 128, [28, 28], 'top-down', 'A shiny red ribbon bow seen from above. Some robots wear one in December.', { shape: 'circle', color: 0xff4426 }),
    img('holiday-bow-green', 'fx', 128, [28, 28], 'top-down', 'The same bow in green.', { shape: 'circle', color: 0x7fe36b }),
    pickup('present', 44, 'A present: a small red box with a gold bow, a bolt peeking out. A robot with a bow drops it; it is full of scrap.', 0xff4426),
    pickup('present-big', 52, 'A big present: a green box, lid lifting, scrap bursting out. Tough robots with a bow drop it.', 0x7fe36b),
    decal('snowflake', 'Snowflake: a white-and-blue snowflake made of six little wrenches.'),
    decal('present', 'Present: a red present with a gold bow.'),
    decal('mitten', 'Mitten: one fat knitted red mitten with a white cuff.'),
  ]),
  ...section(4, 'Christmas: screens and logo', [
    illustration('bg-title-holiday', `${XMAS} Snow everywhere, and a Christmas tree built from scrap beside the launch pad.`, LANE),
    illustration('bg-hangar-holiday', `${XMAS} A garland, a little scrap tree and a work-sock stocking.`, LANE),
    illustration('bg-menu-night-holiday', `${XMAS} Snow on the ground and rooftops, wreaths on the doors.`, LANE),
    ui('ui-logo-holiday', [1024, 512], [840, 420], `${XMAS} Snow along the tops of the letters and the lantern, and a sprig of holly.`),
  ]),
  ...section(4, 'Christmas: the Spark Station rooms', STATION_PICTURES.map(([id]) =>
    img(`station-${id}-holiday`, 'backgrounds', [1024, 364], [344, 122], 'front', `${XMAS} One or two Christmas touches in the ${id} room.`,
      { shape: 'rect', color: 0x7a4e3a }),
  )),
];

const bought: Asset[] = [...priority1, ...priority2, ...newWeapons, ...priority3, ...christmas, ...sounds, ...WORLD_ASSETS];

/**
 * The same picture, gone gold: an evolved cannon's, or a mastered ship's. It has
 * the old picture's size and place on screen, and until the real art arrives the
 * game gold-plates the old picture (src/systems/goldPlate.ts).
 */
function goldVersion(from: string, key: string, group: string, desc: string, maker: Maker = 'designer'): ImageAsset {
  const old = bought.find((a): a is ImageAsset => a.kind === 'image' && a.key === from);
  if (!old) throw new Error(`No picture called "${from}" to make "${key}" from`);
  return { ...old, key, file: old.file.replace(`${from}.png`, `${key}.png`), group, priority: 4, maker, desc, goldFrom: from };
}

/** Each evolved Nose Cannon: its shop icon, the gun on the ship's nose, and its shot (src/data/evolutions.ts). */
const evolvedCannons: ImageAsset[] = EVOLUTIONS.flatMap((e) => {
  const cannon = NOSE_CANNONS.find((n) => n.id === e.cannon)!;
  const group = 'Evolved Nose Cannons (an edit of the old picture, grown up and golden)';
  const gold = (from: string, desc: string, maker?: Maker) => goldVersion(from, evolvedArt(from), group, desc, maker);
  return [
    gold(cannon.icon, `"${e.name}", what the ${cannon.name} evolves into: ${e.look}. Start from ${cannon.icon}, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. ${ICON_USE}`),
    ...(cannon.mount ? [gold(cannon.mount, `"${e.name}", bolted onto the nose: a tiny, simple version of its icon (${e.look}), pointing UP. Same canvas, size and center as ${cannon.mount}.`)] : []),
    ...(e.plain ? [] : [gold(cannon.shotSprite, `"${e.name}" shot: ${cannon.shotSprite} with a gold middle. Keep its cyan rim.`, 'code')]),
  ];
});

/** Each ship's fifth look, for scrapping 500 robots with it. */
const masteredShips: ImageAsset[] = HULLS.map((h) =>
  goldVersion(h.sprites[3], masteredSprite(h.sprites), 'Mastered ships (look 5)',
    `${h.name}, LOOK 5 "Mastered": an edit of ${h.sprites[3]} on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint.`));

export const ASSETS: Asset[] = [...bought, ...evolvedCannons, ...masteredShips];

/** Is there a picture (or sound) with this name in the list? */
export const hasAsset = (key: string): boolean => ASSETS.some((a) => a.key === key);

/** Finds an asset by key. Throws if the key is misspelled, so typos are caught early. */
export function getAsset(key: string): Asset {
  const found = ASSETS.find((a) => a.key === key);
  if (!found) throw new Error(`No asset called "${key}" in src/data/assets.ts`);
  return found;
}
