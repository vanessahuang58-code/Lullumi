/** @jest-environment node */
import { createHash, generateKeyPairSync, sign, type KeyObject } from 'node:crypto';

import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { bundles } from '../scripts/site-files';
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

type File = { key: string; etag: string; uploaded?: number };
/** A bucket in memory. */
function bucket(...keys: string[]) {
  const files = new Map<string, File>(keys.map((key) => [key, { key, etag: `md5 of ${key}` }]));
  return {
    files,
    list: async ({ prefix }: { prefix: string }) => ({
      objects: [...files.values()].filter(({ key }) => key.startsWith(prefix)),
      truncated: false,
    }),
    put: async (key: string, body: ArrayBuffer | Uint8Array, options: { md5?: string }) => {
      const etag = createHash('md5').update(new Uint8Array(body)).digest('hex');
      if (options.md5 && options.md5 !== etag) throw new Error('The MD5 does not match');
      files.set(key, { key, etag, ...options });
    },
    delete: async (names: string[]) => names.forEach((name) => files.delete(name)),
  };
}

const main = { event_name: 'push', ref: 'refs/heads/main' };
const pull = { event_name: 'pull_request', ref: 'refs/pull/7/merge' };

function ask(run: object, method: string, path: string, env: object, body?: BodyInit) {
  const headers = { authorization: `Bearer ${pass(run)}` };
  const request = new Request(`https://publish.lullumi.app/${path}`, { method, headers, body });
  return publisher.fetch(request, env);
}

