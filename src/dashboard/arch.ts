/** A point on the page, in pixels. */
export interface Place {
  readonly x: number;
  readonly y: number;
}

/** Where everything on the dashboard stands, for the window's size. */
export interface Scene {
  readonly planet: { readonly size: number; readonly top: number };
  /** The arch the places float along; none on a phone, where they stand in two columns. */
  readonly arch: Place & { readonly across: number; readonly up: number };
  readonly spots: readonly Place[];
  /** How wide each floating place is. */
  readonly place: number;
  /** Where the child's feet are, and how tall the child is. */
  readonly feet: Place;
  readonly child: number;
}

/** Phones and small tablets have no room for the meter and the goals between the corners' buttons. */
export const meterOverCorners = (width: number) => width < 1000;

/** How far down the lowest places stand, where the child's head leaves them room. */
const lowest = 0.495;

/** A tall window's places, from the lowest on the left, over the top, to the lowest on the right. */
const columns = [
  [0.21, lowest],
  [0.23, 0.315],
  [0.5, 0.17],
  [0.77, 0.315],
  [0.79, lowest],
] as const;

/** The child on a planet with the places in an arch over them, the way Vanessa picked it (12-28). */
export function sceneFor(width: number, height: number): Scene {
  const middle = width / 2;
  /** The lowest the child can stand without the meter covering their feet. */
  const clear = height - (meterOverCorners(width) ? 136 : 78);
  if (height > width) {
    const ground = Math.min(height * 0.838, clear);
    const place = Math.min(width * 0.49, height * 0.225);
    const child = Math.min(height * 0.3, width * 0.72);
    return {
      planet: { size: Math.max(width * 2.1, height * 0.8), top: ground - height * 0.048 },
      arch: { x: middle, y: height * 0.55, across: width * 0.37, up: height * 0.35 },
      spots: columns.map(([x, y]) => ({ x: x * width, y: Math.min(y * height, ground - child) })),
      place,
      feet: { x: middle, y: ground },
      child,
    };
  }
  const across = Math.min(width * 0.395, height * 0.92);
  const up = height * 0.5;
  const y = height * 0.71;
  const ground = Math.min(height * 0.86, clear);
  return {
    planet: { size: Math.max(width * 1.35, height * 1.9), top: ground - height * 0.06 },
    arch: { x: middle, y, across, up },
    spots: Array.from({ length: columns.length }, (_, i) => {
      const turn = Math.PI * (1.02 + (i / (columns.length - 1)) * 0.96);
      return { x: middle + Math.cos(turn) * across, y: y + Math.sin(turn) * up };
    }),
    place: Math.min(across * 0.55, height * 0.39),
    feet: { x: middle, y: ground },
    child: height * 0.46,
  };
}
