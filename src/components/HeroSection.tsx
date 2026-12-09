import React from 'react';
import { ArrowRight, BookOpenCheck } from 'lucide-react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#03409B]">
      {/* Full-width Banner Container */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Institutional Photograph */}
        <div className="absolute inset-0">
          <SafeImage
            src="/assets/aistudio/tg_image_2082935587_0eca0e1f.png"
            alt={UI_COPY.orgName[lang]}
            className="w-full h-full object-cover object-center"
          />
          {/* Primary Blue-Red Brand Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(3, 64, 155, 0.92) 0%, rgba(18, 60, 131, 0.84) 52%, rgba(199, 21, 17, 0.78) 100%)',
            }}
          />
          {/* Subtle Architectural Grid Accent */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-white/90 mb-3 flex items-center gap-2.5">
              <span className="inline-block w-6 h-0.5 bg-[#C71511]" aria-hidden="true" />
              <span>{UI_COPY.orgName[lang]}</span>
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.2] tracking-tight mb-5">
              {UI_COPY.hero.welcome[lang]}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
              {UI_COPY.hero.intro[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="px-6 py-3.5 rounded-lg bg-[#C71511] hover:bg-[#a9110e] text-white font-semibold text-sm inline-flex items-center gap-2.5 shadow-md transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('research')}
                className="px-6 py-3.5 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm inline-flex items-center gap-2.5 backdrop-blur-xs transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <BookOpenCheck className="w-4 h-4" />
                <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
