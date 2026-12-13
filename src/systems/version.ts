/**
 * THE VERSION LINE at the bottom of the title screen.
 *
 * The version number lives in package.json ("version"). The build time is
 * added so a grown-up can tell at a glance whether an iPad has the newest
 * build. Change the version there for each release:
 *   1.0.0 → 1.0.1 for small fixes, 1.1.0 for new things, 2.0.0 for something huge.
 * A test build before a big release gets "-preview.N" on the end: 2.0.0-preview.1.
 *
 * No Phaser here, so tests can check it.
 */

/**
 * "1.0.0" → "Version 1.0", "1.2.3" → "Version 1.2.3" (a .0 fix number is left off, so it reads cleanly).
 * A preview reads like words: "2.0.0-preview.1" → "Version 2.0 preview 1".
 */
export function versionName(version: string): string {
  const [number, preview] = version.split('-preview.');
  const short = number.endsWith('.0') && number.split('.').length === 3 ? number.slice(0, -2) : number;
  return preview ? `Version ${short} preview ${preview}` : `Version ${short}`;
}

/** The whole line, e.g. "Spark Runners 2 · Version 2.0 · built Dec 6, 3:12 PM · installed". */
export function versionLine(version: string, builtAt: string, extras: string[] = []): string {
  return ['Spark Runners 2', versionName(version), `built ${builtAt}`, ...extras].join(' · ');
}
