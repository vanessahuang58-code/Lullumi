# How the crew pictures were cut out

`assets/crew/cutout/*.webp` are the friends from Vanessa's "Meet the Lullumi Crew!" poster
(project file `meet-the-crew/reference-crew-poster.png`), traced along each friend's own
outline with the background removed. Free tools only, on a CPU:

1. Each friend's box from the poster was sharpened 4× with Real-ESRGAN
   (`RealESRGAN_x4plus_anime_6B.pth`, run through `spandrel`).
2. Most friends were cut out with `rembg`'s `isnet-anime` model, keeping only the biggest
   piece so bits of neighbours fall away.
3. Friends painted in the same blues as the sky (Hypa, Nori, Luna, Lumi, Dream, Nova, Tiny,
   Homer, Lulu, the Moonmoths) were traced with `rembg`'s `sam` model, guided by a few
   points on the friend and a few on the sky. Light blue glow left around Tiny and Lumi was
   removed where it touched the edge.
4. Each picture was trimmed to the friend and saved at most 640 pixels tall.

The friends' bottoms are flat where they stood on the poster's name plates.
