import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * A pull request's preview (`/pr-<N>`) and the copy of the site on GitHub Pages
 * (`/Lullumi`) are served from a sub-path, which CI passes in.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  experiments: {
    ...config.experiments,
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
