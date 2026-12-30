import { useWindowDimensions } from 'react-native';

import { themes } from '@/theme/themes';
import { wordToRead } from '@/theme/palette';

const { size: full, lineHeight } = themes.light.semantic.typography.headingXl;

/** What a card, its frame and a button beside the word take from the screen's width. */
const around = 130;

/** How wide a bold letter is on average, in font sizes, with some to spare. */
const letterWidth = 0.6;

/** The look of one big word to read, smaller where a long word would run off a phone. */
export function useWordToRead(word: string) {
  const { width } = useWindowDimensions();
  const fontSize = Math.max(18, Math.min(full, (width - around) / (word.length * letterWidth)));
  return { ...wordToRead, fontSize, lineHeight: fontSize * lineHeight };
}
