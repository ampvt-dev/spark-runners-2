/**
 * LEVEL: where the flying and shooting happens.
 *
 * The level's timeline (src/data/levels/) sends formation waves at set
 * times, with random flyers in between. Robots drop scrap and power-ups.
 * Ground targets (scrap heaps, gun turrets, little bases) scroll in with the
 * ground at their own times too (src/systems/groundTargets.ts).
 * Pass a checkpoint and you'll restart there if your ship goes down.
 * In a boss level, the boss arrives when the waves are done, and beating
 * it ends the level.
 *
 * CO-OP: with up to three co-pilots (src/game/coop/), every iPad runs this
 * same level. The co-pilots' ships fly here too, hits are shared, a downed
 * ship reboots after a few seconds, and only when every ship is down does
 * everyone go back to the checkpoint. The host picks loose flyers and boss
 * helpers and sends them. Robots get tougher with more pilots (crewToughness).
 *
 * Every way of hurting a robot (bullets, missile blasts, saw bites, crashes,
 * Spark Bursts) goes through hitRobot() and hitBoss(), which also tell the
 * co-pilot's iPad.
 *
 * SUPERNOVA (src/systems/supernova.ts): with the galaxy map's gold switch on,
 * robots are tougher and pay more (difficultyFor), formation leaders are gold
 * elites, bosses get an extra phase, some waves come twice (elites.ts), and
 * levels, secrets, chips and checkpoints go in the pilot's Midnight progress.
 * Lord Snooze's Spark shield and its helpers are in updateSparkShield().
 *
 * RARE POWER-UPS (src/systems/boosts.ts): each level's carrier robots glow and
 * wear a badge (makeCarrier), and drop Full Blast, Shimmer Shell or Zoom Juice
 * (scrapRobot). Grabbing one only changes our own ship (grabBoost); in co-op
 * the co-pilot's iPad is told, just so it can draw our ship right.
 *
 * ENDLESS (src/game/endless/EndlessRun.ts): with levelId 'endless', the waves
 * are made up as you fly, robots toughen with heat, each world's guard warps
 * you on to the next world, and being knocked out ends the run with a score.
 * The lines for it each say "Endless".
 *
 * STAR LEVELS (src/systems/stars.ts): a beaten level replayed at Star 1–3 has
 * robots 2, 3 or 5 times as strong (armor and hit damage), shooting more
 * often, more flyers, and more scrap. withStars folds that into this.diff and
 * this.worldDiff, so everything below just works.
 * Flying alone only: in co-op it's always 0 stars.
 *
 * NIGHT LEVELS (src/systems/light.ts): the scenery has a `night`, so a dark
 * layer lies over the ground and robots (src/game/NightLayer.ts). Lanterns on
 * the ground light up when you shoot them (lightLantern).
 *
 * SHIP MOVES (src/systems/shipMoves.ts): the round button next to Spark
 * (useMove). Robot bullets fly through a Zip Dash, and a Bubble Guard eats them.
 *
 * EACH WORLD'S TRICK is in its own file: lava vents, bumper cars, wind (blow),
 * the pelican chase (updateChase), and crystal pillars and mine carts (updatePillars).
 *
 * THE STREAK METER (src/systems/streak.ts) fills while nothing hits you. While
 * it's full, scrap pays extra (gotScrap). MAGPIE BOTS steal loose scrap
 * (src/game/Magpies.ts).
 *
 * WORLD THREAT (src/systems/toughness.ts): each world's robots hit harder
 * (worldDiff.punch), shoot more often, and fly faster than the last world's.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupLevelCamera } from '../config/display';
import * as T from '../config/tuning';
import { type Difficulty, type DifficultyId } from '../data/difficulty';
import { getBoss, getEnemy, getHull, getLevel, getScenery, getTailGun, getWingbot } from '../data/registry';
import type { BossAttack, Level, PickupKind, Wave } from '../data/types';
import { presentFor } from '../systems/holiday';
import { addArt, displaySize, loadBigArt, tex } from '../game/art';
import { playSound } from '../game/audio';
import { Effects } from '../game/fx';
import { music } from '../game/music';
import { SceneryLayers } from '../game/SceneryLayers';
import { SecretSpots } from '../game/SecretSpots';
import { activeProfile, commit, shipLookOf } from '../game/session';
import { PLAY_TIME_NEARLY_UP, PLAY_TIME_UP, nearlyUpNow, timeIsUpNow } from '../game/playClock';
import { CoopLevel, type CutOff, type Tick } from '../game/coop/CoopLevel';
import { coop } from '../game/coop/coopSession';
import type { CoopMsg } from '../game/coop/protocol';
import { Crew } from '../game/coop/Crew';
import { Emotes } from '../game/coop/Emotes';
import { SleepyBubbles } from '../game/coop/SleepyBubbles';
import type { RemoteShip } from '../game/coop/RemoteShip';
import { shipPartsFor } from '../game/shipParts';
import { BossRobot } from '../game/objects/Boss';
import { BossFight } from '../game/BossFight';
import { Bullet, BulletPool } from '../game/objects/Bullet';
import { Pickup, PickupPool } from '../game/objects/Pickup';
import { Player } from '../game/objects/Player';
import { Robot, WaveGroup, setGroundTint } from '../game/objects/Robot';
import { SCRAP_BIG, SCRAP_SMALL, scrapAfterFail, scrapPickups } from '../systems/economy';
import { formationSlots, mirrorX } from '../systems/formations';
import { LagMeter, isLightest } from '../systems/graphics';
import { TeamBurst, WAKE_SPARK, bubbleSpot, megaBossDamage, megaDamage } from '../systems/teamwork';
import { HOST_SEAT, PauseVotes, REBOOT_SAFE_SECS, REBOOT_SECS, allDown, bossFixFromTick, closestShip, crewLine, flyerRobotId, outOfStep, seatColor, startOffset, summonRobotId, waveRobotId, withCrewToughness } from '../systems/coop';
import { clueText, newlyFoundSecrets, secretNews } from '../systems/secrets';
import { blastHits } from '../systems/missiles';
import { bladeTouches, type Blade } from '../systems/saw';
import { splitCenter, splitPieces, splitRobotId } from '../systems/split';
import { NIGHT_LOGS, logsInLevel, type NightLog } from '../data/nightLogs';
import { circlesOverlap, dragTarget, type Bounds, type Point } from '../systems/motion';
import { FIRST_LEVEL, type Profile } from '../systems/save';
import { PLAY_TIME_LINES } from '../systems/playTime';
import { LevelTimeline } from '../systems/timeline';
import type { LevelLayout } from '../systems/hudLayout';
import { DroidTips, PART_TIPS, TIPS } from '../ui/DroidTips';
import { Hud } from '../ui/Hud';
import { SIDEWAYS } from '../ui/screenWatch';
import { Loudspeaker } from '../ui/Loudspeaker';
import { LevelClock } from '../ui/LevelClock';
import { WORLDS } from '../data/worlds';
import { addText } from '../ui/widgets';
import { fireRing } from '../game/attacks';
import { difficultyFor, isPlaying, progressOf } from '../systems/supernova';
import { Blackouts, CLAP_BONUS, FADE_SECS } from '../systems/blackout';
import { NightLamp } from '../systems/nightRun';
import { LampMeter } from '../ui/LampMeter';
import { bossFor, eliteOf, isEliteFlyer, isEliteSlot, levelFor } from '../systems/elites';
import { SparkShieldHelper } from '../systems/sparkShield';
import { MENTOR_NAME } from '../data/names';
import { setGroundScroll } from '../game/objects/Robot';
import { GroundPlan, canBeHit, type GroundArrival } from '../systems/groundTargets';
import { threatFor, toughnessFor, withThreat } from '../systems/toughness';
import type { BoostKind } from '../data/types';
import { BOOSTS } from '../data/boosts';
import { toHex } from '../data/palette';
import { boostDrop, carrierBoost, isCarrierSlot } from '../systems/boosts';
import { BoostBars } from '../ui/BoostBars';
import { BOOST_TIPS } from '../ui/DroidTips';
import { EndlessRun } from '../game/endless/EndlessRun';
import { ENDLESS_LEVEL_ID } from '../systems/endless';
import { worldArtFor } from '../systems/worldArt';
import { starsToPlay, withStars } from '../systems/stars';
import { SPARK_PER_CLOSE_CALL, cheerFor, closeCallStep } from '../systems/closeCalls';
import { novaBossDamage, novaDamage } from '../systems/bursts';
import { getBurst } from '../data/bursts';
import { SparkBursts } from '../game/SparkBursts';
import { Buddies } from '../game/WingmateBuddy';
import { findWingmate } from '../data/wingmates';
import { activeMateLevel } from '../systems/wingmates';
import { noseOf } from '../systems/evolution';
import { countRun } from '../systems/milestones';
import { SHIP_MOVES } from '../data/shipMoves';
import { GROUND_TARGETS } from '../data/worlds';
import { GlowBugs } from '../game/GlowBugs';
import { LavaVents } from '../game/LavaVents';
import { CrystalPillars } from '../game/CrystalPillars';
import { MineCart } from '../game/MineCart';
import { Moths } from '../game/Moths';
import { Bumpers } from '../game/Bumpers';
import { Twinkle } from '../game/Twinkle';
import { Wind } from '../game/Wind';
import { BUMP } from '../systems/bumpers';
import { Chase, runawayId, visitsFrom } from '../systems/chase';
import { VENT_HURTS } from '../systems/vents';
import { PILLAR, groundHurry } from '../systems/pillars';
import { CALM, WIND, windAt, type WindNow } from '../systems/wind';
import { type MothLight } from '../systems/moths';
import { burnStep, elementMult, ignite, type Burning } from '../systems/elements';
import { STAR_CATCHER, starCatcherId, starCatcherVisits, starHolder, starsHome } from '../systems/lostStars';
import { Magpies } from '../game/Magpies';
import { NightLayer } from '../game/NightLayer';
import { NoseTricks } from '../game/NoseTricks';
import { countLanterns } from '../systems/light';
import { kernelDamage } from '../systems/popcorn';
import { makeGlowTexture } from '../game/fxTextures';
import { BONK_RADIUS, SUNUP_SCRAP, bonkTouches, dizzySecs, guardEats } from '../systems/shipMoves';
import { StreakMeter } from '../systems/streak';
import { MOVE_TIPS } from '../ui/DroidTips';

/** The droid explains the ship's heart the first time a robot bullet comes this close. */
const HEART_TIP_DIST = 170;

/** What carries over when you retry from a checkpoint. */
export interface RunCarry {
  collected: number; // scrap picked up so far
  scrapped: number; // robots destroyed
  seen: number; // robots that showed up
  armorLost: boolean;
  hits: number; // hits that landed (shield or armor): 0 at the end is "Untouchable!"
  closeCalls: number; // robot bullets that whooshed past without touching (src/systems/closeCalls.ts)
  streak: number; // extra scrap grabbed with a full Streak meter (src/systems/streak.ts)
  lanterns: string[]; // the names of the lanterns lit so far (a checkpoint retry can't count one twice)
  wiped: number; // formations wiped out
  chased?: Record<string, number>; // how worn out the runaway got on each visit (a chase level)
  tagged: string[]; // clues for secrets: tags of special robots scrapped, keys grabbed, walls flown through; checkpoint retries keep them
  found: string[]; // lines about secrets found on this go, for the results screen
  starFree?: boolean; // this level's Lost Star is out of its jar (src/systems/lostStars.ts)
  presents?: number; // December: presents opened (src/systems/holiday.ts)
}

/** How to start a level: from the beginning, or from a checkpoint. */
export interface LevelStart {
  levelId?: string;
  startAt?: number;
  carry?: RunCarry;
  coop?: { world: DifficultyId; crew: number[] }; // playing with co-pilots; `world` is how tough the robots are, `crew` the seats flying
  stars?: number; // a Star level (1–3) picked in Missions; ignored in co-op (src/systems/stars.ts)
}

/** Handed to the results screen. */
export interface RunReport extends RunCarry {
  levelId: string;
  secs: number;
  partner?: string; // the co-pilots' names, in co-op ("Ann, Bo and Cy")
  stars?: number; // the Star level just cleared (0 = a normal go)
  lanternsInLevel?: number; // how many lanterns the level has (0 = not a night level)
  hasStar?: boolean; // the level has a Lost Star to free
}

const freshRun = (): RunCarry => ({ collected: 0, scrapped: 0, seen: 0, armorLost: false, hits: 0, closeCalls: 0, streak: 0, lanterns: [], wiped: 0, tagged: [], found: [] });

/** The lag tip is only shown once each time the game is opened. */
let lagTipShown = false;

export class LevelScene extends Phaser.Scene {
  levelId = FIRST_LEVEL;
  stars = 0; // a Star level (src/systems/stars.ts); "Start over" and "Try again" keep it
  private level!: Level;
  private profile!: Profile;
  private diff!: Difficulty; // your own: scrap, shield, magnet...
  private wasStalled = false; // was the Power Core stalled last frame?
  private worldDiff!: Difficulty; // the robots' toughness (in co-op, the gentler pilot's)
  private timeline!: LevelTimeline;
  private run!: RunCarry;
  private startedAt = 0;
  private logsLeft: NightLog[] = []; // Night-Light Logs still to float in on this go
  private supernova = false; // playing in Midnight mode (see the top of this file)
  private shieldHelp: SparkShieldHelper | null = null; // while a boss's Spark shield is up
  private groundPlan!: GroundPlan; // scrap heaps, gun turrets and little bases on the ground
  private endless: EndlessRun | null = null; // an Endless run (src/game/endless/EndlessRun.ts), or null in a normal level

