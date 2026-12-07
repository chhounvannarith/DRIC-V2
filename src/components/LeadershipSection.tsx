import React, { useState } from 'react';
import { Building, ChevronRight, Users } from 'lucide-react';
import { Language } from '../types/institution';
import { DEPARTMENTS, LEADERSHIP, UI_COPY } from '../data/institutionData';
import { LeadershipMonogramFrame } from './InstitutionalEmblem';
import { SafeImage } from './SafeImage';

interface LeadershipSectionProps {
  lang: Language;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ lang }) => {
  const [view, setView] = useState<'chart' | 'profiles'>('chart');
  const [selectedDeptId, setSelectedDeptId] = useState<string>(DEPARTMENTS[0].id);

  const selectedDept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];

  return (
    <section id="structure" className="py-16 lg:py-24 bg-[#F4F7FC] border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
              {UI_COPY.sections.leadership.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
              {UI_COPY.sections.leadership.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
              {UI_COPY.sections.leadership.subtitle[lang]}
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-white border border-[#E5EAF3] rounded-lg w-fit"
            role="tablist"
            aria-label="Leadership and structure view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'chart'}
              onClick={() => setView('chart')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                view === 'chart' ? 'bg-[#03409B] text-white' : 'text-[#263449]/80 hover:text-[#03409B]'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>{UI_COPY.sections.leadership.chartTab[lang]}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'profiles'}
              onClick={() => setView('profiles')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                view === 'profiles' ? 'bg-[#03409B] text-white' : 'text-[#263449]/80 hover:text-[#03409B]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>{UI_COPY.sections.leadership.profilesTab[lang]}</span>
            </button>
          </div>
        </div>

        {/* Interactive Organization Chart & 6 Specialized Divisions */}
        {view === 'chart' ? (
          <div className="bg-white border border-[#E5EAF3] rounded-xl p-6 sm:p-8 lg:p-10">
            {/* Tier 1: Governing Council & Center Directorate */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-full max-w-lg rounded-xl brand-gradient-bg text-white p-5 text-center shadow-sm">
                <p className="text-xs font-medium text-white/80 mb-1">
                  {lang === 'en' ? 'National Defense Research & Innovation' : 'ស្ថាប័នស្រាវជ្រាវ និងនវានុវត្តន៍'}
                </p>
                <h3 className="text-base sm:text-lg font-bold">
                  {lang === 'en'
                    ? 'Center for Defense Research and Innovation (M.S.K.)'
                    : 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'}
                </h3>
              </div>

              <div className="w-px h-6 bg-[#03409B]/35" aria-hidden="true" />

              <div className="w-full max-w-md rounded-xl border-2 border-[#03409B] bg-[#F4F7FC] p-5 text-center">
                <p className="text-xs font-semibold text-[#C71511] mb-1">
                  {lang === 'en' ? 'Executive Directorate' : 'គណៈគ្រប់គ្រងប្រតិបត្តិ'}
                </p>
                <h4 className="text-base font-bold text-[#03409B]">
                  {lang === 'en' ? 'Office of the Director & 6 Technical Divisions' : 'ថ្នាក់ដឹកនាំ និងផ្នែកជំនាញទាំង ៦'}
                </h4>
              </div>

              <div className="hidden lg:block w-px h-6 bg-[#03409B]/35" aria-hidden="true" />
              <div className="hidden lg:block w-5/6 h-px bg-[#03409B]/35" aria-hidden="true" />
            </div>

            {/* Tier 2: 6 Selectable Technical Divisions (3x2 Balanced Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {DEPARTMENTS.map((dept) => {
                const active = dept.id === selectedDept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'bg-[#03409B] text-white border-[#03409B] shadow-md'
                        : 'bg-[#F4F7FC]/70 text-[#263449] border-[#E5EAF3] hover:border-[#03409B]/50 hover:bg-white'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-xs font-semibold tabular-nums block mb-2 ${
                          active ? 'text-white/80' : 'text-[#C71511]'
                        }`}
                      >
                        {dept.code}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold leading-snug mb-2">
                        {dept.name[lang]}
                      </h4>
                    </div>
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 ${
                        active ? 'text-white/85' : 'text-[#263449]/70'
                      }`}
                    >
                      {dept.mandate[lang]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Tier 3: Selected Technical Division Core Role & Key Duties */}
            <div className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E5EAF3]">
                <div>
                  <span className="text-xs font-semibold text-[#C71511] tabular-nums">
                    {selectedDept.code}
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-[#03409B] mt-0.5">
                    {selectedDept.name[lang]}
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#03409B] tabular-nums">
                  {lang === 'en'
                    ? `${selectedDept.units.length} Key Duties`
                    : `ភារកិច្ចសំខាន់ៗចំនួន ${selectedDept.units.length}`}
                </span>
              </div>

              <div className="bg-white border border-[#E5EAF3] rounded-lg p-4 sm:p-5 mb-6">
                <h5 className="text-xs font-bold text-[#C71511] mb-1.5">
                  {lang === 'en' ? 'Core Role:' : 'តួនាទីស្នូល៖'}
                </h5>
                <p className="text-sm sm:text-base text-[#263449] leading-relaxed font-medium">
                  {selectedDept.mandate[lang]}
                </p>
              </div>

              <h5 className="text-xs font-bold text-[#03409B] mb-3">
                {lang === 'en' ? 'Key Duties:' : 'ភារកិច្ចសំខាន់ៗ៖'}
              </h5>
              <div className="space-y-3">
                {selectedDept.units.map((unit, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5 text-xs sm:text-sm font-medium text-[#263449] leading-relaxed flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded bg-[#03409B]/10 text-[#03409B] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{unit[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Executive Leadership Grid */
          <div className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {LEADERSHIP.map((leader) => (
                <article
                  key={leader.id}
                  className="bg-white border border-[#E5EAF3] rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
                >
                  <div>
                    <div className="aspect-[3/4] bg-[#03409B]/5 overflow-hidden border-b border-[#E5EAF3]">
                      {leader.portrait ? (
                        <SafeImage
                          src={leader.portrait}
                          alt={leader.name[lang]}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <LeadershipMonogramFrame initials={leader.initials} name={leader.name[lang]} />
                      )}
                    </div>

                    <div className="p-5 sm:p-6">
                      <p className="text-xs font-semibold text-[#C71511] mb-1">
                        {leader.position[lang]}
                      </p>
                      <h3 className="text-lg font-bold text-[#263449] leading-snug mb-1.5">
                        {leader.name[lang]}
                      </h3>
                      <p className="text-xs font-medium text-[#03409B] mb-3">
                        {leader.department[lang]}
                      </p>
                      <p className="text-xs sm:text-sm text-[#263449]/75 leading-relaxed">
                        {leader.bio[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-3.5 bg-[#F4F7FC]/60 border-t border-[#E5EAF3] text-xs text-[#263449]/65 tabular-nums">
                    {leader.tenure[lang]}
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-white border border-[#E5EAF3] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#03409B]">
                  {lang === 'en'
                    ? 'Six Specialized Technical Divisions of M.S.K.'
                    : 'ផ្នែកជំនាញទាំង ៦ របស់ ម.ស.ក.'}
                </h3>
                <p className="text-sm text-[#263449]/75 mt-1">
                  {lang === 'en'
                    ? 'Inspect the full organization chart, core roles, and key duties of all 6 divisions.'
                    : 'ពិនិត្យតារាងរចនាសម្ព័ន្ធ តួនាទីស្នូល និងភារកិច្ចសំខាន់ៗរបស់ផ្នែកជំនាញទាំង ៦។'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setView('chart')}
                className="px-5 py-2.5 rounded-lg bg-[#03409B] hover:bg-[#123C83] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{UI_COPY.sections.leadership.chartTab[lang]}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
