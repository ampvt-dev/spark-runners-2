/**
 * THE SPARK STATION: a dollhouse in space, with ten rooms to light up.
 *
 * The rooms and what they say are in src/data/station.ts, and the rules are in
 * src/systems/station.ts. This file draws the house and does what a tap does.
 *
 * A room that isn't lit is dark blue and says how many more stars it needs.
 * A room that has JUST lit up flickers on, and the droid says hello to it.
 *
 * Screen layout (768 × 1024): title 60, stars 112, the roof from 140, five
 * rows of two rooms from 236, what's next 846, the droid 900, Back 968.
 * On a tall phone the rows spread out (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { SONGS } from '../data/music';
import { avatarPortrait } from '../data/names';
import { NIGHT_LOGS } from '../data/nightLogs';
import { PALETTE } from '../data/palette';
import { SNACK_JOKES, STATION_ROOMS, type RoomJob, type StationRoom } from '../data/station';
import { LEVELS, STORY, WORLDS } from '../data/worlds';
import { addArt, hasRealArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile } from '../game/session';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import type { Profile } from '../systems/save';
import { doorLine, helloId, isLit, moviesFor, newRooms, nextRoom, radioSongs, starCount, trophies } from '../systems/station';
import { DroidTips } from '../ui/DroidTips';
import { fullScreenPicture } from '../ui/screenFill';
import { addText, box, Button, coverScreen, fitImage, touchArea } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { replayStory } from './StoryScene';

const ROOM = { w: 344, h: 122, firstY: 236, step: 128 };
const NIGHT = 0x2c3160; // a dark room: deep blue, never black
const WALL = 0x5a4038;
const PANEL_DEPTH = 300;

/** Who stands in each lit room (a picture we already have). */
const WHO: Partial<Record<RoomJob, string>> = {
  welcome: 'portrait-droid-happy',
  workshop: 'portrait-kestrel-happy',
  snacks: 'portrait-scrapjaw-neutral',
  logs: 'icon-night-log',
  radio: 'mate-static-jr',
  nest: 'mate-owlet',
  trophies: 'pickup-lost-star',
};

let nextJoke = 0; // Scrapjaw goes through his jokes in order, so you hear them all

export class StationScene extends Phaser.Scene {
  private profile!: Profile;
  private m!: MenuLayout;
  private tips!: DroidTips;
  private songAt = 0;
  private panel: Phaser.GameObjects.GameObject[] = []; // the Movie Room's or Trophy Room's window, when it's open

  constructor() {
    super('Station');
  }

  preload(): void {
    loadBigArt(this, [...(hasRealArt('bg-galaxy-map') ? ['bg-galaxy-map'] : menuBackgroundArt()), ...STATION_ROOMS.map((room) => `station-${room.id}`)]);
  }

  create(): void {
    const m = (this.m = setupCamera(this));
    this.profile = activeProfile();
    this.panel = [];
    this.songAt = 0;
    if (hasRealArt('bg-galaxy-map')) fullScreenPicture(this, 'bg-galaxy-map');
    else drawMenuBackground(this);
    music.duck(false);
    music.play(this, 'hangar');

    const cx = GAME_W / 2;
    const stars = starCount(this.profile);
    addText(this, cx, pinTop(m, 60), 'Spark Station', 52, '#FFD277');
    new Button(this, 100, pinTop(m, 60), '< Galaxy', () => this.scene.start('Galaxy'), { width: 170, height: 60, size: 22, style: 'quiet' });
    new Button(this, GAME_W - 100, pinTop(m, 60), 'Logs', () => this.scene.start('NightLogs', { back: 'Station' }), { width: 170, height: 60, size: 22 });
    const count = addText(this, cx + 18, pinTop(m, 116), `${stars} ${stars === 1 ? 'star' : 'stars'} home`, 26, '#FFE9A8');
    fitImage(addArt(this, count.x - count.width / 2 - 26, count.y, 'pickup-lost-star'), 44);

    this.house();
    this.tips = new DroidTips(this, pinBottom(m, 908), 280);
    const fresh = newRooms(this.profile);
    STATION_ROOMS.forEach((room, i) => this.room(room, i, stars, fresh.indexOf(room)));
    // Hello to the newest rooms. (A save from another iPad can light lots at once: two hellos is plenty.)
    fresh.forEach((room, i) => {
      if (i >= fresh.length - 2) this.tips.sayOnce(this.profile, helloId(room), room.hello, { mood: 'happy' });
      else this.profile.tutorialsSeen.push(helloId(room));
    });

    const next = nextRoom(stars);
    const more = next ? next.stars - stars : 0;
    const words = next ? `Next to light up: ${next.does === 'bedroom' ? '???' : next.name}. ${more} more ${more === 1 ? 'star' : 'stars'}!` : 'The whole Station is glowing!';
    addText(this, cx, this.rowY(4) + ROOM.h / 2 + 37, words, 24, '#F4ECD8');
  }

