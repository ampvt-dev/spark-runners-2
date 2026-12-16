/**
 * SCENERY: each Lantern Ark level's background, built from layers.
 * (What the layers are is explained in ../rustfall/scenery.ts.)
 *
 * It's a house that thinks it's a ship, so you fly from the garden, down the
 * corridor, through the ballroom, and up to the lamp room. It's a warm sort of
 * dark: somebody lives here.
 */
import type { Scenery } from '../../types';

const props = (...names: string[]) => names.map((p) => `prop-ark-${p}`);

/** A cozy, plummy dark. */
const DARK = 0x1a1230;

export const ARK_SCENERY: Record<string, Scenery> = {
  /** Level 1, Mind the Step: the front garden, on the roof of everything. */
  'ark-garden': {
    ground: 'bg-ark-garden-far',
    mid: 'bg-ark-mid',
    props: props('pram', 'hedge', 'teapot', 'doormat', 'chimney'),
    drift: 'spores',
    night: { dark: 0.42, color: DARK },
  },
  /** Level 2, the Night Run: a very long corridor. Our lamp is the only light there is. */
  'ark-corridor': {
    ground: 'bg-ark-corridor-far',
    props: props('painting', 'armchair', 'coat-stand', 'lamp-off'),
    night: { dark: 0.64, color: DARK },
  },
  /** Level 3, the Old Gang: the ballroom. */
  'ark-ballroom': {
    ground: 'bg-ark-ballroom-far',
    mid: 'bg-ark-mid',
    props: props('piano-stool', 'cake-stand', 'armchair', 'lamp-off'),
    night: { dark: 0.4, color: DARK },
  },
  /** Level 4, Countess Candela: the lamp room. Nine hundred jars. */
  'ark-lamproom': {
    ground: 'bg-ark-lamproom-far',
    mid: 'bg-ark-mid',
    props: props('jar-shelf', 'star-jar', 'lamp-off'),
    drift: 'spores',
    light: 'aurora',
    lightColor: 0xffc46b,
    night: { dark: 0.48, color: DARK },
  },
  /** Secret level, the Magpies' Tea Party: one enormous table. */
  'ark-tearoom': {
    ground: 'bg-ark-tearoom-far',
    props: props('teapot', 'cake-stand', 'biscuit-tin'),
    drift: 'spores',
    night: { dark: 0.32, color: DARK },
  },
};
