import { Inline, Text, Tooltip } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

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

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  tip: { maxWidth: 280 },
  trigger: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