  // --- The house -------------------------------------------------------------------------

  /** A row's middle. On a tall phone the rows sit a little further apart, and the house sits in the middle. */
  private rowY(row: number): number {
    const roomy = spread(this.m, ROOM.firstY + ROOM.step) - spread(this.m, ROOM.firstY);
    const step = Math.min(roomy, ROOM.step + 10);
    return spread(this.m, ROOM.firstY + 2 * ROOM.step) + (row - 2) * step;
  }

  /** The walls and the roof, behind the rooms. */
  private house(): void {
    const cx = GAME_W / 2;
    const top = this.rowY(0) - ROOM.h / 2 - 8;
    const bottom = this.rowY(4) + ROOM.h / 2 + 8;
    const g = this.add.graphics();
    const roof = [
      { x: 14, y: top + 4 },
      { x: 120, y: top - 34 },
      { x: GAME_W - 120, y: top - 34 },
      { x: GAME_W - 14, y: top + 4 },
    ];
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(24, top - 4, GAME_W - 48, bottom - top + 8, 14);
    g.fillStyle(WALL, 1).fillRoundedRect(28, top, GAME_W - 56, bottom - top, 12);
    g.fillStyle(0x8a3f3a, 1).fillPoints(roof, true);
    g.lineStyle(4, PALETTE.outline).strokePoints(roof, true);
    // A radio mast with a blinking light, because it's a space station
    g.lineStyle(9, PALETTE.outline).lineBetween(cx + 210, top - 34, cx + 210, top - 64);
    g.lineStyle(4, 0xb8c4d8).lineBetween(cx + 210, top - 34, cx + 210, top - 64);
    const light = this.add.circle(cx + 210, top - 66, 7, PALETTE.supernovaGold).setStrokeStyle(3, PALETTE.outline);
    this.tweens.add({ targets: light, alpha: 0.25, duration: 900, yoyo: true, repeat: -1 });
  }

