import { Card, Checkbox, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { PrivacyLink } from '@/privacy/PrivacyLink';
import { brand } from '@/theme/palette';

import { paintingPromise, voicePromise } from './promise';

/**
 * What Lullumi promises a family, each with a tap-for-more note. It is the
 * notice a parent agrees to (COPPA): draft wording, which a lawyer reviews
 * before launch. Raise `promiseVersion` in ./promise when it changes.
 */
const promises = [
  {
    icon: '📱',
    text: 'Your child’s name, age and reading stay on this device.',
    more: 'Apart from the short picture descriptions in the next line, we don’t send anything about your child, so removing Lullumi or clearing its data on this device deletes them for good. They don’t move to another phone or tablet yet, even when you log in.',
  },
  {
    icon: '🎨',
    text: paintingPromise.short,
    more: paintingPromise.more,
  },
  {
    icon: '🎙️',
    text: voicePromise.short,
    more: voicePromise.more,
  },
  {
    icon: '🔑',
    text: 'Your account keeps your email and this OK, nothing about your child.',
    more: 'Your password is stored scrambled so nobody can read it, not even us. If you sign in with Google, Google also shares your name and profile picture with us; we don’t use or show them.',
  },
  {
    icon: '🚫',
    text: 'No ads. No selling. No tracking.',
    more: 'We never sell your family’s information, and we never use it to train AI.',
  },
  {
    icon: '✉️',
    text: 'Any updates go only to you.',
    more: 'If we send you reading notes or safety alerts, they go only to the email you give us, and you can turn them off any time.',
  },
  {
    icon: '🗝️',
    text: 'You’re in charge.',
    more: 'Take back this OK any time: log in and delete your account in Settings, and clear Lullumi’s data on this device.',
  },
] as const;

export function PromiseList() {
  return (
    <Stack gap="3">
      {promises.map((p) => (
        <Tooltip.Root key={p.icon}>
          <Tooltip.Trigger>
            <Card padding="4" radius="lg">
              <Inline gap="3" align="center" wrap="nowrap">
                <Text role="body" style={styles.icon} accessible={false}>
                  {p.icon}
                </Text>
                <Text role="body" style={styles.shrink}>
                  {p.text}
                </Text>
                <Text role="body" tone="secondary" accessible={false}>
                  ⓘ
                </Text>
              </Inline>
            </Card>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Text role="bodySm">{p.more}</Text>
          </Tooltip.Content>
        </Tooltip.Root>
      ))}
    </Stack>
  );
}

/** The parent's tick: they are the parent or guardian and agree to the promise, with the full policy to read. */
export function ParentOk({
  checked,
  onChange,
}: {
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <Stack gap="2">
      <Card padding="4" radius="lg" style={[styles.ok, checked && styles.okOn]}>
        <Checkbox checked={checked} onCheckedChange={(c) => onChange(c === true)}>
          <Text role="body" style={styles.shrink}>
            I’m my child’s parent or legal guardian, and I agree to Lullumi’s privacy promise.
          </Text>
        </Checkbox>
      </Card>
      <PrivacyLink />
    </Stack>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 28, lineHeight: 34 },
  shrink: { flexShrink: 1, flexGrow: 1 },
  ok: { borderWidth: 2, borderColor: 'transparent' },
  okOn: { borderColor: brand.honey },
});
