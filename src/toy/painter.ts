/**
 * Our own toy painter (cloudflare/toy-painter.js): it gets the toy cut out on
 * white, never the photo, and keeps neither picture. A grown-up okays this
 * before the camera opens.
 */

/** How long a child waits before this device draws the toy instead. */
const patience = 25_000;

/** The painter's drawing of a cut-out toy, or null when it can't draw it now. */
export async function askPainter(cutOut: Blob): Promise<Blob | null> {
  const { origin } = globalThis.location;
  if (!/^https:\/\/((test|preview)\.)?lullumi\.app$/.test(origin)) return null;
  try {
    const response = await fetch(`${origin}/api/toy`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg' },
      body: cutOut,
      signal: AbortSignal.timeout?.(patience),
    });
    const type = response.headers.get('Content-Type');
    return response.ok && type === 'image/jpeg' ? await response.blob() : null;
  } catch {
    // No connection, or it took too long.
    return null;
  }
}
