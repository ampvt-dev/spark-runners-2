/**
 * CODE BITS: turning numbers into letters a kid can read out loud, and back.
 * Save codes (saveCode.ts) and ghost codes (raceCode.ts) are both made with these.
 *
 * The alphabet is Crockford base 32: no I, L, O or U, so nothing looks alike.
 */
export const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

/** A number's bits, biggest first (like BitWriter writes them). */
export function bitsOf(value: number, width: number): number[] {
  return Array.from({ length: width }, (_, i) => (value >> (width - 1 - i)) & 1);
}

/** A 10-bit checksum (CRC-10). Catches any single typo, and two letters swapped. `seed` says which game made it. */
export function checksum(bits: number[], seed: number): number {
  let crc = seed;
  for (const bit of bits) {
    const top = (crc >> 9) & 1;
    crc = (crc << 1) & 0x3ff;
    if (top ^ bit) crc ^= 0x233;
  }
  return crc;
}

export function toLetters(bits: number[]): string {
  let out = '';
  for (let i = 0; i < bits.length; i += 5) {
    const n = bits.slice(i, i + 5).reduce((v, b) => v * 2 + b, 0);
    out += ALPHABET[n];
  }
  return out;
}
export function fromLetters(text: string): number[] | null {
  const bits: number[] = [];
  for (const ch of text) {
    const n = ALPHABET.indexOf(ch);
    if (n < 0) return null;
    for (let b = 4; b >= 0; b--) bits.push((n >> b) & 1);
  }
  return bits;
}

/** "ABCDEFGHJ" → "ABCD-EFGH-J", easier to read out and copy. */
export const groups = (text: string) => text.match(/.{1,4}/g)!.join('-');

export class BitWriter {
  bits: number[] = [];
  write(value: number, width: number): void {
    if (value < 0 || value >= 2 ** width) throw new Error(`${value} doesn't fit in ${width} bits`);
    for (let b = width - 1; b >= 0; b--) this.bits.push(Math.floor(value / 2 ** b) % 2);
  }
}

export class BitReader {
  private at = 0;
  constructor(private bits: number[]) {}
  read(width: number): number {
    let value = 0;
    for (let i = 0; i < width; i++) value = value * 2 + (this.bits[this.at++] ?? 0);
    return value;
  }
}
