import { Inline, Switch, Text, Tooltip } from '@reactive/silk-native';
import { Pressable, StyleSheet } from 'react-native';

/** An ⓘ that explains the setting beside it on hover or tap. */
export function InfoTip({
  label,
  children,
}: {
  readonly label: string;
  readonly children: string;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        accessible
        accessibilityRole="button"
        accessibilityLabel={label}
        style={styles.trigger}
      >
        <Text role="body" tone="secondary">
          ⓘ
        </Text>
      </Tooltip.Trigger>
      <Tooltip.Content>
        <Text role="bodySm" style={styles.tip}>
          {children}
        </Text>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

/** A setting's name, with an ⓘ when it has an explanation. */
export function SettingLabel({
  label,
  about,
  nativeID,
}: {
  readonly label: string;
  readonly about?: string;
  readonly nativeID?: string;
}) {
  return (
    <Inline gap="2" align="center" wrap="nowrap" style={styles.shrink}>
      <Text role="label" nativeID={nativeID} style={styles.shrink}>
        {label}
      </Text>
      {about ? <InfoTip label={`About: ${label}`}>{about}</InfoTip> : null}
    </Inline>
  );
}

/** A grown-up setting that is on or off, with an optional explanation. */
export function SettingSwitch({
  label,
  about,
  checked,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly about?: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <Inline justify="between" align="center" gap="3" wrap="nowrap">
      {/* A finger can tap the words too; keyboards and screen readers use the switch itself. */}
      <Pressable
        accessible={false}
        focusable={false}
        disabled={disabled}
        onPress={() => onChange(!checked)}
        style={styles.words}
      >
        <SettingLabel label={label} about={about} />
      </Pressable>
      <Switch
        checked={checked}
        disabled={disabled}
        accessibilityLabel={label}
        onCheckedChange={onChange}
      />
    </Inline>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  tip: { maxWidth: 280 },
  words: { flexGrow: 1, flexShrink: 1, minHeight: 44, justifyContent: 'center' },
  trigger: {
    borderRadius: 999,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
