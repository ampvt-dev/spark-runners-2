/**
 * SEE-THROUGH SPEECH BUBBLES: you can always see your own ship.
 *
 * The droid's speech bubble sits low on the screen, right where most pilots
 * fly. When the ship goes under it, the bubble turns to glass until the ship
 * comes out again.
 *
 * No Phaser here, so tests/seeThrough.test.ts can check every rule.
 */

/** The bubble's size, in game units. */
export const BUBBLE = { w: 640, h: 92 };

/** The ship counts as "under" a little before it touches, so the bubble is already clear when it gets there. */
export const SHIP_ROOM = 50;

/** How solid each piece is when it's glass (1 = solid). The words stay the clearest, so you can still read them. */
export const GLASS = { box: 0.22, face: 0.5, words: 0.75 };

/** Is the ship under a bubble whose middle is at (x, y)? */
export function shipUnderBubble(bubble: { x: number; y: number }, ship: { x: number; y: number }): boolean {
  return Math.abs(ship.x - bubble.x) < BUBBLE.w / 2 + SHIP_ROOM && Math.abs(ship.y - bubble.y) < BUBBLE.h / 2 + SHIP_ROOM;
}

/** How far along the change to glass is (0 = solid, 1 = glass) after `dt` more seconds. It takes a fifth of a second. */
export function glassStep(now: number, under: boolean, dt: number): number {
  return Math.max(0, Math.min(1, now + (under ? dt : -dt) * 5));
}

/** How solid a piece is, part-way to glass. */
export const solidness = (glass: number, whenGlass: number): number => 1 - glass * (1 - whenGlass);
