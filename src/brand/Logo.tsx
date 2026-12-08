import { Image } from 'expo-image';

import logo from '@/assets/brand/logo.svg';

/** Lullumi's mark: a crescent moon cradling a star, on its night-sky tile. */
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
