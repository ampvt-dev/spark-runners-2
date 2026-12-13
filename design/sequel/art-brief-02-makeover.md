# Spark Runners 2, art brief 02: the *Lights Out* makeover

**The game still looks like Spark Runners 1.** We copied game 1 to start the sequel, so every screen is game 1's daytime look with a "2" stuck on. The family's verdict: it needs a makeover, almost all of it. This order is that makeover: every screen outside the levels, redrawn for the night, while still feeling like the same family of games.

Start with the pictures of how it looks today:

- [makeover/current-screens-overview.jpg](makeover/current-screens-overview.jpg): all 17 screens on one sheet.
- [makeover/current/](makeover/current/): each screen on its own, at iPad size (1152 × 1536).

If you already drew **Sheet 1, Rustfall by Night** from brief 01, its colors win over the swatches below. This makeover should look like it lives in that picture.

## What's wrong today

1. **Menus sit on the sunny desert.** Pilots, New pilot, Settings, Grown-ups, Restore, Play time and Co-op all scroll game 1's daytime Rustfall ground under a dark film. It reads as "game 1, dimmed", not "night".
2. **Plum panels and gold edges everywhere.** Every box is the same purple-brown with a gold rim, so nothing stands out and nothing glows.
3. **The title, Hangar and app icon are game 1's**, at sunset, with a "2" stuck on top.
4. **The maps don't tell the story.** The stars are being stolen, but the galaxy map is an ordinary star field, and the level stops are plain dark coins.

## The big idea: lantern glass and brass

The sequel is about stolen light. So in the makeover, **light means something**:

- **Lit = do this, or done.** The button you should press glows warm from inside, like a lantern. A level you've cleared lights up on the map. Lit things are rare, so they pop.
- **Unlit = everything else.** Back, Settings and other quiet buttons are dark night glass with a brass rim. Not dead, just not glowing.
- **Panels are lantern windows:** deep night-blue glass in a riveted brass frame. The rivets are a nod to game 1's scrap plates.
- **The night is cool, the light is warm:** moonlit blues and violets behind; gold and amber light on top.

The game itself will animate the night (twinkling stars, swaying lanterns, a star blinking out, a lit button gently breathing). So paint things still, and as always: **no painted light beams, no dark vignettes, glows kept tight.**

### Starting swatches

| Use | Color |
|---|---|
| Night sky (the darkest we go: never black) | `#1A1F3D` |
| Night violet | `#2E2550` |
| Moonlit blue | `#3C4C86` |
| Moonlight (text and highlights) | `#F4ECD8` |
| Lantern gold (lit things) | `#FFD27A` |
| Lantern amber (lit things, shadow side) | `#F2A33A` |
| Brass rim | `#B8862F`, shadow `#7A5320` |
| Ember red (Delete, danger) | `#E0563F` |
| Ink (outlines, as always) | `#211A2B` |

Pink stays for robot bullets only.

## Homage: what stays from game 1, on purpose

The sequel should feel like coming back to a place you know, a year later, after dark.

| From game 1 | In the makeover |
|---|---|
| The chunky **SPARK RUNNERS** letters and the four-point spark | Same letters. Add ***LIGHTS OUT*** underneath, and make the **2** a little round night-light (a hint of Dot, see brief 01). |
| The **title scene**: ship over the launch pad, crane on the left, tires, shack on the right | The same spot, a year later, at night: the Freedom Day party. Lantern strings run from the crane to the shack, Static plays DJ, the launch pad lights glow, and one star in the sky is going out. |
| The cozy **Hangar workbench** | The same workbench after dark, lit by one desk lamp, with the night sky in a window. The pegboard tools are still there. |
| **Riveted scrap plates** | The rivets stay, on brass lantern frames. |
| The **cockpit dashboard** layout | Same layout (bars on the left, weapon window in the middle, round buttons on the right), as a night dashboard: brass bezels, gauges that glow. The **Spark** button looks like a star behind lantern glass. |
| **Numbered stops** on the world map | Each stop is a little lantern with its number. Unlit until you clear it, then it glows. |
| Scrap is a **bolt and a nut**; the hero ship is **amber enamel** | No change. |
| **Sprocket, Kestrel, the six pilots**, the sticker shapes | No redraw. They're the returning cast. |
| **The Rustfall flashback levels** | They keep game 1's daytime art on purpose. Chapter 1 is a memory, so it looks like game 1. The night starts after. |

## Part A first: one style sheet, one logo sheet, eight mockups

We look at these with the kids before you draw any real files.

