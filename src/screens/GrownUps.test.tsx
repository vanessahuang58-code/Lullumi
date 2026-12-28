import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUps } from './GrownUps';

jest.mock('@/facts/load');

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Stack: { Screen: () => null },
}));

function renderPage() {
  render(
    <DataProvider>
      <ThemeRoot>
        <GrownUps />
      </ThemeRoot>
    </DataProvider>,
  );
}

/** Answers the grown-up question, whose factors are 12 and 3 with Math.random at 0. */
function answer(value: string) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value } });
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
}

describe('GrownUps', () => {
  beforeEach(() => {
    forget('safety-notes');
    forget('story-limit');
    forget('language');
    forget('reader-settings');
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens only for the right answer', async () => {
    renderPage();
    expect(await screen.findByText('Grown-ups only: what is 12 × 3?')).toBeTruthy();
    answer('35');
    expect(screen.getByTestId('wrong-answer')).toBeTruthy();
    expect(screen.queryByText('Safety notes ⓘ')).toBeNull();
    answer('36');
    expect(await screen.findByText('Safety notes ⓘ')).toBeTruthy();
    expect(screen.getByTestId('no-notes')).toBeTruthy();
  });

  it('lets a grown-up change how many new stories a day', async () => {
    renderPage();
    answer('36');
    const usual = await screen.findByRole('radio', { name: '3' });
    expect(usual.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'No limit' }));
    await waitFor(() => expect(usual.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('story-limit')).toMatchObject({ perDay: null });
  });

  it('lets a grown-up pick how books look, starting from the grade', async () => {
    save('reader-settings', { name: 'Mia', grade: '4' });
    renderPage();
    answer('36');
    const open = await screen.findByRole('radio', { name: /^Open book.*our pick$/ });
    expect(open.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: /^Chapter book/ }));
    await waitFor(() => expect(open.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('reader-settings')).toMatchObject({ grade: '4', bookLook: 'chapter' });
  });

  it('lets a grown-up pick the books’ language', async () => {
    renderPage();
    answer('36');
    const english = await screen.findByRole('radio', { name: 'English' });
    expect(english.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'Español' }));
    await waitFor(() => expect(english.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('language')).toEqual({ language: 'es' });
  });

  it('links to the pages the true facts come from, once a grown-up asks', async () => {
    renderPage();
    answer('36');
    const show = await screen.findByRole('button', { name: 'Show the sources' });
    expect(screen.queryByRole('link', { name: /NASA/ })).toBeNull();
    fireEvent.click(show);
    const [nasa] = await screen.findAllByRole('link', { name: /NASA/ });
    expect(nasa!.getAttribute('href')).toMatch(/^https:\/\/.*nasa\.gov/);
  });

  it('changes the reading help, starting from our pick', async () => {
    save('reader-settings', { name: 'Mia' });
    renderPage();
    answer('36');
    expect(
      (await screen.findByRole('radio', { name: 'Normal ⭐ our pick' })).getAttribute(
        'aria-checked',
      ),
    ).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'Short' }));
    await waitFor(() => expect(loadSaved('reader-settings')).toMatchObject({ pageRest: 'short' }));
  });

  it('shows the notes, with where to get help after a worry, and marks them seen', async () => {
    save('safety-notes', {
      seenAt: 0,
      notes: [{ at: 5, kind: 'worry', place: 'idea', said: 'my dad hits me', words: ['hits me'] }],
    });
    renderPage();
    answer('36');
    expect(await screen.findByText('“my dad hits me”')).toBeTruthy();
    expect(screen.getByTestId('needs-look')).toBeTruthy();
    expect(screen.getByTestId('help')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Mark as seen/ }));
    expect(await screen.findByText(/Something that may need a grown-up$/)).toBeTruthy();
    expect(screen.queryByTestId('needs-look')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Clear notes/ }));
    expect(screen.queryByTestId('no-notes')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Tap again to clear/ }));
    expect(await screen.findByTestId('no-notes')).toBeTruthy();
  });
});
