import { describe, expect, it } from '@jest/globals';

import { sha256, toHex } from './sha256';

const hex = (text: string) => toHex(sha256(Uint8Array.from(text, (c) => c.charCodeAt(0))));

describe('sha256', () => {
  it('matches the standard answers', () => {
    expect(hex('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    expect(hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    expect(hex('a'.repeat(1000))).toBe(
      '41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3',
    );
  });
});
