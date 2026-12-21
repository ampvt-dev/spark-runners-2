/**
 * ART LOADER
 *
 * Loads every file from the asset manifest (src/data/assets.ts) that actually
 * exists in public/assets. Anything still missing gets a placeholder shape,
 * drawn the first time the game needs it.
 *
 * Everywhere else in the game, use:
 *   addArt(scene, x, y, 'enemy-rustfall-drone')   → an image at the right size
 *   tex(scene, 'enemy-rustfall-drone')            → the texture key, ready to use
 *
 * BIG PICTURES (everything in assets/backgrounds/: grounds, the title, story
 * pictures...) don't load at the start, because together they're too much for
 * an iPhone's memory. A screen that shows one asks for it in its preload():
 *   preload() { loadBigArt(this, ['bg-title']); }
 * When the screen closes, its big pictures are let go (see systems/bigArt.ts).
 *
 * CHRISTMAS: in December a picture with a Christmas version ("-holiday", see
 * src/systems/holiday.ts) loads that file instead, under the usual name. So
 * every screen shows it without knowing.
 *
 * WORLD PICTURES (robots, bosses, ground things, scenery) work the same way:
 * a level loads its own world's, and lets go of the last world's.
 * src/systems/worldArt.ts works out which ones a level needs.
 */
import Phaser from 'phaser';
import presentFiles from 'virtual:asset-files';
import { ASSETS, type ImageAsset } from '../data/assets';
import { GAME_W, GAME_H } from '../config/display';
import { drawPlaceholder } from './placeholders';
import { BigArtKeeper } from '../systems/bigArt';
import { isWorldArt } from '../systems/worldArt';
import { shippedFile } from '../systems/shippedArt';
import { goldPlate } from '../systems/goldPlate';
import { holidayKey, isHolidayVersion } from '../systems/holiday';

const present = new Set(presentFiles);
/** The file to load: in the finished game the big backgrounds are WebP, which is quicker to download. */
const fileOf = (a: { file: string }) => shippedFile(a.file, import.meta.env.PROD);
const images = new Map<string, ImageAsset>();
for (const a of ASSETS) if (a.kind === 'image') images.set(a.key, a);

/** The picture whose file `a` really loads: in December, its Christmas version (if there's one). */
function sourceOf(a: ImageAsset): ImageAsset {
  const christmas = images.get(holidayKey(a.key));
  return christmas && present.has(fileOf(christmas)) ? christmas : a;
}

function imageAsset(key: string): ImageAsset {
  const asset = images.get(key);
  if (!asset) throw new Error(`No image called "${key}" in src/data/assets.ts`);
  return asset;
}

/** How many big pictures nobody is showing may stay in memory (each is about 6 MB). */
const SPARE_BIG_PICTURES = 3;
const bigKeeper = new BigArtKeeper(SPARE_BIG_PICTURES);
/** How many world pictures nobody is showing may stay: about one world's worth, so playing a level again starts fast. */
const SPARE_WORLD_PICTURES = 60;
const worldKeeper = new BigArtKeeper(SPARE_WORLD_PICTURES);
const keeperOf = (key: string) => (isWorldArt(key) ? worldKeeper : bigKeeper);
/** Screens we're already waiting on to close. */
const watching = new Set<string>();
/** Big pictures drawn by code because the real file wasn't loaded in time. */
const standIns = new Set<string>();

/** Full-screen pictures and world pictures load per screen, not at the start. */
function isBig(a: ImageAsset): boolean {
  return a.file.startsWith('assets/backgrounds/') || isWorldArt(a.key);
}

/** Notes that `scene` shows big picture `key`, and lets it go when the scene closes. */
function useBig(scene: Phaser.Scene, key: string): void {
  const screen = scene.sys.settings.key;
  keeperOf(key).use(key, screen);
  if (watching.has(screen)) return;
  watching.add(screen);
  // By the time this runs, Phaser has already cleared the closing screen's pictures off it.
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    watching.delete(screen);
    dropPictures(scene, [...bigKeeper.release(screen), ...worldKeeper.release(screen)]);
  });
}

/** Really throws pictures away, to free the iPad's memory. (Never one that something on screen still shows.) */
export function dropPictures(scene: Phaser.Scene, keys: string[]): void {
  const shown = new Set(scene.children.list.map((thing) => (thing as Phaser.GameObjects.GameObject & { texture?: Phaser.Textures.Texture }).texture?.key));
  for (const old of keys) {
    if (shown.has(old)) continue;
    standIns.delete(old);
    if (scene.textures.exists(old)) scene.textures.remove(old);
  }
}

