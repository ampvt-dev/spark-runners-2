/**
 * THE WORKSHOP: build your own ship out of the ships you own, and pick its
 * gadgets and its buddy.
 *
 * Opens on top of the Hangar when you tap its Workshop tile. Like the Paint
 * Shop, it isn't a scene of its own: the Hangar makes one, and it tidies
 * itself away when you tap Done.
 *
 * Four tabs:
 *  - Ship: wings and engine from any ship you own (src/systems/workshop.ts), and
 *    plating, which makes every ship you own tougher (src/systems/plating.ts).
 *  - Gizmos: gadgets that change your shots, two to a gun (src/systems/gizmos.ts).
 *  - Burst: what the big SPARK button does (src/data/bursts.ts).
 *  - Buddy: who flies along, and how grown up they are (src/systems/wingmates.ts).
 *
 * Tap a tile and the box above says what it does. Things you own go on
 * straight away (gizmos have a button, because they can come out again).
 * Buying takes two taps, so a slip of the finger can't spend scrap.
 *
 * Screen layout (768 × 1024): title 60, ship 190, tabs 335, info box 440,
 * the switches 552 (wings, engine or plating; nose or tail), tiles from 665, Done 960.
 * On a tall phone everything spreads out (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout } from '../config/display';
import { BURSTS, type SparkBurst } from '../data/bursts';
import { GIZMOS, SOCKETS, findGizmo, type Gizmo } from '../data/gizmos';
import { HULLS } from '../data/hulls';
import { PALETTE } from '../data/palette';
import { PLATINGS } from '../data/platings';
import { getLevel, getTailGun } from '../data/registry';
import { noseOf } from '../systems/evolution';
import type { Hull, UnlockRule } from '../data/types';
import { WINGMATES, type Wingmate } from '../data/wingmates';
import { addArt } from '../game/art';
import { playSound } from '../game/audio';
import { commit, shipLookOf } from '../game/session';
import { shipPartsFor } from '../game/shipParts';
import { ShipModel } from '../game/ShipModel';
import { shopPrice } from '../systems/economy';
import type { MeterColor } from '../systems/energy';
import { buyGizmo, gizmoFits, gizmoPart, ownsGizmo, pluggedIn, plugIn, unplug, type GunSlot } from '../systems/gizmos';
import { energyOf, shipPowerOf } from '../systems/power';
import { buyPlating, nextPlating } from '../systems/plating';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread } from '../systems/screenLayout';
import { isUnlocked } from '../systems/unlocks';
import { adoptWingmate, bringWingmate, flightsToGrow, flightsWith, mateLevel, ownsWingmate, TOP_LEVEL } from '../systems/wingmates';
import { burstPart, freshKit, markKitSeen, ownedShips, pieceFrom, shipName, shipOf, swapPiece, type KitPiece, type KitTab } from '../systems/workshop';
import { addText, box, Button, coverScreen, fitImage } from '../ui/widgets';

type Tab = 'ship' | KitTab;
/** What the Ship tab's tiles are for. */
type ShipPart = KitPiece | 'plating';

// Depths, the same as the Paint Shop's: the cover hides the Hangar, then the ship, then buttons and words
const COVER_DEPTH = 300;
const SHIP_DEPTH = 305;
const UI = 320;

const INFO_W = 700;
const INFO_H = 130;
const TILE = { w: 112, h: 118, step: 120, rowStep: 130, perRow: 6 };
const METER_WORDS: Record<MeterColor, [string, string]> = {
  green: ['plenty', '#9BE27A'],
  yellow: ['just enough', '#FFD277'],
  red: ['too hungry!', '#FF9F8F'],
};

/** One square to tap. */
interface Tile {
  picture: Phaser.GameObjects.Image;
  words: string; // underneath the picture
  color: string;
  on: boolean; // gold edge: it's on the ship
  picked: boolean; // white edge: the box above is about it
  locked?: boolean;
  fresh?: boolean; // a NEW badge
  tap: () => void;
}

