/**
 * SMALLER DOWNLOADS: the big backgrounds ship as WebP.
 *
 * The designer's pictures are PNG files. A full-screen painting is 1 to 3 MB as
 * a PNG, and there are about 70 of them. As WebP the same picture is about ten
 * times smaller and looks the same, so `npm run build` turns them into WebP
 * (scripts/lean-art.ts) and the finished game loads those.
 *
 * While you're working (`npm run dev`), the game uses the PNGs in public/.
 * Robots, ships and buttons stay PNG: they're small, and the Paint Shop needs
 * their exact colors.
 *
 * No Phaser here, so tests/shippedArt.test.ts can check every rule.
 */

/** Is this one of the pictures that ships as WebP? */
export const shipsAsWebp = (file: string): boolean => file.startsWith('assets/backgrounds/') && file.endsWith('.png');

/** The file the game really loads. `built` = this is the finished game, not `npm run dev`. */
export const shippedFile = (file: string, built: boolean): string => (built && shipsAsWebp(file) ? file.replace(/\.png$/, '.webp') : file);
