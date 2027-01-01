import { DataProvider } from '@data-client/react';
import { beforeEach, expect, it } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MusicButton } from './MusicButton';

const isOn = () => screen.getByRole('switch', { name: 'Music' }).getAttribute('aria-checked');

const show = () =>
  render(
    <DataProvider>
      <ThemeRoot>
        <MusicButton />
      </ThemeRoot>
    </DataProvider>,
  );

beforeEach(() => forget('mode-settings'));

it('turns the music off and back on, and keeps the grown-up’s other settings', async () => {
  save('mode-settings', { choice: 'night' });
  show();
  expect(isOn()).toBe('true');
  fireEvent.click(screen.getByRole('switch', { name: 'Music' }));
  await waitFor(() => expect(isOn()).toBe('false'));
  expect(loadSaved('mode-settings')).toEqual({ choice: 'night', music: false });
  fireEvent.click(screen.getByRole('switch', { name: 'Music' }));
  await waitFor(() => expect(isOn()).toBe('true'));
});

it('stays off on the next visit', async () => {
  save('mode-settings', { music: false });
  show();
  await waitFor(() => expect(isOn()).toBe('false'));
});
