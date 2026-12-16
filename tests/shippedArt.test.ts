/** Big backgrounds ship as small WebP files (src/systems/shippedArt.ts). */
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { shippedFile, shipsAsWebp } from '../src/systems/shippedArt';

describe('pictures in the finished game', () => {
  it('loads backgrounds as WebP, but only in the finished game', () => {
    expect(shippedFile('assets/backgrounds/bg-title.png', true)).toBe('assets/backgrounds/bg-title.webp');
    expect(shippedFile('assets/backgrounds/bg-title.png', false)).toBe('assets/backgrounds/bg-title.png');
  });

  it('leaves everything else alone: ships need their exact colors for the Paint Shop', () => {
    for (const a of ASSETS) if (!a.file.startsWith('assets/backgrounds/')) expect(shippedFile(a.file, true)).toBe(a.file);
  });

  it('covers every background', () => {
    const backgrounds = ASSETS.filter((a) => a.file.startsWith('assets/backgrounds/'));
    expect(backgrounds.length).toBeGreaterThan(50);
    expect(backgrounds.every((a) => shipsAsWebp(a.file))).toBe(true);
  });
});
