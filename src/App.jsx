import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Hero from './components/Hero';
import DashboardPreview from './components/DashboardPreview';
import HowItWorks from './components/HowItWorks';
import PlatformCoverage from './components/PlatformCoverage';
import AlertsDemo from './components/AlertsDemo';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState('dark');

  // Load theme preference from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('sentinel-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Default is dark mode
      setTheme('dark');
    }
  }, []);

  // Sync theme to root class list
  useEffect(() => {
    const root = document.documentElement;
    
    // Add transitioning class
    root.classList.add('theme-transition');
    
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    
    localStorage.setItem('sentinel-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="min-h-screen bg-background text-text-primary transition-colors duration-300 font-sans antialiased">
          
          {/* Main sticky navigation */}
          <Header theme={theme} toggleTheme={toggleTheme} />
          
          {/* Scrollable sections container */}
          <main>
            <Hero />
            <DashboardPreview />
            <HowItWorks />
            <PlatformCoverage />
            <AlertsDemo />
          </main>

          {/* Site footer with interactive inquiry submission */}
          <Footer />
          
        </div>
      )}
    </>
  );
}
