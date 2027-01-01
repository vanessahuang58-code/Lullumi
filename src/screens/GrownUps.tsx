import { Stack } from '@reactive/silk-native';
import { Stack as Screen, useFocusEffect } from 'expo-router';
import { Suspense, useCallback, useState } from 'react';

import { GrownUpGate } from '@/grownUpPin/GrownUpGate';
import { ParentControls } from '@/parents/ParentControls';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

const opening = 'Opening the settings…';

/**
 * Parent controls: what suits the child, bedtime, and safety and the parent's
 * account, behind the grown-up PIN.
 */
export function GrownUps() {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  // Another page leaves this one waiting underneath, and a child's back arrow leads here again.
  useFocusEffect(useCallback(() => () => setOpen(false), []));
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Parent controls' }} />
      {open ? (
        <Suspense fallback={<Waiting text={opening} />}>
          <ParentControls />
        </Suspense>
      ) : (
        <Glass>
          <Stack gap="5">
            <PageTitle>Parent controls</PageTitle>
            {/* The PIN is saved on the device, so it waits for the page to run. */}
            {hydrated ? <GrownUpGate onPass={() => setOpen(true)} /> : <Waiting text={opening} />}
          </Stack>
        </Glass>
      )}
    </SkyPage>
  );
}
