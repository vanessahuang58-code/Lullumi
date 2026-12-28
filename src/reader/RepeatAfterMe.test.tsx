import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';

import type { Hearing, ListenHandlers } from '@/reading/listen';
import type { EchoSize } from '@/reading/echo';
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
const mockSupport = jest.fn<() => Promise<Hearing>>();
const mockPrepare = jest.fn<() => Promise<boolean>>();
const mockListen = jest.fn<(handlers: ListenHandlers) => void>();
const mockCancel = jest.fn();
jest.mock('@/reading/listen', () => ({
  hearingSupport: () => mockSupport(),
  prepareHearing: () => mockPrepare(),
  listen: (handlers: ListenHandlers) => {
    mockListen(handlers);
    return { stop: () => undefined, cancel: mockCancel };
  },
}));
jest.mock('expo-router', () => ({ useFocusEffect: () => undefined }));

const text = 'Tansy runs down the lane. Peek!';
const onSaid = jest.fn();

function Page({ explained, size }: { readonly explained: boolean; readonly size: EchoSize }) {
  const [phase, setPhase] = useState<EchoPhase>();
  const [echoExplained, setExplained] = useState(explained);
  const glow = echoGlow(phase, text, size);
  return (
    <>
      <RepeatAfterMe
        text={text}
        settings={{ echoSize: size, echoWait: 'normal', echoExplained }}
        phase={phase}
        onPhase={setPhase}
        onExplained={() => setExplained(true)}
        onSaid={onSaid}
      />
      <output>{glow ? `${glow.from}-${glow.to}${glow.turn ? ' turn' : ''}` : 'dark'}</output>
    </>
  );
}

const open = async (explained: boolean, recorded = true, size: EchoSize = 'few') => {
  mockRecorded.mockReturnValue(recorded);
  render(
    <ThemeRoot>
      <Page explained={explained} size={size} />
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
    mockSupport.mockReset().mockResolvedValue('unavailable');
    mockPrepare.mockReset();
    mockListen.mockReset();
    mockCancel.mockReset();
  });
  afterEach(() => void jest.useRealTimers());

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

  it('starts at the tap, and tells the child what to do the first time only', async () => {
    await open(false, true, 'one');
    await press(/Repeat after me/);
    expect(lastWords()).toBe('Listen first, then say it after me.');
    await finishWords();
    expect(lastWords()).toBe('Tansy');
    await press(/Stop repeating/);
    await press(/Repeat after me/);
    expect(lastWords()).toBe('Tansy');
  });

  it('ends when another voice cuts in', async () => {
    await open(true);
    await press(/Repeat after me/);
    await finishWords('cut');
    expect(screen.getByRole('button', { name: /Repeat after me/ })).toBeTruthy();
  });

  const ears = () => mockListen.mock.calls.at(-1)![0];
  const hear = async (words: string) => act(async () => ears().onHeard(words));
  const wait = async (ms: number) => act(async () => jest.advanceTimersByTime(ms));

  it('goes on as soon as the child is heard, and needs no tap at the end', async () => {
    mockSupport.mockResolvedValue('ready');
    await open(true);
    await press(/Repeat after me/);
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
    mockSupport.mockResolvedValue('ready');
    await open(true);
    await press(/Repeat after me/);
    jest.useFakeTimers();
    await finishWords();
    await act(async () => ears().onStart!());
    await hear('tansy wuns');
    await wait(1000);
    expect(screen.getByRole('status').textContent).toBe('0-5 turn');
    await wait(1500);
    expect(lastWords()).toBe('Peek!');
  });

  it('listens again when the browser stops before a slow starter speaks', async () => {
    mockSupport.mockResolvedValue('ready');
    await open(true);
    await press(/Repeat after me/);
    await finishWords();
    await act(async () => ears().onStart!());
    await act(async () => ears().onEnd(false));
    expect(mockListen).toHaveBeenCalledTimes(2);
    await hear('tansy runs down the lane');
    expect(lastWords()).toBe('Peek!');
  });

  it('waits for the answer about the microphone, and goes by time without it', async () => {
    mockSupport.mockResolvedValue('ready');
    await open(true);
    await press(/Repeat after me/);
    jest.useFakeTimers();
    await finishWords();
    await wait(60_000);
    expect(screen.getByRole('status').textContent).toBe('0-5 turn');
    await act(async () => ears().onEnd(true));
    await wait(10_000);
    expect(lastWords()).toBe('Peek!');
    await finishWords();
    expect(mockListen).toHaveBeenCalledTimes(1);
    await wait(10_000);
    expect(screen.getByRole('button', { name: /We said it/ })).toBeTruthy();
    expect(onSaid).not.toHaveBeenCalled();
  });

  it('tells parents about the microphone only where it is used', async () => {
    await open(false);
    await press(/Repeat after me/);
    expect(screen.queryByText(/Your voice stays on this device/)).toBeNull();
    expect(mockPrepare).not.toHaveBeenCalled();
  });

  it('tells parents about the microphone the first time only', async () => {
    mockSupport.mockResolvedValue('ready');
    await open(true);
    await press(/Repeat after me/);
    expect(screen.queryByText(/Your voice stays on this device/)).toBeNull();
  });

  it('gets the listener ready at the tap, without holding the child up', async () => {
    mockSupport.mockResolvedValue('needs-download');
    let ready = (_: boolean) => {};
    mockPrepare.mockReturnValue(new Promise((resolve) => (ready = resolve)));
    await open(false);
    await press(/Repeat after me/);
    expect(screen.getByText(/Your voice stays on this device/)).toBeTruthy();
    await finishWords();
    await finishWords();
    expect(screen.getByText(/Your voice stays on this device/)).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('0-5 turn');
    await act(async () => ready(true));
    expect(mockListen).not.toHaveBeenCalled();
    await press(/I said it/);
    await finishWords();
    expect(mockListen).toHaveBeenCalledTimes(1);
  });
});
