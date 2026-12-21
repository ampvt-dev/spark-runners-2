# Spark Runners 2: Asset List

> **Generated file.** Don't edit by hand. It is made from `src/data/assets.ts` by `npm run assets`.
> ✅ means the file is already in `public/assets/`.

This is the handoff between the programmer (Claude Code) and the designer (ChatGPT).
Every picture the game needs is listed here with its exact filename and size.

## Progress

| Priority | Designer files | Delivered |
|---|---|---|
| 1 | 99 | 99 |
| 2 | 201 | 201 |
| 3 | 424 | 424 |
| 4 | 107 | 107 |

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
| night | #1A1F3D |
| brass | #B8862F |
| lanternGold | #FFD27A |
| glowBug | #8FE36B |
| accent: rustfall | #C78458 |
| accent: glowshroom | #8FE36B |
| accent: emberforge | #FF8A3C |
| accent: carnival | #FFD84D |
| accent: cloudtop | #7FB2FF |
| accent: geode | #B48CFF |
| accent: ark | #FFC46B |
| accent: darkdrawer | #FFF0C2 |
| accent: dawn | #FFB38A |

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
| ✅ | `ui/hud-streak.png` | 128×128 | 36×36 | 7 px | flat | yes | Streak meter: a gold shooting star with a short tail. It fills while nothing hits you. |

