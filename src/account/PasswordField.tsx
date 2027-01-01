import { Input, Stack, Text } from '@reactive/silk-native';

/** A labeled box for a password, which password managers fill in or save. */
export function PasswordField({
  id,
  label,
  value,
  onChange,
  onSubmit,
  isNew = false,
}: {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly onChange: (password: string) => void;
  readonly onSubmit?: () => void;
  /** One being made up now, not the one the account has. */
  readonly isNew?: boolean;
}) {
  return (
    <Stack gap="2">
      <Text role="label" nativeID={id}>
        {label}
      </Text>
      <Input
        size="lg"
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        placeholder="Password"
        accessibilityLabelledBy={id}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete={isNew ? 'new-password' : 'current-password'}
        textContentType={isNew ? 'newPassword' : 'password'}
        nativeID={`${id}-box`}
      />
    </Stack>
  );
}
