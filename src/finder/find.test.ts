import { describe, expect, it } from '@jest/globals';

import { moodsOf, stories, type Story } from '@/stories/catalog';

import { findBooks } from './find';
import { questions, type Answer } from './questions';

const book = (id: string, more: Partial<Story> = {}): Story => ({
  id,
  title: id,
  mood: 'daytime',
  genre: 'learn',
  pages: 12,
  cover: '',
  ...more,
});
const ids = (found: readonly Story[]) => found.map(({ id }) => id);
/** Keeps equal books in the order given. */
const inOrder = () => 0;

describe('findBooks', () => {
  it('puts the book that fits every answer first, then the closest ones', () => {
    const books = [
      book('Long robot tale', { genre: 'funny', pages: 20 }),
      book('Quiet robot', { mood: 'bedtime', genre: 'sleepy' }),
      book('Silly robot', { genre: 'funny' }),
      book('Silly hat', { genre: 'funny' }),
    ];
    const found = findBooks(
      books,
      { feel: 'silly', who: 'robots', length: 'short' },
      { random: inOrder },
    );
    expect(ids(found)).toEqual(['Silly robot', 'Long robot tale', 'Quiet robot', 'Silly hat']);
  });

  it('puts a book about it before one that only mentions it', () => {
    const books = [book('A Trip', { blurb: 'With a robot.' }), book('The Robot')];
    expect(ids(findBooks(books, { who: 'robots' }, { random: inOrder }))[0]).toBe('The Robot');
  });

  it('puts a finished book after new ones like it, but before one about something else', () => {
    const books = [book('The Hat'), book('The Robot'), book('The New Robot')];
    const found = findBooks(
      books,
      { who: 'robots' },
      { reads: { 'The Robot': 1 }, random: inOrder },
    );
    expect(ids(found)).toEqual(['The New Robot', 'The Robot', 'The Hat']);
  });

  it('finds only bedtime books at bedtime', () => {
    const found = findBooks(stories, { who: 'food' }, { mood: 'bedtime' });
    expect(found.length).toBeGreaterThan(3);
    expect(found.every((story) => moodsOf(story).includes('bedtime'))).toBe(true);
  });
});

describe('questions', () => {
  // A book taken off the shelf would leave an answer with no picture.
  it('has a picture for every answer about feeling and who', () => {
    const answers = questions
      .slice(0, 2)
      .flatMap((question): readonly Answer[] => question.answers);
    expect(answers).toHaveLength(7);
    for (const { picture } of answers) expect(picture).toBeTruthy();
  });
});
