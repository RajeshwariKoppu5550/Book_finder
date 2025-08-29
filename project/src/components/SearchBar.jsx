import React, { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { SEARCH_TYPES } from '../types';

const searchOptions = [
  { value: SEARCH_TYPES.TITLE, label: 'Title' },
  { value: SEARCH_TYPES.AUTHOR, label: 'Author' },
  { value: SEARCH_TYPES.ISBN, label: 'ISBN' },
  { value: SEARCH_TYPES.SUBJECT, label: 'Subject' },
  { value: SEARCH_TYPES.KEYWORD, label: 'Keyword' },
];

const SearchBar = ({ onSearch, disabled = false }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState(SEARCH_TYPES.TITLE);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Debounce search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query.trim()) {
        onSearch(query, searchType);
      } else {
        onSearch('', searchType);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, searchType, onSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, searchType);
    }
  };

  const selectedOption = searchOptions.find(option => option.value === searchType);

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <div className="flex bg-white rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden transition-all duration-200 hover:shadow-2xl focus-within:shadow-2xl focus-within:ring-4 focus-within:ring-blue-500/10">
          {/* Search Type Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              disabled={disabled}
              className="flex items-center space-x-2 px-4 py-4 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed border-r border-gray-200"
            >
              <span className="font-medium text-sm whitespace-nowrap">
                {selectedOption?.label}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 min-w-[120px]">
                  {searchOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setSearchType(option.value);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 ${
                        searchType === option.value ? 'text-blue-600 bg-blue-50 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Search Input */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search by ${selectedOption?.label.toLowerCase()}...`}
              disabled={disabled}
              className="w-full py-4 px-4 text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            disabled={disabled || !query.trim()}
            className="px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2 group"
          >
            <Search className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
            <span className="font-medium hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;