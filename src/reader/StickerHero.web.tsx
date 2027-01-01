import { useEffect, useRef } from 'react';
import { PixelRatio } from 'react-native';

import { loadImage } from '@/ui/loadImage';

import { pageSide, type Scene } from './starring';
import { drawStickers, stickerSources } from './stickerCanvas';
import type { StickerLook } from './stickerLayers';

/**
 * One page of a starring book with the child in it, `side` wide, as one canvas.
 * The browser could lay the drawings over each other like the iPhone app does,
 * but Safari then holds every tinted sheet at full size and sharpness: gigabytes
 * on "Try your own story", which crashed iPhones.
 */
export function StickerHero({
  scene,
  look,
  side,
}: {
  readonly scene: Scene;
  readonly look: StickerLook;
  readonly side: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let live = true;
    void loadAll([scene.page, ...stickerSources(scene, look)]).then((sheets) => {
      const page = canvas.current;
      if (!live || !page) return;
      const pixels = Math.min(pageSide, Math.ceil(side * PixelRatio.get()));
      // Setting a canvas's size also clears it.
      page.width = pixels;
      page.height = pixels;
      const context = page.getContext('2d');
      if (!context) return;
      context.imageSmoothingQuality = 'high';
      context.scale(pixels / pageSide, pixels / pageSide);
      const back = sheets.get(scene.page);
      if (back) context.drawImage(back, 0, 0, pageSide, pageSide);
      drawStickers(context, scene, look, sheets);
    });
    return () => {
      live = false;
    };
  }, [scene, look, side]);

  return (
    <canvas
      ref={canvas}
      data-testid="sticker-hero"
      aria-hidden
      // Empty until every part is in, so nobody sees the child without hair.
      width={0}
      height={0}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: side,
        height: side,
        pointerEvents: 'none',
      }}
    />
  );
}

/** The drawings that load, by source; one that fails is left out. */
async function loadAll(sources: readonly number[]): Promise<ReadonlyMap<number, HTMLImageElement>> {
  const loaded = await Promise.all(
    sources.map((source) =>
      loadImage(source).then(
        (image) => [[source, image] as const],
        () => [],
      ),
    ),
  );
  return new Map(loaded.flat());
}
