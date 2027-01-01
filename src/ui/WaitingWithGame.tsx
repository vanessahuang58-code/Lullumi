import { StyleSheet, View } from 'react-native';

import { useTimeOfDay } from '@/modes/useMode';

import { StarTap } from './StarTap';
import { Waiting } from './Waiting';

/** A wait that can take a while, for a book or the internet: on the web a game lies over the
    spinner, or by night one of our friends. */
export function WaitingWithGame({ text }: { readonly text: string }) {
  const { mode, settings } = useTimeOfDay();
  return (
    <View style={styles.whole}>
      <Waiting text={text} />
      <StarTap text={text} night={settings && mode === 'night'} />
    </View>
  );
}

const styles = StyleSheet.create({ whole: { flex: 1 } });