/** What the info box says, and its button. */
interface Info {
  title: string;
  words: string;
  on?: boolean; // gold edge
  button?: { label: string; style?: 'go' | 'gold' | 'quiet' | 'normal'; enabled?: boolean; twoTaps?: boolean; press: () => void };
  note?: string; // small and red, under the button
}

export class Workshop {
  private objects: Phaser.GameObjects.GameObject[] = [];
  private ship: ShipModel | null = null;
  private tab: Tab = 'ship';
  private piece: ShipPart = 'wings';
  private gun: GunSlot = 'nose';
  private gizmo: Gizmo = GIZMOS[0];
  private burst: SparkBurst;
  private mate: Wingmate;
  private fresh = new Set<string>(); // what was NEW when this tab opened
  private confirm: { button: Button; label: string; timer: Phaser.Time.TimerEvent } | null = null;
  private bob = 0;
  private y: { title: number; ship: number; tabs: number; info: number; switches: number; done: number };

  constructor(
    private scene: Phaser.Scene,
    private profile: Profile,
    private priceMult: number,
    private onDone: () => void,
    startOn: Tab = 'ship',
  ) {
    const m = currentMenuLayout();
    this.y = { title: pinTop(m, 60), ship: spread(m, 190), tabs: spread(m, 335), info: spread(m, 440), switches: spread(m, 552), done: pinBottom(m, 960) };
    this.burst = BURSTS.find((b) => b.id === profile.loadout.burst) ?? BURSTS[0];
    this.mate = WINGMATES.find((w) => w.id === profile.loadout.mate) ?? WINGMATES[0];
    if (startOn === 'ship') this.draw();
    else this.showTab(startOn);
  }

  /** The ship bobs gently. Call every frame. */
  update(dt: number): void {
    this.bob += dt;
    if (!this.ship) return;
    this.ship.setPosition(GAME_W / 2, this.y.ship + Math.sin(this.bob * 2.2) * 5);
    this.ship.update(dt);
  }

  /** Removes everything the Workshop drew. */
  destroy(): void {
    this.confirm?.timer.remove();
    this.confirm = null;
    for (const obj of this.objects) obj.destroy();
    this.objects = [];
    this.ship?.destroy();
    this.ship = null;
  }

  private keep<T extends Phaser.GameObjects.GameObject>(obj: T): T {
    this.objects.push(obj);
    return obj;
  }

  private text(x: number, y: number, words: string, size: number, color = '#FFFFFF'): Phaser.GameObjects.Text {
    return this.keep(addText(this.scene, x, y, words, size, color).setDepth(UI));
  }

  // --- Drawing it ------------------------------------------------------------------------

  /** Draws the whole panel again (after every tap: it's quick). */
  private draw(): void {
    this.destroy();
    const { scene, profile: p } = this;
    const cx = GAME_W / 2;
    this.keep(coverScreen(scene, 0x141a33, 1).setInteractive().setDepth(COVER_DEPTH));
    this.keep(fitImage(addArt(scene, 60, this.y.title, 'icon-workshop'), 54).setDepth(UI));
    this.text(104, this.y.title, 'Workshop', 42, '#FFD277').setOrigin(0, 0.5);
    this.keep(addArt(scene, GAME_W - 210, this.y.title, 'hud-scrap').setDepth(UI));
    this.text(GAME_W - 30, this.y.title, p.scrap.toLocaleString('en-US'), 32, '#FFD277').setOrigin(1, 0.5);

    this.shipAndNumbers();
    this.tabButtons();
    if (this.tab === 'ship') this.shipTab();
    else if (this.tab === 'gizmos') this.gizmoTab();
    else if (this.tab === 'burst') this.burstTab();
    else this.buddyTab();
    this.keep(new Button(scene, cx, this.y.done, 'Done', () => this.onDone(), { width: 300, height: 84, size: 34, style: 'quiet', depth: UI }).container);
  }

