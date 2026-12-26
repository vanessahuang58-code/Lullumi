/**
 * Every key the app saves in the browser goes through `storageKey`.
 *
 * Keys carry the app's prefix because its copy on GitHub Pages shares an origin
 * with other sites. Pull-request previews share one origin with each other, so
 * each adds its own prefix and never reads or overwrites another's data.
 */
export function storageKey(
  name: string,
  preview: string | undefined = process.env.EXPO_PUBLIC_PREVIEW,
): string {
  return preview ? `lullumi:pr-${preview}:${name}` : `lullumi:${name}`;
}
