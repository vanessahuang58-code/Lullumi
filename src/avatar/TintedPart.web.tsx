import { useEffect, useRef } from 'react';

import { loadImage } from '@/ui/loadImage';

import type { SheetPart } from './TintedPart';

/**
 * One part of a sheet with every visible pixel in one colour, on a canvas of
 * just that part. An image's own tint makes Safari hold the whole sheet once
 * more, at the screen's sharpness, for every part: enough to crash an iPhone.
 */
export function TintedPart({
  source,
  sheet: [sheetWidth, sheetHeight],
  from: [left, top],
  size: [width, height],
  tint,
}: SheetPart & { readonly tint: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let live = true;
    loadImage(source).then(
      (image) => {
        const part = canvas.current;
        if (!live || !part) return;
        // The sheet's own pixels: as sharp as the painting is.
        const across = image.naturalWidth / sheetWidth;
        const down = image.naturalHeight / sheetHeight;
        // Setting a canvas's size also clears it.
        part.width = Math.max(1, Math.round(width * across));
        part.height = Math.max(1, Math.round(height * down));
        const context = part.getContext('2d');
        if (!context) return;
        context.drawImage(image, -left * across, -top * down);
        context.globalCompositeOperation = 'source-in';
        context.fillStyle = tint;
        context.fillRect(0, 0, part.width, part.height);
      },
      // A drawing that can't load leaves its place empty, as an image would.
      () => {},
    );
    return () => {
      live = false;
    };
  }, [source, sheetWidth, sheetHeight, left, top, width, height, tint]);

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
