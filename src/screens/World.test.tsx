import { describe, expect, it, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { world } from '@/info/content';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { World } from './World';

jest.mock('@/stories/library');
jest.mock('@/ui/InfoPage', () => ({
  InfoPage: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/stories/ShelfRow', () => ({ ShelfRow: () => null }));

describe('World', () => {
  it('describes each picture once, for all its layers', () => {
    render(
      <ThemeRoot>
        <World />
      </ThemeRoot>,
    );
    for (const { picture } of [world.bedtime, world.daytime])
      expect(screen.getAllByRole('img', { name: picture })).toHaveLength(1);
  });
});