const md5 = (text: string) => createHash('md5').update(text).digest('hex');
/** One bundle of files, given as names and contents. */
function bundle(files: Record<string, string>) {
  const list = Object.entries(files).map(([name, text]) => ({ name, body: Buffer.from(text) }));
  return new Uint8Array(bundles(list)[0]!);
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
    ['a name that is not a page', 'books/index.html', picture],
    ['a page in no book', `books/moon/x/page-01.${print}.webp`, picture],
    ['a picture that does not match its name', page, Buffer.from('another picture')],
  ])('refuses %s', async (_, name, body) => {
    expect(await send(pass(), name, body)).toBe(400);
    expect(put).not.toHaveBeenCalled();
  });

  it('lets a push to main list, store and remove files of the website', async () => {
    const SITE = bucket('index.html', 'old.js');
    const listed = await ask(main, 'GET', 'site', { SITE });
    expect(await listed.json()).toEqual({
      keys: [
        ['index.html', 'md5 of index.html'],
        ['old.js', 'md5 of old.js'],
      ],
    });
    expect((await ask(main, 'PUT', 'site/a/icon%402x.png', { SITE }, 'x')).status).toBe(200);
    expect((await ask(main, 'POST', 'site', { SITE }, '["old.js"]')).status).toBe(200);
    expect([...SITE.files.keys()]).toEqual(['index.html', 'a/icon@2x.png']);
    expect(SITE.files.get('a/icon@2x.png')).toMatchObject({
      httpMetadata: { contentType: 'image/png' },
    });
  });

  it.each([
    ['a pull request', pull],
    ['a merged pull request, whose pass names main', { ...pull, ref: 'refs/heads/main' }],
    ['a push to another branch', { ...main, ref: 'refs/heads/other' }],
  ])('keeps %s off the website', async (_, run) => {
    const SITE = bucket('index.html');
    for (const [method, path] of [
      ['PUT', 'site/index.html'],
      ['POST', 'site'],
      ['DELETE', 'site'],
    ] as const) {
      expect((await ask(run, method, path, { SITE }, '["index.html"]')).status).toBe(403);
    }
    expect(SITE.files.get('index.html')?.etag).toBe('md5 of index.html');
  });

  it('gives a pull request its own preview only, and takes it down', async () => {
    const PREVIEWS = bucket('pr-7/old.js', 'pr-70/index.html');
    expect((await ask(pull, 'PUT', 'previews/pr-7/index.html', { PREVIEWS }, 'x')).status).toBe(
      200,
    );
    expect((await ask(pull, 'PUT', 'previews/pr-70/index.html', { PREVIEWS }, 'x')).status).toBe(
      403,
    );
    expect((await ask(main, 'PUT', 'previews/pr-7/index.html', { PREVIEWS }, 'x')).status).toBe(
      403,
    );
    expect((await ask(pull, 'DELETE', 'previews/pr-70', { PREVIEWS })).status).toBe(403);
    // The run after a merge, here into another pull request's branch.
    const merged = { ...pull, ref: 'refs/heads/parent' };
    expect((await ask(merged, 'DELETE', 'previews/pr-7', { PREVIEWS })).status).toBe(200);
    expect([...PREVIEWS.files.keys()]).toEqual(['pr-70/index.html']);
  });

  it('stores the files of a bundle, each with its own contents and kind', async () => {
    const PREVIEWS = bucket();
    const sent = bundle({ 'a/é.json': 'a\nb', 'empty.js': '', 'index.html': 'page' });
    expect((await ask(pull, 'PUT', 'previews/pr-7', { PREVIEWS }, sent)).status).toBe(200);
    expect([...PREVIEWS.files.values()]).toMatchObject([
      { key: 'pr-7/a/é.json', etag: md5('a\nb') },
      { key: 'pr-7/empty.js', etag: md5('') },
      { key: 'pr-7/index.html', etag: md5('page'), httpMetadata: { cacheControl: 'no-cache' } },
    ]);
    expect((await ask(pull, 'PUT', 'previews/pr-70', { PREVIEWS }, sent)).status).toBe(403);
    await expect(
      ask(pull, 'PUT', 'previews/pr-7', { PREVIEWS }, sent.slice(0, -1)),
    ).rejects.toThrow('index.html is cut short');
  });

  it('lets pull requests share files whose names are their fingerprints', async () => {
    const PREVIEWS = bucket('pr-7/index.html');
    const fox = `${md5('fox')}.png`;
    const put = (run: object, files: Record<string, string>) =>
      ask(run, 'PUT', 'shared', { PREVIEWS }, bundle(files));
    expect((await put(main, { [fox]: 'fox' })).status).toBe(403);
    expect((await put(pull, { [fox]: 'fox', '../pr-7/index.html': 'x' })).status).toBe(400);
    await expect(put(pull, { [fox]: 'wolf' })).rejects.toThrow('MD5');
    expect([...PREVIEWS.files.keys()]).toEqual(['pr-7/index.html']);
    expect((await put(pull, { [fox]: 'fox' })).status).toBe(200);
    expect(PREVIEWS.files.get(`shared/${fox}`)).toMatchObject({
      httpMetadata: {
        contentType: 'image/png',
        cacheControl: expect.stringContaining('immutable'),
      },
    });
  });

  it('stores recordings whose names are their fingerprints, and lists them', async () => {
    const PICTURES = bucket('books/moon/page-01.0123456789.webp');
    const hello = `${md5('hello')}.mp3`;
    const put = (files: Record<string, string>) =>
      ask(main, 'PUT', 'voice', { PICTURES }, bundle(files));
    expect((await put({ [hello]: 'hello', '../books/x.mp3': 'x' })).status).toBe(400);
    await expect(put({ [hello]: 'goodbye' })).rejects.toThrow('MD5');
    expect((await put({ [hello]: 'hello' })).status).toBe(200);
    const listed = await ask(pull, 'GET', 'voice', { PICTURES });
    expect(await listed.json()).toEqual({ keys: [hello] });
  });

  it('leaves shared files that will soon be deleted off the list, so they are sent again', async () => {
    const PREVIEWS = bucket('shared/new.png', 'shared/old.png');
    const days = (count: number) => Date.now() - count * 24 * 60 * 60 * 1000;
    PREVIEWS.files.get('shared/new.png')!.uploaded = days(29);
    PREVIEWS.files.get('shared/old.png')!.uploaded = days(31);
    const listed = await ask(pull, 'GET', 'shared', { PREVIEWS });
    expect(await listed.json()).toEqual({ keys: ['new.png'] });
  });
});
