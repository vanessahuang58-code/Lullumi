import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useState } from 'react';

import {
  clearSafetyNotes,
  getSafetyLog,
  isUnseen,
  markSafetySeen,
  needsGrownUp,
  unseenNotes,
  type SafetyNote,
  type SafetyPlace,
} from '@/safety/safetyNotes';

import { OpenRow } from './controls';
import { quietOrNew } from './words';

/** How long the second tap that clears the notes may wait. */
const confirmMs = 4000;

const placeLabels: Readonly<Record<SafetyPlace, string>> = {
  idea: 'Story idea',
  name: 'Hero’s name',
};

const aboutNotes =
  'Lumi notes when your child types something worrying, or tries words that aren’t for stories. Notes stay on this device.';

const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });

/** What the story maker noticed, newest first, and what a grown-up can do about it. */
export function SafetyNotes() {
  const ctrl = useController();
  const log = useSuspense(getSafetyLog);
  const unseen = unseenNotes(log).length;
  const anyWorry = log.notes.some((note) => note.kind === 'worry');
  // Clearing can't be undone, so it asks for a second tap within a few seconds.
  const [clearing, setClearing] = useState(false);
  useEffect(() => {
    if (!clearing) return;
    const timer = setTimeout(() => setClearing(false), confirmMs);
    return () => clearTimeout(timer);
  }, [clearing]);

  function clear() {
    if (clearing) {
      setClearing(false);
      void ctrl.fetch(clearSafetyNotes);
    } else {
      setClearing(true);
    }
  }

  return (
    <OpenRow
      label="Safety notes"
      help="We tell you if something your child types worries us."
      value={quietOrNew(log)}
      // A worry keeps the help numbers in sight until the notes are cleared.
      startOpen={unseen > 0 || anyWorry}
    >
      <Text role="body" tone="secondary">
        {aboutNotes}
      </Text>

      {needsGrownUp(log) ? (
        <Text role="body" testID="needs-look">
          💛 Some new notes may need your attention.
        </Text>
      ) : null}

      {anyWorry ? (
        <Card padding="4" radius="lg" testID="help">
          <Text role="body">
            Worried about your child? In the US, Childhelp (call or text 1-800-422-4453) and the 988
            Lifeline (call or text 988) can help, any time. If someone is in danger right now, call
            911.
          </Text>
        </Card>
      ) : null}

      {log.notes.map((note, i) => (
        <NoteCard key={`${note.at}-${i}`} note={note} isNew={isUnseen(note, log)} />
      ))}

      <Inline gap="3" wrap="wrap">
        <Button
          tone="accent"
          disabled={unseen === 0}
          onPress={() => void ctrl.fetch(markSafetySeen)}
        >
          ✓ Mark as seen
        </Button>
        <Button
          tone={clearing ? 'danger' : 'neutral'}
          variant="soft"
          disabled={log.notes.length === 0}
          onPress={clear}
        >
          {clearing ? 'Tap again to clear all' : 'Clear notes'}
        </Button>
      </Inline>
    </OpenRow>
  );
}

function NoteCard({ note, isNew }: { readonly note: SafetyNote; readonly isNew: boolean }) {
  const title =
    note.kind === 'worry'
      ? '💛 Something that may need a grown-up'
      : `🚫 Tried: ${note.words.join(', ')}`;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="1">
        <Heading level="3" size="sm">
          {isNew ? `${title} · new` : title}
        </Heading>
        <Text role="body">“{note.said}”</Text>
        <Text role="bodySm" tone="secondary">
          {placeLabels[note.place]} · {when.format(note.at)}
        </Text>
      </Stack>
    </Card>
  );
}