  private scenery!: Pick<SceneryLayers, 'update'>; // (Endless swaps backgrounds: src/game/endless/EndlessScenery.ts)
  private player!: Player;
  private playerBullets!: BulletPool;
  private rockets!: BulletPool;
  private enemyBullets!: BulletPool;
  private robots!: Phaser.GameObjects.Group;
  private boss: BossRobot | null = null;
  private bossFight: BossFight | null = null; // the boss's parts and signature moves (src/game/BossFight.ts)
  private pickups!: PickupPool;
  private fx!: Effects;
  private hud!: Hud;
  private tips!: DroidTips;
  private speaker!: Loudspeaker; // the market loudspeaker and shop-robots' sales pitches (Neon Bazaar)
  private spots!: SecretSpots; // spark keys and cracked walls (secrets that aren't robots)
  private night: NightLayer | null = null; // the dark, in a night level
  private magpies!: Magpies; // scrap thieves
  private moths = new Moths(); // robots that fly at lights
  private bugs!: GlowBugs; // glow-bugs you've let out of jars
  private wind: Wind | null = null; // gusts that push everything sideways (Cloudtop)
  private chase: Chase | null = null; // how worn out the runaway is (Special Delivery)
  private chaseVisits: number[] = []; // when it still has to fly past
  private vents!: LavaVents; // cracks in the ground that spurt lava
  private pillars!: CrystalPillars; // crystals that nothing can shoot through (Geode Mines)
  private cart: MineCart | null = null; // we're riding one!
  private bumpers!: Bumpers; // bumper cars that are rolling away
  private blackouts = new Blackouts(); // the Countess claps, and the lights go off (the Lantern Ark)
  private lamp: NightLamp | null = null; // how much light we have left, in a Night Run
  private lampMeter: LampMeter | null = null;
  private twinkle: Twinkle | null = null; // the little star to look after, in an escort level
  private starVisits: number[] = []; // when the Star Catcher still has to fly in
  private bossFire: Burning | null = null; // the boss is burning (a fire gun)
  private tricks!: NoseTricks; // lightning that hops, and popcorn that pops
  private streak = new StreakMeter();
  private lanternsInLevel = 0;
  private bonked = new Set<object>(); // what this Bonk has already knocked over
  private buddies!: Buddies; // wingmates: ours, and our friends'
  private bursts!: SparkBursts; // Spark Bursts that take a while: Time Freeze, Mega Beam...
  private clock: LevelClock | null = null; // the countdown, in a level with a time limit
  private boostBars!: BoostBars; // timers for rare power-ups, top left
  private lagMeter = new LagMeter(GRAPHICS.fps);
  private lagClock = 0;
  private bounds!: Bounds;
  private layout!: LevelLayout; // where the HUD goes on this screen (iPad or phone)
  private keys?: Record<'up' | 'down' | 'left' | 'right' | 'w' | 'a' | 's' | 'd', Phaser.Input.Keyboard.Key>;

  private dragPointerId: number | null = null;
  private lastPointer = { x: 0, y: 0 };
  private spark = 0;
  private ending = false; // the level is won; collecting the last pickups
  private endIn = 0;
  private downed = false; // the ship has burst; waiting for the "try again" screen
  private lastBonusAt = -9999; // when the last "Formation bonus!" popped up (ms)
  private robotById = new Map<string, Robot>();
  private flyerCount = 0; // names loose flyers: f0, f1...
  private summonCount = 0; // names boss helpers

  // Co-op (null when flying alone)
  private net: CoopLevel | null = null;
  private crew: Crew | null = null; // the co-pilots' ships
  private crewSeats: number[] = []; // every seat flying this level, ours too (empty when alone)
  private mySeat = HOST_SEAT;
  private flewWith: string[] = []; // the co-pilots' names, for the results screen
  private pauses = new PauseVotes(); // who is pausing (anyone pausing pauses everyone)
  private pauseShown: 'mine' | number | null = null; // the pause screen that's up (see showPauseScreen)
  private remoteShots!: BulletPool; // the co-pilots' bullets: just for show
  private remoteRockets!: BulletPool;
  private coopWorld: DifficultyId | null = null;
  private rebootIn = 0; // seconds until our downed ship comes back (co-op)
  private rebootText: Phaser.GameObjects.Text | null = null;
  private team = new TeamBurst(); // spots two Spark Bursts going off together
  private bubbles: SleepyBubbles | null = null; // ships waiting for a friend to wake them up (co-op)
  private emotes: Emotes | null = null; // stickers (co-op)

  constructor() {
    super('Level');
  }

  /** Loads this level's big ground pictures before the level starts. */
  preload(): void {
    const data = (this.sys.settings.data ?? {}) as LevelStart;
    if (data.levelId === ENDLESS_LEVEL_ID) return EndlessRun.preload(this); // Endless picks its first world's pictures
    const level = getLevel(data.levelId ?? FIRST_LEVEL);
    const scenery = getScenery(level.scenery);
    loadBigArt(this, [...(scenery.mid ? [scenery.ground, scenery.mid] : [scenery.ground]), ...worldArtFor(level.world, level)]);
  }

  create(data: LevelStart = {}): void {
    // On a phone the camera also shows a band above the field and a taller dashboard
    // below it. The field itself (and everything in it) is the same on every screen.
    this.layout = setupLevelCamera(this);
    this.wasStalled = false;
    this.levelId = data.levelId ?? FIRST_LEVEL;
    this.profile = activeProfile();
    this.endless = this.levelId === ENDLESS_LEVEL_ID ? new EndlessRun(this, this.profile.difficulty) : null;
    this.supernova = !this.endless && isPlaying(this.profile); // (Endless ignores Midnight)
    this.level = this.endless?.level ?? levelFor(getLevel(this.levelId), this.supernova); // Midnight adds its extra waves
    this.diff = difficultyFor(this.profile.difficulty, this.supernova);
    this.coopWorld = data.coop && coop.ready && !this.endless ? data.coop.world : null; // (Endless is solo only)
    this.crewSeats = this.coopWorld && data.coop ? [...data.coop.crew] : [];
    this.worldDiff = difficultyFor(this.coopWorld ?? this.profile.difficulty, this.supernova);
    if (this.coopWorld) this.worldDiff = withCrewToughness(this.worldDiff, this.crewSeats.length); // more pilots, tougher robots
    this.stars = this.coopWorld ? 0 : starsToPlay(progressOf(this.profile), this.levelId, data.stars); // (solo only, for now)
    this.diff = withStars(this.diff, this.stars);
    this.worldDiff = withStars(this.worldDiff, this.stars);
    // Each world's robots hit harder, shoot more and fly faster than the last (Endless uses its heat instead)
    if (!this.endless) this.worldDiff = withThreat(this.worldDiff, threatFor(this.level.world, this.coopWorld ?? this.profile.difficulty, this.supernova));
    this.shieldHelp = null;
    const carry = data.carry ?? freshRun();
    this.run = { ...carry, hits: carry.hits ?? 0, closeCalls: carry.closeCalls ?? 0, streak: carry.streak ?? 0, lanterns: [...(carry.lanterns ?? [])], tagged: [...carry.tagged], found: [...carry.found] };
    const startAt = data.startAt ?? 0;
    this.startedAt = startAt;
    this.timeline = this.endless?.timeline ?? new LevelTimeline(this.level, startAt, this.worldDiff.waveDensity);
    const owned = progressOf(this.profile).memoryChips;
    this.logsLeft = logsInLevel(this.levelId).filter((c) => c.at >= startAt && !owned.includes(c.id));

    this.dragPointerId = null;
    this.spark = 0;
    this.ending = false;
    this.downed = false;
    this.boss = null;
    this.bossFight = null;
    this.robotById.clear();
    this.flyerCount = 0;
    this.summonCount = 0;
    this.net = null;
    this.crew = null;
    this.mySeat = coop.seat;
    this.flewWith = [];
    this.pauses.clear();
    this.pauseShown = null;
    this.rebootIn = 0;
    this.rebootText = null;
    this.team = new TeamBurst();
    this.bubbles = null;
    this.emotes = null;

    this.streak = new StreakMeter();
    this.bonked.clear();
    this.lanternsInLevel = countLanterns(this.level.ground, GROUND_TARGETS);
    this.starVisits = starCatcherVisits(this.level).filter((at) => at >= startAt);
    this.bossFire = null;
    this.moths = new Moths();

    const scenery = getScenery(this.level.scenery);
    this.night = scenery.night && !this.endless ? new NightLayer(this, scenery.night) : null;
    this.scenery = this.endless?.makeScenery() ?? new SceneryLayers(this, scenery, groundHurry(this.level));
    setGroundTint(scenery.tint ?? 0xffffff);
    const groundScroll = scenery.reverse ? -1 : groundHurry(this.level);
    setGroundScroll(groundScroll);
    this.groundPlan = this.endless?.ground ?? new GroundPlan(this.level, startAt, groundScroll);
    this.playerBullets = new BulletPool(this, 'shot-player-dash', 6, 260, 15);
    this.rockets = new BulletPool(this, 'shot-rocket', 9, 40, 15); // homing rockets and Boom Tube missiles
    this.enemyBullets = new BulletPool(this, 'shot-enemy-disc', 8, 420, 50);
    this.remoteShots = new BulletPool(this, 'shot-player-dash', 6, 400, 14); // (enough for three co-pilots)
    this.remoteRockets = new BulletPool(this, 'shot-rocket', 9, 60, 14);
    this.robots = this.add.group({ classType: Robot, maxSize: 80 });
    this.pickups = new PickupPool(this);
    this.fx = new Effects(this);
    this.tricks = new NoseTricks(this, this.fx);
    this.buddies = new Buddies(this, {
      robots: () => this.liveRobots(),
      bullets: () => this.enemyBullets.live(),
      pickups: () => this.pickups.live(),
      shots: (mine) => (mine ? this.playerBullets : this.remoteShots),
      collect: (item) => this.collect(item),
      hitRobot: (r, damage) => this.hitRobot(r, damage),
      sparkle: (x, y) => this.fx.hitSpark(x, y),
      revealSecrets: () => this.spots.reveal(0.4),
    });
    this.bursts = new SparkBursts(this, {
      robots: () => this.liveRobots(),
      bullets: () => this.enemyBullets.live(),
      boss: () => this.boss,
      bossFight: () => this.bossFight,
      hitRobot: (r, damage) => this.hitRobot(r, damage),
      hitBoss: (damage) => this.hitBoss(damage),
      sparkle: (x, y) => this.fx.hitSpark(x, y),
    });
    this.bugs = new GlowBugs(this);
    this.vents = new LavaVents(this, this.level.vents, startAt);
    this.pillars = new CrystalPillars(this, this.level.pillars, startAt, groundHurry(this.level));
    this.cart = this.level.cart ? new MineCart(this) : null;
    const windyBoss = this.level.boss !== undefined && getBoss(this.level.boss).phases.some((p) => p.gusts);
    this.wind = this.level.gusts || windyBoss ? new Wind(this, () => this.tips.once(this.profile, this.level.windIs ?? 'gust', { mood: 'worried' })) : null;
    this.chase = this.level.chase ? new Chase(this.level.chase.visits.length, this.run.chased) : null;
    this.chaseVisits = visitsFrom(this.level, startAt);
    this.bumpers = new Bumpers((car, other) => this.bowlOver(car, other));
    this.twinkle = this.level.escort ? this.makeTwinkle() : null;
    this.blackouts = new Blackouts(this.level.blackouts, startAt);
    this.lamp = this.level.nightRun ? new NightLamp() : null;
    this.magpies = new Magpies(this, this.pickups, () => this.tips.once(this.profile, 'magpie', { mood: 'worried' }));
    this.createHud(); // first, because it decides how low the ship can fly
    this.createPlayer();
    this.createInput();
    this.tips = new DroidTips(this, this.layout.tipsY); // on a phone: in the drag pad, not over the robots
    this.tips.ship = () => this.player;
    this.endless?.start(this.hud, this.tips, this.layout); // Endless: the score at the top left
    this.speaker = new Loudspeaker(this, this.level.announcements, startAt, 150);
    this.spots = new SecretSpots(this, this.level, startAt, this.run.tagged, this.fx, (tag) => this.clueHint(tag), (tag, x, y) => this.foundClue(tag, x, y));
    this.lampMeter = this.lamp ? new LampMeter(this, this.layout.stripY + 72) : null;
    this.clock = this.level.timeLimit ? new LevelClock(this, this.layout.stripY + 72) : null;
    this.boostBars = new BoostBars(this, this.layout);
    if (this.coopWorld) this.startCoop();

    // The droid's opening line, and first-time tips
    if (startAt > 0) {
      this.hud.banner('Back at the checkpoint!');
    } else {
      this.tips.say(this.level.intro);
      this.tips.once(this.profile, 'fly');
      if (this.lamp) this.tips.once(this.profile, 'nightRun');
      if (this.stars > 0) this.hud.banner(`Star ${this.stars}!`, '#FFD277');
    }
    if (this.player.parts.tail) this.tips.once(this.profile, 'tailGun', { pointAt: this.hud.tailPos });
    this.partTips();
    if (!data.carry) this.playTimeReminder(); // (not again on every checkpoint retry)
    music.duck(false);
    music.play(this, this.level.music);

    // iPad rule: if the app goes to the background, pause the game. Same if a phone is turned sideways.
    this.game.events.on(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
    this.game.events.on(SIDEWAYS, this.pauseGame, this);
    // Play time (src/game/playClock.ts): the droid says when 5 minutes are left, and when time's up.
    // The level always carries on to the end.
    this.game.events.on(PLAY_TIME_NEARLY_UP, this.sayNearlyUp, this);
    this.game.events.on(PLAY_TIME_UP, this.sayTimeUp, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
      this.game.events.off(SIDEWAYS, this.pauseGame, this);
      this.game.events.off(PLAY_TIME_NEARLY_UP, this.sayNearlyUp, this);
      this.game.events.off(PLAY_TIME_UP, this.sayTimeUp, this);
      this.boss?.destroy();
      this.boss = null;
      this.net?.stop();
      this.net = null;
      this.crew?.destroy();
      this.crew = null;
    });
    this.events.on(Phaser.Scenes.Events.RESUME, () => (this.dragPointerId = null));
  }

  // --- Setup ------------------------------------------------------------------

  private createPlayer(): void {
    this.bounds = { ...T.SHIP_BOUNDS, maxY: this.hud.dashTop - T.SHIP_ABOVE_DASH };
    const start = this.startSpot(this.mySeat);
    const parts = shipPartsFor(this.profile.loadout, shipLookOf(this.profile), this.diff.bonusShield);
    this.player = new Player(this, start.x, start.y, parts, { shots: this.playerBullets, rockets: this.rockets });
  }

  /** Where a seat's ship starts (and reboots): the middle, or side by side in co-op in seat order (the host on the left). */
  private startSpot(seat: number): Point {
    const x = GAME_W / 2 + startOffset(Math.max(0, this.crewSeats.indexOf(seat)), this.crewSeats.length);
    return { x, y: this.hud.dashTop - T.SHIP_START_ABOVE_DASH };
  }

