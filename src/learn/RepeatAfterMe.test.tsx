import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useEffect, useState } from 'react';

import { bitsToSay } from '@/reading/echo';
import type { Deafness, Hearing, ListenHandlers } from '@/reading/listen';
import type { SayOptions } from '@/reading/speech';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { glowingBit, RepeatAfterMe, type EchoPhase } from './RepeatAfterMe';

const mockSay = jest.fn<(text: string, options?: SayOptions) => () => void>();
jest.mock('@/reading/speech', () => ({
  say: (text: string, options?: SayOptions) => mockSay(text, options),
}));
const mockListen = jest.fn<(handlers: ListenHandlers) => void>();
const mockCancel = jest.fn();
jest.mock('@/reading/listen', () => ({
  listen: (handlers: ListenHandlers) => {
    mockListen(handlers);
    return { stop: () => undefined, cancel: mockCancel };
  },
}));
jest.mock('expo-router', () => ({ useFocusEffect: () => undefined }));

const text = 'Tansy runs down the lane. Peek!';
const bits = bitsToSay(text, new Set());
const onSaid = jest.fn();
const wake = jest.fn(async () => {});
let setEars: (hearing: Hearing | Deafness) => void;

function Page({
  first,
  ears,
  story,
}: {
  readonly first: EchoPhase;
  readonly ears: Hearing | Deafness;
  readonly story?: string;
}) {
  const [phase, setPhase] = useState(first);
  const [hearing, setHearing] = useState<Hearing | Deafness | undefined>(ears);
  useEffect(() => {
    setEars = setHearing;
  }, []);
  const glow = glowingBit(phase, bits);
  return (
    <>
      <RepeatAfterMe
        intro="Listen first."
        story={story}
        bits={bits}
        wait="normal"
        ears={{ hearing, lose: setHearing, wake }}
        phase={phase}
        onPhase={setPhase}
        onSaid={onSaid}
      />
      <output>{glow ? `${glow.from}-${glow.to} ${phase.at}` : 'dark'}</output>
    </>
  );
}

const open = async (
  ears: Hearing | Deafness = 'unavailable',
  at: 'intro' | 'listen' = 'listen',
  story?: string,
) => {
  render(
    <ThemeRoot>
      <Page first={{ at, bit: 0 }} ears={ears} story={story} />
    </ThemeRoot>,
  );
  await act(async () => {});
};

const lastWords = () => mockSay.mock.calls.at(-1)![0];
const finishWords = async (how: 'said' | 'cut' = 'said') =>
  act(async () => mockSay.mock.calls.at(-1)![1]!.onDone!(how));
const press = async (name: RegExp) =>
  act(async () => void fireEvent.click(screen.getByRole('button', { name })));

const glowing = () => screen.getByRole('status').textContent;
const ears = () => mockListen.mock.calls.at(-1)![0];
const hear = async (words: string) => act(async () => ears().onHeard(words));
const wait = async (ms: number) => act(async () => jest.advanceTimersByTime(ms));

