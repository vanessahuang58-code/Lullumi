# Books that star the visitor's child

Each of these books can show any child: 7 hairstyles or none, 5 hair colors, 6 skin tones, and glasses, all in the book's own style. Nothing is painted while the family waits. The site lays finished pieces over a hairless copy of each page.

## The pieces

`src/heroes/heroArt.ts` stacks them, back to front:

| Piece                         | What it is                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------ |
| `page-NN`                     | The page with the child's hair taken off and the background filled in          |
| `skin-NN-T`                   | The child's skin in tone T                                                     |
| `outfit-NN`, `bare-NN-T`      | A second outfit, only in a book that has two                                   |
| `back-NN-O-style-color`       | Hair behind the shoulders, cut around the child                                |
| `glasses`, `hair-style-color` | Drawn once on one head, then moved to each page's head by `head: [a, b, x, y]` |
| `near-NN`                     | Things that stand in front of the hair, such as a friend's ears                |
| `hand-NN-T`                   | Ears and raised hands, which hair never covers                                 |

The pictures are in `assets/heroes/<story id>/`, and `src/heroes/books/<story id>.json` says where each one goes. A page without the child has only `page-NN`. The pull request preview uploads new pieces.

## Setting up

```sh
python3 -m venv v && v/bin/pip install "torch<2.16" opencv-python-headless scipy skia-python
curl -LO https://github.com/Sanster/models/releases/download/add_big_lama/big-lama.pt
export LAMA=$PWD/big-lama.pt PYTHONPATH=<repo>/scripts/heroes OMP_NUM_THREADS=1
```

Run everything from a work folder outside the repository. LaMa needs a torch older than 2.16, which still has `jit.load`, and at most three runs at a time.

## Making a book

`butterfly.py` is the example to copy.

1. **Trace.** `trace.py <story id> out.jpg page,x,y,size …` enlarges parts of a page under a grid to read points from. Tracing beats guessing outlines from color.
2. **Match the heads.** `MARK` holds the same few face points on every page. `AT` is worked out from them.
3. **Describe each page.** `BODY` and `NEAR` say what stands in front of the hair, `FACE` and `BROW` what to keep, `REACH` and `NOTSKIN` where skin can and can't be, and `HANDS` which hands stay in front.
4. **Make the pages.** `python butterfly.py [pages]` writes the hairless pages and masks. `looks.py page,style,color,tone,glasses …` tries hair on them.
5. **Draw the hair.** `flat.py` draws it in this book's flat style, and `hair.py` in the dinosaur book's outlined style.
6. **Export.** `python export.py butterfly` writes the pieces and the JSON. It ends with `deepen.py`, which darkens the lines of mouth, nose, brows and fingers on the three darkest skins and warms the cheeks; brown lines vanish on brown skin. Never run that twice on the same pieces. Run Prettier on the JSON, add the book to `src/heroes/books/index.ts` and to `starringBooks` in `src/info/content.ts`, and run `yarn jest src/heroes`.
7. **Look.** `closeup.py <story id> "('big',0,5,0,1)" page,x,y,size …` shows the finished layers. Check every page in the darkest skin with black hair, the fairest skin with blonde hair, no hair, and glasses. Then `walk.mjs` reads the whole book in the built site. It sets the clock to noon, because at night a book waits for its narrator.

## Outlined cartoon books

Most of our books have a dark line around everything. For those, `toon.py` does steps 4 to 6, and a book is only a file of traced points, like `colors.py`: copy that one.

