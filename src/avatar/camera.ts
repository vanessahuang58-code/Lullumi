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
  girl: { face: [-22, -72, 384, 316], shoes: [92, 366, 260, 210] },
  boy: { face: [-24, -62, 392, 372], shoes: [40, 520, 330, 210] },
};

/** Where each part is on the kid, as [x, y, w, h], back to front: the last under a tap wins. */
const partBoxes: Readonly<
  Record<Kid, readonly (readonly [KidPart, number, number, number, number])[]>
> = {
  girl: [
    ['hair', 0, -60, 340, 280],
    ['outfit', 110, 196, 190, 190],
    ['shoes', 124, 390, 204, 176],
    ['skin', 140, 90, 160, 112],
    ['eyes', 150, 92, 145, 80],
  ],
  boy: [
    ['hair', -10, -40, 336, 300],
    ['outfit', 54, 258, 260, 370],
    ['shoes', 60, 628, 296, 90],
    ['skin', 100, 140, 180, 116],
    ['eyes', 112, 146, 156, 80],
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
