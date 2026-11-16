import React from 'react';
import { Heart } from 'lucide-react';

interface BentoCardProps {
  subtitle: string;
  title: string;
  footerText: string;
  className?: string;
  children: React.ReactNode;
}

const title3DStyle = {
  textShadow:
    '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 0 #000',
};

const CardCornerHearts: React.FC = () => (
  <>
    <Heart className="w-3.5 h-3.5 fill-black text-black absolute top-3.5 left-3.5 pointer-events-none opacity-90" />
    <Heart className="w-3.5 h-3.5 fill-black text-black absolute top-3.5 right-3.5 pointer-events-none opacity-90" />
    <Heart className="w-3.5 h-3.5 fill-black text-black absolute bottom-3.5 left-3.5 pointer-events-none opacity-90" />
    <Heart className="w-3.5 h-3.5 fill-black text-black absolute bottom-3.5 right-3.5 pointer-events-none opacity-90" />
  </>
);

export const BentoCard: React.FC<BentoCardProps> = ({
  subtitle,
  title,
  footerText,
  className = '',
  children,
}) => {
  return (
    <div
      className={`relative rounded-2xl border-2 border-black bg-gradient-to-b from-white/95 via-[#fff3f7]/90 to-[#ffe7f1]/95 backdrop-blur-md transition-all p-3.5 sm:p-8 flex flex-col justify-between overflow-hidden ${className}`}
    >
      {/* Liquid Glass Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/60 to-transparent rounded-t-2xl" />
      <CardCornerHearts />

      {/* Header */}
      <div>
        <div className="text-center text-[11px] font-semibold text-slate-600 tracking-widest uppercase mb-1">
          {subtitle}
        </div>
        <div className="text-center mb-5">
          <h2
            className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-normal text-[#ff2a5f] tracking-wider uppercase inline-block"
            style={title3DStyle}
          >
            {title}
          </h2>
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 my-auto">{children}</div>

      {/* Footer */}
      <div className="text-center text-[11px] text-slate-700 tracking-wide mt-5 pt-2 border-t border-black/10">
        {footerText}
      </div>
    </div>
  );
};