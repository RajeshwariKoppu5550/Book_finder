# Book Finder

A modern, responsive web application designed for college students to easily search and discover books across multiple criteria. Built with React, TypeScript, and Tailwind CSS.

## 🎯 Purpose

Book Finder was created specifically for college students like Alex who need to quickly search for academic books, research materials, and leisure reading across different search parameters. The application provides an intuitive interface to explore millions of books from the Open Library database.

## ✨ Features

### 🔍 Advanced Search
- **Multi-criteria search**: Search by title, author, ISBN, subject, or keyword
- **Real-time results**: Debounced search provides instant feedback as you type
- **Smart filtering**: Dropdown selector for precise search targeting

### 📚 Rich Book Display
- **Book covers**: High-quality cover images with graceful fallbacks
- **Detailed information**: Title, authors, publication year, and edition count
- **Direct access**: One-click links to full Open Library pages
- **Edition tracking**: Shows number of available editions

### 🎨 Modern Interface
- **Responsive design**: Optimized for mobile, tablet, and desktop
- **Beautiful animations**: Smooth hover effects and micro-interactions
- **Loading states**: Elegant spinners and progress indicators
- **Error handling**: User-friendly error messages with retry options

### 📱 User Experience
- **Infinite scroll**: Seamless pagination for browsing large result sets
- **Performance optimized**: Efficient API calls and image loading
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd book-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Vite** - Fast build tool and development server

### Icons & Assets
- **Lucide React** - Beautiful, customizable icons
- **Open Library Covers API** - High-quality book cover images

### API Integration
- **Open Library Search API** - Comprehensive book database
- **Fetch API** - Modern HTTP client for API requests

## 📖 How to Use

### Basic Search
1. Enter your search term in the search bar
2. Select search type from the dropdown (Title, Author, ISBN, Subject, or Keyword)
3. Results appear automatically as you type
4. Click on any book card to view full details on Open Library

### Search Types
- **Title**: Search by book title (e.g., "To Kill a Mockingbird")
- **Author**: Search by author name (e.g., "Harper Lee")
- **ISBN**: Search by ISBN number (e.g., "9780061120084")
- **Subject**: Search by topic or genre (e.g., "Computer Science")
- **Keyword**: General search across all fields

### Navigation
- **Infinite Scroll**: Automatically loads more results as you scroll down
- **Responsive Grid**: Books display in 1-4 columns based on screen size
- **External Links**: Click "View on Open Library" to access full book details

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BookCard.tsx    # Individual book display
│   ├── BookList.tsx    # Book grid with infinite scroll
│   ├── SearchBar.tsx   # Search interface
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── services/           # API integration
│   └── bookService.ts  # Open Library API calls
├── types/              # TypeScript definitions
│   └── index.ts        # Interface definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🎨 Design Philosophy

The application follows modern web design principles with:

- **Clean aesthetics**: Minimalist design focused on content
- **Intuitive navigation**: Clear visual hierarchy and user flow
- **Performance first**: Optimized loading and smooth interactions
- **Accessibility**: WCAG compliant with proper contrast and navigation
- **Mobile responsive**: Touch-friendly interface for all devices

## 🔧 API Integration

### Open Library Search API
The application integrates with Open Library's search API:
- **Base URL**: `https://openlibrary.org/search.json`
- **Parameters**: Dynamic based on search type and query
- **Rate limiting**: Respectful API usage with debounced requests
- **Error handling**: Graceful degradation for API failures

### Book Covers
Cover images are fetched from:
- **URL Pattern**: `https://covers.openlibrary.org/b/id/{coverId}-M.jpg`
- **Fallback**: Custom placeholder for books without covers
- **Optimization**: Lazy loading for improved performance

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Options
- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Any static host**: Upload the contents of `dist/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Open Library** - For providing free access to book data
- **Tailwind CSS** - For the utility-first CSS framework
- **Lucide** - For beautiful, consistent icons
- **Vite** - For the fast development experience

---

**Built with ❤️ for students who love books**