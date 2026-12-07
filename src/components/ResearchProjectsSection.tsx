import React from 'react';
import { ArrowRight, Cpu, Layers, ShieldAlert, Wrench } from 'lucide-react';
import { Language, ResearchProject } from '../types/institution';
import { RESEARCH_PROJECTS, UI_COPY } from '../data/institutionData';

interface ResearchProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: ResearchProject) => void;
}

const PROJECT_ICONS = [ShieldAlert, Cpu, Layers, Wrench];

export const ResearchProjectsSection: React.FC<ResearchProjectsSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  return (
    <section id="research" className="py-16 lg:py-24 bg-[#F4F7FC] border-b border-[#E5EAF3]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
            {UI_COPY.sections.research.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {UI_COPY.sections.research.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
            {UI_COPY.sections.research.subtitle[lang]}
          </p>
        </div>

        {/* Desktop & Tablet: Authoritative 3-Column Research Matrix */}
        <div className="hidden md:block bg-white border border-[#E5EAF3] rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="brand-gradient-bg text-white">
                  <th
                    scope="col"
                    className="py-4 px-6 text-xs sm:text-sm font-bold tracking-wide w-[28%]"
                  >
                    <div>{lang === 'km' ? 'ផ្នែកជំនាញ' : 'Division'}</div>
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-6 text-xs sm:text-sm font-bold tracking-wide w-[37%]"
                  >
                    <div>
                      {lang === 'km'
                        ? 'វិស័យ / គម្រោងស្រាវជ្រាវសំខាន់ៗ'
                        : 'Key Research Areas & Projects'}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-6 text-xs sm:text-sm font-bold tracking-wide w-[35%]"
                  >
                    <div>{lang === 'km' ? 'គោលដៅសំខាន់' : 'Core Objectives'}</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF3]">
                {RESEARCH_PROJECTS.map((project, idx) => {
                  const Icon = PROJECT_ICONS[idx % PROJECT_ICONS.length];
                  return (
                    <tr
                      key={project.id}
                      onClick={() => onSelectProject(project)}
                      className="hover:bg-[#F4F7FC]/80 transition-colors cursor-pointer group align-top"
                    >
                      <td className="py-5 px-6">
                        <div className="flex items-start gap-3">
                          <span className="w-9 h-9 rounded-lg bg-[#03409B]/10 text-[#03409B] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#03409B] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div>
                            <span className="text-[11px] font-semibold text-[#C71511] tabular-nums block mb-1">
                              0{idx + 1} · {project.code}
                            </span>
                            <div className="text-sm sm:text-base font-bold text-[#03409B] leading-snug">
                              {project.division[lang]}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-5 px-6">
                        <p className="text-sm sm:text-[15px] font-semibold text-[#263449] leading-relaxed">
                          {project.title[lang]}
                        </p>
                      </td>

                      <td className="py-5 px-6">
                        <p className="text-sm text-[#263449]/85 leading-relaxed mb-3">
                          {project.summary[lang]}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C71511] group-hover:text-[#03409B] transition-colors">
                          <span>{UI_COPY.sections.research.viewDetails[lang]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-4">
          {RESEARCH_PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[idx % PROJECT_ICONS.length];
            return (
              <article
                key={project.id}
                className="bg-white border border-[#E5EAF3] rounded-xl p-5 shadow-xs"
              >
                <div className="flex items-start gap-3 pb-4 mb-4 border-b border-[#E5EAF3]">
                  <span className="w-9 h-9 rounded-lg bg-[#03409B]/10 text-[#03409B] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold text-[#C71511] tabular-nums block mb-0.5">
                      0{idx + 1} · {project.code}
                    </span>
                    <h3 className="text-base font-bold text-[#03409B] leading-snug">
                      {project.division[lang]}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-[#263449]/60 mb-1">
                      {lang === 'km'
                        ? 'វិស័យ / គម្រោងស្រាវជ្រាវសំខាន់ៗ'
                        : 'Key Research Areas & Projects'}
                    </p>
                    <p className="text-sm font-semibold text-[#263449] leading-relaxed">
                      {project.title[lang]}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#263449]/60 mb-1">
                      {lang === 'km' ? 'គោលដៅសំខាន់' : 'Core Objectives'}
                    </p>
                    <p className="text-sm text-[#263449]/85 leading-relaxed">
                      {project.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5EAF3] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C71511] hover:text-[#03409B] transition-colors cursor-pointer"
                  >
                    <span>{UI_COPY.sections.research.viewDetails[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
