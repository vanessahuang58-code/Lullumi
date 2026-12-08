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

## Contributing with Claude

To work on this repo through a Claude project on claude.ai:

1. Create a project and attach `vanessahuang58-code/Lullumi` (or your fork) and `reactive/silk`.
2. Install the [factory plugin](https://github.com/ntucker/user-kit/tree/main/factory).
3. Send this in the project chat, then paste the text the coordinator replies with into the project's instructions:

   ```text
   Set up this project: read .agents/projects/setup.md from main in vanessahuang58-code/Lullumi and follow it.
   ```

4. For checks on a phone, link your computer to the project.
