import React from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopProps {
  isVisible: boolean;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ isVisible }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-4 bg-red-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-red-700 hover:scale-110 hover:shadow-red-600/50 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ backdropFilter: 'blur(10px)' }}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};