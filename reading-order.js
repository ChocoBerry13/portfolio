import { bookPages } from './book-data.js?v=20261215a';
import { legacyChapters } from './editorial-records.js?v=20261215a';

// A legacy deep link opens a record inside an existing work, not another page.
export const readingOrder = bookPages.filter(page => !legacyChapters.has(page.id));
export const pageNumber = id => readingOrder.findIndex(page => page.id === id) + 1;
