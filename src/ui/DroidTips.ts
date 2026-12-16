/**
 * DROID TIPS: your droid pops up in a speech bubble with a short line.
 *
 *   tips.say('Drag anywhere to fly!')
 *   tips.say('Tap the glowing button!', { pointAt: { x: 690, y: 950 } })
 *   tips.once(profile, 'spark', TIPS.spark, ...)   → only the first time ever
 *   tips.sayNow('It is DOT!')                       → skips the queue (big news only)
 *
 * Lines wait in a queue, so two never overlap. The game keeps going while
 * the droid talks.
 */
import Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { DROID_NAME, MENTOR_NAME } from '../data/names';
import { activeProfile, commit } from '../game/session';
import { fillNames } from '../systems/story';
import { BUBBLE, GLASS, glassStep, shipUnderBubble, solidness } from '../systems/seeThrough';
import type { Profile } from '../systems/save';
import type { BoostKind } from '../data/types';
import type { MoveId } from '../data/shipMoves';
import { addText } from './widgets';

export type Mood = 'neutral' | 'happy' | 'worried' | 'panic';

export interface TipOptions {
  mood?: Mood;
  pointAt?: { x: number; y: number }; // a bouncing arrow points here
  secs?: number; // how long it stays (default: depends on length)
}

/** Every first-time tip. Keep them 12 words or fewer, with a joke if you can. */
export const TIPS = {
  fly: 'Drag anywhere to fly. Your guns shoot by themselves!',
  spark: 'Spark meter full! Tap the glowing button. Kaboom!',
  powerUp: 'Power-up! A stronger cannon, no extra energy, all level long.',
  tailGun: 'Tap the weapon screen to point your Tail Gun!',
  hangar: 'Welcome to the Hangar! Tap a part to shop. You keep everything!',
  garage: 'Parts you own swap for free. Each gun keeps its power!',
  energyRed: 'Too hungry! Get a bigger Power Core, or guns stall.',
  powerStall: 'Out of juice! Guns and shield stop till it refills.',
  checkpoint: 'Checkpoint! If we crash, we start again from here.',
  laggy: 'Laggy? Try Fast graphics in Settings, on the title screen.',
  ground: 'Things on the ground! Blast them for scrap. You fly over them.',
  // The first flight with each new kind of weapon (see PART_TIPS below)
  wrenchSaw: 'Wrench Saw! Fly close and let it chew. Nom nom.',
  boomTube: 'Boom Tube missiles start slow. Aim where robots are going!',
  wishbone: 'Wishbone shoots a V. Put a robot on an arm!',
  nailGun: 'Nail Gun only fires straight. Get right under them!',
  sawBot: 'Saw Bot bites robots it touches. Brush past them!',
  miniBoom: 'Mini Boom missiles start slow too. Lead your target!',
  wishboneJr: 'Wishbone Jr fires a tiny V. Tiny, but very pointy!',
  // Rare power-ups (src/data/boosts.ts): a glowing robot with a badge carries one
  carrier: 'See that glowing robot with a badge? Scrap it for a prize!',
  fullBlast: 'Full Blast! Every gun at full power. Go go go!',
  shimmerShell: 'Shimmer Shell! Nothing can hurt us. For five whole seconds!',
  zoomJuice: 'Zoom Juice! The ship zips wherever your finger goes!',
  // Star levels (src/systems/stars.ts): said on the Missions map once a level is beaten
  starLevels: 'Star levels! Robots get 2, 3, even 5 times stronger. More scrap!',
  // Dodging (src/systems/closeCalls.ts): the first bullet that comes near, then the first close call
  heart: 'See the glowing dot? Only that spot can get hit!',
  closeCall: 'Close call! Near misses fill Spark and pay scrap!',
  // Spark Runners 2: the night, ship moves, the Streak meter and Magpie Bots
  lantern: 'Unlit lanterns! Shoot them to light the way. Light them all!',
  streak: 'Full Streak! Scrap pays extra until something hits us!',
  magpie: 'Magpie Bot! It steals scrap. Blast it to get it back!',
  starCatcher: 'A Star Catcher! It has a Lost Star in its jar!',
  catcher: 'Catchers keep glow-bugs in jars. Let them out!',
  moth: 'Moths love light! Light a lantern and they leave us alone.',
  vent: 'That crack is glowing. Hop off before it spurts!',
  bumper: 'Bumper cars go BOING! Bump one into the other robots!',
  gust: "Streaks mean wind! Steer against it, and hold on to your hat.",
  drawer: 'Somebody opened the drawer! Light! And now we are SLIDING!',
  yawn: 'Streaks mean a giant YAWN is coming! Hold on! Do not join in!',
  chase: "That's the Postmaster! Hit him now, and he'll be tired later.",
  pillar: 'Nothing can shoot through a crystal! Hide behind it. Do not hug it.',
  cart: 'A mine cart! Steer for the gaps! I have NO brakes!',
  blackout: 'She clapped the lights off! Light a lantern to clap them back on!',
  nightRun: 'Our lamp is running down. Lanterns and Spark shards fill it up!',
  twinkleNap: "Twinkle is having a nap. She's fine! Stars are sleepy.",
  weak: 'See that little icon? That robot hates that kind of shot!',
  zipDash: 'Tap ZIP to dash sideways. Bullets go right through us!',
  bubbleGuard: 'Tap BUBBLE to eat bullets in front. Tastes like pink!',
  scrapMagnet: 'Tap MAGNET and all the shiny stuff comes to us!',
  splitShip: 'Tap SPLIT! Our twin flies on the other side. Hi, twin!',
  blinkHop: 'Tap BLINK to hop ahead. Steer back first to hop back!',
  launchBay: 'Tap BEES! Four tiny helpers. They work for honey.',
  flare: 'Tap FLARE! Small robots get dizzy and forget to shoot.',
  bonk: 'Tap BONK to charge! Bowling, but the pins are robots.',
  tiptoe: 'Tap SHHH and nobody can see us! I will hold my breath.',
  sunup: 'Tap SUNUP! Robot bullets turn into scrap. GOOD MORNING!',
  lightningFork: 'Lightning Fork zaps hop between robots. Aim for a crowd!',
  boomerangBlades: 'Boomerang Blades come back! Move to steer them home.',
  workshop: 'The Workshop! Turtle wings on a fox? Yes please!',
  wakeUp: 'Fly over that bubble to wake your friend up!',
  // Spark Runs (src/scenes/RaceScene.ts)
  race: 'Drag to steer, and fly through the lantern gates!',
  raceLamps: 'That lit a lamp! More lamps, more speed. Wheee!',
  raceGold: 'Gold gates light TWO lamps. Shame they are so tiny!',
  raceCone: 'A Conebot! Zoom round it. It never moves. Probably.',
  popcornPopper: 'Popcorn Popper! Kernels pop into little shots. I smell butter.',
} as const;

