import { Button } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { accounts } from './accounts';

/** Opens the sign-up page; off until there is one. */
export function SignUpButton() {
  if (accounts.signUpPage === null) {
    return (
      <Button tone="accent" size="lg" disabled>
        Sign up or log in (coming soon)
      </Button>
    );
  }
  return (
    <Link href={accounts.signUpPage} asChild>
      <Button tone="accent" size="lg">
        Sign up or log in
      </Button>
    </Link>
  );
}
