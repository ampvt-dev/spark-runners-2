/**
 * RESULTS: shown after you clear a level.
 *
 * Adds up the scrap (with bonuses), saves it to your pilot, and counts it
 * up with satisfying clinks.
 *
 * At Midnight the level is saved in the pilot's Midnight progress. Beating
 * the Countess there opens the Snooze, and beating Lord Snooze is the true
 * ending: either way a gold Midnight scene comes next (src/scenes/SupernovaScene.ts).
 *
 * A Star level (src/systems/stars.ts) pays a bigger clear bonus, plus a
 * one-time bonus the first time you clear that star. A gold line says so.
 *
 * Freed this level's LOST STAR (src/systems/lostStars.ts)? It comes home now, and
 * a glowing line says so. Missed it? A quiet line tells you there's one to find.
 *
 * Dodging pays (src/systems/closeCalls.ts): scrap for each close call, and
 * "Untouchable!" for a level where nothing hit you at all. A run that earns
 * a paint or sticker (src/systems/milestones.ts) gets a gold line too.
 *
 * The end of a level is a natural stop, so this is where play time speaks up
 * (src/game/playClock.ts), a moment after the scrap starts counting:
 *  - time used up for today: "That's all for today!" with a Hangar button
 *    instead of another level (a grown-up can add 15 minutes);
 *  - otherwise, played a while: "Time for a stretch!"
 */
import Phaser from 'phaser';
import { GAME_W, isSmallScreen, setupCamera } from '../config/display';
import { ITEMS } from '../data/items';
import type { Wingmate } from '../data/wingmates';
import { countFlight, flightsWith, mateLevel } from '../systems/wingmates';
import { kitUnlockedBy } from '../systems/workshop';
import { getHull, getLevel, getNoseCannon } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { addArt, hasRealArt } from '../game/art';
import { playSound } from '../game/audio';
import { activeProfile, commit } from '../game/session';
import { breakIsDue, startBreak, timeIsUpNow } from '../game/playClock';
import { payout, starExtraScrap } from '../systems/economy';
import { clearStars, starLine } from '../systems/stars';
import { bringStarHome, starsHome } from '../systems/lostStars';
import { roomJustLit, starCount } from '../systems/station';
import { isMastered, readyToEvolve } from '../systems/evolution';
import { countRun } from '../systems/milestones';
import { masteredSprite } from '../systems/shipLook';
import { earnedNews } from '../ui/earnedNews';
import { PALETTE } from '../data/palette';
import { forksAfter, isLevelOpen, isWorldFinale, nextLevel, unlockedBy, updateCampaignBeaten, worldOf } from '../systems/unlocks';
import { NEWS_SCENES, isPlaying, progressOf, supernovaClear, worldsFor } from '../systems/supernova';
import { showAllDoneCard, showStretchCard } from '../ui/playTimeCards';
import { addText, Button, coverScreen, fitImage, panel } from '../ui/widgets';
import { coopHome } from './CoopScene';
import type { RunReport } from './LevelScene';
import { playStories } from './StoryScene';

