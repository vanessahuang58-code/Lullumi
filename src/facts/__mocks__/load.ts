import { topics } from '../library';
import { writeTrueBook } from '../trueBook';

/** Jest can't run `import()`, so tests get the real library loaded up front. */
export const loadTopics = async () => topics;
export const loadTrueBookWriter = async () => writeTrueBook;
