# Spark Runners 2: Asset List

> **Generated file.** Don't edit by hand. It is made from `src/data/assets.ts` by `npm run assets`.
> ✅ means the file is already in `public/assets/`.

This is the handoff between the programmer (Claude Code) and the designer (ChatGPT).
Every picture the game needs is listed here with its exact filename and size.

## Progress

| Priority | Designer files | Delivered |
|---|---|---|
| 1 | 40 | 40 |
| 2 | 106 | 106 |
| 3 | 18 | 18 |
| 4 | 46 | 38 |

## Rules for every picture

**Style.** "Junkyard Comic", as approved in Design Review 01. Read `design/feedback-01.md` for the changes.

**Format.**
- PNG, sRGB.
- Real transparency wherever the Alpha column says yes: no checkerboard drawn in, no white fringe, no background.

**Canvas.**
- Sprites sit on a square canvas, centered, with about 10% empty padding on every side.
- The object should reach the padding on its longest side.
- For the hero ship, the **pod** is at the exact center, because that is where the hitbox goes.

**Size.**
- Deliver the size listed.
- Close is OK, and so is 1024×1024 for anything square. A prep script trims, pads and resizes.
- Draw details to suit the **On screen** size: a 64-unit robot is tiny, so a bold silhouette matters more than rivets.

**Facing.**
- The player ship and Wingbots face **up** the screen.
- Null's robots and bosses face **down**, toward the player.
- "Any angle" means the code spins it, so make it round and evenly lit.
- The code never flips or rotates the other sprites.

**Light and shadow.**
- Light always comes from the **top-left**.
- No cast shadows on sprites (the code adds drop shadows). Ground targets may have a soft contact shadow right under them: the code adds none.
- Keep glows tight.

**Ink.**
- The outline is 2 px *on screen*, or 3 px for bosses and mini-bosses.
- The **Ink** column gives that width in pixels on the delivered picture.
- If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.

**Sets that must line up.** These must share the same canvas, center and footprint:
- Hull looks 1–4.
- Boss poses (base / attack / damaged).

Make the later images as edits of the first one.

**Hull paint.**
- Main panels use enamel #F6A436 plus one flat shadow tone only. No gradients.
- The game repaints those two tones for paint jobs. Don't use them anywhere else (lights, trim, stripes).
- Patches, canopy, guns and engines use other colors, not orange or strong yellow. They keep their colors under any paint.
- Keep the middle of each wing simple: stickers go there.

**Robots.**
- Gunmetal #66557F with a light top plane #B3A3D3 on the upper-left faces, so they show up on dark lanes.
- One ring eye, #C59BF0.

**Shots.**
- Player shots: white core, cyan #43EDFF.
- Enemy shots: white-hot center, pink #FF9FBD fill, #FF428D rim.
- Both get a thin dark #211A2B outer ring.

**Backgrounds.**
- The far layer is 1024×1536 and **must tile top-to-bottom**.
- Keep the center lane dark and low-detail; bright color only near the edges.
- Some levels add a mid layer: 1024×1536, see-through, tiling top-to-bottom, covering only the outer edges (its middle is fully transparent).
- Props are separate transparent pictures that the game scatters along the edges.

**Animation.** None needed. The code does bobbing, tilting, flashing, flame flicker and explosions (from the debris pieces).

**Filenames.** Use them exactly as listed, all lowercase. Paths below are inside `public/assets/` (the app icon goes in `public/pwa/`).

**Palette.**

| Name | Hex |
|---|---|
| outline | #211A2B |
| heroEnamel | #F6A436 |
| heroPatch | #E46A53 |
| canopy | #2C8C89 |
| nullGunmetal | #66557F |
| nullGunmetalLight | #B3A3D3 |
| nullRingEye | #C59BF0 |
| playerShot | #43EDFF |
| enemyShotFill | #FF9FBD |
| enemyShotRim | #FF428D |
| rustfallLane | #794638 |
| supernovaGold | #FFD277 |
| accent: rustfall | #C78458 |

## Priority 1: first playable (M1–M2). Make these first, top to bottom.

### Player ship

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-scrapper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull, LOOK 1 "Junk": a clear little starfighter (tapered nose, teal canopy, two wings, engine at the bottom center) told in scrap: patches, tape, one odd-colored wing panel. No flame. |
| ✅ | `fx/fx-thruster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Thruster flame pointing DOWN: white-cyan core, amber edge. The game flickers and stretches it behind every ship. |

### Rustfall robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-drone.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Null Drone (from your concept). The basic robot: flies down, fires single pink discs. Symmetric, angular, one ring eye. |
| ✅ | `enemies/enemy-rustfall-swooper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Swooper. Flies in V formations and swoops in curves. Arrowhead body, point facing down. |
| ✅ | `enemies/enemy-rustfall-crawler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Crawler. Tank-tread ground robot riding the dunes. Body only: its gun is the separate turret below. |
| ✅ | `enemies/enemy-rustfall-crawler-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Crawler turret: round dome with one short barrel pointing DOWN. The game rotates it to aim at the player. |
| ✅ | `enemies/enemy-rustfall-sawbot.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Sawbot. Spinning buzz-saw robot that zig-zags and fires rings of discs. Must look right at any angle. |
| ✅ | `enemies/enemy-rustfall-hauler.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Hauler. Big, slow, armored cargo robot. Fires 3-shot spreads and drops lots of scrap. |

