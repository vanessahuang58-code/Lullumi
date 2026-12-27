import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';

import type { SayOptions } from '@/reading/speech';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { echoGlow, RepeatAfterMe, type EchoPhase } from './RepeatAfterMe';

const mockSay = jest.fn<(text: string, options?: SayOptions) => () => void>();
jest.mock('@/reading/speech', () => ({
  say: (text: string, options?: SayOptions) => mockSay(text, options),
}));
const mockRecorded = jest.fn<(texts: readonly string[]) => boolean>();
jest.mock('@/reading/useStoryteller', () => ({
  useRecordings: () => undefined,
  useRecorded: (texts: readonly string[]) => mockRecorded(texts),
}));
jest.mock('expo-router', () => ({ useFocusEffect: () => undefined }));

const text = 'Tansy runs down the lane. Peek!';
const onSaid = jest.fn();

function Page({ asked }: { readonly asked: boolean }) {
  const [phase, setPhase] = useState<EchoPhase>();
  const [how, setHow] = useState({
    echoSize: 'few' as 'few' | 'one',
    echoWait: 'normal' as 'normal' | 'longer',
    echoAsked: asked,
  });
  const glow = echoGlow(phase, text, how.echoSize);
  return (
    <>
      <RepeatAfterMe
        text={text}
        settings={how}
        phase={phase}
        onPhase={setPhase}
        onSettings={(more) => setHow({ ...how, ...more })}
        onSaid={onSaid}
      />
      <output>{glow ? `${glow.from}-${glow.to}${glow.turn ? ' turn' : ''}` : 'dark'}</output>
    </>
  );
}

const open = async (asked: boolean, recorded = true) => {
  mockRecorded.mockReturnValue(recorded);
  render(
    <ThemeRoot>
      <Page asked={asked} />
    </ThemeRoot>,
  );
  await act(async () => {});
};

const lastWords = () => mockSay.mock.calls.at(-1)![0];
const finishWords = async (how: 'said' | 'cut' = 'said') =>
  act(async () => mockSay.mock.calls.at(-1)![1]!.onDone!(how));
const press = async (name: RegExp) =>
  act(async () => void fireEvent.click(screen.getByRole('button', { name })));

describe('RepeatAfterMe', () => {
  beforeEach(() => {
    // A tap wakes the page's audio up, which jsdom can't play.
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    mockSay.mockReset().mockReturnValue(() => undefined);
    onSaid.mockReset();
  });

  it('is not offered on a page whose bits were not recorded', async () => {
    await open(true, false);
    expect(screen.queryByRole('button', { name: /Repeat after me/ })).toBeNull();
  });

  it('reads a bit, gives the child a turn, and ends by asking if it was said', async () => {
    await open(true);
    await press(/Repeat after me/);
    expect(lastWords()).toBe('Tansy runs down the lane.');
    expect(screen.getByRole('status').textContent).toBe('0-5');
    await finishWords();
    expect(screen.getByRole('status').textContent).toBe('0-5 turn');
    await press(/I said it/);
    expect(lastWords()).toBe('Peek!');
    await finishWords();
    await press(/I said it/);
    expect(onSaid).not.toHaveBeenCalled();
    await press(/We said it/);
    expect(onSaid).toHaveBeenCalledTimes(1);
  });

  it('asks how to read the first time only', async () => {
    await open(false);
    await press(/Repeat after me/);
    await act(async () => void fireEvent.click(screen.getByText('One word')));
    await press(/Let’s read/);
    await finishWords();
    expect(lastWords()).toBe('Tansy');
    await press(/Stop repeating/);
    await press(/Repeat after me/);
    expect(screen.queryByText('How should we read?')).toBeNull();
    expect(lastWords()).toBe('Tansy');
  });

  it('ends when another voice cuts in', async () => {
    await open(true);
    await press(/Repeat after me/);
    await finishWords('cut');
    expect(screen.getByRole('button', { name: /Repeat after me/ })).toBeTruthy();
  });
});
