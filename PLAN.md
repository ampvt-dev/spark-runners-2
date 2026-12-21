# Spark Runners 2: Lights Out — Plan

The full design (story, worlds, the 8 ship families, weapons, new features, roadmap and the family's picks) is [design/sequel/spark-runners-2.md](design/sequel/spark-runners-2.md). This page tracks where we are.

The engine (Phaser 3.90, TypeScript, Vite, Vitest, an installable web app) comes from Spark Runners 1. Its data schemas, economy and energy rules are written up in [design/spark-runners-1-plan.md](design/spark-runners-1-plan.md), and they still hold until a milestone below changes them.

## House rules

- Robots only. No blood, nothing scary. Night levels are moonlit, never pitch black.
- Story lines are 12 words or fewer, with a joke in every scene. Robots talk in CAPITALS.
- Original: no copying Tyrian, Star Wars or any other game.
- Code an 11-year-old can follow, with unit tests for every rule (rules live in `src/systems/`, with no Phaser).
- Keep README, PLAN and ASSETS.md current. Commit at each milestone once the tests pass. Nothing is pushed without a grown-up's OK.
- Save codes number things by their place in a list: only ever add to the END of a list.

## Milestones

| Milestone | Status | What's in it |
|---|---|---|
| S0: Kickoff | ✅ Dec 13, 2026 | Story, names and 2.0 scope picked; art brief #1, whose five concept sheets came back and were approved ([feedback 01](design/sequel/feedback-01.md)) |
| **S1: New home** | ✅ Dec 13, 2026 (version 2.0 preview 1) | New repo and address; Spark Runners 1's worlds stripped to a Rustfall flashback; new title (gold 2 badge, app icon, "Spark 2"); the *Freedom Day* opening; separate saves and save codes; keepsakes for game 1 pilots; deploy |
| Makeover | ✅ Dec 16, 2026 | Every screen outside the levels redrawn for the night: lantern-glass buttons, night menus, new title, Hangar, maps, cockpit and app icon ([art brief 02](design/sequel/art-brief-02-makeover.md)). The main button on a screen is lantern gold, green always means go, and a cleared level's lantern is lit |
| **S2: Feel test** | ✅ Built Dec 15, 2026 (version 2.0 preview 2) | One night level of Rustfall (Party Crashers) with headlight and lanterns; Zipwing and Shellback with their moves; the Streak meter; three new cannons; Magpie Bots |
| **S3: The Workshop** | ✅ Built Dec 15, 2026 (version 2.0 preview 3) | All 8 ship moves; the Workshop (wings and engines from any ship you own); 7 Gizmos; 5 Spark Bursts; 5 Wingmates who grow; save codes version 5 |
| **S4: Chapters 1 to 3** | ✅ Built Dec 15, 2026 (version 2.0 preview 4) | Rustfall by Night, Glowshroom Bog and Ember Forge: 15 levels, 3 big bosses and 4 smaller ones; forks on the map; Lost Stars; weak spots and fire; lava vents; the Spark Station's ten rooms; Plating; Night-Light Logs 1 to 6 ([build sheet](design/sequel/s4-chapters-1-to-3.md)) |
| **S5: Chapters 4 to 6** | ✅ Done Dec 16, 2026 ([build sheet](design/sequel/s5-chapters-4-to-6.md)) | Carnival Comet, Cloudtop Isles, Geode Mines, weapon evolution, mastered ships, the Sticker Book. |
| **S6: The finale and Midnight** | ✅ Built Dec 16, 2026 | The Lantern Ark, Countess Candela, the ending and credits; Midnight mode, the Dark Drawer, the Snooze and Lord Snooze, the true ending "Dawn"; three more ships and Midnight gear |
| **S7: Together** | ✅ Built Dec 16, 2026 | Co-op 2.0 (Mega Burst, waking up a friend, stickers); Spark Runs: 7 courses, cups, ghosts, ghost codes, racing live with friends, and a world board for each course (off until its server is deployed) |
| **S8: 2.0 ship** | ✅ Done Dec 16, 2026 (version 2.0.0) | Difficulty pass (bosses, prices, Midnight's climb); older-iPad pass (each level loads its own world's pictures: 286 MB at the start became 95); save codes checked against the published preview, and shorter ones for finished pilots; every level flown by a test pilot; all the designer's art in; backgrounds ship as WebP, so the download is 36 MB instead of 90 |
| **2.1: A real band** | ✅ Built Dec 17, 2026 (version 2.1.0) | Game 1's songs and its four beeps are gone: 44 songs with their own tunes and bands (39 instruments and 26 drums made from math, swing, echo, harmonies, drum fills, key changes), new songs for the map, the Station and the middle-sized bosses; progress codes |
| **2.2: Five years later** | ✅ Built Dec 19, 2026 (version 2.2.0) | The six pilots redrawn about 17, battle-worn, with a keepsake each from game 1; the story now says five years since Emperor Null, not one |
| **2.3: Holiday time** | ✅ Built Dec 19, 2026 (version 2.3.0) | Snow, colored lights and a holiday song from December 1 to 31, and fireworks on New Year's Eve, by the iPad's own calendar |
| **2.4: Old friends, five years older** | ✅ Built Dec 19, 2026 (version 2.4.0) | Sprocket, Old Kestrel and Vega Vroom redrawn to match the grown-up pilots (nine pictures) |
| **2.4.1: Updates bring the new pictures** | ✅ Built Dec 19, 2026 (version 2.4.1) | A bug fix: iPads that already had the game kept old copies of changed pictures. Tested by updating a 2.1 copy: all 805 saved files matched afterwards |
| **2.5: Endless gets serious** | ✅ Built Dec 19, 2026 (version 2.5.0) | No more limit on Endless scrap. Robots' armor doubles about every two minutes and their bullets' punch every three or four, with no top; how fast and how often they shoot still tops out, so there's always a way to dodge. Bosses climb more slowly. A test pilot in an endgame ship flew 10 minutes of the old Endless without losing any armor. Now it lasts 5 to 9 minutes as an Ace and 8 to 12 as a Cadet |
| **2.6: Christmas makeover** | ✅ Built Dec 20, 2026 (version 2.6.0) | 43 Christmas pictures from the designer (ORDER19): 20 faces in hats and scarves, the title, Hangar and town screens, the logo, the ten Station rooms. Every ship wears a hat and scarf; one robot in ten wears a bow and drops a present (25 scrap, or 50 from a tough one); three December-only stickers. All by the iPad's calendar, December 1 to 31 |

## What S1 left asleep (on purpose)

These Spark Runners 1 systems are still in the code, with their tests, but nothing in the game reaches them yet:

- **The world leaderboard** (`src/systems/leaderboard.ts`, `leaderboard/`): built and tested, with a board for Endless and one for each race, but its server isn't deployed and the deploy doesn't set `VITE_LEADERBOARD_URL`, so it stays off. Switching it on is a grown-up's call. (Midnight, Endless and the credits woke up in S6.) Its server has its own name and database: game 1's is live, and must never be replaced by this one.
- **Tiers and threat** (`src/data/tiers.ts`, `src/systems/toughness.ts`): Spark Runners 1's worlds are kept as the template for how fast gear and danger climb. Each new world takes over a row.

## Spark Runners 1 on the same iPad

- Spark Runners 1 lives at https://ampvt-dev.github.io/spark-runners/ and keeps its own saves (`spark-runners.save`). Spark Runners 2 never writes to them.
- Keepsakes (`src/systems/keepsakes.ts`) are looks only: Veteran Teal for clearing a level in game 1, Null Buster for beating Emperor Null. They come from game 1's save on the same browser, or from a game 1 save code typed into Restore.
- Co-op rooms check the game version (`PROTOCOL_VERSION`, 200 and up), so a game 1 iPad and a game 2 iPad never end up in one mission.
