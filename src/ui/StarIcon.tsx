import star from '@/assets/stickers/star.webp';

import { Image } from './Image';

/** The gold star children win, painted so it looks the same on every device. */
export function StarIcon({ size = 26 }: { readonly size?: number }) {
  return <Image source={star} style={{ width: size, height: size }} accessible={false} />;
}
