/** The web's mouse arrow: Lullumi's golden one, drawn by `scripts/brand.mjs`. */
export function cursorCss(base: string): string {
  const rule = (name: string, fallback: string) => {
    const file = (scale: number) => `url(${base}/cursors/${name}@${scale}x.png)`;
    // The first is for browsers without image-set in cursors; 3 3 is the arrow's tip.
    return (
      `cursor:${file(1)} 3 3,${fallback}!important;` +
      `cursor:image-set(${file(1)} 1x,${file(2)} 2x) 3 3,${fallback}!important;`
    );
  };
  // Boxes to type in keep the text cursor, which shows where the words will go.
  const press = ':is(a,button,[role=button],[role=link],[role=radio],[role=switch],[role=slider])';
  return (
    `:root,:root *:not(input,textarea){${rule('arrow', 'auto')}}` +
    `:root ${press}:not([aria-disabled=true]),:root ${press}:not([aria-disabled=true]) *{${rule('arrow-press', 'pointer')}}`
  );
}