/** "Glow-Bug is level 3! Sunglasses, anyone?", with their picture in front. */
function grewNews(scene: Phaser.Scene, cx: number, y: number, mate: Wingmate, level: number): void {
  const line = addText(scene, cx + 26, y, `Level ${level}! ${mate.grew}`, 22, '#9BE27A');
  if (line.width > 530) line.setScale(530 / line.width);
  const face = fitImage(addArt(scene, line.x - line.displayWidth / 2 - 30, y, mate.icon), 46);
  scene.tweens.add({ targets: face, scale: face.scale * 1.15, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
}

/** How long the results show before a play-time card comes up, in milliseconds. */
const CARD_DELAY_MS = 1500;

export class ResultsScene extends Phaser.Scene {
  private cardUp = false; // a play-time card is showing

  constructor() {
    super('Results');
  }

  create(report: RunReport): void {
    setupCamera(this);
    this.cardUp = false;
    const level = getLevel(report.levelId);
    const profile = activeProfile();
    const progress = progressOf(profile); // the campaign's, or Midnight's
    const stars = report.partner ? 0 : (report.stars ?? 0); // (Star levels are for flying alone)
    const newStar = clearStars(progress, level.id, stars); // the first time at this star? A one-time bonus
    const hits = report.hits ?? 1; // (an old checkpoint without a count can't be "Untouchable!")
    const pay = payout({ collected: report.collected, cleared: true, armorLost: report.armorLost, hits, closeCalls: report.closeCalls ?? 0, streak: report.streak, lanterns: { lit: report.lanterns?.length ?? 0, total: report.lanternsInLevel ?? 0 }, stars, newStar });

    // Save first, so closing the app now can't lose the scrap
    const before = profile.scrap;
    profile.scrap += pay.total;
    const firstClear = !progress.levelsDone.includes(level.id);
    if (firstClear) progress.levelsDone.push(level.id);
    const beatCampaign = !isPlaying(profile) && updateCampaignBeaten(profile); // true only the very first time the Countess is beaten
    const starsBefore = starCount(profile);
    const starHome = !!report.starFree && bringStarHome(progress, level.id); // the first time only
    const starMissed = !!report.hasStar && !starsHome(progress).includes(level.id);
    delete progress.checkpoint;
    const news = isPlaying(profile) ? supernovaClear(profile, level.id) : null; // the Snooze, or the true ending!
    // Lifetime counts, and any paint or sticker they've just earned (src/systems/milestones.ts)
    const { nose, hull } = profile.loadout;
    const masteredBefore = isMastered(profile, hull);
    const readyBefore = readyToEvolve(profile) !== null;
    const earned = countRun(profile, {
      robots: report.scrapped,
      scrap: pay.total,
      closeCalls: report.closeCalls ?? 0,
      flawless: !report.armorLost,
      bosses: level.boss ? 1 : 0,
      secs: report.secs,
      presents: report.presents,
    });
    const grew = countFlight(profile); // the ship and the buddy each flew one more level
    commit();

    const cx = GAME_W / 2;
    coverScreen(this, 0x211a2b);
    panel(this, cx, 500, 640, 880);
    addText(this, cx, 128, 'Level clear!', 64, '#FFD277');
    const title = addText(this, cx, 190, report.partner ? `${level.name}, with ${report.partner}` : level.name, 30, '#F4ECD8');
    if (title.width > 600) title.setScale(600 / title.width); // a long crew shrinks to fit the panel

    // The droid's line (with its portrait once the art exists)
    const hasFace = hasRealArt('portrait-droid-happy');
    if (hasFace) {
      const face = addArt(this, cx - 230, 268, 'portrait-droid-happy');
      face.setScale(face.scale * 0.4);
    }
    // Found a secret on this go? That beats the droid's usual line.
    if (report.found.length > 0) {
      // One line per thing that happened, like "Pearl Grotto is open on the map!" (see secretNews)
      const lines = ['Secret found!', ...report.found];
      const secret = addText(this, cx, 268, lines.join('\n'), lines.length > 2 ? 24 : 28, '#FFD277').setWordWrapWidth(600);
      this.tweens.add({ targets: secret, scale: 1.08, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    } else {
      addText(this, hasFace ? cx + 46 : cx, 268, `"${level.clearLine}"`, 26).setWordWrapWidth(hasFace ? 430 : 520); // clear of the droid's face
    }

    // No-hit: not hit at all is "Untouchable!" (more scrap); no armor lost is the usual no-hit bonus
    const noHit: [string, string, boolean] =
      pay.untouchableBonus > 0
        ? ['Untouchable!', `+${pay.noHitBonus + pay.untouchableBonus}`, true]
        : ['No-hit bonus', pay.noHitBonus ? `+${pay.noHitBonus}` : 'Got hit', pay.noHitBonus > 0];
    const closeCalls = report.closeCalls ?? 0;
    const rows: [string, string, boolean][] = [
      ['Robots scrapped', `${report.scrapped} / ${report.seen}`, true],
      ['Scrap collected', `${pay.collected}`, true],
      ['Level clear bonus', `+${pay.clearBonus}`, true],
      [`Close calls: ${closeCalls}`, `+${pay.closeCallBonus}`, closeCalls > 0],
      noHit,
    ];
    // Spark Runners 2: the Streak meter's extra scrap, and a night level's lanterns
    if (pay.streakBonus > 0) rows.splice(4, 0, ['Streak bonus', `+${pay.streakBonus}`, true]);
    const lanterns = report.lanternsInLevel ?? 0;
    if (lanterns > 0) {
      const lit = report.lanterns?.length ?? 0;
      rows.splice(1, 0, [`Lanterns lit: ${lit} / ${lanterns}`, pay.lanternBonus > 0 ? `+${pay.lanternBonus}` : 'Not all yet', pay.lanternBonus > 0]);
    }
    const rowsEnd = stars > 0 ? 504 : 528; // the last row sits here at most, to leave room for the star line
    const rowGap = Math.min(stars > 0 ? 40 : 46, (rowsEnd - 340) / (rows.length - 1));
    const rowText = rowGap < 34 ? 24 : 28;
    rows.forEach(([label, value, good], i) => {
      const y = 340 + i * rowGap;
      addText(this, 140, y, label, rowText, label === 'Untouchable!' ? '#FFD277' : '#FFFFFF').setOrigin(0, 0.5);
      addText(this, GAME_W - 140, y, value, rowText, good ? '#FFFFFF' : '#98A1C8').setOrigin(1, 0.5);
    });

    if (stars > 0) this.starLine(stars, starExtraScrap(pay, stars), newStar);

    // Your scrap counts up, clink by clink
    addText(this, 140, 600, 'Your scrap', 34, '#FFD277').setOrigin(0, 0.5);
    const total = addText(this, GAME_W - 140, 600, before.toLocaleString('en-US'), 40, '#FFD277').setOrigin(1, 0.5);
    const counter = { value: before };
    this.tweens.add({
      targets: counter,
      value: profile.scrap,
      delay: 500,
      duration: Math.min(2200, 400 + pay.total * 4),
      ease: 'Quad.easeOut',
      onUpdate: () => {
        total.setText(Math.round(counter.value).toLocaleString('en-US'));
        playSound(this, 'sfx-ui-buy');
      },
    });

    // Clearing a level for the first time adds parts to the shop
    const newParts = firstClear ? [...unlockedBy(level.id, ITEMS), ...kitUnlockedBy(level.id)] : [];
    if (newParts.length > 0) {
      // Only a few? Say their names. A whole pile? Just show the pictures (the NEW badges point the way)
      const named = newParts.length <= 4;
      addText(this, cx, 664, named ? 'New in the Hangar!' : `${newParts.length} new things in the Hangar!`, 28, '#9BE27A');
      newParts.forEach((item, i) => {
        const x = cx + (i - (newParts.length - 1) / 2) * (named ? 150 : Math.min(90, 580 / newParts.length));
        fitImage(addArt(this, x, named ? 726 : 728, item.icon), 64);
        if (!named) return;
        const name = addText(this, x, 772, item.name, 18, '#F4ECD8');
        if (isSmallScreen()) name.setWordWrapWidth(145).setOrigin(0.5, 0.3); // bigger text on a phone: two lines, so names don't bump
      });
    }

    // Where next? (Shopping first, if there's something new to buy.)
    // The level's "after" story plays first, the first time only.
    const after = level.story?.after;
    const toHangar = () => playStories(this, [after], 'Hangar');
    const toLevel = (id: string, stars = 0) => {
      if (timeIsUpNow()) this.allDone(toHangar); // no new level once today's time is up
      else playStories(this, [after, getLevel(id).story?.before], 'Level', { levelId: id, stars });
    };
    const worlds = worldsFor(profile, WORLDS);
    const onTrail = nextLevel(level.id, worlds);
    const next = onTrail && isLevelOpen(progress, worlds, onTrail) ? onTrail : null; // (the Snooze doesn't open by the trail)
    const y = 868;
    // The end of a world's trail (secret levels aren't on the trail, so they don't count).
    // "Next level" then flies on to the next world.
    // Lines under the shop news: a world finished, a paint or sticker earned.
    // With new parts showing there's room for one: an earned paint wins, then a buddy who grew.
    const finale = isWorldFinale(level.id, WORLDS) ? `You cleared all of ${worldOf(level.id, WORLDS)?.name}!` : null;
    const lines: ((y: number) => void)[] = [];
    if (starHome) lines.push((at) => this.starHomeLine(at, starsBefore, starCount(profile)));
    if (!readyBefore && readyToEvolve(profile)) lines.push((at) => this.bigNews(at, getNoseCannon(nose).icon, `Your ${getNoseCannon(nose).name} can EVOLVE! Go to the Hangar!`));
    if (!masteredBefore && isMastered(profile, hull)) lines.push((at) => this.bigNews(at, masteredSprite(getHull(hull).sprites), `You MASTERED the ${getHull(hull).name}! It's golden now!`));
    if (earned.length > 0) lines.push((at) => earnedNews(this, cx, at, earned));
    if (grew) lines.push((at) => grewNews(this, cx, at, grew, mateLevel(flightsWith(profile, grew.id))));
    if (finale) lines.push((at) => addText(this, cx, at, finale, 26, '#FFD277'));
    if (starMissed) lines.push((at) => addText(this, cx, at, 'The Star Catcher got away! Fly again to free its star.', 22, '#B4BCDD'));
    if (newParts.length > 0) lines[0]?.(newParts.length <= 4 ? 800 : 790);
    else lines.forEach((show, i) => show(690 + i * 54));
    if (beatCampaign) {
      // The campaign is beaten! The ending story plays, then the credits roll, then home.
      const home = report.partner ? coopHome() : 'Hangar';
      new Button(this, cx, y, 'The End...', () => playStories(this, [after], 'Credits', { next: home }), { width: 340, height: 88, size: 32, style: 'gold' });
    } else if (news) {
      // Big Midnight news: its story, then the gold Midnight scene
      new Button(this, cx, y, 'Continue', () => playStories(this, [after, ...NEWS_SCENES[news]], 'Supernova', { show: news }), { width: 380, height: 88, size: 34, style: 'gold' });
    } else if (report.partner) {
      // Co-op: the host picks the next mission on the map; the guest waits in the lobby
      const home = coopHome();
      const label = home === 'Coop' ? 'Co-op lobby' : 'Next mission';
      new Button(this, cx - 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32 });
      new Button(this, cx + 150, y, label, () => playStories(this, [after], home), { width: 270, height: 88, size: 30, style: 'go' });
    } else if (next) {
      new Button(this, cx - 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32, style: newParts.length ? 'gold' : 'normal' });
      // The trail splits here? Off to the map, to pick a path
      if (forksAfter(level.id, worlds)) new Button(this, cx + 150, y, 'Pick a path', () => playStories(this, [after], 'Missions'), { width: 270, height: 88, size: 30, style: newParts.length ? 'normal' : 'go' });
      else new Button(this, cx + 150, y, 'Next level', () => toLevel(next), { width: 270, height: 88, size: 32, style: newParts.length ? 'normal' : 'go' });
    } else {
      // The very end of the trail, or a secret level
      new Button(this, cx - 150, y, 'Play again', () => toLevel(level.id, stars), { width: 270, height: 88, size: 30 });
      new Button(this, cx + 150, y, 'Hangar', toHangar, { width: 270, height: 88, size: 32, style: 'gold' });
    }

    // Play time: the end of a level is a good place to stop, or to stretch
    this.time.delayedCall(CARD_DELAY_MS, () => {
      if (timeIsUpNow()) this.allDone(toHangar);
      else if (breakIsDue()) this.stretch();
    });
  }

  /** One line of big news, with a picture that bobs beside it. */
  private bigNews(y: number, art: string, words: string): void {
    const line = addText(this, GAME_W / 2 + 28, y, words, 26, '#FFD277');
    if (line.width > 530) line.setScale(530 / line.width); // stays inside the panel, picture and all
    const picture = fitImage(addArt(this, line.x - line.displayWidth / 2 - 28, y, art), 46);
    this.tweens.add({ targets: picture, angle: { from: -8, to: 8 }, duration: 260, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    playSound(this, 'sfx-unlock');
  }

  /** "Lost Star is home!", with the star bobbing beside it. */
  private starHomeLine(y: number, before: number, total: number): void {
    const room = roomJustLit(before, total);
    const words = room ? `A Lost Star is home! It lit up the ${room.does === 'bedroom' ? 'last room' : room.name}!` : `A Lost Star is home! That's ${total} so far.`;
    const line = addText(this, GAME_W / 2 + 28, y, words, 26, '#FFE9A8');
    if (line.width > 530) line.setScale(530 / line.width); // stays inside the panel, star and all
    const star = fitImage(addArt(this, line.x - line.displayWidth / 2 - 28, y, 'pickup-lost-star'), 42);
    this.tweens.add({ targets: star, angle: { from: -10, to: 10 }, scale: star.scale * 1.15, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    playSound(this, 'sfx-star-free');
  }

  /** "Star 2 cleared! +150 extra scrap", with that many gold stars in front. */
  private starLine(stars: number, extra: number, firstTime: boolean): void {
    const y = 552;
    const line = addText(this, GAME_W / 2 + stars * 14, y, starLine(stars, extra, firstTime), 24, '#FFD277');
    const left = line.x - line.width / 2;
    for (let i = 0; i < stars; i++) {
      this.add.star(left - 22 - i * 28, y, 5, 6, 13, PALETTE.supernovaGold).setStrokeStyle(3, PALETTE.outline);
    }
    if (firstTime) this.tweens.add({ targets: line, scale: 1.06, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /** "That's all for today!" (In co-op its Hangar button also leaves the co-op game.) */
  private allDone(toHangar: () => void): void {
    if (this.cardUp) return;
    this.cardUp = true;
    showAllDoneCard(this, toHangar, () => (this.cardUp = false));
  }

  /** "Time for a stretch!" */
  private stretch(): void {
    if (this.cardUp) return;
    this.cardUp = true;
    startBreak();
    showStretchCard(this, () => (this.cardUp = false));
  }
}
