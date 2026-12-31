import { useLayoutEffect, useRef, type ComponentRef, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { loadImage } from './loadImage';
import { puff } from './puff';
import type { PuffLook } from './puffLook';

/** Keeps the drawing sharp when what it is on grows, without more pixels than a phone can shade quickly. */
const sharpness = () => Math.min(3, Math.max(2, window.devicePixelRatio));

/** How long the plain words stay unseen while the drawing gets ready, in ms. */
const patience = 1000;

/**
 * Draws the words in `children`, and the picture above them, as soft clay
 * lit from the top left. The real words stay under the drawing, unseen, so
 * they keep their place and can still be read out.
 */
export function Puffy({
  look: { color, edge, glow, size, icon },
  children,
}: {
  readonly look: PuffLook;
  readonly children: ReactNode;
}) {
  const box = useRef<ComponentRef<typeof View>>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // Before the first look at the words, so they don't show plain and then jump to clay.
  useLayoutEffect(() => {
    const words = box.current as unknown as HTMLElement;
    let stale = false;
    const plain = () => {
      if (!canvas.current?.width) words.style.opacity = '';
    };
    if (!canvas.current?.width) words.style.opacity = '0';
    // On slow internet the names come first and the clay later.
    const late = setTimeout(plain, patience);
    const draw = async () => {
      await document.fonts.ready;
      const symbol = icon === undefined ? undefined : await loadImage(icon);
      if (!stale && canvas.current) paint(canvas.current, words, symbol);
    };
    const paint = (sheet: HTMLCanvasElement, from: HTMLElement, symbol?: HTMLImageElement) => {
      const scale = sharpness();
      const border = Math.max(1.8, size * 0.1);
      const shine = Math.min(34, size * 1.1);
      const pad = Math.ceil(border + shine);
      const width = Math.ceil((from.offsetWidth + pad * 2) * scale);
      const height = Math.ceil((from.offsetHeight + pad * 2) * scale);
      const pen = sheet.getContext('2d', { willReadFrequently: true });
      if (!pen || !from.offsetWidth) return;
      sheet.width = width;
      sheet.height = height;
      sheet.style.cssText = `position:absolute;left:${-pad}px;top:${-pad}px;width:${width / scale}px;height:${height / scale}px;pointer-events:none`;
      const frame = from.getBoundingClientRect();
      // Whatever it floats on may be growing right now.
      const grown = frame.width / from.offsetWidth;
      const place = (r: DOMRect) =>
        [
          ((r.left - frame.left) / grown + pad) * scale,
          ((r.top - frame.top) / grown + pad) * scale,
          (r.width / grown) * scale,
          (r.height / grown) * scale,
        ] as const;
      const picture = symbol && from.querySelector('img');
      if (picture) pen.drawImage(symbol, ...place(picture.getBoundingClientRect()));
      pen.textBaseline = 'alphabetic';
      for (const { text, style, rect } of wordsIn(from)) {
        pen.font = `${style.fontWeight} ${parseFloat(style.fontSize) * scale}px ${style.fontFamily}`;
        const [x, y, , tall] = place(rect);
        const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = pen.measureText(text);
        pen.fillText(text, x, y + (tall + up - down) / 2);
      }
      const sheetPixels = pen.getImageData(0, 0, width, height);
      puff(sheetPixels.data, width, height, {
        color,
        edge,
        glow,
        border: border * scale,
        round: Math.max(2, size * 0.1) * scale,
        shine: shine * scale,
      });
      pen.putImageData(sheetPixels, 0, 0);
      from.style.opacity = '0';
    };
    const redraw = () => void draw().catch(plain);
    redraw();
    const watch = new ResizeObserver(redraw);
    watch.observe(words);
    return () => {
      stale = true;
      clearTimeout(late);
      watch.disconnect();
    };
  }, [children, color, edge, glow, size, icon]);
  return (
    <View style={styles.stack}>
      <View ref={box} style={styles.words}>
        {children}
      </View>
      <canvas ref={canvas} aria-hidden width={0} height={0} style={{ position: 'absolute' }} />
    </View>
  );
}

/** Each word where the browser put it, so the drawing breaks its lines where the page does. */
function* wordsIn(box: HTMLElement) {
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const style = getComputedStyle(node.parentElement!);
    for (const { 0: text, index } of node.textContent!.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + text.length);
      // Safari starts a word after a line break with an empty box on the line before, so the last box counts.
      const rect = [...range.getClientRects()].at(-1);
      if (rect) yield { text, style, rect };
    }
  }
}

const styles = StyleSheet.create({
  stack: { flexShrink: 1, maxWidth: '100%' },
  words: { alignItems: 'center' },
});
