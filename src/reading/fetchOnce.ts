const files = new Map<string, Promise<unknown>>();

/**
 * Gets a JSON file once, however often it is asked for. One that fails, or takes
 * longer than `limitMs`, is fetched again the next time.
 */
export function fetchOnce(url: string, limitMs: number): Promise<unknown> {
  const known = files.get(url);
  if (known !== undefined) return known;
  const slow = new AbortController();
  const timer = setTimeout(() => slow.abort(), limitMs);
  const file = fetch(url, { signal: slow.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`No file at ${url}`);
      return response.json() as Promise<unknown>;
    })
    .finally(() => clearTimeout(timer));
  files.set(url, file);
  file.catch(() => files.delete(url));
  return file;
}
