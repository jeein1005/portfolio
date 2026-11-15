/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { Navbar } from './components/Navbar';
import { IntroView } from './components/IntroView';
import { QuizSection } from './components/QuizSection';
import { ResultView } from './components/ResultView';
import { AboutPage } from './components/AboutPage';
import { BackgroundClouds } from './components/FloatingStickers';
import { HeartLoader } from './components/HeartLoader';

const STORAGE_KEY = 'match_my_dev_quiz_answers';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'quiz' | 'projects' | 'about'>('quiz');
  const [scrollSection, setScrollSection] = useState<'about' | 'projects'>('about');
  const [quizStep, setQuizStep] = useState<'intro' | 'question' | 'result'>('intro');

  const pageTransitionRef = useRef<HTMLDivElement>(null);
  const isScrollingByClickRef = useRef(false);
  const scrollLockTimerRef = useRef<number | null>(null);

  const [answers, setAnswers] = useState<Record<number, 'A' | 'B'>>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  // Parse path and query/hash into route state
  const parseRoute = useCallback((pathname: string, hash: string, search: string) => {
    const cleanPath = pathname.toLowerCase().replace(/\/$/, '') || '/';
    const cleanHash = hash.toLowerCase();
    const params = new URLSearchParams(search);

    // Query params for testability & legacy links
    if (params.get('autostart') === '1') {
      return { tab: 'quiz' as const, step: 'question' as const };
    }
    if (params.get('result') === '1') {
      return { tab: 'quiz' as const, step: 'result' as const };
    }
    if (params.get('tab') === 'projects') {
      return { tab: 'projects' as const, step: 'intro' as const };
    }
    if (params.get('tab') === 'about') {
      return { tab: 'about' as const, step: 'intro' as const };
    }

    // Hash anchors
    if (cleanHash === '#projects') {
      return { tab: 'projects' as const, step: 'intro' as const };
    }
    if (cleanHash === '#about') {
      return { tab: 'about' as const, step: 'intro' as const };
    }

    // Pathname checks
    if (cleanPath === '/projects' || cleanPath.startsWith('/projects')) {
      return { tab: 'projects' as const, step: 'intro' as const };
    }
    if (cleanPath === '/about' || cleanPath.startsWith('/about')) {
      return { tab: 'about' as const, step: 'intro' as const };
    }
    if (cleanPath === '/quiz/question' || cleanPath === '/question') {
      return { tab: 'quiz' as const, step: 'question' as const };
    }
    if (cleanPath === '/quiz/result' || cleanPath === '/result') {
      return { tab: 'quiz' as const, step: 'result' as const };
    }

    return { tab: 'quiz' as const, step: 'intro' as const };
  }, []);

  // Apply route changes
  const applyRoute = useCallback((pathname: string, hash = '', search = '', shouldScroll = true) => {
    const route = parseRoute(pathname, hash, search);
    setActiveTab(route.tab);
    setQuizStep(route.step);

    if (route.tab === 'projects') {
      setScrollSection('projects');
    } else if (route.tab === 'about') {
      setScrollSection('about');
    }

    if (route.step === 'result') {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          setAnswers(JSON.parse(saved));
        } else {
          const fallback = { 1: 'A' as const, 2: 'A' as const, 3: 'A' as const, 4: 'B' as const };
          setAnswers(fallback);
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
        }
      } catch {
        // fallback
      }
    }

    if (shouldScroll) {
      // 메뉴 클릭으로 자동 스크롤 이동하는 동안 스크롤 스파이 감지 일시 잠금
      isScrollingByClickRef.current = true;
      if (scrollLockTimerRef.current) {
        window.clearTimeout(scrollLockTimerRef.current);
      }

      const unlockScrollSpy = () => {
        isScrollingByClickRef.current = false;
        window.removeEventListener('scrollend', unlockScrollSpy);
        window.removeEventListener('wheel', unlockScrollSpy);
        window.removeEventListener('touchstart', unlockScrollSpy);
      };

      window.addEventListener('scrollend', unlockScrollSpy, { once: true });
      window.addEventListener('wheel', unlockScrollSpy, { once: true, passive: true });
      window.addEventListener('touchstart', unlockScrollSpy, { once: true, passive: true });
      scrollLockTimerRef.current = window.setTimeout(unlockScrollSpy, 850);

      if (route.tab === 'projects') {
        setTimeout(() => {
          const el = document.getElementById('projects');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [parseRoute]);

  // Navigate function with History API support
  const navigateTo = useCallback((targetUrl: string, replace = false) => {
    if (typeof window !== 'undefined') {
      const currentUrl = window.location.pathname + window.location.search + window.location.hash;
      if (currentUrl !== targetUrl) {
        if (replace) {
          window.history.replaceState({ url: targetUrl }, '', targetUrl);
        } else {
          window.history.pushState({ url: targetUrl }, '', targetUrl);
        }
      }
      const url = new URL(targetUrl, window.location.origin);
      applyRoute(url.pathname, url.hash, url.search, true);
    }
  }, [applyRoute]);

  // Initial route resolution on mount & Browser PopState listener
  useEffect(() => {
    if (typeof window !== 'undefined') {
      applyRoute(window.location.pathname, window.location.hash, window.location.search, false);

      const handlePopState = () => {
        applyRoute(window.location.pathname, window.location.hash, window.location.search, true);
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
        if (scrollLockTimerRef.current) {
          window.clearTimeout(scrollLockTimerRef.current);
        }
      };
    }
  }, [applyRoute]);

  // 스크롤 위치에 따라 About Me / Projects 메뉴 불빛 자동 전환
  useEffect(() => {
    if (activeTab !== 'about' && activeTab !== 'projects') return;

    const handleScroll = () => {
      // 메뉴 클릭 후 자동 스크롤 이동 중에는 활성 탭 변경 무시
      if (isScrollingByClickRef.current) return;

      const projectsEl = document.getElementById('projects');
      if (!projectsEl) return;

      const rect = projectsEl.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        setScrollSection('projects');
      } else {
        setScrollSection('about');
      }
    };

    // 초기 마운트 시에는 applyRoute가 설정한 탭을 유지하고, 이후 수동 스크롤부터 감지
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab]);

  // GSAP 페이지 전환 페이드 인
  useEffect(() => {
    if (!pageTransitionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageTransitionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
    }, pageTransitionRef);

    return () => ctx.revert();
  }, [activeTab, quizStep]);

  const handleStartQuiz = () => {
    navigateTo('/quiz/question');
  };

  const handleQuizComplete = (finalAnswers: Record<number, 'A' | 'B'>) => {
    setAnswers(finalAnswers);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(finalAnswers));
    } catch {
      // ignore
    }
    navigateTo('/quiz/result');
  };

  const handleResetQuiz = () => {
    setAnswers({});
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    navigateTo('/');
  };

  const handleNavigate = (tab: 'quiz' | 'projects' | 'about') => {
    if (tab === 'projects') {
      navigateTo('/projects');
    } else if (tab === 'about') {
      navigateTo('/about');
    } else {
      navigateTo('/');
    }
  };

  // Navbar에 표시할 최종 활성 탭
  const highlightedTab = activeTab === 'quiz' ? 'quiz' : scrollSection;

  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-pink-300 selection:text-slate-900 overflow-x-hidden">
      {/* Heart loading screen on first load */}
      {isLoading && (
        <HeartLoader onFinish={() => setIsLoading(false)} minDuration={1600} />
      )}

      {/* Background Soft Clouds */}
      <BackgroundClouds />

      {/* Responsive wrapper with Max-width 1920px */}
      <div className="app-container flex-1 flex flex-col relative z-10">
        {/* Fixed Top Navigation Bar */}
        <Navbar
          activeTab={highlightedTab}
          onNavigate={handleNavigate}
          onResetQuiz={quizStep !== 'intro' ? handleResetQuiz : undefined}
          quizStep={quizStep}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center justify-center relative z-10 w-full">
          <div ref={pageTransitionRef} className="w-full">
            {/* TAB 1: QUIZ FLOW */}
            {activeTab === 'quiz' && (
              <>
                {quizStep === 'intro' && (
                  <IntroView 
                    onStartQuiz={handleStartQuiz} 
                    onNavigate={handleNavigate} 
                  />
                )}

                {quizStep === 'question' && (
                  <QuizSection
                    onComplete={handleQuizComplete}
                    onReset={handleResetQuiz}
                  />
                )}

                {quizStep === 'result' && (
                  <ResultView
                    answers={answers}
                    onRestart={handleResetQuiz}
                    onOpenProjects={() => handleNavigate('projects')}
                    onOpenAbout={() => handleNavigate('about')}
                  />
                )}
              </>
            )}

            {/* TAB 2 & 3: INTEGRATED ABOUT ME & PROJECTS PAGE */}
            {(activeTab === 'about' || activeTab === 'projects') && (
              <AboutPage
                onBackToQuiz={() => handleNavigate('quiz')}
                initialSection={activeTab === 'projects' ? 'projects' : 'about'}
                onNavigateToProjects={() => handleNavigate('projects')}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}