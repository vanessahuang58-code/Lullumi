# Painter

Paints book pages with FLUX.2 klein 4B on a Mac, for $0 a picture, through
[mflux](https://github.com/filipstrand/mflux). It turns a page plan and one of our art styles into a
prompt klein can follow. To try ideas faster, paint small sketches first with `--width 512
--height 512`, then paint the best one again, larger and finer, with `--start`.

`python teach.py crayon --out teaching/crayon` paints 60 candidate pictures for teaching FLUX a style,
from the looks and scenes in `teaching-pictures.json`, each with its caption. A person picks the 15 to
40 best before any training. Use pictures painted by klein on the Mac: Google's and OpenAI's terms, and
Black Forest Labs' terms for hosted FLUX (Cloudflare included), limit training on their pictures.

It isn't part of the app, and CI doesn't run it.

## Use

With mflux 0.25 (it uses mflux's internals, so another version may need changes):

```sh
cd scripts/painter
python paint.py --plan plan.json --style 14 --ref hero.png --seeds 1 2 3 4 --out out/
python paint.py --plan plan.json --style 14 --start out/seed-3.png --out finer/
```

`--lora` loads a style trained on klein's base model.

## Page plan

```json
{
  "scene": "Leo and Lumi wave goodbye to a little cloud on a grassy hill",
  "cast": [
    {
      "who": "one boy, Leo",
      "look": "short curly black hair, brown skin, red coat",
      "doing": "waving with his left hand",
      "where": "on the left, a third of the page tall"
    }
  ],
  "objects": [{ "what": "one gold crescent moon", "where": "top left" }],
  "setting": "a round green hill at night",
  "light": "soft moonlight from the top left",
  "mood": "tender and calm",
  "camera": "wide view at eye level",
  "wordSpace": "calm empty sky across the top third",
  "mustNot": ["extra moons"]
}
```

Only `scene` is required, with `who` for each character and `what` for each object. `--style` is an
art style's number in `data/art-styles/styles.json`. `mustNot` is for checking the picture and never
reaches the painter:
[FLUX.2 has no negative prompts](https://help.bfl.ai/articles/7734566352-does-flux-2-support-negative-prompting).

klein reads 512 tokens and drops the rest without a word. The plan goes first, then as much of the
style recipe as fits, and the command names the style lines it left out.

## Fix one small mistake

`tweak.py` covers a stray star, tail or button with a clean part of the same page, or with the good
version of that spot from another try, and blends it into the colors around it. It uses no AI (only OpenCV, which comes with mflux), takes a
second and leaves the rest of the page untouched. Look at the result: next to a dark outline the blend
can leave a smudge. If it shows, or if the mistake is in a hand or a face, repaint the page.

```sh
python tweak.py page.png --spot 180,600 310,600 310,780 180,780 --move -130 0 --out fixed.png
python tweak.py seed-1.png --spot 400,500 520,500 460,620 --take-from seed-3.png --out fixed.png
```

## Score out of ten

`score.py` paints the ten pages in `test-pages.json`, always with the same words, twice each (seeds 1
and 2). A person then judges the 20 pictures: one is clean when its page's `checks` and all the
`everyPage` checks hold. Half the number of clean pictures is the score out of ten. Count tweaked
pictures separately. None of the ten scenes is in the teaching pictures. Finished pictures are
skipped, so use a new `--out` folder for every change. `--say-must-not` adds "No ..." lines, to measure
whether they bring in the very things they name.

```sh
python score.py --out scores/before
python score.py --lora crayon.safetensors --trigger --out scores/after
```

## Teach a style

Put the picked pictures and their captions in a folder named `pictures` beside a copy of
`training.json`, then run `mflux-train --config training.json`. The settings are for a Mac with 24 GB:
18 pictures, 60 rounds, 512 pixels, on klein's base model (Apache 2.0). A checkpoint is saved every 90
steps, and `mflux-train --resume <checkpoint.zip>` goes on after a stop. Each zip holds an
`adapter.safetensors` for `--lora`. The best one is often not the last: compare a few by eye.

## Tried and dropped

On the Mac, repainting only a marked spot, zoomed in, gave no usable hand in 12 tries: klein copied the
old mistake, and with the mistake hidden it added a second arm. A separate prompt for each character's
part of the page gave 1 usable page of 4, against 2 of 4 without, in twice the time. Repaint the whole
page instead.

## Check

```sh
python -m unittest test_painter
```

It needs mflux but not the model's files.
