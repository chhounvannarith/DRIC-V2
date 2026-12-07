import React from 'react';
import { CheckCircle2, Compass, Eye } from 'lucide-react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';

interface VisionMissionSectionProps {
  lang: Language;
}

export const VisionMissionSection: React.FC<VisionMissionSectionProps> = ({ lang }) => {
  const visionText = {
    en: 'To become a leading national center of excellence in defense technology research, innovation, and engineering in Cambodia, fostering self-reliance, modernizing national defense capabilities, and safeguarding national security in the digital era.',
    km: 'ក្លាយជាមជ្ឈមណ្ឌលជាតិឈានមុខគេប្រកបដោយឧត្តមភាព ក្នុងការស្រាវជ្រាវ នវានុវត្តន៍បច្ចេកវិទ្យា និងវិស្វកម្មក្នុងវិស័យការពារជាតិ នៅកម្ពុជា ដើម្បីជំរុញភាពម្ចាស់ការ ធ្វើទំនើបកម្មសមត្ថភាពការពារជាតិ និងធានាសន្តិសុខជាតិក្នុងយុគសម័យឌីជីថល។',
  };

  const missionLead = {
    en: 'Grounded in our core mandate and responsibilities, we are committed to executing:',
    km: 'ដោយផ្អែកលើតួនាទី និងភារកិច្ចស្នូល យើងប្តេជ្ញាចិត្តអនុវត្ត៖',
  };

  const missionItems = [
    {
      title: {
        en: 'Defense Research and Innovation:',
        km: 'ការស្រាវជ្រាវ និងនវានុវត្តន៍ការពារជាតិ៖',
      },
      desc: {
        en: 'Researching, developing, and innovating defense technologies to meet operational needs and technological transformation.',
        km: 'ស្រាវជ្រាវ អភិវឌ្ឍ និងនវានុវត្តបច្ចេកវិទ្យាក្នុងវិស័យការពារជាតិ ដើម្បីឆ្លើយតបនឹងតម្រូវការប្រតិបត្តិការ និងបរិវត្តកម្មបច្ចេកវិទ្យា។',
      },
    },
    {
      title: {
        en: 'Infrastructure and Human Capital Development:',
        km: 'ការអភិវឌ្ឍហេដ្ឋារចនាសម្ព័ន្ធ និងមូលធនមនុស្ស៖',
      },
      desc: {
        en: 'Participating in developing research and development infrastructure and human capital to elevate and modernize the defense innovation system.',
        km: 'ចូលរួមអភិវឌ្ឍហេដ្ឋារចនាសម្ព័ន្ធ និងមូលធនមនុស្សសម្រាប់ការស្រាវជ្រាវ និងអភិវឌ្ឍ ដើម្បីលើកកម្ពស់និងទំនើបកម្មប្រព័ន្ធនវានុវត្តន៍ការពារជាតិ។',
      },
    },
    {
      title: {
        en: 'Strengthening Cooperation:',
        km: 'ការពង្រឹងកិច្ចសហប្រតិបត្តិការ៖',
      },
      desc: {
        en: 'Cooperating with national and international R&D institutions, as well as agencies, units, institutes, academic establishments, R&D centers, and the private sector to advance and strengthen research and innovation.',
        km: 'សហប្រតិបត្តិការជាមួយស្ថាប័នស្រាវជ្រាវនិងអភិវឌ្ឍន៍ជាតិនិងអន្តរជាតិ ព្រមទាំងសហការជាមួយស្ថាប័ន អង្គភាព វិទ្យាស្ថាន គ្រឹះស្ថាន មជ្ឈមណ្ឌលស្រាវជ្រាវនិងអភិវឌ្ឍន៍ និងវិស័យឯកជន ដើម្បីជំរុញនិងពង្រឹងការស្រាវជ្រាវនិងនវានុវត្តន៍។',
      },
    },
  ];

  return (
    <section id="vision" className="py-16 lg:py-24 bg-[#F4F7FC] border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
            {UI_COPY.sections.visionMission.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {lang === 'en' ? 'Vision & Mission' : 'ចក្ខុវិស័យ និងបេសកកម្ម'}
          </h2>
        </div>

        {/* Two Cards: ១. ចក្ខុវិស័យ & ២. បេសកកម្ម */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* ១. ចក្ខុវិស័យ */}
          <article className="lg:col-span-5 rounded-xl brand-gradient-bg text-white p-7 sm:p-9 flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-4">
                {lang === 'en' ? '1. Vision' : '១. ចក្ខុវិស័យ'}
              </h3>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                {visionText[lang]}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/20 text-xs text-white/80">
              {lang === 'en'
                ? 'Center for Defense Research and Innovation (M.S.K.)'
                : 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'}
            </div>
          </article>

          {/* ២. បេសកកម្ម */}
          <article className="lg:col-span-7 bg-white border border-[#E5EAF3] rounded-xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#C71511] text-white flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#03409B]">
                  {lang === 'en' ? '2. Mission' : '២. បេសកកម្ម'}
                </h3>
              </div>

              <p className="text-sm sm:text-base font-semibold text-[#263449] mb-4">
                {missionLead[lang]}
              </p>

              <ul className="space-y-4">
                {missionItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 pb-4 last:pb-0 border-b last:border-b-0 border-[#E5EAF3]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#03409B] shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed">
                      <strong className="font-semibold text-[#03409B]">
                        {item.title[lang]}
                      </strong>{' '}
                      {item.desc[lang]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