### Rustfall background

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-rustfall-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall ground (far layer). Dark clay #794638 center lane with low detail; lighter dunes #C78458 toward the edges. Must tile top-to-bottom. |
| ✅ | `props/prop-rustfall-tires.png` | 512×512 | 192×192 | 5 px | top-down | yes | Stack of 3–4 old tires. |
| ✅ | `props/prop-rustfall-gear.png` | 512×512 | 192×192 | 5 px | top-down | yes | Giant gear half-buried in sand. |
| ✅ | `props/prop-rustfall-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | Wrecked hover-truck seen from above. |
| ✅ | `props/prop-rustfall-tower.png` | 512×512 | 192×192 | 5 px | top-down | yes | Scrap tower: piled panels and pipes. |
| ✅ | `props/prop-rustfall-pipes.png` | 512×512 | 192×192 | 5 px | top-down | yes | Tangle of rusty pipes. |
| ✅ | `props/prop-rustfall-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | Sandstone rock with rust streaks. |

### Pickups

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pickups/pickup-scrap.png` | 128×128 | 36×36 | 7 px | top-down | yes | Scrap: a bolt and a nut. The most common drop. |
| ✅ | `pickups/pickup-scrap-big.png` | 128×128 | 52×52 | 5 px | top-down | yes | Big scrap cache: a little crate bursting with parts. |
| ✅ | `pickups/pickup-power.png` | 128×128 | 44×44 | 6 px | top-down | yes | Weapon power-up: a glowing cyan chip with an up arrow. |
| ✅ | `pickups/pickup-shield.png` | 128×128 | 44×44 | 6 px | top-down | yes | Shield refill: a small blue dome. |
| ✅ | `pickups/pickup-repair.png` | 128×128 | 44×44 | 6 px | top-down | yes | Armor repair: a wrench crossed over a patch plate. |
| ✅ | `pickups/pickup-spark-shard.png` | 128×128 | 44×44 | 6 px | top-down | yes | Spark shard: warm gold-white crystal with a soft glow. Fills the Spark meter. |

### Effects

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `fx/fx-debris-bolt.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a bolt. Robots burst into these. |
| ✅ | `fx/fx-debris-nut.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a hex nut. Robots burst into these. |
| ✅ | `fx/fx-debris-gear.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a small gear. Robots burst into these. |
| ✅ | `fx/fx-debris-plate.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a bent gunmetal plate. Robots burst into these. |
| ✅ | `fx/fx-debris-spring.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a coiled spring. Robots burst into these. |
| ✅ | `fx/fx-pop.png` | 256×256 | 96×96 | 5 px | top-down | yes | Explosion pop: chunky comic star-burst flash with a white-yellow center. No fire or smoke. |
| ✅ | `fx/fx-spark.png` | 128×128 | 16×16 | 16 px | top-down | yes | Tiny bright spark glint, used for hits and sparks. |

### HUD icons

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/hud-armor.png` | 128×128 | 36×36 | 7 px | flat | yes | Armor: a riveted hull plate. |
| ✅ | `ui/hud-shield.png` | 128×128 | 36×36 | 7 px | flat | yes | Shield: a blue dome. |
| ✅ | `ui/hud-energy.png` | 128×128 | 36×36 | 7 px | flat | yes | Energy: a lightning bolt. |
| ✅ | `ui/hud-scrap.png` | 128×128 | 36×36 | 7 px | flat | yes | Scrap: a bolt and a nut. |
| ✅ | `ui/hud-spark.png` | 128×128 | 36×36 | 7 px | flat | yes | Spark meter: a gold spark. |

### Touch buttons

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/ui-round-button.png` | 256×256 | 96×96 | 5 px | flat | yes | Round touch button base with a chunky rim. Symbols sit on top. |
| ✅ | `ui/ui-round-button-pressed.png` | 256×256 | 96×96 | 5 px | flat | yes | The same button, pressed in (darker, rim lower). |
| ✅ | `ui/icon-btn-pause.png` | 128×128 | 48×48 | 5 px | flat | yes | Pause symbol. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-btn-spark.png` | 128×128 | 48×48 | 5 px | flat | yes | Spark Burst symbol: a big spark. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-tailmode-back.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "shoot back" mode: an arrow pointing down. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-tailmode-sides.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "shoot sides" mode: arrows pointing left and right. White symbol with a dark outline; sits on a round button. |

### Shots (code draws these; art optional)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `bullets/shot-player-dash.png` | 128×128 | 8×28 | — | top-down, any angle | yes | *Code draws it; art optional:* Player shot: white core, cyan #43EDFF dash, thin dark edge. |
| ⬜ | `bullets/shot-enemy-disc.png` | 128×128 | 18×18 | — | top-down, any angle | yes | *Code draws it; art optional:* Enemy shot: white-hot center, pink #FF9FBD disc, hot-pink #FF428D rim, thin dark outer ring. |

### App icon

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pwa/pwa-icon.png` | 1024×1024 | full screen | — | flat | **solid** | Home-screen app icon: the hero ship on Rustfall clay. NOT transparent: iOS needs a solid square. Keep it simple and bold. |

