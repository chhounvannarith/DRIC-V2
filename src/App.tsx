/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from './types/institution';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { LeadershipMessageSection } from './components/LeadershipMessageSection';
import { LeadershipSection } from './components/LeadershipSection';
import { ActivitiesAndEventsSection } from './components/ActivitiesAndEventsSection';
import { ResearchProjectsSection } from './components/ResearchProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DetailModal, ModalState } from './components/DetailModal';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [lang, setLang] = useState<Language>('km');
  const [modal, setModal] = useState<ModalState>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchResult = (nextModal: ModalState, sectionId?: string) => {
    setSearchOpen(false);
    if (nextModal) {
      setModal(nextModal);
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#263449]">
      <Header
        lang={lang}
        onToggleLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} />

        {/* ១. អំពីយើងខ្ញុំ */}
        <AboutSection
          lang={lang}
          onOpenCharter={() => setModal({ type: 'charter' })}
        />

        {/* ២. ចក្ខុវិស័យ និងបេសកកម្ម */}
        <VisionMissionSection lang={lang} />

        {/* ៣. សាររបស់ថ្នាក់ដឹកនាំ */}
        <LeadershipMessageSection lang={lang} />

        {/* ៤. រចនាសម្ព័ន្ធរបស់អង្គភាព និងផ្នែកជំនាញទាំង ៦ */}
        <LeadershipSection lang={lang} />

        {/* ៥. សកម្មភាព និងព្រឹត្តិការណ៍ */}
        <ActivitiesAndEventsSection
          lang={lang}
          onSelectActivity={(item) => setModal({ type: 'activity', item })}
        />

        {/* ៦. គម្រោងស្រាវជ្រាវសំខាន់ៗ */}
        <ResearchProjectsSection
          lang={lang}
          onSelectProject={(item) => setModal({ type: 'project', item })}
        />

        {/* ៧. ទំនាក់ទំនងយើងខ្ញុំ */}
        <ContactSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onOpenLegal={(doc) => setModal({ type: 'legal', doc })}
      />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'en' ? 'Back to top' : 'ត្រឡប់ទៅខាងលើ'}
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-xl bg-[#03409B] hover:bg-[#C71511] text-white shadow-lg border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03409B]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <SearchModal
        lang={lang}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchResult}
      />

      <DetailModal
        lang={lang}
        modal={modal}
        onClose={() => setModal(null)}
        onChangeModal={setModal}
      />
    </div>
  );
}
