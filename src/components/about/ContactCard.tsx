import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/portfolioData';
import { BentoCard } from './BentoCard';

export const ContactCard: React.FC = () => {
  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() && !contactMessage.trim()) {
      window.location.href = `mailto:${DEVELOPER_PROFILE.email}?subject=[UI/UX 개발 협업 문의]&body=안녕하세요, 엄지인 개발자님.`;
      return;
    }
    const subject = `[UI/UX 개발 문의] ${contactName || '방문자'}님의 프로젝트 협업 제안`;
    const body = `보낸 분: ${contactName}\n\n문의 내용:\n${contactMessage}`;
    window.location.href = `mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <BentoCard
      className="lg:col-span-1"
      subtitle="GET IN"
      title="CONTACT"
      footerText={DEVELOPER_PROFILE.email}
    >
      <form onSubmit={handleSendEmail} className="space-y-3 text-left">
        <input
          type="text"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          placeholder="성함이나 소속"
          className="w-full bg-white/95 border border-black rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />

        <textarea
          value={contactMessage}
          onChange={(e) => setContactMessage(e.target.value)}
          placeholder="프로젝트 의뢰, 협업 제안, 채용 문의 등 자유롭게 작성해 주세요."
          rows={3}
          className="w-full bg-white/95 border border-black rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none"
        />

        {sentNotice && (
          <div className="text-xs font-bold text-pink-700 bg-pink-100/90 border border-pink-400 rounded-lg p-2 text-center animate-fadeIn">
            이메일 클라이언트가 열립니다!
          </div>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#fef08a] hover:bg-[#fde047] text-slate-950 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border border-black transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send Email</span>
        </button>
      </form>
    </BentoCard>
  );
};