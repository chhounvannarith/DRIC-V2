import React, { useState } from 'react';
import { Clock, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { Language } from '../types/institution';
import { UI_COPY } from '../data/institutionData';

interface ContactSectionProps {
  lang: Language;
}

const PHNOM_PENH_CENTER: { lat: number; lng: number } = {
  lat: 11.5564,
  lng: 104.9282,
};

const InstitutionMapMarker: React.FC<{ lang: Language }> = ({ lang }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={PHNOM_PENH_CENTER}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={
          lang === 'km'
            ? 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'
            : 'Center for Defense Research and Innovation (DRIC)'
        }
      >
        <Pin background="#03409B" borderColor="#FFFFFF" glyphColor="#FFFFFF" />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="text-[#263449] py-0.5">
            <p className="text-xs font-bold text-[#03409B] leading-snug">
              {lang === 'km'
                ? 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)'
                : 'Center for Defense Research and Innovation (DRIC)'}
            </p>
            <p className="text-[11px] text-[#263449]/80 mt-1 leading-relaxed">
              {lang === 'km'
                ? 'រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា'
                : 'Phnom Penh, Kingdom of Cambodia'}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const InteractiveGoogleMapView: React.FC<{ lang: Language; externalMapUrl: string }> = ({
  lang,
  externalMapUrl,
}) => {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full flex-1 min-h-[380px] sm:min-h-[420px] rounded-lg border border-[#E5EAF3] bg-white flex flex-col items-center justify-center text-center px-6">
        <div className="w-11 h-11 rounded-lg bg-[#03409B]/10 text-[#03409B] flex items-center justify-center mb-3">
          <MapPin className="w-5 h-5" />
        </div>
        <p className="text-sm font-bold text-[#03409B]">
          {lang === 'km' ? 'មិនអាចផ្ទុកផែនទី Google Map បានទេ' : 'Unable to load Google Map'}
        </p>
        <p className="text-xs sm:text-sm text-[#263449]/75 mt-1.5 max-w-md">
          {lang === 'km'
            ? 'សូមពិនិត្យការតភ្ជាប់បណ្តាញ ឬការកំណត់ Google Maps API Key របស់លោកអ្នក។'
            : 'Please check your network connection or Google Maps API key configuration.'}
        </p>
        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#03409B] hover:bg-[#022F75] text-white text-xs font-semibold transition-colors"
        >
          <span>{lang === 'km' ? 'បើកក្នុង Google Maps' : 'Open in Google Maps'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 h-[380px] sm:h-[420px] lg:h-auto lg:min-h-[420px] rounded-lg overflow-hidden border border-[#E5EAF3] bg-white">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={PHNOM_PENH_CENTER}
        defaultZoom={13}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full min-h-[380px] sm:min-h-[420px]"
      >
        <InstitutionMapMarker lang={lang} />
      </GoogleMap>
    </div>
  );
};

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hasValidMapsKey = Boolean(
    mapsApiKey && mapsApiKey.trim() !== '' && mapsApiKey !== 'MY_GOOGLE_MAPS_API_KEY'
  );
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${PHNOM_PENH_CENTER.lat},${PHNOM_PENH_CENTER.lng}`;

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
    <section id="contact" className="py-12 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409B] tracking-tight">
            {lang === 'km' ? 'ទំនាក់ទំនងយើងខ្ញុំ' : 'Contact Us'}
          </h2>
          <p className="text-sm sm:text-base text-[#263449]/75 mt-2.5">
            {UI_COPY.sections.contact.subtitle[lang]}
          </p>
        </div>

        {/* Two-Column Split: Left (Contact Info & Form Format) | Right (Google Map) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Block: Contact Details + Website Contact Format */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-5 flex flex-col gap-3"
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

            <div className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-6 flex-1 flex flex-col justify-between">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
                  <p className="text-sm font-bold text-[#263449]">
                    {lang === 'km' ? 'ឈ្មោះ' : 'Name'}
                  </p>
                </div>

                <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
                  <p className="text-sm font-bold text-[#263449]">
                    {lang === 'km' ? 'អ៊ីមែល / លេខទូរស័ព្ទ' : 'Email / Phone Number'}
                  </p>
                </div>

                <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
                  <p className="text-sm font-bold text-[#263449] mb-1">
                    {lang === 'km' ? 'ប្រធានបទ' : 'Subject'}
                  </p>
                  <p className="text-xs text-[#263449]/75">{inquiryTopics.join(' / ')}</p>
                </div>

                <div className="bg-white border border-[#E5EAF3] rounded-lg px-4 py-3.5">
                  <p className="text-sm font-bold text-[#263449]">
                    {lang === 'km' ? 'សារ' : 'Message'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Google Map Location */}
          <div className="bg-[#F4F7FC] border border-[#E5EAF3] rounded-xl p-6 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#03409B] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#03409B]">
                    {lang === 'km' ? 'ទីតាំងលើផែនទី Google Map' : 'Google Map Location'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#263449]/75 mt-1">
                    {lang === 'km'
                      ? 'រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា'
                      : 'Phnom Penh, Kingdom of Cambodia'}
                  </p>
                </div>
              </div>

              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-[#03409B] text-[#03409B] hover:text-white border border-[#E5EAF3] text-xs font-semibold transition-colors self-start sm:self-auto shrink-0"
              >
                <span>{lang === 'km' ? 'បើកក្នុង Google Maps' : 'Open in Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {hasValidMapsKey && mapsApiKey ? (
              <APIProvider
                apiKey={mapsApiKey}
                libraries={['marker']}
                language={lang === 'km' ? 'km' : 'en'}
                region="KH"
              >
                <InteractiveGoogleMapView lang={lang} externalMapUrl={externalMapUrl} />
              </APIProvider>
            ) : (
              <div className="w-full flex-1 min-h-[380px] sm:min-h-[420px] rounded-lg border border-[#E5EAF3] bg-white flex flex-col items-center justify-center text-center px-6">
                <div className="w-12 h-12 rounded-xl bg-[#03409B]/10 text-[#03409B] flex items-center justify-center mb-3.5">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="text-sm sm:text-base font-bold text-[#03409B]">
                  {lang === 'km'
                    ? 'ផែនទីទីតាំង Google Map — រាជធានីភ្នំពេញ'
                    : 'Google Map Location — Phnom Penh'}
                </p>
                <p className="text-xs sm:text-sm text-[#263449]/75 mt-1.5 max-w-lg leading-relaxed">
                  {lang === 'km'
                    ? 'ផែនទីអន្តរកម្ម Google Map នឹងបង្ហាញនៅទីនេះនៅពេលកំណត់ Google Maps API Key (VITE_GOOGLE_MAPS_API_KEY) រួចរាល់។'
                    : 'The interactive Google Map will render here once a Google Maps API key (VITE_GOOGLE_MAPS_API_KEY) is configured.'}
                </p>
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#03409B] hover:bg-[#C71511] text-white text-xs font-semibold transition-colors"
                >
                  <span>{lang === 'km' ? 'មើលទីតាំងលើ Google Maps' : 'View Location on Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
