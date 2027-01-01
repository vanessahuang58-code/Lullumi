import { Platform } from 'react-native';

import { Group, OpenRow, Row } from './controls';

const steps = [
  ['iPhone or iPad', 'In Safari, tap Share, then “Add to Home Screen”.'],
  ['Android', 'In Chrome, tap ⋮, then “Add to Home screen”.'],
] as const;

/** Shows a grown-up how to keep Lullumi, and what is saved in it, on the home screen. Website only. */
export function HomeScreenTip() {
  if (Platform.OS !== 'web') return null;
  return (
    <Group title="This device">
      <OpenRow
        label="Keep Lullumi on your home screen"
        help="A browser can clear what it saves. Best done early: Lullumi starts fresh there."
        value="How"
      >
        {steps.map(([device, how]) => (
          <Row key={device} label={device} help={how} />
        ))}
      </OpenRow>
    </Group>
  );
}
