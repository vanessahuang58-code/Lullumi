# The fact library

True books (`/make?type=true`) and the true things hidden in made-up stories both come from here. The
app never looks a fact up or makes one up, so it costs nothing and nothing a child types leaves the
device.

- `topics/` holds one file per topic; `library.ts` lists them.
- `trueBook.ts` turns a topic into a ten-page book.
- `wovenFor` (`library.ts`) finds the facts that fit a made-up story, for `src/storyMaker/mixer.ts`.

## Adding a topic

1. Read each fact on a page by people who study the subject (NASA, NOAA, a museum, a university).
   Not a wiki, a blog or an AI answer. Copy the words that say it into `quotes`: exact words, seen on
   the page itself, not in a summary of it.
2. Write it in our own words. `tiny`, `core` and `more` may say nothing that the page doesn't; keep
   its "some", "may" and "about". A joke or a thing to try must not read as another fact.
3. Have someone who didn't write it check every line against its page.
4. Leave out animals chasing, killing or being hurt (what they eat is fine): these books are read at bedtime too.

## Hiding a fact in a made-up story

Give a fact `woven` lines when it can _happen_: a character does it, sees it or grumbles about it.
Never "did you know", never a lesson, nothing for the reader to notice. If the line would be odd
without the fact behind it, it isn't ready.
