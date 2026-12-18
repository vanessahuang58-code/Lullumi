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

const covers = {};
for (const batch of batches) {
  for (const [id, spec] of Object.entries(batch)) {
    if (Object.hasOwn(covers, id)) throw new Error(`Fable cover "${id}" is defined in two batches`);
    covers[id] = spec;
  }
}

export default covers;