**Sheet A1: The night UI kit** (2048 × 1536, landscape)
- The swatches you settle on.
- A panel, a shop card and a dialog box.
- Buttons in every state, with sample words in a round, chunky font: **lit** (Fly!, Launch!), **normal**, **unlit** (Back), **danger** (Delete), **locked**, and one pressed.
- **Show the lit button two ways:** lantern gold, and glow-bug green (game 1's Go buttons were green). The kids will pick.
- A round touch button, and two Hangar slot icons on the new panel.

**Sheet A2: The logo** (2048 × 1536)
- Two or three takes on *Spark Runners 2: Lights Out*, side by side, each on the night sky.

**Mockups M1 to M8** (each 1536 × 2048, portrait, the iPad at full size)
- Paint over the matching picture in `makeover/current/`. **Keep every button and box where it is now and about the same size.** The kids know where things are, and the game's layout code stays. If you think something should move, draw it and add a note.
- M1 to M4 should be close to finished. M5 to M8 can be rough.

| Mockup | Screen | Today's picture |
|---|---|---|
| M1 | Title: new picture and logo | `01-title.jpg` |
| M2 | Hangar: the night workbench, the slot panels, the Fly! button | `05-hangar.jpg` |
| M3 | Rustfall missions map: lantern stops, two lit and two unlit | `06-missions.jpg` |
| M4 | Galaxy map: dark patches where stars were taken; freed worlds glow | `07-galaxy.jpg` |
| M5 | Story: Sprocket talking (round portrait frame, name tag, words box) | `04-story.jpg` |
| M6 | Who's flying?, on the new night menu background | `02-pilots.jpg` |
| M7 | Level clear! | `16-results.jpg` |
| M8 | In flight: the new cockpit dashboard and pause button over today's Rustfall ground | `14-level.jpg` |

## Part B, after the family picks: the real files

Same keys and sizes as today's [ASSETS.md](../../ASSETS.md) where the file exists, so they drop straight in. New keys are marked **new**. We'll confirm this list in the feedback on Part A.

**Never paint words into these files**, except the logo. The game writes all the words itself.

### Batch 1: screens

| Key | Size | Notes |
|---|---|---|
| `ui/ui-logo.png` | 1024 × 512, transparent | The picked logo, the 2 and *Lights Out* included. |
| `backgrounds/bg-title.png` | 1024 × 1536 | Shown 768 wide. On an iPad the top and bottom 90 px of the file are cut off, so keep the logo spot (the top third) and the launch pad clear. |
| `backgrounds/bg-hangar.png` | 1024 × 1536 | The ship floats about a third of the way down and the slot panels cover the bottom half (see `05-hangar.jpg`). Keep the spot behind the ship calm; put the clutter at the sides. |
| `backgrounds/bg-menu-night.png` **new** | 1024 × 1536, **loops top to bottom** | The background behind every plain menu. It scrolls slowly, so its top edge must join its bottom edge. Moonlit Rustfall from above, with party bits and lantern strings at the sides and a calm middle. |
| `ui/ui-panel.png` | 256 × 256, stretches (keep a 48 px border) | The lantern-window panel. Plain middle. |
| `ui/ui-card.png` | 256 × 256, stretches (40 px border) | Shop card, same family as the panel. |
| `ui/ui-button.png` / `ui/ui-button-pressed.png` | 256 × 128, stretches (40 px border) | The normal button. |
| `ui/ui-button-lit.png` **new** | 256 × 128, 40 px border | The lit button (gold or green, whichever the kids pick). |
| `ui/ui-button-unlit.png` **new** | 256 × 128, 40 px border | Quiet buttons: Back, Settings, Done. |
| `ui/ui-button-danger.png` **new** | 256 × 128, 40 px border | Delete and other careful buttons. |
| `backgrounds/bg-galaxy-map.png` | 1024 × 1536 | The night galaxy with dark patches where stars were. The game places the planets. |
| `map/map-node-level.png` | 256 × 256 | An unlit lantern stop. The game writes the number or LOCK on it. |
| `map/map-node-level-lit.png` **new** | 256 × 256 | The same stop, glowing: a cleared level. |
| `map/map-node-secret.png`, `map/map-node-boss.png` | 256 × 256 | Secret and boss stops in the lantern style. |
| `pwa/pwa-icon.png` | 1024 × 1024, not transparent | The home-screen icon: the hero ship at night with the night-light 2. It must read at 60 px. |

### Batch 2: the cockpit and Hangar bits

| Key | Size | Notes |
|---|---|---|
| `ui/ui-cockpit.png` | 1536 × 320 | The night dashboard. Same layout as today (see `design/hud-cockpit.svg`). |
| `ui/ui-round-button.png` / `-pressed.png` | 256 × 256 | Brass rim, night glass. |
| `ui/icon-btn-spark.png` | 128 × 128 | The star behind lantern glass. |
| `ui/slot-hull.png`, `slot-nose`, `slot-tail`, `slot-shield`, `slot-power`, `slot-wing-left`, `slot-wing-right` | 256 × 256 each | Same ideas as today, redrawn to sit on the new panels. |

The game draws the rest itself (the story's portrait frame, every word on screen, and the gentle glow on lit buttons). Those follow your mockups, so draw them the way you want them.

## Not in this order

- Robots, bosses, level grounds and props: those come with the Rustfall by Night level (feel test, milestone S2).
- Ships and new weapons: those come after brief 01's ship families are picked.
- Pickups, HUD icons and explosions: we'll check how they read on the first night level, then fix just what needs it.
- The cast's faces and the Paint Shop stickers: no change.

## Rules that still stand

1. Junkyard Comic: ink `#211A2B` outlines, flat cel shading (one base tone, one shadow tone, small highlights), light from the top-left, no cast shadows.
2. Night is moonlit and easy to read, never black. No painted light beams or vignettes. Glows stay tight.
3. Warm light (gold, amber) against a cool night. Pink is only for robot bullets.
4. Ships face UP, robots face DOWN.
5. Nothing copied from other games or films.
6. File names exactly as listed. PNG, transparent unless it says otherwise.

## What happens next

Send Part A (A1, A2, M1 to M8). We'll show the kids, write feedback with their picks, add the new keys to ASSETS.md, and then you draw Part B. As each file comes in, the game uses it straight away.
