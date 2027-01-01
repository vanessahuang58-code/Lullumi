/**
 * Where painted pictures are stored: the website's own files don't include them.
 * A local check can take them from scripts/serve.mjs instead (AGENTS.md, "Checks").
 */
export const picturesHost = process.env.EXPO_PUBLIC_PICTURES_URL ?? 'https://pictures.lullumi.app';
