import React, { useState, useEffect } from 'react';
import { Menu, Search, X, Globe } from 'lucide-react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';
import { InstitutionalEmblem } from './InstitutionalEmblem';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { id: 'about', key: 'about' as const },
  { id: 'vision', key: 'vision' as const },
  { id: 'message', key: 'message' as const },
  { id: 'structure', key: 'structure' as const },
  { id: 'activities-events', key: 'activitiesEvents' as const },
  { id: 'research', key: 'research' as const },
  { id: 'contact', key: 'contact' as const },
];

export const Header: React.FC<HeaderProps> = ({ lang, onToggleLang, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 bg-white border-b border-[#E5EAF3] ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="h-1 w-full brand-gradient-bar" aria-hidden="true" />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Institutional Brand (ម.ស.ក / DRIC) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label={UI_COPY.orgName[lang]}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03409B] rounded-md"
        >
          <InstitutionalEmblem className="h-11 sm:h-12" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation for the 7 Blocks */}
        <nav
          aria-label="Main navigation"
          className="hidden sm:flex flex-1 min-w-0 items-center justify-center [justify-content:safe_center] gap-3.5 lg:gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="relative py-2 text-xs lg:text-[13px] font-medium text-[#263449] hover:text-[#03409B] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#C71511] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03409B] rounded-sm"
            >
              {lang === 'km' && item.id === 'about'
                ? 'អំពី ម.ស.ក'
                : lang === 'km' && item.id === 'structure'
                ? 'រចនាសម្ព័ន្ធ'
                : lang === 'km' && item.id === 'contact'
                ? 'ទំនាក់ទំនង'
                : UI_COPY.nav[item.key][lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: Search, Language Switcher, Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={lang === 'en' ? 'Search institutional portal' : 'ស្វែងរកព័ត៌មាន'}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#E5EAF3] text-[#263449] hover:text-[#03409B] hover:border-[#03409B]/40 hover:bg-[#F4F7FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03409B]"
          >
            <Search className="w-4 h-4" />
          </button>

          <div
            className="flex items-center p-0.5 rounded-lg bg-[#F4F7FC] border border-[#E5EAF3] shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('km')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ${
                lang === 'km'
                  ? 'bg-[#03409B] text-white shadow-xs'
                  : 'text-[#263449] hover:text-[#03409B]'
              }`}
            >
              <Globe className="w-3 h-3 hidden sm:inline" aria-hidden="true" />
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#03409B] text-white shadow-xs'
                  : 'text-[#263449] hover:text-[#03409B]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'en' ? 'Toggle navigation menu' : 'បើកម៉ឺនុយ'}
            className="sm:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-[#03409B] text-white hover:bg-[#123C83] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="sm:hidden bg-white border-t border-[#E5EAF3] shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1380px] mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#263449] hover:bg-[#F4F7FC] hover:text-[#03409B] transition-colors flex items-center justify-between"
            >
              <span>{UI_COPY.nav.home[lang]}</span>
              <span className="text-xs text-[#03409B]/50" aria-hidden="true">→</span>
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#263449] hover:bg-[#F4F7FC] hover:text-[#03409B] transition-colors flex items-center justify-between"
              >
                <span>{UI_COPY.nav[item.key][lang]}</span>
                <span className="text-xs text-[#03409B]/50" aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