/** The droid's first-time tip for each rare power-up. */
export const BOOST_TIPS: Record<BoostKind, keyof typeof TIPS> = {
  'full-blast': 'fullBlast',
  'shimmer-shell': 'shimmerShell',
  'zoom-juice': 'zoomJuice',
};

/** Parts that get a first-time tip when you fly with them, by part id. */
export const PART_TIPS: Record<string, keyof typeof TIPS> = {
  'nose.wrench-saw': 'wrenchSaw',
  'nose.boom-tube': 'boomTube',
  'nose.wishbone': 'wishbone',
  'nose.nail-gun': 'nailGun',
  'wing.saw-bot': 'sawBot',
  'wing.mini-boom': 'miniBoom',
  'wing.wishbone-jr': 'wishboneJr',
  'nose.lightning-fork': 'lightningFork',
  'nose.boomerang-blades': 'boomerangBlades',
  'nose.popcorn-popper': 'popcornPopper',
};

/** The tip for each ship move, the first time you fly a ship that has it. */
export const MOVE_TIPS: Record<MoveId, keyof typeof TIPS> = {
  'zip-dash': 'zipDash',
  'bubble-guard': 'bubbleGuard',
  'scrap-magnet': 'scrapMagnet',
  split: 'splitShip',
  blink: 'blinkHop',
  'launch-bay': 'launchBay',
  flare: 'flare',
  bonk: 'bonk',
  tiptoe: 'tiptoe',
  sunup: 'sunup',
};

export class DroidTips {
  private queue: { text: string; opts: TipOptions }[] = [];
  private showing = false;
  private hurry?: () => void; // sends the bubble on screen away early
  /** Flying? Say where the ship is, and the bubble turns to glass when the ship is under it (src/systems/seeThrough.ts). */
  ship?: () => { x: number; y: number };

