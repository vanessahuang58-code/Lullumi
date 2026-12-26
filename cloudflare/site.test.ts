/** @jest-environment node */
import { afterEach, expect, it } from '@jest/globals';

import site from './site';

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

function serve(files: Record<string, string>) {
  globalThis.fetch = async (input) => {
    const file = files[new URL(input instanceof Request ? input.url : input).pathname];
    return file === undefined ? new Response('no such file', { status: 404 }) : new Response(file);
  };
}

const open = (path: string) => site.fetch(new Request(`https://lullumi.app${path}`));

it('passes pages through and shows the not-found page for the rest', async () => {
  serve({ '/library.html': 'library', '/+not-found.html': 'lost' });
  const library = await open('/library.html');
  expect([library.status, await library.text()]).toEqual([200, 'library']);
  const lost = await open('/nope.html');
  expect([lost.status, await lost.text()]).toEqual([404, 'lost']);
});

it('answers plainly when there is no not-found page either', async () => {
  serve({});
  const lost = await open('/nope.html');
  expect([lost.status, await lost.text()]).toEqual([404, 'no such file']);
});

it('answers plainly when the not-found page fails to load', async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls > 1) throw new Error('no connection');
    return new Response('no such file', { status: 404 });
  };
  const lost = await open('/nope.html');
  expect([lost.status, await lost.text()]).toEqual([404, 'no such file']);
});