describe('RepeatAfterMe', () => {
  beforeEach(() => {
    mockSay.mockReset().mockReturnValue(() => undefined);
    onSaid.mockReset();
    mockListen.mockReset();
    mockCancel.mockReset();
  });
  afterEach(() => void jest.useRealTimers());

  it('says a bit, gives the child a turn, and is done once they said each', async () => {
    await open();
    expect(lastWords()).toBe('Tansy runs down the lane.');
    expect(glowing()).toBe('0-5 listen');
    await finishWords();
    expect(glowing()).toBe('0-5 turn');
    await press(/I said it/);
    expect(lastWords()).toBe('Peek!');
    await finishWords();
    await press(/I said it/);
    expect(onSaid).toHaveBeenCalledTimes(1);
  });

  it('tells what to do, then reads the page before its bits', async () => {
    await open('unavailable', 'intro', text);
    expect(lastWords()).toBe('Listen first.');
    expect(glowing()).toBe('dark');
    await finishWords();
    expect(lastWords()).toBe(text);
    expect(glowing()).toBe('dark');
    await finishWords();
    expect(lastWords()).toBe('Tansy runs down the lane.');
  });

  it('says a bit again when asked', async () => {
    await open();
    await finishWords();
    await press(/Hear it again/);
    expect(mockSay).toHaveBeenCalledTimes(2);
    expect(glowing()).toBe('0-5 listen');
  });

  it('goes on from the same bit at a tap after another voice cuts in', async () => {
    await open();
    await finishWords();
    await press(/I said it/);
    await finishWords('cut');
    expect(glowing()).toBe('dark');
    await press(/Keep going/);
    expect(glowing()).toBe('5-6 listen');
  });

  it('asks whether it was said when nobody was heard and nobody tapped', async () => {
    jest.useFakeTimers();
    await open();
    await finishWords();
    await wait(10_000);
    await finishWords();
    await wait(10_000);
    expect(onSaid).not.toHaveBeenCalled();
    await press(/We said it/);
    expect(onSaid).toHaveBeenCalledTimes(1);
  });

  it('goes on as soon as the child is heard', async () => {
    await open('ready');
    expect(mockListen).not.toHaveBeenCalled();
    await finishWords();
    await act(async () => ears().onStart!());
    await hear('tansy runs down the lane');
    expect(mockCancel).toHaveBeenCalled();
    expect(lastWords()).toBe('Peek!');
    await finishWords();
    await hear('peek');
    expect(onSaid).toHaveBeenCalledTimes(1);
  });

  it('counts any real try, once the child is quiet', async () => {
    await open('ready');
    jest.useFakeTimers();
    await finishWords();
    await act(async () => ears().onStart!());
    await hear('tansy wuns');
    await wait(1000);
    expect(glowing()).toBe('0-5 turn');
    await wait(1500);
    expect(lastWords()).toBe('Peek!');
  });

  it('listens again when the browser stops before a slow starter speaks', async () => {
    await open('ready');
    await finishWords();
    await act(async () => ears().onStart!());
    await act(async () => ears().onEnd(false));
    expect(mockListen).toHaveBeenCalledTimes(2);
    await hear('tansy runs down the lane');
    expect(lastWords()).toBe('Peek!');
  });

  it('waits for the answer about the microphone, and goes by time without it', async () => {
    await open('ready');
    jest.useFakeTimers();
    await finishWords();
    await wait(60_000);
    expect(glowing()).toBe('0-5 turn');
    await act(async () => ears().onEnd('blocked'));
    await wait(10_000);
    expect(lastWords()).toBe('Peek!');
    await finishWords();
    expect(mockListen).toHaveBeenCalledTimes(1);
  });

  it('says it heard nothing and gives the bit again, once', async () => {
    await open('ready');
    jest.useFakeTimers();
    await finishWords();
    await act(async () => ears().onStart!());
    expect(screen.getByText(/I’m listening/)).toBeTruthy();
    await wait(10_000);
    expect(lastWords()).toMatch(/didn’t hear you/);
    expect(glowing()).toBe('0-5 nudge');
    await finishWords();
    expect(lastWords()).toBe('Tansy runs down the lane.');
    await finishWords();
    expect(screen.getByText(/microphone isn’t muted/)).toBeTruthy();
    await act(async () => ears().onStart!());
    await wait(10_000);
    expect(lastWords()).toBe('Peek!');
  });

  it('shows that it hears the child', async () => {
    await open('ready');
    await finishWords();
    await act(async () => ears().onStart!());
    await hear('tansy');
    expect(screen.getByText(/I hear you/)).toBeTruthy();
  });

  it('says when the microphone is off, and can try again', async () => {
    await open('ready');
    await finishWords();
    await act(async () => ears().onEnd('blocked'));
    expect(screen.getByText(/The microphone is off/)).toBeTruthy();
    wake.mockImplementationOnce(async () => setEars('ready'));
    await press(/Try again/);
    expect(glowing()).toBe('0-5 listen');
    await finishWords();
    expect(mockListen).toHaveBeenCalledTimes(2);
    expect(screen.queryByText(/The microphone is off/)).toBeNull();
  });

  it('asks a grown-up to allow a microphone that is slow to open', async () => {
    await open('ready');
    jest.useFakeTimers();
    await finishWords();
    await wait(2000);
    expect(screen.getByText(/Tap “Allow”/)).toBeTruthy();
  });

  it('says when the browser can’t hear at all', async () => {
    await open('unavailable');
    await finishWords();
    expect(screen.getByText(/can’t hear you in this browser/)).toBeTruthy();
  });

  it('tells parents about the microphone only where it is used', async () => {
    await open();
    await finishWords();
    expect(screen.queryByText(/Your voice stays on this device/)).toBeNull();
  });

  it('says where the voice stays while the listener is still on its way', async () => {
    await open('needs-download');
    await finishWords();
    expect(screen.getByText(/Your voice stays on this device/)).toBeTruthy();
    expect(mockListen).not.toHaveBeenCalled();
  });
});
