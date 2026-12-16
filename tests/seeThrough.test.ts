/** The droid's bubble turns to glass when your ship is under it (src/systems/seeThrough.ts). */
import { describe, expect, it } from 'vitest';
import { BUBBLE, GLASS, SHIP_ROOM, glassStep, shipUnderBubble, solidness } from '../src/systems/seeThrough';

describe('the droid\'s speech bubble', () => {
  const bubble = { x: 384, y: 795 };

  it('knows when the ship is under it, and when it is not', () => {
    expect(shipUnderBubble(bubble, { x: 384, y: 800 })).toBe(true);
    expect(shipUnderBubble(bubble, { x: 100, y: 790 })).toBe(true);
    expect(shipUnderBubble(bubble, { x: 384, y: 500 })).toBe(false);
    expect(shipUnderBubble(bubble, { x: 384, y: bubble.y - BUBBLE.h / 2 - SHIP_ROOM - 1 })).toBe(false);
  });

  it('fades to glass and back, quickly and smoothly', () => {
    let glass = 0;
    for (let i = 0; i < 15; i++) glass = glassStep(glass, true, 1 / 60);
    expect(glass).toBe(1);
    expect(glassStep(glass, false, 1 / 60)).toBeGreaterThan(0.8); // no sudden jump
    for (let i = 0; i < 15; i++) glass = glassStep(glass, false, 1 / 60);
    expect(glass).toBe(0);
  });

  it('is solid when nothing is under it, and the words stay the easiest to see', () => {
    expect(solidness(0, GLASS.box)).toBe(1);
    expect(solidness(1, GLASS.box)).toBeCloseTo(GLASS.box);
    expect(GLASS.words).toBeGreaterThan(GLASS.face);
    expect(GLASS.face).toBeGreaterThan(GLASS.box);
    expect(GLASS.box).toBeLessThan(0.35); // you can really see the ship
  });
});
