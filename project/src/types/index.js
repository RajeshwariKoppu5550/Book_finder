// Book result interface structure
export const createBookResult = (data) => ({
  key: data.key || '',
  title: data.title || '',
  author_name: data.author_name || [],
  first_publish_year: data.first_publish_year || null,
  isbn: data.isbn || [],
  subject: data.subject || [],
  cover_i: data.cover_i || null,
  edition_count: data.edition_count || null,
});

// Search response structure
export const createSearchResponse = (data) => ({
  docs: data.docs || [],
  numFound: data.numFound || 0,
  start: data.start || 0,
  numFoundExact: data.numFoundExact || false,
});

// Search result structure
export const createSearchResult = (books, hasMore, total) => ({
  books,
  hasMore,
  total,
});

// Search types
export const SEARCH_TYPES = {
  TITLE: 'title',
  AUTHOR: 'author',
  ISBN: 'isbn',
  SUBJECT: 'subject',
  KEYWORD: 'q',
};