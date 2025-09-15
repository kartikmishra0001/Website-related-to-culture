import React, { useState, useMemo } from 'react';
import { Search, BookOpen, User, X, Plus, Globe } from 'lucide-react';
import { booksData, Book } from '../data/booksData';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { BookReader } from './BookReader';

interface BooksProps {
  searchTerm: string;
}

export function Books({ searchTerm }: BooksProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const { user, isAdmin } = useAuth();
  const { language, setLanguage } = useLanguage();

  const filteredBooks = useMemo(() => {
    return booksData.filter(book =>
      book.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.description[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category[language].toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, language]);

  const mostReadBooks = useMemo(() => {
    return [...booksData]
      .sort((a, b) => b.readCount - a.readCount)
      .slice(0, 3);
  }, []);

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
    // Increment read count
    book.readCount += 1;
  };

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-saffron-600 dark:text-saffron-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              {language === 'hindi' ? 'पवित्र पुस्तकें' : 'Sacred Books'}
            </h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            {language === 'hindi' 
              ? 'हमारे पवित्र ग्रंथों के संग्रह के माध्यम से हिंदू धर्म की कालातीत बुद्धि का अन्वेषण करें,  "पुस्तकें अभी पूरी नहीं हुई हैं"'
              : 'Explore the timeless wisdom of Hindu Dharma through our collection of sacred texts, "Books are not completed yet" '
            }
          </p>
        </div>

        {/* Language Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-2 border border-gold-200/50 dark:border-gold-800/50 flex items-center space-x-2">
            <Globe className="w-5 h-5 text-saffron-600 dark:text-saffron-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">
              {language === 'hindi' ? 'भाषा:' : 'Language:'}
            </span>
            <button
              onClick={() => setLanguage('english')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                language === 'english'
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-saffron-600 dark:hover:text-saffron-400'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('hindi')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                language === 'hindi'
                  ? 'bg-saffron-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-saffron-600 dark:hover:text-saffron-400'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* Admin Upload Button */}
        {isAdmin && (
          <div className="mb-8 text-center">
            <button
              onClick={() => setShowUploadForm(true)}
              className="bg-saffron-600 hover:bg-saffron-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center mx-auto"
            >
              <Plus className="w-5 h-5 mr-2" />
              {language === 'hindi' ? 'नई पुस्तक जोड़ें' : 'Add New Book'}
            </button>
          </div>
        )}

        {/* Most Read Books */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {language === 'hindi' ? 'सबसे अधिक पढ़ी गई पुस्तकें' : 'Most Read Books'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mostReadBooks.map((book) => (
              <div
                key={book.id}
                onClick={() => handleBookClick(book)}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-2xl"
              >
                <img
                  src={book.coverImage}
                  alt={book.title[language]}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{book.title[language]}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {language === 'hindi' ? 'लेखक:' : 'by'} {book.author[language]}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-3 overflow-hidden">{book.description[language]}</p>
                    <User className="w-4 h-4 mr-1 text-green-500" />
                    <span>{book.readCount} {language === 'hindi' ? 'पाठक' : 'reads'}</span>
                  </div>
                </div>
            ))}
          </div>
        </div>

        {/* All Books */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {searchTerm 
              ? `${language === 'hindi' ? 'खोज परिणाम' : 'Search Results for'} "${searchTerm}"`
              : (language === 'hindi' ? 'सभी पवित्र पुस्तकें' : 'All Sacred Books')
            }
          </h2>
          
          {filteredBooks.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {language === 'hindi' ? 'कोई पुस्तक नहीं मिली' : 'No books found'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {language === 'hindi' ? 'अपने खोज शब्दों को समायोजित करने का प्रयास करें' : 'Try adjusting your search terms'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  onClick={() => handleBookClick(book)}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl overflow-hidden border border-gold-200/50 dark:border-gold-800/50 hover:bg-white/95 dark:hover:bg-gray-800/95 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-2xl"
                >
                  <img
                    src={book.coverImage}
                    alt={book.title[language]}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{book.title[language]}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {language === 'hindi' ? 'लेखक:' : 'by'} {book.author[language]}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">{book.description[language]}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1 text-green-500" />
                        {book.readCount} {language === 'hindi' ? 'पाठक' : 'reads'}
                      </span>
                      <span className="bg-saffron-100 dark:bg-saffron-900 text-saffron-800 dark:text-saffron-200 px-2 py-1 rounded text-xs">
                        {book.category[language]}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && isAdmin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {language === 'hindi' ? 'नई पुस्तक जोड़ें' : 'Add New Book'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {language === 'hindi' 
                  ? 'भविष्य के डेवलपर्स यहाँ आसानी से नई पुस्तकें जोड़ सकते हैं। यह पुस्तक अपलोड और सामग्री प्रबंधन के लिए बैकएंड API से जुड़ेगा।'
                  : 'Future developers can easily add new books here. This would connect to a backend API for book uploads and content management.'
                }
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  {language === 'hindi' ? 'रद्द करें' : 'Cancel'}
                </button>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1 bg-saffron-600 hover:bg-saffron-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  {language === 'hindi' ? 'जल्द आ रहा है' : 'Coming Soon'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Book Reader */}
        {selectedBook && (
          <BookReader
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        )}
      </div>
    </div>
  );
}