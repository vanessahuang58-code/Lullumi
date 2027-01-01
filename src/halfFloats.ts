/** Trained numbers stored as 16-bit floats, which halves their size, widened to 32 bits. */
export function halfToFloat(halves: Uint16Array): Float32Array {
  const floats = new Float32Array(halves.length);
  for (let i = 0; i < halves.length; i++) {
    const h = halves[i]!;
    const sign = h & 0x8000 ? -1 : 1;
    const power = (h >> 10) & 0x1f;
    const part = h & 0x3ff;
    floats[i] =
      sign *
      (power === 0
        ? part * 2 ** -24
        : power === 31
          ? part
            ? NaN
            : Infinity
          : (1 + part / 1024) * 2 ** (power - 15));
  }
  return floats;
}
