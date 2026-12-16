/**
 * ESCORT LEVELS: look after Twinkle, the littlest star (Carnival Comet's
 * Star Parade).
 *
 *  - Twinkle floats along in the parade, and robots shoot at her light.
 *  - A shot that hits her dims her a little, and so does a robot that bumps her.
 *  - If her light runs out she takes a nap (she's fine!), then wakes up with
 *    some of it back. The level never ends because of her.
 *  - She slowly glows brighter by herself when nobody is bothering her.
 *  - At the end she pays scrap: the more light she has left, the more you get.
 *
 * No Phaser here, so tests/escort.test.ts can check every rule.
 */

export const ESCORT = {
  light: 100, // how much light she starts with (and the most she can have)
  shot: 8, // a robot bullet dims her this much
  bump: 12, // a robot flying into her dims her this much
  napSecs: 6, // how long a nap takes
  wakesWith: 45, // how much light she wakes up with
  restSecs: 3, // after this long without a hit, she starts to glow brighter...
  glowPerSec: 2.5, // ...this much each second
  radius: 26, // how big she is to hit
  bonus: 260, // scrap for getting her home with all her light (before difficulty)
  smallestBonus: 60, // she always pays at least this much: she's very grateful
};

/** How Twinkle is doing. */
export type Mood = 'bright' | 'dim' | 'asleep';

export class StarEscort {
  light = ESCORT.light;
  naps = 0; // how many naps she's had
  private napLeft = 0;
  private quiet = 0; // seconds since she was last hit

  get asleep(): boolean {
    return this.napLeft > 0;
  }

  get mood(): Mood {
    if (this.asleep) return 'asleep';
    return this.light < ESCORT.light * 0.4 ? 'dim' : 'bright';
  }

  /** From 0 to 1: how much light is left. */
  get share(): number {
    return this.light / ESCORT.light;
  }

  /** Something hit her. Returns true if that sent her off for a nap. Nothing bothers her while she's asleep. */
  hit(by: 'shot' | 'bump'): boolean {
    if (this.asleep) return false;
    this.quiet = 0;
    this.light = Math.max(0, this.light - ESCORT[by]);
    if (this.light > 0) return false;
    this.napLeft = ESCORT.napSecs;
    this.naps++;
    return true;
  }

  /** Time passes. Returns true at the moment she wakes up. */
  tick(dt: number): boolean {
    if (this.asleep) {
      this.napLeft -= dt;
      if (this.napLeft > 0) return false;
      this.napLeft = 0;
      this.light = ESCORT.wakesWith;
      return true;
    }
    this.quiet += dt;
    if (this.quiet > ESCORT.restSecs) this.light = Math.min(ESCORT.light, this.light + ESCORT.glowPerSec * dt);
    return false;
  }

  /** The thank-you scrap, before difficulty. */
  get bonus(): number {
    return Math.round(Math.max(ESCORT.smallestBonus, ESCORT.bonus * this.share));
  }
}

/** Where she floats: a slow, dreamy wander across the middle of the screen. */
export function twinkleAt(age: number, width: number): { x: number; y: number } {
  const come = Math.min(1, age / 2.5); // she drifts in from the top
  const y = 600 + Math.sin(age * 0.5) * 60;
  return { x: width / 2 + Math.sin(age * 0.32) * width * 0.27, y: -60 + (y + 60) * (1 - (1 - come) ** 2) };
}