- `MARK` places page heads, `SKULL` is the line of the bald head from the left ear round to the right, and `EARS`, `EARTOPS` and `JAW` give back what the hair hid.
- `FIT` lists where the dinosaur book's head points (`DINO` in `toon.py`) are on this head. All seven hairstyles bend to it.
- `python -m toon colors [pages]` makes the hairless pages, `python -m looks colors page,style,color,tone,glasses …` shows nine looks in `o.jpg`, and `python -m export colors` writes the pieces.
- `looks_flat.py` is the same preview for flat books such as the butterfly one.
- Heads must look right or straight ahead. When they look left, `mirror.py` turns the whole book around, as in `dragon.py`, or only the pages named. A page with writing on it, or in a book with moving details in `src/reader/moving/`, must be shown the right way round: name it in `MIRRORED`, as in `clouds.py`, and `export.py` turns it back.
- When what is behind the head is simple, `scene` makes it again, sheet by sheet: `egg.py` lays felt hills over a felt sky, each with the page's own colors and fibers and a line of stitches. LaMa only blurs such a background. It also takes away the soft shadow the old hair left around itself.
- `egg.py` turns a dress into shorts (`CUT`): a notch between the legs and the flares beside them become ground again. `STAINS` covers spots where LaMa ran the color of the clothes into the ground.
- For fuzzy skin, `WEAVE` gives the new skin the fibers of the face below it, `rind` finds skin in deep shade around the jaw, neck and hands, `LINED` says which brown lines on an `INKED` face to keep, `FAREAR` traces an ear that hair may cover, and `LOW` ends curls higher beside the jaw.
- In a book with strong ink outlines, `limbs` finds the face, arms and legs by filling out from a spot in each to the ink around it (`SPOTS` in `whiskers.py`), so nothing brown beside them is painted. `AFAR = {page: 1}` has LaMa fill that page's room at full size, which keeps fine hatching sharp, `ENDS` can bend the bald head into the temple's own line, and `WARM` keeps brown shade from turning gray on fair skin. `LOW` can be a pair, for the near and the far side.
- Where the room is as dark as the hair, `AROUND` traces how far the hair goes (`haunted.py`). On a head seen from the front, `AT` places the hair by the width of the head and `EYESAT` the glasses by the eyes. `NEAT` keeps new skin off the brows and inside the head, and `THREAD` keeps only thin brown lines on an `INKED` face, so a shadow under the chin is painted as skin.
- In a round helmet, `GLASS` (middle and size, on the base head) presses hair along the glass, `NEAR` holds the shine in front of it, and `scene` fills the glass smoothly and draws the lead lines again (`mermaid.py`). `HIDE` leaves out crumbs of the old hair that the background would copy, `RINGED` keeps the line over the ear in front of the hair, and `PLAIT` thins the lines in small braids. The same book turns a swimsuit into a suit with shorts (`HEMS`), so it fits any child.
- A book can also say: `HEADS` for the outline of a face that is turned more than the others, `pale` for paper white that never belongs to a hand or ear, `PLAIN` for skin with shadows but no lines, such as a neck, `INKED` when brown lines are drawn on the skin, `tongue` for what in a `NOTSKIN` mouth is not skin, `EARAT` when ears sit differently on each page, `ENDS` for where the skull line ends on a page, `MORE` for hair the search misses, `WIPE` for leftovers on the face, `CLEAR` for background to fill in again, `SKIN` for hair or background that should be skin, `TOUCH` for a spot to paint with a color taken nearby, `CHINKS` for room under an ear that passes for skin, `LINES` for ink lines to draw last, `BROWS` when brows are so pale that everything inside their `KEEP` outlines must stay, `cloth` for the color of the clothes, so a loosely traced `BODY` moves to their real edge, `RIMS` for parts of them that `cloth` misses, `FIRM` when a traced `BODY` keeps its edge beside the hair, and `ASIDE` for how far to move curls outward beside the far eye when a head is turned more than most.
- A page that shows the child from behind can borrow the child from another page: `restaged` in `forest.py` does that.
- In a soft book without ink lines (`forest.py`), `OUTLINE` thins the line around hair and `SEAT` lays its soft shadow on the forehead. Without them hair looks like a cap set on the head.
- The bald head must be as wide as the cheeks, or every hairstyle sits narrow on the face: compare `SKULL` with the edges of the painted hair.
- The child in the galaxy book wears a hearing aid, which not every visitor does. `plain_ears` in `galaxy.py` draws a plain ear over it before anything else.
- On a strongly colored background, `sky` says which colors are never the child, or a fringe of it stays around ears and hands.

## Books that look like real toys

`hush.py` is a stuffed-toy book without ink lines. It still goes through `toon.py`, with these settings:

