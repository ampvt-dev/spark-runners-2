/**
 * SPARK RUNS: one race.
 *
 *   on the line → 3, 2, 1, GO! → racing → finish → your time, your cup → again?
 *
 * You steer by dragging, like in a level, but only left and right. The rules
 * (gates, lamps, Conebots, wind) are in src/systems/race.ts, and the courses
 * are drawn with letters in src/data/races.ts.
 *
 * FLYING ALONE you race one ghost: Vega Vroom, your own best race, or a friend's
 * ghost from a code.
 *
 * RACING TOGETHER (from the co-op lobby): everybody races the same course at
 * the same time. Each iPad flies its own ship and tells the others where it is,
 * ten times a second. Nobody can bump anybody. At the end every iPad sends its
 * whole race, so they all work out the same times.
 */
import Phaser from 'phaser';
import { GAME_W, setupLevelCamera } from '../config/display';
import * as T from '../config/tuning';
import { RACE_COURSES, VEGA, getCourse, type RaceCourse } from '../data/races';
import { getScenery } from '../data/registry';
import { addArt, loadBigArt, tex } from '../game/art';
import { playSound } from '../game/audio';
import { coop } from '../game/coop/coopSession';
import { Effects } from '../game/fx';
import { leaderboardEnabled, sendScore } from '../game/leaderboardClient';
import { music } from '../game/music';
import { NightLayer } from '../game/NightLayer';
import { timeIsUpNow } from '../game/playClock';
import { RaceDash } from '../game/race/RaceDash';
import { RACE_LINE, RaceTrackView } from '../game/race/RaceTrackView';
import { Racer, ghostLoadout } from '../game/race/Racer';
import { SceneryLayers } from '../game/SceneryLayers';
import { activeProfile, commit, shipLookOf } from '../game/session';
import { ShipModel } from '../game/ShipModel';
import { shipPartsFor } from '../game/shipParts';
import { Wind } from '../game/Wind';
import { callsignName } from '../systems/callsigns';
import { HOST_SEAT, seatColor } from '../systems/coop';
import { callsignOf } from '../systems/endless';
import { worldArtFor } from '../systems/worldArt';
import { boardOfCourse, raceScore, rankText } from '../systems/leaderboard';
import { earnCosmetics } from '../systems/milestones';
import { dragTarget, stepToward } from '../systems/motion';
import { CUP_NAMES, GhostRun, RACE, RaceRun, fromBits, raceTime, recordRace, timeText, toBits, touches, trackOf, vegaRun, vegaTime, windAtSpot, type RaceResult, type Track } from '../systems/race';
import { readGhostCode } from '../systems/raceCode';
import type { Profile } from '../systems/save';
import { DroidTips } from '../ui/DroidTips';
import { SIDEWAYS } from '../ui/screenWatch';
import { showAllDoneCard } from '../ui/playTimeCards';
import { addText, box, Button } from '../ui/widgets';

/** Whose ghost you race when you fly alone. */
export type Rival = 'vega' | 'mine' | 'friend';

export interface RaceStart {
  course?: string;
  rival?: Rival;
  crew?: number[]; // racing together: the seats on the starting line
}

type Phase = 'line' | 'countdown' | 'racing' | 'done';

/** Props and ground go by this much faster than in a level (race speed ÷ level speed). */
const HURRY_PER_SPEED = 1 / 150;
const BOUNDS = { ...T.SHIP_BOUNDS, maxY: RACE_LINE };
/** Racing together: don't wait longer than this for a slow iPad. */
const LINE_WAIT = 8;
const SAY_READY_EVERY = 0.5; // say "I'm here" again, in case somebody's iPad was still loading
const TELL_EVERY = 0.1; // seconds between "here I am" messages

/** A friend racing on another iPad. */
interface Live {
  racer: Racer;
  d: number;
  x: number;
  v: number;
  time: number | null; // their finishing time
}

