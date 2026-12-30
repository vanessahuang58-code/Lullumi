import { useSuspense } from '@data-client/react';
import { SilkProvider } from '@reactive/silk-native';
import { Redirect, Stack as Screen } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { accountsReady, getAccount, type Account } from '@/account/session';
import type { TimeOfDay } from '@/modes/time';
import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Loaded } from '@/ui/Loaded';

import { Sky } from './Sky';

/** A page under the dashboard's sky, only for a signed-in family: `children` gets their account. */
export function FamilyPage({
  title,
  path,
  sky,
  children,
}: {
  readonly title: string;
  /** Where to come back to after signing up. */
  readonly path: string;
  readonly sky: TimeOfDay;
  readonly children: (account: Account) => ReactNode;
}) {
  return (
    <SilkProvider theme={sky === 'day' ? themes.light : themes.dark}>
      <Screen.Screen options={{ title }} />
      <View style={styles.page}>
        <Sky at={sky} />
        <Loaded>
          <Gate path={path}>{children}</Gate>
        </Loaded>
      </View>
    </SilkProvider>
  );
}

function Gate({
  path,
  children,
}: {
  readonly path: string;
  readonly children: (account: Account) => ReactNode;
}) {
  const account = useSuspense(getAccount);
  if (accountsReady && !account.signedIn) return <Redirect href="/" />;
  if (accountsReady && !account.consented)
    return <Redirect href={{ pathname: '/signup', params: { next: path } }} />;
  return children(account);
}

const styles = StyleSheet.create({
  page: { flex: 1, overflow: 'hidden', backgroundColor: brand.night },
});
