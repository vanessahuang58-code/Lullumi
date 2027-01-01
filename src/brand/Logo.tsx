import { Image } from '@/ui/Image';

import logo from '@/assets/brand/logo.png';

/** Lullumi's logo: the purple star pup reading on the moon, on a rounded tile. */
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
