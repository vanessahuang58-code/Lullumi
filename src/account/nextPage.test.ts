import { describe, expect, it } from '@jest/globals';

import { nextPage } from './nextPage';

describe('nextPage', () => {
  it('goes back to a Lullumi page', () => {
    expect(nextPage('/make')).toBe('/make');
    expect(nextPage(['/library', '/make'])).toBe('/library');
  });

  it('goes to the dashboard when there is no page, or it is another site', () => {
    expect(nextPage(undefined)).toBe('/dashboard');
    expect(nextPage('')).toBe('/dashboard');
    expect(nextPage('https://example.com')).toBe('/dashboard');
    expect(nextPage('//example.com')).toBe('/dashboard');
    expect(nextPage('/\\example.com')).toBe('/dashboard');
    expect(nextPage('/\t/example.com')).toBe('/dashboard');
    expect(nextPage('/\n/example.com')).toBe('/dashboard');
  });
});
