import React from 'react';
import { ArrowRight, BookOpenCheck, Building2, Clock, MapPin, Phone } from 'lucide-react';
import { Language } from '../types/institution';
import { IMAGES, UI_COPY } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const ribbonIcons = [Clock, MapPin, Building2, Phone];

  return (
    <section id="home" className="relative overflow-hidden bg-[#03409B]">
      {/* Full-width Banner Container */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Institutional Photograph */}
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroCampus}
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

      {/* Operational Info Strip (4-Column Full-Width Row Below Hero) */}
      <div className="relative z-10 bg-white border-b border-[#E5EAF3]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5EAF3]">
            {UI_COPY.hero.ribbon.map((item, idx) => {
              const Icon = ribbonIcons[idx];
              return (
                <div key={idx} className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] flex items-center justify-center text-[#03409B] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#263449]/65">{item.label[lang]}</p>
                    <p className="text-sm font-semibold text-[#263449] tabular-nums truncate mt-0.5">
                      {item.value[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
