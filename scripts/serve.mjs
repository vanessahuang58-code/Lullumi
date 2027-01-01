// Serves the exported site (dist/) under the base path GitHub Pages uses,
// for the layout check. Usage: node scripts/serve.mjs [port]
// Also serves the painted pages in assets/books/ and assets/heroes/ under /books/, for a build made
// with EXPO_PUBLIC_PICTURES_URL set to the base path.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

import { listPieces } from './hero-pieces.mjs';

const port = Number(process.argv[2] ?? 4173);
const base = process.env.EXPO_BASE_URL ?? '';
const root = join(process.cwd(), 'dist');
const pieces = new Map(listPieces(process.cwd()).map(({ name, file }) => [`/${name}`, file]));
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
  '.wasm': 'application/wasm',
};

createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  if (!url.startsWith(`${base}/`)) {
    res.writeHead(404).end();
    return;
  }
  const path = url.slice(base.length);
  // Painted pages are stored under their fingerprint: page-01.<fingerprint>.webp.
  const page = /^\/books\/([\w-]+)\/(page-\d+)\.\w+\.webp$/.exec(path);
  const stored =
    pieces.get(path) ?? (page && join(process.cwd(), 'assets/books', page[1], `${page[2]}.webp`));
  let file = stored ?? normalize(join(root, path));
  if (!stored && !file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file) && existsSync(`${file}.html`)) file = `${file}.html`;
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving dist at http://localhost:${port}${base}/`));
