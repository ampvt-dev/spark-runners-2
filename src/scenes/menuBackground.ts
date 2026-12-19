/**
 * The background behind menu screens: moonlit Rustfall from above, with lantern
 * strings down the sides, scrolling slowly (or another world's ground, if one is
 * asked for). It's darkened a little, so the buttons stand out.
 * Uses the designer's Hangar picture when `hangar` is true and it exists.
 * In December it snows out there, and the Hangar gets colored lights.
 * On a tall phone screen it fills the extra height above and below too.
 */
import Phaser from 'phaser';
import { GAME_W, currentMenuLayout } from '../config/display';
import { displaySize, hasRealArt, tex } from '../game/art';
import { ScrollingLayer } from '../game/ScrollingLayer';
import { fireworks, snowfall, stringLights } from '../game/holidayFx';
import { isHolidayTime, isNewYearsEve, isSnowingOn } from '../systems/holiday';
import { fullScreenPicture } from '../ui/screenFill';

/** The party yard at night: the designer's picture, or plain Rustfall if it's missing. */
const NIGHT_YARD = hasRealArt('bg-menu-night') ? 'bg-menu-night' : 'bg-rustfall-far';
/** How dark it gets behind the buttons: the night picture is already dark, a level's ground isn't. */
const SHADE = { night: 0.3, ground: 0.55 };

/** The big pictures drawMenuBackground() shows: load these in the screen's preload(). */
export function menuBackgroundArt(hangar = false, groundKey = NIGHT_YARD): string[] {
  if (hangar) return hasRealArt('bg-hangar') ? ['bg-hangar'] : []; // otherwise the workshop is drawn by code
  return [groundKey];
}

export function drawMenuBackground(scene: Phaser.Scene, hangar = false, groundKey = NIGHT_YARD, shiftY = 0): void {
  if (hangar && hasRealArt('bg-hangar')) {
    fullScreenPicture(scene, 'bg-hangar', shiftY); // shiftY lines the workbench up under the ship on a phone
    if (isHolidayTime()) hangarLights(scene);
    return;
  }
  if (hangar) {
    drawWorkshop(scene);
    return;
  }
  const { top, bottom } = currentMenuLayout(); // 0 to 1024 on an iPad, taller on a phone
  const ground = new ScrollingLayer(scene, tex(scene, groundKey), displaySize(groundKey)[0], top, bottom);
  scene.add.rectangle(GAME_W / 2, (top + bottom) / 2, GAME_W, bottom - top, 0x0e1226, groundKey === 'bg-menu-night' ? SHADE.night : SHADE.ground);
  const scroll = (_t: number, delta: number) => ground.scroll((delta / 1000) * 20);
  scene.events.on(Phaser.Scenes.Events.UPDATE, scroll);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.UPDATE, scroll));
  if (isSnowingOn(groundKey)) {
    if (isNewYearsEve()) fireworks(scene, top, bottom);
    snowfall(scene, top, bottom);
  }
}

/** A string of holiday lights across the workshop, under the "Ship look" words and behind the ship. */
function hangarLights(scene: Phaser.Scene): void {
  const m = currentMenuLayout();
  const y = m.top + (m.upBy > 0 ? 166 : 138); // the words can take two lines on a phone
  stringLights(scene, [{ x: -10, y }, { x: 250, y }, { x: 518, y }, { x: GAME_W + 10, y }], 20);
}

/** A cozy junkyard workshop, drawn by code until the designer's Hangar picture arrives. */
function drawWorkshop(scene: Phaser.Scene): void {
  const g = scene.add.graphics();
  const { top, bottom } = currentMenuLayout(); // the whole screen, a phone's extra height too
  g.fillStyle(0x1a1f3d, 1).fillRect(0, top, GAME_W, bottom - top);
  // Pegboard wall: rows of little holes
  g.fillStyle(0x141a33, 1);
  for (let y = 120; y < 520; y += 28) for (let x = 14 + ((y / 28) % 2) * 14; x < GAME_W; x += 28) g.fillCircle(x, y, 3);
  // Hanging tools (simple silhouettes)
  g.fillStyle(0x2c365c, 1);
  g.fillRoundedRect(40, 150, 14, 120, 6).fillCircle(47, 150, 22);
  g.fillRoundedRect(GAME_W - 70, 170, 12, 110, 5).fillRect(GAME_W - 88, 160, 48, 20);
  g.fillRoundedRect(90, 200, 10, 90, 5).fillTriangle(80, 200, 110, 200, 95, 175);
  // Workbench floor
  g.fillStyle(0x3b2a2a, 1).fillRect(0, 470, GAME_W, bottom - 470);
  g.fillStyle(0x4a3434, 1);
  for (let x = -40; x < GAME_W; x += 80) g.fillRect(x, 470, 6, bottom - 470);
  g.fillStyle(0x000000, 0.25).fillRect(0, 470, GAME_W, 14);
  // A warm lamp glow over the ship
  g.fillStyle(0xffd277, 0.06).fillCircle(GAME_W / 2, 300, 260);
  g.fillStyle(0xffd277, 0.05).fillCircle(GAME_W / 2, 300, 180);
}
