import React from 'react';
import { Sun, Moon, Shield } from 'lucide-react';
export default function Header({ theme, toggleTheme }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md select-none transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div 
          className="flex cursor-pointer items-center space-x-2.5" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-white shadow-[0_0_15px_rgba(91,141,239,0.3)]">
            <svg 
              className="h-5 w-5 text-white" 
              viewBox="0 0 100 100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="4"
            >
              <polygon points="50,5 90,28 90,72 50,95 10,72 10,28" />
              <path d="M35 45 C 40 35, 60 35, 65 45 C 70 52, 70 58, 65 65 C 60 72, 40 72, 35 65" />
              <circle cx="50" cy="53" r="6" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="font-sans text-base font-bold tracking-tight text-text-primary">
              SENTINEL
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-text-secondary leading-none">
              Bid Intel
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {['dashboard', 'process', 'coverage', 'alerts'].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="font-sans text-sm font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer capitalize"
            >
              {section === 'alerts' ? 'Alert System' : section === 'process' ? 'How It Works' : section === 'coverage' ? 'Platform Coverage' : 'Live Dashboard'}
            </button>
          ))}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-text-primary hover:bg-border/30 hover:border-text-secondary/50 transition-all duration-300 relative overflow-hidden"
            aria-label="Toggle theme mode"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber transition-transform duration-500 rotate-0 scale-100" />
              ) : (
                <Moon className="h-5 w-5 text-accent transition-transform duration-500 rotate-0 scale-100" />
              )}
            </div>
          </button>

          {/* Action CTA */}
          <button
            onClick={() => scrollToSection('dashboard')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent/95 shadow-md shadow-accent/15 cursor-pointer active:scale-97 hover:scale-[1.02] transition-all"
          >
            Launch Live Demo
          </button>
        </div>
      </div>
    </header>
  );
}
