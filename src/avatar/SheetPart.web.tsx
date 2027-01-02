import { use, useEffect, useRef } from 'react';
import { PixelRatio } from 'react-native';

import { Drawing } from '@/ui/drawing';
import { loadImage } from '@/ui/loadImage';

import type { SheetPartProps } from './SheetPart';
import { Zoom } from './zoom';

/**
 * One part of a sprite sheet, on a canvas of just that part. An image laid under
 * its box makes Safari hold the whole sheet at the size drawn and the screen's
 * sharpness, and once more for a tint: over 2 GB while picking a character's
 * looks, enough to crash an iPhone.
 */
export function SheetPart({
  source,
  sheet: [sheetWidth, sheetHeight],
  from: [left, top],
  size: [width, height],
  tint,
}: SheetPartProps) {
  const zoom = use(Zoom);
  const canvas = useRef<HTMLCanvasElement>(null);
  const begin = use(Drawing);

  useEffect(() => {
    let live = true;
    const done = begin?.();
    const finish = (how: 'drawn' | 'missing' | 'dropped') => {
      if (live) done?.(how);
      live = false;
    };
    const draw = (image: HTMLImageElement) => {
      const part = canvas.current;
      if (!part) return;
      // As sharp as the screen shows it, or as the painting is.
      const sharp = zoom * PixelRatio.get();
      const across = Math.min(sharp, image.naturalWidth / sheetWidth);
      const down = Math.min(sharp, image.naturalHeight / sheetHeight);
      // Setting a canvas's size also clears it.
      part.width = Math.max(1, Math.round(width * across));
      part.height = Math.max(1, Math.round(height * down));
      const context = part.getContext('2d');
      if (!context) return;
      context.imageSmoothingQuality = 'high';
      context.drawImage(
        image,
        -left * across,
        -top * down,
        sheetWidth * across,
        sheetHeight * down,
      );
      if (tint === undefined) return;
      context.globalCompositeOperation = 'source-in';
      context.fillStyle = tint;
      context.fillRect(0, 0, part.width, part.height);
    };
    loadImage(source).then(
      (image) => {
        if (live) draw(image);
        finish('drawn');
      },
      // A drawing that can't load leaves its place empty, as an image would.
      () => finish('missing'),
    );
    return () => finish('dropped');
  }, [begin, source, sheetWidth, sheetHeight, left, top, width, height, tint, zoom]);

  // Safari keeps the memory of a canvas that is gone until it is made empty.
  useEffect(() => {
    const part = canvas.current;
    return () => {
      if (part) part.width = part.height = 0;
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      width={0}
      height={0}
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }}
    />
  );
}
