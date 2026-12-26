import { Stack, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { Glass } from './Glass';
import { GlowHeading } from './GlowHeading';
import { SkyPage } from './Page';
import { ReadToMe } from './ReadToMe';

interface NoticeProps {
  readonly heading: string;
  readonly text: string;
  /** Has a speaker that reads it, on pages children use. */
  readonly spoken?: boolean;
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
  spoken = false,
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
        {spoken ? <ReadToMe size="small" text={`${heading}. ${text}`} /> : null}
        {children}
      </Stack>
    </Glass>
  );
}