  constructor(
    private scene: Phaser.Scene,
    private y: number, // where the bubble sits
    private depth = 160, // in front of most things; a screen with panels on top (the Hangar's shop) asks for more
  ) {}

  say(text: string, opts: TipOptions = {}): void {
    this.queue.push({ text, opts });
    if (!this.showing) this.next();
  }

  /** Big news (a boss changes): forget whatever was waiting, and say this right now. */
  sayNow(text: string, opts: TipOptions = {}): void {
    this.queue = [];
    this.say(text, opts);
    this.hurry?.();
  }

  /** Quiet now: nothing waiting, and the bubble on screen goes away. */
  clear(): void {
    this.queue = [];
    this.hurry?.();
  }

  /** Says a tip only the first time this pilot ever sees it. */
  once(profile: Profile, id: keyof typeof TIPS, opts: TipOptions = {}): void {
    this.sayOnce(profile, id, TIPS[id], opts);
  }

  /** The same, for a line that's kept somewhere else (a buddy's hello). `id` is what's remembered. */
  sayOnce(profile: Profile, id: string, text: string, opts: TipOptions = {}): void {
    if (profile.tutorialsSeen.includes(id)) return;
    profile.tutorialsSeen.push(id);
    commit();
    this.say(text, opts);
  }

  private next(): void {
    const item = this.queue.shift();
    // Stop if the screen has closed (a tip asked for during create() is fine)
    if (!item || this.scene.sys.settings.status >= Phaser.Scenes.SLEEPING) {
      this.showing = false;
      return;
    }
    this.showing = true;
    const { opts } = item;
    const text = fillNames(item.text, { pilot: activeProfile().name, droid: DROID_NAME, mentor: MENTOR_NAME });
    const scene = this.scene;

    const { w, h } = BUBBLE;
    const bg = scene.add.graphics();
    bg.fillStyle(PALETTE.outline, 0.92).fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    bg.lineStyle(4, PALETTE.heroEnamel, 1).strokeRoundedRect(-w / 2, -h / 2, w, h, 20);
    const face = addArt(scene, -w / 2 + 50, 0, `portrait-droid-${opts.mood ?? 'happy'}`);
    face.setScale(76 / face.width);
    const line = addText(scene, -w / 2 + 100, 0, text, 23).setOrigin(0, 0.5).setWordWrapWidth(w - 124).setAlign('left');
    const bubble = scene.add.container(GAME_W / 2, this.y, [bg, face, line]).setDepth(this.depth).setScale(0.6).setAlpha(0);

    let arrow: Phaser.GameObjects.Triangle | undefined;
    if (opts.pointAt) {
      const { x, y } = opts.pointAt;
      arrow = scene.add.triangle(x, y - 92, 0, 0, 44, 0, 22, 34, PALETTE.supernovaGold).setStrokeStyle(4, PALETTE.outline).setDepth(this.depth + 1);
      scene.tweens.add({ targets: arrow, y: y - 76, duration: 300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }

    if (this.ship) {
      let glass = 0;
      const look = (_time: number, ms: number) => {
        glass = glassStep(glass, shipUnderBubble(bubble, this.ship!()), ms / 1000);
        bg.setAlpha(solidness(glass, GLASS.box));
        face.setAlpha(solidness(glass, GLASS.face));
        line.setAlpha(solidness(glass, GLASS.words));
      };
      scene.events.on('update', look);
      bubble.once('destroy', () => scene.events.off('update', look));
    }

    playSound(scene, 'sfx-droid-blip-1');
    const secs = opts.secs ?? Math.min(5, 2.2 + text.split(' ').length * 0.18);
    const done = () => {
      this.hurry = undefined;
      bubble.destroy();
      arrow?.destroy();
      this.next();
    };
    const chain = scene.tweens.chain({
      targets: bubble,
      tweens: [
        { scale: 1, alpha: 1, duration: 220, ease: 'Back.easeOut' },
        { alpha: 0, y: this.y + 20, delay: secs * 1000, duration: 260 },
      ],
      onComplete: done,
    });
    this.hurry = () => {
      chain.destroy();
      done();
    };
  }
}
