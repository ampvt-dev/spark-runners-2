/**
 * SPARK RUNS: the race board. Pick a course, pick who to race, and go!
 *
 *  - One line for each course: your best time and your cup.
 *  - WHO TO RACE: Vega Vroom, your own best race, or a friend's ghost.
 *  - GHOST CODES: your best race as about 20 letters. Read them out, and
 *    somebody else can race your ghost on their iPad. The code has a made-up
 *    callsign in it ("Turbo Otter"), never a real name.
 *  - WORLD TIMES: the 20 quickest in the world here (only when the world
 *    leaderboard is switched on: src/config/leaderboard.ts).
 *  - RACING TOGETHER: the host of a co-op game picks a course here, and
 *    everybody in the lobby races it at once.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, isSmallScreen, setupCamera } from '../config/display';
import { RACE_COURSES, type RaceCourse } from '../data/races';
import { PALETTE } from '../data/palette';
import { WORLDS } from '../data/worlds';
import { getLevel } from '../data/registry';
import { addArt, loadBigArt } from '../game/art';
import { coop } from '../game/coop/coopSession';
import { leaderboardEnabled } from '../game/leaderboardClient';
import { music } from '../game/music';
import { timeIsUpNow } from '../game/playClock';
import { activeProfile, commit } from '../game/session';
import { callsignName, rerollCallsign } from '../systems/callsigns';
import { ALPHABET } from '../systems/codeBits';
import { callsignOf, setCallsign } from '../systems/endless';
import { courseOpen, fromBits, raceTime, timeText, trackOf, vegaTime } from '../systems/race';
import { GHOST_CODE_MAX, makeGhostCode, readGhostCode } from '../systems/raceCode';
import { cleanCode } from '../systems/saveCode';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { showAllDoneCard } from '../ui/playTimeCards';
import { addText, box, Button, coverScreen, fitImage, touchArea } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import type { RaceStart, Rival } from './RaceScene';

type View = 'board' | 'share' | 'type';

const CUP_ART = ['', 'race-cup-bronze', 'race-cup-silver', 'race-cup-gold'];
const ROW = 88;

export class RacesScene extends Phaser.Scene {
  private view: View = 'board';
  private picked: RaceCourse = RACE_COURSES[0];
  private rival: Rival = 'vega';
  private typed = '';
  private note = '';

  constructor() {
    super('Races');
  }

  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: { course?: string } = {}): void {
    setupCamera(this);
    music.play(this, 'hangar');
    const p = activeProfile();
    const open = RACE_COURSES.filter((c) => courseOpen(p, c));
    this.view = 'board';
    this.note = '';
    this.typed = '';
    this.pick(RACE_COURSES.find((c) => c.id === data.course) ?? open.find((c) => !p.races.cups[c.id]) ?? open[open.length - 1] ?? RACE_COURSES[0]);
    if (coop.active) {
      const stops = [coop.on((msg) => msg.type === 'ready' && this.draw()), coop.onStatus(() => (coop.active ? this.draw() : this.scene.start('Coop')))];
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => stops.forEach((stop) => stop()));
    }
  }

  private pick(course: RaceCourse): void {
    this.picked = course;
    // Beaten Vega here? Then your own best race is the one to beat
    this.rival = activeProfile().races.cups[course.id] === 3 ? 'mine' : 'vega';
    this.draw();
  }

  private draw(): void {
    this.children.removeAll(true);
    const m = currentMenuLayout();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.45);
    if (this.view === 'board') this.drawBoard(m);
    else if (this.view === 'share') this.drawShare(m);
    else this.drawTyping(m);
  }

  // --- The board --------------------------------------------------------------------------

  private drawBoard(m: MenuLayout): void {
    const cx = GAME_W / 2;
    const p = activeProfile();
    addText(this, cx, pinTop(m, 60), coop.active ? 'Race together!' : 'Spark Runs', coop.active ? 46 : 56, '#FFD277');
    addText(this, cx, pinTop(m, 112), 'No shooting. Just zooming. Every ship is as fast as the next!', 22, '#F4ECD8').setWordWrapWidth(700);
    new Button(this, 100, pinTop(m, 60), coop.active ? '< Lobby' : '< Galaxy', () => this.scene.start(coop.active ? 'Coop' : 'Galaxy'), { width: 170, height: 60, size: 22, style: 'quiet' });

    const top = spread(m, 190);
    const step = (spread(m, 190 + ROW * 6) - top) / 6;
    RACE_COURSES.forEach((course, i) => this.row(course, top + step * i, courseOpen(p, course)));

    const y = pinBottom(m, 905);
    box(this, cx, y, 720, 200, PALETTE.supernovaGold);
    const open = courseOpen(p, this.picked);
    fitImage(addArt(this, 100, y - 8, 'portrait-vega-happy'), 124);
    addText(this, 180, y - 70, `"${this.picked.blurb}"`, 22, '#7CF2C9').setOrigin(0, 0.5).setWordWrapWidth(530).setAlign('left');
    if (coop.active) {
      const pilots = coop.launchCrew.length;
      new Button(this, cx + 60, y + 30, coop.canLaunch ? `Race with ${pilots} pilots!` : 'Waiting for co-pilots...', () => this.raceTogether(), { width: 440, height: 84, size: 30, style: 'go' }).setEnabled(open && coop.canLaunch);
      return;
    }
    const rivals = this.rivals();
    const now = rivals.find((r) => r.rival === this.rival) ?? rivals[0];
    const next = rivals[(rivals.indexOf(now) + 1) % rivals.length];
    addText(this, 180, y - 28, 'Race against:', 20, '#B4BCDD').setOrigin(0, 0.5);
    new Button(this, 305, y + 34, now.label, () => {
      this.rival = next.rival;
      this.draw();
    }, { width: 260, height: 74, size: 22 }).setEnabled(open && rivals.length > 1);
    new Button(this, 605, y + 34, 'Race!', () => this.race(), { width: 260, height: 84, size: 38, style: 'go' }).setEnabled(open);
    if (leaderboardEnabled()) new Button(this, 440, y - 30, 'World times', () => this.scene.start('Leaderboard', { back: 'Races', course: this.picked.id }), { width: 190, height: 50, size: 20, style: 'quiet' }).setEnabled(open);
    new Button(this, 640, y - 30, 'Ghost codes', () => this.go('share'), { width: 190, height: 50, size: 20, style: 'quiet' });
  }

  /** Everybody you could race on this course. */
  private rivals(): { rival: Rival; label: string }[] {
    const { races } = activeProfile();
    const out: { rival: Rival; label: string }[] = [{ rival: 'vega', label: `Vega  ${timeText(vegaTime(this.picked))}` }];
    const best = races.best[this.picked.id];
    if (best) out.push({ rival: 'mine', label: `My best  ${timeText(best.time)}` });
    const friend = readGhostCode(races.friends[this.picked.id] ?? '');
    if (friend.ok) out.push({ rival: 'friend', label: `${callsignName(friend.ghost.callsign)}\n${timeText(raceTime(trackOf(this.picked), friend.ghost.touched))}` });
    return out;
  }

  private row(course: RaceCourse, y: number, open: boolean): void {
    const { races } = activeProfile();
    const cx = GAME_W / 2;
    const picked = course === this.picked;
    const world = WORLDS.find((w) => w.id === course.worldId)!;
    box(this, cx, y, 700, ROW - 10, picked ? PALETTE.supernovaGold : PALETTE.brass, picked ? 0x2d3866 : undefined);
    const planet = fitImage(addArt(this, 84, y, `planet-${world.id}`), 66);
    if (!open) planet.setTint(0x20284a);
    addText(this, 134, open ? y - 14 : y, open ? course.name : '???', 28, open ? '#FFFFFF' : '#7F88AE').setOrigin(0, 0.5);
    if (open) addText(this, 134, y + 19, world.name, 18, '#B4BCDD').setOrigin(0, 0.5);
    const best = races.best[course.id];
    if (!open) addText(this, 690, y, `Clear ${getLevel(world.levels[0]).name} to race here`, 18, '#7F88AE').setOrigin(1, 0.5);
    else addText(this, 600, y, best ? timeText(best.time) : 'New!', 32, best ? '#FFE9A8' : '#9BE27A').setOrigin(1, 0.5);
    const cup = races.cups[course.id] ?? 0;
    if (cup > 0) fitImage(addArt(this, 670, y, CUP_ART[cup]), 62);
    else if (open) this.add.circle(670, y, 22).setStrokeStyle(3, 0x56608c);
    const touch = this.add.zone(cx, y, 700, ROW - 10);
    const area = touchArea(700, ROW - 10);
    touch.setInteractive(area, Phaser.Geom.Rectangle.Contains).on('pointerup', () => open && this.pick(course));
  }

  private race(): void {
    this.ifTimeLeft(() => this.scene.start('Race', { course: this.picked.id, rival: this.rival } satisfies RaceStart));
  }

  private raceTogether(): void {
    this.ifTimeLeft(() => {
      const crew = coop.launchCrew;
      coop.send({ type: 'race', course: this.picked.id, crew });
      this.scene.start('Race', { course: this.picked.id, crew } satisfies RaceStart);
    });
  }

  /** Today's play time is used up? Then the droid says so, kindly. */
  private ifTimeLeft(go: () => void): void {
    if (timeIsUpNow()) showAllDoneCard(this, () => this.scene.start('Hangar'), () => {});
    else go();
  }

  private go(view: View): void {
    this.view = view;
    this.note = '';
    this.typed = '';
    this.draw();
  }

  // --- Ghost codes ------------------------------------------------------------------------------

  private drawShare(m: MenuLayout): void {
    const cx = GAME_W / 2;
    const p = activeProfile();
    addText(this, cx, pinTop(m, 70), 'Ghost codes', 54, '#FFD277');
    addText(this, cx, pinTop(m, 130), 'Swap codes, then race each other\'s ghosts!', 24, '#F4ECD8').setWordWrapWidth(680);

    const y = spread(m, 360);
    box(this, cx, y, 700, 340);
    addText(this, cx, y - 136, `Your ghost on ${this.picked.name}`, 26, '#B4BCDD');
    const best = p.races.best[this.picked.id];
    if (best) {
      const before = p.endless.adj;
      const callsign = callsignOf(p.endless); // made-up words, picked at random the first time
      if (p.endless.adj !== before) commit();
      const code = makeGhostCode({ course: this.picked, callsign, hull: best.hull, paint: best.paint, touched: fromBits(best.touched) });
      addText(this, cx, y - 92, `${callsignName(callsign)}   ${timeText(best.time)}`, 34, '#8FF3FF');
      const groups = code.split('-');
      const half = Math.ceil(groups.length / 2);
      addText(this, cx, y, `${groups.slice(0, half).join('-')}\n${groups.slice(half).join('-')}`, 44, '#FFE9A8');
      new Button(this, cx, y + 118, 'Different name', () => {
        setCallsign(p.endless, rerollCallsign(callsign));
        commit();
        this.draw();
      }, { width: 260, height: 60, size: 22, style: 'quiet' });
    } else addText(this, cx, y, 'Finish this race first.\nThen your ghost gets a code!', 28, '#F4ECD8');

    const low = spread(m, 660);
    box(this, cx, low, 700, 190);
    addText(this, cx, low - 52, 'Got a code from somebody?', 28);
    new Button(this, cx, low + 26, 'Type a code', () => this.go('type'), { width: 340, height: 84, size: 30, style: 'gold' });
    new Button(this, cx, pinBottom(m, 930), 'Back', () => this.go('board'), { width: 280, height: 80, size: 28, style: 'quiet' });
  }

  private drawTyping(m: MenuLayout): void {
    const cx = GAME_W / 2;
    addText(this, cx, pinTop(m, 70), "Type a friend's code", 50, '#FFD277');
    const y = spread(m, 210);
    box(this, cx, y, 700, 150);
    const groups = this.typed.match(/.{1,4}/g) ?? [];
    const shown = [groups.slice(0, 4).join('-'), groups.slice(4).join('-')].filter(Boolean).join('\n');
    addText(this, cx, y, shown || '· · · ·', 40, shown ? '#FFE9A8' : '#5A4E72');
    if (this.note) addText(this, cx, y + 102, this.note, 22, '#FF9F8F').setWordWrapWidth(680);

    const phone = isSmallScreen();
    const perRow = phone ? 6 : 8;
    const keyW = phone ? 104 : 80;
    const keyH = phone ? 88 : 74;
    const top = spread(m, 390);
    [...ALPHABET].forEach((letter, i) => {
      const x = cx + ((i % perRow) - (perRow - 1) / 2) * (keyW + 6);
      new Button(this, x, top + Math.floor(i / perRow) * (keyH + 10), letter, () => this.type(this.typed + letter), { width: keyW, height: keyH, size: 30 });
    });
    const under = top + Math.ceil(ALPHABET.length / perRow) * (keyH + 10) + 8;
    new Button(this, cx - 120, under, 'Erase', () => this.type(this.typed.slice(0, -1)), { width: 200, height: 70, size: 26, style: 'danger' });
    new Button(this, cx + 120, under, 'Clear', () => this.type(''), { width: 200, height: 70, size: 26, style: 'quiet' });
    new Button(this, cx - 170, pinBottom(m, 930), 'Back', () => this.go('share'), { width: 280, height: 80, size: 28, style: 'quiet' });
    new Button(this, cx + 170, pinBottom(m, 930), 'Find ghost', () => this.findGhost(), { width: 280, height: 80, size: 28, style: 'go' }).setEnabled(this.typed.length >= 12);
  }

  private type(code: string): void {
    this.typed = cleanCode(code).slice(0, GHOST_CODE_MAX);
    this.note = '';
    this.draw();
  }

  /** A good code: keep the ghost, and go to its course, ready to race it. */
  private findGhost(): void {
    const p = activeProfile();
    const read = readGhostCode(this.typed);
    if (!read.ok) {
      this.note = read.reason === 'version' ? 'That ghost is from a different version. Update both games!' : 'Hmm, no ghost there. Check each letter!';
      this.draw();
      return;
    }
    const { course } = read.ghost;
    if (!courseOpen(p, course)) {
      const world = WORLDS.find((w) => w.id === course.worldId)!;
      this.note = `A ghost in ${world.name}! Clear its first level, then try again.`;
      this.draw();
      return;
    }
    p.races.friends[course.id] = this.typed;
    commit();
    this.view = 'board';
    this.pick(course);
    this.rival = 'friend';
    this.draw();
  }
}
