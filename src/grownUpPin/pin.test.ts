import { beforeEach, describe, expect, it } from '@jest/globals';

import { forgetSignIn, noteSignIn, signedInJustNow } from '@/account/freshSignIn';
import { loadSaved } from '@/storage/device';

import { pinWords, waitWords } from './pinWords';

import {
  checkPin,
  forgetPin,
  hasPin,
  mayPickPin,
  pinOwnedBy,
  resettingPin,
  setPin,
  startPinReset,
  waitLeft,
} from './pin';

describe('grown-up PIN', () => {
  beforeEach(() => {
    forgetPin();
    forgetSignIn();
  });

  it('keeps only a scrambled copy, never the digits', () => {
    expect(hasPin()).toBe(false);
    setPin('2468');
    expect(hasPin()).toBe(true);
    expect(JSON.stringify(loadSaved('grown-up-pin'))).not.toContain('2468');
  });

  it('opens for the right PIN only', () => {
    setPin('2468');
    expect(checkPin('2468')).toEqual({ ok: true });
    expect(checkPin('1357')).toEqual({ ok: false, triesLeft: 4, waitMs: 0 });
  });

  it('waits after five wrong tries, longer each time, and the right PIN clears the count', () => {
    setPin('2468');
    const now = 1_000_000;
    for (let i = 0; i < 4; i++) checkPin('0000', now);
    expect(checkPin('0000', now)).toEqual({ ok: false, triesLeft: 0, waitMs: 30_000 });
    // Even the right PIN waits.
    expect(checkPin('2468', now + 10_000)).toMatchObject({ ok: false, waitMs: 20_000 });
    expect(waitLeft(now + 10_000)).toBe(20_000);
    expect(checkPin('0000', now + 30_000)).toMatchObject({ waitMs: 60_000 });
    expect(checkPin('2468', now + 90_000)).toEqual({ ok: true });
    expect(checkPin('0000', now + 90_000)).toMatchObject({ triesLeft: 4, waitMs: 0 });
  });

  it('never waits more than 15 minutes', () => {
    setPin('2468');
    let now = 0;
    let last = 0;
    for (let i = 0; i < 20; i++) {
      const check = checkPin('0000', now);
      if (!check.ok) last = check.waitMs;
      now += last;
    }
    expect(last).toBe(15 * 60_000);
  });

  it('ends a forgotten-PIN trip when the new PIN is saved', () => {
    setPin('2468');
    startPinReset();
    expect(resettingPin()).toBe(true);
    setPin('1357');
    expect(resettingPin()).toBe(false);
    expect(checkPin('1357')).toEqual({ ok: true });
  });

  it('lets only a grown-up who just signed in pick the first PIN when accounts are open', () => {
    expect(mayPickPin(true, undefined)).toBe(false);
    // Signed in from before, on a phone a child may hold.
    expect(mayPickPin(true, 'mom@example.com')).toBe(false);
    noteSignIn('Mom@example.com');
    expect(mayPickPin(true, 'mom@example.com')).toBe(true);
    expect(mayPickPin(true, 'dad@example.com')).toBe(false);
    expect(mayPickPin(false, undefined)).toBe(true);
  });

  it('counts a sign-in as fresh for 15 minutes only', () => {
    noteSignIn('mom@example.com', 0);
    expect(signedInJustNow('mom@example.com', 14 * 60_000)).toBe(true);
    expect(signedInJustNow('mom@example.com', 15 * 60_000)).toBe(false);
    forgetSignIn();
    expect(signedInJustNow('mom@example.com', 0)).toBe(false);
  });

  it('lets only the account that made the PIN replace it, after Forgot', () => {
    setPin('2468', 'Mom@Example.com');
    expect(pinOwnedBy('mom@example.com')).toBe(true);
    // Only a scrambled copy of the email is kept.
    expect(localStorage.getItem('lullumi:grown-up-pin')).not.toContain('example.com');
    noteSignIn('made-up@example.com');
    noteSignIn('mom@example.com');
    expect(mayPickPin(true, 'mom@example.com')).toBe(false);
    startPinReset();
    expect(mayPickPin(true, undefined)).toBe(false);
    expect(mayPickPin(true, 'made-up@example.com')).toBe(false);
    noteSignIn('made-up@example.com');
    expect(mayPickPin(true, 'made-up@example.com')).toBe(false);
    noteSignIn('mom@example.com');
    expect(mayPickPin(true, 'MOM@example.com')).toBe(true);
  });

  it('keeps the account a PIN belongs to when it is changed with nobody signed in', () => {
    setPin('2468', 'mom@example.com');
    setPin('1357');
    expect(pinOwnedBy('mom@example.com')).toBe(true);
    expect(pinOwnedBy('dad@example.com')).toBe(false);
  });

  it('counts only a sign-in from after Forgot was tapped', () => {
    setPin('2468', 'mom@example.com');
    noteSignIn('mom@example.com', 1_000);
    startPinReset(2_000);
    expect(mayPickPin(true, 'mom@example.com', 3_000)).toBe(false);
    noteSignIn('mom@example.com', 4_000);
    expect(mayPickPin(true, 'mom@example.com', 5_000)).toBe(true);
    // A trip left waiting ends after an hour.
    expect(resettingPin(2_000 + 60 * 60_000)).toBe(false);
  });

  it('ends a forgotten-PIN trip when the old PIN is typed after all', () => {
    setPin('2468');
    startPinReset();
    expect(checkPin('2468').ok).toBe(true);
    expect(resettingPin()).toBe(false);
  });

  it('says waits in words', () => {
    expect(waitWords(pinWords.en, 30_000)).toBe('30 seconds');
    expect(waitWords(pinWords.en, 1_000)).toBe('1 second');
    expect(waitWords(pinWords.en, 120_000)).toBe('2 minutes');
    expect(waitWords(pinWords.es, 30_000)).toBe('30 segundos');
    expect(waitWords(pinWords.zh, 120_000)).toBe('2 分钟');
  });
});
