/**
 * EVERY WORLD'S LOOKS: the code-drawn placeholder pictures (grounds, props,
 * robots, bosses), by asset key. When the designer's real picture arrives,
 * the game uses that instead.
 *
 * This is kept apart from ./index.ts on purpose: drawing needs Phaser, and the
 * tests run without Phaser. So only the game imports this file
 * (src/game/placeholders.ts), and a world's index.ts never imports its looks.ts.
 *
 * To add a world: import its looks below and add them to WORLD_LOOKS.
 */
import type { Drawer } from '../../game/drawKit';
import { ARK_LOOKS } from './ark/looks';
import { CARNIVAL_LOOKS } from './carnival/looks';
import { CLOUDTOP_LOOKS } from './cloudtop/looks';
import { DARKDRAWER_LOOKS } from './darkdrawer/looks';
import { DAWN_LOOKS, snoozePortrait } from './dawn/looks';
import { EMBERFORGE_LOOKS } from './emberforge/looks';
import { GEODE_LOOKS } from './geode/looks';
import { GLOWSHROOM_LOOKS } from './glowshroom/looks';
import { RUSTFALL_LOOKS } from './rustfall/looks';

export const WORLD_LOOKS: Record<string, Drawer> = {
  ...RUSTFALL_LOOKS,
  ...GLOWSHROOM_LOOKS,
  ...EMBERFORGE_LOOKS,
  ...CARNIVAL_LOOKS,
  ...CLOUDTOP_LOOKS,
  ...GEODE_LOOKS,
  ...ARK_LOOKS,
  ...DARKDRAWER_LOOKS,
  ...DAWN_LOOKS,
  'portrait-snooze-happy': snoozePortrait,
  'portrait-snooze-worried': snoozePortrait,
};
