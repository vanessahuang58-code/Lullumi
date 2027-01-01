/** The fact library, loaded on first use, so its words stay out of the app's first download. */
export const loadTopics = () => import('./library').then(({ topics }) => topics);

/** The true book writer, loaded with the library. */
export const loadTrueBookWriter = () =>
  import('./trueBook').then(({ writeTrueBook }) => writeTrueBook);
