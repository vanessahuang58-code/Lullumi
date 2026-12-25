import { kidPlace } from './art';
import { heights, type Kid } from './options';

/** What the stage looks at: the whole kid and their friend, the kid's face, or their shoes. */
export type Focus = 'body' | 'face' | 'shoes';

/** A part of the kid that opens its choices when tapped. */
export type KidPart = 'hair' | 'skin' | 'eyes' | 'outfit' | 'shoes';

type Box = readonly [x: number, y: number, w: number, h: number];

/** The whole scene: the kid, the friend beside them and the stone they stand on. */
const scene: Box = [0, 4, 430, 690];
/** The part of each kid a close-up shows. */
const closeUps: Readonly<Record<Kid, Readonly<Record<Exclude<Focus, 'body'>, Box>>>> = {
  girl: { face: [42, -56, 330, 272], shoes: [105, 362, 205, 156] },
  boy: { face: [16, -4, 316, 286], shoes: [66, 466, 216, 190] },
};

/** Where each part is on the kid, as [x, y, w, h], back to front: the last under a tap wins. */
const partBoxes: Readonly<
  Record<Kid, readonly (readonly [KidPart, number, number, number, number])[]>
> = {
  girl: [
    ['hair', 50, -30, 310, 210],
    ['outfit', 130, 200, 155, 170],
    ['shoes', 140, 430, 135, 84],
    ['skin', 125, 100, 165, 92],
    ['eyes', 148, 88, 138, 78],
  ],
  boy: [
    ['hair', 40, 0, 270, 240],
    ['outfit', 78, 256, 194, 310],
    ['shoes', 98, 566, 152, 90],
    ['skin', 96, 158, 165, 92],
    ['eyes', 118, 147, 140, 78],
  ],
};

/** Where a kid of a height stands in the scene: their feet stay on the stone. */
export function standing(kid: Kid, height: number) {
  const { x, y, scale, feet, middle } = kidPlace[kid];
  const tall = scale * (heights[height]?.[1] ?? 1);
  return { x: x + middle * (scale - tall), y: y + feet * (scale - tall), scale: tall };
}

/**
 * How the scene is placed to show a focus as large as fits `room`, in its
 * middle. `headroom` is how much more to show above the kid, for tall ears.
 */
export function camera(
  kid: Kid,
  height: number,
  focus: Focus,
  room: { readonly w: number; readonly h: number },
  headroom = 0,
): { x: number; y: number; scale: number } {
  const place = standing(kid, height);
  let [x, y, w, h] = scene;
  if (focus === 'body') {
    // Room for a tall kid: all they grew under a tall hat, else half, so they still look taller.
    const grown = Math.max(0, kidPlace[kid].y - place.y);
    headroom += headroom > 0 ? grown : grown / 2;
  } else {
    const [kx, ky, kw, kh] = closeUps[kid][focus];
    [x, y] = [place.x + kx * place.scale, place.y + ky * place.scale];
    [w, h] = [kw * place.scale, kh * place.scale];
  }
  y -= headroom;
  h += headroom;
  const scale = Math.min(room.w / w, room.h / h);
  return {
    x: room.w / 2 - (x + w / 2) * scale,
    y: room.h / 2 - (y + h / 2) * scale,
    scale,
  };
}

/** Where each tappable part shows through the camera, kept inside `room`. */
export function partsInRoom(
  kid: Kid,
  height: number,
  view: ReturnType<typeof camera>,
  room: { readonly w: number; readonly h: number },
) {
  const place = standing(kid, height);
  return partBoxes[kid].flatMap(([part, px, py, w, h]) => {
    const across = (at: number) =>
      Math.min(room.w, Math.max(0, view.x + (place.x + at * place.scale) * view.scale));
    const down = (at: number) =>
      Math.min(room.h, Math.max(0, view.y + (place.y + at * place.scale) * view.scale));
    const [left, top] = [across(px), down(py)];
    const box = { left, top, width: across(px + w) - left, height: down(py + h) - top };
    return box.width > 24 && box.height > 24 ? [{ part, ...box }] : [];
  });
}
