/**
 * Painted books that stay off the shelves until a picture that doesn't match its
 * words is corrected, and Vanessa has okayed the new one. The pages to correct stand
 * beside each book. Taking a book off this list puts it back on the shelves.
 */
export const heldBack: ReadonlySet<string> = new Set([
  'collected-clouds', // 6
  'dinosaur-who-ate-the-homework', // 4, 5
  'forest-that-forgot-to-glow', // 7, 9
  'hero-school-test-day', // 11
]);