  private createHud(): void {
    const { loadout } = this.profile;
    const nose = noseOf(loadout);
    const tail = loadout.tail ? getTailGun(loadout.tail) : null;
    const moveId = getHull(loadout.hull).move;
    const move = moveId ? SHIP_MOVES[moveId] : null;
    this.hud = new Hud(this, {
      levelName: this.level.name,
      checkpoints: this.level.checkpoints.map((cp) => cp / this.level.lengthSecs),
      noseName: nose.name,
      powerLevels: nose.levels.length,
      tail: tail
        ? { name: tail.name, modes: [tail.modes[0].label, tail.modes[1].label], icons: [tail.modes[0].icon, tail.modes[1].icon] }
        : null,
      wings: [loadout.wingL ? getWingbot(loadout.wingL).name : null, loadout.wingR ? getWingbot(loadout.wingR).name : null],
      onPause: () => this.pauseGame(),
      onSpark: () => this.sparkBurst(),
      sparkIcon: getBurst(loadout.burst).icon,
      onTail: () => this.switchTail(),
      move: move ? { icon: move.icon, label: move.label, color: move.color } : null,
      onMove: () => this.useMove(),
      streak: !this.endless, // (Endless shows its score there instead)
    }, this.layout);
  }

  /** The first time a pilot flies with a new kind of weapon, the droid explains it. */
  private partTips(): void {
    const { hull, nose, wingL, wingR } = this.profile.loadout;
    const move = getHull(hull).move;
    if (move) this.tips.once(this.profile, MOVE_TIPS[move], { pointAt: this.hud.movePos, secs: 4 });
    const buddy = findWingmate(this.profile.loadout.mate);
    if (buddy) this.tips.sayOnce(this.profile, buddy.id, buddy.hello);
    for (const id of [nose, wingL, wingR]) {
      const tip = id ? PART_TIPS[id] : undefined;
      if (tip) this.tips.once(this.profile, tip);
    }
  }

  // --- Play time ------------------------------------------------------------------

  /** Starting a level with little play time left today? The droid says so, gently. */
  private playTimeReminder(): void {
    if (timeIsUpNow()) this.sayTimeUp();
    else if (nearlyUpNow()) this.tips.say(PLAY_TIME_LINES.fewLeft);
  }

  private sayNearlyUp(): void {
    this.tips.say(PLAY_TIME_LINES.nearlyUp);
  }

  private sayTimeUp(): void {
    this.tips.say(PLAY_TIME_LINES.timeUp);
  }