  /** One room: lit (tap it!) or dark. `fresh` is its place in the queue of rooms to switch on, or -1. */
  private room(room: StationRoom, index: number, stars: number, fresh: number): void {
    const x = GAME_W / 2 + (index % 2 === 0 ? -1 : 1) * (ROOM.w / 2 + 4);
    const y = this.rowY(Math.floor(index / 2));
    const lit = isLit(room, stars);
    const picture = addArt(this, 0, 0, `station-${room.id}`).setDisplaySize(ROOM.w, ROOM.h);
    const edge = this.add.rectangle(0, 0, ROOM.w, ROOM.h).setStrokeStyle(4, lit ? PALETTE.supernovaGold : PALETTE.outline);
    const tile = this.add.container(x, y, [picture, edge]);
    if (!lit) {
      picture.setTint(NIGHT);
      const more = room.stars - stars;
      tile.add(addText(this, 0, -14, room.does === 'bedroom' ? '???' : room.name, 24, '#B9C4F0'));
      tile.add(addText(this, 0, 20, `${more} more ${more === 1 ? 'star' : 'stars'}`, 20, '#8F9AC8'));
    } else {
      const who = room.does === 'movies' || room.does === 'paint' ? avatarPortrait(this.profile.avatar) : WHO[room.does];
      if (who) {
        const pal = fitImage(addArt(this, -ROOM.w / 2 + 50, -4, who), 72);
        tile.add(pal);
        this.tweens.add({ targets: pal, y: -10, duration: 900 + index * 60, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      }
      const name = addText(this, -ROOM.w / 2 + 12, ROOM.h / 2 - 17, room.name, 20).setOrigin(0, 0.5);
      const button = addText(this, ROOM.w / 2 - 12, ROOM.h / 2 - 17, room.button, 20, '#FFD277').setOrigin(1, 0.5);
      const space = ROOM.w - 48 - button.width;
      if (name.width > space) name.setScale(space / name.width);
      tile.add([name, button]);
      if (fresh >= 0) this.flickerOn(picture, fresh);
    }
    tile.setSize(ROOM.w, ROOM.h).setInteractive(touchArea(ROOM.w, ROOM.h), Phaser.Geom.Rectangle.Contains);
    tile.on('pointerdown', () => tile.setScale(0.97));
    tile.on('pointerout', () => tile.setScale(1));
    tile.on('pointerup', () => {
      tile.setScale(1);
      playSound(this, lit ? 'sfx-ui-tap' : 'sfx-ui-error');
      if (lit) this.use(room);
      else this.tips.say(`Too dark to find the door! ${room.stars - stars} more ${room.stars - stars === 1 ? 'star' : 'stars'}.`, { mood: 'worried' });
    });
  }

  /** The light comes on: dark, then on. (Once, with no flashing, so it's easy on the eyes.) */
  private flickerOn(picture: Phaser.GameObjects.Image, place: number): void {
    picture.setTint(NIGHT);
    const from = Phaser.Display.Color.IntegerToColor(NIGHT);
    const to = Phaser.Display.Color.IntegerToColor(0xffffff);
    this.tweens.addCounter({
      from: 0,
      to: 100,
      delay: 500 + Math.min(place, 6) * 350,
      duration: 700,
      onStart: () => playSound(this, 'sfx-lantern'),
      onUpdate: (tween) => {
        const c = Phaser.Display.Color.Interpolate.ColorWithColor(from, to, 100, tween.getValue() ?? 100);
        picture.setTint(Phaser.Display.Color.GetColor(c.r, c.g, c.b));
      },
    });
  }

  // --- What a tap does ----------------------------------------------------------------------

  private use(room: StationRoom): void {
    switch (room.does) {
      case 'welcome':
        this.tips.say(doorLine(this.profile, WORLDS, LEVELS), { mood: 'happy' });
        return;
      case 'workshop':
        this.scene.start('Hangar', { open: 'ship' });
        return;
      case 'nest':
        this.scene.start('Hangar', { open: 'buddy' });
        return;
      case 'paint':
        this.scene.start('Hangar', { open: 'paint' });
        return;
      case 'logs':
        this.scene.start('NightLogs', { back: 'Station' });
        return;
      case 'snacks':
        this.say('portrait-scrapjaw-neutral', SNACK_JOKES[nextJoke++ % SNACK_JOKES.length]);
        return;
      case 'radio':
        this.nextSong();
        return;
      case 'movies':
        this.movies();
        return;
      case 'trophies':
        this.trophyShelf();
        return;
      case 'bedroom':
        this.tips.say('Shh. The shelf is waiting for somebody small.', { mood: 'neutral' });
    }
  }

  /** Plays the next song the radio knows. */
  private nextSong(): void {
    const songs = radioSongs(this.profile, LEVELS);
    this.songAt = (this.songAt + 1) % songs.length;
    if (songs[this.songAt] === 'hangar' && songs.length > 2) this.songAt = (this.songAt + 1) % songs.length; // (that's the one that's already on)
    const id = songs[this.songAt];
    music.play(this, id);
    this.say('mate-static-jr', `NOW PLAYING: ${(SONGS.find((s) => s.id === id)?.name ?? id).toUpperCase()}!`);
  }

  /** Somebody who isn't the droid says a line, in a bubble at the bottom. A new line takes the old one's place. */
  private say(who: string, words: string): void {
    this.closePanel();
    const y = pinBottom(this.m, 908);
    const w = 660;
    const bubble = this.add.container(GAME_W / 2, y, [box(this, 0, 0, w, 92, PALETTE.supernovaGold), fitImage(addArt(this, -w / 2 + 54, 0, who), 72)]).setDepth(290);
    bubble.add(addText(this, -w / 2 + 104, 0, words, 22).setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(w - 128));
    this.panel = [bubble];
    this.time.delayedCall(5000, () => {
      if (this.panel[0] === bubble) this.closePanel();
    });
  }

  private closePanel(): void {
    for (const obj of this.panel) obj.destroy();
    this.panel = [];
  }

  /** A window over the whole Station, with a title and a Done button. Returns a helper that adds things to it. */
  private window(title: string): <T extends Phaser.GameObjects.Components.Depth & Phaser.GameObjects.GameObject>(obj: T) => T {
    this.closePanel();
    const keep = <T extends Phaser.GameObjects.Components.Depth & Phaser.GameObjects.GameObject>(obj: T): T => {
      obj.setDepth(PANEL_DEPTH + this.panel.length);
      this.panel.push(obj);
      return obj;
    };
    keep(coverScreen(this, 0x141a33, 0.96).setInteractive());
    keep(addText(this, GAME_W / 2, pinTop(this.m, 90), title, 46, '#FFD277'));
    keep(new Button(this, GAME_W / 2, pinBottom(this.m, 950), 'Done', () => this.closePanel(), { width: 300, height: 84, size: 34, style: 'quiet' }).container);
    return keep;
  }

  /** The Movie Room: every chapter you've started, to watch again. */
  private movies(): void {
    const reels = moviesFor(this.profile, STORY);
    if (reels.length === 0) {
      this.tips.say('No movies yet. Go and star in one!', { mood: 'happy' });
      return;
    }
    const keep = this.window('Movie Room');
    reels.forEach((reel, i) => {
      keep(new Button(this, GAME_W / 2, spread(this.m, 190 + i * 88), reel.chapter, () => replayStory(this, reel.scenes, 'Station'), { width: 560, height: 74, size: 26 }).container);
    });
  }

  /** The Trophy Room: how much of everything you've found. */
  private trophyShelf(): void {
    const keep = this.window('Trophy Room');
    const secrets = LEVELS.flatMap((l) => (l.secrets ?? []).map((s) => s.id));
    trophies(this.profile, WORLDS, LEVELS, NIGHT_LOGS.map((l) => l.id), secrets).forEach((t, i) => {
      const y = spread(this.m, 230 + i * 120);
      const all = t.got >= t.of;
      keep(box(this, GAME_W / 2, y, 560, 100, all ? PALETTE.supernovaGold : 0x56608c));
      keep(addText(this, GAME_W / 2 - 250, y - 16, t.name, 28).setOrigin(0, 0.5));
      keep(addText(this, GAME_W / 2 + 250, y - 16, all ? 'ALL of them!' : `${t.got} of ${t.of}`, 26, all ? '#FFD277' : '#F4ECD8').setOrigin(1, 0.5));
      const bar = keep(this.add.graphics());
      bar.fillStyle(PALETTE.outline, 1).fillRoundedRect(GAME_W / 2 - 252, y + 14, 504, 20, 10);
      if (t.got > 0) bar.fillStyle(PALETTE.supernovaGold, 1).fillRoundedRect(GAME_W / 2 - 248, y + 18, Math.max(14, 496 * (t.got / t.of)), 12, 6);
    });
  }
}
