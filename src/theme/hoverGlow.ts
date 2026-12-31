import { pointedGlow } from './palette';

/** Everything that can be clicked, whichever way it is built. Pressables without a role take focus. */
export const clickable =
  ':is(a[href],button,input,textarea,select,summary,' +
  '[role=button],[role=link],[role=radio],[role=switch],[role=slider],[role=checkbox],[role=tab],' +
  '[role=menuitem],[role=option],[tabindex="0"])';

/**
 * The innermost clickable thing under the mouse. Not what can't be used now,
 * nor what already lights itself up. `src/ui/glowMarks.ts` has the marks.
 */
const pointed =
  `${clickable}:not(:disabled,[aria-disabled=true],[data-own-glow] *)` +
  `:hover:not(:has(${clickable}:hover))`;

/**
 * An unseen button laid over a painting, such as the hair of the child being dressed up. It is lit
 * in a ring: light over the middle would change the colors the child is picking.
 */
const unseen = `${pointed}:is(button,[role=button]):empty`;

/** A box with only words in it: it may have no edge or color of its own for the light to follow. */
const plainBox = `${pointed}:not(:empty,:has(img),span,[dir],input,textarea,select)::after`;

/** Three lights: a bright edge, then two softer ones that still show round thin words. */
const light = ({ near, far }: { readonly near: string; readonly far: string }) =>
  `{filter:drop-shadow(0 0 2px ${near}) drop-shadow(0 0 6px ${far}) drop-shadow(0 0 14px ${far});}`;

const colors = (root: string, tones: (typeof pointedGlow)[keyof typeof pointedGlow]) =>
  `${root}${pointed}:not(:has([data-glow-here]))${light(tones)}` +
  `${root}${pointed} [data-glow-here]${light(tones)}` +
  `${root}${unseen}{filter:none;background-image:radial-gradient(closest-side,transparent 50%,${tones.wash} 80%,transparent);}` +
  `${root}${plainBox}{background-color:${tones.wash};box-shadow:inset 0 0 0 1.5px ${tones.near};}`;

/**
 * On the web, whatever can be clicked glows softly and grows a tiny bit while
 * the mouse is on it (Vanessa, 12-29: "in the whole app"), so no screen has to
 * ask for it. The light follows the shape, cut-out pictures too. Bedtime's is
 * dimmer and amber, and nothing grows then; `data-night` comes from `ThemeRoot`.
 */
export const hoverGlowCss =
  `@media (hover:hover){` +
  `${clickable},[data-glow-here]{transition:filter .25s ease-out,scale .25s ease-out;}` +
  `${pointed}:not(input,textarea,select){scale:1.02;}` +
  // Keeps the box's own place on the page when it has one.
  `:where(${pointed}){position:relative;}` +
  // Under the words and any painted face; the glow's filter keeps it above the box's own color.
  `${plainBox}{content:"";position:absolute;z-index:-1;inset:0;border-radius:inherit;pointer-events:none;}` +
  colors('', pointedGlow.day) +
  colors(':root[data-night] ', pointedGlow.night) +
  `:root[data-night] ${pointed}{scale:none;}` +
  `}` +
  `@media (prefers-reduced-motion:reduce){${pointed}{scale:none!important;}}`;

/** Holding a finger on what lights itself up brings no menu, selected words or dragged picture. */
export const holdCss = `[data-own-glow],[data-own-glow] *{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;}`;
