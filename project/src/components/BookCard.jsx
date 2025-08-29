import React from 'react';
import { ExternalLink, Calendar, User, BookOpen } from 'lucide-react';
import { getCoverImageUrl, getOpenLibraryUrl } from '../services/bookService';

const BookCard = ({ book }) => {
  const coverUrl = getCoverImageUrl(book.cover_i);
  const openLibraryUrl = getOpenLibraryUrl(book.key);
  const authors = book.author_name?.slice(0, 3) || [];

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
      {/* Book Cover */}
      <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              const target = e.target;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-full flex flex-col items-center justify-center text-gray-400">
                    <div class="p-4 bg-gray-300 rounded-full mb-4">
                      <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 2h12l2 20-8-6-8 6z"/>
                      </svg>
                    </div>
                    <p class="text-sm text-center font-medium px-4">${book.title}</p>
                  </div>
                `;
              }
            }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
            <div className="p-4 bg-gray-300 rounded-full mb-4">
              <BookOpen className="h-8 w-8" />
            </div>
            <p className="text-sm text-center font-medium px-4 text-gray-600">
              {book.title}
            </p>
          </div>
        )}
        
        {/* Edition count badge */}
        {book.edition_count && book.edition_count > 1 && (
          <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
            {book.edition_count} editions
          </div>
        )}
      </div>

      {/* Book Details */}
      <div className="p-6">
        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {book.title}
        </h3>

        <div className="space-y-2 mb-4">
          {/* Authors */}
          {authors.length > 0 && (
            <div className="flex items-start space-x-2">
              <User className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {authors.join(', ')}
                  {book.author_name && book.author_name.length > 3 && (
                    <span className="text-gray-400"> +{book.author_name.length - 3} more</span>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Publication Year */}
          {book.first_publish_year && (
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600 text-sm">
                First published {book.first_publish_year}
              </span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <a
          href={openLibraryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 w-full justify-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg group/button"
        >
          <span>View on Open Library</span>
          <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
};

export default BookCard;