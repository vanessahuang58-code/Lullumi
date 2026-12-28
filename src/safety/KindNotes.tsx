import { Text } from '@reactive/silk-native';

/** What Lumi tells a child whose words may mean they are hurt, scared or sad. */
export const tellAGrownUp =
  'That sounds really important. If someone is hurting you, or you feel sad or scared, please tell a grown-up you trust, like a teacher, a parent or another grown-up who keeps you safe. You are not in trouble.';

export const tuckedAway = 'Lumi tucked away a word that isn’t for stories.';

/** Lumi's gentle word when a word that isn't for stories vanishes from a text box. */
export function TuckedAway({
  text = tuckedAway,
}: {
  /** The words, in the screen's language. */
  readonly text?: string;
}) {
  return (
    <Text role="bodySm" tone="secondary" testID="tucked-away">
      🦊 {text}
    </Text>
  );
}
