/** A title and the words under it, for the voice: a title with no end mark gets a full stop. */
export const withTitle = (title: string, text: string) =>
  `${title}${/[.!?]$/.test(title) ? '' : '.'} ${text}`;
