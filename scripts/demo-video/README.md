# The website's demo video

These scripts make the 75-second video that shows families what they can do in Lullumi. It is
filmed in the real app, so make it again when the app's look changes.

```sh
python3 scripts/demo-video/voice.py /tmp/demo
APP_URL=https://lullumi.app/ node scripts/demo-video/film.mjs /tmp/demo
python3 scripts/demo-video/cut.py /tmp/demo /tmp/demo/lullumi-demo.mp4
```

1. `voice.py` records the words with the storyteller voice and prints any line that a speech
   recognizer hears differently. It always prints the lines with "Lullumi", which isn't in the
   recognizer's dictionary. Run it again only when the words change.
2. `film.mjs` films each clip one picture at a time, so motion is smooth on any computer. To film a
   pull request, set `APP_URL` to its preview, `https://preview.lullumi.app/pr-<number>/`. To film only
   some clips, name them at the end: `film.mjs /tmp/demo hair outfits`.
3. `cut.py` adds the frame, captions, voice and music, and writes the video, the still picture shown
   before it plays (`.jpg`) and its captions as a file (`.vtt`). To check one scene, name it at the
   end: `cut.py /tmp/demo /tmp/demo/lullumi-demo.mp4 hair`.

The top of each script says what must be installed.

## Changing it

- **Words and camera:** `scenes.json`. A scene lasts as long as its words. `camera` lists
  `[second, x, y, closeness]`, where x and y are the middle of the view on a 1280 by 720 page.
- **What happens on screen:** `clips.mjs`. Buttons are found by the names a screen reader says, so
  filming stops with an error when a button was renamed, is out of sight or is covered.
- **Pauses:** `timing.mjs`.

The scripts need the builder, starring books, prizes and stickers to be on the site they film.

Watch the whole video after each change: a prize, a made-up story or a book page can come out
different when the app changes.
