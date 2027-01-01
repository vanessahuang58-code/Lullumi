import { expect, it } from '@jest/globals';

import { withTitle } from './withTitle';

it('ends a title before the words under it, unless it has its own end mark', () => {
  expect(withTitle('Take the picture', 'Smile!')).toBe('Take the picture. Smile!');
  expect(withTitle('Thank you!', 'Here come your stars.')).toBe('Thank you! Here come your stars.');
});
