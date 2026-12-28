import { describe, expect, it } from '@jest/globals';

import { nextPage } from './nextPage';

describe('nextPage', () => {
  it('goes back to a Lullumi page', () => {
    expect(nextPage('/make')).toBe('/make');
    expect(nextPage(['/library', '/make'])).toBe('/library');
  });

  it('goes home when there is no page, or it is another site', () => {
    expect(nextPage(undefined)).toBe('/');
    expect(nextPage('')).toBe('/');
    expect(nextPage('https://example.com')).toBe('/');
    expect(nextPage('//example.com')).toBe('/');
    expect(nextPage('/\\example.com')).toBe('/');
    expect(nextPage('/\t/example.com')).toBe('/');
    expect(nextPage('/\n/example.com')).toBe('/');
  });
});
