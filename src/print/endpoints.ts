import { Endpoint } from '@data-client/endpoint';

import { coloringPage } from './printBook';

/** A picture as a coloring page (outlines on white); tracing it once is enough. */
export const getColoringPage = new Endpoint(
  ({ picture }: { picture: number }) => coloringPage(picture),
  { name: 'getColoringPage', dataExpiryLength: Infinity },
);
