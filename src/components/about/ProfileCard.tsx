import React, { useState } from 'react';
import { Github, Check, Copy } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/portfolioData';
import { BentoCard } from './BentoCard';

export const ProfileCard: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <BentoCard
      className="lg:col-span-full group"
      subtitle="UI / UX DEVELOPER"
      title="PROFILE"
      footerText="Eom Jeein · 10th Year UI/UX Developer"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
        <div className="relative shrink-0">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-black bg-gradient-to-tr from-pink-200 via-sky-100 to-yellow-100 overflow-hidden flex items-center justify-center relative">
            <img
              src={DEVELOPER_PROFILE.profileImage}
              alt={`${DEVELOPER_PROFILE.name} 프로필 사진`}
              className="w-full h-full object-cover rounded-full filter contrast-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-900/10 to-transparent pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 space-y-3 text-left w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-3 text-xs sm:text-sm font-semibold">
            <div className="bg-white/85 border border-black/80 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-slate-500 font-bold">이름</span>
              <span className="text-slate-950 font-bold text-sm">{DEVELOPER_PROFILE.name}</span>
            </div>
            <div className="bg-white/85 border border-black/80 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-slate-500 font-bold">나이</span>
              <span className="text-slate-950 font-bold text-sm">{DEVELOPER_PROFILE.age}</span>
            </div>
            <div className="bg-white/85 border border-black/80 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-slate-500 font-bold">주소</span>
              <span className="text-slate-950 font-bold text-sm">{DEVELOPER_PROFILE.location}</span>
            </div>
            <div className="bg-white/85 border border-black/80 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-slate-500 font-bold">자격증</span>
              <span className="text-slate-950 font-bold text-sm">{DEVELOPER_PROFILE.certifications}</span>
            </div>
          </div>

          <div className="bg-white/90 border border-black rounded-xl px-4 py-3">
            <p className="whitespace-pre-line break-keep text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
              {DEVELOPER_PROFILE.introduction}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 bg-white border border-black px-3 py-1.5 rounded-full text-xs font-bold text-slate-900 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">복사완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{DEVELOPER_PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={DEVELOPER_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-black text-white border border-black px-3.5 py-1.5 rounded-full text-xs font-bold"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub 프로필</span>
            </a>
          </div>
        </div>
      </div>
    </BentoCard>
  );
};