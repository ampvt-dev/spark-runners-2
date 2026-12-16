/**
 * PALETTE: the official Spark Runners colors.
 *
 * These come from the designer's style guide ("Junkyard Comic", Design Review 01).
 * Placeholder shapes, code-drawn bullets and the HUD all use these, so the
 * game already matches the real art before the art exists.
 *
 * Colors are written as 0xRRGGBB, the way Phaser likes them.
 */
export const PALETTE = {
  outline: 0x211a2b, // dark ink line around everything
  heroEnamel: 0xf6a436, // the hero ship's main amber paint (recolored by paint jobs)
  heroPatch: 0xe46a53, // mismatched scrap patches
  canopy: 0x2c8c89, // the hero's cockpit glass
  nullGunmetal: 0x66557f, // Null's robots
  nullGunmetalLight: 0xb3a3d3, // light top plane so robots show up on dark lanes
  nullRingEye: 0xc59bf0, // every robot's single glowing eye
  playerShot: 0x43edff, // cyan: always the player's bullets
  enemyShotFill: 0xff9fbd, // pink: always the robots' bullets
  enemyShotRim: 0xff428d,
  rustfallLane: 0x794638, // the dark clay in the middle of Rustfall levels
  supernovaGold: 0xffd277, // Midnight Mode's star-gold theme
  // The night menus (Spark Runners 2's makeover: design/sequel/art-brief-02-makeover.md)
  night: 0x1a1f3d, // the night sky, behind everything
  brass: 0xb8862f, // the rim round every window and card
  lanternGold: 0xffd27a, // anything lit
  glowBug: 0x8fe36b, // the green "go" button
} as const;

/** One accent color per world, for scenery edges, briefing art and map nodes. Add each new world's color here. */
export const WORLD_ACCENT = {
  rustfall: 0xc78458,
  glowshroom: 0x8fe36b, // glow-bug green
  emberforge: 0xff8a3c, // ember orange
  carnival: 0xffd84d, // light-bulb yellow
  cloudtop: 0x7fb2ff, // dusk blue
  geode: 0xb48cff, // crystal violet
  ark: 0xffc46b, // candle gold
  darkdrawer: 0xfff0c2, // night-light cream
  dawn: 0xffb38a, // first light, peachy gold
} as const;

/** Turns 0xRRGGBB into "#RRGGBB" (for documents and CSS). */
export function toHex(color: number): string {
  return '#' + color.toString(16).padStart(6, '0').toUpperCase();
}
