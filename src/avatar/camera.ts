import { kidPlace, stageSize } from './art';
import type { Kid } from './options';

/** What the stage looks at: the whole kid, their face, or their shoes. */
export type Focus = 'body' | 'face' | 'shoes';

/** A part of the kid that opens its choices when tapped. */
export type KidPart = 'hair' | 'skin' | 'eyes' | 'outfit' | 'shoes';

/** The middle of each close-up, on the kid, and how much bigger it shows. */
const closeUps: Readonly<
  Record<Kid, Readonly<Record<Exclude<Focus, 'body'>, readonly [number, number, number]>>>
> = {
  girl: { face: [190, 150, 1.4], shoes: [226, 500, 1.6] },
  boy: { face: [175, 165, 1.5], shoes: [205, 640, 1.6] },
};

/** Where each part is on the kid, as [x, y, w, h], back to front: the last under a tap wins. */
const partBoxes: Readonly<
  Record<Kid, readonly (readonly [KidPart, number, number, number, number])[]>
> = {
  girl: [
    ['hair', 30, -40, 280, 260],
    ['outfit', 110, 196, 190, 190],
    ['shoes', 124, 390, 204, 176],
    ['skin', 140, 90, 160, 112],
    ['eyes', 150, 92, 145, 80],
  ],
  boy: [
    ['hair', 10, 0, 310, 260],
    ['outfit', 54, 258, 260, 370],
    ['shoes', 60, 628, 296, 90],
    ['skin', 100, 140, 180, 116],
    ['eyes', 112, 146, 156, 80],
  ],
};

/** How the scene moves and grows to show a focus. It always fills the stage. */
export function camera(kid: Kid, focus: Focus): { x: number; y: number; zoom: number } {
  if (focus === 'body') return { x: 0, y: 0, zoom: 1 };
  const [px, py, zoom] = closeUps[kid][focus];
  const place = kidPlace[kid];
  const centre = (at: number, size: number) =>
    Math.min(0, Math.max(size - size * zoom, size / 2 - at * zoom));
  return {
    x: centre(place.x + px * place.scale, stageSize.w),
    y: centre(place.y + py * place.scale, stageSize.h),
    zoom,
  };
}

/** Where each tappable part shows on the stage, through the camera. */
export function partsOnStage(kid: Kid, focus: Focus) {
  const { x, y, zoom } = camera(kid, focus);
  const place = kidPlace[kid];
  return partBoxes[kid].map(([part, px, py, w, h]) => ({
    part,
    left: x + (place.x + px * place.scale) * zoom,
    top: y + (place.y + py * place.scale) * zoom,
    width: w * place.scale * zoom,
    height: h * place.scale * zoom,
  }));
}
