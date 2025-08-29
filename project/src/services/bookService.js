import { createSearchResult } from '../types';

const BASE_URL = 'https://openlibrary.org/search.json';
const BOOKS_PER_PAGE = 20;

export const searchBooks = async (query, searchType, page = 1) => {
  const offset = (page - 1) * BOOKS_PER_PAGE;
  
  const params = new URLSearchParams({
    [searchType]: query,
    limit: BOOKS_PER_PAGE.toString(),
    offset: offset.toString(),
    fields: 'key,title,author_name,first_publish_year,isbn,subject,cover_i,edition_count'
  });

  const response = await fetch(`${BASE_URL}?${params}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch books: ${response.statusText}`);
  }

  const data = await response.json();
  
  return createSearchResult(
    data.docs || [],
    data.start + data.docs.length < data.numFound,
    data.numFound
  );
};

export const getCoverImageUrl = (coverId, size = 'M') => {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};

export const getOpenLibraryUrl = (bookKey) => {
  return `https://openlibrary.org${bookKey}`;
};