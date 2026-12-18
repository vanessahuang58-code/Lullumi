// Covers for the retold Aesop fables, one file per batch of about forty.
import { readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const files = readdirSync(dir)
  .filter((f) => /^batch-\d+\.mjs$/.test(f))
  .sort();
const batches = await Promise.all(
  files.map((f) => import(pathToFileURL(`${dir}/${f}`).href).then((m) => m.default)),
);

export default Object.assign({}, ...batches);
