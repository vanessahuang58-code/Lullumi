import { describe, expect, it } from '@jest/globals';

import { promiseVersion } from '@/family/promise';

import { agreedToOlderPromise } from './promiseOk';

const older = '2026-12-27b';
const account = (consentVersion: string) => ({ consented: consentVersion !== '', consentVersion });

describe('asking a family again', () => {
  it('is for an older OK, on the device or with the account', () => {
    expect(agreedToOlderPromise({ consentVersion: older }, account(''))).toBe(true);
    expect(agreedToOlderPromise({ consentVersion: '' }, account(older))).toBe(true);
    // The first accounts kept only when, not which version.
    expect(
      agreedToOlderPromise({ consentVersion: '' }, { consented: true, consentVersion: '' }),
    ).toBe(true);
  });

  it('is not for a family with today’s OK in either place, or with none at all', () => {
    expect(agreedToOlderPromise({ consentVersion: older }, account(promiseVersion))).toBe(false);
    expect(agreedToOlderPromise({ consentVersion: promiseVersion }, account(older))).toBe(false);
    expect(agreedToOlderPromise({ consentVersion: '' }, account(''))).toBe(false);
  });
});
