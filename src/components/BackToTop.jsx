import React, { useEffect, useState } from 'react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed right-6 bottom-6 z-40 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 group ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Gradient background */}
      <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-500 to-violet-500 opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Glow */}
      <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-500 to-violet-500 blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />

      {/* Icon */}
      <svg
        className="relative w-5 h-5 text-white transition-transform group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
};

export default BackToTop;