## Priority 2: Hangar + Rustfall complete (M3–M4)

### Player hulls

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-scrapper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-scrapper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-scrapper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-dune-hopper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 1 "Junk": a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed. |
| ✅ | `ships/hull-dune-hopper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-dune-hopper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-dune-hopper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-tin-turtle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 1 "Junk": a wide, armored shell-shaped fighter with a stubby nose and two engines, dented. |
| ✅ | `ships/hull-tin-turtle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-tin-turtle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-tin-turtle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |

### Wingbots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/wing-buzz-drone.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-rocket-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/mount-nose-scatter-pipe.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Scatter Pipe, bolted onto the ship's nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-bolt-driver.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Bolt Driver, bolted onto the nose: one fat barrel on a coral block (like its shop icon), a glowing cyan ring at the muzzle. Sits over the nose tip. |
| ✅ | `ships/mount-tail-back-blaster.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | Back Blaster, bolted onto the back of the ship: a small round turret with a barrel pointing DOWN (backwards). |
| ✅ | `bullets/shot-rocket.png` | 128×128 | 14×32 | 8 px | top-down, faces UP | yes | Rocket from the Rocket Pod, nose up (the game rotates it as it homes). |

### Shop icons: Rustfall items

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-rivet-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Rivet Blaster": starter cannon that fires straight rivets. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-scatter-pipe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Scatter Pipe": fans shots out in a spread. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-back-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Back Blaster": shoots behind you, or out to the sides. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-tin-dome.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Tin Dome": starter shield, small and slow to recharge. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-hubcap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Hubcap": holds more and recharges faster. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-battery-can.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Battery Can": starter core, barely enough energy. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-dynamo.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Dynamo": more energy for bigger guns. Cadet pilots start with it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-bolt-driver.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Bolt Driver": a chunky rivet gun that fires big bolts that punch through robots. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-turbo-kettle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Turbo Kettle": a souped-up kettle-shaped reactor with a whistle. Lots of energy. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Rustfall robots: new for M3

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-zapper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Zapper. Fast, narrow dive robot: rushes down, stops, fires a quick double zap, rushes off. Twin prongs at the front. |
| ✅ | `enemies/enemy-rustfall-bunker.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Bunker. A squat armored pillbox dug into the sand (ground robot). Body only: it uses the Crawler turret as its gun. |
| ✅ | `enemies/enemy-rustfall-glint.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Glint Drone (SECRET). A small, shiny GOLD drone with sparkles and little fins. It never shoots, just zig-zags away. Kids must spot it instantly: the shiniest thing on screen. |
| ⬜ | `bullets/shot-player-pellet.png` | 128×128 | 14×14 | — | top-down, any angle | yes | *Code draws it; art optional:* Scatter Pipe pellet: small round cyan pellet with a white center. |
| ⬜ | `bullets/shot-player-bolt.png` | 128×128 | 12×40 | — | top-down, any angle | yes | *Code draws it; art optional:* Bolt Driver bolt: long, thick cyan bolt with a white core. |

### Background layers (parallax: far layers scroll slowly, near ones fast)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-rustfall-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Rustfall MIDDLE layer, transparent: dune ridges and half-buried scrap hugging both edges (outer 20% each side), the middle fully see-through. Must tile top-to-bottom. Scrolls faster than the ground. |
| ✅ | `backgrounds/bg-rustfall-canyon.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Rustfall CANYON layer, transparent: tall layered rock walls seen from above along both edges (outer 22% each side), with scrap stuck in them. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `fx/fx-cloud.png` | 512×512 | 420×420 | 2 px | top-down | yes | Soft cloud SHADOW seen from above: a fuzzy dark blob. The game makes it see-through and drifts it over the level. |

