import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { brush, drawStroke, type Place } from './cutToy';
import { cutterSide } from './cutter';

interface TracePadProps {
  readonly photo: string;
  readonly width: number;
  readonly height: number;
  /** What the child has colored, one list of places for each stroke. */
  readonly strokes: readonly (readonly Place[])[];
  /** Laid over everything that isn't the toy, once it is found. */
  readonly veil: string | null;
  readonly onStroke: (stroke: readonly Place[]) => void;
}

/** The photo, which a finger colors over to say what the toy is. */
export function TracePad({ photo, width, height, strokes, veil, onStroke }: TracePadProps) {
  const ink = useRef<HTMLCanvasElement>(null);
  const drawing = useRef<Place[] | null>(null);
  // While a finger is down the veil steps aside, so the whole photo can be colored.
  const [down, setDown] = useState(false);

  useEffect(() => {
    const context = ink.current?.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, width, height);
    if (!veil) for (const stroke of strokes) showStroke(context, stroke, width, height);
  }, [strokes, veil, width, height]);

  const place = (e: PointerEvent): Place => {
    const box = e.currentTarget.getBoundingClientRect();
    const part = (at: number) => Math.min(1, Math.max(0, at));
    return [part((e.clientX - box.left) / box.width), part((e.clientY - box.top) / box.height)];
  };
  const redraw = () => {
    const context = ink.current?.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, width, height);
    for (const stroke of [...strokes, drawing.current ?? []])
      showStroke(context, stroke, width, height);
  };
  const finish = (e: PointerEvent) => {
    // A second finger or a resting palm doesn't end the stroke.
    if (!e.isPrimary) return;
    const stroke = drawing.current;
    drawing.current = null;
    setDown(false);
    if (stroke) onStroke(stroke);
  };

  return (
    <div
      role="img"
      aria-label="Your photo. Color over your toy with a finger."
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 20,
        overflow: 'hidden',
        touchAction: 'none',
        userSelect: 'none',
        cursor: 'crosshair',
      }}
      onPointerDown={(e) => {
        if (!e.isPrimary) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drawing.current = [place(e)];
        setDown(true);
        redraw();
      }}
      onPointerMove={(e) => {
        if (!drawing.current || !e.isPrimary) return;
        drawing.current.push(place(e));
        redraw();
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
    >
      <img src={photo} alt="" draggable={false} style={{ width, height, display: 'block' }} />
      {veil ? (
        <img
          src={veil}
          alt=""
          draggable={false}
          style={{
            position: 'absolute',
            inset: 0,
            width,
            height,
            opacity: down ? 0.35 : 1,
            transition: 'opacity 0.25s',
          }}
        />
      ) : null}
      <canvas
        ref={ink}
        width={width}
        height={height}
        aria-hidden
        style={{ position: 'absolute', inset: 0 }}
      />
    </div>
  );
}

/** The child's coloring, wider than what the cutter reads so a small finger sees it. */
function showStroke(
  context: CanvasRenderingContext2D,
  stroke: readonly Place[],
  width: number,
  height: number,
) {
  context.lineWidth = Math.max(14, (brush / cutterSide) * width * 1.6);
  context.strokeStyle = 'rgba(255, 214, 110, 0.75)';
  drawStroke(context, stroke, width, height);
}
