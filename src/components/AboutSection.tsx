import React from 'react';
import { ArrowRight, Building2, CheckCircle2, Layers } from 'lucide-react';
import { Language } from '../types/institution';
import { IMAGES, UI_COPY } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  lang: Language;
  onOpenCharter: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang, onOpenCharter }) => {
  const highlights = [
    {
      icon: Building2,
      title: { en: 'Technology & Infrastructure', km: 'បច្ចេកវិទ្យា និងហេដ្ឋារចនាសម្ព័ន្ធ' },
      desc: {
        en: 'Advancing defense research infrastructure and practical technological capabilities.',
        km: 'លើកកម្ពស់សមត្ថភាពបច្ចេកវិទ្យា និងហេដ្ឋារចនាសម្ព័ន្ធស្រាវជ្រាវការពារជាតិ។',
      },
    },
    {
      icon: Layers,
      title: { en: 'Human Capital & Networks', km: 'មូលធនមនុស្ស និងបណ្តាញសហការ' },
      desc: {
        en: 'Collaborating with academic institutions, research centers, and private-sector partners.',
        km: 'សហការជិតស្និទ្ធជាមួយស្ថាប័នសិក្សា មជ្ឈមណ្ឌលស្រាវជ្រាវ និងវិស័យឯកជន។',
      },
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Institutional Photography & Caption */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative flex-1 min-h-[340px] rounded-xl overflow-hidden border border-[#E5EAF3] bg-[#F4F7FC]">
              <SafeImage
                src={IMAGES.aboutHall}
                alt={
                  lang === 'en'
                    ? 'Defense Research and Innovation Center (M.S.K.) Facility'
                    : 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'
                }
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            </div>
            <p className="text-xs text-[#263449]/65 mt-3 italic">
              {lang === 'en'
                ? 'Fig. 1 — Research Library & Innovation Study Hall, M.S.K. (Est. 2026).'
                : 'រូបភាពទី ១ — មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.) បង្កើតឡើងក្នុងឆ្នាំ២០២៦។'}
            </p>
          </div>

          {/* Right Column: About M.S.K. Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
                {UI_COPY.sections.about.kicker[lang]}
              </p>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#03409B] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#263449] flex items-center gap-1.5">
                          <span>{item.title[lang]}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C71511]" />
                        </h4>
                        <p className="text-xs text-[#263449]/75 mt-1 leading-relaxed">
                          {item.desc[lang]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenCharter}
                className="px-6 py-3 rounded-lg brand-gradient-bg text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>{UI_COPY.sections.about.readMore[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