  /** The ship you've built, its silly name, and what it's like: armor and speed on the left, power and energy on the right. */
  private shipAndNumbers(): void {
    const { scene, profile: p } = this;
    const cx = GAME_W / 2;
    const y = this.y.ship;
    this.keep(scene.add.ellipse(cx, y + 88, 240, 44, 0x000000, 0.3).setDepth(COVER_DEPTH + 1));
    this.ship = new ShipModel(scene, cx, y, shipPartsFor(p.loadout, shipLookOf(p), 0), { depth: SHIP_DEPTH, scale: 1.5, shadow: false });
    const buddy = WINGMATES.find((w) => w.id === p.loadout.mate);
    if (buddy) this.keep(fitImage(addArt(scene, cx - 104, y + 50, buddy.icon), 62).setDepth(UI));
    this.update(0);

    const hull = shipOf(p.loadout);
    const meter = energyOf(p.loadout);
    const [word, color] = METER_WORDS[meter.color];
    const column = (x: number, origin: number, lines: [string, number, string][]) => {
      let at = y - 60;
      for (const [words, size, ink] of lines) {
        const line = this.text(x, at, words, size, ink).setOrigin(origin, 0.5);
        if (line.width > 220) line.setScale(220 / line.width);
        at += size + 12;
      }
    };
    column(34, 0, [[shipName(p.loadout), 30, '#FFD277'], [`Armor ${hull.armor}`, 22, '#F4ECD8'], [`Speed ${hull.speed}`, 22, '#F4ECD8']]);
    column(GAME_W - 34, 1, [['Ship Power', 20, '#F4ECD8'], [shipPowerOf(p.loadout).total.toLocaleString('en-US'), 34, '#FFD277'], [`Energy: ${word}`, 20, color]]);
  }

  private tabButtons(): void {
    const tabs: [Tab, string][] = [['ship', 'Ship'], ['gizmos', 'Gizmos'], ['burst', 'Burst'], ['buddy', 'Buddy']];
    const fresh = freshKit(this.profile);
    tabs.forEach(([tab, label], i) => {
      const x = GAME_W / 2 + (i - 1.5) * 178;
      const style = this.tab === tab ? 'normal' : 'quiet';
      this.keep(new Button(this.scene, x, this.y.tabs, label, () => this.showTab(tab), { width: 168, height: 62, size: 26, style, depth: UI }).container);
      if (tab !== this.tab && fresh.some((f) => f.tab === tab)) this.newBadge(x + 58, this.y.tabs - 28);
    });
  }

  // --- Ship: wings and engine ----------------------------------------------------------------

  private shipTab(): void {
    this.switches([['wings', 'Wings'], ['engine', 'Engine'], ['plating', 'Plating']], this.piece, (piece) => (this.piece = piece));
    if (this.piece === 'plating') this.platingTiles();
    else this.swapTiles(this.piece);
  }

  /** Plating: you buy it in order, and it goes on every ship you own. */
  private platingTiles(): void {
    const p = this.profile;
    const have = p.loadout.plating;
    const next = nextPlating(p);
    const now = have > 0 ? PLATINGS[have - 1].name : 'No plating yet';
    if (!next) this.infoBox({ title: now, words: 'The toughest there is! Every ship you own has it.', on: true });
    else {
      const info: Info = { title: next.name, words: `${next.blurb} For every ship!` };
      if (this.isOpen(next.unlock)) this.forSale(info, next.price, () => buyPlating(p, this.priceMult).ok);
      else info.words = lockedWords(next.unlock);
      this.infoBox(info);
    }
    this.tiles(
      PLATINGS.map((plating, i): Tile => ({
        picture: fitImage(addArt(this.scene, 0, 0, 'icon-plating'), 70),
        ...this.tileWords(i < have || this.isOpen(plating.unlock), i < have, i === have - 1 ? 'On!' : null, plating.price, 'Yours'),
        on: i === have - 1,
        picked: plating === next,
        locked: i >= have && !this.isOpen(plating.unlock),
        tap: () => {},
      })),
    );
  }

