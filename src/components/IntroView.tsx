import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { DaisyFlower, RetroSmiley, SparkleStar, Rainbow } from './FloatingStickers';

interface IntroViewProps {
  onStartQuiz: () => void;
  onNavigate: (tab: 'quiz' | 'projects' | 'about') => void;
}

export const IntroView: React.FC<IntroViewProps> = ({ onStartQuiz, onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 w-full h-dvh overflow-hidden">
      {/* Decorative Stickers positioned around the hero like in the screenshots */}
      <div className="absolute top-14 left-6 md:left-12">
        <DaisyFlower size={194} className="animate-spin-slow" />
      </div>
      <div className="absolute top-40 left-1/2 md:top-60 lg:left-1/2 lg:ml-100">
        <RetroSmiley size={64} />
      </div>
      <div className="absolute z-5 bottom-30 left-40 md:left-40">
        <RetroSmiley size={80} />
      </div>
      <div className="absolute bottom-20 right-1 md:right-100 [--motion-pulse-offset:0.15;]">
        <SparkleStar size={48} className="animate-float-pulse" />
      </div>
      <div className="absolute top-4 right-1/2">
        <SparkleStar size={40} className="animate-float-pulse" />
      </div>
      <div className="absolute top-60 left-150">
        <SparkleStar size={30} className="animate-float-pulse [--motion-pulse-offset:0.12;]" />
      </div>
      <div className="absolute bottom-1/2 left-8 md:left-20">
        <SparkleStar size={28} className="animate-float-pulse" />
      </div>
      <div className="absolute bottom-50 left-8 md:left-100">
        <SparkleStar size={68} className="animate-float-pulse" />
      </div>
      <div className="absolute top-80 left-1/2 ml-40 md:ml-180">
        <SparkleStar size={66} className="animate-float-pulse [--motion-pulse-offset:0.12;]" />
      </div>
      <div className="absolute bottom-30 right-10 md:right-24 [transform:rotate(45deg)]">
        <DaisyFlower size={144} className="animate-spin-slow" />
      </div>
      <div className="absolute -bottom-10 -left-10 md:left-auto md:mr-40 2xl:-bottom-20 2xl:right-1/2 2xl:mr-100">
        <Rainbow size={673} />
      </div>
      <div className="absolute hidden md:block md:-top-5 md:-right-10 2xl:-top-40 2xl:right-auto 2xl:left-1/2 2xl:ml-60 sticker-rainbow">
        <Rainbow size={875} />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 pt-20 pb-16 md:px-0 min-h-full flex flex-col justify-center items-center">
        {/* Intro Header */}
        <div className="text-center mb-8 relative">
          <h1
            ref={headlineRef}
            className="text-title retro-3d-title font-serif-title tracking-tight uppercase flex items-center justify-center flex-wrap gap-x-2 sm:gap-x-4"
          >
            <span className="animate-breathe-slow [--motion-breathe-distance:10px] [animation-duration:5000ms]">SENSE</span>
            
            <span className="retro-script-word font-script mr-1 sm:mr-3 select-none animate-breathe-slow [--motion-breathe-distance:8px] [animation-duration:7000ms] [animation-delay:500ms]">
              Of
            </span>

            <span className="animate-breathe-slow">DEV</span>
          </h1>

          <p className="font-sans-body text-sm md:text-base text-slate-800 font-medium max-w-xl mx-auto leading-relaxed mt-8">
            시각적인 편안함과 안정적인 기능.<br />
            사용자와 맞닿는 화면을 세심하게 빚어내는&nbsp;
            <br className="sm:hidden" />
            UI/UX 개발자의 포트폴리오입니다.
          </p>
        </div>

        {/* Big Action Button */}
        <button
          onClick={() => {
            onNavigate('about');
          }}
          className="group relative inline-flex items-center justify-center gap-2 bg-[#FFC7E9] hover:bg-[#FFE3F4] text-slate-950 font-bold text-sm sm:text-base px-6 sm:px-10 py-3 rounded-full border-2 border-black shadow-[2px_2px_0_#000] hover:shadow-[3px_3px_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#000] transition-all cursor-pointer"
        >
          <span>About Me</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
