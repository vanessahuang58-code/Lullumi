import { Button } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { buttonGlow } from './buttonGlow';
import { SparkLink } from './SparkLink';

/** Opens the library; `soft` beside a stronger button. */
export function LibraryButton({ soft = false }: { readonly soft?: boolean }) {
  if (soft)
    return (
      <SparkLink soft href="/library">
        📚 My library
      </SparkLink>
    );
  return (
    <Link href="/library" asChild>
      <Button tone="accent" size="lg" style={buttonGlow.bright}>
        📚 My library
      </Button>
    </Link>
  );
}
