# Lullumi

Personalized, animated storybook adventures where your child is the hero.

Lullumi is an AI-powered interactive storytelling app for children ages 2–8. See
[GOALS.md](GOALS.md) for what it does and who it is for.

- **Web app:** https://vanessahuang58-code.github.io/Lullumi/ (updated on every change to `main`)
- **iPhone app:** built on Expo's build service (EAS) on every change to `main`, once the
  `EXPO_TOKEN` secret is set.

## Run it locally

You need Node.js 22 and Corepack (it comes with Node).

```sh
corepack enable
yarn install
yarn web        # open the app in a browser
yarn ios        # open it in the iOS simulator (macOS with Xcode)
```

To build and serve the site the way GitHub Pages does:

```sh
EXPO_BASE_URL=/Lullumi yarn export:web
EXPO_BASE_URL=/Lullumi node scripts/serve.mjs   # http://localhost:4173/Lullumi/
```

## Checks

CI runs these on every pull request:

```sh
yarn format:check
yarn lint
yarn typecheck
yarn test
EXPO_BASE_URL=/Lullumi yarn export:web && EXPO_BASE_URL=/Lullumi yarn test:layout
```

<!-- factory: Contributing with Claude (process updates merge here; keep both markers) -->

## Contributing with Claude

Agents in a Claude project on claude.ai can take a change to this repository from idea to merged pull request: you ask for it in the project chat, and a worker opens the pull request, reviews it, and merges it once the checks and reviews pass.

[Contributing with Claude](docs/contributing-with-claude.md) shows how to set up a project and work in it.

<!-- /factory: Contributing with Claude -->
