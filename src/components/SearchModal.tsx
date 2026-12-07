import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Language } from '../types/institution';
import {
  ACTIVITIES,
  ANNOUNCEMENTS,
  DEPARTMENTS,
  EVENTS,
  NEWS_ARTICLES,
  RESEARCH_PROJECTS,
} from '../data/institutionData';
import { ModalState } from './DetailModal';

interface SearchModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (modal: ModalState, sectionId?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  lang,
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const results: Array<{
    id: string;
    group: string;
    title: string;
    meta: string;
    action: () => void;
  }> = [];

  RESEARCH_PROJECTS.forEach((p) => {
    if (
      !q ||
      p.title.en.toLowerCase().includes(q) ||
      p.title.km.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q)
    ) {
      results.push({
        id: p.id,
        group: lang === 'en' ? 'Research Project' : 'គម្រោងស្រាវជ្រាវ',
        title: p.title[lang],
        meta: `${p.code} · ${p.statusLabel[lang]}`,
        action: () => onSelectResult({ type: 'project', item: p }),
      });
    }
  });

  ANNOUNCEMENTS.forEach((a) => {
    if (
      !q ||
      a.title.en.toLowerCase().includes(q) ||
      a.title.km.toLowerCase().includes(q) ||
      a.referenceNo.toLowerCase().includes(q)
    ) {
      results.push({
        id: a.id,
        group: lang === 'en' ? 'Announcement' : 'សេចក្ដីជូនដំណឹង',
        title: a.title[lang],
        meta: `${a.referenceNo} · ${lang === 'en' ? a.date : a.dateKm}`,
        action: () => onSelectResult({ type: 'announcement', item: a }),
      });
    }
  });

  EVENTS.forEach((ev) => {
    if (!q || ev.title.en.toLowerCase().includes(q) || ev.title.km.toLowerCase().includes(q)) {
      results.push({
        id: ev.id,
        group: lang === 'en' ? 'Event' : 'ព្រឹត្តិការណ៍',
        title: ev.title[lang],
        meta: `${lang === 'en' ? ev.date : ev.dateKm} · ${ev.location[lang]}`,
        action: () => onSelectResult({ type: 'event', item: ev }),
      });
    }
  });

  ACTIVITIES.forEach((act) => {
    if (!q || act.title.en.toLowerCase().includes(q) || act.title.km.toLowerCase().includes(q)) {
      results.push({
        id: act.id,
        group: lang === 'en' ? 'Activity' : 'សកម្មភាព',
        title: act.title[lang],
        meta: `${lang === 'en' ? act.date : act.dateKm} · ${act.location[lang]}`,
        action: () => onSelectResult({ type: 'activity', item: act }),
      });
    }
  });

  NEWS_ARTICLES.forEach((n) => {
    if (!q || n.title.en.toLowerCase().includes(q) || n.title.km.toLowerCase().includes(q)) {
      results.push({
        id: n.id,
        group: lang === 'en' ? 'News & Media' : 'ព័ត៌មាន',
        title: n.title[lang],
        meta: `${n.category[lang]} · ${lang === 'en' ? n.date : n.dateKm}`,
        action: () => onSelectResult({ type: 'news', item: n }),
      });
    }
  });

  DEPARTMENTS.forEach((d) => {
    if (!q || d.name.en.toLowerCase().includes(q) || d.name.km.toLowerCase().includes(q)) {
      results.push({
        id: d.id,
        group: lang === 'en' ? 'Directorate' : 'នាយកដ្ឋាន',
        title: d.name[lang],
        meta: `${d.code} · ${d.head[lang]}`,
        action: () => onSelectResult(null, 'structure'),
      });
    }
  });

  const visibleResults = results.slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#021638]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Search Portal' : 'ស្វែងរកក្នុងគេហទំព័រ'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E5EAF3] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-[#E5EAF3] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#03409B] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search announcements, events, policy briefs, or directorates...'
                : 'ស្វែងរកសេចក្ដីជូនដំណឹង ព្រឹត្តិការណ៍ ព័ត៌មាន ឬនាយកដ្ឋាន...'
            }
            className="w-full text-sm sm:text-base text-[#263449] placeholder:text-[#263449]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg bg-[#F4F7FC] hover:bg-[#E5EAF3] text-[#263449] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E5EAF3]">
          {visibleResults.length > 0 ? (
            visibleResults.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={res.action}
                className="w-full text-left px-5 py-3.5 hover:bg-[#F4F7FC] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#C71511] mb-0.5">{res.group}</p>
                  <p className="text-sm font-semibold text-[#263449] truncate">{res.title}</p>
                  <p className="text-xs text-[#263449]/65 truncate tabular-nums">{res.meta}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#03409B] shrink-0" />
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-sm text-[#263449]/65">
              {lang === 'en'
                ? 'No institutional records matched your search query.'
                : 'រកមិនឃើញឯកសារដែលត្រូវនឹងពាក្យស្វែងរករបស់លោកអ្នកទេ។'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
