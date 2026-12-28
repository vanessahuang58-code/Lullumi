import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { infoPages } from '@/info/pages';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { SideMenu } from './SideMenu';

jest.mock('expo-router', () => ({
  ...jest.requireActual<typeof import('expo-router')>('expo-router'),
  usePathname: () => '/contact',
}));

function renderMenu() {
  render(
    <ThemeRoot>
      <SideMenu />
    </ThemeRoot>,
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
