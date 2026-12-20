/**
 * WHICH FILES CAN AN IPAD KEEP FOREVER?
 *
 * The iPad saves every file so the game works offline. When a new version comes
 * out, it must know which saved files have changed.
 *
 * - CODE files get a new name every time they change, like assets/index-DLGAWc_d.js.
 *   Same name = same file, so the saved copy is always right.
 * - PICTURES and SOUNDS keep their names when they change (portrait-hero-1-neutral.png).
 *   Those need a fingerprint next to the name, so a new picture replaces the old one.
 *
 * This pattern matches the code files ONLY. Before version 2.4.1 the tool we use
 * thought every file in assets/ was a code file, so iPads kept their old pictures.
 */
export const CODE_FILES = /^assets\/[^/]+\.(js|css)$/;
