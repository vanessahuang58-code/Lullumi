import { Link, type Href } from 'expo-router';
import type { ReactElement } from 'react';

import { PushLink } from '@/ui/PushLink';

import type { Story } from './catalog';

/** Opens a book to read, or `href`, its page on the shelf's own path (`/learn`). */
export function BookLink({
  story,
  href,
  children,
}: {
  readonly story: Story;
  readonly href?: Href | undefined;
  readonly children: ReactElement;
}) {
  if (href) return <PushLink href={href}>{children}</PushLink>;
  return (
    <Link href={{ pathname: '/read', params: { book: story.id } }} asChild>
      {children}
    </Link>
  );
}
