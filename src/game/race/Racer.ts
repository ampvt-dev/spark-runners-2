/**
 * ANOTHER RACER on the track: a ghost (Vega, a friend, or your own best race),
 * or a real friend on another iPad. They fly straight through you. Nobody ever
 * bumps into anybody.
 *
 * When they're too far away to see, their name waits at the edge of the screen
 * with an arrow.
 */
import Phaser from 'phaser';
import { GAME_W } from '../../config/display';
import { PAINTS } from '../../data/cosmetics';
import { getHull } from '../../data/registry';
import type { Loadout } from '../../systems/save';
import type { ShipLook } from '../../systems/shipLook';
import { addText } from '../../ui/widgets';
import { ShipModel } from '../ShipModel';
import { shipPartsFor } from '../shipParts';
import { RaceTrackView } from './RaceTrackView';

const TOP = 86; // a name waits here when its racer is far ahead
const BOTTOM = 815; // and here when they're far behind

/** What another racer looks like. */
export interface RacerLook {
  name: string;
  color: string; // of the name
  loadout: Loadout;
  look: ShipLook;
  ghost: boolean; // see-through
}

/** The loadout of a ghost: a plain ship in its own paint (a ghost code doesn't say more than that). */
export function ghostLoadout(base: Loadout, hull: string, paint: string): Loadout {
  return { ...base, hull: getHull(hull).id, paint, decal: null, tail: null, wingL: null, wingR: null, wingsFrom: null, engineFrom: null, nose: 'nose.rivet-blaster', noseLevel: 1, noseGizmos: [], tailGizmos: [], evolved: [], mate: null };
}

export class Racer {
  private model: ShipModel;
  private label: Phaser.GameObjects.Text;
  private alpha: number;

  constructor(
    scene: Phaser.Scene,
    readonly look: RacerLook,
  ) {
    const paint = PAINTS.find((p) => p.id === look.loadout.paint) ?? PAINTS[0];
    this.model = new ShipModel(scene, -200, 0, { ...shipPartsFor(look.loadout, look.look, 0), paint, decal: null }, { depth: look.ghost ? 24 : 26, shadow: !look.ghost });
    this.alpha = look.ghost ? 0.45 : 0.9;
    this.model.setAlpha(this.alpha);
    this.label = addText(scene, 0, 0, look.name, 20, look.color).setDepth(33);
  }

  /** `d` and `x`: where they are. `myD`: how far along the track our own ship is. */
  update(dt: number, d: number, x: number, myD: number): void {
    const y = RaceTrackView.screenY(d, myD);
    const seen = y > 40 && y < 880;
    this.model.update(dt);
    this.model.setPosition(x, seen ? y : -300);
    const half = this.label.width / 2 + 8;
    const labelX = Phaser.Math.Clamp(x, half, GAME_W - half);
    if (seen) this.label.setText(this.look.name).setPosition(labelX, Math.min(BOTTOM, y + 62));
    else this.label.setText(y <= 40 ? `▲ ${this.look.name}` : `▼ ${this.look.name}`).setPosition(labelX, y <= 40 ? TOP : BOTTOM);
  }

  destroy(): void {
    this.model.destroy();
    this.label.destroy();
  }
}