/**
 * Loads the big pictures a screen shows. Call this from the screen's preload(),
 * so they're ready before create(). Pictures that are still code-drawn
 * (no real file yet) are simply drawn when needed.
 */
export function loadBigArt(scene: Phaser.Scene, keys: string[]): void {
  scene.load.setPath(import.meta.env.BASE_URL);
  for (const key of keys) {
    const asset = sourceOf(imageAsset(key));
    const shownElsewhere = keeperOf(key).inUse(key); // by another screen that's still open
    useBig(scene, key);
    if (!present.has(fileOf(asset))) continue;
    if (scene.textures.exists(key)) {
      // Already loaded. (A code-drawn stand-in gets swapped for the real picture, unless another screen is showing it.)
      if (!standIns.has(key) || shownElsewhere) continue;
      scene.textures.remove(key);
      standIns.delete(key);
    }
    scene.load.image(key, fileOf(asset));
  }
}

/** True once the designer's real file for `key` is in public/assets. */
export function hasRealArt(key: string): boolean {
  const asset = images.get(key);
  return !!asset && present.has(fileOf(asset));
}

/** Asks Phaser to load every real file. Call this from a scene's preload(). */
export function queueAssetLoads(scene: Phaser.Scene): void {
  scene.load.setPath(import.meta.env.BASE_URL);
  for (const a of ASSETS) {
    if (!a.file.startsWith('assets/') || !present.has(fileOf(a))) continue;
    if (a.kind === 'image' && isBig(a)) continue; // big pictures load per screen: see loadBigArt()
    if (a.kind === 'image' && isHolidayVersion(a.key)) continue; // loaded under the usual name, in December
    if (a.kind === 'image') scene.load.image(a.key, sourceOf(a).file);
    else scene.load.audio(a.key, a.file);
  }
}

/** Makes sure there's a texture for `key` (real art or a placeholder) and returns the key. */
export function tex(scene: Phaser.Scene, key: string): string {
  const asset = imageAsset(key);
  if (isBig(asset)) useBig(scene, key); // so it's let go when this screen closes
  if (!scene.textures.exists(key)) {
    if (isBig(asset) && present.has(fileOf(asset))) {
      // The real picture exists, but this screen didn't ask for it in preload(): draw a stand-in
      console.warn(`Big picture "${key}" wasn't loaded. Add it to loadBigArt() in the ${scene.sys.settings.key} screen's preload().`);
      standIns.add(key);
    }
    if (!asset.goldFrom || !drawGoldPlated(scene, asset.goldFrom, key)) drawPlaceholder(scene, asset);
  }
  return key;
}

/** Draws picture `from` again as `key`, with its bare metal turned to gold. Returns false if it can't. */
function drawGoldPlated(scene: Phaser.Scene, from: string, key: string): boolean {
  const source = scene.textures.get(tex(scene, from)).getSourceImage();
  if (!(source instanceof HTMLImageElement || source instanceof HTMLCanvasElement)) return false;
  const canvas = scene.textures.createCanvas(key, source.width, source.height);
  if (!canvas) return false;
  const ctx = canvas.getContext();
  ctx.drawImage(source, 0, 0);
  const dots = ctx.getImageData(0, 0, source.width, source.height);
  goldPlate(dots.data);
  ctx.putImageData(dots, 0, 0);
  canvas.refresh();
  return true;
}

/** How big `key` should look on screen, in game units. */
export function displaySize(key: string): [number, number] {
  const { display } = imageAsset(key);
  return Array.isArray(display) ? display : [GAME_W, GAME_H];
}

/** The scale that makes texture `key` appear at its on-screen size. */
export function artScale(scene: Phaser.Scene, key: string): number {
  const source = scene.textures.get(tex(scene, key)).getSourceImage();
  // Fit the longer side, so a square picture of a tall rocket fills the rocket's height
  const [w, h] = displaySize(key);
  return Math.max(w, h) / Math.max(source.width, source.height);
}

/** Adds an image of `key` at its proper on-screen size. */
export function addArt(scene: Phaser.Scene, x: number, y: number, key: string): Phaser.GameObjects.Image {
  return scene.add.image(x, y, tex(scene, key)).setScale(artScale(scene, key));
}