export class RaceScene extends Phaser.Scene {
  private profile!: Profile;
  private course!: RaceCourse;
  private track!: Track;
  private rival: Rival = 'vega';
  private crew: number[] | null = null;
  private phase: Phase = 'line';
  private run!: RaceRun;
  private ship!: ShipModel;
  private shipX = GAME_W / 2;
  private targetX = GAME_W / 2;
  private lift = 0; // the ship flies off up the screen after the finish
  private view!: RaceTrackView;
  private scenery!: SceneryLayers;
  private night: NightLayer | null = null;
  private wind: Wind | null = null;
  private dash!: RaceDash;
  private fx!: Effects;
  private tips!: DroidTips;
  private ghost: GhostRun | null = null;
  private ghostShip: Racer | null = null;
  private live = new Map<number, Live>();
  private onLine = new Set<number>(); // racing together: who's ready
  private count = 0; // seconds until GO (or since we got to the line)
  private lastBeep = 0;
  private tellIn = 0;
  private dragPointerId: number | null = null;
  private lastX = 0;
  private stopped = false; // paused
  private card: { destroy(): void }[] = [];
  private lastBanner: Phaser.GameObjects.Text | null = null;
  private won: (RaceResult & { earned: string[] }) | null = null;
  private keys?: Record<'left' | 'right' | 'a' | 'd', Phaser.Input.Keyboard.Key>;

  constructor() {
    super('Race');
  }

  preload(): void {
    const { course } = (this.sys.settings.data ?? {}) as RaceStart;
    const scenery = getScenery(getCourse(course ?? RACE_COURSES[0].id).scenery);
    loadBigArt(this, [...(scenery.mid ? [scenery.ground, scenery.mid] : [scenery.ground]), ...worldArtFor(null, scenery)]);
  }