  private swapTiles(piece: KitPiece): void {
    const p = this.profile;
    const l = p.loadout;
    const from = pieceFrom(l, piece);
    const own = HULLS.find((h) => h.id === l.hull)!;
    const what = piece === 'wings' ? 'Wings' : 'Engine';
    const info: Info = from
      ? { title: `${from.name} ${what.toLowerCase()}`, words: pieceWords(piece, own, from), on: true, button: { label: 'Put back', style: 'quiet', press: () => this.swap(piece, null) } }
      : { title: `${own.name}'s own ${what.toLowerCase()}`, words: 'Tap another ship to try its ' + (piece === 'wings' ? 'wings' : 'engine') + '. Swaps are free!' };
    this.infoBox(info);
    this.tiles(
      ownedShips(p).map((ship): Tile => {
        const on = ship.id === (from ?? own).id;
        return {
          picture: fitImage(addArt(this.scene, 0, 0, ship.icon), 76),
          words: ship.id === own.id ? 'Its own' : ship.name,
          color: on ? '#FFD277' : '#F4ECD8',
          on,
          picked: false,
          tap: () => this.swap(piece, ship),
        };
      }),
    );
  }

  private swap(piece: KitPiece, ship: Hull | null): void {
    const before = shipName(this.profile.loadout);
    swapPiece(this.profile, piece, ship?.id ?? null);
    commit();
    playSound(this.scene, 'sfx-ui-buy');
    this.draw();
    const after = shipName(this.profile.loadout);
    if (after !== before) this.cheer(`It's a ${after}!`);
  }

  // --- Gizmos ------------------------------------------------------------------------------

  private gizmoTab(): void {
    const p = this.profile;
    const g = this.gizmo;
    const sockets = pluggedIn(p, this.gun);
    const gunName = this.gun === 'nose' ? 'Nose Cannon' : 'Tail Gun';
    const weapon = this.gun === 'nose' ? noseOf(p.loadout).levels[0] : p.loadout.tail ? getTailGun(p.loadout.tail).modes[0].levels[0] : null;
    const plugged = sockets.includes(g.id);
    const open = this.isOpen(g.unlock);
    const info: Info = { title: g.name, words: g.blurb, on: plugged };
    if (!open) info.words = lockedWords(g.unlock);
    else if (!ownsGizmo(p, g.id)) this.forSale(info, g.price, () => buyGizmo(p, g, this.priceMult).ok && (plugIn(p, this.gun, g.id), true));
    else if (plugged) info.button = { label: 'Pull it out', style: 'quiet', press: () => this.done(unplug(p, this.gun, g.id).ok, 'sfx-ui-sell') };
    else if (sockets.length >= SOCKETS) {
      info.button = { label: 'Plug it in', enabled: false, press: () => {} };
      info.note = 'Both sockets are full!';
    } else info.button = { label: 'Plug it in', style: 'gold', press: () => this.done(plugIn(p, this.gun, g.id).ok) };
    // It's fine to plug in one that rests, but say so
    if (open && !weapon) info.words = `${g.blurb} (You have no Tail Gun yet.)`;
    else if (open && weapon && !gizmoFits(weapon, g.id)) info.words = `It just naps in this ${gunName}. Try it in another one!`;
    this.infoBox(info);

    const names = (gun: GunSlot) => `${gun === 'nose' ? 'Nose' : 'Tail'}: ${pluggedIn(p, gun).length} of ${SOCKETS}`;
    this.switches([['nose', names('nose')], ['tail', names('tail')]], this.gun, (gun) => (this.gun = gun));
    this.tiles(
      GIZMOS.map((gizmo): Tile => {
        const unlocked = this.isOpen(gizmo.unlock);
        const owned = ownsGizmo(p, gizmo.id);
        const on = sockets.includes(gizmo.id);
        return {
          picture: fitImage(addArt(this.scene, 0, 0, gizmo.icon), 70),
          ...this.tileWords(unlocked, owned, on ? 'Plugged in' : null, gizmo.price),
          on,
          picked: gizmo === g,
          locked: !unlocked,
          fresh: this.fresh.has(gizmoPart(gizmo.id)),
          tap: () => this.pick(() => (this.gizmo = findGizmo(gizmo.id)!)),
        };
      }),
    );
  }

  // --- Spark Bursts --------------------------------------------------------------------------

