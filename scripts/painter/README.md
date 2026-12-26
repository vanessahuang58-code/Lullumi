# Painter

Paints book pages with FLUX.2 klein 4B on a Mac, for $0 a picture. It adds to
[mflux](https://github.com/filipstrand/mflux) the habits that make Stable Diffusion's tools good:

| Command  | What it does                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------- |
| `page`   | Paints a page from its plan. A character with a `box` is painted from a prompt of their own, there. |
| `redraw` | Paints a small sketch again, larger and finer. Paint sketches with `--width 512 --height 512`.      |
| `repair` | Repaints one spot (a hand, a face) zoomed in. Every pixel outside the soft edge stays the same.     |

`python teach.py crayon --out teaching/crayon` paints 60 candidate pictures for teaching FLUX a style,
from the looks and scenes in `teaching-pictures.json`, each with its caption. A person picks the 15 to
40 best before any training. Use pictures painted by klein on the Mac: Google's and OpenAI's terms, and
Black Forest Labs' terms for hosted FLUX (Cloudflare included), limit training on their pictures.

It isn't part of the app, and CI doesn't run it.

## Use

With mflux 0.25 (it uses mflux's internals, so another version may need changes):

```sh
cd scripts/painter
python paint.py page --plan plan.json --style 14 --ref hero.png --seeds 1 2 3 4 --out out/
python paint.py repair --page page.png --mask hand.png --ref hero.png --seeds 1 2 3 --out out/ \
  --prompt "Repaint the hand in image 1 as one small hand holding a slipper. The child is the one in image 2."
```

- A repair mask is white where to repaint and black elsewhere, the same shape as the page. In the
  prompt, image 1 is the zoomed-in cut-out and the `--ref` pictures follow.
- Each place costs one more pass in the first two of the four steps, so three places take about two
  and a half times as long. `--no-places` turns them off.
- `--lora` loads a style trained on klein's base model.

## Page plan

```json
{
  "scene": "Leo and Lumi wave goodbye to a little cloud on a grassy hill",
  "cast": [
    {
      "who": "one boy, Leo",
      "look": "short curly black hair, brown skin, red coat",
      "doing": "waving with his left hand",
      "where": "on the left, a third of the page tall",
      "box": [0.05, 0.4, 0.4, 0.95]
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

Only `scene` is required, and `who` for each character. `--style` is an art style's number in
`data/art-styles/styles.json`. A `box` is left, top, right, bottom, from 0 to 1. `mustNot` is for
checking the picture and never reaches the painter:
[FLUX.2 has no negative prompts](https://help.bfl.ai/articles/7734566352-does-flux-2-support-negative-prompting).

klein reads 512 tokens and drops the rest without a word. The plan goes first, then as much of the
style recipe as fits, and the command names the style lines it left out.

## Check

```sh
python -m unittest test_painter
```

It needs mflux but not the model's files.
