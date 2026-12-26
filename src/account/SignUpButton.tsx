import { Button } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';

import { accounts } from './accounts';
import { useSignedIn } from './useSignedIn';

/** Asks a family to sign up; off while accounts are closed, gone once it has one. */
export function SignUpButton({
  href = '/welcome',
  onPress,
}: {
  /** Setup, unless the family is in the middle of something it should come back to. */
  readonly href?: Href;
  /** Runs as the sign-up page opens, for a pop-up to close itself. */
  readonly onPress?: () => void;
}) {
  const signedIn = useSignedIn();
  if (signedIn) return null;
  if (accounts.signUpPage === null) {
    return (
      <Button tone="accent" size="lg" disabled>
        Sign up or log in (coming soon)
      </Button>
    );
  }
  return (
    <Link href={href} onPress={onPress} asChild>
      <Button tone="accent" size="lg">
        Sign up free
      </Button>
    </Link>
  );
}
