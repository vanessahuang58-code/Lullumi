import { Button } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';

import { accounts } from './accounts';
import { useSignedIn } from './useSignedIn';

/** Asks a family to sign up; off while accounts are closed, gone once it has one. */
export function SignUpButton({
  href = '/welcome',
}: {
  /** Setup, unless the family is in the middle of something it should come back to. */
  readonly href?: Href;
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
    <Link href={href} asChild>
      <Button tone="accent" size="lg">
        Sign up free
      </Button>
    </Link>
  );
}
