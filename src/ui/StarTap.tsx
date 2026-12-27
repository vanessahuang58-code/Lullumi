export interface StarTapProps {
  /** What is on its way, such as "Opening the book…". */
  readonly text: string;
  /** Shows at once, for a wait that is sure to be long. */
  readonly now?: boolean;
}

/** The game that passes the time while a web page loads: see the .web file. The iPhone app has
    everything on the device, so there it opens too fast to need one. */
export function StarTap(_: StarTapProps) {
  return null;
}