  private burstTab(): void {
    const l = this.profile.loadout;
    const b = this.burst;
    const on = l.burst === b.id;
    this.infoBox({ title: b.name, words: this.isOpen(b.unlock) ? b.blurb : lockedWords(b.unlock), on });
    this.text(GAME_W / 2, this.y.switches, 'What should the SPARK button do?', 24, '#F4ECD8');
    this.tiles(
      BURSTS.map((burst): Tile => {
        const unlocked = this.isOpen(burst.unlock);
        return {
          picture: fitImage(addArt(this.scene, 0, 0, burst.icon), 64),
          words: unlocked ? (l.burst === burst.id ? 'Ready!' : burst.name) : 'Locked',
          color: l.burst === burst.id ? '#FFD277' : unlocked ? '#F4ECD8' : '#B4BCDD',
          on: l.burst === burst.id,
          picked: burst === b,
          locked: !unlocked,
          fresh: this.fresh.has(burstPart(burst.id)),
          tap: () =>
            this.pick(() => {
              this.burst = burst;
              if (unlocked) l.burst = burst.id; // Bursts are free: earn one and it's yours
            }),
        };
      }),
      true,
    );
  }

  // --- Buddies ---------------------------------------------------------------------------------

  private buddyTab(): void {
    const p = this.profile;
    const w = this.mate;
    const here = p.loadout.mate === w.id;
    const open = this.isOpen(w.unlock);
    const info: Info = { title: w.name, words: open ? w.blurb : lockedWords(w.unlock), on: here };
    if (open && !ownsWingmate(p, w)) this.forSale(info, w.price, () => adoptWingmate(p, w, this.priceMult).ok);
    else if (open) {
      info.button = here
        ? { label: 'Stay home', style: 'quiet', press: () => this.done(bringWingmate(p, null).ok, 'sfx-ui-sell') }
        : { label: 'Come along!', style: 'gold', press: () => this.done(bringWingmate(p, w).ok) };
    }
    this.infoBox(info);
    // How grown up they are: a row of stars, and how long till the next one
    if (open && ownsWingmate(p, w)) {
      const flights = flightsWith(p, w.id);
      const left = flightsToGrow(flights);
      const words = this.text(GAME_W / 2 + 84, this.y.switches, left === null ? 'All grown up! So proud.' : `Clear ${left} more ${left === 1 ? 'level' : 'levels'} together to grow!`, 22, '#F4ECD8');
      const start = words.x - words.width / 2 - 26 - (TOP_LEVEL - 1) * 30;
      for (let i = 0; i < TOP_LEVEL; i++) {
        this.keep(this.scene.add.star(start + i * 30, this.y.switches, 5, 6, 13, i < mateLevel(flights) ? PALETTE.supernovaGold : 0x2c365c).setStrokeStyle(3, PALETTE.outline).setDepth(UI));
      }
    } else this.text(GAME_W / 2, this.y.switches, 'Buddies grow when you clear levels together!', 24, '#F4ECD8');
    this.tiles(
      WINGMATES.map((mate): Tile => {
        const unlocked = this.isOpen(mate.unlock);
        const owned = ownsWingmate(p, mate);
        const on = p.loadout.mate === mate.id;
        return {
          picture: fitImage(addArt(this.scene, 0, 0, mate.icon), 70),
          ...this.tileWords(unlocked, owned, on ? 'Flying!' : null, mate.price, `Level ${mateLevel(flightsWith(p, mate.id))}`),
          on,
          picked: mate === w,
          locked: !unlocked,
          fresh: this.fresh.has(mate.id),
          tap: () => this.pick(() => (this.mate = mate)),
        };
      }),
      true,
    );
  }

  // --- The pieces every tab is made of ------------------------------------------------------------

