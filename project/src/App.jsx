import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { searchBooks } from './services/bookService';
import { Book } from 'lucide-react';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const handleSearch = useCallback(async (query, type, pageNum = 1, append = false) => {
    if (!query.trim()) {
      setBooks([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await searchBooks(query, type, pageNum);
      
      if (append) {
        setBooks(prev => [...prev, ...result.books]);
      } else {
        setBooks(result.books);
      }
      
      setHasMore(result.hasMore);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search books');
      if (!append) {
        setBooks([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearchQueryChange = useCallback((query, type) => {
    setSearchQuery(query);
    setSearchType(type);
    setPage(1);
    handleSearch(query, type, 1, false);
  }, [handleSearch]);

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore && searchQuery.trim()) {
      const nextPage = page + 1;
      handleSearch(searchQuery, searchType, nextPage, true);
    }
  }, [loading, hasMore, searchQuery, searchType, page, handleSearch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
              <Book className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Book Finder
              </h1>
              <p className="text-sm text-gray-600 font-medium">Discover your next great read</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Find Books for Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
              Academic Journey
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Search millions of books by title, author, ISBN, or subject. Perfect for students, researchers, and book lovers.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <SearchBar
              onSearch={handleSearchQueryChange}
              disabled={loading}
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          {error && (
            <div className="max-w-2xl mx-auto mb-8">
              <ErrorMessage message={error} />
            </div>
          )}
          
          {loading && books.length === 0 && (
            <div className="flex justify-center">
              <LoadingSpinner />
            </div>
          )}

          {books.length > 0 && (
            <>
              <div className="text-center mb-8">
                <p className="text-gray-600">
                  Found <span className="font-semibold text-gray-800">{books.length}</span> books
                  {searchQuery && (
                    <>
                      {' '}for "<span className="font-semibold text-blue-600">{searchQuery}</span>"
                    </>
                  )}
                </p>
              </div>
              
              <BookList
                books={books}
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
                loading={loading}
              />
            </>
          )}

          {!loading && !error && books.length === 0 && searchQuery && (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <Book className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No books found</h3>
                <p className="text-gray-600">
                  Try different keywords or search by author, ISBN, or subject.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-300">
            Powered by <span className="font-semibold">Open Library API</span> • 
            Built for students and book enthusiasts
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;