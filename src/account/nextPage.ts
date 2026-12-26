/**
 * Where to go after signing in: the `next` page asked for, when it is one of
 * Lullumi's own pages, else home. Other sites are never followed.
 */
export function nextPage(next: string | string[] | undefined): string {
  const page = Array.isArray(next) ? next[0] : next;
  // Browsers drop tabs and line breaks from addresses, so '/\t/x.com' would read as '//x.com'.
  return page && page.startsWith('/') && !page.startsWith('//') && !/[\\\s]/.test(page)
    ? page
    : '/';
}
