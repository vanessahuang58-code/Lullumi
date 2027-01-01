import { View } from 'react-native';

import { Whole } from '@/ui/Whole';

import { kidSize } from './art';
import { Hero, Sway } from './Hero';
import type { LookValues } from './look';
import type { PoseName } from './poses';

/** The kid as picked, never half changed while a new look loads. */
export function WholeHero({
  look,
  still,
  pose,
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly pose?: PoseName;
}) {
  const { w, h } = kidSize[look.kid];
  return (
    <View style={{ width: w, height: h }}>
      <Sway still={still}>
        <Whole look={look}>
          {(shown) => <Hero look={shown} still={still} sways={false} {...(pose && { pose })} />}
        </Whole>
      </Sway>
    </View>
  );
}