  private infoBox(info: Info): void {
    const cx = GAME_W / 2;
    const y = this.y.info;
    this.keep(box(this.scene, cx, y, INFO_W, INFO_H, info.on ? PALETTE.supernovaGold : PALETTE.brass).setDepth(UI));
    const left = cx - INFO_W / 2 + 26;
    const room = info.button ? 420 : INFO_W - 52;
    const title = this.text(left, y - 34, info.title, 28).setOrigin(0, 0.5);
    if (title.width > room) title.setScale(room / title.width);
    this.text(left, y + 16, info.words, 20, '#F4ECD8').setOrigin(0, 0.5).setAlign('left').setWordWrapWidth(room);
    if (!info.button) return;
    const { label, style = 'normal', enabled = true, twoTaps, press } = info.button;
    const bx = cx + INFO_W / 2 - 112;
    const by = info.note ? y - 12 : y;
    const button: Button = new Button(this.scene, bx, by, label, () => (twoTaps ? this.confirmThen(button, label, press) : press()), { width: 200, height: 64, size: 22, style, depth: UI });
    this.keep(button.setEnabled(enabled).container);
    if (info.note) this.text(bx, y + 44, info.note, 17, '#FF9F8F');
  }

  /** Puts a Buy button on the info box. */
  private forSale(info: Info, price: number, buy: () => boolean): void {
    const cost = shopPrice(price, this.priceMult);
    const short = cost - this.profile.scrap;
    info.button = { label: `Buy ${cost}`, style: 'gold', enabled: short <= 0, twoTaps: true, press: () => this.done(buy(), 'sfx-ui-buy', 'Ooh, shiny!') };
    if (short > 0) info.note = `Need ${short} more`;
  }

  /** Two or three buttons side by side: which piece, or which gun, the tiles are for. */
  private switches<T extends string>(choices: [T, string][], now: T, choose: (choice: T) => void): void {
    choices.forEach(([choice, label], i) => {
      const step = choices.length > 2 ? 226 : 290;
      const x = GAME_W / 2 + (i - (choices.length - 1) / 2) * step;
      const style = choice === now ? 'go' : 'quiet';
      this.keep(new Button(this.scene, x, this.y.switches, label, () => this.pick(() => choose(choice)), { width: step - 16, height: 58, size: 24, style, depth: UI }).container);
    });
  }

  /** The words under a gizmo or a buddy: locked, its price, or what it's up to. */
  private tileWords(unlocked: boolean, owned: boolean, busy: string | null, price: number, idle = 'Yours'): { words: string; color: string } {
    if (!unlocked) return { words: 'Locked', color: '#B4BCDD' };
    if (busy) return { words: busy, color: '#FFD277' };
    if (owned) return { words: idle, color: '#9BE27A' };
    const cost = shopPrice(price, this.priceMult);
    return { words: String(cost), color: this.profile.scrap >= cost ? '#FFFFFF' : '#FF9F8F' };
  }

  /** Rows of tiles, 6 to a row (or one row of 5 bigger ones). A shorter last row sits in the middle. */
  private tiles(list: Tile[], big = false): void {
    const m = currentMenuLayout();
    const k = big ? 1.12 : 1;
    const perRow = big ? 5 : TILE.perRow;
    list.forEach((tile, i) => {
      const row = Math.floor(i / perRow);
      const inRow = Math.min(perRow, list.length - row * perRow);
      const x = GAME_W / 2 + ((i % perRow) - (inRow - 1) / 2) * TILE.step * (big ? 1.17 : 1);
      this.tile(tile, x, spread(m, (big ? 700 : 665) + row * TILE.rowStep), TILE.w * k, TILE.h * k);
    });
  }

  private tile(t: Tile, x: number, y: number, w: number, h: number): void {
    const { scene } = this;
    const edge = t.on ? PALETTE.supernovaGold : t.picked ? 0xffffff : 0x56608c;
    const tile = this.keep(scene.add.container(x, y, [box(scene, 0, 0, w, h, edge)]).setDepth(UI));
    t.picture.setPosition(0, -13);
    if (t.locked) t.picture.setTint(0x333333);
    tile.add(t.picture);
    const words = addText(scene, 0, h / 2 - 20, t.words, 18, t.color);
    if (words.width > w - 12) words.setScale((w - 12) / words.width);
    tile.add(words);
    if (t.fresh) this.newBadge(x + w / 2 - 16, y - h / 2 + 4);
    tile.setSize(w, h).setInteractive(new Phaser.Geom.Rectangle(0, 0, w, h), Phaser.Geom.Rectangle.Contains);
    tile.on('pointerdown', () => tile.setScale(0.95));
    tile.on('pointerout', () => tile.setScale(1));
    tile.on('pointerup', () => {
      tile.setScale(1);
      playSound(scene, 'sfx-ui-tap');
      t.tap();
    });
  }

