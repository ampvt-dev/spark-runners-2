/**
 * MINES: shots that stop and wait (the Mine Layer tail gun).
 *
 * A mine rolls out of the tail, slows down, and then just sits there. Any robot
 * that flies into it gets a nasty surprise. After a few seconds it blinks and
 * fizzles out, so the sky never fills up.
 *
 * No Phaser here, so tests/gear.test.ts can check it.
 */

/** It takes this long to roll to a stop. */
export const MINE_ROLL_SECS = 0.7;
/** It blinks for this long before it fizzles out. */
export const MINE_BLINK_SECS = 1;

/** How fast a mine is rolling, `age` seconds after it was dropped (it starts at `top`). */
export function mineSpeed(age: number, top: number): number {
  const left = Math.max(0, 1 - age / MINE_ROLL_SECS);
  return top * left * left;
}

/** Is it time to blink? (`waits`: how many seconds this mine waits in all.) */
export function mineBlinks(age: number, waits: number): boolean {
  return age > waits - MINE_BLINK_SECS && Math.floor(age * 10) % 2 === 0;
}