### Level looks: every Rustfall level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-canyon-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CRAWLER CANYON ground (level 2). Deep red-brown rock floor seen from above: cracked slabs, a dry riverbed of pebbles down the middle lane, mining-cart tracks. Cooler and darker than the dunes, with purple shadows. Must tile top-to-bottom; keep the middle lane low-detail. |
| ✅ | `backgrounds/bg-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | SCRAP STORM ground (level 3). Grey-olive storm flats seen from above: wet cracked mud, dark rain puddles with light rims, scattered metal shards, tire tracks. Gloomy and cold, NOT orange. Tiles top-to-bottom; calm middle lane. |
| ✅ | `backgrounds/bg-foundry-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | SCRAPJAW'S DEN ground (level 4). The floor of a huge junk foundry: dark riveted steel plates, floor grates, yellow-black hazard stripes near the edges, and glowing orange molten-metal channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-foundry-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | SCRAPJAW'S DEN middle layer, transparent: steel girders, catwalks and pipes along both edges (outer 20% each side) seen from above, middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-canyon-boulder.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: a big red boulder with darker strata lines. |
| ✅ | `props/prop-canyon-drill.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: one of Null's mining drills, a robot rig with a big drill bit pointing down into the rock. |
| ✅ | `props/prop-canyon-minecart.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: an old mine cart full of glowing ore, on a short piece of track. |
| ✅ | `props/prop-canyon-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: a cluster of pale cyan crystals growing out of the rock. |
| ✅ | `props/prop-canyon-scaffold.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: wooden-and-metal mining scaffold with a little ladder. |
| ✅ | `props/prop-storm-rod.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a tall lightning-rod tower, with a little spark at the top. |
| ✅ | `props/prop-storm-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a broken satellite dish tilted on its side. |
| ✅ | `props/prop-storm-fence.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a bent, broken chain-link fence section. |
| ✅ | `props/prop-storm-heap.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a soggy scrap heap with a puddle around it. |
| ✅ | `props/prop-storm-tower.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a wrecked radio tower lying on its side. |
| ✅ | `props/prop-foundry-stack.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a smokestack seen from above (round opening, soot ring, a puff of grey smoke). |
| ✅ | `props/prop-foundry-crusher.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a car-crusher press with heavy jaws. |
| ✅ | `props/prop-foundry-conveyor.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a short conveyor belt carrying scrap. |
| ✅ | `props/prop-foundry-barrels.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a group of oil barrels, one glowing orange. |
| ✅ | `props/prop-foundry-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a red warning beacon on a post (the game makes it blink). |
| ✅ | `props/prop-foundry-crane.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: an overhead crane arm with a hook and a hanging crate. |

### Cockpit dashboard

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/ui-cockpit.png` | 1536×320 | 768×160 | 4 px | flat | yes | The cockpit dashboard along the bottom of the screen (see design/hud-cockpit.svg). Riveted dark console, amber trim, a raised screen housing in the middle. Leave the recessed panels plain: the game draws the bars, buttons and text on top. |

### Story characters (the story scenes start in M3)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-kestrel-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Old Kestrel (name may change): gruff old junkyard owner and retired ace pilot. Goggles on the forehead, big gloves. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, secretly proud (trying not to smile). Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, neutral: cold, sleek robot brain with a huge ring eye. Dramatic, not scary. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, smug. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, glitching and annoyed. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-scrapjaw-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Scrapjaw, Null's boss on Rustfall: a huge junk robot that is mostly jaw. Silly-menacing, matches the boss sprite. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Hangar slot icons (each sets the shape family for its category)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/slot-hull.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Hull slot: a simple ship silhouette. |
| ✅ | `ui/slot-nose.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Nose Cannon slot: a stubby cannon barrel pointing up. |
| ✅ | `ui/slot-tail.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Tail Gun slot: a small turret with a backward arrow. |
| ✅ | `ui/slot-shield.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Shield Core slot: a domed emitter. |
| ✅ | `ui/slot-power.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Power Core slot: a glowing reactor cylinder. |
| ✅ | `ui/slot-wing-left.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Left Wingbot slot: a little drone with a left arrow. |
| ✅ | `ui/slot-wing-right.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Right Wingbot slot: a little drone with a right arrow. |

### Screens and UI

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-hangar.png` | 1024×1536 | full screen | — | illustration | **solid** | The Hangar: a cozy junkyard workbench full of parts (borrowing Tin Toy Turbo's idea). Keep the middle calm; UI sits on top. |
| ✅ | `backgrounds/bg-title.png` | 1024×1536 | full screen | — | illustration | **solid** | Title screen: the scrap ship launching from the Rustfall junkyard at dusk, Null drones on the horizon. Leave the top third clear for the logo. |
| ✅ | `ui/ui-logo.png` | 1024×512 | 560×280 | 4 px | flat | yes | SPARK RUNNERS title logo. Chunky, scrappy, junkyard-comic lettering with a spark. |
| ✅ | `ui/ui-panel.png` | 256×256 | stretches (keep 48 px border) | — | flat | yes | Stretchable panel (9-slice) for windows and the results screen. Plain middle. |
| ✅ | `ui/ui-card.png` | 256×256 | stretches (keep 40 px border) | — | flat | yes | Stretchable shop item card (9-slice). Plain middle. |
| ✅ | `ui/ui-button.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | Stretchable text button (9-slice). |
| ✅ | `ui/ui-button-pressed.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | The same text button, pressed in. |

### Rustfall bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-rustfall-magnet-crane.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Magnet Crane mini-boss: robot crane with a big electromagnet that pulls scrap (and you) toward it. |
| ✅ | `bosses/boss-rustfall-scrapjaw.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw: giant salvage crawler with huge scoop jaws. Base pose, jaws closed. |
| ✅ | `bosses/boss-rustfall-scrapjaw-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw, jaws wide open. Make it as an edit of the base pose so it lines up exactly. |
| ✅ | `bosses/boss-rustfall-scrapjaw-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw, battered: dents, loose panels, sparks. Same pose and canvas as the base. |

