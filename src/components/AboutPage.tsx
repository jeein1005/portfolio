import React, { useEffect, useRef } from 'react';
import { ProfileCard } from './about/ProfileCard';
import { TechStackCard } from './about/TechStackCard';
import { CareerCard } from './about/CareerCard';
import { ContactCard } from './about/ContactCard';
import { ProjectsSection } from './about/ProjectsSection';

interface AboutPageProps {
  onBackToQuiz: () => void;
  initialSection?: 'about' | 'projects';
  onNavigateToProjects?: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  initialSection = 'about',
}) => {
  useEffect(() => {
    if (initialSection === 'projects') {
      const timer = setTimeout(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [initialSection]);

  return (
    <div className="relative z-10 w-full max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 pt-20 pb-20 flex flex-col items-center">
      {/* Page Header */}
      <div className="text-center mb-8 sm:mb-12 relative">
        <h1 className="text-title retro-3d-title font-black tracking-tight mb-2 uppercase flex items-center justify-center flex-wrap">
          <span className="animate-breathe-slow [--motion-breathe-distance:10px] [animation-duration:5000ms] mx-3 md:mx-5">
            ABOUT
          </span>
          <span className="animate-breathe-slow [--motion-breathe-distance:6px] mx-3 md:mx-5">
            ME
          </span>
        </h1>
      </div>

      {/* Bento Grid Layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-6">
        <ProfileCard />
        <TechStackCard />
        <CareerCard />
        <ContactCard />
      </div>

      {/* Featured Projects */}
      <ProjectsSection />
    </div>
  );
};