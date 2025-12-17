import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteCalculator from './components/QuoteCalculator';
import Resources from './components/Resources';
import Dashboard from './components/Dashboard';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SettingsPanel from './components/SettingsPanel';
import { ThemeProvider, useTheme } from './ThemeContext';
import { PageView } from './types';

// Create a wrapper component to consume the theme for the main style
const AppContent = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const { settings } = useTheme();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero setPage={setCurrentPage} />
            <Services />
            <QuoteCalculator />
          </>
        );
      case 'services':
        return (
          <>
            <div className="bg-navy-900 py-12 px-4 text-center">
                <h1 className="text-4xl font-heading font-bold text-white">Our Services</h1>
            </div>
            <Services />
          </>
        );
      case 'resources':
        return (
            <>
            <div className="bg-navy-900 py-12 px-4 text-center">
                <h1 className="text-4xl font-heading font-bold text-white">Resources</h1>
            </div>
            <Resources />
            </>
        );
      case 'contact':
        return (
            <>
            <div className="bg-navy-900 py-12 px-4 text-center">
                <h1 className="text-4xl font-heading font-bold text-white">Contact Us</h1>
            </div>
            <Contact />
            </>
        );
      case 'portal':
        return <Dashboard />;
      default:
        return <Hero setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: settings.fontFamily }}>
      <SettingsPanel />
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer is not shown on Dashboard for a more "app-like" feel, 
          or kept for consistency. Let's keep it for now. */}
      {currentPage !== 'portal' && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;