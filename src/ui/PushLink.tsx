import { Link, type Href } from 'expo-router';
import type { ReactElement } from 'react';

import { doubleTaps } from './doubleTap';

const isSecondTap = doubleTaps();

/**
 * A link to another page at the same path, such as from `/learn` to `/learn?book=`. A plain link
 * there changes the page it is on, so back would skip that page; this one leaves it behind.
 */
export function PushLink({
  href,
  children,
}: {
  readonly href: Href;
  readonly children: ReactElement;
}) {
  return (
    <Link
      href={href}
      push
      asChild
      onPress={(event) => {
        // Every tap would add a step, and back would seem to do nothing.
        if (isSecondTap()) event.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}
