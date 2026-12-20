/**
 * UPDATES: a changed picture or sound must reach iPads that already have the game.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CODE_FILES } from '../scripts/code-files';

describe('updates', () => {
  it('code files can be kept, because they get a new name each time', () => {
    expect(CODE_FILES.test('assets/index-DLGAWc_d.js')).toBe(true);
    expect(CODE_FILES.test('assets/index-B1x_9z.css')).toBe(true);
  });

  it('no picture or sound is mistaken for a code file', () => {
    const files = readdirSync('public', { recursive: true }).map(String);
    expect(files.length).toBeGreaterThan(500);
    expect(files.filter((f) => CODE_FILES.test(f.replaceAll('\\', '/')))).toEqual([]);
  });

  it('the build uses the pattern', () => {
    expect(readFileSync('vite.config.ts', 'utf8')).toContain('dontCacheBustURLsMatching: CODE_FILES');
  });
});
