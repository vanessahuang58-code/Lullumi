# Story ingredients

The lists the Story mixer fills its story recipes with: animals, foods, objects, toys, places and
more (`CATEGORIES.md` lists them all). Each list is a CSV of `item,group`; `settings-sample.csv` has
more columns for each place. A note in brackets ("troll (gentle)") is dropped from the item.

After changing a list, build the app's copy again:

```sh
python3 scripts/stories/build_ingredients.py
```

Items with a blocked word are left out when the app loads them (`src/storyMaker/ingredients.ts`).
The lists were written for Lullumi.