### Touch buttons

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/ui-round-button.png` | 256×256 | 96×96 | 5 px | flat | yes | Round touch button base with a chunky rim. Symbols sit on top. |
| ✅ | `ui/ui-round-button-pressed.png` | 256×256 | 96×96 | 5 px | flat | yes | The same button, pressed in (darker, rim lower). |
| ✅ | `ui/icon-btn-pause.png` | 128×128 | 48×48 | 5 px | flat | yes | Pause symbol. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-btn-spark.png` | 128×128 | 48×48 | 5 px | flat | yes | Spark Burst symbol: a big spark. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-zip-dash.png` | 128×128 | 48×48 | 5 px | flat | yes | Zip Dash (the Zipwing's move): a little ship, or an arrowhead, zooming sideways with two speed lines. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-bubble-guard.png` | 128×128 | 48×48 | 5 px | flat | yes | Bubble Guard (the Shellback's move): a round soap bubble with a shiny streak and a tiny ship inside. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-scrap-magnet.png` | 128×128 | 48×48 | 5 px | flat | yes | Scrap Magnet (the Magnetail's move): a fat horseshoe magnet, open end UP, pulling in two little bolts. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-split.png` | 128×128 | 48×48 | 5 px | flat | yes | Split (the Twin Comet's move): two small ships side by side, flying apart, with a little pop between them. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-blink.png` | 128×128 | 48×48 | 5 px | flat | yes | Blink (the Blinkfox's move): a dotted outline of a ship at the bottom, and the solid ship at the top, with an arrow between. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-launch-bay.png` | 128×128 | 48×48 | 5 px | flat | yes | Launch Bay (the Hive Hauler's move): a round little bee with stubby wings and a big smile. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-flare.png` | 128×128 | 48×48 | 5 px | flat | yes | Flare (the Lantern Moth's move): a light bulb, or a lantern, with bold rays all round it. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-bonk.png` | 128×128 | 48×48 | 5 px | flat | yes | Bonk (the Rumble Rhino's move): a round rhino-horn bumper pointing UP, with impact stars. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-burst-time-freeze.png` | 128×128 | 48×48 | 5 px | flat | yes | Time Freeze (a Spark Burst): an alarm clock with two bells, covered in frost, with a snowflake on its face. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-burst-mega-beam.png` | 128×128 | 48×48 | 5 px | flat | yes | Mega Beam (a Spark Burst): one fat beam of light shooting straight UP out of a small round muzzle. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-burst-magnet-storm.png` | 128×128 | 48×48 | 5 px | flat | yes | Magnet Storm (a Spark Burst): a three-armed whirlpool with a tiny horseshoe magnet in the middle. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-burst-lantern-dome.png` | 128×128 | 48×48 | 5 px | flat | yes | Lantern Dome (a Spark Burst): a round paper lantern with ribs, glowing, with a tiny ship inside. White symbol with a dark outline; sits on a round button. |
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
| ✅ | `pwa/pwa-icon.png` | 1024×1024 | full screen | — | flat | **solid** | Home-screen app icon: the hero ship and a lit lantern with a 2 on it, on night blue. NOT transparent: iOS needs a solid square. Keep it simple and bold. |

### Story characters: Spark Runners 2

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-candela-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Countess Candela: a tall, grand, theatrical robot lady like a fancy standing lamp. A pleated lampshade for a hat, cream porcelain face-plate with one warm gold ring eye and one brass monocle, a high coral collar like a stage curtain. Grand and dramatic, never scary or mean: she truly thinks she is helping. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-candela-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Countess Candela taking a bow: the same robot, lampshade tilted, one arm thrown wide, her light glowing bright. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-candela-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Countess Candela, shocked: the same robot clutching a little glass jar of light to her chest, her own light flickering. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-vega-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Vega Vroom, a racing pilot about 17: auburn hair in a ponytail, teal racing goggles pushed up, a tiny healed scratch, a scorched purple racing suit with gold stripes and one dented gunmetal shoulder guard, a huge cheeky grin. Fast, friendly, a bit of a show-off. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-vega-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Vega Vroom, the same racer: eyebrows up, eyes wide, biting her lip. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-dot-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Dot, a tiny old night-light robot: a round cream glass dome on a little wooden plug base, two small soft eyes and a tiny smile inside the glow, stubby feet. The coziest character in the game. Dark blue night behind her. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-dot-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Dot, the same night-light, dimmer, eyes wide and looking up into the dark. Small and brave, never sad enough to upset a young child. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Weak spots: the little scan icon over a robot

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/hud-weak-fire.png` | 128×128 | 36×36 | 7 px | flat | yes | Weak to fire: a small plump flame, orange with a yellow middle. |
| ✅ | `ui/hud-weak-frost.png` | 128×128 | 36×36 | 7 px | flat | yes | Weak to frost: a chunky six-point snowflake, ice blue and white. |
| ✅ | `ui/hud-weak-zap.png` | 128×128 | 36×36 | 7 px | flat | yes | Weak to zap: a fat lightning bolt, bright yellow. |

### Spark Runners 2 ships: Zipwing and Shellback

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-zipwing-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Zipwing (free ship, light and quick; its move is the Zip Dash), LOOK 1 "Junk": a slim dart with long swept-back wings, like a paper plane made of scrap. Home-made and a bit wonky, with one red patch #E46A53. |
| ✅ | `ships/hull-zipwing-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Zipwing (free ship, light and quick; its move is the Zip Dash), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-zipwing-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Zipwing (free ship, light and quick; its move is the Zip Dash), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-zipwing-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Zipwing (free ship, light and quick; its move is the Zip Dash), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-shellback-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Shellback (free ship, slow and tough; its move is the Bubble Guard), LOOK 1 "Junk": a nearly ROUND dome like a turtle shell made of pot lids, with a small nose poking out in front and two stubby engines behind. One red patch #E46A53. |
| ✅ | `ships/hull-shellback-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Shellback (free ship, slow and tough; its move is the Bubble Guard), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-shellback-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Shellback (free ship, slow and tough; its move is the Bubble Guard), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-shellback-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Shellback (free ship, slow and tough; its move is the Bubble Guard), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |

### Spark Runners 2 weapons: Lightning Fork, Boomerang Blades, Popcorn Popper

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-lightning-fork.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Lightning Fork": a giant dinner fork wired up with coils, a little zap jumping between its prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-boomerang-blades.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Boomerang Blades": a shiny bent boomerang blade sitting in a sling-arm launcher. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-popcorn-popper.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Popcorn Popper": a popcorn machine squashed into a cannon: glass tank full of popcorn, stripy cream and coral sides, a fat funnel barrel. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-lightning-fork.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Lightning Fork, bolted onto the nose: three fork prongs pointing UP with cyan tips, on a small coil block. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-boomerang-blades.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Boomerang Blades launcher, bolted onto the nose: a short steel sling arm with an open cradle at the top (the game draws the blades flying). Sits over the nose tip. |
| ✅ | `ships/mount-nose-popcorn-popper.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Popcorn Popper, bolted onto the nose: a small round glass tank of popcorn with a wide, short funnel barrel pointing UP. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-zap.png` | 128×128 | 16×34 | — | top-down, faces UP | yes | *Code draws it; art optional:* Lightning Fork shot, pointing UP: a short, chunky cyan #43EDFF lightning bolt with a white core and a thin dark edge. |
| ✅ | `bullets/shot-player-boomerang.png` | 128×128 | 40×40 | 6 px | top-down, any angle | yes | Boomerang blade: a chunky two-armed boomerang of shiny steel with cyan #43EDFF cutting edges and a thin dark outline. The code spins it fast, so center it on its own middle. |
| ✅ | `bullets/shot-player-kernel.png` | 128×128 | 18×18 | 14 px | top-down, any angle | yes | Popcorn Popper kernel: a round golden corn kernel with a cyan rim, so it reads as YOUR shot. |
| ✅ | `bullets/shot-player-popcorn.png` | 128×128 | 16×16 | 16 px | top-down, any angle | yes | A popped bit of popcorn: a puffy cream-white blob with a cyan rim and a tiny butter-yellow dot. |

### Lost Stars and Night-Light Logs

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pickups/pickup-lost-star.png` | 128×128 | 56×56 | 5 px | top-down | yes | A Lost Star, free at last: a plump five-point star, cream and gold with a warm glow inside, a sleepy happy face. Round corners. It floats up off the screen, home to the Spark Station. |
| ✅ | `icons/icon-night-log.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Night-Light Log: one page of Dot's bedtime diary: a small, round-cornered midnight-blue book with a glowing cream star on the cover and a ribbon bookmark. Shown on the Logs screen (56 units), faded until found. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `pickups/pickup-night-log.png` | 128×128 | 44×44 | 6 px | top-down | yes | Night-Light Log pickup, as it floats in a level: the same little diary, glowing softly cream. |

### Rustfall by Night: lanterns, the Magpie Bot and party props

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-rustfall-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Party Lantern, UNLIT: a big brass-framed glass lantern on a round wooden base, seen from above, its glass dark night blue with one tiny moonlit glint. Sits flat on the sand and scrolls past with it. No ring eye: it is a friendly thing to light up, not a robot. No pink. |
| ✅ | `ground/ground-rustfall-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Party Lantern, LIT: the same lantern edited on the same canvas, so the two line up exactly. The glass now glows gold #FFD27A with an amber #F2A33A shadow side and a warm white middle. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-rustfall-magpie.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Magpie Bot, one of Countess Candela's thieves: a cheeky robot bird seen from above, flying DOWN the screen. Wings spread wide, gunmetal and white like a magpie, a big brass beak at the bottom, one purple ring eye on its head. A BIG, very shiny silver stolen bolt on its back: it must read at 96 px. Leave its claws empty (the game draws the scrap it steals). |
| ✅ | `props/prop-rustfall-stall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Party snack stall seen from above: a striped cloth roof (cream and coral), one corner flapping, a tray of bolts and buns sticking out. Night time: no lights on. |
| ✅ | `props/prop-rustfall-bunting.png` | 512×512 | 192×192 | 5 px | top-down | yes | Two short poles with a string of little triangle flags and dark, switched-off bulbs sagging between them. Seen from above, a bit tangled. |
| ✅ | `props/prop-rustfall-speaker.png` | 512×512 | 192×192 | 5 px | top-down | yes | A leaning stack of home-made party speakers: big round cones in scrap boxes, a tangle of cable. Seen from above. |

### Rustfall by Night, the rest of Chapter 1

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-catcher.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Catcher, a worker of Countess Candela's: a round-bodied gunmetal robot seen from above, flying DOWN the screen. A big butterfly net in one claw, and in the other a glass jar full of glowing green-gold glow-bugs (the jar must read at 96 px). One purple ring eye. A tiny lamp-shaped badge on its chest. Busy and a bit silly, never scary. |
| ✅ | `enemies/enemy-rustfall-star-catcher.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Star Catcher: a fancier, bigger Catcher seen from above, facing DOWN the screen, with a little coral cape and brass trim. It hugs a BIG corked glass jar in front of it (at the bottom of the picture) with a glowing five-point star inside, cream and gold with a sleepy face. The jar is the first thing you see. One purple ring eye. |
| ✅ | `bosses/boss-rustfall-clawdius.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Clawdius: a giant old fairground CLAW MACHINE that got up and walked, seen from above and a bit in front, facing DOWN the screen. A glass cabinet full of teddies and capsules (and one glowing star jar), a striped coral-and-cream canopy with switched-off bulbs, two stubby gunmetal legs each side, one big purple ring eye where the sign would be. A brass prize door at the bottom middle, shut. Leave two plain brass hasps either side of the door: the padlocks are separate pictures. |
| ✅ | `bosses/boss-rustfall-clawdius-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Clawdius, prize door OPEN: the same picture edited on the same canvas. The brass door hangs open with warm gold light pouring out, the canopy bulbs are lit, the eye is wide. |
| ✅ | `bosses/boss-rustfall-clawdius-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Clawdius on FREE PLAY: the same picture edited on the same canvas. Cracked glass, the canopy hanging off on one side, a spring sticking out, teddies escaping over the top, bulbs half on. Funny, not sad. |
| ✅ | `bosses/bosspart-rustfall-clawdius-lock.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | Clawdius's padlock: a chunky brass padlock with a steel loop and a keyhole, hung on the side of his prize door. Weak point, so it must look shootable: bright rim, a little red light. |
| ✅ | `bosses/bosspart-rustfall-clawdius-claw.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | Clawdius's claw: the three-fingered steel grabber from a claw machine, seen from above with its fingers spread, a ring on top for the chain. Scuffed chrome with coral tips. |
| ✅ | `bosses/bosspart-rustfall-clawdius-capsule.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A prize capsule: a round plastic ball, half coral and half clear, with a tiny cross-looking wind-up toy inside and a blinking light on the seam. Round and evenly lit (the code spins it). Not pink. |
| ✅ | `props/prop-rustfall-teacup.png` | 512×512 | 192×192 | 5 px | top-down | yes | A fairground teacup ride seen from above: three big cups on a round turntable, sand blown over one side, bulbs round the edge all switched off. Night time. |
| ✅ | `props/prop-rustfall-prize-stand.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little prize stall seen from above: a counter with rows of dusty teddies and rubber ducks, a coral-and-cream roof, one duck on the sand. Night time: no lights on. |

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
| ✅ | `portraits/portrait-kestrel-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Old Kestrel, five years after Spark Runners 1: gruff old junkyard owner and retired ace pilot. All-white hair and beard, a faded scar, goggles with one cracked lens, a sheepskin flight jacket covered in patches, big oily gloves. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, the same man, secretly proud (trying not to smile). Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, the same man, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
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
| ✅ | `backgrounds/bg-hangar.png` | 1024×1536 | full screen | — | illustration | **solid** | The Hangar at night: a cozy junkyard workbench full of parts under one warm lamp, night sky in the windows. Keep the middle calm; UI sits on top. |
| ✅ | `backgrounds/bg-title.png` | 1024×1536 | full screen | — | illustration | **solid** | Title screen: the Rustfall junkyard on a moonlit night, strung with lanterns and bunting, an empty launch pad at the bottom. Leave the top half clear for the logo and the ship. |
| ✅ | `ui/ui-logo.png` | 1024×512 | 840×420 | 2 px | flat | yes | SPARK RUNNERS: LIGHTS OUT title logo. Game 1's lettering with a spark, a hanging lantern with a 2 in its glass, and LIGHTS OUT on a riveted sign under it. |
| ✅ | `ui/ui-panel.png` | 256×256 | stretches (keep 48 px border) | — | flat | yes | Stretchable panel (9-slice) for windows and the results screen. Plain middle. |
| ✅ | `ui/ui-card.png` | 256×256 | stretches (keep 40 px border) | — | flat | yes | Stretchable shop item card (9-slice). Plain middle. |
| ✅ | `ui/ui-button.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | Stretchable text button (9-slice). |
| ✅ | `ui/ui-button-pressed.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | The same text button, pressed in. |
| ✅ | `ui/ui-button-lit.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | The LIT button, lantern gold: the main thing to tap on a screen. Same shape and rivets as ui-button. |
| ✅ | `ui/ui-button-go.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | The GO button, glow-bug green: Fly, Launch, Ready. An edit of ui-button-lit, so the two line up exactly. |
| ✅ | `ui/ui-button-unlit.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | A quiet button with its light off: Back, Settings, Done. Same shape as ui-button. |
| ✅ | `ui/ui-button-danger.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | A careful button, ember red: Delete, Sell. Same shape as ui-button. |
| ✅ | `backgrounds/bg-menu-night.png` | 1024×1536 | full screen | — | illustration | **solid** | The background behind every plain menu: moonlit Rustfall from straight above, party bits and lantern strings down both sides, a calm middle. It scrolls, so the top edge must join the bottom edge. |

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
| ✅ | `backgrounds/bg-rustfall-night-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall by Night ground (level 1 of Spark Runners 2; your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules. |

### Droid sidekick (name to be decided)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-droid-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid sidekick, neutral, five years after Spark Runners 1. Nervous-but-brave co-pilot: chipped orange paint, dents, a riveted brass patch, one gunmetal shoulder, a stitched-up chest and a brass bolt medal on a teal ribbon. Must not look like any famous movie droid. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | The same droid, happy. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | The same droid, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-panic.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | The same droid, full panic (for "WARP DETECTED!"). Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Hero avatars (the six pilots of Spark Runners 1, about 17 now; range of skin tones, hair, gender-neutral flight suits)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-hero-1-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 1 of 6, five years after Spark Runners 1: deep brown skin, full dark curls, an orange hair clip mended with wire. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-2-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 2 of 6, five years after Spark Runners 1: fair freckled skin, wild ginger hair with singed tips, a woolly collar and cracked goggles round the neck. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-3-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 3 of 6, five years after Spark Runners 1: warm tan skin, long brown bob with one bold pale streak, a torn collar. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-4-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 4 of 6, five years after Spark Runners 1: dark brown skin, long braids tied back with steel nuts in them, a leaf-green scarf. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-5-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 5 of 6, five years after Spark Runners 1: olive skin, black curls, strong eyebrows with a gap in one, a battered radio headset. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-6-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 6 of 6, five years after Spark Runners 1: light tan skin, long blue-black ponytail, a frayed coral headband and goggles pushed up. Calm, sure face, one small healed scar. Mended rust-red and teal flight suit, one dented gunmetal shoulder plate, the same cream chest patch, a brass bolt medal on a teal ribbon. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-wishbone.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-wrench-saw.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-wishbone.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-wrench-saw.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wrench Saw arm, bolted onto the nose: a stubby steel-grey boom pointing UP with a round axle hub at its top end (in the Hangar the blade sits on the hub; in levels it spins a short way ahead of the nose). Sits over the nose tip. |
| ✅ | `bullets/blade-wrench-saw.png` | 256×256 | 72×72 | 7 px | top-down, any angle | yes | Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with pale gold #FFD277 trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit. |
| ⬜ | `bullets/shot-player-chevron.png` | 128×128 | 16×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP. |

### Spark Runners 2 ships: the rest of the fleet

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-magnetail-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Magnetail (its move is the Scrap Magnet), LOOK 1 "Junk": a stubby round body with two fat horseshoe-magnet arms reaching FORWARD past the nose, like a crab, and bits of scrap stuck to them. |
| ✅ | `ships/hull-magnetail-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Magnetail (its move is the Scrap Magnet), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-magnetail-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Magnetail (its move is the Scrap Magnet), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-magnetail-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Magnetail (its move is the Scrap Magnet), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-twin-comet-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Twin Comet (its move is the Split), LOOK 1 "Junk": two slim hulls side by side, joined by one short bridge with the cockpit in it, so it looks like it could snap in half. It can! |
| ✅ | `ships/hull-twin-comet-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Twin Comet (its move is the Split), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-twin-comet-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Twin Comet (its move is the Split), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-twin-comet-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Twin Comet (its move is the Split), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-blinkfox-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Blinkfox (its move is the Blink), LOOK 1 "Junk": a small, pointy fox: two ear-shaped fins at the front, a slim body, and a big bushy tail fin at the back. |
| ✅ | `ships/hull-blinkfox-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Blinkfox (its move is the Blink), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-blinkfox-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Blinkfox (its move is the Blink), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-blinkfox-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Blinkfox (its move is the Blink), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-hive-hauler-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Hive Hauler (its move is the Launch Bay), LOOK 1 "Junk": a chunky beehive with stubby wings: three stacked rings, honeycomb hatches on both sides, and one Mini-Bee peeking out. |
| ✅ | `ships/hull-hive-hauler-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Hive Hauler (its move is the Launch Bay), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-hive-hauler-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Hive Hauler (its move is the Launch Bay), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-hive-hauler-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Hive Hauler (its move is the Launch Bay), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-lantern-moth-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Lantern Moth (its move is the Flare), LOOK 1 "Junk": a soft, round moth: big rounded wings, two feathery antennae at the front, and a glowing lantern for a body. |
| ✅ | `ships/hull-lantern-moth-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Lantern Moth (its move is the Flare), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-lantern-moth-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Lantern Moth (its move is the Flare), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-lantern-moth-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Lantern Moth (its move is the Flare), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-rumble-rhino-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rumble Rhino (its move is the Bonk), LOOK 1 "Junk": a wide, heavy bruiser: a big blunt horn-shaped bumper at the front, thick shoulders, and short, strong wings. |
| ✅ | `ships/hull-rumble-rhino-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rumble Rhino (its move is the Bonk), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-rumble-rhino-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rumble Rhino (its move is the Bonk), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-rumble-rhino-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rumble Rhino (its move is the Bonk), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `fx/fx-mini-bee.png` | 128×128 | 34×34 | 8 px | top-down, faces UP | yes | Mini-Bee: a tiny round bee robot, yellow and dark stripes, two stubby clear wings, one big friendly cyan eye. Seen from above, facing UP. |

### Spark Runners 2 Workshop: gizmos

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-plating.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Ship plating: three shiny curved metal plates bolted on top of each other like fish scales, one of them the lid of a biscuit tin. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-workshop.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | The Workshop: a red wrench crossed over a little pair of amber wings. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-bounce.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Bouncer": a fat metal spring with a rubber ball on top, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-pierce.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Pokey Tip": a shiny giant sewing needle poking through a button, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-split.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Wishbone Chip": a golden wishbone stuck into a green computer chip, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-seek.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Nosy Chip": a computer chip with one big curious cyan eye and a tiny radar dish, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-big.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Big Button": a huge red push button on a yellow and black striped box, on a small plug with two prongs. No letters. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-freeze.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Brr Box": a tiny open fridge with frost and icicles round the door, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/gizmo-zap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Gizmo "Static Sock": one stripy wool sock standing up with little lightning zaps around it, on a small plug with two prongs. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Spark Runners 2 Wingmates: the buddies who fly with you

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/mate-glow-bug.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Glow-Bug: a round firefly robot. Dark little head with two big happy cyan eyes, two small clear wings, and a huge glowing lime-yellow bulb for a bottom. Small on screen, so keep it simple, round and friendly. |
| ✅ | `ships/mate-mini-magpie.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Mini Magpie: a tiny, round, friendly version of the Magpie Bot: black and white wings, a blue shine, one big cyan eye, a small beak, and a tiny red courier bag. Small on screen, so keep it simple, round and friendly. |
| ✅ | `ships/mate-cloud-puff.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Cloud Puff: a small fluffy white cloud with a brave little face (two dark dot eyes, a smile) and two tiny brass propellers under it. Small on screen, so keep it simple, round and friendly. |
| ✅ | `ships/mate-owlet.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Owlet: a round baby owl robot: big round amber goggle eyes, tiny warm brown metal wings, and two little ear tufts. Small on screen, so keep it simple, round and friendly. |
| ✅ | `ships/mate-bear.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Bear: a small old brown teddy bear, one shiny black button eye and one brand-new brown coat button for the other, a teal patch on his tummy, arms open wide for a hug. He has been very well loved. Small on screen, so keep it simple, round and friendly. |
| ✅ | `ships/mate-static-jr.png` | 256×256 | 44×44 | 12 px | top-down, faces UP | yes | Static Jr: a small round radio robot: a pink speaker for a tummy, one bendy antenna, two tiny wings, and big headphones. Small on screen, so keep it simple, round and friendly. |
| ✅ | `fx/fx-music-note.png` | 64×64 | 22×22 | 6 px | flat | yes | A single chunky music note, white with a dark outline (the game tints it). |

### Gear sold in Glowshroom Bog

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-yoyo-cannon.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Yo-Yo Cannon": a chunky coral yo-yo on a string, sitting in a short brass barrel. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-paper-plane-pod.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Paper Plane Pod": a brass rack of folded paper planes, one about to launch. The paper is old homework (just lines, no writing). Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-rear-lantern.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Rear Lantern": a big brass ship's lantern with a glow-bug green light, hooked to point backwards. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-toadstool.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Toadstool": a fat spotted coral toadstool with a shiny see-through bubble round it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-bog-burner.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Bog Burner": a squat brass stove with a round glass top full of bubbling green swamp gas. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ui/icon-tailmode-wide.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "wide glow" mode: three lines fanning out DOWN from one point, each ending in a dot. White symbol with a dark outline; sits on a round button. |
| ✅ | `ships/mount-nose-yoyo-cannon.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Yo-Yo Cannon, bolted onto the nose: a short coral barrel with a string reel on its side, pointing UP (the game draws the yo-yo). Sits over the nose tip. |
| ✅ | `ships/mount-nose-paper-plane-pod.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Paper Plane Pod, bolted onto the nose: three thin steel launch rails side by side, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-tail-rear-lantern.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Rear Lantern, hung on the tail: a small brass lantern with a green light, pointing DOWN. |
| ✅ | `ships/wing-ribbit-bot.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wingbot "Ribbit Bot": a tiny round friendly robot frog seen from above, facing UP, two big cyan eyes on top, two little barrels poking out to the sides like a V. Also its own shop icon (about 104 units). |
| ✅ | `bullets/shot-player-yoyo.png` | 128×128 | 42×42 | 6 px | top-down, any angle | yes | Yo-yo: a round coral yo-yo seen from the side-on face, a cyan #43EDFF ring and a steel hub, thin dark outline. The code spins it, so center it. |
| ⬜ | `bullets/shot-player-plane.png` | 128×128 | 26×30 | — | top-down, faces UP | yes | *Code draws it; art optional:* Paper plane, pointing UP: a crisp white folded paper dart with a cyan #43EDFF fold line and a thin dark outline. |
| ⬜ | `bullets/shot-player-beam.png` | 128×128 | 12×44 | — | top-down, faces UP | yes | *Code draws it; art optional:* Rear Lantern shot, pointing UP: a long soft-ended bar of light, white-green in the middle with a cyan #43EDFF edge. |

### Rustfall ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-rustfall-junk-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Junk Heap: a low heap of rusty scrap on the sand (bent panels, a wheel, bolts, a spring), with bright bits that glint so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post.png` | 512×512 | 96×96 | 11 px | top-down | yes | Gun Post body: a squat round metal post bolted onto a sandy slab, rust streaks and rivets, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Gun Post gun: a small round dome with one short, stubby barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-rustfall-scrap-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Scrap Fort: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a gun slit at the front (the bottom) and one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Glowshroom Bog: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-glowshroom-lane-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Glowshroom Bog at night, seen from straight above: dark teal-brown mud and moss, a winding plank path down the middle kept plain and dark, little puddles with a moon glint, clusters of tiny unlit mushrooms toward the edges. Calm and cosy, never creepy. No glows: the game adds the light. |
| ✅ | `backgrounds/bg-glowshroom-water-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The Bog's deep water at night, seen from straight above: still dark green-blue water with slow ripples, a few drowned leaves and duckweed patches near the edges, the middle plain. No glows. |
| ✅ | `backgrounds/bg-glowshroom-disco-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A secret dance floor seen from straight above: a checkerboard of flat mushroom-cap tiles in deep plum, teal and moss, worn smooth by dancing, plain enough to see robots over. No glows, no writing. |
| ✅ | `backgrounds/bg-glowshroom-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Twisty swamp roots, reeds and big leaves leaning in from the left and right edges, dark blue-green with a thin moonlit rim. The middle 60% completely empty. |
| ✅ | `props/prop-glowshroom-toadstools.png` | 512×512 | 192×192 | 5 px | top-down | yes | A clump of three giant toadstools seen from above: spotted caps in coral, plum and cream, unlit. |
| ✅ | `props/prop-glowshroom-fern.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big curly fern seen from above, deep green with one snail on a leaf. |
| ✅ | `props/prop-glowshroom-log.png` | 512×512 | 192×192 | 5 px | top-down | yes | A mossy fallen log with a row of tiny mushrooms on it, seen from above. |
| ✅ | `props/prop-glowshroom-snail.png` | 512×512 | 192×192 | 5 px | top-down | yes | A very large sleepy snail with a little lamp on its shell (switched off), seen from above. |
| ✅ | `props/prop-glowshroom-signpost.png` | 512×512 | 192×192 | 5 px | top-down | yes | A crooked wooden signpost with three blank arrows pointing different ways, seen from above and a bit in front. No writing. |
| ✅ | `props/prop-glowshroom-paper-lamp.png` | 512×512 | 192×192 | 5 px | top-down | yes | Two round paper lamps on a bent pole, switched off, with little moth shapes cut out of the paper. Seen from above. |
| ✅ | `props/prop-glowshroom-banner.png` | 512×512 | 192×192 | 5 px | top-down | yes | A parade banner strung between two sticks, with a simple moth picture on it, a bit tangled. Seen from above. No writing. |
| ✅ | `props/prop-glowshroom-reeds.png` | 512×512 | 192×192 | 5 px | top-down | yes | A clump of tall reeds and bulrushes growing out of dark water, seen from above. |
| ✅ | `props/prop-glowshroom-lily.png` | 512×512 | 192×192 | 5 px | top-down | yes | Four lily pads of different sizes on dark water, one with a closed flower, seen from above. |
| ✅ | `props/prop-glowshroom-boot.png` | 512×512 | 192×192 | 5 px | top-down | yes | One lost rubber boot floating in the bog, with a tiny frog looking out of it. Seen from above. |
| ✅ | `props/prop-glowshroom-throne.png` | 512×512 | 192×192 | 5 px | top-down | yes | A silly home-made throne on a lily pad: a kitchen chair with a gold paper crown and a cushion, seen from above. |
| ✅ | `props/prop-glowshroom-disco-ball.png` | 512×512 | 192×192 | 5 px | top-down | yes | A home-made disco ball: a round stone covered in bits of broken mirror, on a string, seen from above. No glow. |
| ✅ | `props/prop-glowshroom-speaker-shroom.png` | 512×512 | 192×192 | 5 px | top-down | yes | Two fat mushrooms with speaker cones in their caps, seen from above. |

### Glowshroom Bog: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-glowshroom-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Glowshroom, SWITCHED OFF: one big round mushroom seen from above, growing out of the mud, its cap dark slate blue with paler spots and one tiny moonlit glint. A friendly thing to light up, not a robot: no ring eye. No pink. |
| ✅ | `ground/ground-glowshroom-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Glowshroom, GLOWING: the same mushroom edited on the same canvas, so the two line up exactly. The cap is now bright glow-bug green #8FE36B with warm yellow spots. Keep the glow INSIDE the cap: the game adds the light around it. |
| ✅ | `enemies/enemy-glowshroom-midge.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Midge: a tiny round gunmetal flying robot with four whirring see-through wings, seen from above, facing DOWN. A little needle nose, one purple ring eye. Cute and annoying. |
| ✅ | `enemies/enemy-glowshroom-moth.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Moth Drone: a fuzzy robot moth seen from above, flying DOWN. Big soft patterned wings in dusty lilac and cream with eye spots, feathery antennae, a small gunmetal body, one big purple ring eye gazing lovingly. Sweet, not scary. |
| ✅ | `enemies/enemy-glowshroom-dragonfly.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Dragonfly: a long thin gunmetal robot dragonfly seen from above, flying DOWN. Four narrow teal glass wings, a jointed tail, twin barrels under its chin, one purple ring eye. |
| ✅ | `enemies/enemy-glowshroom-puffcap.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Puffcap: a round robot mushroom puffed up with air like a balloon, seen from above, facing DOWN. Cream and plum cap with bolted seams and little valves round the rim, cheeks full, one purple ring eye. It looks ready to pop. |
| ✅ | `enemies/enemy-glowshroom-bigcap.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Big Cap: a huge heavy toadstool robot seen from above, facing DOWN. A wide spotted gunmetal-and-coral cap like an umbrella, three small round hatches round the rim, one big purple ring eye under the front edge. |
| ✅ | `enemies/enemy-glowshroom-skimmer.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Skimmer: a pond-skater robot seen from above, facing DOWN. A slim gunmetal body, six long thin bent legs with little floats on the ends, one purple ring eye. |
| ✅ | `enemies/enemy-glowshroom-croaker.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Croaker body: a squat robot frog sitting on a lily pad, seen from above, facing DOWN. Gunmetal-green plates, two round eye bumps and one purple ring eye. Its back is flat and plain in the middle: the gun is a separate picture on top. |
| ✅ | `enemies/enemy-glowshroom-croaker-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Croaker's gun: a small round gunmetal dome with one fat stubby barrel pointing DOWN, like a tongue poking out. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `bosses/miniboss-glowshroom-mothilda.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Mothilda: a gigantic, gentle robot moth seen from above, facing DOWN. Enormous velvety wings in plum, gold and cream with two big sleepy eye patterns, a fluffy collar, curled antennae with little brass bells, one large purple ring eye. Grand and a bit shy. |
| ✅ | `bosses/boss-glowshroom-king-croak.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | King Croak: a giant robot frog seen from above and a bit in front, facing DOWN the screen. Big gunmetal-green plates, webbed feet spread wide, a wonky gold paper crown, two round eye bumps and one big purple ring eye between them, a wide shut mouth. His belly is a huge round GLASS JAR full of glowing green glow-bugs (and one sleepy star), with a brass lid rim. Leave two plain brass loops low on either side of the jar: the buckles are separate pictures. |
| ✅ | `bosses/boss-glowshroom-king-croak-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | King Croak, mouth OPEN: the same picture edited on the same canvas. Mouth wide open, the jar's lid loose and tipping, glow-bugs crowding to the top, crown slipping. |
| ✅ | `bosses/boss-glowshroom-king-croak-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | King Croak, fed up: the same picture edited on the same canvas. The jar cracked with glow-bugs escaping, dents and a loose spring, the crown over one eye, dizzy. Funny, not sad. |
| ✅ | `bosses/bosspart-glowshroom-croak-buckle.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | King Croak's buckle: a chunky brass belt buckle on a short leather strap, holding his jar shut. Weak point, so it must look shootable: bright rim, a little red light. |
| ✅ | `bosses/bosspart-glowshroom-croak-tongue.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | The end of King Croak's tongue: a round, sticky coral-red rubber pad with a metal rim and a ring on top for the chain. Silly. Not pink. |
| ✅ | `bosses/bosspart-glowshroom-croak-tadpole.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A tadpole pod: a round dark-green metal ball with a tiny wiggly tail, one cross little eye and a blinking light. Round and evenly lit (the code spins it). Not pink. |

### Glowshroom Bog ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-glowshroom-soggy-crate.png` | 512×512 | 96×96 | 11 px | top-down | yes | Soggy Crate: a half-sunk wooden crate of scrap with weeds on it, bright bits poking out that glint so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-glowshroom-snapper.png` | 512×512 | 96×96 | 11 px | top-down | yes | Snapper Pod body: a round robot pitcher plant bolted to a mossy stone, metal leaves spread flat round it, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-glowshroom-snapper-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Snapper Pod gun: a small round green dome with one stubby barrel like a puckered mouth. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-glowshroom-stump-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Stump Fort: a huge hollow tree stump turned into a robot fort, metal bands round it, a gun slit at the front (the bottom), a tiny tattered green flag and one big ring eye on top. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

## Priority 3: story + galaxy map (M5)

### The Spark Station: ten rooms of a dollhouse in space

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/station-bedroom.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A small, quiet bedroom: a little bed with a patchwork blanket, a window with the moon in it, and one EMPTY wooden shelf in the middle of the wall. The shelf matters most. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-radio.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A radio booth: a big old teal radio with two round speakers, a microphone on a bendy arm, records on the wall. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-movies.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A tiny movie room: a small screen with red curtains, a projector, a bowl of popcorn. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-nest.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A nest for small flying robot buddies: a wooden perch and a big round nest of blankets and socks. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-trophies.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A trophy room: two long shelves of mismatched cups, one made from a kettle, one from a boot. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-nook.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A reading nook: a squashy red armchair, a lamp and wonky bookshelves. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-paint.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A paint shop: pots of paint on a bench, splats of color on the wall, a ladder. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-snacks.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A snack bar run by a robot: a wooden counter, three stools, a big soup pot, exactly one spoon hanging on a hook. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-workshop.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | A workshop: a workbench with a pair of amber ship wings on it, tools hanging on the wall. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |
| ✅ | `backgrounds/station-door.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | The front door of a space station: a round airlock door with a porthole showing stars, a doormat, a coat hook with a tiny raincoat. A cozy dollhouse room seen straight from the front with its front wall missing, LIT by one warm hanging lamp, wooden floor along the bottom 18%. Keep the left quarter plain and empty (a character stands there) and nothing important in the bottom 25% (the name goes there). No people, no robots, no writing. The game tints it dark blue for "not lit yet". |

### Gear sold in Ember Forge

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-snowball-cannon.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Snowball Cannon": a fat pale-blue mortar with frost on the rim and one big snowball in its mouth. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-ember-spitter.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Ember Spitter": a little black iron stove with a brass spout, warm embers flying out. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-spark-sprinkler.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Spark Sprinkler": a brass garden sprinkler with three spinning arms, throwing cyan sparks. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-oven-glove.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Oven Glove": a puffy quilted red oven glove with a little yellow duck on it, inside a shiny see-through bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-lava-lamp.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Lava Lamp": a glass lava lamp with fat orange blobs in it, on a brass base with a plug. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ui/icon-tailmode-ring.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "all round" mode: six short lines pointing out from the middle, like a sun with no face. White symbol with a dark outline; sits on a round button. |
| ✅ | `ships/mount-nose-snowball-cannon.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Snowball Cannon, bolted onto the nose: a short fat pale-blue barrel with a frosty rim, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-nose-ember-spitter.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Ember Spitter, bolted onto the nose: a small black iron pot with a brass spout, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-tail-spark-sprinkler.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Spark Sprinkler, on the tail: a small brass three-armed garden sprinkler seen from above. |
| ✅ | `ships/wing-toaster-bot.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wingbot "Toaster Bot": a tiny friendly chrome toaster robot seen from above, facing UP, two slots with toast poking out, two cyan eyes on the front, little stub wings. Also its own shop icon (about 104 units). |
| ✅ | `bullets/shot-player-snowball.png` | 128×128 | 30×30 | 9 px | top-down, any angle | yes | Snowball: a round packed white snowball with pale-blue shading and a cyan #43EDFF rim, thin dark outline. Evenly lit. |
| ⬜ | `bullets/shot-player-ember.png` | 128×128 | 14×26 | — | top-down, faces UP | yes | *Code draws it; art optional:* Ember, pointing UP: a small warm-gold teardrop of fire with a white middle and a cyan #43EDFF edge, so it reads as YOURS. Not pink. |
| ⬜ | `bullets/shot-player-spark.png` | 128×128 | 12×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Spark Sprinkler shot, pointing UP: a small bright four-pointed cyan spark, stretched a bit. |
| ✅ | `bullets/shot-player-toast.png` | 128×128 | 26×30 | 9 px | top-down | yes | A slice of toast, the rounded top pointing UP: golden brown with a darker crust, a pat of butter in the middle, a thin cyan #43EDFF outline. |

### Gear sold on Carnival Comet

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-pinball-launcher.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Pinball Launcher": a spring plunger and a little chute full of shiny steel balls, two red flippers on top. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-disco-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Disco Blaster": a mirror ball sitting in a short fat purple barrel, little squares of light around it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-mine-layer.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Mine Layer": a round metal chicken with a hatch underneath and a spiky little mine peeking out like an egg. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-big-top.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Big Top": a tiny red-and-cream striped circus tent inside a shiny see-through bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-carousel.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Carousel": a tiny gold merry-go-round with three little horses and sparks coming off the top. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-pinball-launcher.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Pinball Launcher, bolted onto the nose: a short steel chute with a red spring behind it and a ball at the top, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-nose-disco-blaster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Disco Blaster, bolted onto the nose: a short fat purple barrel with a small mirror ball in its mouth, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-tail-mine-layer.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Mine Layer, on the tail: a small round steel hatch with two hinges, seen from above. |
| ✅ | `bullets/shot-player-pinball.png` | 128×128 | 20×20 | 13 px | top-down, any angle | yes | Pinball: a shiny round steel ball with a white glint and a cyan #43EDFF rim, thin dark outline. Evenly lit. |
| ✅ | `bullets/shot-player-disco.png` | 128×128 | 22×22 | 12 px | top-down, any angle | yes | Disco ball: a round mirror ball of small white and cyan #43EDFF squares with a thin dark outline. The code makes it bigger. Not pink. |
| ✅ | `bullets/shot-player-mine.png` | 128×128 | 17×17 | 15 px | top-down, any angle | yes | Mine: a small round steel ball with eight stubby cyan #43EDFF bumps round the edge and a white light in the middle, thin dark outline. The code makes it bigger and turns it slowly. |

### Gear sold in the Geode Mines

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-vortex-vac.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Vortex Vac": a round old vacuum cleaner squashed into a cannon, a cyan swirl spinning in its wide mouth. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-crystal-chucker.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Crystal Chucker": a wooden catapult-cannon loaded with one big cyan crystal. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-mole-drill.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Mole Drill": a stubby steel drill with a tiny mole nose and whiskers on the end. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-geode-shell.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Geode Shell": a round gray rock cracked open, sparkling violet crystal inside, under a shiny see-through bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-crystal-heart.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Crystal Heart": a chunky heart-shaped violet crystal held in a brass ring with two wires. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-vortex-vac.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Vortex Vac, bolted onto the nose: a short fat vacuum nozzle pointing UP with a cyan swirl inside. Sits over the nose tip. |
| ✅ | `ships/mount-nose-crystal-chucker.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Crystal Chucker, bolted onto the nose: a little wooden cradle with a cyan crystal in it, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-tail-mole-drill.png` | 256×256 | 32×32 | 16 px | top-down, faces UP | yes | Mole Drill, bolted onto the tail: a small steel drill pointing DOWN. |
| ✅ | `bullets/shot-player-vortex.png` | 128×128 | 52×52 | 5 px | top-down, any angle | yes | Vortex Vac shot: a round swirl of cyan #43EDFF and white, like water going down a plughole. The code spins it, so light it evenly. |
| ✅ | `bullets/shot-player-crystal.png` | 128×128 | 26×42 | — | top-down, faces UP | yes | *Code draws it; art optional:* Crystal Chucker shot, pointing UP: one chunky pale cyan crystal with bright facets. |
| ✅ | `bullets/shot-player-shard.png` | 128×128 | 10×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* A shard of the broken crystal, pointing UP: a thin pale cyan sliver. |
| ✅ | `bullets/shot-player-drill.png` | 128×128 | 26×36 | — | top-down, faces UP | yes | *Code draws it; art optional:* Mole Drill shot, pointing UP: a short steel drill bit with a cyan #43EDFF spiral. |

### Co-op 2.0: emote stickers

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/icon-emote-nice.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "Nice!": a thumbs up in a chunky glove. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-emote-help.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "Help!": a round lifebelt, stripes in two greys. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-emote-ha.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "Ha ha!" (and the button that opens the stickers): a round face laughing with its eyes shut. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-emote-thanks.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "Thank you!": a chunky heart. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-emote-follow.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "Follow me!": a little triangle flag on a pole, waving. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-emote-honk.png` | 128×128 | 48×48 | 5 px | flat | yes | Emote "HONK!": an old bicycle horn with a round rubber bulb, three small lines coming out. White symbol with a dark outline; sits on a round button. |

### Spark Runs: the races

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `fx/race-post.png` | 256×256 | 56×56 | 9 px | 3/4 view | yes | Race gate post, not lit yet: a round lantern with dark blue glass on a stubby brass post. Two of them make a gate, and the ship flies between. |
| ✅ | `fx/race-post-lit.png` | 256×256 | 56×56 | 9 px | 3/4 view | yes | EDIT of race-post: the same post, the same size and place, with warm cream light on (#FFE9A8). |
| ✅ | `fx/race-post-gold.png` | 256×256 | 56×56 | 9 px | 3/4 view | yes | EDIT of race-post: the same post in shiny gold with a gold light. Gold gates count double. |
| ✅ | `fx/race-conebot.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | A Conebot: an orange traffic cone robot with a white stripe, one purple ring eye under a grumpy eyebrow, folded arms and tiny boots. It does NOT want to be bumped. |
| ✅ | `fx/race-conebot-dizzy.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | EDIT of race-conebot: the same Conebot just after a bump: its eye is a dizzy swirl and the tip of the cone is bent. Silly, not hurt. |
| ✅ | `ui/race-cup-bronze.png` | 256×256 | 120×120 | 4 px | flat | yes | A race cup with two handles and a little lantern on the front, in bronze. |
| ✅ | `ui/race-cup-silver.png` | 256×256 | 120×120 | 4 px | flat | yes | EDIT of race-cup-bronze: the same cup in silver. |
| ✅ | `ui/race-cup-gold.png` | 256×256 | 120×120 | 4 px | flat | yes | EDIT of race-cup-bronze: the same cup in shiny gold, the lantern lit. |

### Midnight mode: three ships

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-midnight-raven-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Midnight Raven (its move is Tiptoe: it goes see-through), LOOK 1 "Junk": a sleek, quiet raven: long swept wings with feather-shaped edges, a short pointed beak for a nose, amber enamel panels (so paint jobs work) with deep midnight blue feather tips and trim, two sleepy cyan cockpit windows like half-shut eyes. Elegant and a bit cheeky, never scary. |
| ✅ | `ships/hull-midnight-raven-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Midnight Raven (its move is Tiptoe: it goes see-through), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-midnight-raven-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Midnight Raven (its move is Tiptoe: it goes see-through), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-midnight-raven-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Midnight Raven (its move is Tiptoe: it goes see-through), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-dawnbreaker-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dawnbreaker, THE LEGENDARY SHIP (its move is Sunup: robot bullets turn into scrap), LOOK 1 "Junk": the grandest ship of all, like a rooster made of sunrise: proud wings that sweep FORWARD like opening arms, a rounded red comb-shaped fin on top, a tail of five fanned-out feathers, a round warm glowing window in the middle like a little sun. |
| ✅ | `ships/hull-dawnbreaker-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dawnbreaker, THE LEGENDARY SHIP (its move is Sunup: robot bullets turn into scrap), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-dawnbreaker-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dawnbreaker, THE LEGENDARY SHIP (its move is Sunup: robot bullets turn into scrap), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-dawnbreaker-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dawnbreaker, THE LEGENDARY SHIP (its move is Sunup: robot bullets turn into scrap), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-rift-runner-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner Classic, a keepsake from Spark Runners 1. Same pictures as that game, LOOK 1 "Junk": the sleek star fighter from Spark Runners 1. |
| ✅ | `ships/hull-rift-runner-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner Classic, a keepsake from Spark Runners 1. Same pictures as that game, LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-rift-runner-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner Classic, a keepsake from Spark Runners 1. Same pictures as that game, LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-rift-runner-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner Classic, a keepsake from Spark Runners 1. Same pictures as that game, LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ui/icon-move-tiptoe.png` | 128×128 | 48×48 | 5 px | flat | yes | Tiptoe (the Midnight Raven's move): one little boot standing on its toes, with two small quiet curved lines by it. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-move-sunup.png` | 128×128 | 48×48 | 5 px | flat | yes | Sunup (the Dawnbreaker's move): half a round sun coming up over a line, with five bold rays. White symbol with a dark outline; sits on a round button. |

### Midnight mode: gear

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-alarm-clock.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Alarm Clock": a short fat teal cannon with a round brass alarm clock for a mouth, two little bells on top, ringing. No numbers on the clock. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-big-duvet.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Big Duvet": a puffy folded quilt in midnight blue and cream squares, wrapped snugly round a small shiny bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-midnight-oil.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Midnight Oil": an old brass oil lamp with a tall glass chimney, a soft blue flame with a star in it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-alarm-clock.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Alarm Clock, bolted onto the nose: a short teal barrel pointing UP with a round brass clock rim at its mouth and two tiny bells. Sits over the nose tip. |
| ✅ | `bullets/shot-player-clock.png` | 128×128 | 30×32 | 8 px | top-down, any angle | yes | Alarm Clock shot: a tiny round clock with two bells, white face, thick cyan #43EDFF rim, two hands, thin dark outline. Evenly lit (the code turns it). No numbers. |
| ✅ | `bullets/shot-player-brrring.png` | 128×128 | 24×16 | — | top-down, faces UP | yes | *Code draws it; art optional:* A ring of sound from the Alarm Clock, flying UP: one thick curved cyan #43EDFF arc like a "(" lying on its side, with a smaller white arc inside it. |

### Gear sold on the Lantern Ark

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-sunbeam.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Sunbeam" (LEGENDARY): a fat brass cannon with a small smiling sun sitting in its mouth, chunky rays, warm and friendly. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-comet-tail.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Comet Tail": a small round icy comet with a swishy three-part sparkly tail. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-chandelier-dome.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Chandelier Dome": a little gold chandelier hung with crystals inside a shiny see-through bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-fairy-lights.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Fairy Lights": a tangled ball of fairy lights in mustard, teal and coral, one bulb off, a plug dangling out. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-sunbeam.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Sunbeam, bolted onto the nose: a short fat brass barrel pointing UP with a little glowing half-sun in its mouth. Sits over the nose tip. |
| ✅ | `ships/mount-tail-comet-tail.png` | 256×256 | 32×32 | 16 px | top-down, faces UP | yes | Comet Tail, bolted onto the tail: a small pale blue icy ball with three sparkly fins pointing DOWN. |
| ✅ | `ships/wing-jar-bot.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wingbot "Jar Bot": a tiny friendly glass jar robot seen from above, facing UP, a gingham lid, two cyan eyes, little stub wings, one green-gold glow-bug inside. Also its own shop icon (about 104 units). |
| ✅ | `bullets/shot-player-sunbeam.png` | 128×128 | 24×64 | — | top-down, faces UP | yes | *Code draws it; art optional:* Sunbeam shot, pointing UP: a long soft-ended bar of warm white light with a thick cyan #43EDFF edge and a thin dark outline. The code makes it wider. |
| ✅ | `bullets/shot-player-comet.png` | 128×128 | 20×40 | — | top-down, faces UP | yes | *Code draws it; art optional:* Comet Tail shot, pointing UP: a small white ball with a short cyan #43EDFF tail below it and one sparkle. |
| ✅ | `bullets/shot-player-glowbug.png` | 128×128 | 26×30 | — | top-down, faces UP | yes | *Code draws it; art optional:* Glow-bug shot, flying UP: a tiny round cyan-green glow-bug with two blurry wings, smiling. Thin dark outline. |

### Friends from game 1

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-nul1-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | NUL-1 (Emperor Null after his reboot): the small, round, friendly tidy-up robot. Same picture as Spark Runners 1. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-nul1-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | NUL-1, feeling bad about something. Same picture as Spark Runners 1. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-static-prime-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static, the crackly radio robot. Same picture as Spark Runners 1. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-static-prime-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static, happy. Same picture as Spark Runners 1. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-static-prime-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static, worried. Same picture as Spark Runners 1. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Story pictures: the ending

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/story-dot-jars.png` | 1024×1536 | full screen | — | illustration | **solid** | THE ENDING, 1: tiny Dot the night-light, seen from behind, standing all alone in front of a giant wall of shelves with hundreds of glowing jars, a sleepy star in each. The huge empty ball gown lies in a heap beside her. She looks very small. Cozy and a bit sad, never scary. Keep the bottom third calm and dark: the talking goes there. |
| ✅ | `backgrounds/story-stars-home.png` | 1024×1536 | full screen | — | illustration | **solid** | THE ENDING, 2: hundreds of little gold stars streaming UP out of open jars, out through a big round window and into a deep blue night sky that is filling up with light. Small happy robots (magpies, a teacup, a lamp post) hold jar lids and look up. Joyful. Keep the bottom third calm and dark: the talking goes there. |
| ✅ | `backgrounds/story-dot-shelf.png` | 1024×1536 | full screen | — | illustration | **solid** | THE ENDING, 3: a small wooden shelf by a round window full of stars, in a cozy bedroom. On it, side by side: Dot the night-light, glowing warm gold and smiling with her eyes closed, and Lefty the stripy odd sock leaning on her. There is an empty space next to them, just the size of a bear. Keep the bottom third calm and dark: the talking goes there. |

### The true ending

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/story-sunrise.png` | 1024×1536 | full screen | — | illustration | **solid** | THE TRUE ENDING: the very first sunrise. Seen from behind, on a wide wooden windowsill: tiny Dot the night-light in the middle, Lefty the stripy odd sock leaning on her, and a brass alarm clock in a nightcap beside them, all small and dark against an ENORMOUS warm sun coming up over soft pink clouds. Gold light pours into a cozy bedroom. Quiet, huge and happy. Keep the bottom third calm and dark: the words go there. |
| ✅ | `portraits/portrait-snooze-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Lord Snooze, a round old brass alarm clock in a striped nightcap: cream clock face with no numbers, one purple ring eye wide open and pleased, two black clock hands turned up like a happy moustache. Deep blue night behind him. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-snooze-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Lord Snooze, the same clock, very tired and grumpy: the ring eye half shut, the clock hands drooping like a sad moustache, the nightcap slipping. Funny, never mean. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Lefty

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-sock-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Lefty, a friendly old odd sock standing up on his own: coral wool with cream stripes, one darned teal patch, two mismatched button eyes, a stitched smile. Warm brown mine behind him, one lit lamp. He has been waiting a long time, and he is cheerful about it. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-sock-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Lefty, the same sock, drooping a little at the top, button eyes looking down. Gentle and brave, never sad enough to upset a young child. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Gear sold on Cloudtop Isles

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-lighthouse-beam.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Lighthouse Beam": a tiny red-and-white lighthouse lying on its side like a cannon, a bright round lamp at the front. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-thunder-whistle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Thunder Whistle": a fat brass referee whistle with a small storm cloud and one lightning bolt coming out. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-thundercloud.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Thundercloud": a round, pleased little storm cloud inside a shiny see-through bubble. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-windmill.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Windmill": a small wooden windmill with four cloth sails, a plug dangling from it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-lighthouse-beam.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Lighthouse Beam, bolted onto the nose: a short striped red-and-white barrel with a round glass lamp at the top, pointing UP. Sits over the nose tip. |
| ✅ | `ships/mount-nose-thunder-whistle.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Thunder Whistle, bolted onto the nose: a small brass whistle pointing UP. Sits over the nose tip. |
| ✅ | `ships/wing-kite-bot.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wingbot "Kite Bot": a tiny friendly orange diamond-shaped kite robot seen from above, point UP, two cyan eyes, a short tail with two bows. Also its own shop icon (about 104 units). |
| ✅ | `bullets/shot-player-lamplight.png` | 128×128 | 14×46 | — | top-down, faces UP | yes | *Code draws it; art optional:* Lighthouse Beam shot, pointing UP: a long soft-ended bar of warm white light with a cyan #43EDFF edge. |
| ✅ | `bullets/shot-player-toot.png` | 128×128 | 24×34 | — | top-down, faces UP | yes | *Code draws it; art optional:* Thunder Whistle shot, pointing UP: a chunky cyan #43EDFF lightning bolt coming out of a small white puff of cloud. |

### Galaxy map

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-galaxy-map.png` | 1024×1536 | full screen | — | illustration | **solid** | Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top. |
| ✅ | `map/planet-rustfall.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Rustfall: orange desert planet with scrap-heap rings. |
| ✅ | `map/planet-glowshroom.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Glowshroom Bog: a round, dark-teal swamp planet with fat glowing mushrooms growing out of its edge and lily-pad continents. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-emberforge.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Ember Forge: a dark volcanic planet with warm orange lava cracks and one chimney puffing a smoke ring. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-carnival.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Carnival Comet: a small icy comet with a striped big-top tent and a Ferris wheel on it, strings of light bulbs all round (half of them missing), and a long soft tail of confetti. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-cloudtop.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Cloudtop Isles: a round blue planet that is nearly all cloud, with little green islands floating above it and one tall red-and-white lighthouse (dark) on the biggest. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-ark.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | The Lantern Ark: not a planet but a great big round flying house-ship, patched together out of lanterns, prams, chimneys and one piano, with warm light in its little windows and a striped flag. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-darkdrawer.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | The Dark Drawer: an old wooden chest of drawers floating in space, one drawer pulled open a little way with warm light, buttons, string and a tuft of fluff spilling out. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-dawn.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | The Snooze: an enormous four-poster bed floating in space with a patchwork quilt, a big round glowing lump under it (the sun, asleep), gold light leaking out round the edges. Same size and drawing style as planet-rustfall. |
| ✅ | `map/planet-geode.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Geode Mines: a dark, lumpy rock planet cracked open on one side like a geode, violet and teal crystals sparkling inside, a tiny wooden mine lift on the edge. Same size and drawing style as planet-rustfall. |
| ✅ | `map/map-node-level.png` | 256×256 | 112×112 | 5 px | flat | yes | Level stop on a world map. The game writes the number or LOCK on it. |
| ✅ | `map/map-node-level-lit.png` | 256×256 | 112×112 | 5 px | flat | yes | The same level stop, LIT: a level you have cleared. Edited on the same canvas, so it swaps in place. |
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

### Ember Forge: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-emberforge-rock-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Ember Forge at night, seen from straight above: dark purple-black volcanic rock in big plates, thin dull-orange cracks between them (mostly toward the edges), the middle plain. Warm and calm, not scary. No bright glows: the game adds the light. |
| ✅ | `backgrounds/bg-emberforge-lava-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A slow river of lava seen from straight above, flowing down the middle between dark rock banks: deep orange-red with soft cooled skin plates floating on it, even enough to see robots and pink bullets over. The banks take up the outer quarter on each side. |
| ✅ | `backgrounds/bg-emberforge-works-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of a bottle factory at night, seen from straight above: dark riveted iron plates, two long conveyor belts running top to bottom near the edges, grates with a faint warm glow under them. The middle plain. No writing. |
| ✅ | `backgrounds/bg-emberforge-mallow-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of a marshmallow mine, seen from straight above: soft cream-and-vanilla puffy ground with toasted brown patches, little mine-cart tracks near the edges, a dusting of sugar. The middle plain and not too bright, so white shots still show. |
| ✅ | `backgrounds/bg-emberforge-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Jagged dark volcanic rocks leaning in from the left and right edges, a thin warm orange rim on the side toward the middle. The middle 60% completely empty. |
| ✅ | `props/prop-emberforge-spire.png` | 512×512 | 192×192 | 5 px | top-down | yes | A twisty spire of black volcanic rock seen from above, one glowing crack. |
| ✅ | `props/prop-emberforge-cooled-lava.png` | 512×512 | 192×192 | 5 px | top-down | yes | A puddle of cooled lava like a burnt pancake, seen from above, with a warm edge. |
| ✅ | `props/prop-emberforge-bucket.png` | 512×512 | 192×192 | 5 px | top-down | yes | A huge iron bucket on a chain, half full of cooling metal, seen from above. |
| ✅ | `props/prop-emberforge-warning-sign.png` | 512×512 | 192×192 | 5 px | top-down | yes | A bent yellow-and-black warning sign with a picture of a hot foot on it, seen from above and a bit in front. No writing. |
| ✅ | `props/prop-emberforge-spoon.png` | 512×512 | 192×192 | 5 px | top-down | yes | One enormous half-finished spoon lying on the rock, seen from above. |
| ✅ | `props/prop-emberforge-bridge.png` | 512×512 | 192×192 | 5 px | top-down | yes | A short broken plank bridge with rope sides, seen from above. |
| ✅ | `props/prop-emberforge-bottles.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wooden crate of round glass bottles with ribbons on their necks, each with a faint warm glow inside, seen from above. |
| ✅ | `props/prop-emberforge-pipes.png` | 512×512 | 192×192 | 5 px | top-down | yes | A knot of fat copper pipes with a pressure dial and a puff of steam, seen from above. |
| ✅ | `props/prop-emberforge-press.png` | 512×512 | 192×192 | 5 px | top-down | yes | A giant stamping press, seen from above: a square iron head on four posts, with a spoon shape cut into it. |
| ✅ | `props/prop-emberforge-mallow-pile.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wobbly heap of big marshmallows, some toasted, seen from above. |
| ✅ | `props/prop-emberforge-biscuits.png` | 512×512 | 192×192 | 5 px | top-down | yes | Two giant square biscuits leaning on each other, seen from above. |
| ✅ | `props/prop-emberforge-campfire.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little ring of stones with a campfire and three long forks stuck round it, seen from above. |

### Ember Forge: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-emberforge-vent.png` | 512×512 | 120×120 | 9 px | top-down | yes | Lava vent: a round cracked hole in dark rock seen from above, the crack rim crusted and a dull dark-red inside. Quiet: the game draws the glow and the spurt. No ring eye. |
| ✅ | `ground/ground-emberforge-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Miner's Lamp, UNLIT: a stout iron miner's lamp with thick glass on a stone block, seen from above, its glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-emberforge-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Miner's Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-emberforge-cinder.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Cinder: a round lump of coal with little iron wings and a warm orange crack across it, seen from above, facing DOWN. One purple ring eye. Grumpy and small. |
| ✅ | `enemies/enemy-emberforge-tongs.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Tongs: a flying pair of blacksmith's tongs seen from above, jaws pointing DOWN and open, two little rotors on the handles, one purple ring eye at the hinge. |
| ✅ | `enemies/enemy-emberforge-anvil.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Anvil: a solid iron anvil hanging under one small, struggling propeller, seen from above. One sleepy purple ring eye on its front (the bottom). It must look very heavy. |
| ✅ | `enemies/enemy-emberforge-bottler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Bottler: a round gunmetal worker robot in a little apron, seen from above, facing DOWN, hugging a big round corked bottle with warm orange glow inside and a ribbon on its neck. The bottle must read at 96 px. One purple ring eye. |
| ✅ | `enemies/enemy-emberforge-sparkler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Sparkler: a round hub with six short sparking rods sticking out like a wheel, seen from above, one purple ring eye in the middle. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-emberforge-kiln.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Kiln: a flying brick-and-iron oven seen from above, facing DOWN, an arched door with a little window at the front (the bottom) and a warm glow behind it, two stubby chimneys, one big purple ring eye above the door. |
| ✅ | `enemies/enemy-emberforge-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Coal Cart body: a chunky iron mine cart full of coal on four wheels, seen from above, facing DOWN, one purple ring eye on the front edge. The coal is flat and plain in the middle: the gun is a separate picture on top. |
| ✅ | `enemies/enemy-emberforge-cart-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Coal Cart gun: a small round iron dome with one short fat barrel pointing DOWN. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-emberforge-mallow.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Mallow: a happy, squishy marshmallow robot with tiny stick arms, holding a long fork, seen from the front and a bit above. Cream white with a golden toasted top that glints, one big friendly purple ring eye and a smile. |
| ✅ | `bosses/miniboss-emberforge-huff-and-puff.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Huff and Puff: two giant leather-and-brass fireplace bellows bolted together side by side, seen from above, nozzles pointing DOWN. Each has its own purple ring eye and eyebrow rivets: the left one is puffed up fat and cross, the right one is squeezed flat and cross. Funny. |
| ✅ | `bosses/boss-emberforge-old-smelty.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Old Smelty: a giant old blast furnace that got up and walked, seen from above and a bit in front, facing DOWN the screen. A round riveted iron belly with an arched oven door (shut, warm light round its edges), two bent chimneys like ears, a moustache made of brushes, four stubby iron legs, one big purple ring eye above the door. A knitted scarf round his middle. Leave two plain pipe ends low on either side of the door: the taps are separate pictures. |
| ✅ | `bosses/boss-emberforge-old-smelty-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Old Smelty, oven door OPEN: the same picture edited on the same canvas. The door hangs open with bright orange fire and a row of glowing bottles inside, steam from the chimneys. |
| ✅ | `bosses/boss-emberforge-old-smelty-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Old Smelty, worn out: the same picture edited on the same canvas. One chimney bent right over, rivets popped, the door hanging by one hinge, bottles rolling out, scarf undone. Funny, not sad. |
| ✅ | `bosses/bosspart-emberforge-smelty-tap.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | Old Smelty's tap: a big brass tap with a red wheel handle and a drip of orange. Weak point, so it must look shootable: bright rim, a little red light. |
| ✅ | `bosses/bosspart-emberforge-smelty-ladle.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | Old Smelty's ladle: the round iron bowl of a giant soup ladle seen from above, a splash of orange soup in it, a ring on top for the chain. |
| ✅ | `bosses/bosspart-emberforge-smelty-bottle.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A bottle of lava glow: a small round corked glass bottle full of bright orange with a ribbon on its neck and a blinking light on the cork. Round and evenly lit (the code spins it). Not pink. |
| ✅ | `bosses/bosspart-emberforge-coal.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A hot coal: a round lump of black coal with orange cracks and one blinking light. Round and evenly lit (the code spins it). Not pink. |

### Ember Forge ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-emberforge-spoon-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Spoon Heap: a shiny heap of reject spoons (bent ones, ones with holes), with bright glints so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-emberforge-spit-pipe.png` | 512×512 | 96×96 | 11 px | top-down | yes | Spit Pipe body: a round iron collar bolted onto hot rock with four fat rivets and a pressure dial, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-emberforge-spit-pipe-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Spit Pipe gun: a small round copper dome with one short, sooty barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-emberforge-oven-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Oven Fort: a square brick oven turned into a little fort, a gun slit at the front (the bottom), a chimney with a tiny tattered orange flag, and one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Carnival Comet: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-carnival-midway-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The midway of a funfair at night, seen from straight above: wide planks painted in faded plum and teal diamonds, a worn path down the middle, a few trodden streamers toward the edges, patches of pale comet ice showing through. The middle plain and calm. No bright lights: the game adds them. |
| ✅ | `backgrounds/bg-carnival-parade-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A parade street at night, seen from straight above: smooth dark blue paving with big faded painted stars in a row down both sides, confetti swept into the gutters. The middle 60% plain, even and dark enough for pink bullets to show. |
| ✅ | `backgrounds/bg-carnival-derby-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A bumper-car floor seen from straight above: shiny dark teal metal sheets with a soft checker pattern, long curvy black tyre marks, a yellow-and-black painted rail along each edge. Calm middle. |
| ✅ | `backgrounds/bg-carnival-bigtop-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The inside floor of a circus tent seen from straight above: soft dark-amber sawdust with raked lines, a faint painted ring running off both edges, red-and-cream tent cloth folded along the outer edges. The middle plain. |
| ✅ | `backgrounds/bg-carnival-mirrors-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of a hall of mirrors seen from straight above: big diamond tiles of pale silver-blue glass, each a slightly different shade, thin brass lines between them, soft smeary reflections. Cool, dreamy and not too bright, so white shots still show. |
| ✅ | `backgrounds/bg-carnival-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Striped tent edges and strings of triangle bunting leaning in from the left and right, a few dark (unlit) light bulbs on wires. Dusky plum, teal and cream. The middle 60% completely empty. |
| ✅ | `props/prop-carnival-tent.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little round striped tent, plum and cream, with a flag on top, seen from above. |
| ✅ | `props/prop-carnival-bulb-sign.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big arrow-shaped fairground sign edged with round bulbs, half of them missing, seen from above and a bit in front. No writing. (The game makes it glow.) |
| ✅ | `props/prop-carnival-candy-floss.png` | 512×512 | 192×192 | 5 px | top-down | yes | A candy-floss cart with a giant swirl of pale blue floss on a stick, seen from above. Blue, not pink. |
| ✅ | `props/prop-carnival-teacups.png` | 512×512 | 192×192 | 5 px | top-down | yes | Three empty teacup-ride cups on a round saucer platform, seen from above. |
| ✅ | `props/prop-carnival-ticket-roll.png` | 512×512 | 192×192 | 5 px | top-down | yes | A giant roll of paper tickets that has come undone, seen from above. No writing. |
| ✅ | `props/prop-carnival-float.png` | 512×512 | 192×192 | 5 px | top-down | yes | A parade float shaped like a sleepy crescent moon on wheels, seen from above. |
| ✅ | `props/prop-carnival-drum.png` | 512×512 | 192×192 | 5 px | top-down | yes | A huge marching drum with gold zigzags and two sticks lying on it, seen from above. |
| ✅ | `props/prop-carnival-bumper-wall.png` | 512×512 | 192×192 | 5 px | top-down | yes | A stack of striped yellow-and-black rubber bumpers, seen from above. |
| ✅ | `props/prop-carnival-tyres.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wobbly pile of old tyres painted in bright colors, seen from above. |
| ✅ | `props/prop-carnival-cannon.png` | 512×512 | 192×192 | 5 px | top-down | yes | A circus cannon painted with stars, a cushion in front of it, seen from above. |
| ✅ | `props/prop-carnival-ball.png` | 512×512 | 192×192 | 5 px | top-down | yes | A giant circus ball, half teal and half cream with a gold star, seen from above. |
| ✅ | `props/prop-carnival-mirror.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tall wonky funhouse mirror in a curly brass frame, seen from above and a bit in front, its silver glass bent into waves with a soft shine. It must look like you could fly right in. |

### Carnival Comet: Twinkle

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pickups/star-twinkle.png` | 512×512 | 84×84 | 12 px | straight from the front | yes | Twinkle, the littlest star: a small, round-pointed, chubby five-point star with a soft gold glow INSIDE her edges, two big happy eyes, rosy orange cheeks and a tiny paper party hat. She leads the parade, so she looks proud. Not a robot: no ring eye. |
| ✅ | `pickups/star-twinkle-asleep.png` | 512×512 | 84×84 | 12 px | straight from the front | yes | Twinkle, asleep: the same picture edited on the same canvas, so the two line up exactly. Eyes closed, little smile, hat slipped over one eye, her glow turned down to a dusky blue-gold. |

### Carnival Comet: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-carnival-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Big Bulb, UNLIT: one giant fairground light bulb lying in a brass socket on a round wooden base, seen from above, its glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-carnival-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Big Bulb, LIT: the same bulb edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A with a bright squiggle of wire inside. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-carnival-balloon.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Balloon Bot: a round, shiny teal balloon seen from the front and a bit above, with one purple ring eye and a tiny gunmetal box of a body dangling on a short string. Cheeky. |
| ✅ | `enemies/enemy-carnival-dart.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Dart Bot: a fat fairground dart seen from above, steel point facing DOWN, three stubby striped feather-fins at the top, one purple ring eye on its middle. |
| ✅ | `enemies/enemy-carnival-bumper.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Bumper Car: a round little fairground bumper car seen from above, facing DOWN, a thick black rubber ring all the way round it (this must read clearly: it bounces), yellow body with a star on the hood, a pole with a spark on top at the back, one purple ring eye as its headlight. |
| ✅ | `enemies/enemy-carnival-pony.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Merry Pony: a merry-go-round horse robot seen from the front and a bit above, on a short twisty brass pole, cream with a plum saddle and a gold mane, one purple ring eye, very pleased with itself. |
| ✅ | `enemies/enemy-carnival-juggler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Juggler: a round gunmetal robot on one wheel with four thin arms, seen from above and a bit in front, five small colored balls (teal, gold, cream: NOT pink) in an arc over its head, one purple ring eye. |
| ✅ | `enemies/enemy-carnival-teacup.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Teacup: a giant teacup from a teacup ride seen from straight above, teal with a gold rim and a handle, a dizzy purple ring eye where the tea should be. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-carnival-strongbot.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Mighty Boris: a big barrel-chested circus strongman robot seen from above and a bit in front, a curly moustache made of springs, a leopard-spot belt, holding up a bar with two big round "weights" that are secretly balloons (a tiny knot on each). One big purple ring eye. |
| ✅ | `enemies/enemy-carnival-hotdog.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Hot Dog Cart body: a wheeled hot dog cart seen from above, facing DOWN, a striped awning folded back, one purple ring eye on the front edge. The middle is flat and plain: the gun is a separate picture on top. |
| ✅ | `enemies/enemy-carnival-hotdog-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Hot Dog Cart gun: a round yellow mustard bottle seen from above, its nozzle pointing DOWN. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-carnival-wobbly.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Wobbly: a robot that has gone wavy from looking in funhouse mirrors: tall, thin in the middle and wide at both ends like a squeezed tube, silvery-blue, one stretched purple ring eye and a wobbly smile. Seen from the front. |
| ✅ | `bosses/miniboss-carnival-big-wheely.png` | 512×512 | 224×224 | 7 px | straight from the front | yes | Big Wheely's face: the round hub of a Ferris wheel seen straight on, only the hub (about 160 units across in the middle of the canvas), brass rim with dark empty bulb sockets, one large cross purple ring eye with heavy eyebrow plates and a gritted grille mouth. The wheel behind it and the cabins are separate pictures. |
| ✅ | `bosses/miniboss-carnival-big-wheely-wheel.png` | 1024×1024 | 400×400 | 8 px | top-down, any angle | yes | Big Wheely's WHEEL: the rim and eight spokes of a Ferris wheel seen straight on, plum-and-gold painted steel with round bulbs (half of them missing) along the rim. Empty and see-through between the spokes. The middle 150 units are covered by his face. The code turns it slowly, so make it perfectly round and evenly lit. |
| ✅ | `bosses/boss-carnival-razzle-dazzle.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Razzle Dazzle, SHUT: a giant jack-in-the-box seen from above and a bit in front, facing DOWN the screen. A square wooden box painted plum and gold with big stars, a crank handle on the right side, the lid shut tight, and one big purple ring eye peeking out through a star-shaped hole in the front. Leave two plain brass hinges low on either side of the front: the latches are separate pictures. A fun present, never creepy. He is NOT a clown: no clown face, no clown paint. |
| ✅ | `bosses/boss-carnival-razzle-dazzle-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Razzle Dazzle, OUT: the same box edited on the same canvas, the lid thrown open and a happy showman robot on a fat coil spring popping out of it: gunmetal head with one big purple ring eye, a tall gold top hat with a bulb on it, a huge bow tie, white-gloved hands spread wide. Still inside the same outline as far as possible. Not a clown. |
| ✅ | `bosses/boss-carnival-razzle-dazzle-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Razzle Dazzle, worn out: the open picture edited on the same canvas. The spring is stretched and floppy, the top hat squashed like an accordion, the bow tie undone, stars peeling off the box, the crank bent. Funny, not sad. |
| ✅ | `bosses/bosspart-carnival-cabin.png` | 512×512 | 80×80 | 19 px | top-down, faces DOWN | yes | Big Wheely's cabin: one round Ferris wheel cabin seen straight on, teal with a gold roof and a little window with a red light in it. It is a weak point, so it must look shootable. It hangs upright and does not turn. |
| ✅ | `bosses/bosspart-carnival-balloon-bomb.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A party balloon bomb: a round dark-blue balloon with gold stripes, a knot on top and a blinking light at the bottom. Round and evenly lit (the code spins it). Not pink. |
| ✅ | `bosses/bosspart-carnival-razzle-latch.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | Razzle Dazzle's latch: a chunky brass toggle latch with a red jewel in the middle, seen from the front. Weak point, so it must look shootable: bright rim, a little red light. |
| ✅ | `bosses/bosspart-carnival-razzle-glove.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | Razzle Dazzle's boxing glove: a big round red leather boxing glove punching DOWN, a ring on top where the spring hooks on, a gold star on the back. |
| ✅ | `bosses/bosspart-carnival-razzle-ball.png` | 512×512 | 68×68 | 23 px | top-down, faces DOWN | yes | A juggling ball: a fat round ball, half teal and half cream with a gold band, a few scuffs. Round and evenly lit. Not pink. |

### Carnival Comet ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-carnival-prize-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Prize Heap: a shiny heap of unwon prizes (tin robots, a rubber duck, a coconut, a goldfish bowl with a toy fish), with bright glints so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-carnival-popgun.png` | 512×512 | 96×96 | 11 px | top-down | yes | Popgun Stall body: a round striped stall counter with four fat bolts, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-carnival-popgun-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Popgun Stall gun: a small round wooden dome with one short fat barrel and a cork in the end of it. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-carnival-ticket-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Ticket Fort: a ticket booth turned into a little fort, striped roof, a ticket slot at the front (the bottom) that spits shots, a tiny tattered gold flag, and one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Cloudtop Isles: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-cloudtop-isles-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A moonlit sea of soft blue-gray clouds seen from straight above, with a few small round grassy islands floating on it, kept near the left and right edges. A rope bridge or two. The middle is plain, calm cloud. |
| ✅ | `backgrounds/bg-cloudtop-post-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The roof of a huge sorting office in the clouds, seen from straight above: long slate-blue tiles in neat rows, mail chutes and pigeonholes along the left and right edges, a few loose envelopes. The middle 60% plain and even. |
| ✅ | `backgrounds/bg-cloudtop-row-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Dark, deep-blue sky with heavy rain clouds seen from straight above, and the black water of a sky-lake between them. Small wooden jetties poke in from the edges. Very calm and dark in the middle. |
| ✅ | `backgrounds/bg-cloudtop-tower-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Looking straight down past a very tall stone tower: pale stone blocks with moss running down both outer edges, and between them, far below, tiny clouds and tiny stars in deep blue. The middle plain. |
| ✅ | `backgrounds/bg-cloudtop-nine-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The softest cloud in the world seen from straight above: big puffy quilt squares of pale lavender-blue cloud, stitched together like a duvet, with faint little moons printed on it. Cosy, pale but not white (white shots must show). |
| ✅ | `backgrounds/bg-cloudtop-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Puffy cloud banks with flat comic shading leaning in from the left and right, a few with a tuft of grass or a bit of rope fence on top. Dusky blue and lavender. The middle 60% completely empty. |
| ✅ | `props/prop-cloudtop-island.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tiny round floating island with one tree and a deck chair, seen from above. |
| ✅ | `props/prop-cloudtop-windmill.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little wooden windmill with cloth sails, seen from above and a bit in front. |
| ✅ | `props/prop-cloudtop-mailbox.png` | 512×512 | 192×192 | 5 px | top-down | yes | A round-topped red mailbox on a post, stuffed with letters, seen from above and a bit in front. No writing. |
| ✅ | `props/prop-cloudtop-washing-line.png` | 512×512 | 192×192 | 5 px | top-down | yes | A washing line between two poles with a very long stripy sock, a shirt and robot underpants on it, seen from above. |
| ✅ | `props/prop-cloudtop-cloud-bank.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small puffy cloud with flat comic shading, seen from above. |
| ✅ | `props/prop-cloudtop-parcels.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wobbly pile of brown paper parcels tied with string, seen from above. No writing. |
| ✅ | `props/prop-cloudtop-rowboat.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small wooden rowboat floating on a cloud, two oars and a lunch box in it, seen from above. |
| ✅ | `props/prop-cloudtop-bell.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big brass harbor bell on a wooden frame, seen from above and a bit in front. |
| ✅ | `props/prop-cloudtop-flag.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tall flagpole with a long ragged pennant blowing sideways, seen from above. |
| ✅ | `props/prop-cloudtop-pillow.png` | 512×512 | 192×192 | 5 px | top-down | yes | A giant plump pillow with a tassel on each corner, seen from above. |
| ✅ | `props/prop-cloudtop-fence.png` | 512×512 | 192×192 | 5 px | top-down | yes | A short white wooden fence for sheep to jump over, seen from above. |
| ✅ | `props/prop-cloudtop-alarm-clock.png` | 512×512 | 192×192 | 5 px | top-down | yes | A fat round alarm clock with two bells on top, fast asleep (closed eyes drawn on its face, no numbers), seen from above. |

### Cloudtop Isles: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-cloudtop-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Lighthouse, UNLIT: a small red-and-white striped lighthouse on a round rock, seen from above and a bit in front, its round glass lamp room dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-cloudtop-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Lighthouse, LIT: the same lighthouse edited on the same canvas, so the two line up exactly. The lamp room now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-cloudtop-kite.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Stunt Kite: a diamond-shaped kite robot seen from above, pointed end DOWN, teal and cream cloth over a gunmetal frame, one purple ring eye in the middle, a short bow-tied tail trailing UP behind it. |
| ✅ | `enemies/enemy-cloudtop-gull.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Chip Gull: a robot seagull diving straight DOWN, seen from above, wings swept back, gray and white metal feathers, a big yellow beak, one purple ring eye, very greedy look. |
| ✅ | `enemies/enemy-cloudtop-brolly.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Brolly Bot: a small polite gunmetal robot in a bowler hat hanging under a big open plum umbrella, seen from the front and a bit above, one purple ring eye. |
| ✅ | `enemies/enemy-cloudtop-grump.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Grump Cloud: a round, puffy dark-gray cloud with a brass rim and rivets, frowning eyebrows, one purple ring eye and a few metal raindrops hanging under it. Grumpy, not angry. |
| ✅ | `enemies/enemy-cloudtop-whirligig.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Whirligig: a round robot with six paddle blades like a toy windmill seen from straight above, coral and cream blades, one purple ring eye in the hub. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-cloudtop-blimp.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Captain Puff: a fat, proud airship robot seen from above, nose DOWN, patched lavender balloon, brass nose cap, four little fins, a tiny captain's hat, one big purple ring eye. A patch on the side is about to come off. |
| ✅ | `enemies/enemy-cloudtop-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Mail Cart body: a wheeled mail cart seen from above, facing DOWN, red with brass corners, letters poking out of the sides, one purple ring eye on the front edge. The middle is flat and plain: the gun is a separate picture on top. |
| ✅ | `enemies/enemy-cloudtop-cart-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Mail Cart gun: a round rubber-stamp machine seen from above with one short barrel pointing DOWN. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-cloudtop-sheep.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Counting Sheep: a round, fluffy robot sheep seen from the front and a bit above, cream wool made of cotton-wool puffs, gunmetal face and four stubby legs, one sleepy half-closed purple ring eye, a little nightcap. |
| ✅ | `bosses/miniboss-cloudtop-pelican.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Postmaster Pelican: a big fat robot pelican flying toward you, seen from above and a bit in front, facing DOWN. Cream and gray metal, a postman's cap, a huge orange beak pouch bulging with letters, stubby wings with an empty round socket on each (the propellers are separate pictures), one big purple ring eye, very busy and important. |
| ✅ | `bosses/boss-cloudtop-baron-weathervane.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Baron Weathervane: a giant golden rooster weathervane robot seen from the front and a bit above, chest puffed out, polished gold plates with a plum waistcoat, a tall red comb like a crown, a curled tail of metal feathers, one big haughty purple ring eye, standing on a round brass swivel. Leave empty brackets on both sides at chest height: the fans are separate pictures. No letters anywhere. |
| ✅ | `bosses/boss-cloudtop-baron-weathervane-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Baron Weathervane, crowing: the same picture edited on the same canvas. Beak wide open, wings spread, tail feathers fanned out, eye blazing. Grand and silly. |
| ✅ | `bosses/boss-cloudtop-baron-weathervane-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Baron Weathervane, dizzy: the crowing picture edited on the same canvas. Comb bent, waistcoat popped open, feathers sticking out all over, eye a dizzy swirl. Funny, not sad. |
| ✅ | `bosses/boss-cloudtop-baron-weathervane-vane.png` | 1024×1024 | 580×580 | 5 px | top-down, any angle | yes | The Baron's WEATHERVANE: four long golden arrow arms in a cross seen straight on, each tip a different simple shape (a moon, a star, a sun, a cloud: NO letters), see-through everywhere else. The middle 420 units are covered by the Baron, so keep the shapes right out at the ends. The code turns it, so make it perfectly round and evenly lit. |
| ✅ | `bosses/bosspart-cloudtop-pelican-propeller.png` | 512×512 | 92×92 | 17 px | top-down, faces DOWN | yes | The Pelican's propeller: a round brass engine with three gray blades and a red light in the hub, seen from the front. Weak point, so it must look shootable. |
| ✅ | `bosses/bosspart-cloudtop-pelican-beak.png` | 512×512 | 112×112 | 14 px | top-down, faces DOWN | yes | The Pelican's beak, snapping: a big orange pelican beak seen from above, pointing DOWN, slightly open, one letter stuck in it. The spring that shoots it out hooks onto the top. |
| ✅ | `bosses/bosspart-cloudtop-parcel.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A parcel: a square-ish brown paper parcel with string and a blinking red light, corners rounded. Evenly lit (the code spins it). No writing. |
| ✅ | `bosses/bosspart-cloudtop-baron-fan.png` | 512×512 | 108×108 | 14 px | top-down, faces DOWN | yes | The Baron's fan: a big round brass fan in a wire cage with a red light in the middle, seen from the front. Weak point, so it must look shootable. |
| ✅ | `bosses/bosspart-cloudtop-baron-arrow.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | The Baron's arrow: a fat golden weathervane arrowhead pointing DOWN, a ring on top where the chain hooks on. |
| ✅ | `bosses/bosspart-cloudtop-golden-egg.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A golden egg: a fat shiny golden egg with a little fuse and a blinking light. Evenly lit (the code spins it). |

### Cloudtop Isles ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-cloudtop-lost-mail.png` | 512×512 | 96×96 | 11 px | top-down | yes | Lost Mail: a burst mail sack with letters, parcels and a tuba spilling out of it. No eye: it is just lost. No writing. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-cloudtop-foghorn.png` | 512×512 | 96×96 | 11 px | top-down | yes | Foghorn body: a round stone platform with four fat bolts and a bit of moss, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-cloudtop-foghorn-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Foghorn gun: a small round brass dome with one short fat horn for a barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-cloudtop-bell-tower.png` | 512×512 | 128×128 | 8 px | top-down | yes | Bell Tower: a square little stone fort with a brass bell on its roof, shutters that open at the front (the bottom), a tiny tattered blue flag, and one big ring eye on the bell. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Geode Mines: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-geode-shaft-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of a crystal mine seen from straight above: dusty violet-brown rock with soft cracks, a few small clusters of violet and teal crystal and some wooden planks, all kept near the left and right edges. The middle is plain and calm. |
| ✅ | `backgrounds/bg-geode-rails-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Seven or eight straight mine railway tracks side by side, running top to bottom, seen from straight above: worn wooden sleepers and dull steel rails on dark violet gravel. Very even, so it can rush past fast without flickering. |
| ✅ | `backgrounds/bg-geode-cavern-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of a huge dark cave seen from straight above: smooth, deep indigo rock and a still black-blue underground lake, tiny glints of crystal along the left and right edges. Very calm and dark in the middle. |
| ✅ | `backgrounds/bg-geode-deep-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The very bottom of the mine seen from straight above: big flat facets of dark violet crystal like the inside of a geode, with long drill grooves down both outer edges. The middle plain. |
| ✅ | `backgrounds/bg-geode-seam-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A wall of warm brown-violet rock seen from straight above, with odd socks packed into it in long wavy stripes like seams of gold: stripy, spotty, woolly, all different. Socks mostly near the edges, the middle 60% quiet. |
| ✅ | `backgrounds/bg-geode-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Rough rock walls leaning in from the left and right, dark violet with flat comic shading, wooden props here and there and small crystals growing on them. The middle 60% completely empty. |
| ✅ | `props/prop-geode-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small cluster of pointy violet and teal crystals, seen from above and a bit in front. |
| ✅ | `props/prop-geode-giant-crystal.png` | 512×512 | 192×192 | 5 px | top-down | yes | One enormous leaning violet crystal with a chipped tip, seen from above and a bit in front. |
| ✅ | `props/prop-geode-beam.png` | 512×512 | 192×192 | 5 px | top-down | yes | Two wooden mine props holding up a beam, an unlit lamp hanging from it, seen from above and a bit in front. |
| ✅ | `props/prop-geode-barrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wheelbarrow full of ordinary rocks and one cheese sandwich, seen from above. |
| ✅ | `props/prop-geode-bucket.png` | 512×512 | 192×192 | 5 px | top-down | yes | A dented tin bucket on a rope, seen from above. |
| ✅ | `props/prop-geode-toadstool.png` | 512×512 | 192×192 | 5 px | top-down | yes | Three pale cave toadstools in a row, seen from above. |
| ✅ | `props/prop-geode-signal.png` | 512×512 | 192×192 | 5 px | top-down | yes | An old railway signal with two round lamps (both off), seen from above and a bit in front. |
| ✅ | `props/prop-geode-lost-toys.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little heap of lost things: a one-eared bear, a spinning top, a small wooden shelf. Cosy, a bit sad, seen from above. |
| ✅ | `props/prop-geode-sock-pile.png` | 512×512 | 192×192 | 5 px | top-down | yes | A great big heap of odd socks, seen from above. |
| ✅ | `props/prop-geode-washing-basket.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wicker washing basket overflowing with odd socks, seen from above. |
| ✅ | `props/prop-geode-giant-peg.png` | 512×512 | 192×192 | 5 px | top-down | yes | A giant wooden clothes peg holding one stripy sock, seen from above and a bit in front. |

### Geode Mines: crystals, the cart and the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-geode-pillar.png` | 512×512 | 112×128 | 8 px | top-down | yes | CRYSTAL PILLAR: a tall, chunky violet crystal standing up out of the rock, seen from above and a bit in front, flat bright facets and a thick ink outline. Round-ish and solid: it blocks every shot, so it must look like a thing you can hide behind. The middle of the crystal sits at the middle of the canvas. |
| ✅ | `ground/ground-geode-cart.png` | 512×512 | 128×144 | 7 px | top-down | yes | MINE CART for the player's ship to sit in: an open wooden and steel mine cart seen from straight above, rolling UP, four little wheels poking out at the sides, empty and dark inside. The ship is drawn on top of it. |
| ✅ | `ground/ground-geode-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Miner's Lamp, UNLIT: a fat brass miner's lamp with a wire cage and a round glass, standing on a rock, seen from above and a bit in front, dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-geode-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Miner's Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-geode-bat.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Hard-Hat Bat: a tiny round robot bat wearing a yellow hard hat, flying upside down, seen from the front, stubby patched wings, one purple ring eye, two silly rounded teeth. Cute, not spooky. |
| ✅ | `enemies/enemy-geode-canary.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Canary Unit: a small round yellow robot canary diving straight DOWN, seen from above, wings tucked in, orange beak wide open mid-shout, one purple ring eye. |
| ✅ | `enemies/enemy-geode-pete.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Pickaxe Pete: a stocky gunmetal miner robot with a neat moustache made of bristles, holding a pickaxe over one shoulder, seen from the front and a bit above, one purple ring eye. |
| ✅ | `enemies/enemy-geode-lampy.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Headlamp Harry: a huge round mining helmet with a lamp on the front (off) and two tiny boots sticking out underneath, one purple ring eye peeking out from under the brim. |
| ✅ | `enemies/enemy-geode-beetle.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Bling Beetle: a robot beetle seen from above, facing DOWN, its back covered in big cut gems in teal, coral and gold, six stubby legs, one purple ring eye. Very pleased with itself. |
| ✅ | `enemies/enemy-geode-pogo.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Pogo Mole: a small round robot mole with big round goggles pushed up, standing on a big coiled-spring pogo stick, seen from the front and a bit above, one purple ring eye. |
| ✅ | `enemies/enemy-geode-boulder.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Roly Rocky: a round rolling rock robot with a few bolts and patches and one purple ring eye in the middle. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-geode-hauler.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Dumpy Dave: a chunky flying dump truck robot seen from above, nose DOWN, orange-brown with hazard stripes, its back loaded with three round rocks, one big purple ring eye on the front. |
| ✅ | `enemies/enemy-geode-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Tea Trolley body: a loose mine cart seen from above, facing DOWN, with a checked tablecloth, cups and a plate of biscuits round the edge, one purple ring eye on the front edge. The middle is flat and plain: the teapot gun is a separate picture on top. |
| ✅ | `enemies/enemy-geode-cart-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Tea Trolley gun: a round teapot seen from straight above with its short spout pointing DOWN. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-geode-sock.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Odd Sock: a floating robot sock puppet, seen from the front, coral and cream stripes, a darned patch, a brass zip for a mouth, one purple ring eye on the toe. Friendly and a bit floppy. |
| ✅ | `bosses/miniboss-geode-train.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | The 3:15: a fat old steam train robot coming straight toward you, seen from the front and a bit above, facing DOWN. Dark plum boiler with brass bands, a tall funnel, a cow-catcher grin, a stationmaster's cap, one big cross purple ring eye, an empty round bracket on each side (the lamps are separate pictures). No clock, no numbers. |
| ✅ | `bosses/boss-geode-big-digger.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Big Digger: a giant round robot mole seen from the front and a bit above, plum-gray plates with dusty brown paws tucked in, a pink-free tan snout ending in a stubby drill, one big squinting purple ring eye, a hard hat, and a big pair of round glasses pushed up on top of it. Leave empty brackets on both sides at chest height: the drill paws are separate pictures. |
| ✅ | `bosses/boss-geode-big-digger-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Big Digger, digging: the same picture edited on the same canvas. Mouth open in a huge happy grin, snout drill spinning, dust and crystals flying, eye wide open but looking the wrong way. |
| ✅ | `bosses/boss-geode-big-digger-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Big Digger, dizzy: the digging picture edited on the same canvas. Hard hat on sideways, glasses dangling off one ear, plates cracked, eye a dizzy swirl. Funny, not sad. |
| ✅ | `bosses/bosspart-geode-train-lamp.png` | 512×512 | 92×92 | 17 px | top-down, faces DOWN | yes | The 3:15's headlamp: a big round brass train lamp with a red light in the middle, seen from the front. Weak point, so it must look shootable. |
| ✅ | `bosses/bosspart-geode-train-hook.png` | 512×512 | 100×100 | 15 px | top-down, faces DOWN | yes | The 3:15's coupling hook: a chunky steel hook pointing DOWN, a ring on top where the chain hooks on. |
| ✅ | `bosses/bosspart-geode-coal.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | Hot coal: a round lump of black coal with glowing orange cracks and a blinking red light. Evenly lit (the code spins it). |
| ✅ | `bosses/bosspart-geode-digger-paw.png` | 512×512 | 116×116 | 13 px | top-down, faces DOWN | yes | The Digger's drill paw: a big round robot paw with three stubby drill claws pointing DOWN and a red light on the back of it, seen from the front. Weak point, so it must look shootable. |
| ✅ | `bosses/bosspart-geode-digger-nose.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | The Digger's nose drill: a fat steel drill bit pointing DOWN, a ring on top where the spring hooks on. |
| ✅ | `bosses/bosspart-geode-rock.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A falling rock: a round gray-violet rock with a blinking red light in it. Evenly lit (the code spins it). |

### Geode Mines ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-geode-ore-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Ore Heap: a spilled pile of rocks and gems with a spade stuck in it. No eye: it is just a pile. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-geode-rock-popper.png` | 512×512 | 96×96 | 11 px | top-down | yes | Rock Popper body: a round riveted steel plate bolted to the rock with four fat bolts, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-geode-rock-popper-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Rock Popper gun: a small round steel dome with one short wide pipe for a barrel and a pebble peeking out of it. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-geode-site-office.png` | 512×512 | 128×128 | 8 px | top-down | yes | Site Office: a square little wooden hut with a tin roof, a chimney, shutters that open at the front (the bottom), a muddy pair of boots on the step, and one big ring eye on the roof. No words on the sign. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### The Lantern Ark: the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-ark-garden-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The front garden of a huge flying house seen from straight above at night: deep blue-green mown lawn in soft stripes, a winding path of round stepping stones, flower beds and little picket fences kept near the left and right edges. The middle is plain and calm. |
| ✅ | `backgrounds/bg-ark-corridor-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A very long corridor seen from straight above: a wide plum-red carpet with a thin gold border running top to bottom, dark polished floorboards either side. Very plain and even in the middle. |
| ✅ | `backgrounds/bg-ark-ballroom-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A ballroom floor seen from straight above: big softly shining diamond tiles in two close shades of dark violet, a thin gold star inlaid here and there near the edges. Low contrast, the middle calm. |
| ✅ | `backgrounds/bg-ark-lamproom-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The floor of the lamp room at the very top of the ship seen from straight above: deep midnight-blue boards painted with tiny faded gold stars and one big faded moon off to a side, rows of small glass jars along the left and right edges, each with a soft gold glint inside. The middle plain. |
| ✅ | `backgrounds/bg-ark-tearoom-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | One enormous tablecloth seen from straight above: soft cream and dusty teal check, a few crumbs, one round tea stain near an edge. Low contrast, the middle calm. |
| ✅ | `backgrounds/bg-ark-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Heavy patchwork curtains hanging down both sides of the screen, seen from above, in plum, teal and mustard squares, gold tassels, one tiny unlit bulb here and there. The middle 60% must be fully transparent. |
| ✅ | `props/prop-ark-pram.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big old-fashioned pram with its hood up, seen from above, one wheel different from the others. |
| ✅ | `props/prop-ark-hedge.png` | 512×512 | 192×192 | 5 px | top-down | yes | A round garden hedge clipped into the shape of a teapot, seen from above. |
| ✅ | `props/prop-ark-teapot.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big round teapot with a patched spout, seen from above. |
| ✅ | `props/prop-ark-doormat.png` | 512×512 | 192×192 | 5 px | top-down | yes | A bristly brown doormat with a heart on it, seen from above. No words. |
| ✅ | `props/prop-ark-chimney.png` | 512×512 | 192×192 | 5 px | top-down | yes | Three crooked brick chimneys side by side, seen from above, one wearing a lampshade. |
| ✅ | `props/prop-ark-painting.png` | 512×512 | 192×192 | 5 px | top-down | yes | A painting in a fat gold frame lying tilted: a small cozy bedroom with a shelf, seen from above. No words. |
| ✅ | `props/prop-ark-armchair.png` | 512×512 | 192×192 | 5 px | top-down | yes | A squashy armchair with odd cushions, seen from above. |
| ✅ | `props/prop-ark-coat-stand.png` | 512×512 | 192×192 | 5 px | top-down | yes | A coat stand with one enormous coat and one tiny hat, seen from above. |
| ✅ | `props/prop-ark-lamp-off.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tall standing lamp with a fringed shade, switched OFF, seen from above and a bit in front. |
| ✅ | `props/prop-ark-piano-stool.png` | 512×512 | 192×192 | 5 px | top-down | yes | A round red velvet piano stool, seen from above. |
| ✅ | `props/prop-ark-cake-stand.png` | 512×512 | 192×192 | 5 px | top-down | yes | A three-story cake stand with one cake missing, seen from above and a bit in front. |
| ✅ | `props/prop-ark-jar-shelf.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wooden shelf with a row of six round glass jars, each with a tiny soft gold light inside, seen from above and a bit in front. |
| ✅ | `props/prop-ark-star-jar.png` | 512×512 | 192×192 | 5 px | top-down | yes | One big round glass jar with a small sleepy five-pointed star inside, glowing softly gold, a gingham lid, seen from above and a bit in front. |
| ✅ | `props/prop-ark-biscuit-tin.png` | 512×512 | 192×192 | 5 px | top-down | yes | An open round biscuit tin full of biscuits, seen from above. |

### The Lantern Ark: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-ark-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Table Lamp, UNLIT: a friendly round bedside table lamp with a fringed shade, seen from above and a bit in front, dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-ark-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Table Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The shade now glows warm gold #FFD27A. Keep the glow INSIDE the shade: the game adds the light around it. |
| ✅ | `enemies/enemy-ark-teacup.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Teacup Bot: a small round flying china teacup robot seen from the front, cream with a teal stripe, a chipped rim, its saucer as a skirt, one purple ring eye. Very polite. |
| ✅ | `enemies/enemy-ark-duster.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Feather Duster: a feather duster robot diving straight DOWN, seen from above, fluffy teal and plum feathers at the bottom, a short wooden handle behind, one purple ring eye in the fluff. |
| ✅ | `enemies/enemy-ark-butler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Candle Butler: a tall fat candle robot in a little bow tie and tails, seen from the front and a bit above, wax dripping down its sides, its wick NOT lit, one purple ring eye. Very dignified. |
| ✅ | `enemies/enemy-ark-lamppost.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Lamp Post Guard: a short stout old street-lamp robot with a glass lantern head (dark) and two thin arms held like a soldier, seen from the front and a bit above, one purple ring eye inside the lantern. |
| ✅ | `enemies/enemy-ark-music-box.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Music Box: a square wooden music box robot with its lid open and a tiny dancer on a spring, a big brass key on the side, seen from the front and a bit above, one purple ring eye on the front. |
| ✅ | `enemies/enemy-ark-jar.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Jar Guard: a round glass jar robot with stubby legs and a gingham lid for a hat, a little soft gold light inside, seen from the front, one purple ring eye on the glass. It hugs itself. |
| ✅ | `enemies/enemy-ark-croquet.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Croquet Ball: a round wooden ball robot with one wide mustard stripe, a few dents and one purple ring eye in the middle. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-ark-piano.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Grand Piano: a flying grand piano robot seen from above, keys along the front edge at the BOTTOM like a wide grin, dark plum wood, gold trim, three stubby legs tucked in, one big purple ring eye on the lid. |
| ✅ | `enemies/enemy-ark-note.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Flat Note: a small round music-note robot, squashed a bit flat, dark plum with a gold tail, seen from the front, one purple ring eye. |
| ✅ | `enemies/enemy-ark-pram.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Pram Tank body: a big old pram seen from above, facing DOWN, four odd wheels, a frilly teal edge, one purple ring eye on the front. The middle is flat and plain: the cannon is a separate picture on top. |
| ✅ | `enemies/enemy-ark-pram-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Pram Tank gun: a round frilly bonnet seen from straight above with one short fat cannon pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-ark-biscuit.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Flying Biscuit: a round golden biscuit robot with a bite taken out of it, chocolate chips, two tiny wings, seen from the front, one purple ring eye. Cheerful. |
| ✅ | `bosses/boss-ark-candela.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Countess Candela in her Grand Dress: the same robot as her portrait, seen from the front and a bit above, floating. A pleated lampshade hat, cream porcelain face-plate, one warm gold ring eye and a brass monocle, a high coral collar, and an ENORMOUS round ball gown made of chandeliers, curtains and unlit lanterns that fills most of the picture. Grand and theatrical, never scary. Leave an empty round bracket on each side of the dress at hip height: the two light jars are separate pictures. |
| ✅ | `bosses/boss-ark-candela-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Countess Candela, showing off: the same picture edited on the same canvas. Arms thrown wide, every lantern on the dress blazing warm gold, curtains billowing. |
| ✅ | `bosses/boss-ark-candela-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Countess Candela, coming undone: the same picture edited on the same canvas. Lampshade tipped back, half the lanterns out, seams popping, and through a gap in the middle of the dress a tiny warm round glow. Surprised and a bit embarrassed, never hurt. |
| ✅ | `bosses/boss-ark-dot.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Dot on her own, very small in the middle of the canvas (she takes up about a third of it): the same little night-light as her portrait, a round cream glass dome on a wooden plug base, seen from the front, floating, dim, eyes wide, holding the edge of a much too big coral collar round her like a blanket. Small and brave, never sad enough to upset a young child. |
| ✅ | `bosses/bosspart-ark-dress-jar.png` | 512×512 | 116×116 | 13 px | top-down, faces DOWN | yes | A great big round light jar from the Countess's dress: thick glass, a brass lid with a hook on top, a bright gold light inside, seen from the front. Weak point, so it must look shootable. |
| ✅ | `bosses/bosspart-ark-fan.png` | 512×512 | 108×108 | 14 px | top-down, faces DOWN | yes | The Countess's folding fan, opened wide, coral and gold, its brass handle at the top, the fan spreading DOWN, seen from the front. |
| ✅ | `bosses/bosspart-ark-jar.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A falling jar: a small round glass jar with a blinking red light inside. Evenly lit (the code spins it). |
| ✅ | `bosses/bosspart-ark-lamp.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | A little old bedside lamp, UNLIT, hanging in the air on a thin wire, seen from the front: a round shade with a moon cut out of it. Dark, with one tiny glint. |
| ✅ | `bosses/bosspart-ark-lamp-stub.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | The same little bedside lamp, LIT: edited on the same canvas, so the two line up exactly. The shade glows warm gold and the moon shines. Keep the glow INSIDE the lamp. |

### Lantern Ark ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-ark-lamp-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Lamp Heap: a wobbly pile of old lamps, shades and bulbs. No eye: it is just a pile. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-ark-candle-cannon.png` | 512×512 | 96×96 | 11 px | top-down | yes | Candle Cannon body: a round brass candle dish with a curly handle, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-ark-candle-cannon-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Candle Cannon gun: a small round wax dome with one short fat candle for a barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-ark-dolls-house.png` | 512×512 | 128×128 | 8 px | top-down | yes | Doll's House: a big square doll's house with the roof on, shutters that open at the front (the bottom), four tiny dark windows, and one big ring eye on the roof. No words. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### The Dark Drawer (the hidden world): the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-darkdrawer-back-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The bottom of an old wooden drawer seen from straight above by somebody very tiny: warm brown boards running top to bottom with soft wood grain, a few faint pencil doodles (a star, a cat) near the edges, one pale ring where something sticky once stood. The middle plain and calm. |
| ✅ | `backgrounds/bg-darkdrawer-buttons-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A floor made entirely of big flat coat buttons seen from straight above, packed edge to edge like paving stones, in dusty plum, teal and mustard, all kept close in brightness so it stays calm. Two or four holes in each. |
| ✅ | `backgrounds/bg-darkdrawer-fluff-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Soft rolling hills of pale grey-violet dust fluff seen from straight above, like a sea of wool, very soft edges, a lost sequin or two near the edges. The middle plain. |
| ✅ | `backgrounds/bg-darkdrawer-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | The two wooden sides of a drawer running down the left and right edges, seen from above, worn and scratched, with a tangle of string, an elastic band and a paper clip caught along them. The middle 60% must be fully transparent. |
| ✅ | `backgrounds/bg-darkdrawer-fluff-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Big soft banks of grey-violet fluff down the left and right edges, seen from above, with a few lost things half buried (a button, a coin with no writing, a hair clip). The middle 60% must be fully transparent. |
| ✅ | `props/prop-darkdrawer-pencil.png` | 512×512 | 192×192 | 5 px | top-down | yes | A short chewed pencil, huge next to the ship, lying at a slant, seen from above. |
| ✅ | `props/prop-darkdrawer-marble.png` | 512×512 | 192×192 | 5 px | top-down | yes | One big glass marble with a teal swirl inside, seen from above. |
| ✅ | `props/prop-darkdrawer-thimble.png` | 512×512 | 192×192 | 5 px | top-down | yes | A silver thimble, dented, seen from above and a bit in front. |
| ✅ | `props/prop-darkdrawer-stamp.png` | 512×512 | 192×192 | 5 px | top-down | yes | An old postage stamp with wavy edges and a little picture of a moon on it, seen from above. No words or numbers. |
| ✅ | `props/prop-darkdrawer-sweet.png` | 512×512 | 192×192 | 5 px | top-down | yes | A very old boiled sweet in a striped twist wrapper, a bit fluffy, seen from above. |
| ✅ | `props/prop-darkdrawer-big-button.png` | 512×512 | 192×192 | 5 px | top-down | yes | One enormous round coat button with four holes and a rim, coral, seen from above. |
| ✅ | `props/prop-darkdrawer-cotton-reel.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wooden reel of mustard yellow thread, one end trailing off, seen from above and a bit in front. |
| ✅ | `props/prop-darkdrawer-zip.png` | 512×512 | 192×192 | 5 px | top-down | yes | A broken brass zip lying in a curl, seen from above. |
| ✅ | `props/prop-darkdrawer-fluff-hill.png` | 512×512 | 192×192 | 5 px | top-down | yes | A round soft hill of grey-violet dust fluff with one tiny shut-tight sleepy-looking crease, seen from above. |
| ✅ | `props/prop-darkdrawer-old-photo.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small faded photo with a white border, a bit curled: a cozy shelf with a sock, a little lamp and a bear on it. Seen from above. No words. |

### The Dark Drawer: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-darkdrawer-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Torch, UNLIT: a short fat red pocket torch standing on its end, seen from above and a bit in front, its round glass dark with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-darkdrawer-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Torch, LIT: the same torch edited on the same canvas, so the two line up exactly. The glass now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-darkdrawer-button.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Button Bot: a round flying coat button robot seen from the front, teal with a raised rim, four holes: three dark, and one that is a purple ring eye. Cheeky. |
| ✅ | `enemies/enemy-darkdrawer-paperclip.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Paperclip: a bent steel paper clip robot diving straight DOWN, seen from above, pointed end at the bottom, one small purple ring eye held in the top loop. |
| ✅ | `enemies/enemy-darkdrawer-key.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Lost Key: an old brass door key robot standing upright, seen from the front, its round handle at the top with one purple ring eye in it, the teeth at the bottom, a little paper tag on a string (no words). |
| ✅ | `enemies/enemy-darkdrawer-battery.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Flat Battery: a fat cylinder battery robot with stubby legs, seen from the front and a bit above, one mustard band, a drowsy purple ring eye, a tiny lightning bolt sign on its tummy. No words. |
| ✅ | `enemies/enemy-darkdrawer-yoyo.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Yo-Yo: a round coral wooden yo-yo robot, seen from the side it spins on, a cream star round one purple ring eye in the middle, a loose curl of string. The code spins it, so light it evenly. |
| ✅ | `enemies/enemy-darkdrawer-band-ball.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Rubber Band Ball: a great big ball wound from dozens of rubber bands in coral, teal, mustard and plum, seen from the front, two bands pinging loose, one big purple ring eye peeping out. |
| ✅ | `enemies/enemy-darkdrawer-band.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Rubber Band: one twisted mustard rubber band robot bent into a wobbly loop, seen from the front, one purple ring eye on it. The code spins it. |
| ✅ | `enemies/enemy-darkdrawer-car.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Toy Car body: a chunky die-cast toy car seen from straight above, facing DOWN, chipped teal paint, four fat wheels, one purple ring eye on the bonnet. The middle of the roof is flat and plain: the cannon is a separate picture on top. |
| ✅ | `enemies/enemy-darkdrawer-car-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Toy Car gun: a round bottle top seen from straight above with one short drinking-straw cannon pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `enemies/enemy-darkdrawer-fluff.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Fluff: a small round ball of grey-violet dust fluff robot with one purple ring eye and two tiny tin feet, seen from the front. Very soft, a bit lost, sweet. |
| ✅ | `bosses/boss-darkdrawer-dust-bunny.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Dust Bunny: an ENORMOUS round rabbit of soft grey-violet dust fluff seen from the front and a bit above, filling most of the picture, two long floppy ears, one big purple ring eye, a little tin nose, buttons and a sweet wrapper stuck in the fluff, a brass wind-up key on one side. Sleepy and protective, never scary. Leave the bottom of the body plain: his two big feet are separate pictures. |
| ✅ | `bosses/boss-darkdrawer-dust-bunny-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Dust Bunny, mid-hop: the same picture edited on the same canvas. Ears flying up, cheeks puffed, the key whirling, bits of fluff coming off. |
| ✅ | `bosses/boss-darkdrawer-dust-bunny-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | The Dust Bunny with no fluff on: the same robot edited on the same canvas. A slim old tin wind-up toy rabbit, pale blue enamel, scratched, long tin ears, the same ring eye gone wide, hugging himself because it is chilly, a few last tufts of fluff. Funny, never hurt. |
| ✅ | `bosses/bosspart-darkdrawer-foot.png` | 512×512 | 124×124 | 12 px | top-down, faces DOWN | yes | One enormous rabbit foot of grey-violet fluff with three round coral tin toe pads, seen from the front, toes pointing DOWN. Weak point, so it must look shootable (and ticklish). |
| ✅ | `bosses/bosspart-darkdrawer-ear.png` | 512×512 | 108×108 | 14 px | top-down, faces DOWN | yes | One long floppy rabbit ear of grey-violet fluff with a coral inside, hanging straight DOWN from its root at the top, seen from the front. |
| ✅ | `bosses/bosspart-darkdrawer-button.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A falling button bomb: a round mustard coat button with a blinking red light in the middle. Evenly lit (the code spins it). |

### Dark Drawer ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-darkdrawer-odds-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Odds and Ends: a little heap of string, corks, pen lids and one hair clip. No eye: it is just a pile. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-darkdrawer-pencil-cannon.png` | 512×512 | 96×96 | 11 px | top-down | yes | Pencil Cannon body: a round brass pencil sharpener, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-darkdrawer-pencil-cannon-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Pencil Cannon gun: a small round rubber dome with one short fat pencil for a barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-darkdrawer-shoebox-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Shoebox Fort: a square cardboard shoebox with the lid on, little windows cut in it, a flag made from a cocktail stick, and one big ring eye on the lid. No words. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### The Snooze (the Midnight world): the places

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-dawn-rug-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | A huge soft bedside rug seen from straight above by somebody very tiny: wide calm stripes running top to bottom in midnight blue and dusty teal, a fine woven texture, a few biscuit crumbs near the edges. The middle plain and calm. |
| ✅ | `backgrounds/bg-dawn-quilt-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | An enormous patchwork quilt seen from straight above: big soft square patches in plum, dusk blue, faded coral and mustard, all kept close in brightness so it stays calm, with little running stitches along the seams. Some patches have tiny moons or stars on. |
| ✅ | `backgrounds/bg-dawn-sky-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | The sky just before sunrise, seen looking up from the top of a bed: soft bands of lilac and dusty rose running top to bottom, warm gold creeping in along the left and right edges, the last few faint stars. Very soft edges. The middle plain. |
| ✅ | `backgrounds/bg-dawn-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | The long hanging edge of a striped blanket down the left and right sides, seen from above, with a soft tasselled fringe and a carved wooden bed leg here and there. The middle 60% must be fully transparent. |
| ✅ | `backgrounds/bg-dawn-pillow-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Big plump cream pillows packed down the left and right edges like a fort wall, seen from above, piped edges, one or two with a button, a few loose feathers. The middle 60% must be fully transparent. |
| ✅ | `backgrounds/bg-dawn-sky-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | The turned-back edge of a soft white duvet down the left and right sides, seen from above, its folds lit warm gold from underneath as if the sun is hiding there. The middle 60% must be fully transparent. |
| ✅ | `props/prop-dawn-mug.png` | 512×512 | 192×192 | 5 px | top-down | yes | An enormous teal mug of cocoa, with one marshmallow floating in it, seen from above. No words. |
| ✅ | `props/prop-dawn-book.png` | 512×512 | 192×192 | 5 px | top-down | yes | A thick bedtime storybook lying face down and open, plum cover with a gold moon on it, seen from above. No words. |
| ✅ | `props/prop-dawn-slipper-pair.png` | 512×512 | 192×192 | 5 px | top-down | yes | One odd pair of tartan slippers side by side, seen from above. |
| ✅ | `props/prop-dawn-moon-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | A plump mustard cushion in the shape of a crescent moon, with a sleepy stitched face, seen from above. |
| ✅ | `props/prop-dawn-star-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | A plump cream cushion in the shape of a star, with one patch, seen from above. |
| ✅ | `props/prop-dawn-teapot.png` | 512×512 | 192×192 | 5 px | top-down | yes | A fat coral teapot in a knitted tea cozy, seen from above and a bit in front. |
| ✅ | `props/prop-dawn-pink-cloud.png` | 512×512 | 192×192 | 5 px | top-down | yes | One small soft pink morning cloud with a gold underside, seen from above. |
| ✅ | `props/prop-dawn-sunbeam.png` | 512×512 | 192×192 | 5 px | top-down | yes | A soft patch of warm gold morning light with a few specks of dust dancing in it. Very soft edges. |

### The Snooze: the robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-dawn-lantern.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Moon Lamp, UNLIT: a small round moon-shaped bedside lamp on a wooden foot, seen from above and a bit in front, its glass dark blue-grey with one tiny glint. A friendly thing to light up, not a robot: no ring eye. |
| ✅ | `ground/ground-dawn-lantern-lit.png` | 512×512 | 96×96 | 11 px | top-down | yes | Little Moon Lamp, LIT: the same lamp edited on the same canvas, so the two line up exactly. The moon now glows warm gold #FFD27A. Keep the glow INSIDE the glass: the game adds the light around it. |
| ✅ | `enemies/enemy-dawn-sheep.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Counting Sheep: a round cream woolly sheep robot jumping, seen from the front, dark tin face with one purple ring eye, four stubby tin legs tucked up, a little tag on one ear (no numbers). Bossy and sleepy. |
| ✅ | `enemies/enemy-dawn-slipper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Cross Slipper: one tartan slipper robot diving straight DOWN, seen from above, its toe at the bottom, one cross purple ring eye on the toe, a fluffy cream cuff at the top. |
| ✅ | `enemies/enemy-dawn-nightcap.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Nightcap: an empty striped blue and cream nightcap robot flying by itself, seen from the front, the long point flopping to one side with a pom-pom on the end, one purple ring eye peeping out from under the cuff. |
| ✅ | `enemies/enemy-dawn-clock.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Little Alarm: a small round brass alarm clock robot with two little bells on top and two stubby legs, seen from the front, its face is one big purple ring eye with two clock hands round it. No numbers. Very awake. |
| ✅ | `enemies/enemy-dawn-bottle.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Hot-Water Bottle: a wobbly coral rubber hot-water bottle robot standing upright, seen from the front, ribbed tummy, a screw stopper on top puffing a little steam, one purple ring eye, about to burp. |
| ✅ | `enemies/enemy-dawn-pillow.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Pillow: a plump square cream pillow robot with blue ticking stripes, seen from the front, one purple ring eye, two little tin fists up ready for a pillow fight, one feather poking out of a corner. |
| ✅ | `enemies/enemy-dawn-feather.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Feather: one big curly white feather robot with a tiny purple ring eye on its stalk. The code spins it slowly, so light it evenly. |
| ✅ | `enemies/enemy-dawn-duvet.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | The Big Duvet: a huge puffy folded duvet robot in quilted plum and dusk blue squares, seen from the front, floating like a lumpy cloud, one big drowsy purple ring eye peeping out of a fold, two tin feet sticking out at the bottom. |
| ✅ | `enemies/enemy-dawn-trolley.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Cocoa Trolley body: a little wooden tea trolley seen from straight above, facing DOWN, four brass wheels, a lace cloth, two mugs of cocoa at the back, one purple ring eye on the front edge. The middle is flat and plain: the cannon is a separate picture on top. |
| ✅ | `enemies/enemy-dawn-trolley-turret.png` | 256×256 | 48×48 | 11 px | top-down, any angle | yes | Cocoa Trolley gun: a round teal teapot lid seen from straight above with one short spout pointing DOWN out of it. The code spins it to aim, so make it round and evenly lit. |
| ✅ | `bosses/boss-dawn-lord-snooze.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Lord Snooze: an ENORMOUS round old-fashioned brass alarm clock robot seen from the front, filling most of the picture, a cream clock face with one big sleepy purple ring eye in the middle and two long black clock hands round it like a moustache, a striped nightcap on top, a plum dressing gown collar round the bottom, two stubby legs in slippers. Grand, grumpy, very tired, never scary. No numbers on the face, only little dots. Leave both sides plain, level with the top of his face: his two bells are separate pictures, like big brass ears. |
| ✅ | `bosses/boss-dawn-lord-snooze-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Lord Snooze in the middle of a GIANT yawn: the same picture edited on the same canvas. The ring eye squeezed half shut, a huge round yawning mouth low on the clock face, the nightcap blown back, the clock hands flung wide. |
| ✅ | `bosses/boss-dawn-lord-snooze-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Lord Snooze hiding: the same robot edited on the same canvas. A big plum and blue quilted duvet pulled up over him like a hood, only the ring eye and two fingers peeping out, the nightcap squashed flat, one spring popped out of the side. Funny and sulky, never hurt. |
| ✅ | `bosses/bosspart-dawn-bell.png` | 512×512 | 116×116 | 13 px | top-down, faces DOWN | yes | One big round brass alarm bell on a short post, seen from the front, a little coral hammer beside it. Weak point, so it must look shootable (and very loud). |
| ✅ | `bosses/bosspart-dawn-hand.png` | 512×512 | 110×110 | 14 px | top-down, faces DOWN | yes | One long black clock hand with a fancy spade-shaped tip, pointing straight DOWN from a round brass hub at the top. |
| ✅ | `bosses/bosspart-dawn-pillow.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A falling pillow bomb: a small square cream pillow with a blinking red button in the middle. Evenly lit (the code spins it). |

### Snooze ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-dawn-pillow-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Pillow Heap: a tumbled pile of three or four soft pillows and one sock. No eye: it is just a pile. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-dawn-cocoa-cannon.png` | 512×512 | 96×96 | 11 px | top-down | yes | Cocoa Cannon body: a round mug of cocoa seen from above on a saucer, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-dawn-cocoa-cannon-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Cocoa Cannon gun: a small round marshmallow dome with one short fat straw for a barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-dawn-blanket-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Blanket Fort: a square tent made from a checked blanket over four chair legs, warm light coming through it, a paper flag, and one big ring eye on the front. No words. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

## Priority 4: worlds 2–6 (M6)

### Missiles (for later weapons)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bullets/shot-player-missile.png` | 128×128 | 16×40 | 6 px | top-down, faces UP | yes | Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. The Mini Boom Wingbot fires it too, shown at 70% (11 × 28 units). |

### Earned stickers (never sold: won by playing, see src/systems/milestones.ts)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `decals/decal-bolt-jar.png` | 128×128 | 20×20 | 13 px | top-down | yes | Bolt Jar: a glass jar with a red lid, stuffed with silver bolts. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-wrench.png` | 128×128 | 20×20 | 13 px | top-down | yes | Wrench Master: one big chunky silver wrench, slanted. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-treasure-map.png` | 128×128 | 20×20 | 13 px | top-down | yes | Treasure Map: a little paper map, a dotted path to a red X. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-chip-reader.png` | 128×128 | 20×20 | 13 px | top-down | yes | Bedtime Reader: a tiny midnight-blue diary with a glowing cream star on the cover (Dot's Night-Light Log). Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-close-call.png` | 128×128 | 20×20 | 13 px | top-down | yes | Close Call: a pink robot bullet zooming past, three white whoosh lines behind it. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-not-a-scratch.png` | 128×128 | 20×20 | 13 px | top-down | yes | Not a Scratch: a shiny blue shield with a big green check mark. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-boss-buster.png` | 128×128 | 20×20 | 13 px | top-down | yes | Boss Buster: a boss's gold crown, knocked crooked, with a crack. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-star-collector.png` | 128×128 | 20×20 | 13 px | top-down | yes | Star Collector: three gold stars in a row, the middle one bigger. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-vroom.png` | 128×128 | 20×20 | 13 px | top-down | yes | Vroom!: a mint-green racing helmet with a white stripe and two speed lines behind it. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-gold-cup.png` | 128×128 | 20×20 | 13 px | top-down | yes | Champion: a big shiny gold cup with two handles and a star on it. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Rare power-ups (code draws these; art optional)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `pickups/pickup-full-blast.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Full Blast pickup (every gun at full power for 10 seconds): a round orange #FF9A3C badge with three white up-arrows stacked inside, on a soft orange glow. Also shown smaller as the badge on a robot that carries it. |
| ⬜ | `pickups/pickup-shimmer-shell.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Shimmer Shell pickup (nothing can hurt you for 5 seconds): a see-through pink #FF8FD8 bubble with pink, cyan and gold stripes and a white star inside, on a soft pink glow. |
| ⬜ | `pickups/pickup-zoom-juice.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Zoom Juice pickup (your ship zips twice as fast for 20 seconds): a lime-green #9FE04A juice bottle with a red cap and a white up-arrow, with white speed lines behind it, on a soft green glow. |

### Christmas: the pilots and Sprocket

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-hero-1-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. An orange-and-cream knitted bobble hat pushed back, a chunky cream scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-2-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. A green knitted hat with ear flaps; goggles and woolly collar kept. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-3-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. A red beanie worn far back so the pale streak shows, a striped scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-4-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. A knitted ear warmer, the green scarf with red stripes and holly. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-5-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. A blue knitted hat under the radio headset, a jingle bell on the aerial. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-6-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Fluffy cream earmuffs, snowflakes in the ponytail. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Sprocket in a striped knitted hat with the aerial poking through, and a long scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-happy-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Sprocket in a striped knitted hat with the aerial poking through, and a long scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-worried-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Sprocket in a striped knitted hat with the aerial poking through, and a long scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-panic-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Sprocket in a striped knitted hat with the aerial poking through, and a long scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Christmas: old friends

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-kestrel-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Old Kestrel in a fleece-lined pilot cap and a thick knitted scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-happy-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Old Kestrel in a fleece-lined pilot cap and a thick knitted scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-worried-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Old Kestrel in a fleece-lined pilot cap and a thick knitted scarf. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-vega-happy-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Vega in a purple bobble hat with her goggles over it, a scarf flying out behind. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-vega-worried-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Vega in a purple bobble hat with her goggles over it, a scarf flying out behind. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-dot-happy-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Dot with a teeny knitted hat on the glass dome. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-dot-worried-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Dot with a teeny knitted hat on the glass dome. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-candela-neutral-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Countess Candela with tiny colored bulbs round her lampshade and a sprig of holly. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-candela-happy-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Countess Candela with tiny colored bulbs round her lampshade and a sprig of holly. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-candela-worried-holiday.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Countess Candela with tiny colored bulbs round her lampshade and a sprig of holly. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Christmas: ships, robots, presents and stickers

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `fx/holiday-ship-hat.png` | 256×256 | 32×32 | 16 px | top-down | yes | A red knitted bobble hat seen from straight above. Every ship wears it on its cockpit in December (src/game/ShipModel.ts). |
| ✅ | `fx/holiday-ship-scarf.png` | 256×512 | 32×64 | 16 px | top-down | yes | A red-and-white striped scarf seen from above, trailing down behind the ship from the top middle of the canvas. |
| ✅ | `fx/holiday-bow-red.png` | 128×128 | 28×28 | 9 px | top-down | yes | A shiny red ribbon bow seen from above. Some robots wear one in December. |
| ✅ | `fx/holiday-bow-green.png` | 128×128 | 28×28 | 9 px | top-down | yes | The same bow in green. |
| ✅ | `pickups/pickup-present.png` | 128×128 | 44×44 | 6 px | top-down | yes | A present: a small red box with a gold bow, a bolt peeking out. A robot with a bow drops it; it is full of scrap. |
| ✅ | `pickups/pickup-present-big.png` | 128×128 | 52×52 | 5 px | top-down | yes | A big present: a green box, lid lifting, scrap bursting out. Tough robots with a bow drop it. |
| ✅ | `decals/decal-snowflake.png` | 128×128 | 20×20 | 13 px | top-down | yes | Snowflake: a white-and-blue snowflake made of six little wrenches. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-present.png` | 128×128 | 20×20 | 13 px | top-down | yes | Present: a red present with a gold bow. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-mitten.png` | 128×128 | 20×20 | 13 px | top-down | yes | Mitten: one fat knitted red mitten with a white cuff. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Christmas: screens and logo

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-title-holiday.png` | 1024×1536 | full screen | — | illustration | **solid** | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Snow everywhere, and a Christmas tree built from scrap beside the launch pad. |
| ✅ | `backgrounds/bg-hangar-holiday.png` | 1024×1536 | full screen | — | illustration | **solid** | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. A garland, a little scrap tree and a work-sock stocking. |
| ✅ | `backgrounds/bg-menu-night-holiday.png` | 1024×1536 | full screen | — | illustration | **solid** | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Snow on the ground and rooftops, wreaths on the doors. |
| ✅ | `ui/ui-logo-holiday.png` | 1024×512 | 840×420 | 2 px | flat | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. Snow along the tops of the letters and the lantern, and a sprig of holly. |

### Christmas: the Spark Station rooms

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/station-bedroom-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the bedroom room. |
| ✅ | `backgrounds/station-radio-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the radio room. |
| ✅ | `backgrounds/station-movies-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the movies room. |
| ✅ | `backgrounds/station-nest-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the nest room. |
| ✅ | `backgrounds/station-trophies-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the trophies room. |
| ✅ | `backgrounds/station-nook-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the nook room. |
| ✅ | `backgrounds/station-paint-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the paint room. |
| ✅ | `backgrounds/station-snacks-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the snacks room. |
| ✅ | `backgrounds/station-workshop-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the workshop room. |
| ✅ | `backgrounds/station-door-holiday.png` | 1024×364 | 344×122 | 6 px | straight from the front | yes | Christmas version, shown only in December: an edit of the usual picture, same canvas and place. One or two Christmas touches in the door room. |

### Evolved Nose Cannons (an edit of the old picture, grown up and golden)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-rivet-blaster-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Rivet Royale", what the Rivet Blaster evolves into: the same trusty gun, now with a tiny gold crown on the barrel and gold rivets all round. Start from icon-nose-rivet-blaster, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ⬜ | `bullets/shot-player-dash-evolved.png` | 128×128 | 8×28 | — | top-down, any angle | yes | *Code draws it; art optional:* "Rivet Royale" shot: shot-player-dash with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-scatter-pipe-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Scatter Organ", what the Scatter Pipe evolves into: a row of gold organ pipes, tall in the middle and short at the ends. Start from icon-nose-scatter-pipe, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-scatter-pipe-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Scatter Organ", bolted onto the nose: a tiny, simple version of its icon (a row of gold organ pipes, tall in the middle and short at the ends), pointing UP. Same canvas, size and center as mount-nose-scatter-pipe. |
| ⬜ | `bullets/shot-player-pellet-evolved.png` | 128×128 | 14×14 | — | top-down, any angle | yes | *Code draws it; art optional:* "Scatter Organ" shot: shot-player-pellet with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-bolt-driver-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Bolt Racing Driver", what the Bolt Driver evolves into: a sleek gold barrel with a racing stripe and two little exhaust pipes. Start from icon-nose-bolt-driver, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-bolt-driver-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Bolt Racing Driver", bolted onto the nose: a tiny, simple version of its icon (a sleek gold barrel with a racing stripe and two little exhaust pipes), pointing UP. Same canvas, size and center as mount-nose-bolt-driver. |
| ⬜ | `bullets/shot-player-bolt-evolved.png` | 128×128 | 12×40 | — | top-down, any angle | yes | *Code draws it; art optional:* "Bolt Racing Driver" shot: shot-player-bolt with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-wrench-saw-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Wrench Tornado", what the Wrench Saw evolves into: a big gold saw blade made of five wrenches, with a twisty wind shape round it. Start from icon-nose-wrench-saw, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-wrench-saw-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Wrench Tornado", bolted onto the nose: a tiny, simple version of its icon (a big gold saw blade made of five wrenches, with a twisty wind shape round it), pointing UP. Same canvas, size and center as mount-nose-wrench-saw. |
| ⬜ | `bullets/blade-wrench-saw-evolved.png` | 256×256 | 72×72 | — | top-down, any angle | yes | *Code draws it; art optional:* "Wrench Tornado" shot: blade-wrench-saw with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-wishbone-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "The Whole Turkey", what the Wishbone evolves into: a shiny gold roast turkey with two wishbone barrels sticking out of it. Start from icon-nose-wishbone, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-wishbone-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "The Whole Turkey", bolted onto the nose: a tiny, simple version of its icon (a shiny gold roast turkey with two wishbone barrels sticking out of it), pointing UP. Same canvas, size and center as mount-nose-wishbone. |
| ⬜ | `bullets/shot-player-chevron-evolved.png` | 128×128 | 16×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* "The Whole Turkey" shot: shot-player-chevron with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-lightning-fork-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Lightning Cutlery", what the Lightning Fork evolves into: a gold knife, fork and spoon side by side with a spark jumping between them. Start from icon-nose-lightning-fork, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-lightning-fork-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Lightning Cutlery", bolted onto the nose: a tiny, simple version of its icon (a gold knife, fork and spoon side by side with a spark jumping between them), pointing UP. Same canvas, size and center as mount-nose-lightning-fork. |
| ⬜ | `bullets/shot-player-zap-evolved.png` | 128×128 | 16×34 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Lightning Cutlery" shot: shot-player-zap with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-boomerang-blades-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Boomerang Bonanza", what the Boomerang Blades evolves into: a launcher holding two very big gold boomerangs. Start from icon-nose-boomerang-blades, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-boomerang-blades-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Boomerang Bonanza", bolted onto the nose: a tiny, simple version of its icon (a launcher holding two very big gold boomerangs), pointing UP. Same canvas, size and center as mount-nose-boomerang-blades. |
| ⬜ | `bullets/shot-player-boomerang-evolved.png` | 128×128 | 40×40 | — | top-down, any angle | yes | *Code draws it; art optional:* "Boomerang Bonanza" shot: shot-player-boomerang with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-popcorn-popper-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Kettle Corn Cannon", what the Popcorn Popper evolves into: a big round copper and gold kettle bursting with popcorn, with a fat funnel barrel. Start from icon-nose-popcorn-popper, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-popcorn-popper-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Kettle Corn Cannon", bolted onto the nose: a tiny, simple version of its icon (a big round copper and gold kettle bursting with popcorn, with a fat funnel barrel), pointing UP. Same canvas, size and center as mount-nose-popcorn-popper. |
| ⬜ | `bullets/shot-player-kernel-evolved.png` | 128×128 | 18×18 | — | top-down, any angle | yes | *Code draws it; art optional:* "Kettle Corn Cannon" shot: shot-player-kernel with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-yoyo-cannon-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Yo-Yo Champion", what the Yo-Yo Cannon evolves into: a gold trophy-shaped launcher with a shiny yo-yo hanging from it. Start from icon-nose-yoyo-cannon, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-yoyo-cannon-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Yo-Yo Champion", bolted onto the nose: a tiny, simple version of its icon (a gold trophy-shaped launcher with a shiny yo-yo hanging from it), pointing UP. Same canvas, size and center as mount-nose-yoyo-cannon. |
| ⬜ | `bullets/shot-player-yoyo-evolved.png` | 128×128 | 42×42 | — | top-down, any angle | yes | *Code draws it; art optional:* "Yo-Yo Champion" shot: shot-player-yoyo with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-paper-plane-pod-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Paper Airline", what the Paper Plane Pod evolves into: a small gold airport tower with a neat row of paper planes ready to go. Start from icon-nose-paper-plane-pod, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-paper-plane-pod-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Paper Airline", bolted onto the nose: a tiny, simple version of its icon (a small gold airport tower with a neat row of paper planes ready to go), pointing UP. Same canvas, size and center as mount-nose-paper-plane-pod. |
| ⬜ | `bullets/shot-player-plane-evolved.png` | 128×128 | 26×30 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Paper Airline" shot: shot-player-plane with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-snowball-cannon-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Snowman Cannon", what the Snowball Cannon evolves into: a cheerful snowman with a top hat, a gold scarf and a cannon for a nose. Start from icon-nose-snowball-cannon, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-snowball-cannon-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Snowman Cannon", bolted onto the nose: a tiny, simple version of its icon (a cheerful snowman with a top hat, a gold scarf and a cannon for a nose), pointing UP. Same canvas, size and center as mount-nose-snowball-cannon. |
| ✅ | `icons/icon-nose-ember-spitter-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Dragon Sneeze", what the Ember Spitter evolves into: a small friendly gold dragon head with puffed-out cheeks, about to sneeze. Start from icon-nose-ember-spitter, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-ember-spitter-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Dragon Sneeze", bolted onto the nose: a tiny, simple version of its icon (a small friendly gold dragon head with puffed-out cheeks, about to sneeze), pointing UP. Same canvas, size and center as mount-nose-ember-spitter. |
| ⬜ | `bullets/shot-player-ember-evolved.png` | 128×128 | 14×26 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Dragon Sneeze" shot: shot-player-ember with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-pinball-launcher-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Pinball Jackpot", what the Pinball Launcher evolves into: a gold pinball machine corner with three bumpers and lit bulbs. Start from icon-nose-pinball-launcher, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-pinball-launcher-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Pinball Jackpot", bolted onto the nose: a tiny, simple version of its icon (a gold pinball machine corner with three bumpers and lit bulbs), pointing UP. Same canvas, size and center as mount-nose-pinball-launcher. |
| ⬜ | `bullets/shot-player-pinball-evolved.png` | 128×128 | 20×20 | — | top-down, any angle | yes | *Code draws it; art optional:* "Pinball Jackpot" shot: shot-player-pinball with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-disco-blaster-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Disco Fever", what the Disco Blaster evolves into: a bigger gold mirror ball on a little checked dance floor. Start from icon-nose-disco-blaster, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-disco-blaster-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Disco Fever", bolted onto the nose: a tiny, simple version of its icon (a bigger gold mirror ball on a little checked dance floor), pointing UP. Same canvas, size and center as mount-nose-disco-blaster. |
| ⬜ | `bullets/shot-player-disco-evolved.png` | 128×128 | 22×22 | — | top-down, any angle | yes | *Code draws it; art optional:* "Disco Fever" shot: shot-player-disco with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-lighthouse-beam-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "The Whole Lighthouse", what the Lighthouse Beam evolves into: a whole little gold and white lighthouse standing on the gun, three lamps on top. Start from icon-nose-lighthouse-beam, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-lighthouse-beam-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "The Whole Lighthouse", bolted onto the nose: a tiny, simple version of its icon (a whole little gold and white lighthouse standing on the gun, three lamps on top), pointing UP. Same canvas, size and center as mount-nose-lighthouse-beam. |
| ⬜ | `bullets/shot-player-lamplight-evolved.png` | 128×128 | 14×46 | — | top-down, faces UP | yes | *Code draws it; art optional:* "The Whole Lighthouse" shot: shot-player-lamplight with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-thunder-whistle-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Thunder Trumpet", what the Thunder Whistle evolves into: a big curly gold trumpet with lightning on the bell. Start from icon-nose-thunder-whistle, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-thunder-whistle-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Thunder Trumpet", bolted onto the nose: a tiny, simple version of its icon (a big curly gold trumpet with lightning on the bell), pointing UP. Same canvas, size and center as mount-nose-thunder-whistle. |
| ⬜ | `bullets/shot-player-toot-evolved.png` | 128×128 | 24×34 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Thunder Trumpet" shot: shot-player-toot with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-vortex-vac-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Black Hole Vac", what the Vortex Vac evolves into: a gold vacuum cleaner with a deep dark swirl full of tiny stars in its mouth. Start from icon-nose-vortex-vac, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-vortex-vac-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Black Hole Vac", bolted onto the nose: a tiny, simple version of its icon (a gold vacuum cleaner with a deep dark swirl full of tiny stars in its mouth), pointing UP. Same canvas, size and center as mount-nose-vortex-vac. |
| ⬜ | `bullets/shot-player-vortex-evolved.png` | 128×128 | 52×52 | — | top-down, any angle | yes | *Code draws it; art optional:* "Black Hole Vac" shot: shot-player-vortex with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-crystal-chucker-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Chandelier Chucker", what the Crystal Chucker evolves into: a gold chandelier hung with cyan crystals, turned into a launcher. Start from icon-nose-crystal-chucker, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-crystal-chucker-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Chandelier Chucker", bolted onto the nose: a tiny, simple version of its icon (a gold chandelier hung with cyan crystals, turned into a launcher), pointing UP. Same canvas, size and center as mount-nose-crystal-chucker. |
| ⬜ | `bullets/shot-player-crystal-evolved.png` | 128×128 | 26×42 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Chandelier Chucker" shot: shot-player-crystal with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-sunbeam-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Sunrise", what the Sunbeam evolves into: a smiling gold half-sun coming up over the end of the cannon, with chunky rays. Start from icon-nose-sunbeam, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-sunbeam-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Sunrise", bolted onto the nose: a tiny, simple version of its icon (a smiling gold half-sun coming up over the end of the cannon, with chunky rays), pointing UP. Same canvas, size and center as mount-nose-sunbeam. |
| ⬜ | `bullets/shot-player-sunbeam-evolved.png` | 128×128 | 24×64 | — | top-down, faces UP | yes | *Code draws it; art optional:* "Sunrise" shot: shot-player-sunbeam with a gold middle. Keep its cyan rim. |
| ✅ | `icons/icon-nose-alarm-clock-evolved.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | "Grandfather Clock", what the Alarm Clock evolves into: a tall gold and white grandfather clock laid along the gun, its round face at the front and a swinging pendulum behind a little glass door. Start from icon-nose-alarm-clock, keep its colors, and add warm gold #F0B63A trim. Bigger and prouder, but clearly the same gun. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-alarm-clock-evolved.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | "Grandfather Clock", bolted onto the nose: a tiny, simple version of its icon (a tall gold and white grandfather clock laid along the gun, its round face at the front and a swinging pendulum behind a little glass door), pointing UP. Same canvas, size and center as mount-nose-alarm-clock. |
| ⬜ | `bullets/shot-player-clock-evolved.png` | 128×128 | 30×32 | — | top-down, any angle | yes | *Code draws it; art optional:* "Grandfather Clock" shot: shot-player-clock with a gold middle. Keep its cyan rim. |

### Mastered ships (look 5)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-scrapper-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Scrapper, LOOK 5 "Mastered": an edit of hull-scrapper-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-dune-hopper-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper, LOOK 5 "Mastered": an edit of hull-dune-hopper-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-tin-turtle-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle, LOOK 5 "Mastered": an edit of hull-tin-turtle-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-zipwing-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Zipwing, LOOK 5 "Mastered": an edit of hull-zipwing-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-shellback-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Shellback, LOOK 5 "Mastered": an edit of hull-shellback-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-magnetail-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Magnetail, LOOK 5 "Mastered": an edit of hull-magnetail-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-blinkfox-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Blinkfox, LOOK 5 "Mastered": an edit of hull-blinkfox-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-twin-comet-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Twin Comet, LOOK 5 "Mastered": an edit of hull-twin-comet-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-hive-hauler-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Hive Hauler, LOOK 5 "Mastered": an edit of hull-hive-hauler-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-rumble-rhino-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rumble Rhino, LOOK 5 "Mastered": an edit of hull-rumble-rhino-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-lantern-moth-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Lantern Moth, LOOK 5 "Mastered": an edit of hull-lantern-moth-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-midnight-raven-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Midnight Raven, LOOK 5 "Mastered": an edit of hull-midnight-raven-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-dawnbreaker-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dawnbreaker, LOOK 5 "Mastered": an edit of hull-dawnbreaker-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |
| ✅ | `ships/hull-rift-runner-5.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner Classic, LOOK 5 "Mastered": an edit of hull-rift-runner-4 on the same canvas and center. All its bare metal is gold #F0B63A now, with little wing medals and a proud crest on the nose. Keep the amber enamel #F6A436 exactly where it was: that's the part kids paint. |

## Sounds (not for the ChatGPT designer)

- Format: MP3, 44.1 kHz.
- The game makes simple synth placeholders for all of these, so nothing is blocked.
- Real sounds can come from anywhere later, as long as the filenames match.

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-saw-bite.mp3` | 0.1 | no | Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft. |

### Spark Runners 2 ships: the rest of the fleet

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-move-magnet.mp3` | 0.5 | no | Scrap Magnet: a rising "wommmm". |
| ⬜ | `audio/sfx-move-split.mp3` | 0.2 | no | Split: a bouncy "pop-pop!". |
| ⬜ | `audio/sfx-move-blink.mp3` | 0.2 | no | Blink: a quick "bwip!". |
| ⬜ | `audio/sfx-move-bees.mp3` | 0.5 | no | Launch Bay: a tiny, cheerful "bzzzz". |
| ⬜ | `audio/sfx-move-flare.mp3` | 0.5 | no | Flare: a bright, sparkling "shiiing". |
| ⬜ | `audio/sfx-move-bonk.mp3` | 0.3 | no | Bonk: an engine revving up, "vrrRRM". |
| ⬜ | `audio/sfx-bonk.mp3` | 0.1 | no | A robot gets bonked: a cartoon "bonk!", like a saucepan. |

### Spark Runners 2 Workshop: gizmos

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-burst-freeze.mp3` | 0.6 | no | Time Freeze: everything winds down, "vwooommp", with an icy tinkle. |
| ⬜ | `audio/sfx-burst-beam.mp3` | 0.8 | no | Mega Beam: a big warm hum that swells, "vwaaaam". |
| ⬜ | `audio/sfx-burst-storm.mp3` | 0.8 | no | Magnet Storm: a swirling whoosh, like a giant vacuum cleaner. |
| ⬜ | `audio/sfx-burst-dome.mp3` | 0.6 | no | Lantern Dome: a soft chime and a "fwoomp", like a cozy lamp switching on. |

### Spark Runners 2 Wingmates: the buddies who fly with you

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-mate-squish.mp3` | 0.2 | no | Cloud Puff soaks up a bullet: a soft, wet "squish!". |
| ⬜ | `audio/sfx-mate-song.mp3` | 1.0 | no | Static Jr starts a song: four quick, happy, chiptune notes going up. |

### Spark Runners 2 weapons: Lightning Fork, Boomerang Blades, Popcorn Popper

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-zap.mp3` | 0.1 | no | Lightning Fork fires: a tiny electric "bzt". Plays many times a second, so keep it soft. |
| ⬜ | `audio/sfx-boomerang.mp3` | 0.2 | no | Boomerang Blades throw: a soft "whoop-whoop". |
| ⬜ | `audio/sfx-kernel.mp3` | 0.1 | no | Popcorn Popper fires a kernel: a small "tup". |
| ⬜ | `audio/sfx-popcorn.mp3` | 0.1 | no | A kernel pops: a light, dry "pop!". |

### Co-op 2.0: emote stickers

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-emote.mp3` | 0.12 | no | An emote sticker: a tiny friendly "bip". |
| ⬜ | `audio/sfx-honk.mp3` | 0.3 | no | HONK! An old bicycle horn. Silly, not too loud. |
| ⬜ | `audio/sfx-wake-up.mp3` | 0.4 | no | Waking up a friend: a quick happy climb of three notes. |
| ⬜ | `audio/sfx-mega-burst.mp3` | 0.8 | no | MEGA BURST: two Spark Bursts at once. A huge rising whoosh and a soft boom. |

### Spark Runs: the races

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-race-beep.mp3` | 0.2 | no | Race countdown: 3, 2, 1. One clear, friendly beep. |
| ⬜ | `audio/sfx-race-go.mp3` | 0.5 | no | GO! The same beep, longer and an octave higher. |
| ⬜ | `audio/sfx-race-gate.mp3` | 0.15 | no | Flying through a gate: a quick, bright "ting". Plays about once a second. |
| ⬜ | `audio/sfx-race-gold.mp3` | 0.3 | no | A gold gate: two quick tings, the second one higher. |
| ⬜ | `audio/sfx-race-miss.mp3` | 0.2 | no | Missing a gate: a soft, low "bwop". |
| ⬜ | `audio/sfx-race-bump.mp3` | 0.3 | no | Bumping a Conebot: a rubbery "boing-honk". |
| ⬜ | `audio/sfx-race-finish.mp3` | 0.8 | no | Crossing the finish line: a happy little fanfare. |
| ⬜ | `audio/music-race.mp3` | 60–120, loops | yes | Spark Runs: very fast, bright and bleepy, with disco drums. |

### Midnight mode: three ships

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-move-tiptoe.mp3` | 0.35 | no | Tiptoe: a soft, sneaky "shhhp" going down. |
| ⬜ | `audio/sfx-move-sunup.mp3` | 0.7 | no | Sunup: a short, proud, silly rooster crow on a toy trumpet. |

### Spark Runners 2 sounds: ship moves, lanterns, streak, Magpie Bots

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-move-zip.mp3` | 0.2 | no | Zip Dash: a quick "zzzip!" whoosh. |
| ⬜ | `audio/sfx-move-bubble.mp3` | 0.3 | no | Bubble Guard opens: a rubbery "bloop". |
| ⬜ | `audio/sfx-bubble-eat.mp3` | 0.1 | no | The bubble eats a bullet: a tiny "glup". |
| ⬜ | `audio/sfx-lantern.mp3` | 0.4 | no | A lantern lights up: a warm chime with a soft "fwoomp". |
| ⬜ | `audio/sfx-streak-full.mp3` | 0.5 | no | The Streak meter is full: a happy rising sparkle. |
| ⬜ | `audio/sfx-streak-lost.mp3` | 0.3 | no | A full Streak is lost: a small falling "aww". |
| ⬜ | `audio/sfx-magpie-snatch.mp3` | 0.1 | no | A Magpie Bot snatches scrap: a cheeky metal "clink-caw". |

### Missiles (for later weapons)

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
| ⬜ | `audio/music-hangar.mp3` | 60–120, loops | yes | The Hangar and most menus: a bouncy workshop groove with a ukulele and a plucked bass. On a lot, so it must be easy company. |
| ⬜ | `audio/music-rustfall.mp3` | 60–120, loops | yes | Rustfall: a surf guitar and a banjo racing across the desert. |
| ⬜ | `audio/music-boss.mp3` | 60–120, loops | yes | The big bosses without a song of their own: heavy brass, stomping drums, heroic chorus. |
| ⬜ | `audio/music-mini.mp3` | 60–120, loops | yes | The middle-sized bosses: cheeky ska brass. Mighty silly, not mighty. |
| ⬜ | `audio/music-canyon.mp3` | 60–120, loops | yes | Lantern Canyon: somebody whistling, clip-clop drums, and lots of echo. |
| ⬜ | `audio/music-storm.mp3` | 60–120, loops | yes | Scrap Storm: a very fast barn dance with a fiddle. |
| ⬜ | `audio/music-den.mp3` | 60–120, loops | yes | Sneaking up on a boss: a tiptoeing bassoon and a nosy xylophone. |
| ⬜ | `audio/music-victory.mp3` | 6 | no | Level clear: a brass fanfare (about 6 seconds, does not loop). |

### Sounds: story + map

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-title.mp3` | 60–120, loops | yes | Title theme: a music box in the dark, then BOOM, the whole band. Its chorus is the Night-Light song played fast. |
| ⬜ | `audio/music-holiday.mp3` | 60–120, loops | yes | Title screen in December: a wobbly brass band with sleigh bells. A brand new tune, not a carol. |
| ⬜ | `audio/music-map.mp3` | 60–120, loops | yes | Galaxy map: a flute and a harp, full of wonder. The Night-Light song is hidden in the middle. |
| ⬜ | `audio/music-station.mp3` | 60–120, loops | yes | Lantern Station: cosy, swinging slippers-and-cocoa jazz. |
| ⬜ | `audio/sfx-power-stall.mp3` | 0.5 | no | Power Core runs dry: a sad engine sputter going down (plays rarely). |

### Sounds: boss parts and signature moves

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-boss-clink.mp3` | 0.1 | no | A shot bounces off a boss whose weak points are still on: a tiny bright metal "clink!" (plays a lot, so keep it quiet). |
| ⬜ | `audio/sfx-boss-move.mp3` | 0.4 | no | A boss winds up its signature move: a rising "here it comes!" whoop. Exciting, not scary. |

### Sounds: Lost Stars, lava and weak spots

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-star-free.mp3` | 1.2 | no | A Lost Star gets out of its jar: a cork pop, then a happy twinkle that climbs up and away. |
| ⬜ | `audio/sfx-boing.mp3` | 0.4 | no | A bumper car bounces off you: a big, rubbery cartoon "BOING!". |
| ⬜ | `audio/sfx-gust.mp3` | 1.2 | no | A gust of wind: a big soft whoosh that swells and dies away. |
| ⬜ | `audio/sfx-clap.mp3` | 0.4 | no | CLAP CLAP: two quick, grand hand claps from somebody wearing big gloves. |
| ⬜ | `audio/sfx-crystal.mp3` | 0.6 | no | A crystal pillar shatters: a bright, glassy crash that ends in tinkles. Pretty, not scary. |
| ⬜ | `audio/sfx-twinkle-hit.mp3` | 0.2 | no | A shot dims Twinkle the star: a small, glassy "tink" going down. Sad for half a second, not scary. |
| ⬜ | `audio/sfx-lava-spurt.mp3` | 0.7 | no | A lava vent spurts: a low bubbling "bloop" that turns into a whoosh. Fun, not scary. |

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

### Glowshroom Bog: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-bog.mp3` | 60–120, loops | yes | Glowshroom Bog's main song: marimbas and steel pans, like hopping from mushroom to mushroom. |
| ⬜ | `audio/music-soggy.mp3` | 60–120, loops | yes | Soggy Bottom and the Croak Pond: slow, rainy and splashy, with lots of echo. |
| ⬜ | `audio/music-croak.mp3` | 60–120, loops | yes | King Croak's boss song: a very grand tuba march with ribbits in it. |
| ⬜ | `audio/music-disco.mp3` | 60–120, loops | yes | The Glow-Bug Disco: cheerful disco with a bouncing bass line. |

### Ember Forge: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-forge.mp3` | 60–120, loops | yes | Ember Forge's main song: a fast, stampy guitar dance with an anvil keeping time. |
| ⬜ | `audio/music-bottles.mp3` | 60–120, loops | yes | The Bottle Works: a busy factory tune going round and round like a conveyor belt. |
| ⬜ | `audio/music-smelty.mp3` | 60–120, loops | yes | Old Smelty's boss song: big, slow, heavy feet, with a deep brass tune. |
| ⬜ | `audio/music-mallow.mp3` | 60–120, loops | yes | The Marshmallow Mine: a cosy campfire song. |

### Carnival Comet: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-carnival.mp3` | 60–120, loops | yes | Carnival Comet's main song: a fairground organ, oom-pah, bouncy and a bit too fast. |
| ⬜ | `audio/music-parade.mp3` | 60–120, loops | yes | The Star Parade: a proud, happy marching band. |
| ⬜ | `audio/music-razzle.mp3` | 60–120, loops | yes | Razzle Dazzle's boss song: a wind-up toy tune that keeps going faster, with a big POP in it. |
| ⬜ | `audio/music-mirrors.mp3` | 60–120, loops | yes | The Hall of Mirrors: a dreamy tune that sounds the same forwards and backwards. |

### Cloudtop Isles: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-cloudtop.mp3` | 60–120, loops | yes | Cloudtop Isles' main song: a fiddle and a flute, big and breezy, for dancing on a rope bridge. |
| ⬜ | `audio/music-special-delivery.mp3` | 60–120, loops | yes | The pelican chase: a tinkly old piano running for its life, with a knock-knock-knock. |
| ⬜ | `audio/music-lighthouse.mp3` | 60–120, loops | yes | Lighthouse Row: a slow sea waltz that goes one long, two short, like the light. |
| ⬜ | `audio/music-baron.mp3` | 60–120, loops | yes | Baron Weathervane's boss song: a posh harpsichord and a brass cock-a-doodle-DOO. |
| ⬜ | `audio/music-lullaby.mp3` | 60–120, loops | yes | Cloud Nine: a lullaby for sheep. |

### Geode Mines: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-geode.mp3` | 60–120, loops | yes | The Geode Mines' main song: tiptoeing down a ladder toward something sparkly. |
| ⬜ | `audio/music-mine-cart.mp3` | 60–120, loops | yes | The Mine Cart: a runaway banjo with no brakes. |
| ⬜ | `audio/music-echo-cavern.mp3` | 60–120, loops | yes | Echo Cavern: slow and spacious. Every phrase is answered by a quieter copy. |
| ⬜ | `audio/music-big-digger.mp3` | 60–120, loops | yes | The Big Digger's boss song: heavy feet, a drill, and no idea where he is going. |
| ⬜ | `audio/music-sock-seam.mp3` | 60–120, loops | yes | The Sock Seam: soft, stripy and a bit fluffy. |

### The Lantern Ark: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-ark.mp3` | 60–120, loops | yes | The Lantern Ark's main song: creeping through somebody's very nice house. |
| ⬜ | `audio/music-night-run.mp3` | 60–120, loops | yes | The Night Run: quick, quiet steps and one little lamp. |
| ⬜ | `audio/music-old-gang.mp3` | 60–120, loops | yes | The Old Gang: a big band in a ballroom. Six old friends who want a rematch. |
| ⬜ | `audio/music-candela.mp3` | 60–120, loops | yes | Countess Candela's boss song: the grandest waltz in the galaxy, with the Night-Light song hidden in the middle. |
| ⬜ | `audio/music-night-light.mp3` | 60–120, loops | yes | The Night-Light song: a slow, simple lullaby. The gentlest tune in the game. |
| ⬜ | `audio/music-tea-party.mp3` | 60–120, loops | yes | The Magpies' Tea Party: clinking cups and somebody slurping. |

### The Dark Drawer: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-darkdrawer.mp3` | 60–120, loops | yes | The Dark Drawer's main song: rummaging. Something rolls, something else goes ting. |
| ⬜ | `audio/music-dust-bunny.mp3` | 60–120, loops | yes | The Dust Bunny's boss song: hop, hop, hop, hop, SNEEZE. |

### The Snooze: songs

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-dawn.mp3` | 60–120, loops | yes | The Snooze's main song: a lullaby that keeps forgetting to be sleepy. |
| ⬜ | `audio/music-lord-snooze.mp3` | 60–120, loops | yes | Lord Snooze's boss song: tick tock tick tock BRRRRRRING. |
