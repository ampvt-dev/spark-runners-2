/**
 * WORLD LEADERBOARD: the top 20 Endless scores from everyone, or the 20
 * quickest times on one of the races.
 *
 * Every name is a made-up callsign like "Turbo Otter", built from fixed word
 * lists. The game checks each row: if a name isn't exactly what our own
 * lists make, the row isn't shown (src/systems/leaderboard.ts). Rows with
 * the pilot's own callsign are gold.
 *
 * Offline (or the server is busy)? A friendly message and a Try again button.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout, setupCamera } from '../config/display';
import { getCourse } from '../data/races';
import { loadBigArt } from '../game/art';
import { topScores } from '../game/leaderboardClient';
import { activeProfile } from '../game/session';
import { callsignName, isCallsign } from '../systems/callsigns';
import { ENDLESS_BOARD, OFFLINE_TEXT, TOP_COUNT, boardOfCourse, dayText, timeOfScore, type LeaderRow } from '../systems/leaderboard';
import { timeText } from '../systems/race';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { addText, box, Button, coverScreen } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

export interface LeaderboardData {
  back?: string; // the screen to go back to (the Endless screen)
  course?: string; // a race's times, not Endless
}

export class LeaderboardScene extends Phaser.Scene {
  private back = 'Endless';
  private course: string | undefined;
  private visit = 0; // counts each time the screen opens, so a slow answer never draws on a later visit

  constructor() {
    super('Leaderboard');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: LeaderboardData = {}): void {
    setupCamera(this);
    this.back = data.back ?? 'Endless';
    this.course = data.course;
    void this.fetchScores();
  }

  /** Asks the server for the top scores, then draws them (or the offline message). */
  private async fetchScores(): Promise<void> {
    const visit = ++this.visit;
    this.frame('Calling the leaderboard...');
    const rows = await topScores(this.course ? boardOfCourse(this.course) : ENDLESS_BOARD);
    if (visit !== this.visit || !this.scene.isActive()) return;
    if (rows === 'offline') this.offline();
    else this.table(rows);
  }

  /** The background, title and Back button, with a line of words in the middle. */
  private frame(message: string): void {
    this.children.removeAll(true);
    const cx = GAME_W / 2;
    const m = currentMenuLayout();
    drawMenuBackground(this, false);
    coverScreen(this, 0x0c0912, 0.6);
    addText(this, cx, pinTop(m, 64), 'World Leaderboard', 50, '#FFD277');
    addText(this, cx, pinTop(m, 120), this.course ? `Quickest on ${getCourse(this.course).name}. Every name is made up.` : `Top ${TOP_COUNT} Endless scores. Every name is made up.`, 20, '#B4BCDD').setWordWrapWidth(680);
    if (message) addText(this, cx, spread(m, 480), message, 26, '#F4ECD8').setWordWrapWidth(640);
    new Button(this, cx, pinBottom(m, 950), '< Back', () => this.scene.start(this.back, { course: this.course }), { width: 260, height: 76, size: 28, style: 'quiet' });
  }

  private offline(): void {
    const m = currentMenuLayout();
    this.frame('');
    const cx = GAME_W / 2;
    // The words first, so the box can be made just big enough for them (they're bigger on a phone)
    const words = addText(this, cx, 0, OFFLINE_TEXT, 24, '#FF9F8F').setWordWrapWidth(580).setLineSpacing(6).setDepth(1);
    const h = words.height + 140;
    const y = spread(m, 470);
    box(this, cx, y, 640, h);
    words.setY(y - h / 2 + 24 + words.height / 2);
    new Button(this, cx, y + h / 2 - 54, 'Try again', () => void this.fetchScores(), { width: 240, height: 70, size: 26, style: 'gold' });
  }

  /** The top scores, one row each: place, callsign, score, day. */
  private table(rows: LeaderRow[]): void {
    const m = currentMenuLayout();
    this.frame(rows.length === 0 ? this.course ? 'No times yet. Be the first!' : 'No scores yet. Be the first!' : '');
    if (rows.length === 0) return;
    const rec = activeProfile().endless;
    const mine = isCallsign({ adj: rec.adj, noun: rec.noun }) ? callsignName({ adj: rec.adj, noun: rec.noun }) : null;
    const top = spread(m, 175);
    const step = (spread(m, 880) - top) / (TOP_COUNT - 1);
    rows.forEach((row, i) => {
      const y = top + i * step;
      const color = row.name === mine ? '#FFD277' : i < 3 ? '#FFFFFF' : '#F4ECD8';
      addText(this, 112, y, `${i + 1}.`, 24, color).setOrigin(1, 0.5);
      addText(this, 132, y, row.name, 24, color).setOrigin(0, 0.5);
      addText(this, 580, y, this.course ? timeText(timeOfScore(row.score)) : row.score.toLocaleString('en-US'), 24, color).setOrigin(1, 0.5);
      addText(this, 700, y, dayText(row.day), 18, '#98A1C8').setOrigin(1, 0.5);
    });
  }
}
