import React from 'react';
import { BentoCard } from './BentoCard';

const TECH_SECTIONS = [
  {
    title: 'Tech Stack',
    colorClass: 'text-pink-700',
    items: [
      'React', 'JavaScript', 'HTML', 'PUG', 'Tailwind CSS', 'SASS / SCSS',
      'CSS3', 'Bootstrap', 'Vite', 'Webpack', 'GSAP', 'Lottie',
      'Swiper.js', 'Axios', 'Ajax',
    ],
  },
  {
    title: 'Core Engineering Features',
    colorClass: 'text-emerald-700',
    items: [
      'semantic HTML', 'Web Accessibility', 'cross-browser compatibility',
      'Responsive Web (Modern)', 'SEO', 'Web Performance Optimization', 'PWA (Progressive Web App)',
    ],
  },
  {
    title: 'Tools & Others',
    colorClass: 'text-indigo-700',
    items: [
      'Figma', 'Adobe Photoshop', 'Zeplin', 'VS Code', 'Web Storm',
      'Git / GitHub', 'Bitbucket', 'Jira', 'Confluence', 'Slack',
    ],
  },
];

export const TechStackCard: React.FC = () => {
  return (
    <BentoCard
      className="lg:col-span-full"
      subtitle="SKILLS & ENVIRONMENT"
      title="TECH STACK & TOOLS"
      footerText="Frontend Architecture · Standard Web Practices · Design Ops"
    >
      <div className="space-y-3 text-left">
        {TECH_SECTIONS.map((section) => (
          <div
            key={section.title}
            className="bg-white/80 border border-black/70 rounded-xl px-4 py-3"
          >
            <div className={`text-xs sm:text-sm font-bold uppercase tracking-wider mb-2.5 ${section.colorClass}`}>
              {section.title}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {section.items.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-bold bg-slate-100 border border-slate-400 px-2.5 py-1 rounded-md text-slate-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
};