import { Image } from 'expo-image';

export interface SheetPartProps {
  readonly source: number;
  /** The whole sheet's size, as drawn. */
  readonly sheet: readonly [number, number];
  /** The part's top-left corner in the sheet, as drawn. */
  readonly from: readonly [number, number];
  readonly size: readonly [number, number];
  /** Paints every visible pixel this one colour, keeping its see-through edges. */
  readonly tint?: string;
}

/** One part of a sprite sheet. Its box hides the rest of the sheet. */
export function SheetPart({ source, sheet, from, tint }: SheetPartProps) {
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
