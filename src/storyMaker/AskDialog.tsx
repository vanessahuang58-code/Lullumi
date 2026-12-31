import { Button, Dialog, Inline, Stack } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { ReadToMe } from '@/ui/ReadToMe';

/** One short question over the page, with a speaker that reads it, a yes and a no. */
export function AskDialog({
  open,
  question,
  yes,
  no,
  onYes,
  onNo,
  children,
  testID,
}: {
  readonly open: boolean;
  readonly question: string;
  readonly yes: string;
  readonly no: string;
  readonly onYes: () => void;
  /** Also for closing it any other way. */
  readonly onNo: () => void;
  /** Between the question and its answers. */
  readonly children?: ReactNode;
  readonly testID: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onNo()}>
      <Dialog.Content testID={testID}>
        <Stack gap="5">
          <Inline gap="3" align="center" wrap="nowrap">
            <ReadToMe size="small" text={question} />
            <Dialog.Title size="md" style={{ flexShrink: 1 }}>
              {question}
            </Dialog.Title>
          </Inline>
          {children}
          <Inline gap="3" justify="center" wrap="wrap">
            <Button tone="accent" size="lg" onPress={onYes}>
              {yes}
            </Button>
            <Button tone="neutral" variant="ghost" size="lg" onPress={onNo}>
              {no}
            </Button>
          </Inline>
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}