  /** A little red NEW badge at (x, y). */
  private newBadge(x: number, y: number): void {
    const g = this.keep(this.scene.add.graphics({ x, y }).setDepth(UI + 1));
    g.fillStyle(PALETTE.outline, 1).fillRoundedRect(-31, -15, 62, 30, 11);
    g.fillStyle(0xe8443a, 1).fillRoundedRect(-28, -12, 56, 24, 9);
    const word = this.text(x, y, 'NEW', 16).setDepth(UI + 2);
    if (word.width > 46) word.setScale(46 / word.width); // (a phone's letters are bigger)
  }

  // --- Tapping -----------------------------------------------------------------------------------

  private isOpen(rule: UnlockRule): boolean {
    return isUnlocked(rule, this.profile.campaign, this.profile.supernova);
  }

  private showTab(tab: Tab): void {
    if (tab === this.tab) return;
    this.tab = tab;
    // What's NEW keeps its badge while this tab is open, and is seen from now on
    this.fresh = new Set(tab === 'ship' ? [] : freshKit(this.profile).filter((f) => f.tab === tab).map((f) => f.id));
    if (tab !== 'ship' && markKitSeen(this.profile, tab)) commit();
    this.resetConfirm();
    this.draw();
  }

  private pick(change: () => void): void {
    this.resetConfirm();
    change();
    commit();
    this.draw();
  }

  /** After a button did its thing: a sound, a save and a fresh panel. */
  private done(ok: boolean, sound = 'sfx-ui-buy', cheer?: string): void {
    if (!ok) {
      playSound(this.scene, 'sfx-ui-error');
      return;
    }
    commit();
    playSound(this.scene, sound);
    this.draw();
    if (cheer) this.cheer(cheer);
  }

  /** A happy word that floats up from the ship and fades. */
  private cheer(text: string): void {
    const word = addText(this.scene, GAME_W / 2, this.y.ship - 30, text, 34, '#FFD277').setDepth(UI + 3);
    this.scene.tweens.add({ targets: word, y: this.y.ship - 80, alpha: 0, delay: 700, duration: 900, onComplete: () => word.destroy() });
  }

  private confirmThen(button: Button, label: string, action: () => void): void {
    if (this.confirm?.button === button) {
      this.resetConfirm();
      action();
      return;
    }
    this.resetConfirm();
    button.setLabel('Sure? Tap!');
    this.confirm = { button, label, timer: this.scene.time.delayedCall(2500, () => this.resetConfirm()) };
  }

  private resetConfirm(): void {
    if (!this.confirm) return;
    this.confirm.timer.remove();
    this.confirm.button.setLabel(this.confirm.label);
    this.confirm = null;
  }
}

function lockedWords(rule: UnlockRule): string {
  return rule.kind === 'level' ? `Locked. Clear ${getLevel(rule.level).name} to unlock!` : 'Locked for now!';
}

/** "Tougher, but slower." What another ship's wings or engine do to this body. */
function pieceWords(piece: KitPiece, own: Hull, from: Hull): string {
  const faster = from.speed > own.speed;
  if (piece === 'engine') return faster ? 'Vroom! Faster, with a fancy new trail.' : 'Slower, but what a trail!';
  const tougher = from.armor > own.armor;
  if (tougher && !faster) return 'Tougher wings, and a bit heavier. Clonk!';
  if (!tougher && faster) return 'Lighter wings: quicker, but not as tough.';
  return tougher ? 'Tougher AND quicker wings. Fancy!' : 'Not tougher, not quicker. But so stylish!';
}
