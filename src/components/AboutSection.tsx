import React from 'react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  lang: Language;
  onOpenCharter?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section id="about" className="m-0 py-12 bg-white border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Institutional Photography & Caption */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative flex-1 min-h-[340px] rounded-xl overflow-hidden border border-[#E5EAF3] bg-[#F4F7FC]">
              <SafeImage
                src="/assets/aistudio/dric-logo-BdlSiQQ2_07a8640d.png"
                alt={
                  lang === 'en'
                    ? 'Defense Research and Innovation Center (M.S.K.) Logo'
                    : 'និមិត្តសញ្ញា មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'
                }
                className="w-full h-full lg:absolute lg:inset-0 object-contain p-6 sm:p-8 bg-white"
              />
            </div>
          </div>

          {/* Right Column: About M.S.K. Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight mb-4">
                {UI_COPY.sections.about.title[lang]}
              </h2>

              <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed mb-5">
                {UI_COPY.sections.about.introText[lang]}
              </p>

              <div className="pb-6 mb-6 border-b border-[#E5EAF3]">
                <h3 className="text-sm font-bold text-[#03409B] mb-2">
                  {UI_COPY.sections.about.historyTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#263449]/80 leading-relaxed">
                  {UI_COPY.sections.about.historyText[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
