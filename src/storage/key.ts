/**
 * Every key the app saves in the browser goes through `storageKey`.
 *
 * The web app is a GitHub Pages project site, whose origin other sites share,
 * so keys carry the app's prefix; a pull-request preview adds its own so it
 * never reads or overwrites the live app's data.
 */
export function storageKey(
  name: string,
  preview: string | undefined = process.env.EXPO_PUBLIC_PREVIEW,
): string {
  return preview ? `lullumi:pr-${preview}:${name}` : `lullumi:${name}`;
}
