import { afterEach, describe, expect, it } from '@jest/globals';

import { forget, save } from '@/storage/device';

import { afterSignIn } from './afterSignIn';
import { forgetPin, setPin, startPinReset } from './pin';

describe('afterSignIn', () => {
  afterEach(() => {
    forget('reader-settings');
    forget('family');
    forgetPin();
  });

  it('sends a parent whose setup isn’t finished through setup first', () => {
    expect(afterSignIn('/avatar')).toBe('/welcome?from=account');
    // A name typed on a book's cover while trying the app isn't setup.
    save('reader-settings', { name: 'Mia' });
    expect(afterSignIn('/avatar')).toBe('/welcome?from=account');
  });

  it('asks for a PIN when this device has none, then goes on', () => {
    save('family', { done: true });
    expect(afterSignIn('/avatar')).toBe('/grown-up-pin?next=%2Favatar');
    setPin('2468');
    expect(afterSignIn('/avatar')).toBe('/avatar');
    startPinReset();
    expect(afterSignIn('/avatar')).toBe('/grown-up-pin?next=%2Favatar');
  });

  it('leaves setup to ask for itself', () => {
    expect(afterSignIn('/welcome?from=account')).toBe('/welcome?from=account');
    // Forgot on the Change PIN page: back to that page, not round it again.
    save('family', { done: true });
    startPinReset();
    expect(afterSignIn('/grown-up-pin?next=/grown-ups')).toBe('/grown-up-pin?next=/grown-ups');
  });
});