  private createInput(): void {
    // Drag anywhere (except on a button) to fly. The ship follows the
    // finger's MOVEMENT, not its position, so the finger never covers it.
    this.input.on('pointerdown', (p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length > 0 || this.dragPointerId !== null) return;
      this.dragPointerId = p.id;
      this.lastPointer = this.cameras.main.getWorldPoint(p.x, p.y);
    });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (p.id !== this.dragPointerId) return;
      const now = this.cameras.main.getWorldPoint(p.x, p.y);
      this.player.target = dragTarget(this.player.target, now.x - this.lastPointer.x, now.y - this.lastPointer.y, T.DRAG_SENSITIVITY, this.bounds);
      this.lastPointer = now;
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (p.id === this.dragPointerId) this.dragPointerId = null;
    };
    this.input.on('pointerup', release);
    this.input.on('pointerupoutside', release);

    // Keyboard, for testing on a computer: arrows or WASD, P / Esc to pause, B for Spark Burst, V for the ship's move, T for Tail Gun
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = kb.addKeys('up,down,left,right,w,a,s,d') as typeof this.keys;
      kb.on('keydown-P', () => this.pauseGame());
      kb.on('keydown-ESC', () => this.pauseGame());
      kb.on('keydown-B', () => this.sparkBurst());
      kb.on('keydown-V', () => this.useMove());
      kb.on('keydown-T', () => this.switchTail());
    }
  }

  // --- Every frame --------------------------------------------------------------

  /** Once a second, checks the frame rate. If the iPad keeps struggling, the droid suggests Fast graphics (once). */
  private watchForLag(deltaMs: number): void {
    this.lagClock += deltaMs;
    if (this.lagClock < 1000) return;
    this.lagClock = 0;
    if (lagTipShown || isLightest(GRAPHICS)) return;
    if (this.lagMeter.second(this.game.loop.actualFps)) {
      lagTipShown = true;
      this.tips.say(TIPS.laggy);
    }
  }

  update(_time: number, deltaMs: number): void {
    const realDt = Math.min(deltaMs / 1000, 1 / 20); // a hiccup never teleports anything
    this.watchForLag(deltaMs);
    // In co-op the guest's game runs a tiny bit fast or slow to keep in step with the host
    this.net?.update(realDt);
    const dt = realDt * (this.net?.warp ?? 1);

    const still = this.bursts.frozen; // a Time Freeze: the world stops, but ships and their shots don't
    const worldDt = still ? 0 : dt;
    this.scenery.update(worldDt);
    this.updateKeyboard(realDt);

    const targets = this.targets();
    this.pullTowardBoss(worldDt);
    this.blow(worldDt);
    this.player.update(dt, targets);
    this.crew?.update(dt, targets);
    this.updateReboot(realDt);
    this.updateTeam(realDt);
    this.updateBuddies(dt, targets);

    if (!this.downed && !this.ending && !still) this.runTimeline(dt);
    this.spots.update(worldDt, this.timeline.time, this.downed || this.player.destroyed ? null : this.player);
    this.clock?.update(this.level.lengthSecs - this.timeline.time);

    this.playerBullets.steer(targets, dt); // a Nosy Chip's shots, and buddies' sparks
    this.playerBullets.step(dt);
    this.rockets.steer(targets, dt);
    this.rockets.step(dt);
    if (this.crew) this.remoteShots.steer(targets, dt);
    this.remoteShots.step(dt);
    this.remoteRockets.steer(targets, dt);
    this.remoteRockets.step(dt);
    this.enemyBullets.step(worldDt);
    this.bursts.update(dt);
    this.player.domed = this.bursts.covers(this.player);
    if (this.bursts.any) this.night?.sparkBurst(); // daylight for as long as it lasts
    this.tricks.update(dt, [this.playerBullets, this.remoteShots]);
    this.tricks.suck(dt, this.playerBullets, this.liveRobots());
    this.magpies.update(worldDt, this.worldDiff.robotSpeed);
    this.moths.update(worldDt, this.worldDiff.robotSpeed, this.mothLights());
    this.bugs.update(dt);
    this.vents.update(this.timeline.time);
    this.updatePillars(worldDt);
    this.cart?.update(dt, this.shipsWithLights());
    for (const robot of this.liveRobots()) {
      if (still) robot.holdStill(dt);
      else if (!robot.step(dt, this.aimFor(robot), this.enemyBullets, this.worldDiff.bulletSpeed, this.worldDiff.enemyFireRate, this.worldDiff.robotSpeed)) {
        if (robot.group) robot.group.escaped++;
        this.removeRobot(robot);
      }
    }
    this.bumpers.update(worldDt, this.liveRobots());
    if (!this.ending) this.twinkle?.update(worldDt, this.enemyBullets.live(), this.liveRobots());
    if (still) this.boss?.holdStill(dt);
    else if (this.boss) this.boss.step(dt, this.aimFor(this.boss), this.enemyBullets, this.worldDiff.bulletSpeed, this.worldDiff.enemyFireRate);
    this.updateSparkShield(worldDt);
    this.updatePickups(dt);
    this.updateFires(dt);
    this.updateVents(still);
    this.updateChase();
    if (!this.downed) this.checkHits();
    this.updateStreak(dt);
    this.updateLights(worldDt);
    this.night?.update(dt, this.shipsWithLights(), this.liveRobots(), [...(this.boss?.lamps() ?? []), ...this.buddies.lamps(), ...this.bugs.lamps(), ...this.vents.lamps(), ...this.pillars.lamps(), ...(this.twinkle?.lamps() ?? [])]);
    this.checkLevelEnd(dt);
    this.updateHud(dt);
    this.boostBars.update(this.player.boosts, dt);
  }

  /** Wingmates fly along with every ship that has one (src/game/WingmateBuddy.ts). */
  private updateBuddies(dt: number, targets: Point[]): void {
    const friends = (this.crew?.living() ?? []).map((s) => ({ seat: s.seat, ship: s.ship, mate: findWingmate(s.pilot.loadout.mate), level: s.pilot.mateLevel, mine: false }));
    const us = { seat: this.mySeat, ship: this.player, mate: findWingmate(this.profile.loadout.mate), level: activeMateLevel(this.profile), mine: true };
    this.buddies.update(dt, this.downed ? friends : [us, ...friends], targets);
  }

  /** The Countess claps the lights off and on (src/systems/blackout.ts), and a Night Run's lamp runs down (src/systems/nightRun.ts). */
  private updateLights(dt: number): void {
    if (!this.night) return;
    const news = this.blackouts.update(dt, this.timeline.time);
    if (news) {
      playSound(this, news === 'off' ? 'sfx-clap' : 'sfx-lantern');
      this.speaker.announce(news === 'off' ? 'CLAP CLAP! LIGHTS OFF!' : 'CLAP CLAP! LIGHTS ON!');
      if (news === 'off') this.tips.once(this.profile, 'blackout', { mood: 'worried' });
    }
    const dim = Math.max(this.blackouts.gloom, this.boss?.gloom ?? 0);
    this.night.gloom += Phaser.Math.Clamp(dim - this.night.gloom, -dt / FADE_SECS, dt / FADE_SECS);
    if (!this.lamp || this.ending) return;
    if (this.lamp.tick(dt)) this.tips.say('Our lamp is getting low! Light a lantern, quick!', { mood: 'worried' });
    this.night.reach = this.lamp.reach;
    this.lampMeter?.update(dt, this.lamp.share);
  }

  /** A shower of thank-you scrap (before difficulty), with a few words over it. */
  private thanks(x: number, y: number, scrap: number, words: string): void {
    const { big, small } = scrapPickups(scrap * this.diff.scrapMult);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', x, y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', x, y, SCRAP_SMALL);
    this.hud.floatText(x, y - 60, words, '#FFE38A');
  }

  /** Every ship with a headlight: ours, the co-pilots', and any twins. */
  private shipsWithLights(): Point[] {
    const ships = (this.crew?.living() ?? []).map((s) => s.ship);
    if (!this.player.destroyed) ships.unshift(this.player);
    return ships.flatMap((ship) => [ship, ship.twinAt]).filter((spot): spot is Point => spot !== null);
  }

  /** Everything a moth could fall in love with: headlights, and lit lanterns. */
  private mothLights(): MothLight[] {
    const lanterns = this.liveRobots().filter((r) => r.lit && r.y > 0 && r.y < GAME_H);
    return [...this.shipsWithLights().map((s) => ({ x: s.x, y: s.y, lantern: false })), ...lanterns.map((r) => ({ x: r.x, y: r.y, lantern: true }))];
  }

  /** Robots (and the boss) that are on fire keep getting hurt (src/systems/elements.ts). */
  private updateFires(dt: number): void {
    if (this.downed) return;
    for (const r of this.liveRobots()) {
      const damage = r.burnOn(dt);
      if (damage > 0) this.hitRobot(r, damage, false);
    }
    if (!this.bossFire) return;
    const { damage, fire } = burnStep(this.bossFire, dt);
    this.bossFire = fire;
    this.hitBoss(damage);
  }

  /** Lava vents spurt (src/systems/vents.ts): they splash ships, and robots too. */
  private updateVents(still: boolean): void {
    if (still || this.ending || !this.level.vents) return;
    const p = this.player;
    if (!p.destroyed && !p.isFlashing && this.vents.splashes(p, p.hitRadius)) this.damageShip(VENT_HURTS.ship * this.worldDiff.punch);
    if (this.net && !this.net.isHost) return; // (in co-op the host counts the robots' splashes)
    for (const r of this.liveRobots()) {
      if (r.kind.lantern || r.y < 0 || !this.vents.splashes(r, r.kind.hitRadius)) continue;
      this.fx.hitSpark(r.x, r.y);
      this.hitRobot(r, VENT_HURTS.robot * this.toughness());
    }
  }

  /** Crystal pillars (src/systems/pillars.ts): they stop every shot, and they shatter if you bump one. */
  private updatePillars(dt: number): void {
    const dug = this.boss?.digUp() ?? null;
    if (dug !== null) this.pillars.stand(dug);
    this.pillars.update(dt, this.timeline.time);
    if (!this.pillars.any) return;
    this.tips.once(this.profile, this.level.cart ? 'cart' : 'pillar', { mood: 'worried' });
    for (const pool of [this.playerBullets, this.rockets, this.remoteShots, this.remoteRockets, this.enemyBullets]) {
      for (const b of pool.live()) {
        const pillar = this.pillars.touching(b.x, b.y, b.radius * 0.4);
        if (!pillar || b.hits.includes(pillar)) continue;
        this.fx.hitSpark(b.x, b.y);
        if (b.boomerang) b.bounceOff(pillar); // a yo-yo just comes back
        else b.kill();
      }
    }
    const p = this.player;
    if (p.destroyed || this.downed || this.ending) return;
    const { isDashing, isFlashing } = p;
    if (!this.pillars.smash(p.x, p.y, p.hitRadius)) return;
    this.hud.floatText(p.x, p.y - 70, isDashing ? 'SMASH!' : 'CRUNCH!', '#E4D4FF');
    this.cameras.main.shake(140, 0.005);
    if (!isFlashing) this.damageShip(PILLAR.hurtsShip * this.worldDiff.punch);
  }

  /** A rolling bumper car ran into another robot: strike! */
  private bowlOver(car: Robot, other: Robot): void {
    this.fx.hitSpark((car.x + other.x) / 2, (car.y + other.y) / 2);
    playSound(this, 'sfx-bonk');
    this.hitRobot(other, BUMP.bowl * this.toughness());
  }

  /** A bumper car touched us: BOING! We go one way, it goes the other. Returns false if we were only just bumped. */
  private bumpInto(car: Robot): boolean {
    const p = this.player;
    const bump = this.bumpers.bump(car, p);
    if (!bump) return false;
    p.target = dragTarget(p.target, bump.ship.x, bump.ship.y, 1, this.bounds);
    this.fx.hitSpark((car.x + p.x) / 2, (car.y + p.y) / 2);
    this.hud.floatText(p.x, p.y - 70, 'BOING!', '#FFD84D');
    playSound(this, 'sfx-boing');
    this.tips.once(this.profile, 'bumper');
    this.damageShip(BUMP.hurtsShip * this.worldDiff.punch);
    return true;
  }

  /** Twinkle joins us (an escort level): keep the robots off her light. */
  private makeTwinkle(): Twinkle {
    return new Twinkle(this, {
      hit: (x, y) => {
        this.fx.hitSpark(x, y);
        playSound(this, 'sfx-twinkle-hit');
      },
      nap: (x, y) => {
        this.hud.floatText(x, y - 60, 'Zzz...', '#C8D4FF');
        this.tips.once(this.profile, 'twinkleNap');
      },
      woke: (x, y) => {
        this.hud.floatText(x, y - 60, 'Yawn! Hello again!', '#FFE38A');
        playSound(this, 'sfx-lantern');
      },
    });
  }

  /** The level is won: Twinkle says thank you with scrap. The more light she kept, the more there is. */
  private twinkleThanks(): void {
    if (!this.twinkle) return;
    const { x, y, bonus } = this.twinkle;
    this.thanks(x, y, bonus, this.twinkle.light > 80 ? 'Still sparkling! Thank you!' : 'Thank you, pilot!');
  }

  /** A Night Run is won: the light we brought home pays scrap. */
  private lampThanks(): void {
    if (!this.lamp) return;
    this.thanks(GAME_W / 2, 360, this.lamp.bonus, this.lamp.share > 0.6 ? 'So much light! Well done!' : 'We made it! Just!');
  }

  /** Robots shoot at the closest ship that's still flying. Some would rather shoot at Twinkle. */
  private aimFor(from: Point): Point {
    if (this.twinkle && from instanceof Robot && this.twinkle.tempts(from)) return this.twinkle;
    const mine = this.player.destroyed ? null : this.player;
    return closestShip<Point>(from, [mine, ...(this.crew?.living() ?? [])]) ?? this.player;
  }

  private updateHud(dt: number): void {
    const p = this.player;
    const e = p.energy;
    // The Power Core just ran dry: a sputter, and the droid explains (first time only)
    if (e.stalled && !this.wasStalled) {
      playSound(this, 'sfx-power-stall');
      this.tips.once(this.profile, 'powerStall');
    }
    this.wasStalled = e.stalled;
    const ammo = p.parts.wings.map((w) => {
      if (!w || w.behavior.kind !== 'launcher') return null;
      return p.wings.find((h) => h.data === w)?.ammo ?? null;
    }) as [number | null, number | null];
    this.hud.update(
      {
        armor: p.armor,
        armorMax: p.hull.armor,
        shield: e.shield,
        shieldMax: p.shieldCapacity,
        energy: e.pool,
        energyMax: p.parts.power.capacity,
        stalled: e.stalled,
        scrap: this.run.collected,
        progress: this.timeline.progress,
        spark: this.spark,
        streak: this.streak.fill,
        move: p.move ? { charge: p.move.charge, active: p.move.active } : undefined,
        noseLevel: p.noseLevel,
        tailMode: p.tailMode,
        ammo,
        boss: this.boss ? this.boss.health : undefined,
        fps: Math.round(this.game.loop.actualFps),
      },
      dt,
    );
  }

  private updateKeyboard(dt: number): void {
    if (!this.keys) return;
    const k = this.keys;
    const dx = (k.right.isDown || k.d.isDown ? 1 : 0) - (k.left.isDown || k.a.isDown ? 1 : 0);
    const dy = (k.down.isDown || k.s.isDown ? 1 : 0) - (k.up.isDown || k.w.isDown ? 1 : 0);
    if (dx || dy) {
      const step = T.KEYBOARD_SPEED * dt;
      this.player.target = dragTarget(this.player.target, dx * step, dy * step, 1, this.bounds);
    }
  }

  /** Robots (and the boss) on screen, for homing rockets to chase. */
  private targets(): Point[] {
    const list: Point[] = this.liveRobots().filter((r) => r.y > 0 && r.y < GAME_H && !r.kind.ground);
    if (this.boss?.vulnerable) list.push(this.boss);
    for (const part of this.boss?.liveParts ?? []) list.push(part); // weak points and arm cannons
    return list;
  }

  private switchTail(): void {
    if (this.downed || this.player.destroyed || !this.player.parts.tail) return;
    this.player.switchTailMode();
    this.profile.loadout.tailMode = this.player.tailMode; // remembered for next time
    playSound(this, 'sfx-ui-tap');
  }

  /** The round button next to Spark: our ship's special move (src/systems/shipMoves.ts). */
  private useMove(): void {
    if (this.downed || this.player.destroyed || !this.player.move || !this.scene.isActive()) return;
    if (!this.player.useMove(this.bounds)) {
      playSound(this, 'sfx-ui-error'); // still resting
      return;
    }
    this.net?.send({ type: 'move' });
    this.bonked.clear();
    if (this.player.move.move.id === 'flare') this.flare(this.player.move.move.secs);
    if (this.player.move.move.id === 'sunup') this.sunup(true);
  }

  /** A Dawnbreaker's Sunup: daylight, and every robot bullet turns into scrap (it's ours if it's `mine`). */
  private sunup(mine: boolean): void {
    this.night?.sparkBurst();
    this.cameras.main.flash(420, 255, 214, 150);
    this.bulletsToScrap(mine);
  }

  /** A Lantern Moth's Flare (ours or a co-pilot's): daylight, dizzy robots, and secrets shine. */
  private flare(secs: number): void {
    this.night?.sparkBurst();
    this.cameras.main.flash(260, 255, 244, 200);
    this.spots.reveal(secs);
    for (const r of this.liveRobots()) {
      if (r.x > 0 && r.x < GAME_W && r.y > 0 && r.y < GAME_H) r.dizzy(dizzySecs(secs, r.kind.armor));
    }
  }

  /**
   * A Rumble Rhino's Bonk: it bats away bullets, and knocks every flying robot
   * it touches (and the boss) once each.
   */
  private bonk(robots: Robot[]): void {
    const p = this.player;
    for (const b of this.enemyBullets.live()) {
      if (!bonkTouches(p, b, b.radius)) continue;
      this.fx.hitSpark(b.x, b.y);
      b.kill();
    }
    for (const r of robots) {
      if (!r.active || r.kind.ground || this.bonked.has(r) || !bonkTouches(p, r, r.kind.hitRadius)) continue;
      this.bonked.add(r);
      this.fx.hitSpark(r.x, r.y);
      playSound(this, 'sfx-bonk');
      this.hitRobot(r, p.bonkDamage);
    }
    const boss = this.boss;
    if (!boss?.solid || this.bonked.has(boss) || !bonkTouches(p, boss, boss.radius)) return;
    this.bonked.add(boss);
    playSound(this, 'sfx-bonk');
    this.cameras.main.shake(160, 0.006);
    this.bossFight?.bonk(p, BONK_RADIUS, p.bonkDamage); // parts first, like a blast
    this.hitBoss(p.bonkDamage);
  }

  // --- The Streak meter (src/systems/streak.ts) ------------------------------------

  /** Another moment without a hit: the meter fills a little. */
  private updateStreak(dt: number): void {
    if (this.endless || this.downed || this.ending || this.player.destroyed) return;
    if (this.streak.tick(dt)) this.streakFull();
    this.player.streak = this.streak.fill;
  }

  private streakFull(): void {
    this.hud.floatText(this.player.x, this.player.y - 70, 'Full Streak!', '#FFD277');
    playSound(this, 'sfx-streak-full');
    this.tips.once(this.profile, 'streak');
  }

  /** We grabbed some scrap. With a full Streak it's worth extra, paid on the results screen. */
  private gotScrap(scrap: number): void {
    this.run.collected += scrap;
    this.run.streak += this.streak.extra(scrap);
  }

  // --- Waves --------------------------------------------------------------------

  private runTimeline(dt: number): void {
    const events = this.timeline.update(dt);
    for (const sent of events.waves) this.spawnWave(sent.wave, (copy, slot) => waveRobotId(sent.index, copy, slot), this.supernova);
    // In co-op, only the host rolls the dice for flyers (and tells the guest)
    if (events.flyer && (!this.net || this.net.isHost)) this.spawnFlyer();
    for (const arrival of this.groundPlan.due(this.timeline.time)) this.spawnGround(arrival);
    if (events.checkpoint !== null) this.reachCheckpoint(events.checkpoint);
    if (events.boss) this.spawnBoss();
    this.sendStarCatcher();
    this.sendRunaway();
    this.dropLogs();
    this.speaker.update(this.timeline.time);
    if (this.endless) this.worldDiff = this.endless.tick(this.run); // Endless: warps, the score, and robots shooting harder with heat
  }

  /** The Star Catcher flies in, with this level's Lost Star in its jar. If it got away, it comes past once more. */
  private sendStarCatcher(): void {
    if (this.starVisits.length === 0 || this.timeline.time < this.starVisits[0]) return;
    this.starVisits.shift();
    if (this.run.starFree) return; // (got it already)
    const visit = starCatcherVisits(this.level).length - this.starVisits.length;
    this.spawnRobot(STAR_CATCHER, this.level.starCatcher!.x, T.WAVE_START_Y, 'loiter', visit % 2 ? 1 : -1, null, starCatcherId(visit));
    if (visit > 1) this.tips.say("It's back! That's our last chance for the star!", { mood: 'worried' });
    else this.tips.once(this.profile, 'starCatcher', { mood: 'worried', secs: 5 });
  }

  /** A chase level: the runaway flies past (src/systems/chase.ts). */
  private sendRunaway(): void {
    const { chase } = this.level;
    if (!chase || this.chaseVisits.length === 0 || this.timeline.time < this.chaseVisits[0]) return;
    this.chaseVisits.shift();
    const visit = chase.visits.length - this.chaseVisits.length;
    this.spawnRobot(chase.robot, GAME_W / 2, T.WAVE_START_Y, 'loiter', visit % 2 ? 1 : -1, null, runawayId(visit));
    if (visit > 1) this.tips.say(visit < chase.visits.length ? "He's back! After that beak!" : 'There he goes again! Last chance to tire him out!', { mood: 'worried' });
    this.tips.once(this.profile, 'chase', { mood: 'worried', secs: 5 });
  }

  /** Keeps count of how tired the runaway is. The moment he's had enough, he drops a parcel. */
  private updateChase(): void {
    if (!this.chase) return;
    for (const r of this.liveRobots()) {
      if (!r.kind.runaway) continue;
      if (r.fled && (this.chase.tired.get(r.id) ?? 0) < 1) {
        this.hud.banner('He dropped a parcel!', '#FFD277');
        playSound(this, 'sfx-pickup-power');
        for (const kind of ['power', 'repair', 'spark-shard'] as const) this.pickups.spawn(kind, r.x, r.y + 40, 1);
      }
      this.chase.note(r.id, r.tired);
    }
    this.run.chased = this.chase.carry;
  }

  /** The wind: streaks first, then it pushes ships and shots sideways (src/systems/wind.ts). */
  private blow(dt: number): void {
    if (!this.wind) return;
    const now: WindNow = this.downed || this.ending ? CALM : this.boss ? this.boss.wind : windAt(this.level.gusts, this.timeline.time);
    this.wind.update(dt, now);
    if (this.night && this.level.windIs === 'drawer') this.night.daylight = now.push === 0 ? now.show * 0.3 : now.show; // light pours in
    if (now.push === 0) return;
    if (!this.player.destroyed) this.player.target = dragTarget(this.player.target, now.push * dt, 0, 1, this.bounds);
    for (const b of this.enemyBullets.live()) b.x += now.push * WIND.bullets * dt;
    for (const pool of [this.playerBullets, this.remoteShots]) for (const b of pool.live()) b.x += now.push * WIND.shots * dt;
  }

  /** A Lost Star is out of its jar! It's really home once the level is cleared (the results screen saves it). */
  private freeStar(x: number, y: number): void {
    if (this.run.starFree) return;
    this.run.starFree = true;
    this.night?.sparkBurst(); // it lights up the whole sky
    this.cameras.main.flash(300, 255, 244, 200);
    playSound(this, 'sfx-star-free');
    const already = starsHome(progressOf(this.profile)).includes(this.levelId);
    this.hud.banner(already ? 'Star waved hello!' : 'Lost Star is free!', '#FFE38A');
    // The star pops out, spins round in a happy circle, then zooms up into the sky
    const star = addArt(this, x, y, 'pickup-lost-star').setDepth(21);
    const size = star.scale;
    star.setScale(size * 0.3);
    this.tweens.chain({
      targets: star,
      tweens: [
        { scale: size * 1.6, angle: 360, duration: 500, ease: 'Back.easeOut' },
        { angle: 720, y: y - 30, duration: 500, ease: 'Sine.easeInOut' },
        { y: -80, scale: size * 0.5, duration: 600, ease: 'Quad.easeIn' },
      ],
      onComplete: () => star.destroy(),
    });
  }

  /** A Night-Light Log floats in when its time comes (only if you haven't got it yet). */
  private dropLogs(): void {
    const due = this.logsLeft.filter((c) => this.timeline.time >= c.at);
    if (due.length === 0) return;
    this.logsLeft = this.logsLeft.filter((c) => !due.includes(c));
    for (const c of due) this.pickups.spawn('night-log', c.x, -20, NIGHT_LOGS.indexOf(c));
  }

  /**
   * Sends one wave: a formation, plus its mirror copy if it has one. `name` names each robot.
   * With `elites` on (Midnight), each formation's leader is a gold elite (never secret robots).
   */
  private spawnWave(wave: Wave, name: (copy: number, slot: number) => string, elites = false): void {
    const kind = getEnemy(wave.enemy);
    const slots = formationSlots(wave.formation, wave.count, wave.spacing ?? T.WAVE_SPACING);
    const copies: { x: number; side: 1 | -1 }[] = [{ x: wave.x, side: 1 }];
    if (wave.mirror) copies.push({ x: mirrorX(wave.x, GAME_W), side: -1 });
    const carry = carrierBoost(this.level, wave); // one robot in this wave may carry a rare power-up

    copies.forEach((copy, c) => {
      const group = new WaveGroup(slots.length);
      slots.forEach((slot, i) => {
        const y = (wave.y ?? T.WAVE_START_Y) + slot.y;
        const elite = elites && !wave.tag && isEliteSlot(i);
        this.spawnRobot(kind.id, copy.x + slot.x * copy.side, y, wave.path, copy.side, group, name(c, i), wave.tag, elite);
        if (carry && isCarrierSlot(c, i, slots.length)) this.makeCarrier(name(c, i), carry, copy.x + slot.x * copy.side, y);
      });
    });
  }

  /**
   * Robot `id` carries rare power-up `boost`: it glows and wears a badge
   * (src/game/CarrierBadge.ts), and the droid points it out the first time.
   */
  private makeCarrier(id: string, boost: BoostKind, x: number, y: number): void {
    const robot = this.robotById.get(id);
    if (robot?.active) robot.carry(boost);
    else this.pickups.spawn(boost, x, y); // the co-pilot scrapped it before it got here: it still drops
    this.tips.once(this.profile, 'carrier');
  }

  /**
   * A ground target scrolls in: a scrap heap, gun turret or little base that
   * sits still on the ground (src/systems/groundTargets.ts). Both co-op iPads
   * send it at the same moment with the same name, like a wave.
   */
  private spawnGround(arrival: GroundArrival): void {
    this.spawnRobot(arrival.target, arrival.x, arrival.y, 'parked', 1, null, arrival.id);
    this.tips.once(this.profile, getEnemy(arrival.target).lantern ? 'lantern' : 'ground');
  }

  /** A loose robot that crosses the screen from one side. */
  private spawnFlyer(): void {
    const enemy = Phaser.Utils.Array.GetRandom(this.level.flyers.enemies) as string;
    const side = Math.random() < 0.5 ? 1 : -1;
    const x = side === 1 ? -50 : GAME_W + 50;
    const y = Phaser.Math.Between(80, 360);
    const elite = this.supernova && isEliteFlyer(this.flyerCount); // Midnight: every 4th flyer is a gold elite
    const id = flyerRobotId(this.flyerCount++);
    this.net?.send({ type: 'flyer', id, enemy, x, y, side });
    this.spawnRobot(enemy, x, y, 'cross', side, null, id, undefined, elite);
  }

  private spawnRobot(enemyId: string, x: number, y: number, path: Wave['path'], side: 1 | -1, group: WaveGroup | null, id: string, tag?: string, elite = false): void {
    const kind = elite ? eliteOf(getEnemy(enemyId)) : getEnemy(enemyId);
    const robot = this.robots.get(x, y, tex(this, kind.sprite)) as Robot | null;
    if (!robot) {
      if (group) group.escaped++; // the pool was full: this one never came
      return;
    }
    robot.spawn({ kind, x, y, path, side, armorMult: this.worldDiff.enemyArmor * this.toughness(), group, tag: tag ?? null, id, elite });
    this.robotById.set(id, robot);
    if (!kind.lantern) this.run.seen++; // (a lantern isn't a robot: it has its own line on the results screen)
    if (kind.thief) this.magpies.add(robot, kind.thief);
    if (kind.moth) {
      this.moths.add(robot, kind.moth);
      this.tips.once(this.profile, 'moth');
    }
    if (kind.jar === 'glow-bugs') this.tips.once(this.profile, 'catcher');
    if (kind.weakTo) this.tips.once(this.profile, 'weak');
    // A special robot: Cadets get a hint from the droid (Aces have to notice on their own)
    if (tag) this.clueHint(tag);
    // Shop-robots shout a sales pitch now and then
    if (kind.pitches) this.speaker.pitch(robot, kind.pitches);
    // Co-op: the co-pilot may have hit it already (their iPad was a moment ahead)
    const early = this.net?.early.take(id) ?? 0;
    if (early > 0 && robot.hit(early)) this.scrapRobot(robot);
  }

  private liveRobots(): Robot[] {
    return this.robots.getMatching('active', true) as Robot[];
  }

  /** Takes a robot off the screen (scrapped, or flew away). */
  private removeRobot(r: Robot): void {
    if (this.robotById.get(r.id) === r) this.robotById.delete(r.id);
    this.magpies.remove(r); // (a Magpie Bot that got away keeps its loot)
    this.moths.remove(r);
    this.bumpers.remove(r);
    r.remove();
  }

  // --- The boss -------------------------------------------------------------------

  private spawnBoss(): void {
    if (!this.level.boss || this.boss) return;
    const data = bossFor(getBoss(this.level.boss), this.supernova); // Midnight: one more phase
    this.hud.banner('WARNING!', '#FF428D');
    playSound(this, 'sfx-boss-warning');
    this.tips.say(data.intro, { mood: 'panic' });
    if ((this.chase?.headStart ?? 0) > 0.1) this.tips.say('Look! He is worn out already! Good chasing!', { mood: 'happy' });
    this.hud.showBoss(data.name, data.phases.length);
    music.play(this, data.music ?? 'boss'); // some bosses have their own song
    this.boss = new BossRobot(this, data, this.worldDiff.enemyArmor * this.toughness(true), {
      summon: (attack, x) => this.bossSummon(attack, x),
      phaseStart: (phase, index) => {
        if (index > 0) {
          this.enemyBullets.clear();
          this.cameras.main.shake(300, 0.01);
          playSound(this, 'sfx-explode');
        }
        if (index === 0) this.tips.say(phase.line, { mood: 'worried' });
        else this.tips.sayNow(phase.line, { mood: 'happy' });
        if (phase.music) music.play(this, phase.music);
        if (phase.shout) this.speaker.announce(phase.shout); // the boss shouts over the loudspeaker (Emperor Null)
      },
      defeated: (x, y) => this.bossDefeated(x, y),
      arrives: (name, x, y) => this.nextInTheGang(name, x, y),
    }, this.chase?.headStart);
    this.bossFight = new BossFight(this, this.boss, { fx: this.fx, tips: this.tips, hud: this.hud, net: () => this.net, floor: this.bounds.maxY });
  }

  /** A boss rush: one's beaten, so the next one flies in (src/systems/bossRush.ts). There's a present for you in between. */
  private nextInTheGang(name: string, x: number, y: number): void {
    for (let i = 0; i < 4; i++) this.time.delayedCall(i * 90, () => this.fx.burst(x + Phaser.Math.Between(-90, 90), y + Phaser.Math.Between(-70, 70), 140));
    this.pickups.spawn('repair', x - 40, y);
    this.pickups.spawn('shield', x + 40, y);
    this.thanks(x, y, 60, 'Good game!');
    this.hud.bossName(name);
  }

  /** How much tougher robots (or the boss) are here: their world's toughness, or Endless's heat. */
  private toughness(boss = false): number {
    if (this.endless) return boss ? this.endless.bossToughness : this.endless.toughness;
    return toughnessFor(this.level.world, this.supernova);
  }

  private bossSummon(attack: Extract<BossAttack, { kind: 'summon' }>, x: number): void {
    if (this.net && !this.net.isHost) return; // in co-op the host's boss calls helpers, and tells us
    const centerX = Phaser.Math.Clamp(GAME_W - x, 200, GAME_W - 200); // helpers come in on the other side
    const n = this.summonCount++;
    const { enemy, count, formation, path } = attack;
    this.net?.send({ type: 'summon', n, enemy, count, formation, path, x: centerX });
    this.spawnSummon(n, enemy, count, formation, path, centerX);
  }

  private spawnSummon(n: number, enemy: string, count: number, formation: Wave['formation'], path: Wave['path'], x: number): void {
    this.spawnWave({ at: 0, enemy, count, formation, path, x }, (_copy, slot) => summonRobotId(n, slot));
  }

  /** The boss is beaten: a shower of scrap, and every robot left bursts too. */
  private bossDefeated(x: number, y: number): void {
    const boss = this.boss!;
    this.cameras.main.flash(boss.gentle ? 1200 : 500, 255, 240, 190);
    if (boss.gentle) {
      // No bang this time. Dot comes with us, and it's light for ever after
      this.night?.sparkBurst();
      playSound(this, 'sfx-lantern');
      for (let i = 0; i < 24; i++) this.time.delayedCall(i * 60, () => this.fx.hitSpark(Phaser.Math.Between(60, GAME_W - 60), Phaser.Math.Between(80, 700)));
    } else {
      this.cameras.main.shake(600, 0.015);
      playSound(this, 'sfx-explode');
      for (let i = 0; i < 6; i++) {
        this.time.delayedCall(i * 90, () => this.fx.burst(x + Phaser.Math.Between(-120, 120), y + Phaser.Math.Between(-100, 100), 160));
      }
    }
    const { big, small } = scrapPickups(boss.data.scrap * this.diff.scrapMult);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', x + Phaser.Math.Between(-80, 80), y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', x, y, SCRAP_SMALL);
    this.pickups.spawn('spark-shard', x, y);
    this.run.scrapped++;
    this.enemyBullets.clear();
    this.bossFire = null;
    for (const r of this.liveRobots()) this.scrapRobot(r);
    if (starHolder(this.level) === 'boss') this.freeStar(x, y); // it was keeping a Lost Star!
    if (boss.data.sunrise) this.sunrise();
  }

  /** THE SUN COMES UP. (Lord Snooze is awake.) The night fades away for good, and a huge warm sun rises behind everything. */
  private sunrise(): void {
    this.night?.sunrise();
    makeGlowTexture(this);
    const sun = this.add.image(GAME_W / 2, -300, 'px-glow').setTint(0xffc46b).setBlendMode(Phaser.BlendModes.ADD).setDepth(1.5).setDisplaySize(1500, 1500).setAlpha(0);
    this.tweens.add({ targets: sun, y: 60, alpha: 0.85, duration: 2600, ease: 'Sine.easeOut' });
  }

  /**
   * STATIC PRIME'S SPARK SHIELD (src/systems/sparkShield.ts). While it's up,
   * nobody may get stuck with an empty Spark meter: {mentor} beams Spark
   * shards down every few seconds (its Spark Plug helpers drop more), and the
   * droid reminds you what to do now and then.
   */
  private updateSparkShield(dt: number): void {
    if (!this.boss?.shielded || this.downed || this.ending || this.player.destroyed) return;
    if (!this.shieldHelp) {
      // The shield just went up: the droid explains (kindly, every time)
      this.shieldHelp = new SparkShieldHelper();
      this.tips.say('A Spark shield! Only a Spark Burst can break it!', { mood: 'worried', pointAt: this.hud.sparkPos, secs: 5 });
    }
    const help = this.shieldHelp.update(dt, this.spark >= 1);
    if (help.shard) {
      // A Spark shard floats down just above the ship, with a word from the mentor
      const x = Phaser.Math.Clamp(this.player.x + Phaser.Math.Between(-90, 90), 60, GAME_W - 60);
      this.pickups.spawn('spark-shard', x, Math.max(60, this.player.y - 320));
      this.hud.floatText(x, Math.max(90, this.player.y - 280), `${MENTOR_NAME}: catch!`, '#FFD277');
    }
    if (help.remind) {
      const line = this.spark >= 1 ? 'Spark is full! Tap SPARK to break the shield!' : 'Catch the Spark shards, then tap SPARK!';
      this.tips.say(line, { pointAt: this.hud.sparkPos, secs: 4 });
    }
  }

  /** A Spark Burst (ours or the co-pilot's) broke the boss's Spark shield. */
  private shieldBroken(): void {
    this.shieldHelp = null;
    this.cameras.main.shake(400, 0.012);
    playSound(this, 'sfx-explode');
    this.hud.banner('Shield broken!', '#FFD277');
    this.tips.say('The shield is down! Now give it everything!', { mood: 'happy' });
  }

  /** The Magnet Crane drags your ship sideways toward it. */
  private pullTowardBoss(dt: number): void {
    const pull = this.boss?.pull ?? 0;
    if (!pull || this.downed || this.player.destroyed) return;
    const dir = Math.sign(this.boss!.x - this.player.target.x);
    this.player.target = dragTarget(this.player.target, dir * pull * dt, 0, 1, this.bounds);
  }

  // --- Hits -----------------------------------------------------------------------

  private checkHits(): void {
    const robots = this.liveRobots();
    const p = this.player;
    const still = this.bursts.frozen;
    if (p.isBonking) this.bonk(robots);

    // Our bullets and rockets vs robots and the boss
    for (const pool of [this.playerBullets, this.rockets]) {
      for (const b of pool.live()) {
        for (const r of robots) {
          if (!r.active || !canBeHit(r) || b.hits.includes(r) || !circlesOverlap(b.x, b.y, b.radius, r.x, r.y, r.kind.hitRadius)) continue;
          this.fx.hitSpark(b.x, b.y - 6);
          const damage = (b.popcorn ? kernelDamage(b.damage, b.popcorn) : b.damage) * elementMult(b, r.kind.weakTo);
          if (!this.hitRobot(r, damage)) playSound(this, 'sfx-hit');
          if (b.burn) r.ignite(b.burn); // ouch, hot!
          b.hits.push(r);
          if (b.freeze) r.chill(b.freeze); // brr!
          for (const next of this.tricks.zap(b, r, robots)) this.hitRobot(next, b.damage * (b.zap?.share ?? 1) * elementMult(b, next.kind.weakTo)); // lightning hops on
          if (--b.pierce <= 0) {
            if (b.missile) this.missileBoom(b, robots, true, false);
            this.spent(b, pool);
            break;
          }
        }
        const boss = this.boss;
        if (!b.active || !boss || b.hits.includes(boss)) continue;
        // A boss's parts (armor plates, arm cannons) are hit before its core
        if (this.bossFight?.shotPart(b, true)) {
          if (b.missile) this.missileBoom(b, robots, true, true);
          this.spent(b, pool, boss);
          continue;
        }
        if (boss.solid && circlesOverlap(b.x, b.y, b.radius, boss.x, boss.y, boss.radius)) {
          if (b.missile) this.missileBoom(b, robots, true, true);
          for (const next of this.tricks.zap(b, boss, robots)) this.hitRobot(next, b.damage * (b.zap?.share ?? 1) * elementMult(b, next.kind.weakTo));
          this.spent(b, pool, boss);
          this.fx.hitSpark(b.x, b.y - 6);
          if (boss.vulnerable) {
            this.hitBoss(b.popcorn ? kernelDamage(b.damage, b.popcorn) : b.damage);
            if (b.burn) this.bossFire = ignite(this.bossFire, b.burn);
            playSound(this, 'sfx-hit');
          } else if (boss.guarded) {
            this.bossFight?.clink(b.x, b.y); // a weak point is still on: it bounces off
          }
        }
      }
    }
    // Saws: the Wrench Saw and Saw Bots bite whatever they touch
    this.chew(p.blades(), robots, true);
    if (this.crew) this.checkRemoteShots(robots);

    // Robot bullets vs us (and, just for show, vs the co-pilots' ships)
    const them = this.crew?.living() ?? [];
    for (const b of this.enemyBullets.live()) {
      const guard = [p, ...them.map((s) => s.ship)].find((ship) => ship.isGuarding && guardEats(ship, b, b.radius));
      if (guard) {
        guard.guardAte(); // a Bubble Guard ate it. Yum!
        this.fx.hitSpark(b.x, b.y);
        playSound(this, 'sfx-bubble-eat');
        b.kill();
        continue;
      }
      if (!p.destroyed) {
        const touch = b.radius + p.hitRadius;
        const dist = Math.hypot(b.x - p.x, b.y - p.y);
        if (dist <= touch && p.isDashing) {
          b.close = true; // we zipped right through it: that's a close call, once it's clear
          continue;
        }
        if (dist <= touch && still) {
          this.fx.hitSpark(b.x, b.y); // frozen solid: it just crumbles
          b.kill();
          continue;
        }
        if (dist <= touch) {
          b.kill();
          this.damageShip(T.BULLET_DAMAGE * this.worldDiff.punch);
          continue;
        }
        // Not a hit. Close? Flown clear after being close? That's a close call.
        const step = closeCallStep(b.close, dist, touch);
        b.close = step.close;
        if (step.closeCall) this.closeCall(b.x, b.y);
        if (dist < HEART_TIP_DIST) this.tips.once(this.profile, 'heart', { secs: 4 });
      }
      if (them.some((s) => circlesOverlap(b.x, b.y, b.radius, s.x, s.y, s.ship.hitRadius))) {
        b.kill(); // their iPad decides if it hurt
      }
    }

    // Flying robots (and the boss) crashing into us. Ground robots drive underneath.
    if (p.isFlashing || p.destroyed) return;
    if (this.boss?.solid && circlesOverlap(this.boss.x, this.boss.y, this.boss.radius * 0.85, p.x, p.y, p.hitRadius)) {
      this.damageShip(T.CRASH_DAMAGE * this.worldDiff.punch);
      return;
    }
    // A boss's signature move (a lunging jaw, a sweeping beam) bonks us
    const bonk = this.bossFight?.touchesShip(p.x, p.y, p.hitRadius) ?? 0;
    if (bonk > 0) {
      this.damageShip(bonk * this.worldDiff.punch);
      return;
    }
    for (const r of robots) {
      if (!r.active || r.kind.ground) continue;
      if (r.kind.bumper) {
        // A bumper car doesn't crash: it bounces (its whole rubber ring counts)
        if (circlesOverlap(r.x, r.y, r.kind.hitRadius, p.x, p.y, p.hitRadius) && this.bumpInto(r)) break;
        continue;
      }
      if (circlesOverlap(r.x, r.y, r.kind.hitRadius * 0.8, p.x, p.y, p.hitRadius)) {
        this.hitRobot(r, T.CRASH_HURTS_ROBOT);
        this.damageShip(T.CRASH_DAMAGE * this.worldDiff.punch);
        break;
      }
    }
  }

  /**
   * A shot has done all its hitting: it's gone. A kernel pops instead, and a
   * boomerang that hit a boss (`target`) bounces off it and heads home.
   */
  private spent(b: Bullet, pool: BulletPool, target?: object): void {
    if (b.boomerang && target) return b.bounceOff(target);
    if (target) b.hits.push(target); // (so the little shots don't all hit the boss again)
    if (b.popcorn) this.tricks.pop(b, pool);
    else if (b.splits > 0 && !b.missile) this.tricks.split(b, pool); // a Wishbone Chip: snap!
    else b.kill();
  }

  /** We hit a robot: it takes the damage here, and (in co-op) on the co-pilot's iPad too. Returns true if it burst. */
  private hitRobot(r: Robot, damage: number, flash = true): boolean {
    if (!canBeHit(r)) return false; // a ground target still off the screen
    this.net?.hits.add(r.id, damage);
    const burst = r.hit(damage, flash);
    if (burst) this.scrapRobot(r);
    return burst;
  }

  /** We hit the boss (it must be able to take hits). */
  private hitBoss(damage: number): void {
    if (!this.boss?.vulnerable) return;
    if (this.net) this.net.hits.boss += damage;
    this.boss.hit(damage);
  }

  /** The co-pilots' bullets (and saws) make sparks on robots here. The real hits come from their iPads. */
  private checkRemoteShots(robots: Robot[]): void {
    const boss = this.boss;
    for (const pool of [this.remoteShots, this.remoteRockets]) {
      for (const b of pool.live()) {
        for (const r of robots) {
          if (!r.active || !canBeHit(r) || b.hits.includes(r) || !circlesOverlap(b.x, b.y, b.radius, r.x, r.y, r.kind.hitRadius)) continue;
          this.fx.hitSpark(b.x, b.y - 6);
          b.hits.push(r);
          if (b.freeze) r.chill(b.freeze);
          this.tricks.zap(b, r, robots);
          if (--b.pierce <= 0) {
            if (b.missile) this.missileBoom(b, robots, false, false);
            this.spent(b, pool);
            break;
          }
        }
        if (!b.active || !boss || b.hits.includes(boss)) continue;
        if (this.bossFight?.shotPart(b, false)) {
          if (b.missile) this.missileBoom(b, robots, false, true);
          this.spent(b, pool, boss);
          continue;
        }
        if (boss.solid && circlesOverlap(b.x, b.y, b.radius, boss.x, boss.y, boss.radius)) {
          if (b.missile) this.missileBoom(b, robots, false, true);
          this.tricks.zap(b, boss, robots);
          this.spent(b, pool, boss);
          this.fx.hitSpark(b.x, b.y - 6);
        }
      }
    }
    for (const them of this.crew?.living() ?? []) this.chew(them.ship.blades(), robots, false);
  }

  /**
   * A missile went BOOM where it hit. Robots close to the bang get hit by the
   * blast too (not the one it hit head-on), and so does the boss if the bang
   * reaches it. `mine` is false for the co-pilot's missiles: here they only
   * make the bang, because their iPad sends the real hits.
   */
  private missileBoom(b: Bullet, robots: Robot[], mine: boolean, hitBossHeadOn: boolean): void {
    const m = b.missile!;
    this.fx.blast(b.x, b.y, m.blastRadius);
    playSound(this, 'sfx-boom');
    if (!mine) return;
    const near = robots
      .filter((r) => r.active && !b.hits.includes(r))
      .map((robot) => ({ x: robot.x, y: robot.y, radius: robot.kind.hitRadius, robot }));
    for (const target of blastHits(b, m.blastRadius, near)) this.hitRobot(target.robot, m.blastDamage);
    const boss = this.boss;
    if (!hitBossHeadOn && boss?.vulnerable && circlesOverlap(b.x, b.y, m.blastRadius, boss.x, boss.y, boss.radius)) {
      this.hitBoss(m.blastDamage);
    }
    this.bossFight?.blast(b, m.blastRadius, m.blastDamage); // and the boss's parts
  }

  /**
   * SAWS: each blade bites every robot touching it (and the boss), a few
   * times a second. Bites go through hitRobot / hitBoss like bullets do.
   * A blade that eats shots also chews up robot bullets that touch it.
   * `mine` is false for the co-pilot's saws: they just make sparks here.
   */
  private chew(blades: Blade[], robots: Robot[], mine: boolean): void {
    const boss = this.boss;
    for (const blade of blades) {
      const touching = robots.filter((r) => r.active && bladeTouches(blade, { x: r.x, y: r.y, radius: r.kind.hitRadius }));
      const onBoss = !!boss?.solid && bladeTouches(blade, { x: boss.x, y: boss.y, radius: boss.radius });
      if ((touching.length > 0 || onBoss) && blade.tryBite()) {
        for (const r of touching) {
          // Sparks fly where the blade meets the robot
          this.fx.hitSpark((blade.x + r.x) / 2, (blade.y + r.y) / 2);
          if (blade.freeze) r.chill(blade.freeze);
          if (mine) this.hitRobot(r, blade.damage * elementMult(blade, r.kind.weakTo));
        }
        if (onBoss && boss) {
          this.fx.hitSpark(blade.x, blade.y - blade.radius * 0.7);
          if (mine) this.hitBoss(blade.damage);
          this.bossFight?.bite(blade, mine); // and the boss's parts
        }
        if (mine) playSound(this, 'sfx-saw-bite');
      }
      if (!blade.eatsShots) continue;
      for (const b of this.enemyBullets.live()) {
        if (!bladeTouches(blade, { x: b.x, y: b.y, radius: b.radius })) continue;
        this.fx.hitSpark(b.x, b.y);
        b.kill();
      }
    }
  }

  private damageShip(damage: number): void {
    const before = this.player.hitsTaken;
    if (this.player.hurt(damage) > 0) this.run.armorLost = true;
    if (this.player.hitsTaken > before) {
      this.run.hits++;
      if (this.streak.hit()) {
        this.hud.floatText(this.player.x, this.player.y - 70, 'Streak lost!', '#FF9F8F');
        playSound(this, 'sfx-streak-lost');
      }
    }
    if (!this.player.destroyed || this.downed || this.rebootIn > 0) return;
    this.bursts.stop(this.mySeat);
    if (this.net) this.coopDown();
    else this.shipDown();
  }

  /** A robot bullet whooshed past our ship's heart without touching it (src/systems/closeCalls.ts). */
  private closeCall(x: number, y: number): void {
    this.run.closeCalls++;
    this.addSpark(SPARK_PER_CLOSE_CALL);
    if (!this.endless && this.streak.closeCall()) this.streakFull();
    this.fx.hitSpark(x, y);
    playSound(this, 'sfx-close-call');
    if (cheerFor(this.run.closeCalls)) this.hud.floatText(this.player.x, this.player.y - 70, `Close calls ×${this.run.closeCalls}!`, '#43EDFF');
    this.tips.once(this.profile, 'closeCall');
  }

  /** A robot is destroyed: pop, bolts everywhere, and it drops its scrap. */
  private scrapRobot(r: Robot): void {
    const { kind } = r;
    if (kind.lantern) return this.lightLantern(r); // lanterns don't burst: they light up
    this.fx.burst(r.x, r.y, displaySize(kind.sprite)[0]);
    this.night?.flash(r.x, r.y, displaySize(kind.sprite)[0]);
    playSound(this, 'sfx-explode');
    this.pop(r);

    // Treasure levels pay extra scrap, until you've cleared them once
    const bonus = progressOf(this.profile).levelsDone.includes(this.levelId) ? 1 : (this.level.scrapBonus ?? 1);
    const { big, small } = scrapPickups(kind.scrap * this.diff.scrapMult * bonus);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', r.x, r.y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', r.x, r.y, SCRAP_SMALL);
    if (r.gift) {
      // December: a robot with a bow drops a present full of scrap
      const present = presentFor(kind.armor);
      this.pickups.spawn(present.kind, r.x, r.y, present.scrap);
    }
    this.dropLoot(r);
    if (kind.jar === 'glow-bugs') this.bugs.release(r.x, r.y);
    if (kind.jar === 'star') this.freeStar(r.x, r.y);
    for (const drop of kind.drops ?? []) if (Math.random() < drop.chance) this.pickups.spawn(drop.kind, r.x, r.y);
    const boost = boostDrop(r.carries, kind.armor, Math.random(), Math.random()); // a carrier always drops its power-up; tough robots, rarely
    if (boost) this.pickups.spawn(boost, r.x, r.y);

    this.run.scrapped++;
    this.addSpark(T.SPARK_PER_ROBOT);
    if (r.tag && !this.run.tagged.includes(r.tag)) {
      this.run.tagged.push(r.tag);
      this.checkSecrets();
    }

    // Wiped out a whole formation? Bonus!
    const group = r.group;
    if (group) {
      group.destroyed++;
      if (group.wipedOut && group.size >= T.BONUS_MIN_GROUP) {
        this.run.wiped++;
        const bonus: PickupKind = this.run.wiped % T.POWER_EVERY_FORMATIONS === 0 ? 'power' : 'scrap-big';
        this.pickups.spawn(bonus, r.x, r.y, bonus === 'scrap-big' ? SCRAP_BIG : 0);
        // Two formations finished at once? Lift the second message so they don't overlap
        const lift = this.time.now - this.lastBonusAt < 700 ? 46 : 0;
        this.lastBonusAt = this.time.now;
        this.hud.floatText(r.x, r.y - 30 - lift, 'Formation bonus!', '#FFD277');
      }
    }
    this.removeRobot(r);
    if (kind.split) this.splitRobot(r.x, r.y, r.id, kind.split);
  }

  /** A Magpie Bot drops everything it stole, plus a bonus. */
  private dropLoot(r: Robot): void {
    const loot = this.magpies.remove(r);
    if (loot <= 0) return;
    const { big, small } = scrapPickups(loot);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', r.x, r.y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', r.x, r.y, SCRAP_SMALL);
    this.hud.floatText(r.x, r.y - 30, 'Got it back!', '#FFD277');
  }

  /**
   * An unlit lantern was shot: it lights up, and stays lit as it scrolls by
   * (src/systems/light.ts). It pays a little scrap, and lighting every one in
   * the level pays a bonus on the results screen.
   */
  private lightLantern(r: Robot): void {
    if (r.lit) return;
    r.light();
    this.night?.flash(r.x, r.y, 160);
    this.fx.hitSpark(r.x, r.y);
    playSound(this, 'sfx-lantern');
    this.lamp?.topUp('lantern');
    if (this.blackouts.lanternLit()) {
      this.thanks(r.x, r.y, CLAP_BONUS, 'You beat the clap! Lights on!');
    }
    for (let i = 0; i < scrapPickups(r.kind.scrap * this.diff.scrapMult).small; i++) this.pickups.spawn('scrap', r.x, r.y, SCRAP_SMALL);
    if (!this.run.lanterns.includes(r.id)) this.run.lanterns.push(r.id);
    const lit = this.run.lanterns.length;
    const all = lit >= this.lanternsInLevel;
    this.hud.floatText(r.x, r.y - 40, all ? 'Every lantern lit!' : `Lantern ${lit} of ${this.lanternsInLevel}`, '#FFD27A');
  }

  /**
   * Some robots pop into smaller ones (the Cube Bot's Cubelets). The pieces get
   * names made from the old robot's name, so co-op iPads agree on them.
   */
  private splitRobot(x: number, y: number, id: string, split: NonNullable<Robot['kind']['split']>): void {
    if (this.boss?.gone) return; // the boss is beaten: no new robots now
    const middle = splitCenter(x, y, split.count, GAME_W); // on the screen, so you see the pop
    for (const piece of splitPieces(split.count)) {
      this.spawnRobot(split.enemy, middle.x + piece.x, middle.y + piece.y, 'cross', piece.side, null, splitRobotId(id, piece.n));
    }
  }

  /**
   * Some robots (Coral Deep's Puffer Bot) POP into a ring of shots when scrapped.
   * Not once the level is won or the boss is beaten: then everything just bursts.
   */
  private pop(r: Robot): void {
    const ring = r.kind.popRing;
    if (!ring || this.ending || this.boss?.dying || this.boss?.gone) return;
    fireRing(this.enemyBullets, r, ring.bulletSpeed * this.worldDiff.bulletSpeed, ring.count);
  }

  /** A clue for a secret just showed up (a tagged robot, a spark key, a cracked wall): Cadets get a hint from the droid. */
  private clueHint(tag: string): void {
    const hint = this.level.tagHints?.[tag];
    if (hint && this.profile.difficulty === 'cadet' && !this.run.tagged.includes(tag)) this.tips.say(hint);
  }

  /** Grabbed a spark key or flew through a cracked wall: one more clue toward a secret. */
  private foundClue(tag: string, x: number, y: number): void {
    if (this.run.tagged.includes(tag)) return;
    this.run.tagged.push(tag);
    // Keys and walls can sit near the edge: nudge the words in so they all fit on the screen
    const middleX = Phaser.Math.Clamp(x, 200, GAME_W - 200);
    this.hud.floatText(middleX, y - 50, clueText(this.level, tag, this.run.tagged), '#FFD277');
    playSound(this, 'sfx-pickup-power');
    this.checkSecrets();
  }

  /** Did that complete a secret? Then its secret level opens on the map, saved straight away. */
  private checkSecrets(): void {
    const campaign = progressOf(this.profile); // (Midnight keeps its own secrets)
    for (const secret of newlyFoundSecrets(this.level.secrets, this.run.tagged, campaign.secretsFound)) {
      campaign.secretsFound.push(secret.id);
      if (!campaign.levelsOpen.includes(secret.destination)) campaign.levelsOpen.push(secret.destination);
      // What to say depends on where it leads (maybe somewhere still hidden: see secretNews)
      const news = secretNews(secret, campaign.secretsFound, WORLDS, getLevel(secret.destination).name);
      this.run.found.push(...news.results);
      commit();
      this.hud.banner('Secret found!', '#FFD277');
      playSound(this, 'sfx-level-clear');
      this.tips.say(news.droid);
    }
  }

  // --- Pickups ----------------------------------------------------------------------

  private updatePickups(dt: number): void {
    const p = this.player;
    for (const item of this.pickups.live()) {
      if (!item.step(dt, p, this.downed ? 0 : this.diff.magnet, this.ending || p.isMagnet || this.bursts.storming)) {
        item.setActive(false).setVisible(false);
        continue;
      }
      if (!this.downed && circlesOverlap(item.x, item.y, T.COLLECT_RADIUS, p.x, p.y, 0)) this.collect(item);
    }
  }

  private collect(item: Pickup): void {
    item.setActive(false).setVisible(false);
    const p = this.player;
    switch (item.kind) {
      case 'scrap':
        this.gotScrap(item.value);
        playSound(this, 'sfx-pickup-scrap');
        break;
      case 'scrap-big':
        this.gotScrap(item.value);
        this.hud.floatText(p.x, p.y - 60, `+${item.value}`, '#FFD277');
        playSound(this, 'sfx-pickup-scrap');
        break;
      case 'power':
        if (p.powerUp()) {
          this.hud.floatText(p.x, p.y - 60, 'Power up!', '#43EDFF');
          this.tips.once(this.profile, 'powerUp');
        } else {
          this.gotScrap(SCRAP_BIG); // already at full power: have some scrap instead
          this.hud.floatText(p.x, p.y - 60, `Max power! +${SCRAP_BIG}`, '#43EDFF');
        }
        playSound(this, 'sfx-pickup-power');
        break;
      case 'shield':
        p.refillShield();
        this.hud.floatText(p.x, p.y - 60, 'Shield full!', '#8FD8FF');
        playSound(this, 'sfx-pickup-power');
        break;
      case 'repair':
        p.repair(T.REPAIR_POINTS);
        this.hud.floatText(p.x, p.y - 60, `+${T.REPAIR_POINTS} armor`, '#E46A53');
        playSound(this, 'sfx-pickup-power');
        break;
      case 'spark-shard':
        this.addSpark(T.SPARK_PER_SHARD);
        this.lamp?.topUp('shard');
        this.hud.floatText(p.x, p.y - 60, 'Spark!', '#FFD277');
        playSound(this, 'sfx-pickup-power');
        break;
      case 'night-log':
        this.collectLog(NIGHT_LOGS[item.value]);
        break;
      case 'full-blast':
      case 'shimmer-shell':
      case 'zoom-juice':
        this.grabBoost(item.kind);
        break;
      case 'present':
      case 'present-big':
        this.gotScrap(item.value);
        this.run.presents = (this.run.presents ?? 0) + 1;
        this.hud.floatText(p.x, p.y - 60, `A present! +${item.value}`, '#FF4426');
        playSound(this, 'sfx-pickup-power');
        break;
    }
  }

  /** A rare power-up! It only changes our own ship. In co-op, the co-pilot's iPad is told so it draws our ship right. */
  private grabBoost(kind: BoostKind): void {
    const boost = BOOSTS[kind];
    this.player.startBoost(kind);
    this.hud.banner(`${boost.name}!`, toHex(boost.color));
    playSound(this, boost.sound);
    this.tips.once(this.profile, BOOST_TIPS[kind]);
    this.net?.send({ type: 'boost', kind });
  }

  /** A Night-Light Log is yours for good, saved straight away (like a secret). */
  private collectLog(chip: NightLog | undefined): void {
    const owned = progressOf(this.profile).memoryChips;
    if (!chip || owned.includes(chip.id)) return;
    owned.push(chip.id);
    commit();
    this.hud.banner('Night-Light Log!', '#E3D2FF');
    playSound(this, 'sfx-pickup-power');
    this.tips.say("A page of Dot's diary! Read it from the galaxy map.");
  }

  // --- Spark Burst ------------------------------------------------------------------

  private addSpark(amount: number): void {
    const wasFull = this.spark >= 1;
    this.spark = Math.min(1, this.spark + amount);
    // The first time the meter fills, the droid points at the button
    if (!wasFull && this.spark >= 1) this.tips.once(this.profile, 'spark', { pointAt: this.hud.sparkPos, secs: 5 });
  }

  /** Full Spark meter: set off the Burst this pilot picked in the Workshop (src/data/bursts.ts). */
  private sparkBurst(): void {
    if (this.downed || this.player.destroyed || !this.scene.isActive()) return;
    if (this.spark < 1) {
      playSound(this, 'sfx-ui-error');
      return;
    }
    this.spark = 0;
    this.night?.sparkBurst(); // daylight for a moment
    this.cameras.main.flash(350, 255, 240, 190);
    const burst = this.bursts.start(this.mySeat, this.player, this.profile.loadout.burst, true);
    if (burst.id === 'nova') this.nova();
    // Lord Snooze's Spark shield: a Spark Burst (any kind) is the only thing that breaks it
    if (this.boss?.breakShield()) this.shieldBroken();
    if (!this.boss?.shielded) this.hud.banner(burst.id === 'nova' ? 'Spark Burst!' : `${burst.name}!`, toHex(burst.color));
    this.net?.send({ type: 'spark', burst: burst.id });
    this.megaBurst(this.mySeat);
  }

  /** Co-op: did that Burst go off together with a friend's? Then it's a MEGA BURST (src/systems/teamwork.ts). */
  private megaBurst(seat: number): void {
    if (!this.net) return;
    const pair = this.team.burst(seat, performance.now() / 1000);
    if (!pair) {
      // A friend went first: be quick!
      if (seat !== this.mySeat && this.spark >= 1 && !this.player.destroyed) this.tips.sayNow(`${this.nameOf(seat)} set off a Burst! Quick, do yours too!`);
      return;
    }
    this.cameras.main.flash(500, 255, 250, 220);
    this.cameras.main.shake(450, 0.014);
    playSound(this, 'sfx-mega-burst');
    this.hud.banner('MEGA BURST!', '#FFF3B0');
    for (const who of pair) {
      const ship = who === this.mySeat ? this.player : this.crew?.get(who)?.ship;
      if (!ship) continue;
      for (let i = 0; i < 3; i++) {
        const ring = this.add.circle(ship.x, ship.y, 60).setStrokeStyle(14 - i * 4, Phaser.Display.Color.HexStringToColor(seatColor(who)).color).setDepth(43);
        this.tweens.add({ targets: ring, scale: 16, alpha: 0, duration: 900, delay: i * 130, ease: 'Cubic.easeOut', onComplete: () => ring.destroy() });
      }
    }
    this.bulletsToScrap(); // for everybody, even a pilot who was just watching
    if (!pair.includes(this.mySeat)) return; // the two who did it send the hits, half each
    const { noseDamage } = this.player;
    for (const r of this.liveRobots()) if (r.x > 0 && r.x < GAME_W && r.y > 0 && r.y < GAME_H) this.hitRobot(r, megaDamage(noseDamage));
    this.bossFight?.spark(megaBossDamage(noseDamage));
    this.hitBoss(megaBossDamage(noseDamage));
  }

  /** Every robot bullet on the screen turns into a bit of scrap for us (up to SUNUP_SCRAP of them; the rest just pop). */
  private bulletsToScrap(mine = true): void {
    this.enemyBullets.live().forEach((b, i) => {
      if (mine && i < SUNUP_SCRAP) this.pickups.spawn('scrap', b.x, b.y, SCRAP_SMALL);
      this.fx.hitSpark(b.x, b.y);
      b.kill();
    });
  }

  /** The Nova: blast every robot on the screen (and the boss), and pop every bullet. */
  private nova(): void {
    this.cameras.main.shake(250, 0.008);
    const { noseDamage } = this.player;
    // Robots first, THEN the bullets, so a Puffer Bot popping can't hurt you
    for (const r of this.liveRobots()) {
      const onScreen = r.x > 0 && r.x < GAME_W && r.y > 0 && r.y < GAME_H;
      if (onScreen) this.hitRobot(r, novaDamage(noseDamage));
    }
    for (const b of this.enemyBullets.live()) {
      this.fx.hitSpark(b.x, b.y);
      b.kill();
    }
    this.bossFight?.spark(novaBossDamage(noseDamage)); // it knocks the boss's parts too
    this.hitBoss(novaBossDamage(noseDamage));
  }

  // --- Checkpoints, winning and losing ------------------------------------------------

  private reachCheckpoint(time: number): void {
    this.hud.banner('Checkpoint!');
    playSound(this, 'sfx-pickup-power');
    this.tips.once(this.profile, 'checkpoint');
    if (this.net) return; // co-op checkpoints are only for this go (Missions' "Continue!" is for flying alone)
    progressOf(this.profile).checkpoint = { level: this.levelId, time, armor: this.player.armor, stars: this.stars };
    commit();
  }

  private checkLevelEnd(dt: number): void {
    if (this.downed) return;
    if (this.endless) return this.endlessGuardGone(); // Endless never ends by winning
    if (!this.ending) {
      // In co-op the host decides when the level is won, and tells the guest
      if (this.net && !this.net.isHost) return;
      // A boss level ends when the boss is beaten. A level with a time limit ends when the clock hits zero.
      // Any other level ends once every wave is scrapped or gone (or the time is up).
      let won = (this.timeline.allWavesSent && this.liveRobots().length === 0) || this.timeline.time >= this.level.lengthSecs;
      if (this.level.timeLimit) won = this.timeline.time >= this.level.lengthSecs;
      if (this.level.boss) won = this.boss?.gone === true;
      if (won) {
        this.net?.send({ type: 'clear' });
        this.winLevel();
      }
      return;
    }
    this.endIn -= dt;
    if (this.endIn <= 0 && this.pickups.live().length === 0) {
      const report: RunReport = { ...this.run, levelId: this.levelId, secs: this.timeline.time - this.startedAt, stars: this.stars, lanternsInLevel: this.lanternsInLevel, hasStar: starHolder(this.level) !== 'nobody' };
      if (this.coopWorld && this.flewWith.length > 0) report.partner = crewLine(this.flewWith);
      this.scene.start('Results', report);
    }
  }

  /** Endless: once its guard is beaten and gone, clear it away and warp on to the next world. */
  private endlessGuardGone(): void {
    if (!this.boss?.gone) return;
    this.boss.destroy();
    this.boss = null;
    this.bossFight = null;
    this.endless?.bossBeaten();
  }

  private winLevel(): void {
    if (this.ending || this.downed) return;
    if (this.rebootIn > 0) this.finishReboot(); // nobody misses the party
    this.ending = true;
    this.endIn = T.LEVEL_END_DELAY;
    this.enemyBullets.clear();
    this.twinkleThanks();
    this.lampThanks();
    this.hud.banner(this.level.timeLimit ? "Time's up!" : 'Level clear!', '#FFD277');
    playSound(this, 'sfx-level-clear');
    music.play(this, 'victory');
  }

  /** Out of armor. Burst into scrap, then offer to try again from the checkpoint. */
  private shipDown(): void {
    this.downed = true;
    const p = this.player;
    for (let i = 0; i < 3; i++) {
      this.time.delayedCall(i * 140, () => this.fx.burst(p.x + Phaser.Math.Between(-30, 30), p.y + Phaser.Math.Between(-30, 30), 120));
    }
    p.hide();
    playSound(this, 'sfx-explode');
    this.cameras.main.shake(400, 0.012);
    this.enemyBullets.clear();

    const kept = scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    const lost = this.run.collected - kept;
    const carry: RunCarry = { ...this.run, collected: kept };
    const checkpoint = this.timeline.checkpointBefore(this.timeline.time);
    this.time.delayedCall(1400, () => {
      if (this.endless) return this.endless.finish(this.run); // Endless: knocked out, the run is over
      this.scene.pause();
      music.duck(true);
      this.scene.launch('Downed', { levelId: this.levelId, checkpoint, carry, lost, stars: this.stars });
    });
  }

  /**
   * Leaving from the pause menu: keep this run's scrap (by the same rule as going down).
   * The last checkpoint stays saved, so Missions can offer "Continue!".
   */
  bankAndQuit(): void {
    if (this.downed) return; // the Downed screen handles it
    if (this.endless) return this.endless.bank(this.run); // Endless: the run counts (scrap, best score)
    const kept = scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    this.profile.scrap += kept;
    countRun(this.profile, { robots: this.run.scrapped, scrap: kept, closeCalls: this.run.closeCalls, presents: this.run.presents }); // (new paints show in the Paint Shop)
    commit();
  }

  // --- Pause ----------------------------------------------------------------------

  pauseGame(): void {
    if (this.downed || this.pauses.has(this.mySeat)) return;
    if (!this.pauses.paused && !this.scene.isActive()) return; // (another screen has the level paused)
    this.net?.send({ type: 'pause' });
    this.changePauses(() => this.pauses.pause(this.mySeat));
  }

  /**
   * The Pause screen's Resume button. In co-op, the co-pilots carry on too,
   * unless one of them is still pausing: then we wait for them.
   * (The Pause screen closes itself first, so it can open again as "<name> paused".)
   */
  resumeFromPause(): void {
    this.pauseShown = null; // (it closed itself)
    this.net?.send({ type: 'resume' });
    this.changePauses(() => this.pauses.resume(this.mySeat));
  }

  /**
   * Someone started or stopped pausing (us, or a co-pilot): pause, resume, or
   * change the pause screen to match. The level is paused exactly while
   * anyone is pausing.
   *
   * Phaser pauses, resumes and opens screens at the start of the next frame,
   * in the order we asked. So we go by who's pausing, never by whether the
   * scene looks paused yet: a co-pilot can pause and leave in the same moment.
   */
  private changePauses(change: () => void): void {
    const before = this.pauses.paused;
    change();
    const after = this.pauses.paused;
    if (!before && after) {
      this.scene.pause();
      music.duck(true);
      this.net?.resetClock();
    }
    if (after) this.showPauseScreen();
    if (before && !after) {
      this.scene.stop('Pause');
      this.pauseShown = null;
      music.duck(false);
      this.net?.resetClock();
      this.scene.resume();
    }
  }

  /** Opens the right pause screen (our own, or "<name> paused"), unless it's already showing. */
  private showPauseScreen(): void {
    const screen = this.pauses.screenFor(this.mySeat);
    if (screen === null || screen === this.pauseShown) return;
    this.pauseShown = screen;
    if (screen === 'mine') this.scene.launch('Pause', { coop: this.net !== null, others: this.crew?.size });
    else this.scene.launch('Pause', { partner: this.nameOf(screen) });
  }

  /** Co-op: leaving the mission from the Pause screen. The co-pilots keep flying. */
  leaveCoopMission(): void {
    this.net?.send({ type: 'quit' });
    this.bankAndQuit();
  }

  // --- Co-op ------------------------------------------------------------------------

  private startCoop(): void {
    this.mySeat = coop.seat;
    this.net = new CoopLevel({
      myShip: () => ({
        time: Math.round(this.timeline.time * 1000) / 1000,
        x: Math.round(this.player.x),
        y: Math.round(this.player.y),
        armor: Math.round(this.player.armor * 10) / 10,
        alive: !this.player.destroyed,
        nose: this.player.noseLevel,
        tail: this.player.tailMode,
      }),
      bossHealth: () => this.boss?.healthState ?? null,
      levelTime: () => this.timeline.time,
      onTick: (tick, from) => this.partnerTick(tick, from),
      onMessage: (msg, from) => this.partnerSays(msg, from),
      onPilotGone: (seat) => this.pilotGone(seat),
      onCutOff: (why) => this.flyAlone(why),
    });
    // Every co-pilot's ship, side by side with ours
    this.crew = new Crew(this, { shots: this.remoteShots, rockets: this.remoteRockets }, (seat) => this.startSpot(seat), this.layout);
    for (const seat of this.crewSeats) {
      const card = coop.card(seat);
      if (seat !== this.mySeat && card) this.crew.add(seat, card);
    }
    this.flewWith = this.crew.names();
    this.bubbles = new SleepyBubbles(this);
    const shipAt = (seat: number): Point | null => {
      if (seat === this.mySeat) return this.player.destroyed ? this.bubbles?.spot(seat) ?? null : this.player;
      const friend = this.crew?.get(seat);
      return friend?.alive ? friend : this.bubbles?.spot(seat) ?? null;
    };
    this.emotes = new Emotes(this, this.layout, this.mySeat, shipAt, (id) => this.net?.send({ type: 'emote', id }));
  }

  /** A co-pilot's name, for banners. */
  private nameOf(seat: number): string {
    return this.crew?.get(seat)?.pilot.name ?? coop.card(seat)?.name ?? 'Your co-pilot';
  }

  /** A co-pilot's ~15-a-second update: their ship, their hits, and (from the host) the boss. */
  private partnerTick(tick: Tick, from: number): void {
    const ship = this.crew?.get(from) ?? this.welcomeBack(from, tick.time);
    if (!ship) return; // not flying this level with us
    ship.apply(tick);
    for (const [id, damage] of tick.hits) {
      const r = this.robotById.get(id);
      if (r?.active) {
        if (r.hit(damage)) this.scrapRobot(r);
      } else {
        this.net?.hitLater(id, damage);
      }
    }
    if (tick.boss > 0) this.boss?.hit(tick.boss);
    this.bossFight?.partnerHits(tick.partHits);
    const fix = this.boss && this.net ? bossFixFromTick(from, this.net.isHost, this.boss.healthState, tick) : null;
    if (fix) this.boss?.syncTo(fix);
  }

  /**
   * A tick from a co-pilot whose ship isn't here: they dropped out for a
   * moment and came back. They fly with us again if they started this level
   * with us and their clock is still with ours.
   */
  private welcomeBack(seat: number, time: number): RemoteShip | null {
    const card = coop.card(seat);
    if (!this.crew || !card || !this.crewSeats.includes(seat) || outOfStep(time - this.timeline.time)) return null;
    if (!this.flewWith.includes(card.name)) this.flewWith.push(card.name);
    this.hud.banner(`${card.name} is back!`, '#9BE7FF');
    return this.crew.add(seat, card);
  }

  private partnerSays(msg: CoopMsg, from: number): void {
    const name = this.nameOf(from);
    switch (msg.type) {
      case 'flyer':
        this.spawnRobot(msg.enemy, msg.x, msg.y, 'cross', msg.side, null, msg.id);
        break;
      case 'summon':
        this.spawnSummon(msg.n, msg.enemy, msg.count, msg.formation, msg.path, msg.x);
        break;
      case 'bossMove':
        // The host's boss started a signature move: ours does the same (a little late, by half a round trip)
        this.boss?.followMove(msg.phase, msg.slot, { at: msg.at, pace: msg.pace }, coop.rttMs / 2000);
        break;
      case 'spark':
        // Their Spark Burst works on our screen too (the robot damage comes in their ticks)
        this.cameras.main.flash(250, 255, 240, 190);
        this.night?.sparkBurst();
        if (msg.burst === 'nova') for (const b of this.enemyBullets.live()) b.kill();
        {
          const ship = this.crew?.get(from)?.ship;
          if (ship) this.bursts.start(from, ship, msg.burst, false);
        }
        this.hud.banner(`${name}: ${getBurst(msg.burst).name}!`, toHex(getBurst(msg.burst).color));
        if (this.boss?.breakShield()) this.shieldBroken(); // it breaks Lord Snooze's shield on our screen too
        this.megaBurst(from);
        break;
      case 'down': {
        const ship = this.crew?.get(from);
        if (ship?.alive) {
          const { x, y } = ship;
          for (let i = 0; i < 3; i++) this.time.delayedCall(i * 140, () => this.fx.burst(x + Phaser.Math.Between(-30, 30), y + Phaser.Math.Between(-30, 30), 120));
          ship.down();
          this.bursts.stop(from);
          playSound(this, 'sfx-explode');
          this.bubbles?.add(from, { x: msg.x, y: msg.y }, seatColor(from));
          this.hud.banner(`${name} is asleep!`, '#9BE7FF');
          this.tips.once(this.profile, 'wakeUp', { pointAt: { x: msg.x, y: msg.y - 60 } });
        }
        this.checkAllDown();
        break;
      }
      case 'up':
        this.crew?.get(from)?.up({ x: msg.x, y: msg.y });
        this.bubbles?.remove(from);
        break;
      case 'wake':
        // A friend flew over our bubble. Up we get!
        if (msg.seat === this.mySeat && this.rebootIn > 0) {
          this.finishReboot(this.bubbles?.spot(this.mySeat) ?? undefined);
          this.hud.banner(`${name} woke you up!`, seatColor(from));
        }
        break;
      case 'emote':
        this.emotes?.show(from, msg.id);
        break;
      case 'pause':
        // (If we paused too, at the same moment, we keep our own pause screen: it has the Resume button)
        this.changePauses(() => this.pauses.pause(from));
        break;
      case 'resume':
        this.changePauses(() => this.pauses.resume(from));
        break;
      case 'retry':
        this.coopRetry(msg.startAt, msg.crew);
        break;
      case 'clear':
        this.winLevel();
        break;
      case 'quit':
        // The host leaving the mission ends it for everyone (the host keeps the clock); anyone else just goes
        if (from === HOST_SEAT) this.flyAlone('host-quit');
        else this.pilotGone(from);
        break;
      case 'move':
        {
          const ship = this.crew?.get(from)?.ship;
          ship?.showMove(); // their Zip Dash trail, their Bubble Guard, their twin...
          if (ship?.move?.move.id === 'flare') this.flare(ship.move.move.secs); // robots get dizzy on every iPad
          if (ship?.move?.move.id === 'sunup') this.sunup(false); // the bullets pop on ours too
        }
        break;
      case 'boost':
        // Their rare power-up only changes their ship. Ours copies it, to draw it right (the shimmer, the speed).
        {
          const them = this.crew?.get(from); // whichever co-pilot grabbed it
          if (them) {
            them.ship.startBoost(msg.kind);
            this.hud.floatText(them.x, them.y - 60, `${name}: ${BOOSTS[msg.kind].name}!`, toHex(BOOSTS[msg.kind].color));
          }
        }
        break;
    }
  }

  /** A co-pilot left the mission (or dropped out): their ship goes, and everyone else keeps flying. */
  private pilotGone(seat: number): void {
    const ship = this.crew?.remove(seat);
    if (!ship) return;
    this.bursts.stop(seat);
    this.bubbles?.remove(seat);
    this.hud.banner(`${ship.pilot.name} left. Keep going!`, '#9BE7FF');
    this.changePauses(() => this.pauses.resume(seat)); // don't leave us stuck on their pause screen
    this.checkAllDown(); // maybe everyone still here is down
  }

  /**
   * We can't fly together any more: carry on alone, keeping our scrap.
   *   host-left / lost  – the co-op game is over (the host hung up, or our connection is gone)
   *   host-quit         – the host left this mission (they're back on the map: next mission together)
   *   alone             – (host) every co-pilot left
   *   out-of-step       – our clock drifted too far from the host's to catch up
   */
  private flyAlone(why: CutOff | 'host-quit'): void {
    if (!this.net) return;
    const host = this.nameOf(HOST_SEAT);
    const told = why === 'alone' && this.crew?.size === 0; // "Sam left. Keep going!" is already up
    if (why === 'out-of-step') this.net.send({ type: 'quit' }); // so the others take our ship away
    this.net.stop();
    this.net = null;
    if (this.boss) this.boss.follower = false; // our boss picks its own signature moves now
    this.crew?.destroy();
    this.crew = null;
    this.bubbles?.clear();
    this.emotes?.destroy();
    this.emotes = null;
    if (why === 'host-left' || why === 'lost') coop.leave();
    // If the others' pauses were holding us, don't leave us stuck on their pause screen (ours stays)
    this.changePauses(() => {
      const mine = this.pauses.has(this.mySeat);
      this.pauses.clear();
      if (mine) this.pauses.pause(this.mySeat);
    });
    const lines = {
      'host-left': `${host} left. Keep going!`,
      'host-quit': `${host} left the mission. Keep going!`,
      lost: 'Lost the connection. Keep going!',
      alone: 'Everyone left. Keep going!',
      'out-of-step': `Lost track of ${host}. Keep going!`,
    };
    if (!told) this.hud.banner(lines[why], '#9BE7FF');
  }

  /** Co-op: our ship burst. It reboots in a few seconds, unless everyone else is down too. */
  private coopDown(): void {
    const p = this.player;
    for (let i = 0; i < 3; i++) {
      this.time.delayedCall(i * 140, () => this.fx.burst(p.x + Phaser.Math.Between(-30, 30), p.y + Phaser.Math.Between(-30, 30), 120));
    }
    p.hide();
    playSound(this, 'sfx-explode');
    this.cameras.main.shake(400, 0.012);
    this.rebootIn = REBOOT_SECS;
    this.rebootText = addText(this, GAME_W / 2, this.hud.dashTop - 240, '', 32, '#9BE7FF').setDepth(60);
    const at = bubbleSpot(p, this.bounds);
    this.bubbles?.add(this.mySeat, at, seatColor(this.mySeat));
    this.net?.send({ type: 'down', ...at });
    this.checkAllDown();
  }

  /** Host: is every ship down at once? Then everyone goes back to the checkpoint. */
  private checkAllDown(): void {
    if (!this.net?.isHost || !this.crew || this.crew.size === 0) return;
    const meAlive = this.rebootIn <= 0 && !this.player.destroyed;
    if (!allDown(meAlive, this.crew.all().map((ship) => ship.alive))) return;
    this.coopRetry(this.timeline.checkpointBefore(this.timeline.time), [this.mySeat, ...this.crew.seats()]);
  }

  /** Co-op, every frame: sleeping friends (fly over one to wake them up), and the stickers. */
  private updateTeam(realDt: number): void {
    if (!this.net) return;
    this.emotes?.update(realDt);
    const me = this.player.destroyed || this.downed ? null : this.player;
    for (const seat of this.bubbles?.update(realDt, me, this.mySeat) ?? []) {
      this.net.send({ type: 'wake', seat });
      this.addSpark(WAKE_SPARK);
      playSound(this, 'sfx-wake-up');
      this.hud.floatText(this.player.x, this.player.y - 70, `Wakey wakey, ${this.nameOf(seat)}!`, '#FFE38A');
    }
  }

  /** Counts down our reboot, then brings the ship back. */
  private updateReboot(realDt: number): void {
    if (this.rebootIn <= 0 || this.downed) return;
    this.rebootIn -= realDt;
    this.rebootText?.setText(`Asleep! ${Math.max(1, Math.ceil(this.rebootIn))}\nA friend can fly over and wake you up`);
    if (this.rebootIn <= 0) this.finishReboot();
  }

  /** Our ship comes back: in its usual place, or right where a friend woke it up. */
  private finishReboot(at: Point = this.startSpot(this.mySeat)): void {
    this.rebootIn = 0;
    this.rebootText?.destroy();
    this.rebootText = null;
    this.bubbles?.remove(this.mySeat);
    this.player.revive(at.x, at.y, REBOOT_SAFE_SECS);
    this.net?.send({ type: 'up', x: Math.round(at.x), y: Math.round(at.y) });
    this.hud.banner('Back online!', '#9BE7FF');
  }

  /**
   * Every ship is down: everyone back to the checkpoint (the host decides, and
   * tells everyone). `crew` is who's still flying; robots there are as tough
   * as that many pilots need.
   */
  private coopRetry(startAt: number, crew: number[]): void {
    if (this.downed) return;
    this.downed = true;
    if (this.net?.isHost) this.net.send({ type: 'retry', startAt, crew });
    this.rebootText?.destroy();
    this.rebootText = null;
    this.enemyBullets.clear();
    this.hud.banner(crew.length > 2 ? 'Everyone is down! Back to the checkpoint.' : 'Both ships down! Back to the checkpoint.', '#FF9F8F');
    const kept = scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    const carry: RunCarry = { ...this.run, collected: kept };
    const world = this.coopWorld;
    const flying = crew.includes(this.mySeat);
    this.time.delayedCall(2000, () => {
      const start: LevelStart = { levelId: this.levelId, startAt, carry };
      if (world && flying && coop.ready) start.coop = { world, crew };
      this.scene.restart(start);
    });
  }
}
