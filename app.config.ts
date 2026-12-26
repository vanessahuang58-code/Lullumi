import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * The site is served from a sub-path on GitHub Pages (`/Lullumi`, or
 * `/Lullumi/pr-preview/pr-<N>` for a preview), which CI passes in.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  experiments: {
    ...config.experiments,
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
