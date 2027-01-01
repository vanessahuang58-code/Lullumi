/**
 * The gentle goodnight: how a night of stories winds down. Near the night's
 * last story the child is asked if they're tired (and may say no), and the
 * pages, music and storyteller settle little by little as the night goes on.
 */

/** Times a night asks "Are you tired yet?" before its last story ends it anyway. */
export const sleepyAsks = 2;

/**
 * Whether to ask "Are you tired yet?" once `finished` stories are done tonight,
 * out of the `perNight` the grown-up allows: after each of the last stories
 * before the final one, at most `sleepyAsks` times. After the final one the
 * stories go to sleep on their own.
 */
export function asksIfSleepy(finished: number, perNight: number): boolean {
  return finished >= 1 && finished < perNight && finished >= perNight - sleepyAsks;
}

/**
 * Whether a story's last page may go dark when `before` stories were finished
 * tonight. With the gentle goodnight only the night's final story does: after
 * the ones before it the child is still awake, and may be asked if they're tired.
 */
export function endsInTheDark(before: number, perNight: number, gentle: boolean): boolean {
  return !gentle || before + 1 >= perNight;
}

/**
 * How far into tonight's stories the child is, from 0 at the first page of the
 * first story to 1 at the last page of the last: `before` stories were finished
 * before this one, which shows page `page` (from 0) of `pages`.
 */
export function nightDepth({
  before,
  perNight,
  page,
  pages,
}: {
  readonly before: number;
  readonly perNight: number;
  readonly page: number;
  readonly pages: number;
}): number {
  const through = pages <= 1 ? 1 : Math.min(page, pages - 1) / (pages - 1);
  return Math.max(0, Math.min(1, (before + through) / Math.max(1, perNight)));
}

/** The dimming starts a third of the way into the night... */
const dimFrom = 1 / 3;
/** ...and covers the pages this much by the end, before lights off takes over. */
const dimMost = 0.45;

/** How dark a veil lies over the pages this deep into the night, from 0 to `dimMost`. */
export function dimAt(depth: number): number {
  return depth <= dimFrom ? 0 : (dimMost * (depth - dimFrom)) / (1 - dimFrom);
}

/** How much quieter the storyteller is by the night's last page. */
const voiceSettles = 0.2;

/** The storyteller's loudness this deep into the night: a little quieter, the same voice. */
export function voiceAt(depth: number): number {
  return 1 - voiceSettles * depth;
}
