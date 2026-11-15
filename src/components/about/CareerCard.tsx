import React from 'react';
import { CAREER_DATA } from '../../data/portfolioData';
import { BentoCard } from './BentoCard';

export const CareerCard: React.FC = () => {
  return (
    <BentoCard
      className="lg:col-span-1"
      subtitle="WORK TIMELINE"
      title="CAREER"
      footerText="Total 10+ Years Dedicated UI/UX Publishing"
    >
      <div className="space-y-3 text-left">
        {CAREER_DATA.map((career, idx) => (
          <div
            key={`${career.company}-${idx}`}
            className="bg-white/85 border border-black/70 rounded-xl px-4 py-3 relative"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-bold text-xs sm:text-sm text-slate-900">
                {career.company}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold bg-[#fef08a] border border-black/80 px-2 py-0.5 rounded-full text-black shrink-0">
                {career.period}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-600 leading-snug">
              {career.description}
            </p>
          </div>
        ))}
      </div>
    </BentoCard>
  );
};