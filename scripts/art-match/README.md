# Art director: one art style for every book

Gives each library book one art style from the style portfolio, so book pictures can be
made without picking a style by hand.

```sh
node scripts/art-match/match.mjs                # all books
node scripts/art-match/match.mjs --pilot 50     # a 50-book sample across the shelves
node scripts/art-match/match.mjs --diversity 40 # 0 = always the best match, 100 = most variety
node scripts/art-match/dashboard.mjs <folder>   # the review page (index.html + data.json)
node scripts/art-match/recommend.mjs "a sleepy owl" --bedtime  # the 12 looks the app offers
node scripts/art-match/app-styles.mjs           # after changing a style: the app's catalog
node scripts/art-match/style-samples.mjs        # after adding assets/style-samples/NNN.webp
```

Needs Node 22.18 or later (it loads the stories' TypeScript directly). The review page loads
`data.json` with `fetch`, so open it through a web server or as a Claude artifact, not from disk.

How it decides:

1. **Style catalog**: the portfolio's styles (`portfolio-styles.js`, 1-111, and `styles-added.mjs`,
   112-212, then 228 onwards; 213-227 are famous-art styles kept outside the matcher for now) with a matcher profile of each in `style-profiles.mjs`: moods, what it suits and
   doesn't, energy, detail, brightness, colour, ages, and which culture it belongs to.
2. **Book DNA** (`src/artStyles/bookDna.ts`, shared with the app): topics, feelings at the start and end, night pages, who is in it,
   where it is set, and the medium its picture notes ask for.
3. **Scores** (`src/artStyles/score.ts`) every book against every style: emotion 25, atmosphere 20, genre 15, visual
   storytelling 15, palette 10, audience 10, characters 5.
4. **Variety engine**: shares styles across all books (soft targets, never a pick under 80 when
   80+ options exist), keeps similar books apart, gives a series one style and the Lullumi friends
   a small family of styles that includes the brand's two.
5. **Second check**: flags fits under 80, never puts a daytime style on a bedtime book, keeps
   culture styles to books set in that culture, and notes styles tied to one artist or studio.

Outputs in `data/art-styles/`: `styles.json` (with an image-generator prompt per style) and
`assignments.json` (style, score, reasons, two backups, warnings). Owner feedback goes in
`feedback.json` (format in `match.mjs`) and is applied on every run. Notes about the last pick
("perfect", "too similar", "wrong colours") are turned into lasting pins and bans on the first run
that reads them, so later runs can't bring a rejected style back. Books already painted keep
their own style.

`--pilot 50` writes a 50-book slice of the full run, so its picks are the real ones.

A story a family makes in the app gets "Pick a look": `src/artStyles/recommend.ts` scores the idea
the same way as a library book and shows the 12 best fits, varied so no two look too alike and
none under 70, with every other usable style under "See more". The pick is saved with the story.
The app reads `src/artStyles/catalog.json`, which `app-styles.mjs` makes from this catalog.

Each style's image prompt is built from its in-depth recipe in `recipes/` (medium, texture, line,
characters, faces, colours, light, backgrounds, layout, mood, what to avoid), the style's
hands-on signature details (`recipes/craft-*.mjs`), and drawing rules worked out from its profile
(how busy, lively and bright pages are, colour balance, proportions, night rules). It comes with a
kid-friendly fun fact for the book's star page. Replace the `[SCENE: ...]` line with the page.

The fun fact also says where the style came from (`recipes/inspiration.mjs`, summed up in
`inspiration_kind`): one quoted public-domain artwork (`inspiration_public_domain: true`, so the
book may show it), other artists as
"artists like ..." with no pictures shown, and living picture-book artists or studios only by the
kind of art, never by name.

## Matching a photo of a book page

In the story maker, "Match a book you love" reads the look of a photo on the family's own device
(`src/artStyles/photo/`). `photo-match/train.py` teaches it from the style samples and painted books
and writes `library.json` there; its first lines say how to run it. Run it again after
adding either, or new ones are never found. `photo-match/materials.json` says what each style is made
with, for the first guess at a new look (`none` when nothing fits): add new styles there too.
