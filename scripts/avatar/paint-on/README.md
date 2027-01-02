# Plain kids to paint on

The girl and boy with nothing extra on. New accessories and hairstyles are
painted straight onto these pictures, then cut out into the builder's layers.

## A new top, bottom or shoe

- The ta-da page needs a painting of it in every pose in `src/avatar/poses.ts`, for each kid
  that wears it. `poses.test.ts` fails until the pose's `-layers.json` and sheets list it.
- A new top is also added to the `under` lists in `pieces.json` and `shop-worn.json`, with a frame
  in each of their sheets. Then run `scripts/avatar/prize-colors.py`: a prize color with a frame
  missing draws shifted on every top.
