/**
 * FRAME FIX: stops buttons and panels from losing half their frame.
 *
 * Every button and panel is a "nine slice" (nine pieces of one picture). The
 * game engine, Phaser, collects everything it has to draw in one big list, and
 * when the list is full it draws it and starts a new one. Phaser 3.90 has a
 * bug: if the list fills up in the MIDDLE of a nine slice, the rest of its
 * pieces go in the wrong place, and you see half a button.
 *
 * So before drawing one, we look: is there room for all of it? If not, we ask
 * Phaser to empty the list first.
 */
import Phaser from 'phaser';

type Draw = (renderer: Phaser.Renderer.WebGL.WebGLRenderer, thing: Phaser.GameObjects.NineSlice, ...rest: unknown[]) => void;

export function fixFrames(): void {
  const nineSlice = Phaser.GameObjects.NineSlice.prototype as unknown as { renderWebGL: Draw };
  const draw = nineSlice.renderWebGL;
  nineSlice.renderWebGL = function (renderer, thing, ...rest) {
    const list = renderer.pipelines.set(thing.pipeline as Phaser.Renderer.WebGL.WebGLPipeline, thing);
    if (list.vertexAvailable() < thing.vertices.length) list.flush();
    draw(renderer, thing, ...rest);
  };
}
