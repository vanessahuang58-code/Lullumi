import type { ComponentRef } from 'react';
import type { View } from 'react-native';

/**
 * A ref for the pager's frame. Only a browser scrolls that frame on its own (see
 * `keepUnscrolled.web.ts`); a native frame never scrolls, so there is nothing to undo.
 */
export function keepUnscrolled(_frame: ComponentRef<typeof View> | null): (() => void) | undefined {
  return undefined;
}