### Rustfall boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-rustfall-scrapjaw-plate.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | Scrapjaw's jaw armor plate (a WEAK POINT): a chunky steel plate shaped like a shield, bolted over his LEFT orange jaw, with caution stripes and rust. The game mirrors it for the right jaw. Shoot both off before his middle can be hurt. |
| ✅ | `bosses/bosspart-rustfall-scrapjaw-chomper.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | Scrapjaw's chomper: a small pair of orange scoop jaws snapped shut (like his big ones), teeth in the middle, a steel ring at the TOP where the chain hooks on. He fires it at you on a chain and reels it back. Faces down. |
| ✅ | `bosses/bosspart-rustfall-junk.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A lump of junk Scrapjaw drops: a round ball of scrap and gears with a bent pipe, and a caution-yellow light on top (the game blinks it before it pops into shots). Round and evenly lit; NOT pink. |

### Rustfall secrets (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-drone-odd.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp. |
| ✅ | `props/prop-rustfall-cracked-wall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Cracked scrap wall with a dark gap you could just fly through. |
| ✅ | `fx/fx-spark-glow.png` | 256×256 | 96×96 | 5 px | top-down | yes | Faint Spark glow hinting at a secret: a very soft gold shimmer. |
| ✅ | `pickups/pickup-spark-key.png` | 128×128 | 44×44 | 6 px | top-down | yes | Spark Key: one of 3 hidden keys. A gold key with a spark in its handle. |
| ✅ | `enemies/enemy-secret-vacuum.png` | 512×512 | 224×224 | 7 px | top-down, any angle | yes | Sir Lintsalot: a GIANT round robot vacuum, the boss of the Junk Dimension. Dial on top, a dust hole at the front (bottom) and spinning side brushes at the lower left and right (his guns, and weak points the game bolts on: see the Junk Dimension boss parts). Redrawn at 512 in brief 11. |
| ✅ | `backgrounds/bg-rustfall-night-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall at night for the secret level (your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules. |

### Droid sidekick (name to be decided)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-droid-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid sidekick, neutral. Nervous-but-brave co-pilot. Must not look like any famous movie droid. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, happy. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-panic.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, full panic (for "WARP DETECTED!"). Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Hero avatars (6 choices; range of skin tones, hair, gender-neutral flight suits)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-hero-1-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 1 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-2-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 2 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-3-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 3 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-4-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 4 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-5-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 5 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-6-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 6 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-wishbone.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-wrench-saw.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-wishbone.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-wrench-saw.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wrench Saw arm, bolted onto the nose: a stubby steel-grey boom pointing UP with a round axle hub at its top end (in the Hangar the blade sits on the hub; in levels it spins a short way ahead of the nose). Sits over the nose tip. |
| ✅ | `bullets/blade-wrench-saw.png` | 256×256 | 72×72 | 7 px | top-down, any angle | yes | Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with pale gold #FFD277 trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit. |
| ⬜ | `bullets/shot-player-chevron.png` | 128×128 | 16×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP. |

### Rustfall ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-rustfall-junk-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Junk Heap: a low heap of rusty scrap on the sand (bent panels, a wheel, bolts, a spring), with bright bits that glint so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post.png` | 512×512 | 96×96 | 11 px | top-down | yes | Gun Post body: a squat round metal post bolted onto a sandy slab, rust streaks and rivets, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Gun Post gun: a small round dome with one short, stubby barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-rustfall-scrap-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Scrap Fort: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a gun slit at the front (the bottom) and one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

## Priority 3: story + galaxy map (M5)

### Galaxy map

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-galaxy-map.png` | 1024×1536 | full screen | — | illustration | **solid** | Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top. |
| ✅ | `map/planet-rustfall.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Rustfall: orange desert planet with scrap-heap rings. |
| ✅ | `map/map-node-level.png` | 256×256 | 112×112 | 5 px | flat | yes | Level stop on a world map. The game writes the number or LOCK on it. |
| ✅ | `map/map-node-secret.png` | 256×256 | 96×96 | 5 px | flat | yes | Secret level stop: the game writes "???" on it until found. |
| ✅ | `map/map-node-boss.png` | 256×256 | 148×148 | 3 px | flat | yes | Boss stop: a ring-eye badge. The game may write "!" on it. |

### Story pictures

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/scene-intro-1.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 1: Null's drones swoop over the Rustfall junkyard at sunset. |
| ✅ | `backgrounds/scene-intro-2.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 2: the hero and the droid bolt the last panel onto the scrap ship. |
| ✅ | `backgrounds/scene-intro-3.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 3: the scrap ship blasts off through falling junk. |

### Paint Shop stickers (decals): the same sticker goes on both wings

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `decals/decal-star.png` | 128×128 | 20×20 | 13 px | top-down | yes | Lucky Star: a bold gold star. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-zap.png` | 128×128 | 20×20 | 13 px | top-down | yes | Zap Bolt: a yellow lightning bolt. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-gear.png` | 128×128 | 20×20 | 13 px | top-down | yes | Gear Head: a silver gear. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-stripes.png` | 128×128 | 20×20 | 13 px | top-down | yes | Speed Stripes: two slanted racing stripes. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-checker.png` | 128×128 | 20×20 | 13 px | top-down | yes | Finish Flag: a little black-and-white checkered flag. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-happy-bolt.png` | 128×128 | 20×20 | 13 px | top-down | yes | Happy Bolt: the hex head of a bolt, with a big smile and two dot eyes. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-robo-pal.png` | 128×128 | 20×20 | 13 px | top-down | yes | Robo Pal: a friendly robot face with round eyes, a smile and an antenna. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-spark.png` | 128×128 | 20×20 | 13 px | top-down | yes | Super Spark: the Spark Runners badge, a four-pointed gold spark with a white-hot middle. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Paint guides (optional: paint colors are made by code, which finds the amber enamel by itself)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `ships/hull-scrapper-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |

### Memory Chips

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-memory-chip.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Memory Chip: a little data chip with a glowing label. Shown on the Chips screen (56 units), faded until found. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `pickups/pickup-memory-chip.png` | 128×128 | 44×44 | 6 px | top-down | yes | Memory Chip pickup, as it floats in a level. |

## Priority 4: worlds 2–6 (M6)

### New weapons and the Thunder Toaster: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-boom-tube.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Boom Tube": a chunky launch tube with a fat missile peeking out of the front and a red-and-white striped tip. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-thunder-toaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Thunder Toaster": a chunky chrome toaster with a lightning bolt on the side and purple sparks crackling out of the bread slots. Lots of energy (the later shop cores make even more). Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-nail-gun.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Nail Gun": a stubby, fast nail gun with a long strip of nails feeding into its side. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-boom-tube.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Boom Tube, bolted onto the nose: one wide round launch tube pointing UP, with a dark opening and a red-and-white hazard stripe around the rim. Sits over the nose tip. |
| ✅ | `ships/mount-nose-nail-gun.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Nail Gun, bolted onto the nose: a short square barrel pointing UP, a nail strip along one side, a tiny glowing cyan muzzle. Sits over the nose tip. |
| ✅ | `bullets/shot-player-missile.png` | 128×128 | 16×40 | 6 px | top-down, faces UP | yes | Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. The Mini Boom Wingbot fires it too, shown at 70% (11 × 28 units). |
| ⬜ | `bullets/shot-player-nail.png` | 128×128 | 6×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Nail Gun nail, point UP: a thin silver nail with a flat head at the bottom and a thin cyan glow around it. |
| ✅ | `ships/wing-saw-bot.png` | 256×256 | 56×56 | 9 px | top-down, any angle | yes | Saw Bot (Wingbot): a little round saw drone, seen from above: a small wrench-tooth saw blade around a round steel-grey body with one cyan eye in the middle. The code spins the whole picture, so keep it round. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-mini-boom.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Mini Boom (Wingbot): a stubby little launcher drone with one fat missile on top, nose up. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-wishbone-jr.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wishbone Jr (Wingbot): a tiny drone with a Y-shaped twin barrel at its front. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### Depth pass: Frostline shop (Snow Owl hull, Snow Globe shield)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-snow-owl-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 1 "Junk": a round, fluffy-looking fighter with broad rounded wings like a snowy owl, two big round cyan "eye" lights on the nose, one engine. Amber enamel body (the game paints it); icy white-blue feather plates on the wing edges and tail. |
| ✅ | `ships/hull-snow-owl-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-snow-owl-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-snow-owl-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-shield-snow-globe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Snow Globe": a glass snow globe sitting on the riveted shield base (like the other Shield Core icons), with a tiny ship and swirling snow inside. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Verdance shop (Tree Frog hull, Thistle Blaster, Firefly Jar)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-tree-frog-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 1 "Junk": a stubby fighter shaped a bit like a frog seen from above: wide head-shaped nose, two bulging canopy "eyes", round sticky toe-pads on its wingtips, two engines. Amber enamel body (the game paints it); leaf-green toe-pads, canopy rims and stripes. |
| ✅ | `ships/hull-tree-frog-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-tree-frog-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-tree-frog-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-nose-thistle-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Thistle Blaster": a green gun with a spiky purple thistle flower at the front and two thorny barrels leaning toward each other. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-thistle-blaster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Thistle Blaster, bolted onto the nose: a leafy green base with two thorny barrels that lean IN toward each other (their shots cross in front of the ship), cyan tips. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-thorn.png` | 128×128 | 10×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Thistle Blaster thorn, point UP: a slim green thorn with a pale tip and a thin cyan glow around it. |
| ✅ | `icons/icon-power-firefly-jar.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Firefly Jar": a glass jar with a cork lid, full of happy glowing green fireflies. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Coral Deep shop (Reef Ray hull, Bubble Popper, Tide Turbine)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-reef-ray-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 1 "Junk": a flat fighter with very wide, smooth wings like a stingray gliding, a long thin tail fin at the back, one engine. Amber enamel body (the game paints it); sea-teal wing edges and tail fin. |
| ✅ | `ships/hull-reef-ray-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-reef-ray-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-reef-ray-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-nose-bubble-popper.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Bubble Popper": a round brass bubble-blower gun with a cyan band, a cluster of shiny bubbles floating out of its mouth. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-bubble-popper.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Bubble Popper, bolted onto the nose: a short round blower pointing UP with a cyan band, a see-through bubble just coming out of the top. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-bubble.png` | 128×128 | 20×20 | — | top-down, any angle | yes | *Code draws it; art optional:* Bubble Popper bubble: a see-through cyan bubble with a white shiny spot. It bobs out, zooms off and pops on a robot. |
| ✅ | `icons/icon-power-tide-turbine.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Tide Turbine": a little underwater turbine with sea-green blades spinning in a swirl of water and bubbles. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Neon Bazaar shop (Neon Moth hull, Arcade Reactor)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-neon-moth-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 1 "Junk": a slim fighter with big swept moth wings edged in glowing cyan and violet neon tubes (never pink), two feathery antennae on the nose, two engines. Amber enamel body and wings (the game paints them). |
| ✅ | `ships/hull-neon-moth-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-neon-moth-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-neon-moth-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-power-arcade-reactor.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Arcade Reactor": the glowing heart of an arcade machine: a chunky box with a joystick, two round buttons and a bright cyan energy screen (never pink). Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Null Citadel shop (Brass Beetle hull, Mighty Mainspring)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-brass-beetle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 1 "Junk": a round clockwork beetle fighter with a shell split down the middle, a wind-up key on its back, little rivets, two engines. Amber enamel shell (the game paints it); pale gold clockwork trim and key, never brass-orange. |
| ✅ | `ships/hull-brass-beetle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-brass-beetle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-brass-beetle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-power-mighty-mainspring.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Mighty Mainspring": a big coiled brass clock spring with a wind-up key, gold sparks of energy around it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Earned stickers (never sold: won by playing, see src/systems/milestones.ts)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `decals/decal-bolt-jar.png` | 128×128 | 20×20 | 13 px | top-down | yes | Bolt Jar: a glass jar with a red lid, stuffed with silver bolts. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-wrench.png` | 128×128 | 20×20 | 13 px | top-down | yes | Wrench Master: one big chunky silver wrench, slanted. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-treasure-map.png` | 128×128 | 20×20 | 13 px | top-down | yes | Treasure Map: a little paper map, a dotted path to a red X. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-chip-reader.png` | 128×128 | 20×20 | 13 px | top-down | yes | Chip Reader: a dark Memory Chip with little legs and a glowing cyan label. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-close-call.png` | 128×128 | 20×20 | 13 px | top-down | yes | Close Call: a pink robot bullet zooming past, three white whoosh lines behind it. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-not-a-scratch.png` | 128×128 | 20×20 | 13 px | top-down | yes | Not a Scratch: a shiny blue shield with a big green check mark. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-boss-buster.png` | 128×128 | 20×20 | 13 px | top-down | yes | Boss Buster: a boss's gold crown, knocked crooked, with a crack. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-star-collector.png` | 128×128 | 20×20 | 13 px | top-down | yes | Star Collector: three gold stars in a row, the middle one bigger. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Rare power-ups (code draws these; art optional)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `pickups/pickup-full-blast.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Full Blast pickup (every gun at full power for 10 seconds): a round orange #FF9A3C badge with three white up-arrows stacked inside, on a soft orange glow. Also shown smaller as the badge on a robot that carries it. |
| ⬜ | `pickups/pickup-shimmer-shell.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Shimmer Shell pickup (nothing can hurt you for 5 seconds): a see-through pink #FF8FD8 bubble with pink, cyan and gold stripes and a white star inside, on a soft pink glow. |
| ⬜ | `pickups/pickup-zoom-juice.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Zoom Juice pickup (your ship zips twice as fast for 20 seconds): a lime-green #9FE04A juice bottle with a red cap and a white up-arrow, with white speed lines behind it, on a soft green glow. |

## Sounds (not for the ChatGPT designer)

- Format: MP3, 44.1 kHz.
- The game makes simple synth placeholders for all of these, so nothing is blocked.
- Real sounds can come from anywhere later, as long as the filenames match.

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-saw-bite.mp3` | 0.1 | no | Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft. |

### New weapons and the Thunder Toaster: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-missile-launch.mp3` | 0.3 | no | Boom Tube fires: a soft "thunk" then a rising whoosh. |
| ⬜ | `audio/sfx-boom.mp3` | 0.3 | no | A missile goes boom: a punchy pop, smaller than a robot bursting. |

### Sounds: first playable

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-shot.mp3` | 0.1 | no | Player cannon shot (soft, plays very often). |
| ⬜ | `audio/sfx-hit.mp3` | 0.1 | no | Bullet hits a robot. |
| ⬜ | `audio/sfx-explode.mp3` | 0.4 | no | Robot bursts into scrap: clanky pop, not scary. |
| ⬜ | `audio/sfx-pickup-scrap.mp3` | 0.2 | no | Scrap collected: a bright clink. |
| ⬜ | `audio/sfx-pickup-power.mp3` | 0.4 | no | Power-up collected. |
| ⬜ | `audio/sfx-shield-hit.mp3` | 0.2 | no | Shield takes a hit. |
| ⬜ | `audio/sfx-armor-hit.mp3` | 0.3 | no | Armor takes a hit (clunk). |
| ⬜ | `audio/sfx-ui-tap.mp3` | 0.1 | no | Button tap. |

### Sounds: Hangar + Rustfall

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-ui-buy.mp3` | 0.4 | no | Bought an item: ka-ching with clanks. |
| ⬜ | `audio/sfx-ui-sell.mp3` | 0.3 | no | Sold an item. |
| ⬜ | `audio/sfx-ui-error.mp3` | 0.3 | no | Not enough scrap / can't do that. |
| ⬜ | `audio/sfx-droid-blip-1.mp3` | 0.3 | no | Droid "voice" blip, used on every dialogue line (variation 1). |
| ⬜ | `audio/sfx-droid-blip-2.mp3` | 0.3 | no | Droid voice blip (variation 2). |
| ⬜ | `audio/sfx-droid-blip-3.mp3` | 0.3 | no | Droid voice blip, panicky (variation 3). |
| ⬜ | `audio/sfx-warp-detected.mp3` | 1.0 | no | WARP DETECTED! alarm, exciting not scary. |
| ⬜ | `audio/sfx-spark-burst.mp3` | 1.0 | no | Spark Burst whoosh that clears the screen. |
| ⬜ | `audio/sfx-boss-warning.mp3` | 2.0 | no | Boss incoming siren. |
| ⬜ | `audio/sfx-level-clear.mp3` | 2.0 | no | Level complete fanfare. |
| ⬜ | `audio/music-hangar.mp3` | 60–120, loops | yes | Hangar: chill junkyard workshop groove. |
| ⬜ | `audio/music-rustfall.mp3` | 60–120, loops | yes | Rustfall levels: upbeat desert adventure. |
| ⬜ | `audio/music-boss.mp3` | 60–120, loops | yes | Boss fight: big and heroic. |
| ⬜ | `audio/music-canyon.mp3` | 60–120, loops | yes | Crawler Canyon: echoing, galloping desert chase. |
| ⬜ | `audio/music-storm.mp3` | 60–120, loops | yes | Scrap Storm: fast and windy. |
| ⬜ | `audio/music-den.mp3` | 60–120, loops | yes | Scrapjaw's Den: tense, sneaking up on the boss. |
| ⬜ | `audio/music-victory.mp3` | 6 | no | Level clear jingle (about 6 seconds, does not loop). |

### Sounds: story + map

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-title.mp3` | 60–120, loops | yes | Title theme: epic and fun. |
| ⬜ | `audio/music-map.mp3` | 60–120, loops | yes | Galaxy map: wonder and adventure. |
| ⬜ | `audio/music-story.mp3` | 60–120, loops | yes | Cutscenes: light, comic. |
| ⬜ | `audio/sfx-power-stall.mp3` | 0.5 | no | Power Core runs dry: a sad engine sputter going down (plays rarely). |

### Sounds: boss parts and signature moves

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-boss-clink.mp3` | 0.1 | no | A shot bounces off a boss whose weak points are still on: a tiny bright metal "clink!" (plays a lot, so keep it quiet). |
| ⬜ | `audio/sfx-boss-move.mp3` | 0.4 | no | A boss winds up its signature move: a rising "here it comes!" whoop. Exciting, not scary. |

### Sounds: rare power-ups

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-boost-full-blast.mp3` | 0.5 | no | Grabbed Full Blast: a bright power-up chord that climbs fast, "vwee-OW!" |
| ⬜ | `audio/sfx-boost-shimmer-shell.mp3` | 0.5 | no | Grabbed Shimmer Shell: a sparkly, twinkling chime, like a magic bubble. |
| ⬜ | `audio/sfx-boost-zoom-juice.mp3` | 0.5 | no | Grabbed Zoom Juice: a quick rising "zwoop!" with a little slurp at the start. |
| ⬜ | `audio/sfx-boost-end.mp3` | 0.3 | no | A rare power-up ran out: a short, soft falling "bwoop". |

### Sounds: close calls and rewards

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-close-call.mp3` | 0.1 | no | A robot bullet just missed: a tiny, bright "tink" whoosh. Plays a lot when weaving, so keep it very soft. |
| ⬜ | `audio/sfx-unlock.mp3` | 0.8 | no | A new paint or sticker is earned: a happy little fanfare, three rising notes and a sparkle. |
