import React from 'react';
import { Clock, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const contactCards = [
    {
      id: 'address',
      icon: MapPin,
      accent: 'bg-[#03409B]',
      label: lang === 'km' ? 'អាសយដ្ឋាន' : 'Address',
      value:
        lang === 'km'
          ? '[បញ្ចូលអាសយដ្ឋានទីតាំងអង្គភាព / រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា]'
          : '[Enter Institutional Location Address / Phnom Penh, Kingdom of Cambodia]',
      sub: null,
    },
    {
      id: 'email',
      icon: Mail,
      accent: 'bg-[#03409B]',
      label: lang === 'km' ? 'អ៊ីមែល (Email)' : 'Email',
      value: '[info@example.gov.kh]',
      sub: null,
    },
    {
      id: 'phone',
      icon: Phone,
      accent: 'bg-[#03409B]',
      label: lang === 'km' ? 'ទូរស័ព្ទ' : 'Phone',
      value: '[+855 (0) XX XXX XXX]',
      sub: null,
    },
    {
      id: 'hours',
      icon: Clock,
      accent: 'bg-[#C71511]',
      label: lang === 'km' ? 'ម៉ោងធ្វើការ' : 'Working Hours',
      value: lang === 'km' ? 'ថ្ងៃចន្ទ ដល់ ថ្ងៃសុក្រ' : 'Monday to Friday',
      sub:
        lang === 'km'
          ? 'ព្រឹក៖ [០៧:៣០ – ១១:៣០] និង រសៀល៖ [១៤:០០ – ១៧:៣០]'
          : 'Morning: [07:30 – 11:30] & Afternoon: [14:00 – 17:30]',
    },
  ];

  const inquiryTopics =
    lang === 'km'
      ? ['កិច្ចសហប្រតិបត្តិការ', 'ការស្រាវជ្រាវ', 'ព័ត៌មានទូទៅ']
      : ['Cooperation', 'Research', 'General Information'];

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#C71511] mb-2">
            {UI_COPY.sections.contact.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {lang === 'km' ? 'ទំនាក់ទំនងយើងខ្ញុំ' : 'Contact Us'}
          </h2>
          <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
            {UI_COPY.sections.contact.subtitle[lang]}
          </p>
        </div>

        {/* Contact Details Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-6 flex flex-col gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${card.accent} text-white flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#03409B] mb-1.5">{card.label}</h3>
                  <p className="text-sm font-semibold text-[#263449] leading-relaxed tabular-nums break-words">
                    {card.value}
                  </p>
                  {card.sub && (
                    <p className="text-xs sm:text-sm text-[#263449]/80 leading-relaxed mt-1.5 tabular-nums">
                      {card.sub}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Website Contact Format Summary */}
        <div className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-6 sm:p-7">
          <div className="flex items-start gap-3.5 mb-5">
            <div className="w-10 h-10 rounded-lg bg-[#03409B] text-white flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#03409B]">
                {lang === 'km' ? 'ទម្រង់ទំនាក់ទំនងតាមគេហទំព័រ' : 'Website Contact Format'}
              </h3>
              <p className="text-xs sm:text-sm text-[#263449]/75 mt-1">
                {lang === 'km'
                  ? 'ព័ត៌មានចាំបាច់សម្រាប់ការទាក់ទងមកកាន់ ម.ស.ក.'
                  : 'Required fields when submitting an inquiry to M.S.K.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
              <p className="text-[11px] font-semibold text-[#C71511] mb-1">01</p>
              <p className="text-sm font-bold text-[#263449]">
                {lang === 'km' ? 'ឈ្មោះ' : 'Name'}
              </p>
            </div>

            <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
              <p className="text-[11px] font-semibold text-[#C71511] mb-1">02</p>
              <p className="text-sm font-bold text-[#263449]">
                {lang === 'km' ? 'អ៊ីមែល / លេខទូរស័ព្ទ' : 'Email / Phone Number'}
              </p>
            </div>

            <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
              <p className="text-[11px] font-semibold text-[#C71511] mb-1">03</p>
              <p className="text-sm font-bold text-[#263449] mb-1">
                {lang === 'km' ? 'ប្រធានបទ' : 'Subject'}
              </p>
              <p className="text-xs text-[#263449]/75">{inquiryTopics.join(' / ')}</p>
            </div>

            <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
              <p className="text-[11px] font-semibold text-[#C71511] mb-1">04</p>
              <p className="text-sm font-bold text-[#263449]">
                {lang === 'km' ? 'សារ' : 'Message'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
