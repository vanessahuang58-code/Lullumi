/** @jest-environment node */
import { afterEach, expect, it, jest } from '@jest/globals';

import { askPainter, NotAToy } from './painter';

const at = globalThis.location;
const fetched = jest.fn<typeof fetch>();
const visit = (origin: string) => {
  Object.defineProperty(globalThis, 'location', { value: { origin }, configurable: true });
  globalThis.fetch = fetched;
};
const answers = (status: number, type = 'application/json') =>
  fetched.mockResolvedValueOnce({
    ok: status === 200,
    status,
    headers: new Headers({ 'Content-Type': type }),
    blob: async () => 'the drawing',
  } as unknown as Response);
const toy = {} as Blob;
const realFetch = globalThis.fetch;

afterEach(() => {
  Object.defineProperty(globalThis, 'location', { value: at, configurable: true });
  globalThis.fetch = realFetch;
  fetched.mockReset();
});

it('gives the drawing', async () => {
  visit('https://lullumi.app');
  answers(200, 'image/jpeg');
  expect(await askPainter(toy)).toBe('the drawing');
});

it.each([429, 503])('leaves the drawing to this device on a %s', async (status) => {
  visit('https://lullumi.app');
  answers(status);
  expect(await askPainter(toy)).toBeNull();
});

it('leaves the drawing to this device without a connection', async () => {
  visit('https://lullumi.app');
  fetched.mockRejectedValueOnce(new TypeError('offline'));
  expect(await askPainter(toy)).toBeNull();
});

it('lets nothing draw a picture that the painter refused', async () => {
  visit('https://lullumi.app');
  answers(422);
  await expect(askPainter(toy)).rejects.toBeInstanceOf(NotAToy);
});

it('sends nothing from other addresses', async () => {
  visit('https://example.com');
  expect(await askPainter(toy)).toBeNull();
  expect(fetched).not.toHaveBeenCalled();
});
