import { Button, Dialog, SilkProvider, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import boy from '@/assets/account/boy.webp';
import girl from '@/assets/account/girl.webp';
import { themes } from '@/theme/themes';

import { AccountPerks } from './AccountPerks';
import { accounts } from './accounts';
import { SignUpButton } from './SignUpButton';

/** Shows a grown-up what a free account adds, with the way to sign up once there is one. */
export function AccountDialog({
  title,
  open,
  onClose,
}: {
  readonly title: string;
  readonly open: boolean;
  readonly onClose: () => void;
}) {
  // Never open on the first render, so reading the window's size is safe.
  const { width, height } = useWindowDimensions();
  const wide = width >= 720;
  return (
    <SilkProvider theme={themes.light}>
      <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
        <Dialog.Content
          testID="account-dialog"
          style={[styles.panel, { width: Math.min(width - 24, 860), maxHeight: height - 24 }]}
        >
          <View style={[styles.body, wide && styles.bodyWide]}>
            <View style={wide ? styles.artWide : styles.art}>
              {[girl, boy].map((kid) => (
                <Image
                  key={kid}
                  source={kid}
                  style={styles.kid}
                  contentFit="cover"
                  contentPosition="center"
                  accessible={false}
                />
              ))}
            </View>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.words}>
              <Text role="bodySm" tone="secondary">
                For grown-ups
              </Text>
              <Dialog.Title size={wide ? 'lg' : 'md'}>{title}</Dialog.Title>
              <Text role="body" style={styles.lead}>
                {accounts.signUpPage === null
                  ? 'Free accounts are coming soon. Here’s what yours will add.'
                  : 'Sign up free for more features, and save your own avatar details!'}
              </Text>
              <AccountPerks />
            </ScrollView>
          </View>
          <View style={styles.foot}>
            <Button variant="ghost" tone="neutral" size="lg" onPress={onClose}>
              Maybe later
            </Button>
            <SignUpButton onPress={onClose} />
          </View>
        </Dialog.Content>
      </Dialog.Root>
    </SilkProvider>
  );
}

const styles = StyleSheet.create({
  panel: { maxWidth: 860, padding: 0, gap: 0, borderRadius: 26, overflow: 'hidden' },
  body: { flexShrink: 1 },
  bodyWide: { flexDirection: 'row' },
  art: { flexDirection: 'row', height: 92 },
  artWide: { width: '42%' },
  kid: { flex: 1 },
  scroll: { flexShrink: 1, flexGrow: 1 },
  words: { padding: 24, paddingBottom: 18 },
  lead: { marginTop: 4, marginBottom: 16 },
  foot: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
});
