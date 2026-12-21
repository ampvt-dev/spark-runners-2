# Spark Runners 2: Lights Out

The sequel to [Spark Runners](https://github.com/ampvt-dev/spark-runners), an original, kid-friendly vertical space shooter for iPad. Five years after Emperor Null rebooted as little NUL-1, the galaxy throws a Freedom Day party on Rustfall. Then the stars start switching off, one by one. Somebody is catching them in jars.

**Play it:** https://ampvt-dev.github.io/spark-runners-2/ (Spark Runners 1 stays at https://ampvt-dev.github.io/spark-runners/).

**Version 2.0** (December 16, 2026): the whole game, finished. Nine worlds, 41 levels, 14 ships, 20 cannons, co-op, races, Midnight mode and the true ending, with real art everywhere.

The plan (story, ships, weapons, roadmap and the family's picks) is in [design/sequel/spark-runners-2.md](design/sequel/spark-runners-2.md); [PLAN.md](PLAN.md) tracks the milestones; the art list for the designer is [ASSETS.md](ASSETS.md).

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 on this computer.

**Controls:**
- Drag anywhere to fly. Firing is automatic.
- When the ring around the **Spark** button (bottom right of the cockpit) is full, tap it for a **Spark Burst**.
- Once you own a Tail Gun, tap the weapon screen (the middle of the cockpit) to switch between shooting backwards and sideways.
- If your ship has a special move (**ZIP**, **BUBBLE**, **BONK**...), its button sits next to Spark. The ring shows when it's rested and ready.
- On a computer you can also use the arrow keys or WASD, B for Spark Burst, V for the ship's move, T to switch the Tail Gun, and P to pause.

**New in 2.5: Endless is a real challenge.** Robots now get twice as tough about every two minutes and never stop, so even the best ship in the shop meets its match. Bullets still top out at a speed you can dodge, and Cadets get a gentler climb. You also keep all the scrap you collect: the old limit of 3,000 a run is gone (`src/systems/endless.ts`).

**New in 2.6: a Christmas makeover.** All December the pilots, Sprocket and their friends wear knitted hats and scarves, the title screen has a tree made of scrap, and the Hangar, the town and every Station room are dressed up. Every ship wears a bobble hat and a scarf. About one robot in ten wears a bow: scrap it and it drops a present full of scrap. Three stickers (Snowflake, Present, Mitten) can only be earned in December, and you keep them. On January 1 it all goes back to normal (`src/systems/holiday.ts`).

**Fixed in 2.4.1: new pictures reach every iPad.** iPads that already had the game kept their old copy of any picture or sound that changed. Now each file carries a fingerprint, so updates bring the new ones (`scripts/code-files.ts`). Pilots and scrap aren't touched.

**New in 2.4: old friends, five years older.** Sprocket, Old Kestrel and Vega Vroom have been redrawn to match the pilots: more dents, more patches, whiter hair, and a medal for Sprocket.

**New in 2.3: holiday time.** All December it snows on the menus and in the outdoor levels, colored lights hang on the title screen and in the Hangar, and there's a holiday song, "Mittens for Robots". New Year's Eve has fireworks. On January 1 it packs itself away until next December. It goes by the iPad's own calendar, so it works with no internet (`src/systems/holiday.ts`).

**New in 2.2: the pilots grew up.** It's five years since Emperor Null, and all six pilots show it: older, tougher, with mended suits, dented armor, and a keepsake each from game 1.

**New in 2.1: a real band.** All 44 songs are new or rewritten, and they're all different: a surf guitar for Rustfall, steel pans in the bog, an anvil in the forge, a runaway banjo in the Mine Cart, a waltz for the Countess. The galaxy map, the Station and the middle-sized bosses have songs of their own now. Dot's lullaby is hidden in seven of them. And there are [progress codes](design/progress-codes.md) for jumping ahead.

**New in 2.0, since preview 4 (racing, better co-op, Chapters 4 to 7, the hidden one, and the very last one):**
- **Balanced from end to end:** a pretend pilot flew the whole story as Cadet and Ace, buying gear as it went. Each big boss is now a longer fight than the last, late-game gear costs about a third less, and Midnight robots get tougher world by world, all the way to Lord Snooze (`tests/balance.test.ts`).
- **Kinder to older iPads:** robots, bosses and scenery load one level at a time, so the game starts with a third of the pictures in memory (`src/systems/worldArt.ts`).
- **A much smaller download:** 36 MB instead of 90 MB. The build turns the big backgrounds into WebP (`src/systems/shippedArt.ts`).
- **Save codes** for a pilot who has done everything are less than half as long, and fit on the Restore screen.
- **Real art for the Lantern Ark, the Snooze, the Dark Drawer, Bear and the races:** 179 pictures, with three for the ending and one for the true ending. While a story picture is up, the speakers shrink to little badges so nobody stands in front of it.
- **Easier on the eyes:** a boss never flashes more than three times a second, however fast your cannon is, and the droid's speech bubble turns to glass when your ship flies under it (`src/systems/seeThrough.ts`).
- **Spark Runs, a race mode:** no shooting, just zooming (the **Races** button on the galaxy map). 7 courses, one for each world once you've cleared its first level. Every lantern gate lights a lamp, and more lamps mean more speed. Gold gates are tiny and count double. Mind the Conebots! Every ship is exactly as fast as the next.
- **Ghosts:** race Vega Vroom's ghost, your own best race, or a friend's. A **ghost code** is your whole race in about 20 letters: read it out, and somebody can race you on their iPad, any time. Beat Vega for the gold cup.
- **Race together:** up to four friends, live, from the co-op lobby (**Race!**).
- **Co-op 2.0:** press Spark at the same moment as a friend for a **Mega Burst**, wake up a friend who was knocked out by flying to their bubble, and send **stickers** (Nice! Help! HONK!) with the smiley button.
- **Midnight mode:** after the credits, the sun doesn't come up. Flip the switch on the galaxy map and fly every world again, with grumpy gold robots and 2.5 times the scrap (`src/systems/supernova.ts`: its old name).
- **The Snooze, the very last chapter:** beat the Lantern Ark at Midnight to find the sun, fast asleep. 3 levels in the biggest bed in the galaxy, where the wind is yawns. Boss: Lord Snooze, the alarm clock who won't get up. Then comes the true ending.
- **Three more ships:** the **Midnight Raven** (Tiptoe: nothing can touch her), the **Dawnbreaker** (Sunup: robot bullets turn into scrap; a present for waking up the sun), and the **Rift Runner Classic**, a keepsake for pilots who beat Emperor Null in game 1.
- **Midnight gear:** the **Alarm Clock** cannon (BRRRING!), the **Big Duvet** and the **Midnight Oil**.
- **Endless** opens after the true ending, and the galaxy map is laid out in neat rows.
- **The Dark Drawer, a hidden world:** find five secrets, anywhere, and it opens. 3 levels at the back of a drawer. Somebody keeps opening it: light pours in, and everything slides sideways. Boss: the Dust Bunny, who does not want to be hoovered.
- **Bear, a sixth Wingmate:** he was in the drawer all along. His hugs top up your shield.
- **The Lantern Ark, the finale:** Countess Candela's house-ship, where nothing matches and everything is loved. 5 levels, one of them a secret (the Magpies' tea party). The story ends here, and then the new credits roll.
- **CLAP CLAP!** (`src/systems/blackout.ts`): the Countess claps the lights off. Light a lantern to clap them back on.
- **The Night Run** (`src/systems/nightRun.ts`): your lamp slowly runs down, and every lantern you light fills it up. Bring lots of light home for more scrap.
- **The Old Gang** (`src/systems/bossRush.ts`): all six big bosses, rebuilt and back for a rematch, one after the other.
- **The last fight ends gently:** nobody shoots Dot. You light her four lamps.
- **Sunbeam** (a legendary cannon that grows with your Streak), **Comet Tail**, the **Jar Bot**, **Chandelier Dome**, **Fairy Lights** and **Grand Piano Plating**.
- **Night-Light Logs** 13 to 16. That's all of Dot's diary.
- **Geode Mines:** a dark, sparkly mine full of lost things. 5 levels, one of them a secret (it's all socks). Boss: the Big Digger, a giant mole who can't find his glasses.
- **Crystal pillars** (`src/systems/pillars.ts`): nothing can shoot through them, not even robots. Hide behind one, or Zip Dash right through it.
- **The Mine Cart:** a trail at three times the speed, with no brakes. Steer for the gaps! The 3:15, a very late train, is at the end of it.
- **Vortex Vac** (sucks robots into a heap, `src/systems/vortex.ts`), **Crystal Chucker** (shatters), **Mole Drill** and the **Crystal Heart** core.
- **Cloudtop Isles:** floating islands whose lighthouses have all gone dark. 5 levels, one of them a secret. Boss: Baron Weathervane, who is NOT a chicken.
- **Wind** (`src/systems/wind.ts`): streaks and arrows warn you, then the gust pushes ships, robot bullets and your own shots sideways.
- **Special Delivery, a chase** (`src/systems/chase.ts`): Postmaster Pelican flies past three times with the mail. You can't scrap him yet, but every hit makes the last fight shorter.
- **Lighthouse Beam** (swings from side to side), **Thunder Whistle** (lightning that hops a long way) and the **Kite Bot**.
- **Carnival Comet:** a funfair on a comet, run by Razzle Dazzle, a jack-in-the-box with stage fright. 5 levels, one of them a secret.
- **Bumper cars** (`src/systems/bumpers.ts`): they don't hurt much, they go BOING. Shoot one and it rolls away and bowls the other robots over.
- **The Star Parade** (`src/systems/escort.ts`): Twinkle, the littlest star, flies with you. Robots dim her light. She never gets hurt: she just has a nap. The brighter she gets home, the more scrap.
- **Pinball Launcher** (balls bounce off the walls), **Disco Blaster** (shots split in two) and **Mine Layer** (shots that stop and wait, `src/systems/mines.ts`).
- **Night-Light Logs** 7 to 12. Now we know who Dot is!

**From preview 4 (Chapters 1 to 3):**
- **Three whole worlds at night:** **Rustfall by Night** (Clawdius, a claw machine that walks), **Glowshroom Bog** (moths that chase lights, and King Croak) and **Ember Forge** (lava vents that hurt robots too, and Old Smelty). 15 levels, with a fork in every trail: pick a path, and come back for the other one.
- **Lost Stars:** Countess Candela keeps the stars in jars. Every trail level has one: scrap the Star Catcher, or beat the boss.
- **The Spark Station** (`src/data/station.ts`): a dollhouse in space with ten dark rooms. Every few stars light up another one, and each room does something (tap them!).
- **Weak spots:** a little icon shows which robots hate fire, frost or zaps. The **Snowball Cannon** and **Ember Spitter** are made for it.
- **Plating** (the Workshop's Ship tab): tougher armor for every ship you own, so your favorite never gets left behind.
- **Weapon evolution** (`src/data/evolutions.ts`): get a Nose Cannon to power 11 *and* scrap 300 robots with it, and a gold EVOLVE! button shows in the Hangar. It gets a new name, a new look, 25% more damage and one more trick. All 18 have one: the Popcorn Popper becomes the Kettle Corn Cannon, and every pop pops again.
- **Mastered ships:** scrap 500 robots with one ship and it goes golden for good (a fifth ship look).
- **The Sticker Book** (the Spark Station's Trophy Room): worlds, bosses, paints, evolved cannons, mastered ships and buddies, all on pages. Ones you don't have yet are dark shapes with how close you are.
- **Dot's Night-Light Logs** 1 to 6, hidden in the levels.

**New in preview 3 (the Workshop):** tap **Workshop** in the Hangar, left of the Hull.
- **Six more ships, so all eight have a move** (`src/data/shipMoves.ts`): **Magnetail** (Scrap Magnet), **Twin Comet** (Split), **Blinkfox** (Blink), **Hive Hauler** (Launch Bay), **Lantern Moth** (Flare) and **Rumble Rhino** (Bonk).
- **Build your own ship** (`src/systems/workshop.ts`): the body brings the move, and the **wings** and **engine** can come from any ship you own. Wings share the armor, the engine is most of the speed and brings its own trail. Mixed ships get silly names, like *Zipback*. Swaps are free.
- **Seven gizmos** (`src/data/gizmos.ts`): Bouncer, Pokey Tip, Wishbone Chip, Nosy Chip, Big Button, Brr Box and Static Sock. Two plug into the Nose Cannon and two into the Tail Gun. They change how shots fly, and make the gun a bit hungrier.
- **Five Spark Bursts** (`src/data/bursts.ts`): Nova, Time Freeze, Mega Beam, Magnet Storm and Lantern Dome. Earn one by clearing a level, then pick which one the SPARK button does.
- **Five Wingmates** (`src/data/wingmates.ts`): Glow-Bug, Mini Magpie, Cloud Puff, Owlet and Static Jr. One flies with you, and every level you clear together helps them grow, up to level 5.
- **Save codes version 5** keep all of it. Older codes still work.

**From preview 2 (the feel test):**
- **Party Crashers**, the first night level: robots switched off the Freedom Day party. Your ship has a **headlight**, and 9 **Party Lanterns** light up when you shoot them (light all 9 for 75 scrap). Robots' eyes, your shots, pickups and robot bullets always glow, so the dark never hides danger (`src/systems/light.ts`).
- **Two new free ships, each with a move** (`src/data/shipMoves.ts`): the **Zipwing** (new pilots start in it) dashes sideways straight through bullets, and the **Shellback** opens a bubble that eats bullets in front for 2 seconds.
- **Three new cannons:** **Lightning Fork** (zaps hop from robot to robot), **Boomerang Blades** (they fly back to you and hit twice) and **Popcorn Popper** (kernels pop into little shots).
- **The Streak meter** (top left): it fills while nothing hits you. While it's full, scrap pays a quarter extra.
- **Magpie Bots:** they steal the scrap you leave lying around. Scrap one before it flies off and you get everything back, plus a bonus.

**From preview 1:**
- **A new title:** the logo wears a gold **2** badge, and the app icon has one too, so the two games look different side by side on the iPad. The Home Screen name is **Spark 2**.
- **The opening, *Freedom Day*:** the party, the first star switching off, and the party crashers. (Preview 1 flew over Spark Runners 1's Rustfall after that. Preview 4 replaced it with Rustfall by Night.)
- **Its own saves:** Spark Runners 2 saves under new names (`spark-runners-2.save`), so Spark Runners 1's pilots on the same iPad stay safe. Its save codes are different too: a Spark Runners 1 code can never load the wrong parts.
- **Keepsakes for Spark Runners 1 pilots** (looks only, `src/systems/keepsakes.ts`): **Veteran Teal** paint for anyone who cleared a level in game 1, and shimmering **Null Buster** paint and the **Rift Runner Classic** ship for beating Emperor Null. They arrive two ways:
  - on the same iPad and browser, the Hangar finds game 1's save by itself (it only reads it) and the droid announces the gift;
  - or type a **Spark Runners 1 save code** into **Restore** (Grown-ups area): the pilot comes over with the same name, picture and Cadet/Ace, a fresh ship and scrap, and their keepsakes. This is the way for games added to the Home Screen, which can't see each other's saves.
- **Everything else from Spark Runners 1's engine:** the Hangar and garage, Paint Shop, earned paints and stickers (goals sized to Rustfall for now), Star levels, power-ups, boss moves and weak points, two pilots, play time, online co-op (Spark Runners 2 iPads only: a game 1 iPad can't join a game 2 room), Fast and Steady graphics.
- **Not switched on yet:** the world leaderboard, with a board for Endless and one for each race. It works on this computer, but its server (`leaderboard/`, see its README) isn't deployed, so the published game hides it.

## Supported devices

- **iPad, standing up (portrait).** This is what the game is made for. Every iPad size works; iPads that aren't exactly 3:4 get a thin border.
- **iPhones and other phones, standing up.** The playfield is exactly the same as on an iPad (so co-op between a phone and an iPad is fair). The phone's extra height goes to things around it:
  - in a level, the progress bar sits in a band above the field, and a **drag pad** ("Drag here to fly") sits between the field and the cockpit, so your thumb doesn't cover the robots;
  - menus spread out to fill the screen, with titles and buttons kept clear of the notch and the home bar;
  - small words get bigger and buttons get bigger touch areas, so everything is readable and easy to tap.
- **Phone turned sideways:** the game shows **"Turn me back!"** and pauses a level until it's standing up again.
- **A computer browser** works too (arrow keys or WASD), in any window shape.

While developing, add `?safe=47,34` to the address to pretend the screen has a notch (47 points) and a home bar (34 points), for example `http://localhost:5173/?safe=47,34`. Phone sizes to try in the browser's device mode: 390 × 844, 430 × 932 and 375 × 667.

## For grown-ups: save codes

**Want to skip ahead?** [design/progress-codes.md](design/progress-codes.md) has a code for every world, Midnight, the true ending and 100%.

Hold the **Spark Runners 2 logo** on the title screen for 3 seconds, then answer the grown-up question (a sum like "23 × 4" on a number pad; a wrong answer gets a new one), to open the **Grown-ups** area. For each pilot it shows:

- a **save code** like `8B8J-0Q5S-G000-0000-0010-00C0-4268-C3`. Write it down (or tap **Copy code**). If Safari clears the game, or you get a new iPad, tap **Restore** and type it in to get the pilot back with their scrap, ship parts, paint and stickers, cleared levels, secrets, Lost Stars and Night-Light Logs. A typo is caught, so a wrong code never loads the wrong pilot. Codes written down before (from the M4 version) still work.
- **Make Ace / Make Cadet** to change difficulty, and **Delete** (tap twice).

The code changes as the pilot plays, so copy a fresh one now and then. It gets a little longer as the game grows.

**Spark Runners 2 codes** use the same layout as game 1's version 4 codes, but their checksum starts from a different number, so a code always says which game made it. A game 1 code typed into Restore brings the pilot over with their keepsakes (above) instead of loading game 1's parts.

Codes keep the pilot's name and picture, Cadet or Ace, scrap, the ship and garage with each gun's power level, cleared levels, secrets, Lost Stars, Night-Light Logs, plating, paint and stickers (bought, earned and keepsakes), Star levels, and the Workshop (Spark Burst, wings, engine, gizmos, buddies and how much they've grown), evolved Nose Cannons and mastered ships. A pilot with nothing special in the garage and no Star levels only adds a bit or two. The counts behind earned paints and stickers (robots, scrap, close calls...) aren't in codes, so a restored pilot's counts start from what their earned paints and stickers prove, and nothing earned is lost. The restore screen takes up to 160 letters.

## For grown-ups: play time

In the Grown-ups area, tap **Play time**:

- **Stretch reminder** (Off, 20, 30, 45 or 60 minutes; 30 to start with). After that much play, the droid suggests a stretch at the next natural stop: the end of a level, or the pause menu. Never in the middle of a level. **Keep going** appears after 10 seconds.
- **Daily limit**, for each pilot (Off, 30, 45, 60, 90 or 120 minutes; off to start with). The screen also shows the minutes played today.
  - With 5 minutes left, the droid says so during a level. When time runs out, the droid says "Time's up after this level", and the pilot **always finishes the level they're in** (trying again from a checkpoint, or Start over, count as the same level).
  - After that level, "That's all for today!" sends them to the Hangar instead of a new level. Starting a level from the map shows the same card.
  - **+15 min today** adds 15 minutes for today. The card has a small **Grown-up: +15 min** button too, behind the grown-up question.
  - A new day starts at midnight on the iPad's clock.
- **Playing together:** co-op pilots finish the mission together. A host whose time is up can't launch a new mission. A guest whose time is up tells the host's iPad "not ready", so no new mission launches for them, and their **Hangar** button leaves the co-op game.

Only real play counts: levels, the Hangar, the maps, story scenes and the co-op lobby, while the game is on screen. The title screen, the grown-ups area and the pause menu don't count, and nor does time with the game in the background. Play time is kept on this iPad, not in save codes.

It's a gentle house rule, not a lock. **For a hard lock, use Screen Time in the iPad's Settings.**

## Play together (online co-op)

Up to four pilots, each on their own iPad, one mission. Every iPad needs the internet; they don't need the same Wi-Fi.

1. On the Missions map, everyone taps **Together**.
2. One taps **Host a game** and reads out the 4-letter code. The others (up to three) tap **Join a game** and type it. The lobby shows each pilot's picture, name, ship, and whether they're ready.
3. The host picks any level they have open and taps **Launch together!** Everyone waiting in the lobby goes; anyone still in the Hangar catches the next mission.

You fight the same robots; each pilot keeps their own scrap. Each ship has a name tag in its pilot's color, and small bars in the top-left corner show how your co-pilots are doing. With more pilots the robots get tougher: armor ×1.4 for two pilots, ×1.8 for three, ×2.2 for four (on top of the world's toughness and Cadet or Ace). If anyone is a Cadet, the robots go easy (Cadet). A ship that goes down falls asleep in a bubble: a friend who flies to it wakes it up straight away, and if nobody can, it reboots by itself in 8 seconds. Only when every ship is down at once does everyone go back to the last checkpoint. Press Spark within 2 seconds of a friend and both bursts join up into a **Mega Burst**. The smiley button sends a sticker (there's no typing anywhere). Anyone can pause, and that pauses everyone; the game goes on once nobody is pausing. If a guest leaves, everyone else keeps flying. If the host leaves, everyone keeps their scrap and finishes the level alone.

**Racing together:** the host taps **Race!** in the lobby instead of *Pick a mission*, and picks a course. Everybody races at once, and nobody can bump anybody. At the end each iPad sends its whole race to the others, so they all work out exactly the same times.

Only someone with your code can join, and a room holds four players (a fifth is told the game is full). Both games must be the same version: an older one is asked to tap **Update game** first. The games meet through a small relay server (`relay/`, on Cloudflare's free plan); it passes messages along and keeps nothing.

Testing on one computer: open tabs at `http://localhost:5173/?link=local` and they pass messages to each other, no relay needed (`src/net/localLink.ts`). Tabs share one save (two pilot slots), so for four different pilots use the local relay instead: run `npx wrangler dev` in `relay/`, then open the game in four browsers or private windows, which each keep their own save.

## Test on the iPad (same Wi-Fi)

1. Run `npm run dev`.
2. In a second terminal, run `npm run ipad` and scan the QR code with the iPad camera.

This is good for testing gameplay. It can't install to the home screen or work offline, because iPad Safari only allows that over HTTPS. Use the GitHub Pages link for those.

## If the game is slow or freezes

Older iPads can struggle. Try these, in order:

1. On the title screen, tap **Settings** and pick **Fast** and **Steady (30)**, then **Save and restart**. Fast draws the screen at half the detail and skips the weather and light effects. If a level keeps lagging, the droid suggests this too.
2. Play the GitHub Pages version (or `npm run build` then `npm run preview -- --host`, port 4173) instead of `npm run dev`. The dev server is heavier, and only the build shrinks the art to the size the game needs.

**How the game saves memory** (iPhones close a web page that uses too much, with "A problem repeatedly occurred"):
- The build shrinks every picture to twice its on-screen size. About 80 MB of pictures load at the start; `npm run build` warns if that goes over 120 MB.
- The big full-screen pictures (level grounds, the title, story pictures) load one screen at a time, and are let go when you leave. Each screen asks for its own in `preload()` with `loadBigArt()` (`src/game/art.ts`).
- Scrolling backgrounds move plain copies of one picture (`src/game/ScrollingLayer.ts`) instead of Phaser's TileSprite, which makes a big extra copy of each layer.

## Install on the iPad (GitHub Pages)

Every push to `main` builds the game and publishes it with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

One-time setup:
1. Create a GitHub repo and push this folder to it.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The game then appears at `https://<your-user>.github.io/<repo-name>/` (for this repo, https://ampvt-dev.github.io/spark-runners-2/).

To install it, open that link in Safari on the iPad, tap **Share**, then **Add to Home Screen**. When a new version is out, the title screen shows an **Update game** button. The game looks for one each time it comes back on screen (at most once a minute, and every 10 minutes while it's open), and the button pops up the moment the download finishes (`src/systems/updateCheck.ts`).

## Adding art from the designer

1. Drop the files into `art-inbox/`, named exactly as in ASSETS.md (for example `enemy-rustfall-drone.png`).
2. Run `npm run prep-art`.

The script:
- checks that transparent files really are transparent;
- fixes the padding without moving the picture's center;
- resizes each file to spec and copies it into `public/assets/`;
- updates the ✅ marks in ASSETS.md.

Files already at the right size can go straight into `public/assets/` instead. Anything that's still missing shows up as a placeholder shape, so the game always runs.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Runs the game locally (also reachable over Wi-Fi) |
| `npm run ipad` | Shows the Wi-Fi address and a QR code for the iPad |
| `npm test` | Runs the unit tests |
| `npm run build` | Builds the installable version into `dist/`, with lighter copies of the art (`scripts/lean-art.ts`) |
| `npm run assets` | Rewrites ASSETS.md from `src/data/assets.ts` |
| `npm run prep-art` | Processes new art in `art-inbox/` |

## Where things live

| Folder | What's in it |
|---|---|
| `src/data/` | All game content: hulls, weapons, cores, songs, **paint and stickers** (`cosmetics.ts`), **Night-Light Logs** (`nightLogs.ts`), the Spark Station (`station.ts`), one folder per world (`worlds/`), the droid and mentor names (`names.ts`), the asset list. Safe to edit! |
| `src/data/worlds/` | **One folder per world** (`rustfall/` is the one to copy for a new world): its levels, robots, bosses, story chapter, scenery, songs, art list and code-drawn looks. `worlds/index.ts` puts them together in play order |
| `src/config/` | Tuning numbers (speeds, spawn rates), screen settings, and the relay's address (`net.ts`) |
| `src/net/` | How two iPads talk: through the relay (`relayLink.ts`), between two browser tabs for testing (`localLink.ts`, add `?link=local` to the address), or a fake one for tests |
| `src/game/race/` | Inside a race: the track, the other racers and ghosts, and the race dashboard. The rules are in `src/systems/race.ts`, ghost codes in `src/systems/raceCode.ts`, and the courses are drawn with letters in `src/data/races.ts` |
| `src/game/coop/` | Co-op inside a level: the partner's ship, sharing robots and hits, and the messages the two games send |
| `leaderboard/` | The world leaderboard server (another Cloudflare Worker), not deployed yet. Game 1 has its own |
| `relay/` | The co-op relay server (a Cloudflare Worker). Its own README says how to deploy and test it |
| `src/systems/` | Pure game rules with no Phaser, covered by the tests: saving, **save codes** (`saveCode.ts`), **secrets** (`secrets.ts`), the band's instruments (`instruments.ts`, all made from math) and the arranger who turns a written song into a performance (`arranger.ts`), energy, scrap, the shop, unlocks, ship looks, paint and stickers (`cosmetics.ts`, `paintMask.ts`), graphics settings, **play time** (`playTime.ts`: break reminders, daily limits, the grown-up question), story rules, music notes, formations, paths, the level timeline |
| `src/game/` | Things that live in the game world: the ship (`ShipModel.ts`), robots, bosses, bullets, effects, scenery layers and lights, the band that plays the music (`band.ts`), and the code-drawn placeholder art |
| `src/scenes/` | One file per screen: title, pilots, hangar, missions, story, level, pause, settings, the galaxy map (`GalaxyScene.ts`), the co-op lobby (`CoopScene.ts`), the race board and a race (`RacesScene.ts`, `RaceScene.ts`), Dot's logs (`NightLogsScene.ts`), the Spark Station (`StationScene.ts`), the Sticker Book (`StickerBookScene.ts`), the Workshop (`Workshop.ts`), the Paint Shop (`PaintShop.ts`), the grown-ups area (`ParentsScene.ts`), its code keyboard (`SaveCodeScene.ts`) and play time (`PlayTimeScene.ts`)... |
| `src/ui/` | The cockpit dashboard, droid tips, buttons and text |
| `public/assets/` | The designer's art and sounds |
| `design/` | Design reviews and feedback for the designer, plus notes on each world (`design/notes/`) |
