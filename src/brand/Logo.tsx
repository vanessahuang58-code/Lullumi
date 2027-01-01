import { Image } from '@/ui/Image';

import logo from '@/assets/brand/logo.png';

/** Lullumi's logo: one face over a book, half sunny fox and half moonlit wolf, on a rounded tile. */
export function Logo({ size }: { readonly size: number }) {
  return (
    <Image
      source={logo}
      style={{ width: size, height: size }}
      accessibilityLabel="Lullumi logo"
      accessibilityRole="image"
    />
  );
}
