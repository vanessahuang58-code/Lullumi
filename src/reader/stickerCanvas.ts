import type { Scene } from './starring';
import { headSteps, stickerLayers, type StickerLook } from './stickerLayers';

/** Every drawing a page's child is made of. */
export function stickerSources(scene: Scene, look: StickerLook): readonly number[] {
  return [...new Set(stickerLayers(scene, look).map((layer) => layer.source))];
}

/**
 * Draws the child on a page's canvas, in the page's own units (`pageSide` to a
 * side): the same drawings, from back to front, that `StickerHero` lays over
 * each other in the iPhone app. A drawing missing from `sheets` is left out.
 */
export function drawStickers(
  page: CanvasRenderingContext2D,
  scene: Scene,
  look: StickerLook,
  sheets: ReadonlyMap<number, HTMLImageElement>,
): void {
  // Each frame is cut out and tinted on its own before it goes on the page.
  const frame = document.createElement('canvas');
  const cut = frame.getContext('2d')!;
  for (const { source, box, count, index, tint, head } of stickerLayers(scene, look)) {
    const [x, y, w, h] = box as [number, number, number, number];
    const sheet = sheets.get(source);
    if (sheet === undefined) continue;
    const frameHeight = sheet.naturalHeight / count;
    // Setting a canvas's size also clears it.
    frame.width = sheet.naturalWidth;
    frame.height = Math.round(frameHeight);
    cut.drawImage(sheet, 0, -index * frameHeight);
    if (tint !== undefined) {
      cut.globalCompositeOperation = 'source-in';
      cut.fillStyle = tint;
      cut.fillRect(0, 0, frame.width, frame.height);
    }
    page.save();
    if (head) {
      const steps = headSteps(head);
      page.translate(steps.x, steps.y);
      page.rotate(steps.turn);
      page.scale(steps.scaleX, steps.scaleY);
    }
    page.drawImage(frame, x, y, w, h);
    page.restore();
  }
  // Safari keeps a canvas's memory for a while after it is dropped, but not an empty one's.
  frame.width = 0;
}
