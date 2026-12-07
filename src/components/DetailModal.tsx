import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import {
  ActivityItem,
  AnnouncementItem,
  EventItem,
  GalleryItem,
  Language,
  NewsArticle,
  ResearchProject,
} from '../types/institution';
import { ANNOUNCEMENTS, GALLERY_ITEMS } from '../data/institutionData';
import { SafeImage } from './SafeImage';

export type ModalState =
  | { type: 'announcement'; item: AnnouncementItem }
  | { type: 'allAnnouncements' }
  | { type: 'event'; item: EventItem }
  | { type: 'activity'; item: ActivityItem }
  | { type: 'news'; item: NewsArticle }
  | { type: 'gallery'; item: GalleryItem }
  | { type: 'project'; item: ResearchProject }
  | { type: 'charter' }
  | { type: 'legal'; doc: 'privacy' | 'terms' }
  | null;

interface DetailModalProps {
  lang: Language;
  modal: ModalState;
  onClose: () => void;
  onChangeModal: (next: ModalState) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  lang,
  modal,
  onClose,
  onChangeModal,
}) => {
  const [registeredEventId, setRegisteredEventId] = useState<string | null>(null);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (modal.type === 'gallery') {
        const idx = GALLERY_ITEMS.findIndex((g) => g.id === modal.item.id);
        if (e.key === 'ArrowRight' && idx >= 0) {
          const next = GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length];
          onChangeModal({ type: 'gallery', item: next });
        }
        if (e.key === 'ArrowLeft' && idx >= 0) {
          const prev = GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
          onChangeModal({ type: 'gallery', item: prev });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose, onChangeModal]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#021638]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E5EAF3] rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-[#E5EAF3] flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#03409B] tracking-wide">
            {modal.type === 'announcement' && modal.item.referenceNo}
            {modal.type === 'allAnnouncements' &&
              (lang === 'en' ? 'Official Announcements Archive' : 'បណ្ណសារសេចក្ដីជូនដំណឹងទាំងអស់')}
            {modal.type === 'event' &&
              (lang === 'en' ? 'Institutional Event Brief' : 'ព័ត៌មានលម្អិតព្រឹត្តិការណ៍')}
            {modal.type === 'activity' &&
              (lang === 'en' ? 'Institutional Activity Report' : 'របាយការណ៍សកម្មភាពស្ថាប័ន')}
            {modal.type === 'news' &&
              (lang === 'en' ? 'Press & Policy Dispatch' : 'ព័ត៌មាន និងអត្ថបទវិភាគ')}
            {modal.type === 'gallery' && modal.item.categoryLabel[lang]}
            {modal.type === 'project' && modal.item.code}
            {modal.type === 'charter' &&
              (lang === 'en' ? 'M.S.K Institutional Mandate & Charter' : 'អាណត្តិ និងលក្ខន្តិកៈរបស់ ម.ស.ក')}
            {modal.type === 'legal' &&
              (modal.doc === 'privacy'
                ? lang === 'en'
                  ? 'Privacy Policy'
                  : 'គោលការណ៍ឯកជនភាព'
                : lang === 'en'
                  ? 'Terms & Conditions'
                  : 'លក្ខខណ្ឌប្រើប្រាស់')}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close modal' : 'បិទ'}
            className="w-9 h-9 rounded-lg bg-[#F4F7FC] hover:bg-[#E5EAF3] text-[#263449] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {modal.type === 'announcement' && (
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/70 mb-3 tabular-nums">
                <span className="font-semibold text-[#03409B]">{modal.item.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
                {modal.item.isUrgent && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#C71511]">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Urgent Notice' : 'បន្ទាន់'}
                    </span>
                  </>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {modal.item.title[lang]}
              </h3>

              <p className="text-xs font-medium text-[#263449]/65 pb-4 mb-5 border-b border-[#E5EAF3]">
                {lang === 'en' ? 'Issued by: ' : 'ចេញផ្សាយដោយ៖ '}
                {modal.item.issuer[lang]}
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#263449]/85 leading-relaxed">
                {modal.item.fullText.map((para, i) => (
                  <p key={i}>{para[lang]}</p>
                ))}
              </div>
            </div>
          )}

          {modal.type === 'allAnnouncements' && (
            <div className="space-y-4">
              {ANNOUNCEMENTS.map((ann) => (
                <div
                  key={ann.id}
                  className="p-4 sm:p-5 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/65 mb-1 tabular-nums">
                      <span className="font-semibold text-[#03409B]">{ann.referenceNo}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ann.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'en' ? ann.date : ann.dateKm}</span>
                      {ann.isUrgent && (
                        <span className="text-[#C71511] font-semibold">
                          · {lang === 'en' ? 'Urgent' : 'បន្ទាន់'}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#263449]">{ann.title[lang]}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangeModal({ type: 'announcement', item: ann })}
                    className="px-4 py-2 rounded-lg bg-[#03409B] text-white text-xs font-semibold hover:bg-[#123C83] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'en' ? 'Read Notice' : 'អានលម្អិត'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {modal.type === 'event' && (
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-[#F4F7FC]">
                <SafeImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="text-xs font-semibold text-[#C71511] block mb-2">
                {modal.item.statusLabel[lang]}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {modal.item.title[lang]}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] text-xs text-[#263449]/80 mb-6 tabular-nums">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#03409B] shrink-0" />
                  <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#03409B] shrink-0" />
                  <span>{modal.item.time[lang]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C71511] shrink-0" />
                  <span>{modal.item.location[lang]}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed mb-6">
                {modal.item.fullDescription[lang]}
              </p>

              <h4 className="text-sm font-bold text-[#03409B] mb-3">
                {lang === 'en' ? 'Program Agenda' : 'របៀបវារៈកម្មវិធី'}
              </h4>
              <ul className="space-y-2 mb-6">
                {modal.item.agenda.map((row, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] text-xs sm:text-sm text-[#263449] tabular-nums"
                  >
                    {row[lang]}
                  </li>
                ))}
              </ul>

              {modal.item.status !== 'completed' && (
                <div>
                  {registeredEventId === modal.item.id ? (
                    <div className="p-4 rounded-xl bg-[#03409B]/10 border border-[#03409B]/30 text-sm font-medium text-[#03409B] flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        {lang === 'en'
                          ? 'Delegate interest logged. Secretariat accreditation instructions have been queued.'
                          : 'ការចុះឈ្មោះចូលរួមត្រូវបានកត់ត្រា។ លេខាធិការដ្ឋាននឹងបញ្ជូនព័ត៌មានបន្ថែមជូនលោកអ្នក។'}
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRegisteredEventId(modal.item.id)}
                      className="px-6 py-3 rounded-lg brand-gradient-bg text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      {lang === 'en' ? 'Request Delegate Registration' : 'ស្នើសុំចុះឈ្មោះចូលរួម'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {modal.type === 'activity' && (
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-[#F4F7FC]">
                <SafeImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/65 mb-2 tabular-nums">
                <span className="font-semibold text-[#03409B]">{modal.item.location[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-4">
                {modal.item.title[lang]}
              </h3>

              <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed mb-4">
                {modal.item.description[lang]}
              </p>
              <p className="text-sm sm:text-base text-[#263449]/80 leading-relaxed">
                {modal.item.details[lang]}
              </p>
            </div>
          )}

          {modal.type === 'news' && (
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-[#F4F7FC]">
                <SafeImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/65 mb-3 tabular-nums">
                <span className="font-semibold text-[#C71511]">{modal.item.category[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? modal.item.date : modal.item.dateKm}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.readTime[lang]}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                {modal.item.title[lang]}
              </h3>

              <p className="text-xs font-medium text-[#263449]/70 pb-4 mb-5 border-b border-[#E5EAF3]">
                {modal.item.author[lang]} · {modal.item.authorRole[lang]}
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#263449]/85 leading-relaxed">
                {modal.item.body.map((p, idx) => (
                  <p key={idx}>{p[lang]}</p>
                ))}
              </div>
            </div>
          )}

          {modal.type === 'gallery' && (
            <div>
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#021638] mb-5">
                <SafeImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-cover"
                />
                {modal.item.mediaType === 'video' && (
                  <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-white p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#C71511] flex items-center justify-center mb-3 shadow-lg">
                      <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                    </div>
                    <p className="text-sm font-semibold">
                      {lang === 'en'
                        ? `Institutional Documentary Clip (${modal.item.duration})`
                        : `វីដេអូឯកសារស្ថាប័ន (${modal.item.duration})`}
                    </p>
                    <p className="text-xs text-white/75 mt-1 max-w-md">
                      {modal.item.caption[lang]}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#263449]">{modal.item.title[lang]}</h3>
                  <p className="text-sm text-[#263449]/75 mt-1">{modal.item.caption[lang]}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous media"
                    onClick={() => {
                      const idx = GALLERY_ITEMS.findIndex((g) => g.id === modal.item.id);
                      const prev =
                        GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
                      onChangeModal({ type: 'gallery', item: prev });
                    }}
                    className="w-9 h-9 rounded-lg border border-[#E5EAF3] hover:border-[#03409B] flex items-center justify-center text-[#263449] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next media"
                    onClick={() => {
                      const idx = GALLERY_ITEMS.findIndex((g) => g.id === modal.item.id);
                      const next = GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length];
                      onChangeModal({ type: 'gallery', item: next });
                    }}
                    className="w-9 h-9 rounded-lg border border-[#E5EAF3] hover:border-[#03409B] flex items-center justify-center text-[#263449] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {modal.type === 'project' && (
            <div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-[#F4F7FC]">
                <SafeImage
                  src={modal.item.image}
                  alt={modal.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#263449]/70 mb-2 tabular-nums">
                <span className="font-semibold text-[#03409B]">{modal.item.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#C71511]">{modal.item.statusLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.item.period[lang]}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#263449] leading-snug mb-3">
                {modal.item.title[lang]}
              </h3>

              <p className="text-xs font-medium text-[#263449]/70 pb-4 mb-5 border-b border-[#E5EAF3]">
                {modal.item.division[lang]} · {modal.item.leadResearcher[lang]}
              </p>

              <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed mb-6">
                {modal.item.summary[lang]}
              </p>

              <h4 className="text-sm font-bold text-[#03409B] mb-2.5">
                {lang === 'en' ? 'Core Research Objectives' : 'គោលបំណងស្នូលនៃការស្រាវជ្រាវ'}
              </h4>
              <ul className="space-y-2 mb-6">
                {modal.item.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] text-xs sm:text-sm text-[#263449] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#03409B] shrink-0 mt-0.5" />
                    <span>{obj[lang]}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-xl bg-[#03409B]/5 border border-[#03409B]/20">
                <h4 className="text-xs font-bold text-[#C71511] mb-1">
                  {lang === 'en' ? 'Key Findings & Institutional Output' : 'លទ្ធផលសំខាន់ៗនៃការសិក្សា'}
                </h4>
                <p className="text-sm text-[#263449]/85 leading-relaxed">
                  {modal.item.findings[lang]}
                </p>
              </div>
            </div>
          )}

          {modal.type === 'charter' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#03409B] mb-2">
                <FileText className="w-5 h-5" />
                <h3 className="text-xl font-bold">
                  {lang === 'en'
                    ? 'M.S.K Establishment Charter & Six-Division Governance'
                    : 'លក្ខន្តិកៈបង្កើត ម.ស.ក និងអភិបាលកិច្ចផ្នែកជំនាញទាំង ៦'}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#263449]/85 leading-relaxed">
                {lang === 'en'
                  ? 'M.S.K operates as an independent public-interest research and capacity-building institution across six specialized technical divisions. Its charter mandates empirical evaluation, open bilingual publication of research findings, and institutional support.'
                  : 'ម.ស.ក ដំណើរការជាស្ថាប័នសិក្សាស្រាវជ្រាវ និងអភិវឌ្ឍន៍សមត្ថភាពឯករាជ្យ តាមរយៈផ្នែកជំនាញទាំង ៦។ លក្ខន្តិកៈកំណត់ឱ្យស្ថាប័នធ្វើការវាយតម្លៃផ្អែកលើភស្តុតាង បោះពុម្ពផ្សាយឯកសារស្រាវជ្រាវជាពីរភាសា និងគាំទ្រការអភិវឌ្ឍស្ថាប័ន។'}
              </p>
              <div className="p-4 rounded-xl bg-[#F4F7FC] border border-[#E5EAF3] text-xs sm:text-sm text-[#263449]/80 space-y-2">
                <p>
                  <strong>{lang === 'en' ? 'Article 4 — Open Publication:' : 'មាត្រា ៤ — ការផ្សព្វផ្សាយបើកចំហ៖'}</strong>{' '}
                  {lang === 'en'
                    ? 'All adopted policy briefs, procurement awards, and annual statistical audits are archived in Khmer and English.'
                    : 'រាល់អត្ថបទគោលនយោបាយ លទ្ធផលលទ្ធកម្ម និងរបាយការណ៍ប្រចាំឆ្នាំ ត្រូវបានរក្សាទុកជាភាសាខ្មែរ និងអង់គ្លេស។'}
                </p>
                <p>
                  <strong>{lang === 'en' ? 'Article 7 — Accountability:' : 'មាត្រា ៧ — គណនេយ្យភាព៖'}</strong>{' '}
                  {lang === 'en'
                    ? 'Operations are audited annually by the Institutional Governing Council.'
                    : 'ប្រតិបត្តិការស្ថាប័នត្រូវបានត្រួតពិនិត្យប្រចាំឆ្នាំដោយក្រុមប្រឹក្សាគោលនយោបាយស្ថាប័ន។'}
                </p>
              </div>
            </div>
          )}

          {modal.type === 'legal' && (
            <div className="space-y-4 text-sm sm:text-base text-[#263449]/85 leading-relaxed">
              <h3 className="text-xl font-bold text-[#03409B]">
                {modal.doc === 'privacy'
                  ? lang === 'en'
                    ? 'Institutional Portal Privacy Policy'
                    : 'គោលការណ៍ឯកជនភាពគេហទំព័រស្ថាប័ន'
                  : lang === 'en'
                    ? 'Portal Terms & Conditions of Use'
                    : 'លក្ខខណ្ឌនៃការប្រើប្រាស់គេហទំព័រ'}
              </h3>
              <p>
                {modal.doc === 'privacy'
                  ? lang === 'en'
                    ? 'Information submitted via the Public Inquiry Desk is utilized solely for responding to official requests, event registration, and public consultation records. Personal contact details are never sold or shared with commercial third parties.'
                    : 'ព័ត៌មានដែលបានផ្ញើតាមរយៈទម្រង់ទំនាក់ទំនងសាធារណៈ ត្រូវបានប្រើប្រាស់សម្រាប់តែការឆ្លើយតបសំណើផ្លូវការ និងការចុះឈ្មោះចូលរួមព្រឹត្តិការណ៍ប៉ុណ្ណោះ។'
                  : lang === 'en'
                    ? 'All public policy briefs, circulars, and research datasets published on this portal may be cited for non-commercial educational and administrative purposes with proper institutional attribution.'
                    : 'រាល់ឯកសារគោលនយោបាយ សារាចរណែនាំ និងទិន្នន័យស្រាវជ្រាវដែលផ្សព្វផ្សាយលើគេហទំព័រនេះ អាចត្រូវបានដកស្រង់សម្រាប់គោលបំណងសិក្សា និងរដ្ឋបាលដោយភ្ជាប់ប្រភពយោងផ្លូវការ។'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
