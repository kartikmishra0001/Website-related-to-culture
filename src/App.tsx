import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { BackgroundSlideshow } from './components/BackgroundSlideshow';
import { Navigation } from './components/Navigation';
import { AuthModal } from './components/AuthModal';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Home } from './components/Home';
import { Books } from './components/Books';
import { Temples } from './components/Temples';
import { Importance } from './components/Importance';
import { Help } from './components/Help';
import { Feedback } from './components/Feedback';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAuth, setShowAuth] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSectionChange = (section: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setActiveSection(section);
      setIsLoading(false);
    }, 300);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home setActiveSection={handleSectionChange} />;
      case 'books':
        return <Books searchTerm={searchTerm} />;
      case 'temples':
        return <Temples searchTerm={searchTerm} />;
      case 'importance':
        return <Importance />;
      case 'help':
        return <Help />;
      case 'feedback':
        return <Feedback />;
      default:
        return <Home setActiveSection={handleSectionChange} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="min-h-screen transition-colors duration-300">
            <BackgroundSlideshow />
            
            <Navigation
              activeSection={activeSection}
              setActiveSection={handleSectionChange}
              setShowAuth={setShowAuth}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <main className="relative">
              {isLoading ? <LoadingSpinner /> : renderSection()}
            </main>

            <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />

            {/* SEO Meta Tags */}
            <div style={{ display: 'none' }}>
              <meta name="description" content="Explore Hindu Dharma - Discover sacred books, temples, and the eternal wisdom of Sanatan Dharma. Read ancient scriptures, learn about holy temples, and connect with the world's oldest living religion." />
              <meta name="keywords" content="Hindu Dharma, Sanatan Dharma, Bhagavad Gita, Vedas, Hindu temples, spirituality, religion, sacred texts, Hinduism, Indian philosophy" />
              <meta name="author" content="Hindu Dharma Platform" />
            </div>
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;