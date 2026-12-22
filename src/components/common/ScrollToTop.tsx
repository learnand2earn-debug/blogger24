'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-5 right-4 sm:bottom-7 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFD21F] text-black shadow-[0_4px_20px_rgba(255,210,31,0.45)] hover:bg-[#FFE047] hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
