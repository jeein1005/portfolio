import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeTab: 'quiz' | 'projects' | 'about';
  onNavigate: (tab: 'quiz' | 'projects' | 'about') => void;
  onResetQuiz?: () => void;
  quizStep?: 'intro' | 'question' | 'result';
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  onResetQuiz,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll(); // 새로고침 시 현재 스크롤 위치 즉시 반영
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-4 md:px-10 flex items-center justify-between select-none transition-all duration-300 py-4 ${
        isScrolled
          ? 'bg-white/10 backdrop-blur-xl border-b border-white/35'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* 리퀴드 글래스 상단 반사광 레이어 */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-white/60 via-white/10 to-transparent transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Zone 1: Brand / Logo */}
      <div className="relative z-10 flex items-center gap-4">
        <button
          onClick={() => {
            onNavigate('quiz');
            if (onResetQuiz) onResetQuiz();
          }}
          className="font-sans-body font-black text-xl sm:text-2xl tracking-tighter text-black hover:opacity-75 transition-opacity cursor-pointer uppercase"
          aria-label="JEEIN.DEV Home"
        >
          JEEIN.DEV
        </button>
      </div>

      {/* Zone 2: Navigation Links */}
      <nav className="relative z-10 flex items-center gap-2 sm:gap-3" aria-label="Main Navigation">
        <button
          onClick={() => onNavigate('about')}
          className={`font-sans-body border border-black rounded-full px-4 sm:px-5 py-1.5 text-xs sm:text-sm shadow-brutal transition-colors cursor-pointer ${
            activeTab === 'about'
              ? 'bg-[#FFC7E9] text-black'
              : 'bg-white/90 text-slate-900 hover:bg-pink-100'
          }`}
        >
          About Me
        </button>

        <button
          onClick={() => onNavigate('projects')}
          className={`font-sans-body border border-black rounded-full px-4 sm:px-5 py-1.5 text-xs sm:text-sm shadow-brutal transition-colors cursor-pointer ${
            activeTab === 'projects'
              ? 'bg-[#FFC7E9] text-black'
              : 'bg-white/90 text-slate-900 hover:bg-pink-100'
          }`}
        >
          Projects
        </button>
      </nav>
    </header>
  );
};