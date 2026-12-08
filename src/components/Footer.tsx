import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';
import { InstitutionalEmblem } from './InstitutionalEmblem';

interface FooterProps {
  lang: Language;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal }) => {
  const quickLinks = [
    { id: 'about', label: UI_COPY.nav.about[lang] },
    { id: 'vision', label: UI_COPY.nav.vision[lang] },
    { id: 'message', label: UI_COPY.nav.message[lang] },
    { id: 'structure', label: UI_COPY.nav.structure[lang] },
  ];

  const importantLinks = [
    { id: 'activities-events', label: UI_COPY.nav.activitiesEvents[lang] },
    { id: 'research', label: UI_COPY.nav.research[lang] },
    { id: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#022459] text-white relative">
      <div className="h-1.5 w-full brand-gradient-bar" aria-hidden="true" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-6 border-b border-white/15">
          {/* Organization Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <InstitutionalEmblem className="h-10" light />
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {UI_COPY.orgName[lang]}
                </h2>
                <p className="text-xs text-white/70">{UI_COPY.orgTagline[lang]}</p>
              </div>
            </div>

            <p className="text-sm text-white/75 leading-relaxed max-w-md mb-6">
              {UI_COPY.hero.intro[lang]}
            </p>

            <div className="flex items-center gap-3">
              {[
                { label: 'Portal', icon: Globe, href: '#home' },
                { label: 'Email', icon: Mail, href: '#contact' },
                { label: 'Phone', icon: Phone, href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C71511] border border-white/15 flex items-center justify-center text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">
              {lang === 'en' ? 'Quick Navigation' : 'តំណភ្ជាប់រហ័ស'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">
              {lang === 'en' ? 'Institutional Links' : 'តំណភ្ជាប់សំខាន់ៗ'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {importantLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">
              {lang === 'en' ? 'Contact Secretariat' : 'ទំនាក់ទំនងលេខាធិការដ្ឋាន'}
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FCA5A5] shrink-0 mt-1" />
                <span>
                  {lang === 'en'
                    ? 'No. 142 Preah Norodom Blvd, Chamkar Mon, Phnom Penh'
                    : 'អគារលេខ ១៤២ មហាវិថីព្រះនរោត្តម ខណ្ឌចំការមន ភ្នំពេញ'}
                </span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#FCA5A5] shrink-0" />
                <span>+855 23 555 0190</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FCA5A5] shrink-0" />
                <span>secretariat@nippd.example.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p className="pb-6">
            © 2026 {UI_COPY.orgName[lang]}.{' '}
            {lang === 'en' ? 'All institutional rights reserved.' : 'រក្សាសិទ្ធិគ្រប់យ៉ាងដោយស្ថាប័ន។'}
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer pb-6"
            >
              {lang === 'en' ? 'Privacy Policy' : 'គោលការណ៍ឯកជនភាព'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer pb-6"
            >
              {lang === 'en' ? 'Terms & Conditions' : 'លក្ខខណ្ឌប្រើប្រាស់'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
