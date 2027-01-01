# The friends in the pictures of our world

These scripts cut Vanessa's painted characters out for the World page. The paintings are in the
project files, `website/world-galaxy/`.

```sh
pip install rembg onnxruntime opencv-python-headless scipy pillow
python scripts/world/cut-friends.py girl-and-pup-painting.png     # night: girl, pup and star
python scripts/world/cut-climbers.py boy-and-lumi-painting.png    # day: boy and Lumi
```

- The numbers in them are places in those two paintings. Another painting needs its own.
- `src/ui/Galaxy.tsx` and `src/ui/CloudCastle.tsx` hold where each cut-out goes. The boxes
  `cut-friends.py` saves and the numbers `cut-climbers.py` prints must match them.
- The boy hangs on the beanstalk in `assets/brand/sky/day.webp`. When that moves, run
  `cut-climbers.py` again and look at his hands and feet.
