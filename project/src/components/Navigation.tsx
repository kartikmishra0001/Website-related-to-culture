import React, { useState } from 'react';
import { Menu, X, Sun, Moon, LogOut, Search, User, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const getUserInitials = (name: string) => {
  const names = name.trim().split(' ');
  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase();
  }
  return names[0].charAt(0).toUpperCase() + names[names.length - 1].charAt(0).toUpperCase();
};

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  setShowAuth: (show: boolean) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export function Navigation({
  activeSection,
  setActiveSection,
  setShowAuth,
  searchTerm,
  setSearchTerm
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleNavClick = (section: string) => {
    if ((section === 'books' || section === 'temples') && !isAuthenticated) {
      setShowAuth(true);
      return;
    }
    setActiveSection(section);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setActiveSection('home');
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-orange-200 dark:border-orange-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            onClick={() => setActiveSection('home')}
            className="flex items-center cursor-pointer group"
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-saffron-600 to-maroon-600 bg-clip-text text-transparent group-hover:from-saffron-700 group-hover:to-maroon-700 transition-all duration-300">
              Sanatan Dharma
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {['home', 'books', 'temples', 'importance', 'help', 'feedback'].map((section) => (
                <button
                  key={section}
                  onClick={() => handleNavClick(section)}
                  className={`capitalize font-medium transition-all duration-300 hover:scale-105 ${
                    activeSection === section
                      ? 'text-saffron-600 dark:text-saffron-400 border-b-2 border-saffron-600 dark:border-saffron-400'
                      : 'text-gray-700 dark:text-gray-300 hover:text-saffron-600 dark:hover:text-saffron-400'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search books & temples..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent text-sm"
              />
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-saffron-100 dark:bg-saffron-900 text-saffron-600 dark:text-saffron-400 hover:bg-saffron-200 dark:hover:bg-saffron-800 transition-colors duration-300"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center border-2 border-saffron-200 dark:border-saffron-800">
                      <span className="text-sm font-bold text-saffron-700 dark:text-saffron-300">
                        {user?.name ? getUserInitials(user.name) : 'U'}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      {isAdmin && <Shield className="w-4 h-4 mr-1" />}
                      <span className="hidden sm:inline">{user?.name}</span>
                    </div>
                  </div>
                  {isAdmin && <span className="ml-1 text-xs bg-saffron-100 dark:bg-saffron-900 text-saffron-800 dark:text-saffron-200 px-2 py-1 rounded">Admin</span>}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-maroon-600 dark:text-maroon-400 hover:text-maroon-700 dark:hover:text-maroon-300 transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="bg-saffron-600 hover:bg-saffron-700 text-white px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-saffron-200 dark:border-saffron-800 bg-white/98 dark:bg-gray-900/98 backdrop-blur-sm">
          <div className="px-4 py-4 space-y-4">
            {/* Search Bar Mobile */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search books & temples..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent"
              />
            </div>

            {/* Navigation Links */}
            {['home', 'books', 'temples', 'importance', 'help', 'feedback'].map((section) => (
              <button
                key={section}
                onClick={() => handleNavClick(section)}
                className={`block w-full text-left capitalize font-medium py-2 transition-colors ${
                  activeSection === section
                    ? 'text-saffron-600 dark:text-saffron-400'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {section}
              </button>
            ))}

            {/* Auth and Theme Section */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-saffron-100 dark:bg-saffron-900 text-saffron-600 dark:text-saffron-400"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>

              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-sm text-gray-700 dark:text-gray-300">
                    <div className="w-8 h-8 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center border-2 border-saffron-200 dark:border-saffron-800">
                      <span className="text-sm font-bold text-saffron-700 dark:text-saffron-300">
                        {user?.name ? getUserInitials(user.name) : 'U'}
                      </span>
                    </div>
                    <div className="flex items-center">
                      {isAdmin && <Shield className="w-4 h-4 mr-2" />}
                      <span>{user?.name}</span>
                    </div>
                    {isAdmin && <span className="ml-2 text-xs bg-saffron-100 dark:bg-saffron-900 text-saffron-800 dark:text-saffron-200 px-2 py-1 rounded">Admin</span>}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-maroon-600 dark:text-maroon-400 w-full"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setShowAuth(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-saffron-600 hover:bg-saffron-700 text-white py-2 rounded-lg transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}