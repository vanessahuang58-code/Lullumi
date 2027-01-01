/**
 * Our own toy painter (cloudflare/toy-painter.js): it gets the toy cut out on
 * white, never the photo, and keeps neither picture. A grown-up okays this
 * before the camera opens.
 */

/** How long a child waits before this device draws the toy instead. */
const patience = 25_000;

/** The painter saw a person, or something not for a child. Nothing may draw that picture. */
export class NotAToy extends Error {}

/**
 * The painter's drawing of a cut-out toy, or null when it can't draw it now.
 * Throws NotAToy when it refuses the picture.
 */
export async function askPainter(cutOut: Blob): Promise<Blob | null> {
  const { origin } = globalThis.location;
  if (!/^https:\/\/((test|preview)\.)?lullumi\.app$/.test(origin)) return null;
  let response: Response;
  try {
    response = await fetch(`${origin}/api/toy`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg' },
      body: cutOut,
      signal: AbortSignal.timeout?.(patience),
    });
    if (response.ok && response.headers.get('Content-Type') === 'image/jpeg')
      return await response.blob();
  } catch {
    // No connection, or it took too long.
    return null;
  }
  if (response.status === 422) throw new NotAToy();
  return null;
}