- `YARN` is how thick a thread is on this head. `yarn.py` then draws all seven hairstyles as woolen yarn.
- `GRAIN` gives new skin the fuzz of felt, and `LIGHTING` tints the six tones like the light in the book.
- `SOLID` traces arms and legs exactly. Color alone can't find them in front of ground of nearly the same color.
- `HIDE` masks the rest of the child while the background is filled. Without it the colors of the clothes spill into it.
- `EYES` says where brows, lashes and mouth may be, so crumbs of hair beside the face are not kept.
- `CLAY` is how thick a lock of modeling clay is, and `BALL` how big a clay curl is. `clay.py` then sculpts all seven hairstyles and the glasses, lit from the same side as the page.
- `FAR` is for a bald head that is much bigger than the face: the new skin goes on from the nearest cheek, and under the ear. `EYED` traces the eyes, so their whites and lids keep their colors, and `ARMSAT = {page: arms}` gives a page glasses of its own, such as short arms on a head seen from the front (`robot.py`).
- `CLOTH` is how big a printed flower on cotton hair is, and `YOYO` how big a gathered cotton circle is. `cloth.py` then sews all seven hairstyles from flower print, with stitches along the edge (`quilt.py`). `DRESSED` says that clothes of the hair's color are never hair, and `BROWV` how dark a brow is.
- `CRAYON` is how thick a wax crayon stroke is. `crayon.py` then scribbles all seven hairstyles, and `scribble` puts light strokes on new skin (`jelly.py`). `LOOPS` lets the search find thin curls that stick out of the old hair, `INKS` leaves only the grain beside real ink unpainted, and `LEAST` is the least width of skin to repaint where the hair was.
- `SCRATCH` is the width of one scratch on this head. `scratch.py` then scratches all seven hairstyles out of a dark shape, line by line, like glowing scratch art (`sleep.py`).
- `PLACES` names the pages that show only an arm or a leg, each with a point of plain skin. They get the child's skin and nothing else. `rind` finds light on the edge of skin that is too pale for `tan`, and `RIMS` keeps a neck in front of long hair.
- In crayon books the ink has gaps. `limbs` in `jelly.py` then keeps to traced outlines, or the skin color runs into the room. A neck in deep shade is lightened first (`lit`), or it stays brown under a fair face.
- A painted child who wears glasses loses them before anything else (`unspectacled` in `quilt.py`). Inside the face, blur the skin over the frames; give LaMa only what is outside it, with the whole face masked, or it draws the frames again from their ends.
- `WORN` keeps the clothes out of the cleared background, `SEEN` and `FEATHER` blend new skin softly into the old, and `FRAMES` sets how thick the glasses are.

## When one page is painted again

- `python -m repage clouds 6` writes the pieces of only the named pages, darkens only those, and updates the book's list. Then run `node scripts/painted-pages.mjs`, and see `scripts/moving/README.md` if that page has moving details.
- First delete that page's filled backgrounds (`bg*`, `legs*` and `room*` files) and any mirrored copy from the work folder. They are kept by page, not by painting, so the old picture would show through.
- If the child stands in the same place, the traces still fit. Look again at the mouth, brows and hands: `NOTSKIN` for an open mouth leaves a patch around a closed one.
- `BRIGHT` finds skin lit almost white, such as a chin over a glowing egg. `FULL` traces all of the child on a page where the sky is too like the clothes.
- In `dino.py`, `WORRY` puts raised brows and a drop of sweat back, `LOOSE` finds thin curls and `HAZE` smooths a smudge in the filled background.

## What went wrong before

- Hair is drawn once, so a style that fits one head can hang loose on a head that is turned more. Big curls must end where the far cheek is widest. `rows.py` shows styles on every page of a book, large enough to see this: look at all of them after any change to the hair.
- Fill the background with the whole child and the friends beside them masked, at 0.4 size, then put the friends back from the original. Masking the hair alone leaves ghosts of it.
- A mask with holes at the eyes or mouth lets hair behind the head show through them.
- Brown shoes, orange fur and wooden handles pass for skin. `REACH` and `NOTSKIN` keep them out.
- The dinosaur book was made first, with its own scripts: `dino.py`, `skin.py`, `hair.py`, `body.py`, `shorts.py` and `export_dino.py`. The butterfly book shares `skin.py` and parts of `dino.py` and `export_dino.py`.
