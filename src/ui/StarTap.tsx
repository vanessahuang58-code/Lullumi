export interface StarTapProps {
  /** What is on its way, such as "Opening the book…". */
  readonly text: string;
  /** Night mode gets no game, only one of our friends, and who they are. Left out until the app knows. */
  readonly night?: boolean;
}

/** The game that passes the time while a web page loads: see the .web file. The iPhone app has
    everything on the device, so there it opens too fast to need one. */
export function StarTap(_: StarTapProps) {
  return null;
}
