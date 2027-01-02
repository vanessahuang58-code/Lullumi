import { DataProvider } from '@data-client/react';
import { describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { infoPages } from '@/info/pages';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { SideMenu } from './SideMenu';

jest.mock('expo-router', () => ({
  ...jest.requireActual<typeof import('expo-router')>('expo-router'),
  usePathname: () => '/contact',
}));

let mockSession: { user: { email: string } } | null = null;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));

function renderMenu() {
  render(
    <DataProvider>
      <ThemeRoot>
        <SideMenu />
      </ThemeRoot>
    </DataProvider>,
  );
}

const isOpen = () => screen.queryByRole('navigation', { name: 'About Lullumi' }) !== null;

describe('SideMenu', () => {
  it('opens from the handle and shows every page about Lullumi', () => {
    renderMenu();
    expect(isOpen()).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));
    expect(isOpen()).toBe(true);
    for (const { title, href } of infoPages) {
      const link = screen.getByRole('link', { name: new RegExp(title) });
      expect(link.getAttribute('href')).toMatch(new RegExp(`${href}$`));
    }
  });

  it('leads to the front page from the name at its top, and shuts', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));
    const name = screen.getByRole('link', { name: 'Lullumi home' });
    expect(name.getAttribute('href')).toBe('/');
    fireEvent.click(name);
    expect(isOpen()).toBe(false);
  });

  it('leads a signed-in family back to its dashboard, and offers it to nobody else', async () => {
    renderMenu();
    await act(async () => {});
    fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));
    expect(screen.queryByRole('link', { name: /My dashboard/ })).toBeNull();
    cleanup();
    mockSession = { user: { email: 'parent@example.com' } };
    renderMenu();
    await act(async () => {});
    fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));
    expect(screen.getByRole('link', { name: /My dashboard/ })).toBeTruthy();
    mockSession = null;
  });

  it('closes with ✕, Escape or a tap outside', () => {
    renderMenu();
    const reopen = () => fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));
    reopen();
    fireEvent.click(screen.getByRole('button', { name: 'Close the menu' }));
    expect(isOpen()).toBe(false);
    reopen();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(isOpen()).toBe(false);
    reopen();
    fireEvent.click(screen.getByTestId('menu-outside'));
    expect(isOpen()).toBe(false);
  });
});
