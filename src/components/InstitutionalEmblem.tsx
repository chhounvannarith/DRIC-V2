import React from 'react';

interface EmblemProps {
  className?: string;
  light?: boolean;
}

export const InstitutionalEmblem: React.FC<EmblemProps> = ({
  className = 'h-10 w-auto',
  light = false,
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${
        light ? 'bg-white rounded-lg px-2.5 py-1.5 shadow-xs' : ''
      }`}
    >
      <img
        src="/assets/aistudio/dric-logo-BdlSiQQ2_07a8640d.png"
        alt="ម.ស.ក · DRIC"
        className={`${className} w-auto object-contain block`}
      />
    </span>
  );
};

interface SealProps {
  initials: string;
  name: string;
}

export const LeadershipMonogramFrame: React.FC<SealProps> = ({ initials, name }) => {
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#03409B] via-[#123C83] to-[#0B2553] text-white select-none"
      role="img"
      aria-label={name}
    >
      <svg
        viewBox="0 0 240 300"
        className="absolute inset-0 w-full h-full opacity-20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="120" cy="130" r="90" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="120" cy="130" r="68" stroke="white" strokeWidth="0.75" />
        <path d="M30 250H210" stroke="white" strokeWidth="1" />
        <path d="M120 20V280" stroke="white" strokeWidth="0.5" opacity="0.5" />
      </svg>
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-2xl font-semibold tracking-wider text-white mb-3">
          {initials}
        </div>
        <div className="w-8 h-0.5 bg-[#C71511] mb-2" />
        <span className="text-[11px] tracking-widest uppercase text-white/75 font-medium">
          Executive Office
        </span>
      </div>
    </div>
  );
};
