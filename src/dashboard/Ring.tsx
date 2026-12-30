import { Image } from '@/ui/Image';

/** Half of the gold ring round a planet `size` wide: the far half goes behind it, the near half in front. */
export function Ring({ source, size }: { readonly source: number; readonly size: number }) {
  const width = size * 1.42;
  return (
    <Image
      source={source}
      accessible={false}
      style={{
        position: 'absolute',
        width,
        height: width * 0.46,
        left: (size - width) / 2,
        top: size * 0.3,
        transform: [{ rotate: '-15deg' }],
      }}
    />
  );
}