  create(data: RaceStart = {}): void {
    const layout = setupLevelCamera(this);
    this.profile = activeProfile();
    this.course = getCourse(data.course ?? RACE_COURSES[0].id);
    this.track = trackOf(this.course);
    this.rival = data.rival ?? 'vega';
    this.crew = data.crew && coop.active ? data.crew : null;
    this.run = new RaceRun(this.track);
    this.shipX = this.targetX = this.startX();
    this.lift = 0;
    this.live = new Map();
    this.onLine = new Set();
    this.card = [];
    this.lastBanner = null;
    this.won = null;
    this.sent = '';
    this.stopped = false;
    this.dragPointerId = null;
    this.ghost = null;
    this.ghostShip = null;

    const scenery = getScenery(this.course.scenery);
    this.scenery = new SceneryLayers(this, scenery);
    this.night = scenery.night ? new NightLayer(this, scenery.night) : null;
    this.wind = this.track.winds.length > 0 ? new Wind(this, () => {}) : null;
    this.view = new RaceTrackView(this, this.track);
    this.fx = new Effects(this);
    this.ship = new ShipModel(this, this.shipX, RACE_LINE, shipPartsFor(this.profile.loadout, shipLookOf(this.profile), 0), { depth: 30 });
    this.dash = new RaceDash(this, layout, this.course.name, this.crew ? null : () => this.pause());
    this.tips = new DroidTips(this, layout.tipsY);
    this.tips.ship = () => this.ship;
    this.tips.once(this.profile, 'race');
    for (const key of ['race-cup-bronze', 'race-cup-silver', 'race-cup-gold']) tex(this, key);
    this.steering();
    if (this.crew) this.joinTheLine(this.crew);
    else this.makeGhost();

    music.duck(false);
    music.play(this, 'race');
    this.phase = this.crew ? 'line' : 'countdown';
    this.count = this.crew ? LINE_WAIT : 3.4;
    this.lastBeep = 4;

    const pause = () => this.pause();
    this.game.events.on(Phaser.Core.Events.HIDDEN, pause);
    this.game.events.on(SIDEWAYS, pause);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off(Phaser.Core.Events.HIDDEN, pause);
      this.game.events.off(SIDEWAYS, pause);
      music.duck(false);
    });
  }

  /** Side by side on the line when racing together, else the middle. */
  private startX(): number {
    const i = this.crew?.indexOf(coop.seat) ?? -1;
    return i < 0 ? GAME_W / 2 : this.lineX(i);
  }
  private lineX(place: number): number {
    return GAME_W / 2 + (place - ((this.crew?.length ?? 1) - 1) / 2) * 120;
  }

  // --- Who we race ---------------------------------------------------------------------

  private makeGhost(): void {
    const base = this.profile.loadout;
    const show = (name: string, color: string, hull: string, paint: string, touched: boolean[]) => {
      this.ghost = new GhostRun(this.track, touched);
      this.ghostShip = new Racer(this, { name, color, loadout: ghostLoadout(base, hull, paint), look: 1, ghost: true });
    };
    const best = this.profile.races.best[this.course.id];
    const friend = readGhostCode(this.profile.races.friends[this.course.id] ?? '');
    if (this.rival === 'mine' && best) show('Your best', '#FFD277', best.hull, best.paint, fromBits(best.touched));
    else if (this.rival === 'friend' && friend.ok) show(callsignName(friend.ghost.callsign), '#9BE7FF', friend.ghost.hull, friend.ghost.paint, friend.ghost.touched);
    else show(VEGA.name, '#7CF2C9', VEGA.hull, VEGA.paint, vegaRun(this.course));
  }

  /** Racing together: everyone gets on the starting line, and the host says GO when they're all here. */
  private joinTheLine(crew: number[]): void {
    crew.forEach((seat, place) => {
      const pilot = seat === coop.seat ? null : coop.card(seat);
      if (!pilot) return;
      const racer = new Racer(this, { name: pilot.name, color: seatColor(seat), loadout: pilot.loadout, look: pilot.look, ghost: false });
      this.live.set(seat, { racer, d: 0, x: this.lineX(place), v: 0, time: null });
    });
    this.onLine.add(coop.seat);
    const stops = [
      coop.on((msg, from) => {
        const friend = this.live.get(from);
        if (msg.type === 'raceReady') {
          this.onLine.add(from);
          if (coop.isHost && this.phase !== 'line') coop.send({ type: 'raceGo', crew: this.crew ?? [] }); // they missed it
        } else if (msg.type === 'raceGo') this.countDown(msg.crew);
        else if (msg.type === 'racer' && friend) Object.assign(friend, { d: msg.d, x: msg.x, v: msg.v });
        else if (msg.type === 'raceDone' && friend) {
          friend.time = raceTime(this.track, fromBits(msg.run));
          friend.v = 0;
          friend.d = this.track.length + 400; // off they go, over the line
          if (this.phase === 'done') this.showResults();
        } else if (msg.type === 'race') this.hostPicked(msg.course, msg.crew);
      }),
      coop.onLeft((seat) => {
        if (seat === HOST_SEAT && !coop.isHost) {
          coop.leave();
          this.scene.start('Coop', { note: 'The host left the game.' });
          return;
        }
        this.gone(seat);
      }),
    ];
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => stops.forEach((stop) => stop()));
    this.tellIn = 0;
    this.banner('Get ready...', '#9BE7FF');
  }

  /** This pilot isn't racing any more. */
  private gone(seat: number): void {
    this.live.get(seat)?.racer.destroy();
    this.live.delete(seat);
    this.crew = this.crew?.filter((s) => s !== seat) ?? null;
    if (this.phase === 'done') this.showResults();
  }

  /** A guest: the host picked another race, or went back to the lobby. */
  private hostPicked(course: string | null, crew: number[]): void {
    if (coop.isHost) return;
    if (course && crew.includes(coop.seat) && !timeIsUpNow()) this.scene.start('Race', { course, crew });
    else this.scene.start('Coop');
  }

  /** 3, 2, 1... Anybody who isn't in `crew` never made it to the line. */
  private countDown(crew: number[]): void {
    if (this.phase !== 'line') return;
    for (const seat of [...this.live.keys()]) if (!crew.includes(seat)) this.gone(seat);
    this.phase = 'countdown';
    this.count = 3.4;
  }

  // --- Steering ---------------------------------------------------------------------------

  private steering(): void {
    this.input.on('pointerdown', (p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length > 0 || this.dragPointerId !== null) return;
      this.dragPointerId = p.id;
      this.lastX = this.cameras.main.getWorldPoint(p.x, p.y).x;
    });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (p.id !== this.dragPointerId) return;
      const { x } = this.cameras.main.getWorldPoint(p.x, p.y);
      this.steer(x - this.lastX, T.DRAG_SENSITIVITY);
      this.lastX = x;
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (p.id === this.dragPointerId) this.dragPointerId = null;
    };
    this.input.on('pointerup', release);
    this.input.on('pointerupoutside', release);
    // Keyboard, for testing on a computer
    this.keys = this.input.keyboard?.addKeys('left,right,a,d') as typeof this.keys;
    this.input.keyboard?.on('keydown-ESC', () => this.pause());
  }

  private steer(dx: number, sensitivity = 1): void {
    if (this.phase === 'done' || this.stopped) return;
    this.targetX = dragTarget({ x: this.targetX, y: RACE_LINE }, dx, 0, sensitivity, BOUNDS).x;
  }

  // --- Every frame ---------------------------------------------------------------------------

  update(_time: number, deltaMs: number): void {
    if (this.stopped) return;
    const dt = Math.min(deltaMs / 1000, 1 / 10);
    if (this.phase === 'line') this.waitOnTheLine(dt);
    else if (this.phase === 'countdown') this.tickCountdown(dt);

    if (this.keys) {
      const way = (this.keys.right.isDown || this.keys.d.isDown ? 1 : 0) - (this.keys.left.isDown || this.keys.a.isDown ? 1 : 0);
      if (way) this.steer(way * T.KEYBOARD_SPEED * 1.4 * dt);
    }
    const push = this.phase === 'racing' ? windAtSpot(this.track, this.run.d) : 0;
    if (push) {
      this.steer(push * dt);
      this.shipX = Phaser.Math.Clamp(this.shipX + push * dt, BOUNDS.minX, BOUNDS.maxX);
    }
    this.shipX = stepToward({ x: this.shipX, y: 0 }, { x: this.targetX, y: 0 }, RACE.side, dt).x;

    if (this.phase === 'racing') this.race(dt);
    if (this.phase === 'done') this.lift = Math.min(1200, this.lift + (200 + this.lift * 3) * dt);

    const speed = this.phase === 'done' ? 160 : this.run.speed;
    this.scenery.hurry = Math.max(0.6, speed * HURRY_PER_SPEED);
    this.scenery.update(dt);
    this.wind?.update(dt, { push, way: Math.sign(push) as -1 | 0 | 1, show: push ? 0.8 : 0 });
    this.view.update(this.run.d, this.run.secs);
    this.ship.setPosition(this.shipX, RACE_LINE - this.lift);
    this.ship.update(dt);
    this.moveOthers(dt);
    this.night?.update(dt, [{ x: this.shipX, y: RACE_LINE - this.lift }], []);

    const share = (d: number) => Phaser.Math.Clamp(d / this.track.length, 0, 1);
    const others = [...this.live].map(([seat, f]) => ({ share: share(f.d), color: Phaser.Display.Color.HexStringToColor(seatColor(seat)).color }));
    if (this.ghost) others.push({ share: share(this.ghost.run.d), color: 0x7cf2c9 });
    this.dash.update(dt, { time: this.run.time ?? Math.floor(this.run.secs * 100), lamps: this.run.lamps, speed: this.run.speed / 10, share: share(this.run.d), others });
  }

  private waitOnTheLine(dt: number): void {
    this.count -= dt;
    this.tellIn -= dt;
    if (this.tellIn <= 0) {
      this.tellIn = SAY_READY_EVERY;
      coop.send({ type: 'raceReady' });
    }
    if (!coop.isHost) return;
    const here = (this.crew ?? []).filter((seat) => this.onLine.has(seat));
    if (here.length < (this.crew?.length ?? 0) && this.count > 0) return;
    coop.send({ type: 'raceGo', crew: here });
    this.countDown(here);
  }

  private tickCountdown(dt: number): void {
    this.count -= dt;
    const n = Math.ceil(this.count);
    if (n < this.lastBeep && n > 0 && n <= 3) {
      this.banner(`${n}`, '#FFD277');
      playSound(this, 'sfx-race-beep');
    }
    this.lastBeep = n;
    if (this.count > 0) return;
    this.phase = 'racing';
    this.banner('GO!', '#9BE27A');
    playSound(this, 'sfx-race-go');
  }

  private race(dt: number): void {
    const first = this.run.touched.length;
    const events = this.run.update(dt, (item, _, secs) => touches(item, this.shipX, secs, this.profile.difficulty));
    this.ghost?.update(dt);
    events.forEach((event, i) => {
      this.view.pass(first + i, event);
      const { item, touched } = event;
      if (item.kind === 'cone') {
        if (!touched) return;
        playSound(this, 'sfx-race-bump');
        this.cameras.main.shake(180, 0.008);
        this.floatText(Phaser.Math.RND.pick(['BONK!', 'HEY!', 'MIND THE CONE!']), '#FF9F8F');
      } else if (touched) {
        playSound(this, item.kind === 'gold' ? 'sfx-race-gold' : 'sfx-race-gate');
        this.fx.hitSpark(this.shipX, RACE_LINE - 30);
        if (item.kind === 'gold') this.floatText('GOLD! +2', '#FFE38A');
        this.ship.flash();
        this.tips.once(this.profile, 'raceLamps');
      } else if (this.run.lamps < RACE.lamps) playSound(this, 'sfx-race-miss');
    });
    // Something new coming up? The droid explains (once)
    const ahead = this.track.items.find((item) => item.at > this.run.d + 300 && item.kind !== 'gate');
    if (ahead && ahead.at < this.run.d + 900) this.tips.once(this.profile, ahead.kind === 'cone' ? 'raceCone' : 'raceGold');
    this.tellIn -= dt;
    if (this.crew && this.tellIn <= 0) {
      this.tellIn = TELL_EVERY;
      coop.send({ type: 'racer', d: Math.round(this.run.d), x: Math.round(this.shipX), v: Math.round(this.run.speed) });
    }
    if (this.run.time !== null) this.finish();
  }

  private moveOthers(dt: number): void {
    const before = this.phase === 'line' || this.phase === 'countdown';
    if (this.ghost) this.ghostShip?.update(dt, before ? 0 : this.ghost.run.d, before ? this.lineX(0) - 110 : this.ghost.x, this.run.d);
    for (const f of this.live.values()) {
      f.d += f.v * dt; // keep them going until their next message
      f.racer.update(dt, f.d, f.x, this.run.d);
    }
  }

  // --- The end ----------------------------------------------------------------------------------

  private finish(): void {
    this.phase = 'done';
    this.dragPointerId = null;
    this.tips.clear(); // (make room for the card)
    playSound(this, 'sfx-race-finish');
    this.cameras.main.flash(250, 255, 246, 224);
    this.banner('FINISH!', '#FFE38A');
    if (this.crew) coop.send({ type: 'raceDone', run: toBits(this.run.touched) });
    const won = recordRace(this.profile, this.course, this.run.touched);
    const earned = earnCosmetics(this.profile);
    commit();
    this.won = { ...won, earned: earned.map((c) => c.name) };
    this.time.delayedCall(1300, () => this.showResults());
  }

  /** The card at the end. (Racing together, it's drawn again whenever somebody else finishes.) */
  private showResults(): void {
    const won = this.won;
    if (!won) return;
    this.clearCard();
    const cx = GAME_W / 2;
    const keep = <T extends Phaser.GameObjects.GameObject & { setDepth(d: number): unknown }>(thing: T): T => {
      thing.setDepth(210);
      this.card.push(thing);
      return thing;
    };
    const button = (x: number, y: number, label: string, press: () => void, style: 'go' | 'quiet' | 'gold', width = 290) => {
      const b = new Button(this, x, y, label, press, { width, height: 84, size: 30, style, depth: 211 });
      this.card.push(b);
      return b;
    };
    keep(box(this, cx, 430, 640, 600));
    keep(addText(this, cx, 175, this.course.name, 30, '#F4ECD8'));
    keep(addText(this, cx, 240, timeText(won.time), 72, won.newBest ? '#FFE38A' : '#FFFFFF'));
    const news = won.newBest ? (won.before === null ? 'Your first time here!' : `New best! ${timeText(won.before - won.time)} quicker!`) : `Your best: ${timeText(won.before ?? won.time)}`;
    keep(addText(this, cx, 300, news, 24, won.newBest ? '#9BE27A' : '#B4BCDD'));

    if (this.crew) this.showPlaces(keep, won.time);
    else {
      const cup = (['', 'race-cup-bronze', 'race-cup-silver', 'race-cup-gold'] as const)[won.cup];
      if (cup) {
        const art = keep(addArt(this, cx, 400, cup));
        if (!this.sent) this.tweens.add({ targets: art, scale: { from: 0, to: art.scale }, duration: 420, ease: 'Back.easeOut' });
      }
      const gap = won.time - vegaTime(this.course);
      const vega = gap < 0 ? `You beat Vega by ${timeText(-gap)}! VROOM!` : gap === 0 ? 'A tie with Vega! Spooky.' : `${timeText(gap)} behind Vega. Catch her!`;
      keep(addText(this, cx, 486, CUP_NAMES[won.cup], 28, '#FFD277'));
      keep(addText(this, cx, 530, vega, 24, gap < 0 ? '#7CF2C9' : '#F4ECD8').setWordWrapWidth(580));
    }
    const extra = [won.scrap > 0 ? `+${won.scrap} scrap!` : '', won.earned.length > 0 ? `You earned: ${won.earned.join(', ')}` : ''].filter(Boolean).join('  ');
    if (extra) keep(addText(this, cx, 585, extra, 26, '#FFE38A').setWordWrapWidth(600));

    if (leaderboardEnabled() && won.newBest) this.offerToSend(keep, button);
    if (this.crew && !coop.isHost) {
      keep(addText(this, cx, 670, 'Waiting for the host...', 26, '#9BE7FF'));
      return;
    }
    button(cx - 155, 670, this.crew ? 'Lobby' : 'All races', () => this.leave(), 'quiet');
    button(cx + 155, 670, 'Again!', () => this.again(), 'go');
  }

  private sent = ''; // what came of sending our time to the world board
  /** A new best time: "Send it to the world times as Turbo Otter?" (Only two made-up words and the time go.) */
  private offerToSend(keep: (t: Phaser.GameObjects.Text) => unknown, button: (x: number, y: number, label: string, press: () => void, style: 'gold', width: number) => unknown): void {
    if (this.sent) {
      keep(addText(this, GAME_W / 2, 780, this.sent, 26, '#9BE7FF').setWordWrapWidth(680));
      return;
    }
    const callsign = callsignOf(this.profile.endless);
    commit();
    button(GAME_W / 2, 780, `Send to the world times as ${callsignName(callsign)}`, () => void this.sendTime(), 'gold', 680);
  }

  private async sendTime(): Promise<void> {
    const { course, run } = this;
    this.sent = 'Sending...';
    this.showResults();
    const answer = await sendScore(callsignOf(this.profile.endless), raceScore(run.time!), boardOfCourse(course.id));
    if (this.run !== run || this.phase !== 'done' || !this.scene.isActive()) return; // they've gone back, or they're racing again
    this.sent = answer === 'offline' ? "Can't reach the world times right now." : rankText(answer);
    this.showResults();
  }

  /** Racing together: who came first, second, third... */
  private showPlaces(keep: <T extends Phaser.GameObjects.GameObject & { setDepth(d: number): unknown }>(thing: T) => T, mine: number): void {
    const rows = [{ name: 'You', color: '#FFD277', time: mine as number | null }, ...[...this.live].map(([seat, f]) => ({ name: f.racer.look.name, color: seatColor(seat), time: f.time }))];
    rows.sort((a, b) => (a.time ?? Infinity) - (b.time ?? Infinity));
    rows.forEach((row, i) => {
      const y = 370 + i * 50;
      keep(addText(this, 150, y, row.time === null ? '...' : `${i + 1}.`, 30, '#B4BCDD').setOrigin(0, 0.5));
      keep(addText(this, 210, y, row.name, 30, row.color).setOrigin(0, 0.5));
      keep(addText(this, GAME_W - 150, y, row.time === null ? 'racing!' : timeText(row.time), 30).setOrigin(1, 0.5));
    });
  }

  private again(): void {
    if (timeIsUpNow()) {
      showAllDoneCard(this, () => this.scene.start('Hangar'), () => {});
      return;
    }
    if (this.crew) {
      const crew = coop.launchCrew.length > 1 ? coop.launchCrew : this.crew;
      coop.send({ type: 'race', course: this.course.id, crew });
      this.scene.restart({ course: this.course.id, crew } satisfies RaceStart);
    } else this.scene.restart({ course: this.course.id, rival: this.rival } satisfies RaceStart);
  }

  private leave(): void {
    if (this.crew) {
      coop.send({ type: 'race', course: null, crew: [] });
      this.scene.start('Coop');
    } else this.scene.start('Races', { course: this.course.id });
  }

  // --- Pause (flying alone only: you can't stop your friends) ---------------------------------------

  private pause(): void {
    if (this.crew || this.stopped || this.phase === 'done') return;
    this.stopped = true;
    this.dragPointerId = null;
    music.duck(true);
    const cx = GAME_W / 2;
    const keep = (label: string, y: number, press: () => void, style: 'go' | 'normal' | 'quiet') => this.card.push(new Button(this, cx, y, label, press, { width: 380, height: 90, size: 34, style, depth: 211 }));
    const dim = this.add.rectangle(cx, 512, GAME_W, 2400, 0x0c0912, 0.6).setDepth(205).setInteractive();
    this.card.push(dim, box(this, cx, 420, 520, 480).setDepth(210), addText(this, cx, 240, 'Pit stop!', 48, '#FFD277').setDepth(211));
    keep('Carry on', 340, () => this.resume(), 'go');
    keep('Start again', 450, () => this.again(), 'normal');
    keep('All races', 560, () => this.leave(), 'quiet');
  }

  private resume(): void {
    this.clearCard();
    music.duck(false);
    this.stopped = false;
  }

  private clearCard(): void {
    for (const thing of this.card) thing.destroy();
    this.card = [];
  }

  // --- Words on the screen -----------------------------------------------------------------------------

  private banner(text: string, color: string): void {
    this.lastBanner?.destroy(); // a new one takes over
    const t = (this.lastBanner = addText(this, GAME_W / 2, 360, text, 110, color).setDepth(150).setScale(0.3));
    if (t.width > 700) t.setFontSize(70);
    this.tweens.chain({ targets: t, tweens: [{ scale: 1, duration: 180, ease: 'Back.easeOut' }, { alpha: 0, scale: 1.3, delay: 420, duration: 260, onComplete: () => t.destroy() }] });
  }

  private floatText(text: string, color: string): void {
    const t = addText(this, this.shipX, RACE_LINE - 80, text, 28, color).setDepth(60);
    this.tweens.add({ targets: t, y: t.y - 70, alpha: 0, duration: 700, onComplete: () => t.destroy() });
  }
}
