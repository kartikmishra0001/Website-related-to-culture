import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, BookOpen, RotateCcw, ArrowLeft, Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { Book } from '../data/booksData';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface BookReaderProps {
  book: Book;
  onClose: () => void;
}

export function BookReader({ book, onClose }: BookReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isReading, setIsReading] = useState(false);
  const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const { user } = useAuth();
  const { language } = useLanguage();

  useEffect(() => {
    // Initialize speech synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
    }
  }, []);

  useEffect(() => {
    // Load saved reading progress
    const savedProgress = localStorage.getItem(`reading_progress_${user?.id}_${book.id}`);
    if (savedProgress) {
      setCurrentPage(parseInt(savedProgress, 10));
    }
  }, [book.id, user?.id]);

  useEffect(() => {
    // Save reading progress
    if (user) {
      localStorage.setItem(`reading_progress_${user.id}_${book.id}`, currentPage.toString());
    }
  }, [currentPage, book.id, user?.id]);

  useEffect(() => {
    // Stop reading when page changes
    if (isReading) {
      stopReading();
    }
  }, [currentPage]);

  useEffect(() => {
    // Cleanup speech synthesis on unmount
    return () => {
      if (speechSynthesis && currentUtterance) {
        speechSynthesis.cancel();
      }
    };
  }, [speechSynthesis, currentUtterance]);

  const nextPage = () => {
    if (currentPage < book.pages[language].length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const startReading = () => {
    if (!speechSynthesis) {
      alert('Text-to-speech is not supported in your browser');
      return;
    }

    const text = book.pages[language][currentPage];
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice based on language
    const voices = speechSynthesis.getVoices();
    if (language === 'hindi') {
      const hindiVoice = voices.find(voice => 
        voice.lang.includes('hi') || voice.lang.includes('Hindi')
      );
      if (hindiVoice) utterance.voice = hindiVoice;
    } else {
      const englishVoice = voices.find(voice => 
        voice.lang.includes('en') || voice.lang.includes('English')
      );
      if (englishVoice) utterance.voice = englishVoice;
    }

    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setIsReading(true);
    };

    utterance.onend = () => {
      setIsReading(false);
      setCurrentUtterance(null);
    };

    utterance.onerror = () => {
      setIsReading(false);
      setCurrentUtterance(null);
    };

    setCurrentUtterance(utterance);
    speechSynthesis.speak(utterance);
  };

  const stopReading = () => {
    if (speechSynthesis && currentUtterance) {
      speechSynthesis.cancel();
      setIsReading(false);
      setCurrentUtterance(null);
    }
  };

  const toggleReading = () => {
    if (isReading) {
      stopReading();
    } else {
      startReading();
    }
  };

  const resetProgress = () => {
    setCurrentPage(0);
    if (user) {
      localStorage.removeItem(`reading_progress_${user.id}_${book.id}`);
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextPage();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevPage();
    if (e.key === 'Escape') onClose();
    if (e.key === ' ') {
      e.preventDefault();
      toggleReading();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, isReading]);

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
          <button
            onClick={onClose}
            className="flex items-center bg-gray-100 dark:bg-gray-700 hover:bg-saffron-100 dark:hover:bg-saffron-900 text-gray-600 dark:text-gray-400 hover:text-saffron-600 dark:hover:text-saffron-400 transition-all duration-300 px-4 py-2 rounded-lg mr-4"
            title="Back to Books"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            {language === 'hindi' ? 'वापस' : 'Back'}
          </button>
          <BookOpen className="w-6 h-6 text-saffron-600 dark:text-saffron-400 mr-2" />
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{book.title[language]}</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Text-to-Speech Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={startReading}
              disabled={isReading}
              className="flex items-center bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-3 py-2 rounded-lg font-medium transition-all duration-300"
              title="Play Audio"
            >
              <Play className="w-4 h-4 mr-1" />
              {language === 'hindi' ? 'चलाएं' : 'Play'}
            </button>
            <button
              onClick={stopReading}
              disabled={!isReading}
              className="flex items-center bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-3 py-2 rounded-lg font-medium transition-all duration-300"
              title="Pause Audio"
            >
              <Pause className="w-4 h-4 mr-1" />
              {language === 'hindi' ? 'रोकें' : 'Pause'}
            </button>
          </div>
          
          <button
            onClick={resetProgress}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
            title="Reset Progress"
          >
            <RotateCcw className="w-5 h-5 mr-1" />
            Reset
          </button>
          
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {language === 'hindi' ? 'पृष्ठ' : 'Page'} {currentPage + 1} {language === 'hindi' ? 'का' : 'of'} {book.pages[language].length}
          </span>
          
          <button
            onClick={onClose}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-1">
        <div
          className="h-1 bg-saffron-600 transition-all duration-300"
          style={{ width: `${((currentPage + 1) / book.pages[language].length) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto max-h-[calc(100vh-120px)]">
        <div className="max-w-4xl mx-auto p-8">
          {isReading && (
            <div className="mb-4 p-3 bg-saffron-50 dark:bg-saffron-900/20 border border-saffron-200 dark:border-saffron-800 rounded-lg flex items-center">
              <div className="flex items-center">
                <Volume2 className="w-5 h-5 text-saffron-600 dark:text-saffron-400 mr-2 animate-pulse" />
                <div className="flex space-x-1 mr-3">
                  <div className="w-1 h-4 bg-saffron-600 dark:bg-saffron-400 animate-pulse"></div>
                  <div className="w-1 h-4 bg-saffron-600 dark:bg-saffron-400 animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 h-4 bg-saffron-600 dark:bg-saffron-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
              <span className="text-saffron-700 dark:text-saffron-300 text-sm">
                {language === 'hindi' ? 'AI पाठ पढ़ रहा है...' : 'AI is reading the text...'}
              </span>
            </div>
          )}
          
          <div className="prose prose-lg dark:prose-invert max-w-none min-h-[60vh]">
            <div className="whitespace-pre-wrap leading-relaxed text-gray-800 dark:text-gray-200 overflow-y-auto">
              {book.pages[language][currentPage]}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className="flex items-center px-4 py-2 rounded-full bg-saffron-600 hover:bg-saffron-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          {language === 'hindi' ? 'पिछला' : 'Previous'}
        </button>
        
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 px-4">
          {currentPage + 1} / {book.pages[language].length}
        </span>
        
        <button
          onClick={nextPage}
          disabled={currentPage === book.pages[language].length - 1}
          className="flex items-center px-4 py-2 rounded-full bg-saffron-600 hover:bg-saffron-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white transition-colors"
        >
          {language === 'hindi' ? 'अगला' : 'Next'}
          <ChevronRight className="w-5 h-5 ml-1" />
        </button>
      </div>

      {/* Touch/Swipe Area Hints */}
      <div className="fixed inset-y-0 left-0 w-1/4 cursor-pointer" onClick={prevPage} />
      <div className="fixed inset-y-0 right-0 w-1/4 cursor-pointer" onClick={nextPage} />

      {/* Instructions */}
      <div className="fixed top-20 right-4 bg-black/80 text-white text-sm p-3 rounded-lg">
        <div>← → or ↑ ↓ to navigate</div>
        <div>SPACE to toggle audio</div>
        <div>ESC to close</div>
      </div>
    </div>
  );
}