import { Image } from 'expo-image';

export interface SheetPart {
  readonly source: number;
  /** The whole sheet's size, as drawn. */
  readonly sheet: readonly [number, number];
  /** The part's top-left corner in the sheet, as drawn. */
  readonly from: readonly [number, number];
  readonly size: readonly [number, number];
}

/** One part of a sheet with every visible pixel in one colour. Its box hides the rest of the sheet. */
export function TintedPart({ source, sheet, from, tint }: SheetPart & { readonly tint: string }) {
  return (
    <Image
      source={source}
      tintColor={tint}
      contentFit="fill"
      accessible={false}
      style={{
        position: 'absolute',
        left: -from[0],
        top: -from[1],
        width: sheet[0],
        height: sheet[1],
      }}
    />
  );
}
