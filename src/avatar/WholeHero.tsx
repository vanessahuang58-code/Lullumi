import { View } from 'react-native';

import { Whole } from '@/ui/Whole';

import { kidSize } from './art';
import { Hero, Sway } from './Hero';
import type { LookValues } from './look';

/** The kid as picked, never half changed while a new look loads. */
export function WholeHero({ look, still }: { readonly look: LookValues; readonly still: boolean }) {
  const { w, h } = kidSize[look.kid];
  return (
    <View style={{ width: w, height: h }}>
      <Sway still={still}>
        <Whole busy look={look}>
          {(shown) => <Hero look={shown} still={still} sways={false} />}
        </Whole>
      </Sway>
    </View>
  );
}
