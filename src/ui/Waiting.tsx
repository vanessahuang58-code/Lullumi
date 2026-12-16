import { Spinner } from '@reactive/silk-native';
import { View } from 'react-native';

/** A spinner while a page reads its address or saved data; the layout check waits for it to go. */
export function Waiting() {
  return (
    <View testID="waiting">
      <Spinner size="lg" />
    </View>
  );
}
