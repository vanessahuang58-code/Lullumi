/** @jest-environment node */
import { createHash, generateKeyPairSync, sign, type KeyObject } from 'node:crypto';

import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import publisher from './publish';

const github = generateKeyPairSync('rsa', { modulusLength: 2048 });
const stranger = generateKeyPairSync('rsa', { modulusLength: 2048 });
const now = Math.floor(Date.now() / 1000);
const claims = {
  iss: 'https://token.actions.githubusercontent.com',
  aud: 'https://publish.lullumi.app',
  nbf: now - 10,
  exp: now + 300,
  repository_id: '1488728465',
  repository_owner_id: '366616127',
};

function pass(changes: object = {}, key: KeyObject = github.privateKey, alg = 'RS256'): string {
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const text = `${part({ alg, kid: 'k1' })}.${part({ ...claims, ...changes })}`;
  return `${text}.${sign('sha256', Buffer.from(text), key).toString('base64url')}`;
}

const picture = Buffer.from('a picture');
const print = createHash('sha256').update(picture).digest('hex').slice(0, 10);
const page = `books/moon/page-01.${print}.webp`;
const put = jest.fn(async (..._: unknown[]) => null);

async function send(token: string, name = page, body: Buffer = picture): Promise<number> {
  const request = new Request(`https://publish.lullumi.app/${name}`, {
    method: 'PUT',
    headers: { authorization: `Bearer ${token}`, 'content-length': String(body.length) },
    body: new Uint8Array(body),
  });
  return (await publisher.fetch(request, { PICTURES: { put } })).status;
}

describe('publish', () => {
  const realFetch = globalThis.fetch;
  beforeEach(() => {
    put.mockClear();
    const keys = [{ ...github.publicKey.export({ format: 'jwk' }), kid: 'k1' }];
    globalThis.fetch = async () => Response.json({ keys });
  });
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  it('stores a page for a run in this repository, never over one already there', async () => {
    expect(await send(pass())).toBe(200);
    const [name, , options] = put.mock.calls[0] as [string, unknown, { onlyIf: Headers }];
    expect(name).toBe(page);
    expect(options.onlyIf.get('if-none-match')).toBe('*');
  });

  it.each([
    ['no pass at all', 'nothing'],
    ['a pass someone else signed', pass({}, stranger.privateKey)],
    ['another repository', pass({ repository_id: '1' })],
    ['another owner', pass({ repository_owner_id: '1' })],
    ['a pass meant for another service', pass({ aud: 'https://example.com' })],
    ['a pass from another issuer', pass({ iss: 'https://example.com' })],
    ['a pass that ran out', pass({ exp: now - 1 })],
    ['a pass without an end', pass({ exp: undefined })],
    ['another way of signing', pass({}, github.privateKey, 'none')],
  ])('turns down %s', async (_, token) => {
    expect(await send(token)).toBe(401);
    expect(put).not.toHaveBeenCalled();
  });

  it.each([
    ['a name that is not a page', 'index.html', picture],
    ['a path outside books', `books/../x/page-01.${print}.webp`, picture],
    ['a picture that does not match its name', page, Buffer.from('another picture')],
  ])('refuses %s', async (_, name, body) => {
    expect(await send(pass(), name, body)).toBe(400);
    expect(put).not.toHaveBeenCalled();
  });
});
