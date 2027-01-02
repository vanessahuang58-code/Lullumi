import { View } from 'react-native';

import { Whole } from '@/ui/Whole';

import { kidSize } from './art';
import { Hero, Sway } from './Hero';
import type { LookValues } from './look';
import type { PoseName } from './poses';

/** The kid as picked, never half changed while a new look loads, and standing until a pose has. */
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
        <Whole<{ look: LookValues; pose?: PoseName }>
          look={{ look, ...(pose && { pose }) }}
          meanwhile={pose && { look }}
        >
          {(shown) => <Hero {...shown} still={still} sways={false} />}
        </Whole>
      </Sway>
    </View>
  );
}
