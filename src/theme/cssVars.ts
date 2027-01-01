import type { Theme } from '@reactive/silk-core';

type Tree = { readonly [key: string]: string | Tree };

const COLOR = /^(#|rgb|hsl|oklch|oklab|color\()/i;

function varName(prefix: string, path: readonly string[]): string {
  return `--${prefix}-${path.join('-')}`;
}

function walk(
  light: Tree,
  dark: Tree,
  prefix: string,
  path: readonly string[],
  out: { light: string[]; dark: string[] },
): Tree {
  const result: Record<string, string | Tree> = {};
  for (const [key, value] of Object.entries(light)) {
    const other = dark[key];
    const at = [...path, key];
    if (typeof value === 'string') {
      if (typeof other !== 'string' || !COLOR.test(value) || value === other) {
        result[key] = value;
        continue;
      }
      const name = varName(prefix, at);
      out.light.push(`${name}:${value};`);
      out.dark.push(`${name}:${other};`);
      result[key] = `var(${name})`;
    } else if (typeof other === 'object') {
      result[key] = walk(value, other, prefix, at, out);
    } else {
      result[key] = value;
    }
  }
  return result;
}

/**
 * One theme for both schemes on the web: each color that differs between
 * `light` and `dark` becomes a CSS variable, and `css` sets those variables
 * from `prefers-color-scheme`. The pre-rendered page then follows the
 * reader's scheme without reading it during render. While the page's root has
 * `darkClass`, it is dark whatever the reader's scheme.
 */
export function cssVariableTheme(
  light: Theme,
  dark: Theme,
  prefix: string,
  darkClass: string,
): { readonly theme: Theme; readonly css: string } {
  const out = { light: [] as string[], dark: [] as string[] };
  const palette = walk(
    light.palette as unknown as Tree,
    dark.palette as unknown as Tree,
    prefix,
    ['palette'],
    out,
  ) as unknown as Theme['palette'];
  const color = walk(
    light.semantic.color as unknown as Tree,
    dark.semantic.color as unknown as Tree,
    prefix,
    ['color'],
    out,
  ) as unknown as Theme['semantic']['color'];
  const css =
    `:root{color-scheme:light dark;${out.light.join('')}}` +
    `@media (prefers-color-scheme: dark){:root{${out.dark.join('')}}}` +
    `:root.${darkClass}{${out.dark.join('')}}`;
  return {
    theme: { ...light, palette, semantic: { ...light.semantic, color } },
    css,
  };
}
