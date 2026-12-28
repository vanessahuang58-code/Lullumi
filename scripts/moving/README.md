# Moving details in painted books

In a painted book, fire flickers, water runs, vapor drifts around clouds and wind, lights glow softly
and shiny things catch the light. These are all the movement the books need: add no other kinds.
Do this for each newly painted book, right after `node scripts/painted-pages.mjs`, and again for a
page that is repainted: marks belong to one painting, and a test fails until they are redone.

1. Look at each page at full size and write what should move in `marks/<story id>.json`, by page
   number. Leave out pages with nothing to move. Positions are pixels on the 1200px page.

   ```json
   {
     "6": {
       "fire": [[355, 650, 21, 45]],
       "glow": [[592, 318, 55]],
       "water": [
         {
           "area": [
             [470, 540],
             [486, 532],
             [482, 600],
             [472, 620]
           ],
           "flow": [-2, 28],
           "feather": 4
         }
       ],
       "vapor": [[80, 170, 400, 90]],
       "shine": [[485, 485, 90, 95, 0.3]]
     }
   }
   ```

   - `fire`: a candle or lamp flame, as the middle of its foot (x, y), its width and its height. Mark at
     most about 12 on a page, nearest first, so phones stay smooth; tiny far ones can stay still.
   - `glow`: a lantern, star, moon or magic light, as its middle and how far its light reaches. A
     big fire that isn't one clear flame also reads best as a glow.
   - `water`: the outline of the water only, never of what floats in it: cut boats, animals and lily
     pads out with `holes` (a list of outlines). `flow` is how far it runs (across, down) before it
     starts over: about 25 to 40 across for a pond or sea, 20 to 40 down for a trickle, and 15 or
     less where bold ink lines would show double. `feather` is how softly its edges fade (24 if left
     out); a thin trickle needs about 4. Thin glints of light run with the water; `glints` is how
     strong they are, from 0 to 1 (0.5 if left out).
   - `vapor`: where a wisp drifts, as a box (left, top, width, height), about 350 by 100. Put it
     half over a cloud's edge and half over the sky, or along painted wind, and off faces. In a box
     taller than it is wide the vapor rises instead, for steam and chimney smoke.
   - `shine`: only what is really shiny, such as glass, metal, gems or a crown, never food, cloth or
     skin. Give its box (left, top, width, height) and how round its corners are, from 0 (square) to 1 (an oval). Keep the box inside the thing.

2. Check the marks by eye: `python3 scripts/moving/cut.py --show <folder>`.
3. Make the cut-outs and the listing the app reads (needs `pip install numpy pillow`):

   ```sh
   python3 scripts/moving/cut.py
   yarn prettier --write scripts/moving src/reader/moving
   ```

4. Open the book and watch each marked page for a few seconds.
