import React from 'react';
import { BRAND_PROJECTS } from '../../data/portfolioData';
import { FlipCard } from '../FlipCard';

export const ProjectsSection: React.FC = () => {
  return (
    <>
      <div className="text-center mt-16 sm:mt-20 mb-8 sm:mb-12 relative">
        <h1 className="text-title retro-3d-title font-black tracking-tight mb-2 uppercase flex items-center justify-center flex-wrap">
          <span className="animate-breathe-slow mx-3 md:mx-5">PROJECTS</span>
        </h1>
      </div>

      <div id="projects" className="w-full scroll-mt-24 relative flex flex-col justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10 text-left my-auto">
          {BRAND_PROJECTS.map((item, index) => (
            <FlipCard
              key={item.id ?? item.title ?? index}
              backFrameColor="#FF1E1E"
              frontContent={
                <div className="flex flex-col justify-between h-full text-center py-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3 className="relative font-bold my-auto px-1">
                    <img
                      src={item.logo}
                      alt={`${item.title} 로고`}
                      className={`block mx-auto object-contain ${item.logoHeightClass}`}
                    />
                  </h3>
                  <div>
                    <span className="inline-block text-[10px] border px-2.5 py-0.5 rounded-full font-medium">
                      {item.roleType}
                    </span>
                  </div>
                </div>
              }
              backContent={
                <div className="flex flex-col justify-center h-full text-center">
                  <h5 className="text-[10px] font-bold text-[#FF1E1E] uppercase tracking-widest mb-2">
                    {item.category}
                  </h5>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed break-keep">
                    {item.description}
                  </p>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </>
  );
};