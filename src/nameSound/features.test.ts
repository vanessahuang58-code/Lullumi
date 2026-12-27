import { describe, expect, it } from '@jest/globals';

import { bands, features, listenerRate } from './features';

const tone = (hertz: number) =>
  Float32Array.from(
    { length: listenerRate / 10 },
    (_, i) => 0.5 * Math.sin((2 * Math.PI * hertz * i) / listenerRate),
  );
const loudest = (row: Float32Array) => row.indexOf(Math.max(...row));

describe('features', () => {
  it('has a row for each 10 ms', () => {
    const rows = features(tone(440));
    expect(rows).toHaveLength(10);
    expect(rows[0]).toHaveLength(bands);
  });

  it('finds a tone in the band of its pitch', () => {
    // On the mel scale 440 Hz is 18% and 3000 Hz 66% of the way from 20 to 7600 Hz.
    expect(Math.abs(loudest(features(tone(440))[5]!) - 0.18 * bands)).toBeLessThan(3);
    expect(Math.abs(loudest(features(tone(3000))[5]!) - 0.66 * bands)).toBeLessThan(3);
  });
});
