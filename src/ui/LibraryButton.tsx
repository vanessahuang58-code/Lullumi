import { Button } from '@reactive/silk-native';
import { Link } from 'expo-router';

/** Opens the library; `soft` beside a stronger button. */
export function LibraryButton({ soft = false }: { readonly soft?: boolean }) {
  return (
    <Link href="/library" asChild>
      <Button tone="accent" variant={soft ? 'soft' : 'solid'} size="lg">
        📚 My library
      </Button>
    </Link>
  );
}
