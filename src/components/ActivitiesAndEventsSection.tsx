import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ActivityItem, Language } from '../types/institution';
import { ACTIVITIES } from '../data/institutionData';
import { SafeImage } from './SafeImage';

interface ActivitiesAndEventsSectionProps {
  lang: Language;
  onSelectActivity: (activity: ActivityItem) => void;
}

export const ActivitiesAndEventsSection: React.FC<ActivitiesAndEventsSectionProps> = ({
  lang,
  onSelectActivity,
}) => {
  const leadActivity = ACTIVITIES[0];
  const otherActivities = ACTIVITIES.slice(1);

  return (
    <section id="activities-events" className="py-16 lg:py-24 bg-white border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
            {lang === 'en' ? '05 · Activities & Events' : '៥. សកម្មភាព និងព្រឹត្តិការណ៍'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {lang === 'en' ? 'Activities & Events' : 'សកម្មភាព និងព្រឹត្តិការណ៍'}
          </h2>
          <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
            {lang === 'en'
              ? 'Technical workshops, research cooperation signings, cybersecurity trainings, and defense prototyping showcases.'
              : 'សិក្ខាសាលាបច្ចេកទេស កិច្ចសហប្រតិបត្តិការស្រាវជ្រាវ វគ្គបណ្តុះបណ្តាលជំនាញ និងវេទិកាបង្ហាញសមិទ្ធផលរបស់ ម.ស.ក.។'}
          </p>
        </div>

        {/* Field & Institutional Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 bg-[#F4F7FC]/60 border border-[#E5EAF3] rounded-xl overflow-hidden flex flex-col justify-between group">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#03409B]/5">
              <SafeImage
                src={leadActivity.image}
                alt={leadActivity.title[lang]}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/65 mb-3 tabular-nums">
                  <span className="font-semibold text-[#03409B]">{leadActivity.location[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'en' ? leadActivity.date : leadActivity.dateKm}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                  {leadActivity.title[lang]}
                </h3>

                <p className="text-sm sm:text-base text-[#263449]/75 leading-relaxed mb-6">
                  {leadActivity.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5EAF3] flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => onSelectActivity(leadActivity)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#03409B] hover:text-[#C71511] transition-colors cursor-pointer"
                >
                  <span>{lang === 'en' ? 'View Details' : 'មើលព័ត៌មានលម្អិត'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {otherActivities.map((act) => (
              <article
                key={act.id}
                className="bg-white border border-[#E5EAF3] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 hover:shadow-sm transition-shadow duration-200 flex-1"
              >
                <div className="sm:w-36 aspect-[4/3] sm:aspect-auto sm:h-full rounded-lg overflow-hidden shrink-0 bg-[#03409B]/5">
                  <SafeImage
                    src={act.image}
                    alt={act.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/65 mb-1.5 tabular-nums">
                      <span className="font-semibold text-[#03409B]">{act.location[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'en' ? act.date : act.dateKm}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#263449] leading-snug mb-2">
                      {act.title[lang]}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#263449]/75 line-clamp-2 leading-relaxed">
                      {act.description[lang]}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#E5EAF3]/60 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectActivity(act)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#03409B] hover:text-[#C71511] transition-colors cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'View Details' : 'មើលព័ត៌មានលម្អិត'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
