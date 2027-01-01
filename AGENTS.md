# Lullumi

Read [GOALS.md](GOALS.md) first: what Lullumi is, who it is for, its platforms, and which changes
need a check on a device.

## Stack

- Expo (SDK 58) with Expo Router and TypeScript, for web and iOS. Yarn 4 through Corepack; keep its
  release age gate on.
- Expo changes with every SDK. Before using an Expo or React Native API, read the docs for the
  installed major (`https://docs.expo.dev/versions/v58.0.0/`), or the package's types when the docs
  can't be reached.
- Add packages with `npx expo install <package>` (`EXPO_OFFLINE=1` when Expo's servers can't be
  reached), which picks versions that match the SDK. Prefer Expo's own modules. No code or library
  that web or iOS lacks.
- The native folders (`ios/`, `android/`) are generated and never committed: native behavior goes in
  `app.json` and config plugins.

## Choices to keep

- **Web**: a static export in Cloudflare storage. Every push to `main` publishes it
  (`scripts/publish-site.mjs`) to `https://lullumi.app`; every pull request gets a preview at
  `https://preview.lullumi.app/pr-<N>/`. `EXPO_BASE_URL` holds the sub-path. There is no server:
  Cloudflare rewrites `/library` to `library.html`.
- **Publishing** needs no key: `cloudflare/publish.js` takes files from this repository's GitHub
  runs. A merge doesn't deploy it; its first lines say how.
- **Painted pages** (`assets/books/`) aren't in the site's own files: publishing stores new ones on
  Cloudflare (`scripts/upload-pages.mjs`) and the app loads them from `https://pictures.lullumi.app`.
  Add or change them as `scripts/painted-pages.mjs` says.
- **Books that star the visitor's child** (`src/heroes/`): the hero is made before the cover, and each
  picture is stacked from pieces in `assets/heroes/`. `scripts/heroes/README.md` says how a book gets
  them; repainting such a book's page means making its pieces again.
- **The storyteller's recordings** come from `.github/workflows/narration.yml`. `record.py pack`
  (`scripts/narration/`) adds their sentences to `public/narration/`, and publishing stores the
  sound on Cloudflare (`scripts/upload-voice.mjs`).
- **iOS**: every push to `main` builds on EAS once the `EXPO_TOKEN` secret exists.
- **Router**: `asyncRoutes` off, typed routes and the React Compiler on. Navigation runs in
  transitions, set in `src/navigation.ts`, which `index.ts` imports before the router loads.
- **First render** is pre-rendered on the web, so it reads no window size, color scheme, search
  params or suspended data. Light and dark on the web come from CSS variables
  (`src/theme/cssVars.ts`), not from reading the scheme.
- **Pages**: the export builds only paths known at build time. A page for anything else (a story
  id, a child's avatar) takes it as a search param, read after the first render. List every page in
  `e2e/pages.ts`.
- **The HTML shell** (`src/app/+html.tsx`) must render `headNodes` and `bodyNodes` from
  `useServerDocumentContext()`, or the site ships without its scripts and styles.
- **Browser-only libraries** (a library that needs the DOM) run in an Expo DOM component, so the
  iPhone app keeps the feature.
- **State**: Reactive Data Client manages all data: server state (fetching, caching, mutations and
  real-time updates) and on-device work alike; no other state library. Read the matching
  `data-client-*` skill before writing, changing or debugging code that loads or changes data. After adding, removing or
  upgrading `@data-client/*` packages, run `yarn data-client-skills` and commit the skill links.
- **UI**: Silk (`@reactive/silk-native`), from tarballs in `vendor/silk/` until it is on npm
  (`PROJECTS.md`, "Upstream fixes", says how to rebuild them). Use Silk components and the theme in
  `src/theme/`; never stock styling. Light (dawn meadow) and dark (moonlit sky) are each a place in
  the look described in `src/theme/palette.ts`.
- **Brand**: colors in `src/theme/palette.ts`, fonts Nunito (body), Fredoka (display), and DynaPuff
  and Grandstander (the Lumiverse) in
  `public/fonts/`, logo and icons drawn by `scripts/brand.mjs` (`yarn brand`). Change generated
  assets in `assets/brand/` only through that script.
- **Favorite toy** (`src/toy/`): cut out of a photo on the family's device. `public/toy-cutter/` holds
  Google's "magic touch" model as written by `scripts/toy-cutter/convert.py`, run by our own small
  runner. Don't swap in Google's MediaPipe package: it reports usage to Google, and the grown-up is
  told that only the cut-out toy is sent, to our own painter (`cloudflare/toy-painter.js`), which
  keeps no pictures. The toy never goes into print or anything shown to others.
- **UI rules**: explanations live in tooltips (a tap on a phone), not text blocks; a control that
  does nothing right now is shown disabled; icons over text labels; each area of a screen has one
  way to change what it shows; motion is springs, and gestures run on the UI thread.
- **Storage**: everything saved in the browser is named through `storageKey()`
  (`src/storage/key.ts`), which adds the app's prefix and a preview's own.

## Keeping this file useful

When you work out a non-obvious procedure or trap, write it down briefly in that same task, where
its topic lives, linked from here if nothing else leads there, or here if nothing owns it.

## Checks

Run all of these before calling any task done; CI runs the same.

```sh
yarn format:check   # Prettier (yarn format to fix)
yarn lint           # ESLint
yarn typecheck      # TypeScript
yarn test           # Jest
export EXPO_BASE_URL=/Lullumi EXPO_PUBLIC_PICTURES_URL=/Lullumi
yarn export:web && yarn test:layout   # layout check
```

- `EXPO_PUBLIC_PICTURES_URL=/Lullumi` makes a local build take painted pages from `assets/books/`,
  through `node scripts/serve.mjs`. Without it they come from the internet, where a page you just
  added isn't stored until its pull request's preview is built.
- Every file in `src/app/` becomes a page, so route files only re-export screens from
  `src/screens/`, and no test lives in `src/app/`.
- Tests sit beside the code and import `describe`, `it` and `expect` from `@jest/globals`. They run
  the web build in jsdom (`jest-expo/web`); render components with `@testing-library/react`.
- The layout check opens the exported site in Chromium at phone and tablet sizes, light and dark:
  each page fits the screen, and nothing is clipped or overlaps. With a Chromium other than
  Playwright's own, set `PLAYWRIGHT_CHROMIUM_PATH`.
