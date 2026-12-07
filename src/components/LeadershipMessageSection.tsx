import React from 'react';
import { Quote } from 'lucide-react';
import { Language } from '../types/institution';
import { IMAGES, LEADERSHIP_MESSAGE, UI_COPY } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface LeadershipMessageSectionProps {
  lang: Language;
}

export const LeadershipMessageSection: React.FC<LeadershipMessageSectionProps> = ({ lang }) => {
  return (
    <section id="message" className="py-16 lg:py-24 bg-white border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
            {UI_COPY.sections.leadershipMessage.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {UI_COPY.sections.leadershipMessage.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
            {UI_COPY.sections.leadershipMessage.subtitle[lang]}
          </p>
        </div>

        <div className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
          {/* Official Director Portrait */}
          <div className="lg:col-span-4 bg-[#03409B]/5 relative min-h-[340px] flex flex-col justify-end">
            <SafeImage
              src={IMAGES.directorPortrait}
              alt={LEADERSHIP_MESSAGE.signOff.title[lang]}
              className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
            />
            <div className="relative z-10 lg:mt-auto p-6 bg-gradient-to-t from-[#021B44]/95 via-[#021B44]/75 to-transparent text-white">
              <p className="text-xs font-semibold text-[#FCA5A5] mb-1">
                {LEADERSHIP_MESSAGE.greeting[lang]}
              </p>
              <p className="text-sm sm:text-base font-bold leading-snug">
                {LEADERSHIP_MESSAGE.signOff.title[lang]}
              </p>
            </div>
          </div>

          {/* Formal Message Prose */}
          <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 bg-white flex flex-col justify-between">
            <div>
              {/* Pull Quote */}
              <div className="pb-6 mb-6 border-b border-[#E5EAF3]">
                <Quote className="w-7 h-7 text-[#C71511] mb-3" />
                <blockquote className="text-lg sm:text-xl font-semibold text-[#03409B] leading-relaxed">
                  {LEADERSHIP_MESSAGE.quote[lang]}
                </blockquote>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#263449]/85 leading-relaxed max-w-3xl">
                {LEADERSHIP_MESSAGE.paragraphs.map((p, idx) => (
                  <p key={idx}>{p[lang]}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E5EAF3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#03409B]">
                  {LEADERSHIP_MESSAGE.signOff.name[lang]}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#263449]/80 mt-0.5">
                  {LEADERSHIP_MESSAGE.signOff.title[lang]}
                </p>
              </div>
              <p className="text-xs font-medium text-[#263449]/60 tabular-nums">
                {LEADERSHIP_MESSAGE.signOff.date[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
