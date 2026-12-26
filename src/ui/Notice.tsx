import { Stack, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { Glass } from './Glass';
import { GlowHeading } from './GlowHeading';
import { SkyPage } from './Page';

interface NoticeProps {
  readonly heading: string;
  readonly text: string;
  readonly children: ReactNode;
}

/** A page that says why there's nothing to show right now, and what to do instead. */
export function Notice(props: NoticeProps) {
  return (
    <SkyPage>
      <NoticeCard level="1" {...props} />
    </SkyPage>
  );
}

/** The same, as one part of a page. */
export function NoticeCard({
  level,
  heading,
  text,
  children,
}: NoticeProps & { readonly level: '1' | '2' }) {
  return (
    <Glass>
      <Stack gap="4" align="center">
        <GlowHeading level={level} size={level === '1' ? 'lg' : 'md'}>
          {heading}
        </GlowHeading>
        <Text role="body" tone="secondary">
          {text}
        </Text>
        {children}
      </Stack>
    </Glass>
  );
}
